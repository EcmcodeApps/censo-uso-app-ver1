import React, { useState } from 'react';
import { CensusForm } from './components/CensusForm';
import { ResultCard } from './components/ResultCard';
import { checkCensusEligibility } from './services/censusService';
import { CensusResponse, SearchParams } from './types';

function App() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CensusResponse | null>(null);

  const handleSearch = async (params: SearchParams) => {
    setLoading(true);
    setResult(null);
    
    // Simulate a small delay for better UX (optional) or call API directly
    const data = await checkCensusEligibility(params);
    
    setResult(data);
    setLoading(false);
  };

  const handleReset = () => {
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="text-center mb-6">
            <h2 className="text-3xl font-extrabold text-gray-900">
            Censo de Votación
            </h2>
            <p className="mt-2 text-sm text-gray-600 font-semibold">
            UNIÓN SINDICAL OBRERA - USO
            </p>
        </div>
        
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 border-t-4 border-yellow-400">
          {!result ? (
             <>
               <p className="mb-6 text-gray-600 text-sm text-center">
                 Consulte si está habilitado para votar en las elecciones de delegados para la negociación colectiva ECOPETROL - USO.
               </p>
               <CensusForm onSubmit={handleSearch} isLoading={loading} />
             </>
          ) : (
            <ResultCard result={result} onReset={handleReset} />
          )}
        </div>
        
        <div className="mt-8 text-center text-xs text-gray-500">
            <p>Por favor verifique que su Subdirectiva sea la correcta antes de consultar.</p>
        </div>
      </div>
    </div>
  );
}

export default App;