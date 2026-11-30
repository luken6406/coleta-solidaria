import { Link } from 'react-router-dom'

function NaoEncontrada() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm">
      <h1 className="mb-2 text-xl font-bold">Página não encontrada</h1>
      <Link to="/" className="font-bold text-green-700">Voltar para o login</Link>
    </div>
  )
}

export default NaoEncontrada
