import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { TextInput, IconButton, Card } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useMedicationStore } from '../store/medicationStore';
import { aiService, ChatMessage } from '../services/aiService';
import { theme, spacing, typography } from '../theme/theme';
import { format } from 'date-fns';

export default function AIAssistantScreen() {
  const { medications, logs } = useMedicationStore();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  useEffect(() => {
    // Load conversation history
    const history = aiService.getConversationHistory();
    if (history.length === 0) {
      // Add welcome message
      const welcomeMessage: ChatMessage = {
        id: Date.now().toString(),
        role: 'assistant',
        content: `Hello! I'm your AI medication assistant. I can help you with:\n\n• Understanding your medications\n• Drug interaction warnings\n• Dosage information\n• Side effects and precautions\n• Medication reminders\n• General health advice\n\nHow can I assist you today?`,
        timestamp: new Date(),
      };
      setMessages([welcomeMessage]);
    } else {
      setMessages(history);
    }
  }, []);

  const handleSend = async () => {
    if (!inputText.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: inputText.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    try {
      const response = await aiService.chat(inputText.trim(), medications);
      
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error getting AI response:', error);
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'I apologize, but I encountered an error. Please try again.',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const renderQuickActions = () => (
    <View style={styles.quickActions}>
      <Text style={styles.quickActionsTitle}>Quick Questions:</Text>
      <View style={styles.quickActionButtons}>
        <Card
          style={styles.quickActionCard}
          onPress={() => setInputText('What are drug interactions?')}
        >
          <Card.Content>
            <Text style={styles.quickActionText}>Drug Interactions</Text>
          </Card.Content>
        </Card>
        <Card
          style={styles.quickActionCard}
          onPress={() => setInputText('How do I remember to take my medications?')}
        >
          <Card.Content>
            <Text style={styles.quickActionText}>Adherence Tips</Text>
          </Card.Content>
        </Card>
        <Card
          style={styles.quickActionCard}
          onPress={() => setInputText('What should I do if I miss a dose?')}
        >
          <Card.Content>
            <Text style={styles.quickActionText}>Missed Dose</Text>
          </Card.Content>
        </Card>
        <Card
          style={styles.quickActionCard}
          onPress={() => setInputText('Tell me about common side effects')}
        >
          <Card.Content>
            <Text style={styles.quickActionText}>Side Effects</Text>
          </Card.Content>
        </Card>
      </View>
    </View>
  );

  const renderMessage = ({ item }: { item: ChatMessage }) => {
    const isUser = item.role === 'user';
    
    return (
      <View style={[styles.messageContainer, isUser && styles.userMessageContainer]}>
        <View style={[styles.messageBubble, isUser ? styles.userBubble : styles.assistantBubble]}>
          {!isUser && (
            <View style={styles.aiIcon}>
              <MaterialCommunityIcons name="robot" size={20} color={theme.colors.primary} />
            </View>
          )}
          <View style={styles.messageContent}>
            <Text style={[styles.messageText, isUser && styles.userMessageText]}>
              {item.content}
            </Text>
            <Text style={[styles.messageTime, isUser && styles.userMessageTime]}>
              {format(new Date(item.timestamp), 'h:mm a')}
            </Text>
          </View>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={100}
    >
      <View style={styles.header}>
        <MaterialCommunityIcons name="robot" size={32} color="#fff" />
        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>AI Assistant</Text>
          <Text style={styles.headerSubtitle}>Ask me anything about your medications</Text>
        </View>
      </View>

      {messages.length <= 1 && renderQuickActions()}

      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.messagesList}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
        onLayout={() => flatListRef.current?.scrollToEnd()}
      />

      {isTyping && (
        <View style={styles.typingIndicator}>
          <View style={styles.typingDot} />
          <View style={styles.typingDot} />
          <View style={styles.typingDot} />
        </View>
      )}

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Ask me anything..."
          mode="outlined"
          multiline
          maxLength={500}
          right={
            <TextInput.Icon
              icon="send"
              onPress={handleSend}
              disabled={!inputText.trim()}
              color={inputText.trim() ? theme.colors.primary : theme.colors.onSurface}
            />
          }
        />
      </View>

      <View style={styles.disclaimer}>
        <MaterialCommunityIcons name="information" size={16} color={theme.colors.info} />
        <Text style={styles.disclaimerText}>
          This AI provides general information only. Always consult your healthcare provider for medical advice.
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    backgroundColor: theme.colors.primary,
  },
  headerText: {
    marginLeft: spacing.md,
    flex: 1,
  },
  headerTitle: {
    ...typography.h3,
    color: '#fff',
  },
  headerSubtitle: {
    ...typography.caption,
    color: '#fff',
    opacity: 0.9,
  },
  quickActions: {
    padding: spacing.md,
    backgroundColor: theme.colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.onSurface + '10',
  },
  quickActionsTitle: {
    ...typography.h4,
    marginBottom: spacing.md,
  },
  quickActionButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  quickActionCard: {
    flex: 1,
    minWidth: '45%',
    elevation: 1,
  },
  quickActionText: {
    ...typography.caption,
    textAlign: 'center',
  },
  messagesList: {
    padding: spacing.md,
    flexGrow: 1,
  },
  messageContainer: {
    marginBottom: spacing.md,
    alignItems: 'flex-start',
  },
  userMessageContainer: {
    alignItems: 'flex-end',
  },
  messageBubble: {
    maxWidth: '80%',
    flexDirection: 'row',
  },
  userBubble: {
    backgroundColor: theme.colors.primary,
    borderRadius: 16,
    padding: spacing.md,
  },
  assistantBubble: {
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
    padding: spacing.md,
    elevation: 1,
  },
  aiIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: theme.colors.primary + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,
  },
  messageContent: {
    flex: 1,
  },
  messageText: {
    ...typography.body,
    lineHeight: 22,
    color: theme.colors.onSurface,
  },
  userMessageText: {
    color: '#fff',
  },
  messageTime: {
    ...typography.small,
    marginTop: spacing.xs,
    color: theme.colors.onSurface,
    opacity: 0.6,
  },
  userMessageTime: {
    color: '#fff',
    opacity: 0.8,
  },
  typingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  typingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.primary,
    marginRight: spacing.xs,
  },
  inputContainer: {
    padding: spacing.md,
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.onSurface + '10',
  },
  input: {
    backgroundColor: theme.colors.background,
  },
  disclaimer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    paddingTop: spacing.sm,
    backgroundColor: theme.colors.info + '10',
  },
  disclaimerText: {
    ...typography.small,
    marginLeft: spacing.sm,
    flex: 1,
    color: theme.colors.info,
  },
});
