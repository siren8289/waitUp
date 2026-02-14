import React from 'react';

interface PlaceholderProps {
  title: string;
  description: string;
}

export default function Placeholder({ title, description }: PlaceholderProps) {
  return (
    <div className="flex flex-col items-center justify-center h-[50vh] text-center p-8">
      <div className="w-16 h-16 bg-[#1D3557]/10 rounded-full flex items-center justify-center mb-6">
        <span className="text-3xl">🚧</span>
      </div>
      <h1 className="text-2xl font-bold text-[#1D3557] mb-2">{title}</h1>
      <p className="text-gray-500 max-w-md">{description}</p>
      <button className="mt-8 px-6 py-2 bg-[#1D3557] text-white rounded-lg hover:bg-[#2A4A7F] transition-colors">
        Learn More
      </button>
    </div>
  );
}
