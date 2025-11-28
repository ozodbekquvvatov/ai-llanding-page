"use client";

import React, { useState, useRef, useEffect } from 'react';
import type { Message } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Send, Plus, Loader2, Square, Bot, Mic, BrainCircuit, MessageSquare, Settings, User, LogOut, Search, Library, PanelRightOpen, PanelRightClose, Edit, Share, Download } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { cn } from '@/lib/utils';
import { generateConversationTitle } from '@/ai/flows/context-aware-conversation-titles';
import Link from 'next/link';

export default function ChatInterface({ chatId }: { chatId?: string }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [conversationTitle, setConversationTitle] = useState('New Conversation');
  const [isRightPanelOpen, setIsRightPanelOpen] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [messages, isLoading]);

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${e.target.scrollHeight}px`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { id: Date.now().toString(), role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `This is a simulated response to: "${input}"\n\n\`\`\`javascript\nconsole.log("Hello, World!");\n\`\`\``,
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsLoading(false);

      if (messages.length > 1 && conversationTitle === "New Conversation") {
        updateConversationTitle([...messages, userMessage, aiResponse]);
      }
    }, 1500);
  };

  const updateConversationTitle = async (currentMessages: Message[]) => {
    const chatHistory = currentMessages.map(m => `${m.role}: ${m.content}`).join('\n');
    try {
      const result = await generateConversationTitle({ chatHistory });
      if (result.title) {
        setConversationTitle(result.title);
      }
    } catch (error) {
      console.error("Error generating conversation title:", error);
    }
  };

  const handleStop = () => {
    setIsLoading(false);
    // Here you would also cancel the AI request
  }

  return (
    <div className="flex h-screen w-full text-white">
      {/* Left Sidebar */}
      <aside className="w-64 flex-shrink-0 bg-white/5 backdrop-blur-lg border-r border-white/10 p-4 flex flex-col">
        <div className="flex items-center gap-2 p-2 mb-4">
            <BrainCircuit className="h-8 w-8 text-primary animate-pulse" />
            <span className="text-xl font-bold">SynapseAI</span>
        </div>
        <div className="mb-4">
            <Button className="w-full justify-start gap-2 button-glow">
                <Plus className="h-4 w-4"/> New Chat
            </Button>
        </div>
        <ScrollArea className="flex-1 -mx-4">
            <div className="px-4 space-y-2">
                 <p className="px-2 text-xs text-muted-foreground">Recent</p>
                 {['Quantum Entanglement', 'React Best Practices', 'History of Rome'].map(chat => (
                     <Button key={chat} variant="ghost" className="w-full justify-start gap-2 truncate">
                         <MessageSquare className="h-4 w-4"/> {chat}
                     </Button>
                 ))}
            </div>
        </ScrollArea>
        <div className="border-t border-white/10 pt-4 -mx-4 px-4">
            <nav className="space-y-1">
                 <Link href="/settings" passHref>
                    <Button variant="ghost" className="w-full justify-start gap-2">
                        <Settings className="h-4 w-4"/> Settings
                    </Button>
                 </Link>
                 <Button variant="ghost" className="w-full justify-start gap-2">
                    <User className="h-4 w-4"/> 
                    <div className="flex flex-col items-start">
                        <span>Synapse User</span>
                        <span className="text-xs text-muted-foreground">Free Plan</span>
                    </div>
                 </Button>
                 <Button variant="ghost" className="w-full justify-start gap-2">
                    <LogOut className="h-4 w-4"/> Log Out
                 </Button>
            </nav>
        </div>
      </aside>

      {/* Center Chat Area */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="flex-shrink-0 flex items-center justify-between h-[80px] border-b border-white/10 px-6 backdrop-blur-sm">
            <div>
                <h1 className="text-xl font-semibold">{conversationTitle}</h1>
                <p className="text-xs text-muted-foreground">Last updated: a few seconds ago</p>
            </div>
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon"><Share className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon"><Download className="h-4 w-4" /></Button>
                <Button variant="ghost" size="icon" onClick={() => setIsRightPanelOpen(p => !p)}>
                    {isRightPanelOpen ? <PanelRightClose className="h-5 w-5" /> : <PanelRightOpen className="h-5 w-5" />}
                </Button>
            </div>
        </header>

        <div className="flex-1 overflow-y-auto" ref={scrollAreaRef}>
            <ScrollArea className="h-full">
                <div className="container mx-auto max-w-4xl px-4 py-8">
                    {messages.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground" style={{height: 'calc(100vh - 260px)'}}>
                            <BrainCircuit className="h-16 w-16 mb-4 text-primary" />
                            <h2 className="text-2xl font-semibold text-white">How can I help you today?</h2>
                        </div>
                    ) : (
                        <div className="space-y-8">
                            {messages.map((message) => (
                                <div key={message.id} className={cn("flex items-start gap-4 animate-fade-in-up", message.role === 'user' ? 'justify-end' : '')}>
                                    {message.role === 'assistant' && (
                                        <Avatar className="h-8 w-8 bg-black">
                                          <Bot className="h-5 w-5 text-primary m-auto"/>
                                        </Avatar>
                                    )}
                                    <div className={cn(
                                        "max-w-[75%] rounded-2xl p-4 text-sm shadow-md", 
                                        message.role === 'user' ? 'bg-gradient-to-br from-[#3A3F47] to-[#2C2F34]' : 'bg-white/5 backdrop-blur-lg border border-white/10'
                                    )}>
                                        <p className="whitespace-pre-wrap">{message.content}</p>
                                    </div>
                                    {message.role === 'user' && (
                                        <Avatar className="h-8 w-8">
                                          <AvatarImage src="https://picsum.photos/seed/user/100/100" />
                                          <AvatarFallback>U</AvatarFallback>
                                        </Avatar>
                                    )}
                                </div>
                            ))}
                            {isLoading && (
                                <div className="flex items-start gap-4 animate-fade-in-up">
                                     <Avatar className="h-8 w-8 bg-black">
                                        <Bot className="h-5 w-5 text-primary m-auto"/>
                                    </Avatar>
                                    <div className="flex items-center gap-2 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 p-4">
                                        <div className="flex gap-1.5">
                                            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" style={{animationDelay: '0s'}}></span>
                                            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" style={{animationDelay: '0.2s'}}></span>
                                            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" style={{animationDelay: '0.4s'}}></span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </ScrollArea>
        </div>

        <div className="flex-shrink-0 border-t border-white/10 px-6 py-4 bg-background/50 backdrop-blur-sm">
            <div className="relative mx-auto max-w-4xl">
                 {isLoading && (
                    <div className="absolute -top-14 left-1/2 -translate-x-1/2">
                        <Button variant="secondary" onClick={handleStop} className="gap-2">
                           <Square className="h-4 w-4" /> Stop Generating
                        </Button>
                    </div>
                )}
                <form onSubmit={handleSubmit}>
                    <Textarea
                        value={input}
                        onChange={handleInputChange}
                        placeholder="Message SynapseAI..."
                        className="min-h-[52px] max-h-48 resize-none rounded-2xl bg-white/5 border-white/10 focus:ring-primary focus:ring-2 p-4 pr-32 transition-all duration-300"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSubmit(e);
                          }
                        }}
                        disabled={isLoading}
                        rows={1}
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                        <Button type="button" size="icon" variant="ghost" disabled={isLoading}>
                            <Plus className="h-5 w-5" />
                        </Button>
                         <Button type="button" size="icon" variant="ghost" disabled={isLoading}>
                            <Mic className="h-5 w-5" />
                        </Button>
                        <Button type="submit" size="icon" disabled={isLoading || !input.trim()} className="button-glow hover:rotate-12 transition-transform duration-300">
                            <Send className="h-5 w-5" />
                        </Button>
                    </div>
                </form>
                <p className="text-xs text-muted-foreground text-center mt-2">
                    SynapseAI can make mistakes. Consider checking important information.
                </p>
            </div>
        </div>
      </main>

      {/* Right Sidebar */}
      <aside className={cn(
          "flex-shrink-0 bg-white/5 backdrop-blur-lg border-l border-white/10 flex flex-col transition-all duration-300 ease-in-out",
          isRightPanelOpen ? 'w-72 p-4' : 'w-0 p-0 overflow-hidden'
      )}>
         <h2 className="text-lg font-semibold mb-4">Tools Panel</h2>
         <div className="relative flex-1">
             <div className="absolute inset-0">
                 <ScrollArea className="h-full">
                     <div className="space-y-4">
                         <div className="space-y-2">
                            <h3 className="text-sm font-medium text-muted-foreground px-2">Prompt Library</h3>
                             <Button variant="ghost" className="w-full justify-start gap-2"><Library className="h-4 w-4"/> Browse Prompts</Button>
                             <Button variant="ghost" className="w-full justify-start gap-2"><Search className="h-4 w-4"/> Search Prompts</Button>
                         </div>
                         <div className="space-y-2">
                            <h3 className="text-sm font-medium text-muted-foreground px-2">AI Personalities</h3>
                             <Button variant="ghost" className="w-full justify-start gap-2"><Bot className="h-4 w-4"/> Creative</Button>
                             <Button variant="ghost" className="w-full justify-start gap-2"><User className="h-4 w-4"/> Professional</Button>
                         </div>
                     </div>
                 </ScrollArea>
             </div>
         </div>
      </aside>
    </div>
  );
}
