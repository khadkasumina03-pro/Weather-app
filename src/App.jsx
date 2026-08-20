import { useState } from "react";
import Weather from "./components/Weather";
// DEBOUNCE function

function App() {
  const [inputValue, setInputValue] = useState("Kathmandu");
  const [city, setCity] = useState("Kathmandu");

  function handleSubmit(e) {
    e.preventDefault();
    if (!inputValue.trim()) return; //PREVENT EMPTY SEARCH
    setCity(inputValue);
    setInputValue("");  //CLEAR THE INPUT FIELD
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-start justify-center p-6">
      <div className="w-full max-w-md mt-12">
        <h1>This is Weather App</h1>

        <form onSubmit={handleSubmit} className="flex gap-2 mb-5">
          <input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Search a city..."
            className="flex-1 px-3 py-2 rounded-lg border border-slate-300 focus:outline-none focus:border-sky-500"
          />

          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-sky-600 text-white font-semibold hover:bg-sky-700"
          >
            Search
          </button>
        </form>

        <Weather city={city} />
      </div>
    </div>
  );
}

export default App;