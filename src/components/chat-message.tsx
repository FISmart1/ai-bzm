import React from 'react';
import { Avatar } from "@heroui/react";
import { Icon } from "@iconify/react";

interface ChatMessageProps {
  message: {
    type: 'user' | 'ai';
    content: string;
  };
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  return (
    <div className={`flex items-start gap-3 mb-4 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
      {message.type === 'ai' && (
        <Avatar
          icon={<Icon icon="lucide:school" width={24} height={24} />}
          classNames={{
            base: "bg-primary text-background",
            icon: "text-background",
          }}
        />
      )}
      <div className={`p-3 rounded-lg max-w-[70%] ${
        message.type === 'user' ? 'bg-primary text-background' : 'bg-content2'
      }`}>
        {message.content}
      </div>
      {message.type === 'user' && (
        <Avatar
          icon={<Icon icon="lucide:user" width={24} height={24} />}
          classNames={{
            base: "bg-foreground text-background",
            icon: "text-background",
          }}
        />
      )}
    </div>
  );
};