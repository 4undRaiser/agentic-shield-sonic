"use client";

import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { PaperAirplaneIcon } from '@heroicons/react/24/solid';
import { ArrowPathIcon, TrashIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';
import { useAgent } from "@/app/hooks/useAgent";
import ReactMarkdown from 'react-markdown';


interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  id?: string;
}

interface ChatHistory {
  id: string;
  title: string;
  timestamp: string;
  preview: string;
  messages: Message[];
}

const MESSAGE_LIMIT = 400;

const getDailyMessageCount = () => {
  const today = new Date().toDateString();
  const storedData = localStorage.getItem('chatMessageCount');
  if (storedData) {
    const data = JSON.parse(storedData);
    if (data.date === today) {
      return data.count;
    }
  }
  return 0;
};

const incrementDailyMessageCount = () => {
  const today = new Date().toDateString();
  const currentCount = getDailyMessageCount();
  localStorage.setItem('chatMessageCount', JSON.stringify({
    date: today,
    count: currentCount + 1
  }));
};

/**
 * Home page for the AgentKit Quickstart
 *
 * @returns {React.ReactNode} The home page
 */
export default function ChatPage() {
  const [input, setInput] = useState('');
  const [messageCount, setMessageCount] = useState(0);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [chatHistories, setChatHistories] = useState<ChatHistory[]>([]);
  const [currentChatId, setCurrentChatId] = useState<string | undefined>();
  const [displayedMessages, setDisplayedMessages] = useState<Message[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const [shouldAutoScroll, setShouldAutoScroll] = useState(true);
  const { messages: agentMessages, sendMessage, isThinking, resetMessages } = useAgent();
  const [isUserScrolling, setIsUserScrolling] = useState(false);
  const lastScrollTime = useRef<number>(0);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);

  // Memoize the messages array to prevent unnecessary re-renders with proper typing
  const messages = useMemo<Message[]>(() => agentMessages.map(msg => ({
    role: msg.sender === 'user' ? 'user' as const : 'assistant' as const,
    content: msg.text,
    timestamp: new Date().toISOString(),
    id: `${msg.sender}-${msg.text}-${Date.now()}`
  })), [agentMessages]);

  // Add a function to create a new chat
  const createNewChat = useCallback(() => {
    setCurrentChatId(undefined);
    setDisplayedMessages([]);
    resetMessages?.();
  }, [resetMessages]);

  // Toggle drawer
  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  // Load chat histories from localStorage on mount
  useEffect(() => {
    const savedChats = localStorage.getItem('chatHistories');
    if (savedChats) {
      const parsedChats = JSON.parse(savedChats) as ChatHistory[];
      setChatHistories(parsedChats);
      
      // If there's a current chat ID in localStorage, load it
      const savedCurrentChatId = localStorage.getItem('currentChatId');
      if (savedCurrentChatId && parsedChats.find((chat: ChatHistory) => chat.id === savedCurrentChatId)) {
        setCurrentChatId(savedCurrentChatId);
        const selectedChat = parsedChats.find((chat: ChatHistory) => chat.id === savedCurrentChatId);
        if (selectedChat) {
          setDisplayedMessages(selectedChat.messages);
        }
      }
    }
  }, []); // Empty dependency array since this should only run once on mount

  // Update displayed messages and chat history when agent messages change
  useEffect(() => {
    if (messages.length === 0) return; // Skip if no messages

    // Get the latest message
    const latestMessage = messages[messages.length - 1];
    
    // Check if the message is already in displayed messages
    const isDuplicate = displayedMessages.some(msg => 
      msg.content === latestMessage.content && 
      msg.role === latestMessage.role &&
      Math.abs(new Date(msg.timestamp).getTime() - new Date(latestMessage.timestamp).getTime()) < 1000
    );

    if (isDuplicate) return; // Skip if this is a duplicate message

    // Update displayed messages by appending only the latest message
    setDisplayedMessages(prev => {
      // If this is a new chat and it's the first message, start fresh
      if (!currentChatId && prev.length === 0) {
        return [latestMessage];
      }
      // Otherwise, append the latest message
      return [...prev, latestMessage];
    });

    // Handle chat creation or update
    if (!currentChatId) {
      // Create new chat if none exists
      const newChat: ChatHistory = {
        id: Date.now().toString(),
        title: latestMessage.content.slice(0, 30) + '...',
        timestamp: new Date().toISOString(),
        preview: latestMessage.content,
        messages: [latestMessage] // Only use the latest message for new chats
      };
      setChatHistories(prev => [newChat, ...prev]);
      setCurrentChatId(newChat.id);
    } else {
      // Update existing chat by appending the latest message
      setChatHistories(prev => prev.map(chat => 
        chat.id === currentChatId 
          ? { 
              ...chat, 
              messages: [...chat.messages, latestMessage],
              preview: latestMessage.content // Update preview with latest message
            }
          : chat
      ));
    }
  }, [messages, currentChatId, displayedMessages]);

  // Close drawer when selecting a chat
  const handleSelectChat = useCallback((chatId: string) => {
    const selectedChat = chatHistories.find(chat => chat.id === chatId);
    if (selectedChat) {
      setCurrentChatId(chatId);
      setDisplayedMessages(selectedChat.messages);
      setIsDrawerOpen(false); // Close drawer after selection
    }
  }, [chatHistories]);

  // Handle message submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isThinking) return;

    if (messageCount >= MESSAGE_LIMIT) {
      alert('You have reached your daily message limit. Please try again tomorrow.');
      return;
    }

    const message = input;
    setInput('');
    incrementDailyMessageCount();
    setMessageCount(prev => prev + 1);
    
    // Send message to agent and wait for response
    try {
      // Clear displayed messages if this is a new chat
      if (!currentChatId) {
        setDisplayedMessages([]);
      }
      await sendMessage(message);
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  // Update message count on mount
  useEffect(() => {
    const count = getDailyMessageCount();
    setMessageCount(count);
  }, []);

  // Save chat histories to localStorage
  useEffect(() => {
    if (chatHistories.length > 0) {
      const timeoutId = setTimeout(() => {
        localStorage.setItem('chatHistories', JSON.stringify(chatHistories));
      }, 0);
      return () => clearTimeout(timeoutId);
    }
  }, [chatHistories]);

  // Save current chat ID
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (currentChatId) {
        localStorage.setItem('currentChatId', currentChatId);
      } else {
        localStorage.removeItem('currentChatId');
      }
    }, 0);
    return () => clearTimeout(timeoutId);
  }, [currentChatId]);

  // Modify scroll event handler
  useEffect(() => {
    const chatContainer = chatContainerRef.current;
    if (!chatContainer) return;

    const handleScroll = () => {
      const now = Date.now();
      const { scrollTop, scrollHeight, clientHeight } = chatContainer;
      const isNearBottom = scrollHeight - scrollTop - clientHeight < 100;

      // Clear any existing timeout
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }

      // Set user scrolling state
      setIsUserScrolling(true);
      lastScrollTime.current = now;

      // Reset user scrolling state after 1 second of no scrolling
      scrollTimeout.current = setTimeout(() => {
        setIsUserScrolling(false);
      }, 1000);

      // Only enable auto-scroll if user is near bottom
      setShouldAutoScroll(isNearBottom);
    };

    chatContainer.addEventListener('scroll', handleScroll);
    return () => {
      chatContainer.removeEventListener('scroll', handleScroll);
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }
    };
  }, []);

  // Modify scroll to bottom function to use useCallback
  const scrollToBottom = useCallback(() => {
    if (shouldAutoScroll && !isUserScrolling && (Date.now() - lastScrollTime.current > 1000)) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [shouldAutoScroll, isUserScrolling]);

  // Modify the messages effect to be more strict about when to scroll
  useEffect(() => {
    const scrollIfNeeded = () => {
      if (displayedMessages.length > 0) {
        const lastMessage = displayedMessages[displayedMessages.length - 1];
        const isNewMessage = Date.now() - new Date(lastMessage.timestamp).getTime() < 500;
        
        if (isNewMessage && !isUserScrolling && shouldAutoScroll) {
          scrollToBottom();
        }
      }
    };
    scrollIfNeeded();
  }, [displayedMessages, isUserScrolling, shouldAutoScroll, scrollToBottom]);

  const handleDeleteChat = (chatId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this chat history?')) {
      setChatHistories(prev => prev.filter(chat => chat.id !== chatId));
      if (currentChatId === chatId) {
        setCurrentChatId(undefined);
        setDisplayedMessages([]);
        resetMessages?.(); // Reset the agent messages if the function exists
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#000000] via-[#0a0a0a] to-[#000000] relative">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-2 h-2 bg-[#fdee30] rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-1 h-1 bg-[#fefefe] rounded-full animate-bounce"></div>
        <div className="absolute bottom-40 left-1/4 w-3 h-3 bg-[#fdee30] rounded-full animate-ping"></div>
        <div className="absolute top-1/2 right-1/3 w-1 h-1 bg-[#fefefe] rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-2 h-2 bg-[#fdee30] rounded-full animate-bounce"></div>
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #fefefe 1px, transparent 0)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Chat History Drawer */}
      <div className={`fixed left-0 top-0 h-full w-80 bg-[#000000] border-r-2 border-[#fdee30] transform transition-transform duration-300 ease-in-out z-50 ${
        isDrawerOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* Drawer Header */}
          <div className="flex items-center justify-between p-6 border-b border-[#fdee30]/30">
            <h2 className="text-[#fdee30] font-montserrat font-bold text-xl">Chat History</h2>
            <button
              onClick={toggleDrawer}
              className="text-[#fdee30] hover:text-[#ffe600] transition-colors duration-200"
            >
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>

          {/* Drawer Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {chatHistories.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-[#fefefe]/60 font-montserrat">No chat history yet</p>
                <p className="text-[#fefefe]/40 text-sm mt-2">Start a conversation to see it here</p>
              </div>
            ) : (
              chatHistories.map((chat) => (
                <div
                  key={chat.id}
                  onClick={() => handleSelectChat(chat.id)}
                  className={`p-4 rounded-lg cursor-pointer transition-all duration-200 border-2 ${
                    currentChatId === chat.id
                      ? 'bg-[#fdee30]/20 border-[#fdee30] text-[#fdee30]'
                      : 'bg-[#18181b] border-[#fefefe]/20 text-[#fefefe] hover:bg-[#23232a] hover:border-[#fdee30]/50'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-montserrat font-semibold text-sm truncate mb-1">
                        {chat.title}
                      </h3>
                      <p className="text-xs opacity-70 truncate mb-2">
                        {chat.preview}
                      </p>
                      <p className="text-xs opacity-50">
                        {new Date(chat.timestamp).toLocaleDateString()}
                      </p>
                    </div>
                    <button
                      onClick={(e) => handleDeleteChat(chat.id, e)}
                      className="text-red-400 hover:text-red-300 transition-colors duration-200 ml-2"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Drawer Footer */}
          <div className="p-4 border-t border-[#fdee30]/30">
            <button
              onClick={createNewChat}
              className="w-full bg-[#fdee30] text-[#000000] rounded-lg px-4 py-3 font-montserrat font-semibold hover:bg-[#ffe600] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#fdee30]/60"
            >
              <ArrowPathIcon className="h-5 w-5 inline mr-2" />
              New Chat
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <main 
        className={`flex flex-col h-screen relative transition-all duration-300 ease-in-out`} 
        style={{ 
          zIndex: 1,
          paddingTop: '5rem'
        }}
      >
        {/* Header with Drawer Toggle and New Chat Button */}
        <div className="flex justify-between items-center mb-6 px-4 z-20">
          <button
            onClick={toggleDrawer}
            className="bg-[#18181b] border-2 border-[#fdee30] text-[#fdee30] rounded-lg px-4 py-2 shadow-lg hover:bg-[#23232a] hover:border-[#ffe600] focus:outline-none focus:ring-2 focus:ring-[#fdee30]/60 transition-all duration-200 flex items-center space-x-2 font-montserrat font-semibold"
          >
            <Bars3Icon className="h-5 w-5" />
            <span>History</span>
          </button>

          <button
            onClick={createNewChat}
            className="bg-[#18181b] border-2 border-[#fdee30] text-[#fdee30] rounded-lg px-6 py-2 shadow-lg hover:bg-[#23232a] hover:border-[#ffe600] focus:outline-none focus:ring-2 focus:ring-[#fdee30]/60 transition-all duration-200 flex items-center space-x-2 font-montserrat font-semibold"
          >
            <ArrowPathIcon className="h-5 w-5" />
            <span>New Chat</span>
          </button>
        </div>

        {/* Chat Messages */}
        <div 
          ref={chatContainerRef}
          className="flex-1 overflow-y-auto px-4 space-y-6 py-4 max-w-4xl mx-auto w-full flex flex-col"
        >
          {displayedMessages.length === 0 ? (
            <div className="text-center w-full">
              <div className="inline-flex items-center space-x-2 bg-[#fdee30]/10 border border-[#fdee30]/30 rounded-full px-6 py-3 mb-4">
                <div className="w-3 h-3 bg-[#fdee30] rounded-full animate-pulse"></div>
                <span className="text-[#fdee30] font-montserrat font-semibold text-sm tracking-wide">
                  AI SECURITY AGENT
                </span>
              </div>
              <p className="text-[#fefefe]/70 font-montserrat text-lg">Start chatting with your Web3 Security Guardian...</p>
            </div>
          ) : (
            displayedMessages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                } w-full`}
              >
                {message.role === 'assistant' && (
                  <div className="mr-3 flex-shrink-0">
                    <div className="w-10 h-10 rounded-xl bg-[#18181b] border-2 border-[#fdee30] shadow-lg flex items-center justify-center overflow-hidden">
                      <img 
                        src="/lo-go.png" 
                        alt="AI Assistant" 
                        className="w-8 h-8 object-contain"
                      />
                    </div>
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-lg p-4 ${
                    message.role === 'user'
                      ? 'bg-[#18181b] text-[#fefefe] border-2 border-[#fdee30] shadow-lg'
                      : 'bg-[#0a0a0a] text-[#fefefe] border border-[#fefefe]/20 shadow-lg'
                  }`}
                >
                  <div className="prose prose-sm max-w-none prose-invert">
                    <ReactMarkdown
                      components={{
                        p: ({ node, ...props }) => <p className="text-base font-medium text-[#fefefe]" {...props} />,
                        h1: ({ node, ...props }) => <h1 className="text-2xl font-bold mt-4 mb-2 text-[#fefefe]" {...props} />,
                        h2: ({ node, ...props }) => <h2 className="text-xl font-bold mt-4 mb-2 text-[#fefefe]" {...props} />,
                        h3: ({ node, ...props }) => <h3 className="text-lg font-bold mt-4 mb-2 text-[#fefefe]" {...props} />,
                        ul: ({ node, ...props }) => <ul className="list-disc pl-4 my-2 text-[#fefefe]" {...props} />,
                        ol: ({ node, ...props }) => <ol className="list-decimal pl-4 my-2 text-[#fefefe]" {...props} />,
                        li: ({ node, ...props }) => <li className="my-1 text-[#fefefe]" {...props} />,
                        code: ({ children, className, ...props }: any) => {
                          const match = /language-(\w+)/.exec(className || '');
                          return !match ? (
                            <code className="bg-[#fdee30]/20 text-[#fdee30] rounded px-1 py-0.5 text-sm border border-[#fdee30]/30" {...props}>
                              {children}
                            </code>
                          ) : (
                            <code className="block bg-[#18181b] text-[#fefefe] rounded p-2 my-2 text-sm overflow-x-auto border border-[#fefefe]/20" {...props}>
                              {children}
                            </code>
                          );
                        },
                        pre: ({ node, ...props }) => <pre className="bg-[#18181b] text-[#fefefe] rounded p-2 my-2 overflow-x-auto border border-[#fefefe]/20" {...props} />,
                        a: ({ node, ...props }) => <a className="text-[#fdee30] hover:text-[#ffe600] underline" {...props} />,
                        blockquote: ({ node, ...props }) => <blockquote className="border-l-4 border-[#fdee30] pl-4 my-2 italic text-[#fefefe]/80" {...props} />,
                      }}
                    >
                      {message.content}
                    </ReactMarkdown>
                  </div>
                </div>
                {message.role === 'user' && (
                  <div className="ml-3 flex-shrink-0">
                    <div className="w-10 h-10 rounded-xl bg-[#18181b] border-2 border-[#fdee30] shadow-lg flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-[#fdee30]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
          {isThinking && (
            <div className="flex justify-start w-full">
              <div className="max-w-[80%] rounded-lg p-4 bg-[#0a0a0a] border border-[#fefefe]/20 shadow-lg">
                <div className="flex space-x-3">
                  <div className="w-3 h-3 bg-[#fdee30] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-3 h-3 bg-[#fdee30] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-3 h-3 bg-[#fdee30] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input Form */}
        <div className="mt-auto">
          <div className="text-center text-sm text-[#fefefe]/60 mb-2 font-montserrat">
            Messages remaining today: <span className="text-[#fdee30] font-semibold">{MESSAGE_LIMIT - messageCount}</span>
          </div>
          <form
            onSubmit={handleSubmit}
            className="bg-[#0a0a0a] p-4 border-t border-[#fefefe]/10 shadow-lg"
          >
            <div className="w-full px-4 flex space-x-2 max-w-4xl mx-auto">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={messageCount >= MESSAGE_LIMIT ? "Daily message limit reached" : "Ask about Web3 security..."}
                className="flex-1 rounded-lg bg-[#18181b] border-2 border-[#fefefe]/20 px-4 py-3 text-[#fefefe] placeholder-[#fefefe]/50 focus:outline-none focus:border-[#fdee30] focus:ring-2 focus:ring-[#fdee30]/20 transition-all duration-200 text-base font-medium font-montserrat"
                disabled={isThinking || messageCount >= MESSAGE_LIMIT}
              />
              <button
                type="submit"
                disabled={isThinking || messageCount >= MESSAGE_LIMIT}
                className="bg-[#fdee30] text-[#000000] rounded-lg px-4 py-2 shadow-lg hover:bg-[#ffe600] focus:outline-none focus:ring-2 focus:ring-[#fdee30]/60 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed font-montserrat font-semibold"
              >
                <PaperAirplaneIcon className="h-6 w-6" />
              </button>
            </div>
          </form>
        </div>
      </main>

      {/* Overlay for mobile drawer */}
      {isDrawerOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={toggleDrawer}
        />
      )}
    </div>
  );
}
