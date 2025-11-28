import ChatInterface from '@/components/chat/chat-interface';

export default function ChatPage({ params }: { params: { chatId?: string[] } }) {
  const chatId = params.chatId?.[0];

  return (
    <div className="flex h-screen bg-gradient-to-br from-[#0E0E12] to-[#1C1C22]">
      <ChatInterface chatId={chatId} />
    </div>
  );
}
