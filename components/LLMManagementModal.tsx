import React, { useState } from 'react';
import { ManagedLLM } from '../types';

interface LLMManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
  llms: ManagedLLM[];
  setLlms: React.Dispatch<React.SetStateAction<ManagedLLM[]>>;
}

const TrashIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.09-2.134H8.09c-1.18 0-2.09.954-2.09 2.134v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
  </svg>
);

const LLMManagementModal: React.FC<LLMManagementModalProps> = ({ isOpen, onClose, llms, setLlms }) => {
  const [newLLMName, setNewLLMName] = useState('');
  const [newLLMLogo, setNewLLMLogo] = useState<string | null>(null);
  const [fileInputKey, setFileInputKey] = useState(Date.now()); // To reset file input

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewLLMLogo(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddLLM = (e: React.FormEvent) => {
    e.preventDefault();
    if (newLLMName.trim() && newLLMLogo) {
      const newLLM: ManagedLLM = {
        id: Date.now().toString(),
        name: newLLMName.trim(),
        logo: newLLMLogo,
      };
      setLlms(prev => [...prev, newLLM]);
      setNewLLMName('');
      setNewLLMLogo(null);
      setFileInputKey(Date.now()); // Reset file input by changing its key
    }
  };
  
  const handleDeleteLLM = (llmId: string) => {
    if (window.confirm("Tem certeza que quer apagar esta LLM? Isso não irá removê-la dos dias já existentes.")) {
        setLlms(prev => prev.filter(llm => llm.id !== llmId));
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center animate-fade-in" onClick={onClose}>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-md p-6 m-4" onClick={e => e.stopPropagation()}>
        <h2 className="text-2xl font-bold mb-4">Gerenciar LLMs</h2>
        
        <form onSubmit={handleAddLLM} className="mb-6 p-4 border rounded-lg dark:border-gray-700">
          <h3 className="text-lg font-semibold mb-2">Adicionar Nova LLM</h3>
          <div className="flex flex-col sm:flex-row gap-4 items-end">
            <div className="flex-grow">
              <label htmlFor="llm-name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Nome</label>
              <input
                id="llm-name"
                type="text"
                value={newLLMName}
                onChange={e => setNewLLMName(e.target.value)}
                placeholder="Ex: Gemini"
                className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm p-2"
                required
              />
            </div>
            <div className="flex-shrink-0">
              <label htmlFor="logo-upload" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Logo (1:1)</label>
              <div className="flex items-center gap-2">
                <input
                  key={fileInputKey}
                  id="logo-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="block w-full text-sm text-gray-500 file:mr-2 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                  required
                />
                {newLLMLogo && <img src={newLLMLogo} alt="Preview" className="w-10 h-10 rounded-full object-cover"/>}
              </div>
            </div>
          </div>
          <button type="submit" className="mt-4 w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg disabled:opacity-50" disabled={!newLLMName.trim() || !newLLMLogo}>
            Adicionar
          </button>
        </form>

        <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
            {llms.length > 0 ? llms.map(llm => (
                <div key={llm.id} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                    <div className="flex items-center gap-3">
                        <img src={llm.logo} alt={llm.name} className="w-8 h-8 rounded-full object-cover" />
                        <span className="font-medium">{llm.name}</span>
                    </div>
                    <button onClick={() => handleDeleteLLM(llm.id)} className="text-gray-400 hover:text-red-500 p-1" aria-label={`Apagar ${llm.name}`}>
                       <TrashIcon className="w-5 h-5" />
                    </button>
                </div>
            )).reverse() : <p className="text-center text-gray-500">Nenhuma LLM customizada adicionada.</p>}
        </div>
        
        <button onClick={onClose} className="mt-6 w-full bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 text-gray-800 dark:text-gray-200 font-bold py-2 px-4 rounded-lg">
          Fechar
        </button>
      </div>
    </div>
  );
};

export default LLMManagementModal;
