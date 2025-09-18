
import React from 'react';

const PlantIcon: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
      viewBox="0 0 24 24" 
      strokeWidth="2" 
      stroke="currentColor" 
      fill="none" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
      <path d="M7 15h10v4a2 2 0 0 1 -2 2h-6a2 2 0 0 1 -2 -2v-4z"></path>
      <path d="M12 9a6 6 0 0 0 -6 -6h-1v1a6 6 0 0 0 6 6z"></path>
      <path d="M12 9a6 6 0 0 1 6 -6h1v1a6 6 0 0 1 -6 6z"></path>
      <path d="M12 15l0 -6"></path>
    </svg>
  );
};

export default PlantIcon;
