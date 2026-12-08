function AgentCard({ nome, imagem, descricao }) {
  return (
    <div className="agent-card">
      <h2>{nome}</h2>

      <img src={imagem} alt={nome} />

      <p>{descricao}</p>
    </div>
  )
}

export default AgentCard