import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import DocumentsView from '@/components/assistant/DocumentsView';
import { 
  Plus, 
  FileText, 
  AlertTriangle, 
  LayoutList, 
  MessageSquare,
  Send,
  Paperclip,
  LogOut,
  PanelLeftClose,
  PanelLeft,
  FolderOpen,
  Zap,
  FileSearch,
  ShieldAlert,
  FileCheck,
  ChevronDown,
  ChevronRight
} from 'lucide-react';

type ActiveView = 'assistant' | 'documents';

interface Matter {
  id: string;
  title: string;
  timestamp: Date;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const Assistant = () => {
  const { user, isAuthenticated, logout, getToken } = useAuth();
  const navigate = useNavigate();
  const [matters, setMatters] = useState<Matter[]>([]);
  const [selectedMatter, setSelectedMatter] = useState<string | null>(null);
  const [isLoadingMatters, setIsLoadingMatters] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [automationsExpanded, setAutomationsExpanded] = useState(true);
  const [selectedAutomation, setSelectedAutomation] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<ActiveView>('assistant');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const automations = [
    { id: 'summary', icon: FileSearch, title: 'Краткое резюме документа', active: false },
    { id: 'contract', icon: FileCheck, title: 'Анализ договора', active: false },
    { id: 'risks', icon: ShieldAlert, title: 'Анализ рисков', active: false },
  ];

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/auth');
    }
  }, [isAuthenticated, navigate]);

  // Fetch chats from database when user is available
  useEffect(() => {
    const fetchChats = async () => {
      if (!user?.id) return;

      setIsLoadingMatters(true);
      try {
        const token = getToken();
        const headers: HeadersInit = {
          'Content-Type': 'application/json',
        };
        if (token) {
          headers['Authorization'] = `Bearer ${token}`;
        }
        
        const response = await fetch(`http://localhost:4000/chats/${user.id}`, {
          headers,
        });
        
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({ 
            error: `HTTP ${response.status}: ${response.statusText}` 
          }));
          console.error('Failed to fetch chats:', {
            status: response.status,
            statusText: response.statusText,
            error: errorData
          });
          throw new Error(errorData.error || `Failed to fetch chats: ${response.status}`);
        }

        const data = await response.json();
        console.log('Chats fetched successfully:', data);
        
        // Map chats to matters format and fetch first user message for each chat
        const fetchedMatters: Matter[] = await Promise.all(
          (data.chats || []).map(async (chat: any) => {
            let title = 'Новое дело';
            
            try {
              // Fetch messages from FastAPI to get the first user message
              const conversationId = chat.id;
              const token = getToken();
              const headers: HeadersInit = {
                'Content-Type': 'application/json',
              };
              if (token) {
                headers['Authorization'] = `Bearer ${token}`;
              }
              
              const messagesResponse = await fetch(`http://localhost:8000/chat/${conversationId}/messages`, {
                headers,
              });
              
              if (messagesResponse.ok) {
                const messagesData = await messagesResponse.json();
                const messages = messagesData.messages || [];
                
                // Find the first user message
                const firstUserMessage = messages.find((msg: any) => msg.role === 'user');
                
                if (firstUserMessage && firstUserMessage.content) {
                  // Get first 10-12 characters of the input chat text
                  const messageText = firstUserMessage.content.trim();
                  if (messageText.length > 0) {
                    title = messageText.length > 12 
                      ? messageText.substring(0, 12) + '...' 
                      : messageText;
                  }
                }
              }
            } catch (error) {
              console.warn(`Failed to fetch messages for chat ${chat.id}:`, error);
              // Keep default title if fetch fails
            }
            
            return {
              id: `chat-${chat.id}`,
              title: title,
              timestamp: new Date(chat.created_at),
            };
          })
        );

        console.log('Mapped matters:', fetchedMatters);
        setMatters(fetchedMatters);
      } catch (error: any) {
        console.error('Error fetching chats:', error);
        console.error('Error details:', {
          message: error.message,
          stack: error.stack
        });
        // Keep empty array on error - user might not have any chats yet
        setMatters([]);
      } finally {
        setIsLoadingMatters(false);
      }
    };

    if (user?.id) {
      fetchChats();
    }
  }, [user?.id]);

  // Fetch messages when a matter is selected
  useEffect(() => {
    const loadMessages = async () => {
      // Extract conversation ID from selectedMatter (remove 'chat-' prefix if present)
      const conversationId = selectedMatter 
        ? (selectedMatter.startsWith('chat-') ? selectedMatter.substring(5) : selectedMatter)
        : null;
      
      console.log('=== Loading messages for selected matter ===');
      console.log('Selected matter:', selectedMatter);
      console.log('Conversation ID:', conversationId);
      
      if (!conversationId) {
        console.log('No conversation ID - clearing messages');
        setMessages([]);
        return;
      }

      try {
        const token = getToken();
        const headers: HeadersInit = {
          'Content-Type': 'application/json',
        };
        if (token) {
          headers['Authorization'] = `Bearer ${token}`;
        }
        
        console.log('Fetching messages from:', `http://localhost:8000/chat/${conversationId}/messages`);
        const response = await fetch(`http://localhost:8000/chat/${conversationId}/messages`, {
          headers,
        });
        
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({ 
            error: `HTTP ${response.status}: ${response.statusText}` 
          }));
          console.error('Failed to fetch messages:', {
            status: response.status,
            statusText: response.statusText,
            error: errorData
          });
          
          // If conversation doesn't exist yet, just clear messages (it's a new chat)
          if (response.status === 404) {
            console.log('Conversation not found - treating as new chat');
            setMessages([]);
            return;
          }
          
          throw new Error(errorData.error || `Failed to fetch messages: ${response.status}`);
        }

        const data = await response.json();
        console.log('Messages fetched successfully:', data);
        
        // Convert messages to ChatMessage format
        const fetchedMessages: ChatMessage[] = (data.messages || []).map((msg: any) => ({
          role: msg.role,
          content: msg.content,
        }));

        console.log('Setting messages:', fetchedMessages);
        setMessages(fetchedMessages);
      } catch (error: any) {
        console.error('Error fetching messages:', error);
        // On error, just clear messages - user can still send new messages
        setMessages([]);
      }
    };

    loadMessages();
  }, [selectedMatter]); // Reload messages when selectedMatter changes

  if (!isAuthenticated || !user) {
    return null;
  }

  const handleNewMatter = async (): Promise<string | null> => {
    console.log('handleNewMatter called');
    if (!user?.id) {
      console.error('User ID not available');
      return null;
    }

    try {
      // Generate a unique session ID as UUID
      const sessionId = crypto.randomUUID();
      console.log('Generated session ID:', sessionId);
      
      // Call API to create chat in database
      const token = getToken();
      const headers: HeadersInit = {
        'Content-Type': 'application/json',
      };
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      
      const response = await fetch('http://localhost:4000/chats', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          user_id: user.id,
          session_id: sessionId,
          chat_summary: 'Новое дело',
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ 
          error: `HTTP ${response.status}: ${response.statusText}` 
        }));
        console.error('Error creating chat:', errorData);
        throw new Error(errorData.error || 'Failed to create chat');
      }

      const data = await response.json();
      const chat = data.chat;
      console.log('Chat created:', chat);

      // Create matter from chat data
      // Use 'chat-' prefix to avoid conflicts with hardcoded matter IDs
      const newMatter: Matter = {
        id: `chat-${chat.id}`,
        title: chat.chat_summary || 'Новое дело',
        timestamp: new Date(chat.created_at),
      };

      console.log('New matter created:', newMatter);

      // Add new matter to the beginning of the list
      setMatters((prevMatters) => [newMatter, ...prevMatters]);
      setSelectedMatter(newMatter.id);
      
      console.log('Matter added and selected:', newMatter.id);
      
      // Return the chat ID (not the matter ID with 'chat-' prefix)
      return chat.id.toString();
    } catch (error: any) {
      console.error('Error creating new matter:', error);
      // Optionally show an error toast to the user
      return null;
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Extract conversation ID from selectedMatter (remove 'chat-' prefix if present)
  const getConversationId = (): string | null => {
    console.log('getConversationId called - selectedMatter:', selectedMatter);
    if (!selectedMatter) {
      console.log('No selectedMatter - returning null');
      return null;
    }
    // If selectedMatter is in format 'chat-123', extract '123'
    // Otherwise use it as-is
    const conversationId = selectedMatter.startsWith('chat-') 
      ? selectedMatter.substring(5) 
      : selectedMatter;
    console.log('Extracted conversation_id:', conversationId, 'from selectedMatter:', selectedMatter);
    return conversationId;
  };

  const handleSendMessage = async () => {
    console.log('=== handleSendMessage called ===');
    const message = inputValue.trim();
    console.log('Input message:', message);
    console.log('Is streaming:', isStreaming);
    
    if (!message || isStreaming) {
      console.log('Returning early - message empty or already streaming');
      return;
    }

    let conversationId = getConversationId();
    console.log('Conversation ID:', conversationId);
    console.log('Selected matter:', selectedMatter);
    
    if (!conversationId) {
      console.log('No conversation ID - creating new matter');
      // If no matter is selected, create a new one first
      const newConversationId = await handleNewMatter();
      if (!newConversationId) {
        console.error('Failed to create new matter');
        alert('Не удалось создать новое дело. Пожалуйста, попробуйте снова.');
        return;
      }
      conversationId = newConversationId;
      console.log('New conversation ID obtained:', conversationId);
    }

    // Add user message immediately
    const userMessage: ChatMessage = { role: 'user', content: message };
    console.log('Adding user message to UI:', userMessage);
    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsStreaming(true);

    // Update matter title with first 10-12 characters of the message
    if (selectedMatter) {
      const titleText = message.trim();
      const newTitle = titleText.length > 12 
        ? titleText.substring(0, 12) + '...' 
        : titleText || 'Новое дело';
      
      setMatters((prevMatters) =>
        prevMatters.map((matter) =>
          matter.id === selectedMatter
            ? { ...matter, title: newTitle }
            : matter
        )
      );
      console.log('Updated matter title to:', newTitle);
    }

    // Add placeholder assistant message for streaming
    setMessages((prev) => [...prev, { role: 'assistant', content: '' }]);

    try {
      // First, update chat_session with user_id in Node.js server
      if (user?.id) {
        console.log('Updating chat session with user_id:', user.id);
        try {
          const sessionUpdateBody = {
            conversation_id: conversationId,
            user_id: user.id,
          };
          const token = getToken();
          const sessionHeaders: HeadersInit = {
            'Content-Type': 'application/json',
          };
          if (token) {
            sessionHeaders['Authorization'] = `Bearer ${token}`;
          }
          
          console.log('Session update request:', {
            url: 'http://localhost:4000/chat-session/update',
            method: 'POST',
            body: sessionUpdateBody
          });
          
          const sessionResponse = await fetch('http://localhost:4000/chat-session/update', {
            method: 'POST',
            headers: sessionHeaders,
            body: JSON.stringify(sessionUpdateBody),
          });
          
          console.log('Session update response status:', sessionResponse.status);
          if (sessionResponse.ok) {
            const sessionData = await sessionResponse.json().catch(() => null);
            console.log('Session update response data:', sessionData);
          }
        } catch (sessionError) {
          // Log but don't fail - chat session update is not critical
          console.warn('Failed to update chat_session:', sessionError);
        }
      }

      // Then send message to FastAPI for streaming
      const requestBody = {
        conversation_id: conversationId,
        message: message,
      };
      
      const token = getToken();
      const streamHeaders: HeadersInit = {
        'Content-Type': 'application/json',
      };
      if (token) {
        streamHeaders['Authorization'] = `Bearer ${token}`;
      }
      
      console.log('=== Sending POST request to FastAPI ===');
      console.log('URL: http://localhost:8000/chat/stream');
      console.log('Method: POST');
      console.log('Headers:', streamHeaders);
      console.log('Request body:', requestBody);
      console.log('Request body (stringified):', JSON.stringify(requestBody));
      
      const response = await fetch('http://localhost:8000/chat/stream', {
        method: 'POST',
        headers: streamHeaders,
        body: JSON.stringify(requestBody),
      });

      console.log('Response received:', {
        status: response.status,
        statusText: response.statusText,
        ok: response.ok,
        headers: Object.fromEntries(response.headers.entries())
      });

      if (!response.ok) {
        const errorText = await response.text().catch(() => '');
        console.error('Response not OK - error text:', errorText);
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      // Handle SSE stream
      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        console.error('No response body reader available');
        throw new Error('No response body');
      }

      console.log('Starting SSE stream processing...');
      let buffer = '';
      let currentEvent: string | null = null;
      let eventCount = 0;

      while (true) {
        const { done, value } = await reader.read();
        
        if (done) {
          console.log('Stream reading done - buffer remaining:', buffer);
          break;
        }

        const chunk = decoder.decode(value, { stream: true });
        console.log(`Received chunk (${chunk.length} bytes):`, chunk);
        buffer += chunk;
        const lines = buffer.split('\n');
        buffer = lines.pop() || ''; // Keep incomplete line in buffer

        console.log(`Processing ${lines.length} lines, buffer: "${buffer}"`);

        for (let i = 0; i < lines.length; i++) {
          const line = lines[i].trim();
          console.log(`Line ${i}:`, line);
          
          if (line.startsWith('event: ')) {
            currentEvent = line.substring(7).trim();
            console.log('Event type detected:', currentEvent);
          } else if (line.startsWith('data: ')) {
            const jsonData = line.substring(6).trim();
            console.log('Data line:', jsonData);
            console.log('Current event:', currentEvent);
            
            if (currentEvent && jsonData) {
              try {
                const data = JSON.parse(jsonData);
                eventCount++;
                console.log(`=== SSE Event #${eventCount}: ${currentEvent} ===`);
                console.log('Event data:', data);

                switch (currentEvent) {
                  case 'start':
                    console.log('Stream started - conversation_id:', data.conversation_id);
                    break;
                  
                  case 'delta':
                    console.log('Delta text:', data.text);
                    // Append delta text to the last (assistant) message
                    setMessages((prev) => {
                      if (prev.length === 0) return prev;
                      const lastMessage = prev[prev.length - 1];
                      if (lastMessage && lastMessage.role === 'assistant') {
                        // Create new array with updated last message
                        return [
                          ...prev.slice(0, -1),
                          { ...lastMessage, content: lastMessage.content + (data.text || '') }
                        ];
                      }
                      return prev;
                    });
                    break;
                  
                  case 'ping':
                    console.log('Keep-alive ping - timestamp:', data.ts);
                    break;
                  
                  case 'done':
                    console.log('Stream completed - conversation_id:', data.conversation_id);
                    break;
                  
                  case 'error':
                    console.error('Error event received:', data.message);
                    throw new Error(data.message || 'Unknown error');
                }
              } catch (e) {
                console.error('Error parsing SSE data:', e, jsonData);
              }
            }
            currentEvent = null; // Reset after processing data
          }
        }
      }

      console.log(`Stream processing complete - processed ${eventCount} events`);

      // Clean up any empty assistant message if streaming failed
      setMessages((prev) => {
        const last = prev[prev.length - 1];
        if (last && last.role === 'assistant' && !last.content) {
          console.log('Cleaning up empty assistant message');
          return prev.slice(0, -1);
        }
        return prev;
      });

    } catch (error: any) {
      console.error('=== Error in handleSendMessage ===');
      console.error('Error type:', error.constructor.name);
      console.error('Error message:', error.message);
      console.error('Error stack:', error.stack);
      console.error('Full error object:', error);
      
      // Remove placeholder assistant message on error
      setMessages((prev) => {
        if (prev.length > 0 && prev[prev.length - 1].role === 'assistant' && !prev[prev.length - 1].content) {
          console.log('Removing placeholder assistant message due to error');
          return prev.slice(0, -1);
        }
        return prev;
      });

      // Add error message
      setMessages((prev) => [...prev, {
        role: 'assistant',
        content: `Ошибка: ${error.message || 'Не удалось отправить сообщение'}`,
      }]);
    } finally {
      console.log('=== handleSendMessage finished - setting isStreaming to false ===');
      setIsStreaming(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleAttachDocument = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      console.log('File selected:', file.name, file.type, file.size);
      // TODO: Handle file upload - you can add file upload logic here
      // For example, upload to server, extract text, etc.
      
      // For now, just show the file name in the input
      setInputValue(`Документ: ${file.name}`);
      
      // Reset the input so the same file can be selected again
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const actionCards = [
    {
      icon: FileText,
      title: 'Сделать краткое резюме документа',
      subtitle: 'Договор, иск, претензия, судебное решение',
    },
    {
      icon: AlertTriangle,
      title: 'Найти риски и проблемные места',
      subtitle: 'Потенциальные слабости и опасные формулировки',
    },
    {
      icon: LayoutList,
      title: 'Разобрать структуру документа',
      subtitle: 'Обязанности, сроки, ответственность, требования',
    },
    {
      icon: MessageSquare,
      title: 'Задать вопрос по документу',
      subtitle: 'Анализ по вашему конкретному запросу',
    },
  ];

  return (
    <div className="h-screen bg-[#1a1a1a] text-white flex flex-col">
      {/* Top Header Bar */}
      <div className="h-14 bg-[#141414] border-b border-[#2a2a2a] flex items-center justify-between px-4">
        {/* Left Side - Brand + Toggle */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-[#888] hover:text-white hover:bg-[#2a2a2a]"
          >
            {sidebarOpen ? (
              <PanelLeftClose className="h-5 w-5" />
            ) : (
              <PanelLeft className="h-5 w-5" />
            )}
          </Button>
          <span className="text-xl font-serif text-white tracking-wide">Femida</span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar */}
        <div className={`${sidebarOpen ? 'w-64' : 'w-0'} bg-[#141414] border-r border-[#2a2a2a] flex flex-col transition-all duration-300 overflow-hidden`}>
          <ScrollArea className="flex-1">
            <div className="py-2">
              {/* Документы */}
              <button
                onClick={() => setActiveView('documents')}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                  activeView === 'documents'
                    ? 'text-white bg-[#222]'
                    : 'text-[#aaa] hover:bg-[#222] hover:text-white'
                }`}
              >
                <FolderOpen className="h-4 w-4" />
                <span>Документы</span>
              </button>

              {/* Автоматизации */}
              <div>
                <button
                  onClick={() => setAutomationsExpanded(!automationsExpanded)}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-[#aaa] hover:bg-[#222] hover:text-white transition-colors"
                >
                  <Zap className="h-4 w-4" />
                  <span className="flex-1 text-left">Автоматизации</span>
                  {automationsExpanded ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </button>
                
                {automationsExpanded && (
                  <div className="ml-4 border-l border-[#2a2a2a]">
                    {automations.map((automation) => (
                      <button
                        key={automation.id}
                        onClick={() => automation.active && setSelectedAutomation(automation.id)}
                        className={`w-full flex items-center gap-3 px-4 py-2 text-sm transition-colors ${
                          automation.active
                            ? selectedAutomation === automation.id
                              ? 'text-white bg-[#222]'
                              : 'text-[#aaa] hover:bg-[#222] hover:text-white'
                            : 'text-[#555] cursor-not-allowed'
                        }`}
                      >
                        <automation.icon className="h-4 w-4" />
                        <span className="truncate">{automation.title}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* New Matter Button */}
              <div className="px-3 py-3">
                <Button
                  onClick={handleNewMatter}
                  className="w-full bg-[#2a2a2a] hover:bg-[#3a3a3a] text-white border-0 justify-start gap-2"
                >
                  <Plus className="h-4 w-4" />
                  Новое дело
                </Button>
              </div>

              {/* Recent Matters */}
              <div className="px-3 py-2">
                <span className="text-xs text-[#888] uppercase tracking-wider">Недавние дела</span>
              </div>
              <div className="px-2 space-y-1">
                {matters.map((matter) => (
                  <button
                    key={matter.id}
                    onClick={() => {
                      setSelectedMatter(matter.id);
                      setActiveView('assistant'); // Switch back to assistant view when matter is clicked
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors truncate ${
                      selectedMatter === matter.id
                        ? 'bg-[#2a2a2a] text-white'
                        : 'text-[#aaa] hover:bg-[#222] hover:text-white'
                    }`}
                  >
                    {matter.title}
                  </button>
                ))}
              </div>
            </div>
          </ScrollArea>

          {/* User Info */}
          <div className="p-4 border-t border-[#2a2a2a]">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-white">{user.fullName}</div>
                <div className="text-xs text-[#888]">Партнёр</div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleLogout}
                className="text-[#888] hover:text-white hover:bg-[#2a2a2a]"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {activeView === 'documents' ? (
            <DocumentsView onDocumentClick={(id) => console.log('Document clicked:', id)} />
          ) : (
            <>
              {/* Main Assistant Area - Chat Messages or Greeting */}
              {messages.length > 0 ? (
                <ScrollArea className="flex-1">
                  <div className="max-w-3xl mx-auto px-8 py-6 space-y-6">
                    {messages.map((msg, index) => (
                      <div
                        key={index}
                        className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[80%] rounded-xl p-4 ${
                            msg.role === 'user'
                              ? 'bg-[#2a2a2a] text-white'
                              : 'bg-[#222] text-[#ddd] border border-[#333]'
                          }`}
                        >
                          <div className="whitespace-pre-wrap break-words">{msg.content}</div>
                        </div>
                      </div>
                    ))}
                    {isStreaming && (
                      <div className="flex justify-start">
                        <div className="max-w-[80%] rounded-xl p-4 bg-[#222] text-[#ddd] border border-[#333]">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-[#666] rounded-full animate-pulse" />
                            <span className="text-[#666]">Печатает...</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center px-8">
                  {/* Greeting */}
                  <div className="text-center mb-12">
                    <h1 className="text-4xl font-light text-white mb-3">Добрый день.</h1>
                    <p className="text-lg text-[#888]">Чем Фемида может помочь в работе с документами?</p>
                  </div>

                  {/* Action Cards */}
                  <div className="grid grid-cols-2 gap-4 max-w-2xl w-full">
                    {actionCards.map((card, index) => (
                      <button
                        key={index}
                        className="bg-[#222] hover:bg-[#2a2a2a] border border-[#333] rounded-xl p-5 text-left transition-all hover:border-[#444] group"
                      >
                        <div className="flex items-start gap-3">
                          <div className="p-2 bg-[#2a2a2a] rounded-lg group-hover:bg-[#333] transition-colors">
                            <card.icon className="h-5 w-5 text-[#aaa]" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-medium text-white mb-1">{card.title}</div>
                            <div className="text-xs text-[#666]">{card.subtitle}</div>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Chat Input */}
              <div className="p-6">
                <div className="max-w-3xl mx-auto">
                  <div className="relative">
                    <Input
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Опишите задачу или загрузите документ…"
                      disabled={isStreaming}
                      className="w-full bg-[#222] border-[#333] text-white placeholder:text-[#666] pr-24 py-6 rounded-xl focus-visible:ring-[#444] focus-visible:border-[#444] disabled:opacity-50"
                    />
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileSelect}
                        className="hidden"
                        accept=".pdf,.doc,.docx,.txt,.rtf"
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={handleAttachDocument}
                        className="text-[#666] hover:text-white hover:bg-[#333]"
                        type="button"
                      >
                        <Paperclip className="h-5 w-5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={handleSendMessage}
                        disabled={isStreaming || !inputValue.trim()}
                        className="text-[#666] hover:text-white hover:bg-[#333] disabled:opacity-50"
                      >
                        <Send className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Assistant;
