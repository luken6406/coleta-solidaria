function Guia() {
  const materiais = [
    { nome: 'Plástico', descricao: 'Garrafas, potes e embalagens limpas.' },
    { nome: 'Papel', descricao: 'Jornais, revistas e caixas secas.' },
    { nome: 'Vidro', descricao: 'Garrafas e potes, embalados com cuidado.' },
    { nome: 'Metal', descricao: 'Latas e tampas sem resto de comida.' },
    { nome: 'Eletrônico', descricao: 'Cabos, pilhas e aparelhos pequenos.' },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold">Guia de separação</h1>
      <p className="mb-6 text-sm text-gray-500">Como separar cada material antes da coleta.</p>

      <ul className="grid gap-3 sm:grid-cols-2">
        {materiais.map((material) => (
          <li key={material.nome} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <p className="font-bold text-gray-800">{material.nome}</p>
            <p className="text-sm text-gray-600">{material.descricao}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Guia
