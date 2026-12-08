import {useEffect, useState} from 'react'
import AgentCard from './components/AgentCard'
import './App.css'

function App() {
  const [agents, setAgents] = useState([])
  const [erro, setError] = useState("")
  const [carregando, setCarregando] = useState(true)
  useEffect(() =>{
    fetch("https://valorant-api.com/v1/agents?language=pt-BR&isPlayableCharacter=true")
    .then(response => {
      
      if (!response.ok) {
        throw new Error ("Erro na requisição")
      }
     return response.json()
    })
    .then(dados => setAgents(dados.data))
    .catch(erro => {
      console.error(erro)
      setError("Erro ao exportar agentes")
    })
    .finally(() => setCarregando((false)))
  }, [])
  return (
  <div className="container">

    <header>
      <h1>Valorant Explorer</h1>
      <p>Conheça os agentes do Valorant</p>
    </header>

    {carregando && <p>Carregando agentes...</p>}

    {erro && <p className="error">{erro}</p>}

    <p>Quantidade de agentes: {agents.length}</p>

    <div className="agents-grid">

      {agents.map(agent => (
        <AgentCard
          key={agent.uuid}
          nome={agent.displayName}
          imagem={agent.fullPortrait}
          descricao={agent.description}
        />
      ))}

    </div>
  </div>
)
}

export default App