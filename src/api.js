const URL_API = 'http://localhost:3001/api'

async function pedir(caminho, opcoes = {}) {
  const token = localStorage.getItem('coleta-token')

  const cabecalhos = { 'Content-Type': 'application/json' }

  if (token) {
    cabecalhos.Authorization = 'Bearer ' + token
  }

  let resposta

  try {
    resposta = await fetch(URL_API + caminho, { ...opcoes, headers: cabecalhos })
  } catch {
    throw new Error('Nao foi possivel falar com a API. Ela esta rodando na porta 3001?')
  }

  const dados = await resposta.json().catch(() => ({}))

  if (!resposta.ok) {
    throw new Error(dados.erro || 'Deu erro na requisicao')
  }

  return dados
}

export function cadastrar(nome, email, senha, perfil) {
  return pedir('/auth/cadastro', {
    method: 'POST',
    body: JSON.stringify({ nome, email, senha, perfil }),
  })
}

export function entrar(email, senha) {
  return pedir('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, senha }),
  })
}

export function buscarEu() {
  return pedir('/auth/eu')
}

export function buscarMinhasColetas() {
  return pedir('/coletas/minhas')
}

export function cancelarColeta(id) {
  return pedir('/coletas/' + id + '/cancelar', { method: 'PATCH' })
}

export function criarColeta(coleta) {
  return pedir('/coletas', {
    method: 'POST',
    body: JSON.stringify(coleta),
  })
}

export function buscarDisponiveis(bairro) {
  return pedir('/coletas/disponiveis?bairro=' + encodeURIComponent(bairro))
}

export function aceitarColeta(id) {
  return pedir('/coletas/' + id + '/aceitar', { method: 'PATCH' })
}

export function buscarHistorico() {
  return pedir('/coletas/historico')
}

export function concluirColeta(id, pesos) {
  return pedir('/coletas/' + id + '/concluir', {
    method: 'PATCH',
    body: JSON.stringify({ pesos: pesos }),
  })
}

export function buscarRanking() {
  return pedir('/ranking')
}

export function buscarMateriais() {
  return pedir('/materiais')
}

export function buscarCooperativas(bairro) {
  const filtro = bairro ? '?bairro=' + encodeURIComponent(bairro) : ''
  return pedir('/cooperativas' + filtro)
}

export function buscarPontosColeta(bairro) {
  const filtro = bairro ? '?bairro=' + encodeURIComponent(bairro) : ''
  return pedir('/pontos-coleta' + filtro)
}

export function buscarImpacto() {
  return pedir('/impacto')
}

export function pedirDica(pergunta) {
  return pedir('/ia/dica', {
    method: 'POST',
    body: JSON.stringify({ pergunta: pergunta }),
  })
}
