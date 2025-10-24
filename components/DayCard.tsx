import React, { useState } from 'react';
import { Day, LLMResult, ManagedLLM } from '../types';
import LLMRow from './LLMRow';

interface DayCardProps {
  day: Day;
  onUpdateDay: (updatedDay: Day) => void;
  onDeleteDay: (dayId: string) => void;
  managedLLMs: ManagedLLM[];
  onAddNewDay: () => void;
}

const PlusIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
);

const TrashIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.09-2.134H8.09c-1.18 0-2.09.954-2.09 2.134v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
  </svg>
);

const ChevronDownIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
    </svg>
);

const PencilIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
    </svg>
);

const CheckIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
);


const DayCard: React.FC<DayCardProps> = ({ day, onUpdateDay, onDeleteDay, managedLLMs, onAddNewDay }) => {
  const [newLLMName, setNewLLMName] = useState('');
  const [isEditingHeader, setIsEditingHeader] = useState(false);
  const [editedTitle, setEditedTitle] = useState('');
  const [editedDate, setEditedDate] = useState('');

  const handleUpdateLLM = (llmId: string, updates: Partial<LLMResult>) => {
    const updatedLLMs = day.llms.map(llm =>
      llm.id === llmId ? { ...llm, ...updates } : llm
    );
    onUpdateDay({ ...day, llms: updatedLLMs });
  };
  
  const handleAddLLM = (e: React.FormEvent) => {
    e.preventDefault();
    if (newLLMName.trim()) {
      const newLLM: LLMResult = {
        id: Date.now().toString(),
        name: newLLMName.trim(),
        score: '',
        match: '',
      };
      onUpdateDay({ ...day, llms: [...day.llms, newLLM] });
      setNewLLMName('');
    }
  };

  const handleDeleteLLM = (llmId: string) => {
    const updatedLLMs = day.llms.filter(llm => llm.id !== llmId);
    onUpdateDay({ ...day, llms: updatedLLMs });
  };
  
  const toggleExpand = () => {
    onUpdateDay({ ...day, isExpanded: !day.isExpanded });
  };

  const handleEditClick = () => {
    setEditedTitle(day.title);
    setEditedDate(day.date || new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' }));
    setIsEditingHeader(true);
  };

  const handleHeaderSave = () => {
    onUpdateDay({ ...day, title: editedTitle, date: editedDate });
    setIsEditingHeader(false);
  };

  return (
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-2xl w-full animate-fade-in">
      {/* Card Header */}
      <div className="p-4 flex justify-between items-center">
        <div className="flex items-center gap-3 flex-grow min-w-0">
          {isEditingHeader ? (
             <div className="flex items-center gap-2 flex-grow min-w-0">
                <input 
                    type="text" 
                    value={editedDate}
                    onChange={(e) => setEditedDate(e.target.value)}
                    className="bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm p-1 text-sm w-28"
                    aria-label="Editar Data"
                />
                <input 
                    type="text" 
                    value={editedTitle}
                    onChange={(e) => setEditedTitle(e.target.value)}
                    className="bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm p-1 font-bold text-lg flex-grow min-w-0"
                    aria-label="Editar Título"
                />
             </div>
          ) : (
            <div className="flex flex-col cursor-pointer min-w-0" onClick={toggleExpand}>
                <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">{day.date}</span>
                <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100 truncate">{day.title}</h2>
            </div>
          )}
        </div>
        <div className="flex items-center gap-1 flex-shrink-0 pl-2">
           {isEditingHeader ? (
               <button onClick={handleHeaderSave} className="text-gray-400 hover:text-green-500 transition-colors p-2 rounded-full hover:bg-green-100 dark:hover:bg-green-900/50" aria-label="Salvar alterações">
                    <CheckIcon className="w-5 h-5" />
               </button>
           ) : (
               <button onClick={handleEditClick} className="text-gray-400 hover:text-blue-500 transition-colors p-2 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/50" aria-label={`Editar ${day.title}`}>
                    <PencilIcon className="w-5 h-5" />
               </button>
           )}
           <button
             onClick={() => {
               if (window.confirm(`Tem certeza que quer apagar o ${day.title}?`)) {
                 onDeleteDay(day.id);
               }
             }}
             className="text-gray-400 hover:text-red-500 transition-colors p-2 rounded-full hover:bg-red-100 dark:hover:bg-red-900/50"
             aria-label={`Apagar ${day.title}`}
           >
             <TrashIcon className="w-5 h-5" />
           </button>
           <button onClick={toggleExpand} className="p-2 rounded-full" aria-label="Expandir ou recolher">
              <ChevronDownIcon className={`w-6 h-6 text-gray-500 dark:text-gray-400 transition-transform duration-300 ${day.isExpanded ? 'rotate-180' : ''}`} />
           </button>
        </div>
      </div>

      {/* Expandable Content */}
      <div className={`transition-all duration-500 ease-in-out overflow-hidden ${day.isExpanded ? 'max-h-[1000px]' : 'max-h-0'}`}>
        <div className="px-4 pb-4 pt-2 border-t border-gray-200 dark:border-gray-700">
          <div className="space-y-2">
            {day.llms.map(llm => (
              <LLMRow 
                key={llm.id} 
                llm={llm} 
                onUpdate={(updates) => handleUpdateLLM(llm.id, updates)} 
                onDelete={() => handleDeleteLLM(llm.id)}
                managedLLMs={managedLLMs} 
              />
            ))}
          </div>
          
          <form onSubmit={handleAddLLM} className="mt-4 flex gap-2 items-center">
             <input
              list="llm-suggestions"
              type="text"
              value={newLLMName}
              onChange={(e) => setNewLLMName(e.target.value)}
              placeholder="Nome da nova LLM"
              className="flex-grow bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm p-2"
            />
            <datalist id="llm-suggestions">
                {managedLLMs.map(llm => <option key={llm.id} value={llm.name} />)}
            </datalist>
            <button 
                type="submit"
                className="flex items-center gap-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg px-4 py-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!newLLMName.trim()}
            >
                <PlusIcon className="w-5 h-5" />
                <span>Adicionar</span>
            </button>
          </form>

          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
            <button
              onClick={onAddNewDay}
              className="w-full flex items-center justify-center gap-2 bg-transparent hover:bg-gray-100 dark:hover:bg-gray-700 text-blue-500 font-semibold border border-blue-500 rounded-lg px-4 py-2 transition-colors"
              aria-label="Adicionar Novo Dia"
            >
              <PlusIcon className="w-5 h-5" />
              <span>Adicionar Novo Dia</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DayCard;