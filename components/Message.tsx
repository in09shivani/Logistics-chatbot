
import React from 'react';
import { ChatMessage, Sender } from '../types';
import { BotIcon, UserIcon } from './Icon';

interface MessageProps {
  message: ChatMessage;
}

const Message: React.FC<MessageProps> = ({ message }) => {
  const isUser = message.sender === Sender.User;

  const wrapperClasses = `flex items-end gap-3 ${isUser ? 'justify-end' : 'justify-start'}`;
  const bubbleClasses = `px-4 py-3 rounded-2xl max-w-md md:max-w-lg lg:max-w-xl break-words ${
    isUser
      ? 'bg-user-bg text-white rounded-br-none'
      : 'bg-bot-bg text-gray-700 rounded-bl-none'
  }`;
  const avatarClasses = `h-10 w-10 rounded-full flex-shrink-0 flex items-center justify-center ${
      isUser ? 'bg-accent text-white' : 'bg-primary text-white'
  }`;

  return (
    <div className={wrapperClasses}>
      {!isUser && (
        <div className={avatarClasses}>
            <BotIcon className="h-6 w-6" />
        </div>
      )}
      <div className={bubbleClasses}>
        <p className="text-sm">{message.text}</p>
      </div>
      {isUser && (
        <div className={avatarClasses}>
            <UserIcon className="h-6 w-6" />
        </div>
      )}
    </div>
  );
};

export default Message;
