import React, { useState, useEffect } from 'react';
import { runCodeSimulation } from '../services/geminiService';
import { Play, RotateCcw, Terminal, Code2 } from 'lucide-react';

interface CodePlaygroundProps {
  initialCode?: string;
  language?: string;
}

export const CodePlayground: React.FC<CodePlaygroundProps> = ({ 
  initialCode = '// Write your code here...', 
  language = 'python' 
}) => {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [currentLang, setCurrentLang] = useState(language);

  // Sync state if props change (e.g. from Tutor Chat)
  useEffect(() => {
    setCode(initialCode);
  }, [initialCode]);

  useEffect(() => {
    setCurrentLang(language);
  }, [language]);

  const handleRun = async () => {
    setIsRunning(true);
    setOutput('Running...');
    try {
      const result = await runCodeSimulation(code, currentLang);
      setOutput(result);
    } catch (error) {
      setOutput('Error executing code.');
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="h-full flex flex-col bg-slate-900 rounded-xl overflow-hidden shadow-xl border border-slate-800">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-800 border-b border-slate-700">
        <div className="flex items-center gap-2 text-slate-300">
          <Code2 size={18} />
          <span className="font-semibold text-sm">Playground</span>
          <select 
            value={currentLang}
            onChange={(e) => setCurrentLang(e.target.value)}
            className="ml-2 bg-slate-900 border border-slate-600 text-xs rounded px-2 py-1 outline-none focus:border-teal-500"
          >
            <option value="python">Python</option>
            <option value="javascript">JavaScript</option>
            <option value="java">Java</option>
            <option value="cpp">C++</option>
            <option value="csharp">C#</option>
            <option value="go">Go</option>
            <option value="rust">Rust</option>
          </select>
        </div>
        <div className="flex gap-2">
           <button 
            onClick={() => setCode(initialCode)}
            className="p-2 hover:bg-slate-700 rounded-lg text-slate-400 transition-colors"
            title="Reset Code"
          >
            <RotateCcw size={16} />
          </button>
          <button 
            onClick={handleRun}
            disabled={isRunning}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-bold transition-all
              ${isRunning 
                ? 'bg-slate-700 text-slate-400 cursor-not-allowed' 
                : 'bg-green-600 hover:bg-green-500 text-white shadow-lg shadow-green-900/50'}`}
          >
            <Play size={16} className={isRunning ? 'hidden' : 'block'} />
            {isRunning ? 'Executing...' : 'Run Code'}
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Editor Area */}
        <div className="flex-1 relative group">
          <div className="absolute left-0 top-0 bottom-0 w-10 bg-slate-800/50 border-r border-slate-800 flex flex-col items-center pt-4 text-slate-600 text-xs font-mono select-none">
            {code.split('\n').map((_, i) => <div key={i} className="h-6">{i + 1}</div>)}
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full h-full bg-slate-900 text-slate-300 font-mono text-sm p-4 pl-12 resize-none outline-none focus:bg-slate-900/80 leading-6 custom-scrollbar"
            spellCheck="false"
          />
        </div>

        {/* Output Area */}
        <div className="h-1/3 md:h-auto md:w-1/3 bg-black border-t md:border-t-0 md:border-l border-slate-800 flex flex-col">
          <div className="px-4 py-2 bg-slate-950 text-slate-500 text-xs font-mono uppercase tracking-wider flex items-center gap-2 border-b border-slate-900">
            <Terminal size={12} /> Output
          </div>
          <pre className="flex-1 p-4 font-mono text-sm text-green-400 overflow-auto whitespace-pre-wrap">
            {output}
          </pre>
        </div>
      </div>
    </div>
  );
};
