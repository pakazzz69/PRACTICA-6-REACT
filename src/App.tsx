
import React, { useState } from 'react';
import './App.css';
//import SumForm from './components/SumForm';
//import Result from './components/Result';
import BusquedaBinaria from './components/BusquedaBinaria';
import ResultBin from './components/ResultadoBinario';

const App: React.FC = () => {
  const [palabra, setPalabra] = useState("");
  const [posicion, setPosicion] = useState(0);

  
  const handleResult = (palabra: string, posicion: number) => {
    setPalabra(palabra);
    setPosicion(posicion);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Búsqueda Binaria de Palabra</h1>
      <BusquedaBinaria onResult={handleResult} />
      <ResultBin palabra={palabra} posicion={posicion} />
    </div>
  );
}

export default App;