"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Bot, Send } from "lucide-react";
import { ScrollArea } from "./ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { getPlaceholderImage } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

export function AiChat() {
  const [isOpen, setIsOpen] = useState(false);

  const messages = [
    { from: "ai", text: "Hello! How can I help you today?" },
    { from: "user", text: "I'm looking for fresh organic tomatoes." },
    { from: "ai", text: "Great! We have several farmers offering organic tomatoes. Are you looking for a specific variety?" },
  ]

  return (
    <>
      <Button
        className="fixed bottom-4 right-4 h-14 w-14 rounded-full shadow-lg bg-primary hover:bg-primary/90"
        size="icon"
        onClick={() => setIsOpen(true)}
      >
        <Bot className="h-7 w-7" />
        <span className="sr-only">Open AI Chat</span>
      </Button>
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <Bot className="text-primary"/> AI Assistant
            </SheetTitle>
            <SheetDescription>
              Your personal guide to AgriConnect. Ask me anything!
            </SheetDescription>
          </SheetHeader>
          <ScrollArea className="h-[calc(100vh-12rem)] my-4 pr-4">
             <div className="flex flex-col gap-4">
                {messages.map((message, index) => (
                   <div key={index} className={cn("flex items-start gap-3", message.from === 'user' && 'justify-end')}>
                      {message.from === 'ai' && (
                        <Avatar>
                            <AvatarImage src={getPlaceholderImage('ai-avatar').imageUrl} data-ai-hint="robot face" />
                            <AvatarFallback>AI</AvatarFallback>
                        </Avatar>
                      )}
                      <div className={cn("rounded-lg p-3 max-w-[80%]", message.from === 'ai' ? 'bg-muted' : 'bg-primary text-primary-foreground')}>
                        <p className="text-sm">{message.text}</p>
                      </div>
                       {message.from === 'user' && (
                        <Avatar>
                            <AvatarImage src={getPlaceholderImage('user-avatar').imageUrl} data-ai-hint="person photo" />
                            <AvatarFallback>U</AvatarFallback>
                        </Avatar>
                      )}
                   </div>
                ))}
             </div>
          </ScrollArea>
          <SheetFooter>
            <div className="flex w-full items-center space-x-2">
                <Input type="text" placeholder="Type your message..." />
                <Button type="submit" size="icon" className="bg-accent hover:bg-accent/90">
                    <Send className="h-4 w-4" />
                    <span className="sr-only">Send</span>
                </Button>
            </div>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  );
}
