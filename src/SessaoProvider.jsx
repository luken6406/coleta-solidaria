import { useState } from 'react'
import { SessaoContext } from './sessao.js'

function SessaoProvider({ children }) {
  const [usuario, setUsuario] = useState(() => localStorage.getItem('coleta-usuario'))

  function entrar(nome) {
    localStorage.setItem('coleta-usuario', nome)
    setUsuario(nome)
  }

  function sair() {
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
