import React, { useState } from 'react';
import { Day, LLMResult, ManagedLLM } from './types';
import DayCard from './components/DayCard';
import useLocalStorage from './hooks/useLocalStorage';
import LLMManagementModal from './components/LLMManagementModal';

const DEFAULT_LLMS: Omit<LLMResult, 'id' | 'match'>[] = [
  { name: 'Perplexity', score: '' },
  { name: 'Gemini', score: '' },
  { name: 'Grok', score: '' },
];

const GearIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-1.007 1.11-1.226.55-.22 1.156-.22 1.706 0 .55.22 1.02.684 1.11 1.226l.082.498a1.5 1.5 0 0 0 2.222 1.1l.498-.082c.542-.09.962.158 1.226.708.264.55.264 1.156 0 1.706-.264.55-.708.962-1.226 1.11l-.498.082a1.5 1.5 0 0 0-1.1 2.222l.082.498c.09.542-.158.962-.708 1.226-.55.264-1.156.264-1.706 0-.55-.264-.962-.708-1.11-1.226l-.082-.498a1.5 1.5 0 0 0-2.222-1.1l-.498.082c-.542.09-1.007-.158-1.226-.708-.264-.55-.264-1.156 0-1.706.264-.55.708-.962 1.226-1.11l.498-.082a1.5 1.5 0 0 0 1.1-2.222l-.082-.498Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    </svg>
);

const App: React.FC = () => {
  // Fix: Added missing '=' for assignment. This resolves multiple cascading errors.
  const [days, setDays] = useLocalStorage<Day[]>('llm-tracker-days-v2', []);
  const [managedLLMs, setManagedLLMs] = useLocalStorage<ManagedLLM[]>('llm-tracker-managed-llms', []);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const addNewDay = () => {
    const dayNumbers = days.map(d => parseInt(d.title.replace(/[^0-9]/g, ''), 10) || 0);
    const newDayNumber = days.length > 0 ? Math.max(...dayNumbers) + 1 : 1;
    
    const newDay: Day = {
      id: Date.now().toString(),
      title: `Dia ${newDayNumber.toString().padStart(2, '0')}`,
      date: new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' }),
      llms: DEFAULT_LLMS.map(llm => ({ ...llm, id: `${Date.now()}-${llm.name}`, match: ''})),
      isExpanded: true,
    };
    setDays(prevDays => [newDay, ...prevDays]);
  };
  
  const updateDay = (updatedDay: Day) => {
    setDays(prevDays =>
      prevDays.map(day => (day.id === updatedDay.id ? updatedDay : day))
    );
  };

  const deleteDay = (dayId: string) => {
    setDays(prevDays => prevDays.filter(day => day.id !== dayId));
  };


  return (
    <div className="min-h-screen font-sans">
      <header className="bg-white dark:bg-gray-800 shadow-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto py-2 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
            <h1 className="text-lg font-bold text-gray-900 dark:text-white">
                LLM Daily Tracker
            </h1>
            <button
                onClick={() => setIsModalOpen(true)}
                className="text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 p-2 rounded-full transition-colors"
                aria-label="Gerenciar LLMs"
            >
                <GearIcon className="w-5 h-5" />
            </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto py-8 px-4 pb-24">
        {days.length > 0 ? (
           <div className="space-y-4">
            {days.map(day => (
              <DayCard key={day.id} day={day} onUpdateDay={updateDay} onDeleteDay={deleteDay} managedLLMs={managedLLMs} onAddNewDay={addNewDay} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 px-6 bg-white dark:bg-gray-800 rounded-2xl shadow-md">
            <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200">Nenhum dia registrado ainda.</h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2">Clique no botão abaixo para adicionar o primeiro dia e começar a acompanhar!</p>
            <button
              onClick={addNewDay}
              className="mt-6 inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-bold rounded-lg px-5 py-3 transition-transform transform hover:scale-105 shadow-lg"
            >
               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              <span>Adicionar Primeiro Dia</span>
            </button>
          </div>
        )}
      </main>
      
      <LLMManagementModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        llms={managedLLMs}
        setLlms={setManagedLLMs}
      />
    </div>
  );
};

export default App;