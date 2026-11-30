import { BrowserRouter, Route, Routes } from 'react-router-dom'
import SessaoProvider from './SessaoProvider.jsx'
import Layout from './components/Layout.jsx'
import Login from './pages/Login.jsx'
import Cadastro from './pages/Cadastro.jsx'
import MinhasColetas from './pages/MinhasColetas.jsx'
import NovaColeta from './pages/NovaColeta.jsx'
import ColetasDisponiveis from './pages/ColetasDisponiveis.jsx'
import Ranking from './pages/Ranking.jsx'
import Guia from './pages/Guia.jsx'
import NaoEncontrada from './pages/NaoEncontrada.jsx'

function App() {
  return (
    <SessaoProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Login />} />
            <Route path="cadastro" element={<Cadastro />} />
            <Route path="morador" element={<MinhasColetas />} />
            <Route path="morador/nova" element={<NovaColeta />} />
            <Route path="catador" element={<ColetasDisponiveis />} />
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
