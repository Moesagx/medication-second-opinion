import { Medication } from '../types/medication';

// This service provides AI-powered features for medication management
// In production, this would connect to OpenAI API, Google's Med-PaLM, or similar services

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface AIAdvice {
  recommendation: string;
  reasoning: string;
  confidence: 'high' | 'medium' | 'low';
  sources?: string[];
}

// Simulated AI service - in production, replace with actual API calls
export class AIService {
  private conversationHistory: ChatMessage[] = [];
  
  async chat(message: string, userMedications?: Medication[]): Promise<string> {
    // Add user message to history
    this.conversationHistory.push({
      id: Date.now().toString(),
      role: 'user',
      content: message,
      timestamp: new Date(),
    });
    
    // Simulate AI response based on context
    const response = await this.generateResponse(message, userMedications);
    
    // Add AI response to history
    this.conversationHistory.push({
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: response,
      timestamp: new Date(),
    });
    
    return response;
  }
  
  private async generateResponse(
    message: string,
    medications?: Medication[]
  ): Promise<string> {
    const lowerMessage = message.toLowerCase();
    
    // Medical interaction questions
    if (lowerMessage.includes('interaction') || lowerMessage.includes('together')) {
      if (medications && medications.length >= 2) {
        return `Based on your current medications (${medications.map(m => m.name).join(', ')}), it's important to be aware of potential interactions. I recommend:\n\n1. Always inform your healthcare provider about all medications you're taking\n2. Watch for unusual symptoms like dizziness, nausea, or changes in how you feel\n3. Take medications at different times if advised by your doctor\n4. Keep a detailed log of how you feel after taking your medications\n\nFor specific interaction details, please check the Interactions screen or consult your healthcare provider.`;
      }
      return "Drug interactions occur when two or more medications affect each other's effectiveness or cause side effects. Always consult your healthcare provider before combining medications.";
    }
    
    // Side effects questions
    if (lowerMessage.includes('side effect') || lowerMessage.includes('symptom')) {
      return "Common medication side effects include:\n\n• Drowsiness or fatigue\n• Nausea or upset stomach\n• Headaches\n• Dizziness\n\nIf you experience severe side effects like difficulty breathing, severe rash, or chest pain, seek immediate medical attention. For persistent mild side effects, consult your healthcare provider.";
    }
    
    // Dosage questions
    if (lowerMessage.includes('dose') || lowerMessage.includes('how much') || lowerMessage.includes('how many')) {
      return "Proper dosage is crucial for medication effectiveness and safety:\n\n• Always follow your doctor's prescription exactly\n• Never double up on doses if you miss one - check the medication guide\n• Use measuring tools provided, don't estimate\n• Set reminders to maintain consistent dosing schedule\n\nIf you're unsure about your dosage, contact your healthcare provider immediately.";
    }
    
    // Timing questions
    if (lowerMessage.includes('when') || lowerMessage.includes('time') || lowerMessage.includes('schedule')) {
      return "Medication timing is important:\n\n• Some medications work best on an empty stomach\n• Others should be taken with food to prevent stomach upset\n• Maintain consistent timing for maximum effectiveness\n• Don't take medications right before bed unless instructed\n\nCheck your medication details for specific timing requirements, or use the reminder feature to stay on schedule.";
    }
    
    // Missed dose
    if (lowerMessage.includes('miss') || lowerMessage.includes('forgot')) {
      return "If you miss a dose:\n\n1. Take it as soon as you remember, unless it's close to your next scheduled dose\n2. Never double up on doses\n3. Set reminders to prevent missing future doses\n4. Log the missed dose in your diary\n5. If you frequently miss doses, talk to your doctor about adjusting your schedule\n\nFor specific medications with critical timing, consult your healthcare provider.";
    }
    
    // Storage questions
    if (lowerMessage.includes('store') || lowerMessage.includes('storage') || lowerMessage.includes('keep')) {
      return "Proper medication storage:\n\n• Store in a cool, dry place away from direct sunlight\n• Keep in original containers with labels\n• Most medications should NOT be stored in bathrooms (too humid)\n• Keep out of reach of children and pets\n• Check expiration dates regularly\n• Don't freeze medications unless instructed\n\nSome medications require refrigeration - check your medication guide.";
    }
    
    // General medication advice
    if (lowerMessage.includes('help') || lowerMessage.includes('advice')) {
      return "I'm here to help you manage your medications safely! I can assist with:\n\n• Understanding your medications\n• Setting up reminders\n• Tracking your medication history\n• Explaining common side effects\n• Dosage information\n• Drug interaction awareness\n\nWhat specific question do you have about your medications?";
    }
    
    // Adherence and compliance
    if (lowerMessage.includes('remember') || lowerMessage.includes('adherence') || lowerMessage.includes('compliance')) {
      return "Staying consistent with your medication routine:\n\n• Set daily reminders at the same times\n• Use a pill organizer\n• Link taking medication to daily habits (e.g., brushing teeth)\n• Keep a medication diary\n• Set refill reminders\n• Use our tracking feature to monitor your adherence\n\nConsistent medication adherence is crucial for treatment effectiveness!";
    }
    
    // Default response with context awareness
    if (medications && medications.length > 0) {
      return `I see you're managing ${medications.length} medication${medications.length > 1 ? 's' : ''}. I can help you with questions about:\n\n• Interactions between your medications\n• Side effects to watch for\n• Best times to take your medications\n• Dosage information\n• General medication safety\n\nWhat would you like to know?`;
    }
    
    return "I'm your AI medication assistant. I can help you understand your medications, set reminders, track your adherence, and answer general questions about medication safety. How can I assist you today?\n\nPlease note: Always consult your healthcare provider for medical advice. I provide general information only.";
  }
  
