import React, { useEffect, useRef } from 'react';

const MessageList = ({ messages, currentUser, loading }) => {
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (loading) {
    return <div className="flex-1 px-6 py-6 text-muted">Loading messages...</div>;
  }

  return (
    <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4 scrollbar-thin">
      {messages.length === 0 && (
        <p className="text-muted">No messages yet. Start the conversation.</p>
      )}
      {messages.map((message) => {
        const isMine = message.senderId === currentUser?.id;
        return (
          <div
            key={message._id}
            className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-md rounded-2xl px-4 py-3 text-sm leading-relaxed border ${
                isMine
                  ? 'bg-[var(--accent)] border-[var(--accent)] text-[var(--accent-contrast)]'
                  : 'bg-[var(--surface)] border-[var(--border)]'
              }`}
            >
              <p>{message.message}</p>
              <p className="mt-2 text-[10px] text-muted">
                {new Date(message.createdAt).toLocaleTimeString()}
              </p>
            </div>
          </div>
        );
      })}
      <div ref={endRef} />
    </div>
  );
};

export default MessageList;
