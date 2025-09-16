import { use, useEffect, useState } from 'react';
import './App.css';

function App() {
  
  const [racas, setRacas] = useState([]);
  const [busca, setBusca] = useState('');

  useEffect(() => {
    fetch('http://localhost:8000/doguinhos') //toda vez que o componente App é renderizado, ele faz o fetch na API
      .then(resposta => resposta.json()) //o ".then" significa "se deu certo faça", neste caso, se der certo, ele transforma a resposta da requisição em um arquivo .json
      .then(dados => { //aqui se deu certo a conversão pra .json, ele armazena em uma variável
        setRacas(dados)
      });      
  }, []) //nesta linha passamos uma vírgula após a função que está dentro do useEffect para indicarmos que ele só deve executar o useEffect quando o estado estiver vazio (array vazio)

  useEffect(() => {
    if (busca && busca.length > 3) { //se tiver algum valor na "busca" e o número de caracteres for maior que 3, ele faz o fetch
      fetch('http://localhost:8000/doguinhos?nome=' + busca) //aqui é uma requisição GET
        .then(resposta => resposta.json()) 
        .then(dados => { 
          setRacas(dados)
      })  
    }
  }, [busca]) //aqui é diferente, o useEffect é acionado toda vez que o estado da variável "busca" mudar

  //o json-server é limitado em questão de busca de valores
  //ele só consegue filtrar exatamente igual o valor buscado, até mesmo letras maíusculas tem que serem idênticas

  return (
    <div className="App">
      <h1>Bem vindo aos doguinhos!</h1>
      <h4>Confira abaixo uma lista de raças dos doguinhos</h4>
      <input placeholder='Buscar por raça' onChange={evento => setBusca(evento.target.value)}/>
      <ul>
        {racas.map((raca, index) => <li key={index}>{raca.nome}</li>)}
      </ul>
    </div>
  );
}

export default App;
