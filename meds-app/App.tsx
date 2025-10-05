import 'react-native-gesture-handler';
import 'react-native-reanimated';
import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Provider as PaperProvider, MD3LightTheme as PaperLightTheme, MD3DarkTheme as PaperDarkTheme } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';
import { View, FlatList } from 'react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Ionicons } from '@expo/vector-icons';
import { useAppStore } from './src/store';
import { Section, Spacer } from './src/ui';
import { Button, Card, List, Searchbar, Text, TextInput, Chip } from 'react-native-paper';
import { searchMedications, fetchDrugInfo, checkInteractions } from './src/api';
import { useEffect, useMemo, useState } from 'react';
import dayjs from 'dayjs';
import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';
import { aiProvider } from './src/ai';
import * as Speech from 'expo-speech';

const queryClient = new QueryClient();

function ScreenContainer(props: { children?: React.ReactNode }) {
  return <View style={{ flex: 1 }}>{props.children}</View>;
}

function HomeScreen() {
  const { medications, intakeEvents, loadAll, ready } = useAppStore();
  const [interactions, setInteractions] = useState<
    { severity: string; description: string }[]
  >([]);
  const [checking, setChecking] = useState(false);
  useEffect(() => {
    if (!ready) loadAll();
  }, [ready]);
  async function runInteractionCheck() {
    const rx = medications.map((m) => m.rxCui).filter(Boolean) as string[];
    if (rx.length < 2) {
      setInteractions([]);
      return;
    }
    setChecking(true);
    try {
      const res = await checkInteractions(rx);
      setInteractions(res);
    } finally {
      setChecking(false);
    }
  }
  return (
    <ScreenContainer>
      <FlatList
        ListHeaderComponent={
          <View>
            <Section title="Today">
              <Text>{dayjs().format('dddd, MMM D')}</Text>
              <Spacer />
              <Text>{`Medications: ${medications.length}`}</Text>
              <Spacer />
              <Button mode="contained" onPress={runInteractionCheck} loading={checking}>
                Check Interactions
              </Button>
            </Section>
            <Section title="Recent Intake">
              {intakeEvents.slice(0, 5).map((e) => (
                <List.Item key={e.id} title={dayjs(e.takenAt).format('HH:mm')} description={e.dose || 'Taken'} />
              ))}
            </Section>
            {interactions.length > 0 && (
              <Section title="Interaction Warnings">
                {interactions.map((w, idx) => (
                  <Card key={idx} style={{ marginBottom: 8 }}>
                    <Card.Content>
                      <Chip
                        style={{ alignSelf: 'flex-start', marginBottom: 8 }}
                        compact
                        selectedColor={
                          w.severity === 'major'
                            ? 'red'
                            : w.severity === 'moderate'
                            ? 'orange'
                            : undefined
                        }
                      >
                        {w.severity.toUpperCase()}
                      </Chip>
                      <Text>{w.description}</Text>
                    </Card.Content>
                  </Card>
                ))}
              </Section>
            )}
          </View>
        }
        data={[]}
        renderItem={() => null}
      />
    </ScreenContainer>
  );
}

function MedsScreen() {
  const { medications, addMedication, addIntake } = useAppStore();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Array<{ name: string; rxCui?: string }>>([]);
  const [selectedRxCui, setSelectedRxCui] = useState<string | undefined>();
  const [info, setInfo] = useState<any>(undefined);
  const [manualName, setManualName] = useState('');

  async function onSearch(text: string) {
    setQuery(text);
    if (text.length < 2) {
      setResults([]);
      return;
    }
    const r = await searchMedications(text);
    setResults(r);
  }

  useEffect(() => {
    (async () => {
      if (selectedRxCui) {
        const s = await fetchDrugInfo(selectedRxCui);
        setInfo(s);
      } else {
        setInfo(undefined);
      }
    })();
  }, [selectedRxCui]);

  return (
    <ScreenContainer>
      <View style={{ padding: 16 }}>
        <Searchbar placeholder="Search medications" value={query} onChangeText={onSearch} />
        <Spacer />
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <TextInput
            style={{ flex: 1 }}
            value={manualName}
            onChangeText={setManualName}
            placeholder="Add medication manually"
          />
          <Button
            mode="outlined"
            onPress={() => {
              if (!manualName.trim()) return;
              addMedication({ name: manualName.trim() } as any);
              setManualName('');
            }}
          >
            Add
          </Button>
        </View>
        <Spacer />
        <FlatList
          data={results}
          keyExtractor={(item) => item.name}
          renderItem={({ item }) => (
            <List.Item
              title={item.name}
              description={item.rxCui ? `RxCUI ${item.rxCui}` : undefined}
              onPress={() => setSelectedRxCui(item.rxCui)}
              left={() => <List.Icon icon="plus" />}
            />
          )}
        />
        {info && (
          <Card style={{ marginTop: 12 }}>
            <Card.Title title={info.genericName || 'Medication'} subtitle={info.purpose} />
            <Card.Content>
              {info.dosageGuidelines && (
                <Text variant="bodyMedium">{info.dosageGuidelines.slice(0, 400)}...</Text>
              )}
              <Spacer />
              <Button
                mode="contained"
                onPress={() => {
                  if (!info) return;
                  addMedication({ name: info.genericName || query, rxCui: selectedRxCui } as any);
                  setSelectedRxCui(undefined);
                }}
              >
                Add Medication
              </Button>
            </Card.Content>
          </Card>
        )}
        <Spacer />
        <Text variant="titleMedium">My Medications</Text>
        {medications.map((m) => (
          <Card key={m.id} style={{ marginTop: 8 }}>
            <Card.Title title={m.name} subtitle={m.strength} left={(p) => <List.Icon {...p} icon="pill" />} />
            <Card.Actions>
              <Button
                onPress={() =>
                  addIntake({ medicationId: m.id, takenAt: new Date().toISOString() })
                }
              >
                Log intake now
              </Button>
            </Card.Actions>
          </Card>
        ))}
      </View>
    </ScreenContainer>
  );
}

