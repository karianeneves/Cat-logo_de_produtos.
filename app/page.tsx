import Link from 'next/link';

const PRODUTOS = [
  { id: '1', nome: 'Teclado Mecânico RGB', preco: 'R$ 350', desc: 'Switches azuis e layout ABNT2.' },
  { id: '2', nome: 'Mouse Gamer Pro', preco: 'R$ 200', desc: '16.000 DPI e sensor óptico.' },
  { id: '3', nome: 'Monitor 144Hz IPS', preco: 'R$ 1.200', desc: '1ms de resposta e cores vivas.' },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            Catálogo de <span className="text-blue-600">Produtos</span>
          </h1>
          <p className="text-gray-500 mt-2 font-medium">Catálogo de produtos.</p>
        </header>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRODUTOS.map((p) => (
            <Link 
              key={p.id} 
              href={`/product/${p.id}`}
              className="group bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="bg-blue-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                <span className="text-blue-600 group-hover:text-white font-bold"># {p.id}</span>
              </div>
              <h2 className="text-xl font-bold text-gray-800">{p.nome}</h2>
              <p className="text-sm text-gray-500 mt-2 mb-4">{p.desc}</p>
              <p className="text-blue-600 font-bold text-lg">{p.preco}</p>
              <span className="mt-4 block text-xs font-semibold uppercase tracking-wider text-blue-400 group-hover:text-blue-700">
                Ver detalhes →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}