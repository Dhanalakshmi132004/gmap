import React, { useState } from 'react';

const MessageInput = ({ disabled, onSend }) => {
  const [text, setText] = useState('');

  const handleSend = () => {
    if (!text.trim()) return;
    onSend(text);
    setText('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="border-t border-[var(--border)] bg-[var(--surface-strong)] px-6 py-4">
      <div className="flex items-center gap-3">
        <textarea
          rows={1}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={disabled ? 'Select a user to start chatting' : 'Type a message...'}
          disabled={disabled}
          className="flex-1 resize-none rounded-2xl theme-input px-4 py-3"
        />
        <button
          onClick={handleSend}
          disabled={disabled}
          className="px-5 py-3 rounded-2xl btn-primary font-semibold disabled:opacity-40"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default MessageInput;
