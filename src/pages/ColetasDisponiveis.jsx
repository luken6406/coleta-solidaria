import { useEffect, useState } from 'react'
import { buscarDisponiveis, aceitarColeta, concluirColeta } from '../api.js'

function ColetasDisponiveis() {
  const [bairro, setBairro] = useState('')
  const [coletas, setColetas] = useState([])
  const [aceitas, setAceitas] = useState(() => {
    const salvo = localStorage.getItem('coleta-aceitas')
    return salvo ? JSON.parse(salvo) : []
  })
  const [pesos, setPesos] = useState({})

  useEffect(() => {
    buscar('')
  }, [])

  function buscar(filtro) {
    buscarDisponiveis(filtro)
      .then((dados) => setColetas(dados))
      .catch((erro) => alert(erro.message))
  }

  function guardarAceitas(lista) {
    localStorage.setItem('coleta-aceitas', JSON.stringify(lista))
    setAceitas(lista)
  }

  function aceitar(coleta) {
    aceitarColeta(coleta.id)
      .then(() => {
        guardarAceitas([...aceitas, coleta])
        buscar(bairro)
      })
      .catch((erro) => {
        alert(erro.message)
        buscar(bairro)
      })
  }

  function mudarPeso(id, material, valor) {
    setPesos({ ...pesos, [id + '-' + material]: valor })
  }

  function concluir(coleta) {
    const lista = []

    for (const material of coleta.materiais) {
      const valor = pesos[coleta.id + '-' + material]

      if (!valor) {
        alert('Informe o peso de ' + material)
        return
      }

      lista.push({ material: material, peso_kg: Number(valor) })
    }

    concluirColeta(coleta.id, lista)
      .then(() => {
        guardarAceitas(aceitas.filter((item) => item.id !== coleta.id))
        buscar(bairro)
      })
      .catch((erro) => alert(erro.message))
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Coletas disponíveis</h1>
      <p className="mb-6 text-sm text-gray-500">Filtre pelo bairro e aceite a coleta que conseguir atender.</p>

      <div className="mb-6 flex gap-2">
        <input
          className="w-full rounded-md border border-gray-300 bg-white p-2"
          placeholder="Filtrar por bairro"
          value={bairro}
          onChange={(evento) => setBairro(evento.target.value)}
        />
        <button
          onClick={() => buscar(bairro)}
          className="rounded-md bg-green-600 px-4 py-2 font-bold text-white hover:bg-green-700"
        >
          Filtrar
        </button>
      </div>

      {coletas.length === 0 && (
        <p className="rounded-xl border border-gray-200 bg-white p-6 text-center text-gray-600">
          Nenhuma coleta pendente no momento.
        </p>
      )}

      {coletas.map((coleta) => (
        <div key={coleta.id} className="mb-3 rounded-xl border border-gray-200 bg-white p-4">
          <p className="font-bold">{coleta.endereco} - {coleta.bairro}</p>
          <p className="text-sm text-gray-600">Data: {coleta.data_preferida}</p>
          <p className="text-sm text-gray-600">Materiais: {coleta.materiais.join(', ')}</p>

          <button
            onClick={() => aceitar(coleta)}
            className="mt-3 rounded-md bg-green-600 px-3 py-1 text-sm font-bold text-white hover:bg-green-700"
          >
            Aceitar coleta
          </button>
        </div>
      ))}

      <h2 className="mt-8 text-xl font-bold">Coletas que eu aceitei</h2>
      <p className="mb-4 text-sm text-gray-500">Informe o peso de cada material para concluir.</p>

      {aceitas.length === 0 && (
        <p className="rounded-xl border border-gray-200 bg-white p-6 text-center text-gray-600">
          Você ainda não aceitou nenhuma coleta.
        </p>
      )}

      {aceitas.map((coleta) => (
        <div key={coleta.id} className="mb-3 rounded-xl border border-gray-200 bg-white p-4">
          <p className="font-bold">{coleta.endereco} - {coleta.bairro}</p>
          <p className="mb-3 text-sm text-gray-600">Materiais: {coleta.materiais.join(', ')}</p>

          {coleta.materiais.map((material) => (
            <label key={material} className="mr-4 inline-block text-sm text-gray-700">
              {material} (kg)
              <input
                type="number"
                step="0.1"
                className="ml-1 w-20 rounded-md border border-gray-300 p-1"
                value={pesos[coleta.id + '-' + material] || ''}
                onChange={(evento) => mudarPeso(coleta.id, material, evento.target.value)}
              />
            </label>
          ))}

          <div className="mt-3">
            <button
              onClick={() => concluir(coleta)}
              className="rounded-md bg-green-600 px-3 py-1 text-sm font-bold text-white hover:bg-green-700"
            >
              Concluir coleta
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ColetasDisponiveis
