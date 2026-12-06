import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import SessaoProvider from './SessaoProvider.jsx'
import { useSessao } from './sessao.js'
import Layout from './components/Layout.jsx'
import Login from './pages/Login.jsx'
import Cadastro from './pages/Cadastro.jsx'
import MinhasColetas from './pages/MinhasColetas.jsx'
import NovaColeta from './pages/NovaColeta.jsx'
import ColetasDisponiveis from './pages/ColetasDisponiveis.jsx'
import Ranking from './pages/Ranking.jsx'
import Guia from './pages/Guia.jsx'
import NaoEncontrada from './pages/NaoEncontrada.jsx'

function Protegida({ perfil, children }) {
  const { usuario } = useSessao()

  if (!usuario) {
    return <Navigate to="/" />
  }

  if (usuario.perfil !== perfil) {
    return <Navigate to={usuario.perfil === 'MORADOR' ? '/morador' : '/catador'} />
  }

  return children
}

function App() {
  return (
    <SessaoProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Login />} />
            <Route path="cadastro" element={<Cadastro />} />
            <Route
              path="morador"
              element={
                <Protegida perfil="MORADOR">
                  <MinhasColetas />
                </Protegida>
              }
            />
            <Route
              path="morador/nova"
              element={
                <Protegida perfil="MORADOR">
                  <NovaColeta />
                </Protegida>
              }
            />
            <Route
              path="catador"
              element={
                <Protegida perfil="CATADOR">
                  <ColetasDisponiveis />
                </Protegida>
              }
            />
            <Route path="ranking" element={<Ranking />} />
            <Route path="guia" element={<Guia />} />
            <Route path="*" element={<NaoEncontrada />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SessaoProvider>
  )
}

export default App
