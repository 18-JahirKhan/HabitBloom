import React from 'react'
import Header from "./components/Header";

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="p-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Welcome to HabitFlow!
        </h1>

        <p className="mt-2 text-gray-500">
          Start building better habits today.
        </p>
      </main>
    </div>
  );
}

export default App;