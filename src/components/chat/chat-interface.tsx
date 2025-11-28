"use client";

import React, { useState } from 'react';
import type { Message } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Send, Plus, Loader2 } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { cn } from '@/lib/utils';
import Logo from '../logo';
import { generateConversationTitle } from '@/ai/flows/context-aware-conversation-titles';

export default function ChatInterface({ chatId }: { chatId?: string }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [conversationTitle, setConversationTitle] = useState('New Conversation');

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { id: Date.now().toString(), role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: `This is a simulated response to: "${input}"`,
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsLoading(false);

      // After a few messages, suggest a title
      if (messages.length > 2) {
        updateConversationTitle([...messages, userMessage, aiResponse]);
      }
    }, 1000);
  };

  const updateConversationTitle = async (currentMessages: Message[]) => {
    const chatHistory = currentMessages.map(m => `${m.role}: ${m.content}`).join('\n');
    try {
      const result = await generateConversationTitle({ chatHistory });
      if (result.title) {
        setConversationTitle(result.title);
        // Here you would typically save this title to your database
      }
    } catch (error) {
      console.error("Error generating conversation title:", error);
    }
  }

  return (
    <div className="flex h-full flex-col">
        <div className="flex-1 overflow-hidden">
            <ScrollArea className="h-full">
                <div className="container mx-auto max-w-4xl px-4 py-8">
                    {messages.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center">
                            <div className="mb-4">
                                <Logo />
                            </div>
                            <h2 className="text-2xl font-semibold text-foreground">How can I help you today?</h2>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {messages.map((message) => (
                                <div key={message.id} className={cn("flex items-start gap-4", message.role === 'user' ? 'justify-end' : '')}>
                                    {message.role === 'assistant' && (
                                        <Avatar className="h-8 w-8">
                                          <AvatarFallback>AI</AvatarFallback>
                                        </Avatar>
                                    )}
                                    <div className={cn("max-w-[75%] rounded-lg p-3 text-sm", message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-secondary')}>
                                        <p>{message.content}</p>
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
                                <div className="flex items-start gap-4">
                                    <Avatar className="h-8 w-8">
                                      <AvatarFallback>AI</AvatarFallback>
                                    </Avatar>
                                    <div className="flex items-center gap-2 rounded-lg bg-secondary p-3">
                                        <Loader2 className="h-4 w-4 animate-spin text-primary" />
                                        <span className="text-sm">Thinking...</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </ScrollArea>
        </div>

        <div className="border-t bg-background px-4 py-4">
            <div className="relative mx-auto max-w-4xl">
                <form onSubmit={handleSubmit}>
                    <Textarea
                        value={input}
                        onChange={handleInputChange}
                        placeholder="Message SynapseAI..."
                        className="min-h-12 resize-none pr-24"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSubmit(e);
                          }
                        }}
                        disabled={isLoading}
                    />
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
                        <Button type="button" size="icon" variant="ghost" disabled={isLoading}>
                            <Plus className="h-5 w-5" />
                        </Button>
                        <Button type="submit" size="icon" disabled={isLoading || !input.trim()} className="button-glow">
                            <Send className="h-5 w-5" />
                        </Button>
                    </div>
                </form>
                <div className="mt-2 flex justify-between items-center">
                    <p className="text-xs text-muted-foreground">
                        SynapseAI can make mistakes. Consider checking important information.
                    </p>
                    <Select defaultValue="gemini-2.5">
                        <SelectTrigger className="w-[180px] h-8 text-xs">
                            <SelectValue placeholder="Select Model" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="gemini-2.5">Gemini 2.5 Flash</SelectItem>
                            <SelectItem value="gemini-pro">Gemini Pro</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
        </div>
    </div>
  );
}
