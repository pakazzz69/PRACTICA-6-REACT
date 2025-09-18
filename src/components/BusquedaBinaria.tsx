
import React from 'react';


interface BusquedaBinariaProps {
    onResult: (palabra: string, posicion: number) => void;
}

const BusquedaBinaria: React.FC<BusquedaBinariaProps> = ({ onResult }) => {
    const [parrafo, setParrafo] = React.useState<string>('');
    const [palabra, setPalabra] = React.useState<string>('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const palabras = parrafo.split(/\s+/).filter(Boolean).sort();
        let inicio = 0, fin = palabras.length - 1;
        let posicion = -1;
        while (inicio <= fin) {
            let mid = Math.floor((inicio + fin) / 2);
            if (palabras[mid] === palabra) {
                posicion = mid;
                break;
            } else if (palabras[mid] < palabra) {
                inicio = mid + 1;
            } else {
                fin = mid - 1;
            }
        }
        if (posicion !== -1) {
            onResult(palabra, posicion);
        } else {
            onResult(palabra, -1);
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Texto/Parrafo:</label><br />
                    <textarea
                        value={parrafo}
                        onChange={(e) => setParrafo(e.target.value)}
                        rows={4}
                        cols={40}
                    />
                </div>
                <div>
                    <label>Palabra a buscar:</label><br />
                    <input
                        value={palabra}
                        onChange={e => setPalabra(e.target.value)}
                    />
                </div>
                <button type="submit">Buscar</button>
            </form>
        </div>
    );
};

export default BusquedaBinaria;

            

