
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

 import { useState } from "react";
import { Plus, Minus, RotateCcw } from "lucide-react";

  /**
   * CounterApp
   * ----------
   * A small project to practice two core React concepts:
   *
   * 1. useState  -> lets a function component hold and update its own data
   *    (here, the current count) without needing a class component.
   *
   * 2. onClick   -> the event handler prop that runs a function whenever
   *    a button is clicked, letting the user trigger state updates.
   *
   * Extra touches (step size, min/max limits, color feedback) are included
   * so this reads as a complete mini-project rather than a bare tutorial demo.
   */
    function App() {

    const [count, setCount] = useState(0);
    
      const [step, setStep] = useState(1);
    
      const MIN = -50;
      const MAX = 50;
    
      const increment = () => {
        setCount((prevCount) => Math.min(prevCount + step, MAX));
      };
    
      const decrement = () => {
        setCount((prevCount) => Math.max(prevCount - step, MIN));
      };
    
      const reset = () => {
        setCount(0);
      };
    
      const atMax = count === MAX;
      const atMin = count === MIN;
    
      return (
        <div className="min-h-screen w-full flex items-center justify-center bg-indigo-200 p-6">
          <div className="w-full max-w-sm rounded-2xl bg-purple-200 border border-purple-2700 shadow-2xl shadow-purple-950/50 p-8">
            <p className="text-center text-xs uppercase tracking-[0.2em] text-black mb-2">
              React Hooks Practice
            </p>
            <h1 className="text-center text-lg font-semibold text-white mb-8">
              Counter App
            </h1>
    
            {/* The live count display, driven entirely by state */}
            <div className="flex items-center justify-center mb-8">
              <span
                className={`text-7xl font-bold tabular-nums transition-colors duration-200 ${
                  count > 0
                    ? "text-purple-400"
                    : count < 0
                    ? "text-white"
                    : "text-zinc-500"
                }`}
              >
                {count}
              </span>
            </div>
    
            {/* Increment / Decrement buttons: each calls a handler onClick */}
            <div className="flex items-center justify-center gap-4 mb-6">
              <button
                onClick={decrement}
                disabled={atMin}
                className="flex items-center justify-center w-14 h-14 rounded-full bg-zinc-900 border border-zinc-800 text-white hover:bg-zinc-800 hover:border-purple-700 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed transition"
                aria-label="Decrease count"
              >
                <Minus size={22} />
              </button>
    
              <button
                onClick={reset}
                className="flex items-center justify-center w-11 h-11 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 hover:bg-zinc-800 hover:text-purple-400 active:scale-95 transition"
                aria-label="Reset count"
              >
                <RotateCcw size={18} />
              </button>
    
              <button
                onClick={increment}
                disabled={atMax}
                className="flex items-center justify-center w-14 h-14 rounded-full bg-purple-600 text-white hover:bg-purple-500 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed transition"
                aria-label="Increase count"
              >
                <Plus size={22} />
              </button>
            </div>
    
            {/* Step size control: shows state can drive more than one thing */}
            <div className="flex items-center justify-center gap-2">
              <span className="text-xs text-zinc-500">Step</span>
              {[1, 5, 10].map((value) => (
                <button
                  key={value}
                  onClick={() => setStep(value)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition ${
                    step === value
                      ? "bg-purple-500 text-white"
                      : "bg-zinc-900 border border-zinc-800 text-zinc-400 hover:bg-zinc-800"
                  }`}
                >
                  {value}
                </button>
              ))}
            </div>
    
            {(atMax || atMin) && (
              <p className="text-center text-xs text-zinc-500 mt-4">
                {atMax ? `Reached max (${MAX})` : `Reached min (${MIN})`}
              </p>
            )}
          </div>
        </div>
      );
  }
  


export default App
