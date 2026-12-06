import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSessao } from '../sessao.js'
import { entrar } from '../api.js'

function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const sessao = useSessao()
  const navigate = useNavigate()

  async function entrarNaConta(evento) {
    evento.preventDefault()

    if (email === '' || senha === '') {
      alert('Preencha o e-mail e a senha')
      return
    }

    try {
      const dados = await entrar(email, senha)
      sessao.entrar(dados.token, dados.usuario)

      if (dados.usuario.perfil === 'MORADOR') {
        navigate('/morador')
      } else {
        navigate('/catador')
      }
    } catch (erro) {
      alert(erro.message)
    }
  }

  return (
    <form onSubmit={entrarNaConta} className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h1 className="mb-1 text-2xl font-bold">Entrar</h1>
      <p className="mb-6 text-sm text-gray-500">
        Acesse sua conta para agendar ou recolher materiais.
      </p>

      <label className="mb-4 block text-sm font-bold text-gray-700">
        E-mail
        <input
          type="email"
          className="mt-1 w-full rounded-md border border-gray-300 p-2 font-normal"
          value={email}
          onChange={(evento) => setEmail(evento.target.value)}
        />
      </label>

      <label className="mb-6 block text-sm font-bold text-gray-700">
        Senha
        <input
          type="password"
          className="mt-1 w-full rounded-md border border-gray-300 p-2 font-normal"
          value={senha}
          onChange={(evento) => setSenha(evento.target.value)}
        />
      </label>

      <button className="w-full rounded-md bg-green-600 p-2 font-bold text-white hover:bg-green-700">
        Entrar
      </button>

      <p className="mt-4 text-sm text-gray-600">
        Não tem conta? <Link to="/cadastro" className="font-bold text-green-700">Cadastre-se</Link>
      </p>
    </form>
  )
}

export default Login