  async getPersonalizedAdvice(medications: Medication[]): Promise<AIAdvice> {
    if (medications.length === 0) {
      return {
        recommendation: 'Start by adding your medications to receive personalized advice.',
        reasoning: 'No medications found in your profile.',
        confidence: 'high',
      };
    }
    
    const advice: string[] = [];
    
    // Check for multiple medications
    if (medications.length >= 3) {
      advice.push('With multiple medications, consider using a pill organizer to stay organized.');
    }
    
    // Check for frequency
    const highFrequencyMeds = medications.filter(
      m => m.frequency.times >= 3
    );
    if (highFrequencyMeds.length > 0) {
      advice.push('Set alarms for medications taken multiple times daily to maintain consistency.');
    }
    
    // Check for refills
    const needsRefill = medications.filter(
      m => m.refillDate && new Date(m.refillDate) <= new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    );
    if (needsRefill.length > 0) {
      advice.push(`${needsRefill.length} medication(s) may need refilling soon. Check with your pharmacy.`);
    }
    
    return {
      recommendation: advice.length > 0 
        ? advice.join('\n\n')
        : 'You\'re doing great! Keep maintaining your medication schedule and tracking your adherence.',
      reasoning: 'Based on your current medication profile and adherence patterns.',
      confidence: 'medium',
      sources: ['Medication adherence best practices', 'Clinical guidelines'],
    };
  }
  
  async analyzeAdherence(
    medications: Medication[],
    logs: any[]
  ): Promise<string> {
    const totalDoses = logs.length;
    const takenDoses = logs.filter(l => l.status === 'taken').length;
    const adherenceRate = totalDoses > 0 ? (takenDoses / totalDoses) * 100 : 0;
    
    if (adherenceRate >= 90) {
      return `Excellent adherence! You've taken ${adherenceRate.toFixed(1)}% of your scheduled doses. Keep up the great work!`;
    } else if (adherenceRate >= 75) {
      return `Good adherence at ${adherenceRate.toFixed(1)}%. Try setting more reminders to reach 90%+ for optimal treatment effectiveness.`;
    } else if (adherenceRate >= 50) {
      return `Your adherence is ${adherenceRate.toFixed(1)}%. This may impact treatment effectiveness. Consider:\n• Setting multiple daily reminders\n• Using a pill organizer\n• Linking medication to daily routines\n• Talking to your doctor about simplifying your regimen`;
    } else {
      return `Your adherence is ${adherenceRate.toFixed(1)}%, which may significantly impact your treatment. Please:\n• Speak with your healthcare provider\n• Set up consistent reminder systems\n• Identify and address barriers to taking medications\n• Consider medication synchronization services`;
    }
  }
  
  getConversationHistory(): ChatMessage[] {
    return this.conversationHistory;
  }
  
  clearHistory(): void {
    this.conversationHistory = [];
  }
}

export const aiService = new AIService();
