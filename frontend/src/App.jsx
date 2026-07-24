import React from "react";

function App() {
  return (
    <div className = "min-h-screen bg-slate-900 text-whit flex flex-col items-center justify-center p-4">
      <h1 className = "text-4xl font-bold text-amber-400 mb-4">
        Guitar App - Frontend
      </h1>
      <p className = "text-slate-300 text-lg mb-6">
        React + Vite + Tailwind CSS + Native Fetch Client
      </p>
      <button
        onClick = {() => alert("To Frontend setup είναι100% έτοιμο")}
        className = "bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-2 px-6 rounded-lg transition duration-200 shadow-lg cursor-pointer"
        >
          Δοκιμή κουμπιού
      </button>
    </div>
  );
}

export default App;
