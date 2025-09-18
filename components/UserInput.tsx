
import React, { useState } from 'react';
import { SendIcon } from './Icon';

interface UserInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

const UserInput: React.FC<UserInputProps> = ({ onSendMessage, isLoading }) => {
  const [inputText, setInputText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputText.trim() && !isLoading) {
      onSendMessage(inputText);
      setInputText('');
    }
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        handleSubmit(e);
    }
  };

  return (
    <div className="border-t-2 border-gray-200 px-4 pt-4 mb-2 sm:mb-0">
      <form onSubmit={handleSubmit} className="relative flex">
        <input
          type="text"
          placeholder="Type your message..."
          autoComplete="off"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
          className="w-full focus:outline-none focus:placeholder-gray-400 text-gray-600 placeholder-gray-600 pl-4 bg-gray-200 rounded-md py-3 pr-12"
        />
        <div className="absolute right-0 items-center inset-y-0 flex">
          <button
            type="submit"
            disabled={isLoading || !inputText.trim()}
            className="inline-flex items-center justify-center rounded-lg px-4 py-3 transition duration-500 ease-in-out text-white bg-secondary hover:bg-blue-500 focus:outline-none disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            <SendIcon className="h-6 w-6" />
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserInput;
