
import React from 'react';
import PlantIcon from './icons/PlantIcon';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex items-center">
        <PlantIcon className="w-8 h-8 text-brand-green-600" />
        <h1 className="ml-3 text-2xl font-bold text-brand-green-800 tracking-tight">
          Plant Identifier
        </h1>
      </div>
    </header>
  );
};

export default Header;
