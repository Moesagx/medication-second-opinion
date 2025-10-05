import axios from 'axios';
import { DrugInteraction } from '../types/medication';

// OpenFDA API for drug information
const FDA_API_BASE = 'https://api.fda.gov/drug';
const RXNORM_API_BASE = 'https://rxnav.nlm.nih.gov/REST';

export interface DrugSearchResult {
  name: string;
  genericName: string;
  brandName?: string;
  dosage?: string;
  purpose?: string;
  ingredients?: string[];
}

// Search for medications using RxNorm API
export const searchMedications = async (query: string): Promise<DrugSearchResult[]> => {
  try {
    const response = await axios.get(
      `${RXNORM_API_BASE}/drugs.json?name=${encodeURIComponent(query)}`
    );
    
    const drugs = response.data.drugGroup?.conceptGroup || [];
    const results: DrugSearchResult[] = [];
    
    for (const group of drugs) {
      if (group.conceptProperties) {
        for (const drug of group.conceptProperties) {
          results.push({
            name: drug.name,
            genericName: drug.synonym || drug.name,
            brandName: drug.name,
          });
        }
      }
    }
    
    return results.slice(0, 20);
  } catch (error) {
    console.error('Error searching medications:', error);
    return [];
  }
};

// Get detailed drug information
export const getDrugInformation = async (drugName: string) => {
  try {
    // Get RxNorm concept ID
    const rxcuiResponse = await axios.get(
      `${RXNORM_API_BASE}/rxcui.json?name=${encodeURIComponent(drugName)}`
    );
    
    const rxcui = rxcuiResponse.data.idGroup?.rxnormId?.[0];
    
    if (!rxcui) {
      return null;
    }
    
    // Get drug properties
    const propsResponse = await axios.get(
      `${RXNORM_API_BASE}/rxcui/${rxcui}/allProperties.json?prop=all`
    );
    
    const properties = propsResponse.data.propConceptGroup?.propConcept || [];
    
    return {
      rxcui,
      properties: properties.reduce((acc: any, prop: any) => {
        acc[prop.propName] = prop.propValue;
        return acc;
      }, {}),
    };
  } catch (error) {
    console.error('Error getting drug information:', error);
    return null;
  }
};

// Check for drug interactions
export const checkDrugInteractions = async (
  drugNames: string[]
): Promise<DrugInteraction[]> => {
  try {
    if (drugNames.length < 2) {
      return [];
    }
    
    // Get RxNorm IDs for all drugs
    const rxcuis: string[] = [];
    for (const drug of drugNames) {
      const response = await axios.get(
        `${RXNORM_API_BASE}/rxcui.json?name=${encodeURIComponent(drug)}`
      );
      const rxcui = response.data.idGroup?.rxnormId?.[0];
      if (rxcui) {
        rxcuis.push(rxcui);
      }
    }
    
    if (rxcuis.length < 2) {
      return [];
    }
    
    // Check interactions
    const interactions: DrugInteraction[] = [];
    const interactionResponse = await axios.get(
      `${RXNORM_API_BASE}/interaction/list.json?rxcuis=${rxcuis.join('+')}`
    );
    
    const interactionPairs = 
      interactionResponse.data.fullInteractionTypeGroup?.[0]?.fullInteractionType || [];
    
    for (const pair of interactionPairs) {
      const interactionData = pair.interactionPair?.[0];
      if (interactionData) {
        interactions.push({
          severity: determineSeverity(interactionData.severity),
          description: interactionData.description || 'Potential interaction detected',
          recommendation: generateRecommendation(interactionData.severity),
          medications: [
            interactionData.interactionConcept?.[0]?.minConceptItem?.name || '',
            interactionData.interactionConcept?.[1]?.minConceptItem?.name || '',
          ].filter(Boolean),
        });
      }
    }
    
    return interactions;
  } catch (error) {
    console.error('Error checking drug interactions:', error);
    return [];
  }
};

function determineSeverity(severity: string): 'mild' | 'moderate' | 'severe' {
  const lowerSeverity = severity?.toLowerCase() || '';
  if (lowerSeverity.includes('high') || lowerSeverity.includes('severe')) {
    return 'severe';
  } else if (lowerSeverity.includes('moderate')) {
    return 'moderate';
  }
  return 'mild';
}

function generateRecommendation(severity: string): string {
  const sev = determineSeverity(severity);
  
  switch (sev) {
    case 'severe':
      return 'Consult your doctor immediately. Do not take these medications together without medical supervision.';
    case 'moderate':
      return 'Consult your healthcare provider. These medications may interact and require monitoring.';
    case 'mild':
      return 'Be aware of this interaction. Monitor for any unusual symptoms and inform your doctor.';
    default:
      return 'Consult your healthcare provider for guidance.';
  }
}

// Get recommended dosage information
export const getRecommendedDosage = async (drugName: string) => {
  try {
    const info = await getDrugInformation(drugName);
    
    // Return standard dosage information
    return {
      standard: 'Consult your healthcare provider for proper dosage',
      notes: [
        'Dosage varies based on age, weight, and medical condition',
        'Always follow your doctor\'s prescription',
        'Never exceed the recommended dose',
      ],
    };
  } catch (error) {
    console.error('Error getting dosage:', error);
    return null;
  }
};

// Offline drug database (fallback)
export const offlineDrugDatabase = {
  commonMedications: [
    {
      name: 'Ibuprofen',
      purpose: 'Pain relief and fever reduction',
      ingredients: ['Ibuprofen'],
      sideEffects: ['Upset stomach', 'Dizziness', 'Heartburn'],
      precautions: ['Take with food', 'Avoid alcohol', 'Not for pregnant women'],
    },
    {
      name: 'Acetaminophen',
      purpose: 'Pain relief and fever reduction',
      ingredients: ['Acetaminophen'],
      sideEffects: ['Nausea', 'Rash', 'Liver damage (with high doses)'],
      precautions: ['Do not exceed 4000mg daily', 'Avoid alcohol'],
    },
    {
      name: 'Amoxicillin',
      purpose: 'Antibiotic for bacterial infections',
      ingredients: ['Amoxicillin'],
      sideEffects: ['Diarrhea', 'Nausea', 'Rash'],
      precautions: ['Complete full course', 'Take with or without food'],
    },
  ],
};
