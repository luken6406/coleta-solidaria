import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { buscarMinhasColetas, cancelarColeta, buscarImpacto } from '../api.js'

function MinhasColetas() {
  const [coletas, setColetas] = useState([])
  const [impacto, setImpacto] = useState(null)

  useEffect(() => {
    carregar()

    buscarImpacto()
      .then((dados) => setImpacto(dados))
      .catch(() => {})
  }, [])

  function carregar() {
    buscarMinhasColetas()
      .then((dados) => setColetas(dados))
      .catch((erro) => alert(erro.message))
  }

  function cancelar(id) {
    cancelarColeta(id)
      .then(() => carregar())
      .catch((erro) => alert(erro.message))
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Minhas coletas</h1>
          <p className="text-sm text-gray-500">Acompanhe o status de cada agendamento.</p>
        </div>
        <Link
          to="/morador/nova"
          className="rounded-md bg-green-600 px-4 py-2 font-bold text-white hover:bg-green-700"
        >
          Agendar coleta
        </Link>
      </div>

      {impacto && (
        <div className="mb-6 grid grid-cols-3 gap-3 text-center">
          <div className="rounded-xl border border-gray-200 bg-white p-3">
            <p className="text-xl font-bold">{impacto.pontos}</p>
            <p className="text-xs text-gray-500">pontos</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-3">
            <p className="text-xl font-bold">{impacto.total_kg} kg</p>
            <p className="text-xs text-gray-500">reciclados</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-white p-3">
            <p className="text-xl font-bold">{impacto.co2_evitado_kg} kg</p>
            <p className="text-xs text-gray-500">CO2 evitado</p>
          </div>
        </div>
      )}

      {coletas.length === 0 && (
        <p className="rounded-xl border border-gray-200 bg-white p-6 text-center text-gray-600">
          Nenhuma coleta agendada ainda.
        </p>
      )}

      {coletas.map((coleta) => (
        <div key={coleta.id} className="mb-3 rounded-xl border border-gray-200 bg-white p-4">
          <p className="font-bold">{coleta.endereco} - {coleta.bairro}</p>
          <p className="text-sm text-gray-600">Data: {coleta.data_preferida}</p>
          <p className="text-sm text-gray-600">Materiais: {coleta.materiais.join(', ')}</p>
          <p className="text-sm text-gray-600">Status: {coleta.status}</p>

          {coleta.catador_nome && (
            <p className="text-sm text-gray-600">Catador: {coleta.catador_nome}</p>
          )}

          {coleta.peso_total_kg && (
            <p className="text-sm text-gray-600">Peso: {coleta.peso_total_kg} kg</p>
          )}

          {coleta.status === 'PENDENTE' && (
            <button
              onClick={() => cancelar(coleta.id)}
              className="mt-3 rounded-md border border-red-300 px-3 py-1 text-sm font-bold text-red-600"
            >
              Cancelar
            </button>
          )}
        </div>
      ))}
    </div>
  )
}

export default MinhasColetas
