import React from 'react';

function TailwindTest() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold mb-4 text-blue-600">Tailwind CSS Test Page</h1>
        <p className="text-gray-700 mb-4">This card is styled using <span className="font-semibold">Tailwind CSS</span> utility classes.</p>
        <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition">A Tailwind Button</button>
      </div>
    </div>
  );
}

export default TailwindTest;
