
import React from 'react';
import { TruckIcon } from './Icon';

const Header: React.FC = () => {
  return (
    <header className="bg-primary text-white p-4 flex items-center shadow-md z-10">
      <TruckIcon className="h-8 w-8 mr-3 text-accent" />
      <div>
        <h1 className="text-xl font-bold">Logistics AI Assistant</h1>
        <p className="text-sm text-light-blue">Your partner in supply chain management</p>
      </div>
    </header>
  );
};

export default Header;
