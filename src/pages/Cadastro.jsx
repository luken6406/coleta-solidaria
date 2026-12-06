import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { cadastrar } from '../api.js'

function Cadastro() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [perfil, setPerfil] = useState('MORADOR')
  const navigate = useNavigate()

  async function cadastrarConta(evento) {
    evento.preventDefault()

    if (nome === '' || email === '' || senha === '') {
      alert('Preencha todos os campos')
      return
    }

    if (senha.length < 6) {
      alert('A senha precisa ter no mínimo 6 caracteres')
      return
    }

    try {
      await cadastrar(nome, email, senha, perfil)
      alert('Conta criada. Agora faça o login.')
      navigate('/')
    } catch (erro) {
      alert(erro.message)
    }
  }

  return (
    <form onSubmit={cadastrarConta} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h1 className="mb-1 text-2xl font-bold">Criar conta</h1>
      <p className="mb-6 text-sm text-gray-500">
        Escolha se você quer descartar recicláveis ou fazer a coleta.
      </p>

      <label className="mb-4 block text-sm font-bold text-gray-700">
        Nome
        <input
          className="mt-1 w-full rounded-md border border-gray-300 p-2 font-normal"
          value={nome}
          onChange={(evento) => setNome(evento.target.value)}
        />
      </label>

      <label className="mb-4 block text-sm font-bold text-gray-700">
        E-mail
        <input
          type="email"
          className="mt-1 w-full rounded-md border border-gray-300 p-2 font-normal"
          value={email}
          onChange={(evento) => setEmail(evento.target.value)}
        />
      </label>

      <label className="mb-4 block text-sm font-bold text-gray-700">
        Senha
        <input
          type="password"
          className="mt-1 w-full rounded-md border border-gray-300 p-2 font-normal"
          value={senha}
          onChange={(evento) => setSenha(evento.target.value)}
        />
      </label>

      <label className="mb-6 block text-sm font-bold text-gray-700">
        Perfil
        <select
          className="mt-1 w-full rounded-md border border-gray-300 p-2 font-normal"
          value={perfil}
          onChange={(evento) => setPerfil(evento.target.value)}
        >
          <option value="MORADOR">Morador</option>
          <option value="CATADOR">Catador</option>
        </select>
      </label>

      <button className="w-full rounded-md bg-green-600 p-2 font-bold text-white hover:bg-green-700">
        Cadastrar
      </button>
    </form>
  )
}

export default Cadastro
