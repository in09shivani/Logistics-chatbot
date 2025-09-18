
import React from 'react';
import Header from './components/Header';
import ChatInterface from './components/ChatInterface';

const App: React.FC = () => {
  return (
    <div className="flex flex-col h-screen antialiased text-gray-800">
      <Header />
      <main className="flex-grow flex flex-col h-full p-4 overflow-hidden">
        <ChatInterface />
      </main>
    </div>
  );
};

export default App;
