import React, { useMemo } from 'react';
import { LLMResult, ManagedLLM } from '../types';

interface LLMRowProps {
  llm: LLMResult;
  onUpdate: (updates: Partial<LLMResult>) => void;
  onDelete: () => void;
  managedLLMs: ManagedLLM[];
}

const TrashIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.09-2.134H8.09c-1.18 0-2.09.954-2.09 2.134v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
  </svg>
);


const LLMRow: React.FC<LLMRowProps> = ({ llm, onUpdate, onDelete, managedLLMs }) => {
  const isWin = useMemo(() => {
    const { score } = llm;
    if (score === '') return null; // For neutral color

    if (score.includes(' vs ')) {
      const parts = score.split(' vs ');
      if (parts.length === 2) {
        const score1 = Number(parts[0]);
        const score2 = Number(parts[1]);
        return !isNaN(score1) && !isNaN(score2) && score1 >= 1 && score2 >= 1;
      }
      return false;
    } else {
      const scoreNum = Number(score);
      return !isNaN(scoreNum) && scoreNum >= 1;
    }
  }, [llm.score]);

  const handleScoreInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    const numericValue = rawValue.replace(/[^0-9]/g, '');
    
    let formattedValue = numericValue;
    if (numericValue.length === 2) {
        formattedValue = `${numericValue[0]} vs ${numericValue[1]}`;
    } else if (numericValue.length > 2) {
        formattedValue = `${numericValue.slice(0, 1)} vs ${numericValue.slice(1, 2)}`;
    }
    
    onUpdate({ score: formattedValue });
  };
  
  const [teamA, teamB] = useMemo(() => {
    const parts = llm.match.split(' vs ');
    return [parts[0] || '', parts[1] || ''];
  }, [llm.match]);

  const handleTeamAChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTeamA = e.target.value;
    onUpdate({ match: `${newTeamA} vs ${teamB}` });
  };

  const handleTeamBChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTeamB = e.target.value;
    onUpdate({ match: `${teamA} vs ${newTeamB}` });
  };

  const logo = useMemo(() => {
    const managed = managedLLMs.find(m => m.name === llm.name);
    return managed?.logo;
  }, [llm.name, managedLLMs]);

  return (
    <div className="flex flex-col p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 animate-fade-in transition-shadow hover:shadow-md">
      <div className="flex items-center justify-between">
        {/* Left side: Logo, Name */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
            {logo && <img src={logo} alt={`${llm.name} logo`} className="w-8 h-8 rounded-full object-cover flex-shrink-0" />}
            <span className="font-medium text-lg truncate">{llm.name}</span>
        </div>

        {/* Right side: Status Icon, Score, Delete */}
        <div className="flex items-center gap-2">
            <span className="text-2xl" aria-label={`Status: ${isWin === null ? 'Pendente' : isWin ? 'Vitória' : 'Derrota'}`}>
                {isWin === null ? '⚪️' : isWin ? '🟢' : '🔴'}
            </span>
            <input
              type="text"
              inputMode="numeric"
              value={llm.score}
              onChange={handleScoreInputChange}
              placeholder="X vs X"
              className="w-24 text-center bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm p-2"
            />
            <button
              onClick={onDelete}
              className="text-gray-400 hover:text-red-500 transition-colors p-1"
              aria-label={`Remover ${llm.name}`}
            >
              <TrashIcon className="w-5 h-5" />
            </button>
        </div>
      </div>
      
      {/* Bottom part: Match description */}
      <div className="mt-2 pl-11 flex items-center gap-2"> {/* Align with name: w-8(32px) + gap-3(12px) = 44px. pl-11 is 44px. */}
        <input 
            type="text"
            value={teamA}
            onChange={handleTeamAChange}
            placeholder="Time A"
            className="w-full text-sm text-gray-600 dark:text-gray-400 bg-transparent dark:bg-transparent border-0 border-b border-gray-200 dark:border-gray-600 focus:ring-0 focus:border-blue-500 p-1 text-right"
            aria-label="Time A"
        />
        <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">vs</span>
        <input 
            type="text"
            value={teamB}
            onChange={handleTeamBChange}
            placeholder="Time B"
            className="w-full text-sm text-gray-600 dark:text-gray-400 bg-transparent dark:bg-transparent border-0 border-b border-gray-200 dark:border-gray-600 focus:ring-0 focus:border-blue-500 p-1 text-left"
            aria-label="Time B"
        />
      </div>
    </div>
  );
};

export default LLMRow;
