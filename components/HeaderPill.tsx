import React from 'react';

export const HeaderPill: React.FC = () => {
  return (
    <div className="flex justify-center mb-6">
      <div className="bg-white border border-red-200 rounded-full px-4 py-1.5 shadow-sm flex items-center gap-2">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E31837]"></span>
        </span>
        <span className="text-[#E31837] text-sm font-medium">
          866 people viewing this page right now
        </span>
      </div>
    </div>
  );
};