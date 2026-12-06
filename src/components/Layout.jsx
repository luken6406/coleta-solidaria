import { Link, Outlet } from 'react-router-dom'
import { useSessao } from '../sessao.js'

function Layout() {
  const { usuario, sair } = useSessao()

  return (
    <div>
      <div className="flex flex-wrap items-center gap-6 bg-white px-6 py-4 shadow">
        <Link to="/" className="text-lg font-bold text-green-700">
          Coleta Solidária
        </Link>
        <Link to="/morador" className="text-gray-600 hover:text-green-700">Morador</Link>
        <Link to="/catador" className="text-gray-600 hover:text-green-700">Catador</Link>
        <Link to="/ranking" className="text-gray-600 hover:text-green-700">Ranking</Link>
        <Link to="/guia" className="text-gray-600 hover:text-green-700">Guia</Link>

        {usuario ? (
          <div className="ml-auto flex items-center gap-3">
            <span className="text-sm text-gray-600">{usuario.nome}</span>
            <button
              onClick={sair}
              className="rounded-md border border-gray-300 px-3 py-1 text-sm font-bold text-gray-700 hover:border-green-700 hover:text-green-700"
            >
              Sair
            </button>
          </div>
        ) : (
          <Link
            to="/"
            className="ml-auto rounded-md border border-gray-300 px-3 py-1 text-sm font-bold text-gray-700 hover:border-green-700 hover:text-green-700"
          >
            Entrar
          </Link>
        )}
      </div>

      <div className="mx-auto max-w-2xl px-6 py-8">
        <Outlet />
      </div>
    </div>
  )
}

export default Layout
