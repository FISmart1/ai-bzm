import React from 'react';
import { Input, Button, Card, CardBody, ScrollShadow } from "@heroui/react";
import { Icon } from "@iconify/react";
import { ChatMessage } from './components/chat-message';
import { useSchoolAI } from './hooks/use-school-ai';

export default function App() {
  const [input, setInput] = React.useState("");
  const { messages, sendMessage } = useSchoolAI();

  const handleSend = () => {
    if (input.trim()) {
      sendMessage(input);
      setInput("");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4">
      <Card className="w-full max-w-3xl h-[600px] flex flex-col">
        <CardBody className="flex flex-col h-full">
          <h1 className="text-2xl font-bold mb-4">School AI Chatbot</h1>
          <ScrollShadow className="flex-grow mb-4">
            {messages.map((message, index) => (
              <ChatMessage key={index} message={message} />
            ))}
          </ScrollShadow>
          <div className="flex gap-2">
            <Input
              fullWidth
              placeholder="Ask about school..."
              value={input}
              onValueChange={setInput}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <Button color="primary" isIconOnly onPress={handleSend}>
              <Icon icon="lucide:send" width={20} height={20} />
            </Button>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}