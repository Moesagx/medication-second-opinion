import axios from 'axios';
import { DrugInfoSummary, InteractionWarning, RxCui } from './types';
import * as SQLite from 'expo-sqlite';

const cacheDb = SQLite.openDatabaseSync('meds.db');
cacheDb.execSync(`CREATE TABLE IF NOT EXISTS drug_info_cache (rxCui TEXT PRIMARY KEY, json TEXT, updatedAt TEXT)`);

// RxNav docs: https://lhncbc.nlm.nih.gov/RxNav/APIs/
// OpenFDA drug labels: https://open.fda.gov/apis/drug/

export async function searchMedications(query: string): Promise<{ name: string; rxCui?: RxCui }[]> {
  if (!query.trim()) return [];
  const url = `https://rxnav.nlm.nih.gov/REST/drugs.json?name=${encodeURIComponent(query)}`;
  const { data } = await axios.get(url);
  const concepts: Array<{ name: string; rxcui: string }> =
    data?.drugGroup?.conceptGroup?.flatMap((g: any) => g.conceptProperties || []) || [];
  const unique = new Map<string, string>();
  for (const c of concepts) {
    if (c.name && c.rxcui && !unique.has(c.name)) unique.set(c.name, c.rxcui);
  }
  return Array.from(unique.entries()).map(([name, rxcui]) => ({ name, rxCui: rxcui }));
}

export async function fetchDrugInfo(rxCui: RxCui): Promise<DrugInfoSummary> {
  // Try cache first (valid for 7 days)
  try {
    const row = cacheDb.getFirstSync<{ json: string; updatedAt: string }>(
      `SELECT json, updatedAt FROM drug_info_cache WHERE rxCui = ?`,
      [rxCui]
    );
    if (row) {
      const ageMs = Date.now() - new Date(row.updatedAt).getTime();
      if (ageMs < 7 * 24 * 60 * 60 * 1000) {
        return JSON.parse(row.json);
      }
    }
  } catch {}
  // Get display name and ingredients from RxNav
  const [propsRes, ingRes] = await Promise.all([
    axios.get(`https://rxnav.nlm.nih.gov/REST/rxcui/${rxCui}/properties.json`),
    axios.get(`https://rxnav.nlm.nih.gov/REST/rxcui/${rxCui}/related.json?tty=IN`),
  ]);
  const genericName: string | undefined = propsRes.data?.properties?.name;
  const activeIngredients: string[] = (ingRes.data?.relatedGroup?.conceptGroup || [])
    .flatMap((g: any) => g.conceptProperties || [])
    .map((p: any) => p.name);

  // Pull basic label info from OpenFDA (best-effort)
  let purpose: string | undefined;
  let sideEffects: string[] | undefined;
  let precautions: string[] | undefined;
  let dosageGuidelines: string | undefined;
  try {
    const labelRes = await axios.get(
      `https://api.fda.gov/drug/label.json?search=openfda.rxcui.exact:%22${encodeURIComponent(
        rxCui
      )}%22&limit=1`
    );
    const r = labelRes.data?.results?.[0];
    purpose = r?.purpose?.[0];
    sideEffects = r?.adverse_reactions || r?.warnings_and_cautions || r?.warnings;
    precautions = r?.precautions || r?.warnings_and_cautions || r?.warnings;
    dosageGuidelines = r?.dosage_and_administration?.join('\n');
  } catch (_) {
    // ignore
  }

  const summary: DrugInfoSummary = {
    rxCui,
    genericName,
    activeIngredients,
    purpose,
    sideEffects,
    precautions,
    dosageGuidelines,
  };
  try {
    cacheDb.execSync(
      `INSERT OR REPLACE INTO drug_info_cache(rxCui, json, updatedAt) VALUES (?, ?, ?)`,
      [rxCui, JSON.stringify(summary), new Date().toISOString()]
    );
  } catch {}
  return summary;
}

export async function checkInteractions(rxCuis: RxCui[]): Promise<InteractionWarning[]> {
  if (rxCuis.length < 2) return [];
  const url = `https://rxnav.nlm.nih.gov/REST/interaction/list.json?rxcuis=${encodeURIComponent(
    rxCuis.join('+')
  )}`;
  const { data } = await axios.get(url);
  const pairs = data?.fullInteractionTypeGroup?.flatMap((g: any) => g.fullInteractionType || []) || [];
  const warnings: InteractionWarning[] = [];
  for (const p of pairs) {
    const interactions = p.interactionPair || [];
    for (const i of interactions) {
      const severity = (i.severity || 'unknown').toLowerCase();
      const description = i.description || 'Potential interaction detected.';
      warnings.push({ severity, description, sources: (i.source || []).map((s: any) => s.name) });
    }
  }
  return warnings;
}
