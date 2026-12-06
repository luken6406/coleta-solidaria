import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { criarColeta } from '../api.js'

function NovaColeta() {
  const [endereco, setEndereco] = useState('')
  const [bairro, setBairro] = useState('')
  const [data, setData] = useState('')
  const [materiais, setMateriais] = useState([])
  const navigate = useNavigate()

  function marcarMaterial(evento) {
    const valor = evento.target.value

    if (evento.target.checked) {
      setMateriais([...materiais, valor])
    } else {
      setMateriais(materiais.filter((material) => material !== valor))
    }
  }

  async function agendar(evento) {
    evento.preventDefault()

    if (endereco === '' || bairro === '' || data === '') {
      alert('Preencha o endereço, o bairro e a data')
      return
    }

    if (materiais.length === 0) {
      alert('Marque pelo menos um material')
      return
    }

    try {
      await criarColeta({
        endereco: endereco,
        bairro: bairro,
        data: data,
        materiais: materiais,
      })
      navigate('/morador')
    } catch (erro) {
      alert(erro.message)
    }
  }

  return (
    <form onSubmit={agendar} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h1 className="mb-1 text-2xl font-bold">Agendar coleta</h1>
      <p className="mb-6 text-sm text-gray-500">Informe onde estão os materiais.</p>

      <label className="mb-4 block text-sm font-bold text-gray-700">
        Endereço
        <input
          className="mt-1 w-full rounded-md border border-gray-300 p-2 font-normal"
          value={endereco}
          onChange={(evento) => setEndereco(evento.target.value)}
        />
      </label>

      <label className="mb-4 block text-sm font-bold text-gray-700">
        Bairro
        <input
          className="mt-1 w-full rounded-md border border-gray-300 p-2 font-normal"
          value={bairro}
          onChange={(evento) => setBairro(evento.target.value)}
        />
      </label>

      <label className="mb-4 block text-sm font-bold text-gray-700">
        Data
        <input
          type="date"
          className="mt-1 w-full rounded-md border border-gray-300 p-2 font-normal"
          value={data}
          onChange={(evento) => setData(evento.target.value)}
        />
      </label>

      <p className="mb-2 text-sm font-bold text-gray-700">Materiais</p>
      <div className="mb-6 grid grid-cols-2 gap-2 text-sm text-gray-700">
        <label><input type="checkbox" value="Plástico" onChange={marcarMaterial} /> Plástico</label>
        <label><input type="checkbox" value="Papel" onChange={marcarMaterial} /> Papel</label>
        <label><input type="checkbox" value="Vidro" onChange={marcarMaterial} /> Vidro</label>
        <label><input type="checkbox" value="Metal" onChange={marcarMaterial} /> Metal</label>
        <label><input type="checkbox" value="Eletrônico" onChange={marcarMaterial} /> Eletrônico</label>
      </div>

      <button className="w-full rounded-md bg-green-600 p-2 font-bold text-white hover:bg-green-700">
        Agendar
      </button>
    </form>
  )
}

export default NovaColeta
