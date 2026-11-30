import { useState } from 'react'

function ColetasDisponiveis() {
  const [bairro, setBairro] = useState('')
  const coletas = []

  const lista = coletas.filter((coleta) => coleta.bairro.includes(bairro))

  return (
    <div>
      <h1 className="text-2xl font-bold">Coletas disponíveis</h1>
      <p className="mb-6 text-sm text-gray-500">Filtre pelo bairro e aceite a coleta que conseguir atender.</p>

      <input
        className="mb-6 w-full rounded-md border border-gray-300 bg-white p-2"
        placeholder="Filtrar por bairro"
        value={bairro}
        onChange={(evento) => setBairro(evento.target.value)}
      />

      {lista.length === 0 && (
        <p className="rounded-xl border border-gray-200 bg-white p-6 text-center text-gray-600">
          Nenhuma coleta pendente no momento.
        </p>
      )}
    </div>
  )
}

export default ColetasDisponiveis
