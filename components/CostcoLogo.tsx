import React from 'react';

export const CostcoLogo: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      <div className="relative">
        <span className="text-[#E31837] text-4xl font-extrabold italic tracking-tighter" style={{ fontFamily: 'Arial, sans-serif' }}>
          COSTCO
        </span>
        <div className="h-1 w-full bg-[#005DAA] mt-0.5"></div>
        <span className="text-[#005DAA] text-xs font-bold tracking-widest block text-right mt-0.5">WHOLESALE</span>
      </div>
    </div>
  );
};