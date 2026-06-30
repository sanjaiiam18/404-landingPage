import React, { useState, useEffect } from "react";

const TERMINAL_STEPS = [
  { type: "input", text: "404app create admin-dashboard" },
  { type: "output", text: "⚙️  Initializing Next.js project with 404app..." },
  { type: "output", text: "📦 Installing core dependencies: clsx, tailwind-merge, lucide-react..." },
  { type: "output", text: "📦 Installing default components: [button, input, navbar]..." },
  { type: "success", text: "🚀 Project 'admin-dashboard' created successfully in 1.4s!" },
  { type: "pause", duration: 1500 },
  { type: "input", text: "404app theme set developer" },
  { type: "output", text: "🎨 Loading theme presets from registry..." },
  { type: "output", text: "✨ Applying 'developer' theme styling to Tailwind configuration..." },
  { type: "success", text: "💅 Theme 'developer' applied successfully!" },
  { type: "pause", duration: 1500 },
  { type: "input", text: "404app doctor" },
  { type: "output", text: "🩺 Running diagnostic checks on current project..." },
  { type: "output", text: "   - Checking 404app.config.json... FOUND" },
  { type: "output", text: "   - Checking src/components/ui/ directory... READY" },
  { type: "output", text: "   - Verifying tailwind-merge & clsx versions... OK" },
  { type: "success", text: "✅ Diagnostics completed: 0 errors, 0 warnings. Everything looks healthy!" },
  { type: "pause", duration: 2500 }
];

const Terminal = () => {
  const [history, setHistory] = useState([]);
  const [currentInput, setCurrentInput] = useState("");
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    let timer;
    const runStep = async () => {
      if (stepIndex >= TERMINAL_STEPS.length) {
        setHistory([]);
        setStepIndex(0);
        return;
      }

      const step = TERMINAL_STEPS[stepIndex];

      if (step.type === "pause") {
        timer = setTimeout(() => {
          setStepIndex((prev) => prev + 1);
        }, step.duration);
      } else if (step.type === "input") {
        let typed = "";
        let charIndex = 0;
        
        const typeChar = () => {
          if (charIndex < step.text.length) {
            typed += step.text[charIndex];
            setCurrentInput(typed);
            charIndex++;
            timer = setTimeout(typeChar, 40 + Math.random() * 30);
          } else {
            timer = setTimeout(() => {
              setHistory((prev) => [...prev, { type: "input", text: step.text }]);
              setCurrentInput("");
              setStepIndex((prev) => prev + 1);
            }, 500);
          }
        };
        typeChar();
      } else {
        timer = setTimeout(() => {
          setHistory((prev) => [...prev, step]);
          setStepIndex((prev) => prev + 1);
        }, 300);
      }
    };

    runStep();

    return () => clearTimeout(timer);
  }, [stepIndex]);

  return (
    <div className="w-full h-full bg-[#07050f]/95 font-code text-sm text-[#e4e2ee] p-4 flex flex-col justify-start text-left select-none overflow-y-auto">
      {/* Terminal Titlebar */}
      <div className="flex items-center justify-between pb-3 border-b border-n-6 mb-4 select-none">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
          <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
          <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
        </div>
        <div className="text-xs text-n-4 font-semibold tracking-wider uppercase">
          bash — 404app CLI
        </div>
        <div className="w-10" />
      </div>

      {/* Terminal Content History */}
      <div className="flex-1 space-y-2 overflow-y-auto">
        {history.map((line, idx) => {
          if (line.type === "input") {
            return (
              <div key={idx} className="flex items-start">
                <span className="text-color-1 mr-2 font-bold">$</span>
                <span className="text-[#a3e635]">{line.text}</span>
              </div>
            );
          } else if (line.type === "success") {
            return (
              <div key={idx} className="text-[#22c55e] pl-4 font-medium">
                {line.text}
              </div>
            );
          } else {
            return (
              <div key={idx} className="text-n-3 pl-4">
                {line.text}
              </div>
            );
          }
        })}

        {/* Current typing line */}
        {currentInput && (
          <div className="flex items-center">
            <span className="text-color-1 mr-2 font-bold">$</span>
            <span className="text-[#a3e635]">{currentInput}</span>
            <span className="w-1.5 h-4 bg-[#e4e2ee] ml-1 animate-pulse" />
          </div>
        )}

        {/* Static Prompt waiting */}
        {!currentInput && stepIndex < TERMINAL_STEPS.length && TERMINAL_STEPS[stepIndex].type === "input" && (
          <div className="flex items-center">
            <span className="text-color-1 mr-2 font-bold">$</span>
            <span className="w-1.5 h-4 bg-[#e4e2ee] ml-0.5 animate-pulse" />
          </div>
        )}
      </div>
    </div>
  );
};

export default Terminal;
