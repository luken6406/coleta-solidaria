import { useEffect, useState } from 'react'
import { SessaoContext } from './sessao.js'
import { buscarEu } from './api.js'

function SessaoProvider({ children }) {
  const [usuario, setUsuario] = useState(() => {
    const salvo = localStorage.getItem('coleta-usuario')
    return salvo ? JSON.parse(salvo) : null
  })

  useEffect(() => {
    const token = localStorage.getItem('coleta-token')

    if (!token) {
      return
    }

    buscarEu()
      .then((dados) => {
        localStorage.setItem('coleta-usuario', JSON.stringify(dados))
        setUsuario(dados)
      })
      .catch(() => {
        localStorage.removeItem('coleta-token')
        localStorage.removeItem('coleta-usuario')
        setUsuario(null)
      })
  }, [])

  function entrar(token, dadosUsuario) {
    localStorage.setItem('coleta-token', token)
    localStorage.setItem('coleta-usuario', JSON.stringify(dadosUsuario))
    setUsuario(dadosUsuario)
  }

  function sair() {
    localStorage.removeItem('coleta-token')
    localStorage.removeItem('coleta-usuario')
    setUsuario(null)
  }

  return (
    <SessaoContext.Provider value={{ usuario, entrar, sair }}>
      {children}
    </SessaoContext.Provider>
  )
}

export default SessaoProvider