function DiaryScreen() {
  const { intakeEvents } = useAppStore();
  return (
    <ScreenContainer>
      <FlatList
        data={intakeEvents}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <List.Item title={dayjs(item.takenAt).format('MMM D, HH:mm')} description={item.dose || 'Taken'} />
        )}
      />
    </ScreenContainer>
  );
}

function AssistantScreen() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([]);
  async function send() {
    if (!input.trim()) return;
    const newMessages = [...messages, { role: 'user', content: input }];
    setMessages(newMessages);
    setInput('');
    const reply = await aiProvider.chat(newMessages as any);
    setMessages((m) => [...m, { role: 'assistant', content: reply }]);
    try {
      Speech.speak(reply, { language: 'en' });
    } catch {}
  }
  return (
    <ScreenContainer>
      <FlatList
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 16 }}
        data={messages}
        keyExtractor={(_, i) => String(i)}
        renderItem={({ item }) => (
          <Card style={{ marginBottom: 8 }}>
            <Card.Title title={item.role === 'user' ? 'You' : 'Assistant'} />
            <Card.Content>
              <Text>{item.content}</Text>
            </Card.Content>
          </Card>
        )}
      />
      <View style={{ padding: 12, flexDirection: 'row', gap: 8 }}>
        <TextInput style={{ flex: 1 }} value={input} onChangeText={setInput} placeholder="Ask about your meds..." />
        <Button onPress={send} mode="contained">
          Send
        </Button>
      </View>
    </ScreenContainer>
  );
}

function SettingsScreen() {
  async function requestNotificationPermission() {
    await Notifications.requestPermissionsAsync();
    if (Constants.executionEnvironment === 'standalone') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'Default',
        importance: Notifications.AndroidImportance.DEFAULT,
      });
    }
  }
  async function scheduleDaily() {
    const now = new Date();
    const next = new Date();
    next.setHours(9, 0, 0, 0);
    if (next <= now) next.setDate(next.getDate() + 1);
    await Notifications.scheduleNotificationAsync({
      content: { title: 'Medication Reminder', body: 'Time to take your medication' },
      trigger: { date: next, repeats: true, repeatsComponent: { hour: 9, minute: 0 } as any },
    });
  }
  return (
    <ScreenContainer>
      <View style={{ padding: 16 }}>
        <Text variant="titleMedium">Privacy & Accessibility</Text>
        <Text>Data stored locally. Drug info cached offline. Not medical advice.</Text>
        <Spacer />
        <Button onPress={requestNotificationPermission} mode="outlined">
          Allow notifications
        </Button>
        <Spacer />
        <Button onPress={scheduleDaily} mode="contained">
          Schedule daily reminder (9:00)
        </Button>
      </View>
    </ScreenContainer>
  );
}

const Tab = createBottomTabNavigator();
const RootStack = createNativeStackNavigator();

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          const iconName =
            route.name === 'Home'
              ? 'home'
              : route.name === 'Medications'
              ? 'medkit'
              : route.name === 'Diary'
              ? 'document-text'
              : route.name === 'Assistant'
              ? 'chatbubble-ellipses'
              : 'settings';
          return <Ionicons name={iconName as any} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Medications" component={MedsScreen} />
      <Tab.Screen name="Diary" component={DiaryScreen} />
      <Tab.Screen name="Assistant" component={AssistantScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  const colorScheme: 'light' | 'dark' = 'light';
  const navTheme = colorScheme === 'dark' ? DarkTheme : DefaultTheme;
  const paperTheme = colorScheme === 'dark' ? PaperDarkTheme : PaperLightTheme;
  return (
    <QueryClientProvider client={queryClient}>
      <PaperProvider theme={paperTheme}>
        <NavigationContainer theme={navTheme}>
          <RootStack.Navigator>
            <RootStack.Screen name="Root" component={Tabs} options={{ headerShown: false }} />
          </RootStack.Navigator>
          <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
        </NavigationContainer>
      </PaperProvider>
    </QueryClientProvider>
  );
}
