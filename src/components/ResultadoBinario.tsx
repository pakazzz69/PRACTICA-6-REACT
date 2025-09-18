interface ResultadoBinarioProps {
    palabra: string;
    posicion : number;


}
const ResultBin: React.FC<ResultadoBinarioProps> = ({ palabra, posicion}) => {
    return (
        <div>
            {posicion === -1 ? (
                <h2>No existe la palabra {palabra}</h2>
            ) : (
                <>
                    <h2>Resultado : {palabra} Existe</h2>
                    <h2>Posición : {posicion}</h2>
                </>
            )}
        </div>
    )
    
}
export default ResultBin;