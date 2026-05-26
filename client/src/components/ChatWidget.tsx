import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

interface ChatMessage {
  id: string;
  type: 'bot' | 'user';
  content: string;
  timestamp: Date;
}

interface LeadData {
  name?: string;
  email?: string;
  phone?: string;
  caseType?: string;
  caseDescription?: string;
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState<'greeting' | 'name' | 'email' | 'phone' | 'caseType' | 'caseDescription' | 'summary' | 'qualified'>('greeting');
  const [leadData, setLeadData] = useState<LeadData>({});
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const addMessage = (type: 'bot' | 'user', content: string) => {
    const newMessage: ChatMessage = {
      id: `${Date.now()}-${Math.random()}`,
      type,
      content,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, newMessage]);
  };

  const initializeChat = () => {
    setMessages([]);
    setLeadData({});
    setCurrentStep('greeting');
    addMessage('bot', 'Hello! Welcome to Blackstone & Hale. I\'m here to help you understand your legal needs. May I ask your name?');
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    addMessage('user', inputValue);
    setInputValue('');
    setIsLoading(true);

    // Simulate bot response delay
    setTimeout(() => {
      handleChatFlow(inputValue);
      setIsLoading(false);
    }, 500);
  };

  const handleChatFlow = (userInput: string) => {
    switch (currentStep) {
      case 'greeting':
        setLeadData((prev) => ({ ...prev, name: userInput }));
        setCurrentStep('email');
        addMessage('bot', `Nice to meet you, ${userInput}! What\'s your email address?`);
        break;

      case 'email':
        setLeadData((prev) => ({ ...prev, email: userInput }));
        setCurrentStep('phone');
        addMessage('bot', `Thanks! And what\'s the best phone number to reach you?`);
        break;

      case 'phone':
        setLeadData((prev) => ({ ...prev, phone: userInput }));
        setCurrentStep('caseType');
        addMessage('bot', 'Great! What type of legal matter are you dealing with? (e.g., Corporate Law, Family Law, Criminal Defense, etc.)');
        break;

      case 'caseType':
        setLeadData((prev) => ({ ...prev, caseType: userInput }));
        setCurrentStep('caseDescription');
        addMessage('bot', 'I see. Can you briefly describe your legal situation?');
        break;

      case 'caseDescription':
        setLeadData((prev) => ({ ...prev, caseDescription: userInput }));
        setCurrentStep('summary');
        
        const summary = `
Let me summarize your information:
- Name: ${leadData.name}
- Email: ${leadData.email}
- Phone: ${leadData.phone}
- Case Type: ${leadData.caseType}
- Description: ${userInput}

Does this look correct? (Yes/No)
        `;
        addMessage('bot', summary);
        break;

      case 'summary':
        if (userInput.toLowerCase().includes('yes') || userInput.toLowerCase().includes('correct')) {
          setCurrentStep('qualified');
          addMessage('bot', 'Perfect! Redirecting you to our consultation form to complete your request...');
          
          // Store lead data and redirect after 2 seconds
          setTimeout(() => {
            sessionStorage.setItem('leadData', JSON.stringify(leadData));
            window.location.href = '/contact';
          }, 2000);
        } else {
          setCurrentStep('greeting');
          addMessage('bot', 'Let\'s start over. What\'s your name?');
          setLeadData({});
        }
        break;

      default:
        break;
    }
  };

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      initializeChat();
    }
  }, [isOpen]);

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-40 p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 animate-fade-in-up"
          style={{
            background: '#d4af37',
            color: '#0a0e27',
          }}
        >
          <MessageCircle size={24} />
        </button>
      )}

      {/* Chat Widget */}
      {isOpen && (
        <div
          className="fixed bottom-6 right-6 z-50 w-96 max-w-[calc(100vw-2rem)] rounded-lg shadow-2xl flex flex-col animate-fade-in-up"
          style={{
            background: '#1a1f3a',
            border: '1px solid rgba(212, 175, 55, 0.3)',
            height: '600px',
          }}
        >
          {/* Header */}
          <div
            className="p-4 flex justify-between items-center rounded-t-lg"
            style={{
              background: 'linear-gradient(135deg, rgba(212, 175, 55, 0.1) 0%, rgba(212, 175, 55, 0.05) 100%)',
              borderBottom: '1px solid rgba(212, 175, 55, 0.2)',
            }}
          >
            <div>
              <h3 style={{ color: '#ffffff', fontFamily: "'Cormorant Garamond', serif", fontSize: '1.1rem', margin: 0 }}>
                Legal Assistant
              </h3>
              <p style={{ color: '#a0a0a0', fontSize: '0.8rem', margin: 0 }}>
                Chat with us
              </p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-[#2d3142] rounded transition-colors"
              style={{ color: '#d4af37' }}
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div
            className="flex-1 overflow-y-auto p-4 space-y-4"
            style={{ background: '#0a0e27' }}
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className="max-w-xs px-4 py-2 rounded-lg"
                  style={{
                    background: message.type === 'user' ? '#d4af37' : 'rgba(212, 175, 55, 0.1)',
                    color: message.type === 'user' ? '#0a0e27' : '#e0e0e0',
                    border: message.type === 'user' ? 'none' : '1px solid rgba(212, 175, 55, 0.2)',
                  }}
                >
                  <p style={{ margin: 0, fontSize: '0.9rem', whiteSpace: 'pre-wrap' }}>
                    {message.content}
                  </p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div
                  className="px-4 py-2 rounded-lg"
                  style={{
                    background: 'rgba(212, 175, 55, 0.1)',
                    border: '1px solid rgba(212, 175, 55, 0.2)',
                  }}
                >
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-[#d4af37] animate-bounce" />
                    <div className="w-2 h-2 rounded-full bg-[#d4af37] animate-bounce" style={{ animationDelay: '0.1s' }} />
                    <div className="w-2 h-2 rounded-full bg-[#d4af37] animate-bounce" style={{ animationDelay: '0.2s' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSendMessage}
            className="p-4 flex gap-2"
            style={{
              borderTop: '1px solid rgba(212, 175, 55, 0.2)',
              background: '#1a1f3a',
            }}
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 px-3 py-2 rounded border-2 text-sm"
              style={{
                background: 'rgba(212, 175, 55, 0.05)',
                borderColor: 'rgba(212, 175, 55, 0.2)',
                color: '#ffffff',
              }}
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="p-2 rounded transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-110"
              style={{
                background: '#d4af37',
                color: '#0a0e27',
              }}
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
