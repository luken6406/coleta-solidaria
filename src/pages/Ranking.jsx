import { useEffect, useState } from 'react'
import { buscarRanking } from '../api.js'

function Ranking() {
  const [moradores, setMoradores] = useState([])

  useEffect(() => {
    buscarRanking()
      .then((dados) => setMoradores(dados))
      .catch((erro) => alert(erro.message))
  }, [])

  return (
    <div>
      <h1 className="text-2xl font-bold">Ranking</h1>
      <p className="mb-6 text-sm text-gray-500">Quem mais reciclou em Fortaleza.</p>

      {moradores.length === 0 && (
        <p className="rounded-xl border border-gray-200 bg-white p-6 text-center text-gray-600">
          Ninguém pontuou ainda.
        </p>
      )}

      <ul className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        {moradores.map((morador) => (
          <li key={morador.nome} className="flex justify-between border-b border-gray-100 p-3 last:border-0">
            <span>
              {morador.posicao}. {morador.nome}
            </span>
            <span className="font-bold text-green-700">{morador.pontos} pontos</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Ranking
