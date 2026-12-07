import { useEffect, useState } from 'react'
import {
  buscarMateriais,
  buscarCooperativas,
  buscarPontosColeta,
  pedirDica,
} from '../api.js'
import { useSessao } from '../sessao.js'

function Guia() {
  const [materiais, setMateriais] = useState([])
  const [cooperativas, setCooperativas] = useState([])
  const [pontos, setPontos] = useState([])
  const [pergunta, setPergunta] = useState('')
  const [resposta, setResposta] = useState('')
  const { usuario } = useSessao()

  useEffect(() => {
    buscarMateriais()
      .then((dados) => setMateriais(dados))
      .catch((erro) => alert(erro.message))

    buscarCooperativas('')
      .then((dados) => setCooperativas(dados))
      .catch((erro) => alert(erro.message))

    buscarPontosColeta('')
      .then((dados) => setPontos(dados))
      .catch((erro) => alert(erro.message))
  }, [])

  function perguntar(evento) {
    evento.preventDefault()

    if (pergunta === '') {
      alert('Escreva o nome do item')
      return
    }

    pedirDica(pergunta)
      .then((dados) => setResposta(dados.resposta))
      .catch((erro) => alert(erro.message))
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Guia de separação</h1>
      <p className="mb-6 text-sm text-gray-500">Como separar cada material antes da coleta.</p>

      <ul className="grid gap-3 sm:grid-cols-2">
        {materiais.map((material) => (
          <li key={material.id} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <p className="font-bold text-gray-800">{material.nome}</p>
            <p className="text-sm text-gray-600">{material.descricao}</p>
            <p className="mt-1 text-xs text-gray-500">{material.fator_co2} kg de CO2 evitado por kg</p>
          </li>
        ))}
      </ul>

      {usuario && (
        <form onSubmit={perguntar} className="mt-8 rounded-xl border border-gray-200 bg-white p-4">
          <h2 className="text-lg font-bold">Dúvida sobre um item</h2>
          <p className="mb-3 text-sm text-gray-500">Escreva o item e a IA diz em qual material ele entra.</p>

          <div className="flex gap-2">
            <input
              className="w-full rounded-md border border-gray-300 p-2"
              placeholder="Ex.: caixa de pizza suja"
              value={pergunta}
              onChange={(evento) => setPergunta(evento.target.value)}
            />
            <button className="rounded-md bg-green-600 px-4 py-2 font-bold text-white hover:bg-green-700">
              Perguntar
            </button>
          </div>

          {resposta && <p className="mt-3 rounded-md bg-green-50 p-3 text-sm">{resposta}</p>}
        </form>
      )}

      <h2 className="mt-8 text-lg font-bold">Cooperativas</h2>
      <ul className="mt-2">
        {cooperativas.map((cooperativa) => (
          <li key={cooperativa.id} className="mb-2 rounded-xl border border-gray-200 bg-white p-3">
            <p className="font-bold">{cooperativa.nome}</p>
            <p className="text-sm text-gray-600">{cooperativa.endereco}</p>
            <p className="text-sm text-gray-600">{cooperativa.telefone}</p>
          </li>
        ))}
      </ul>

      <h2 className="mt-8 text-lg font-bold">Pontos de coleta</h2>
      <ul className="mt-2">
        {pontos.map((ponto) => (
          <li key={ponto.id} className="mb-2 rounded-xl border border-gray-200 bg-white p-3">
            <p className="font-bold">{ponto.nome}</p>
            <p className="text-sm text-gray-600">{ponto.endereco}</p>
            <p className="text-sm text-gray-600">{ponto.horario}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Guia
