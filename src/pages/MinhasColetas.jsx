import { Link } from 'react-router-dom'

function MinhasColetas() {
  const coletas = []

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

      {coletas.length === 0 && (
        <p className="rounded-xl border border-gray-200 bg-white p-6 text-center text-gray-600">
          Nenhuma coleta agendada ainda.
        </p>
      )}
    </div>
  )
}

export default MinhasColetas
