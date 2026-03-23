'use client';
import { useRouter } from 'next/navigation';

export default function Detalhes({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { id } = params;

  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white max-w-sm w-full rounded-2xl shadow-lg overflow-hidden border border-gray-200">
        
        {/* Topo Azul Simples */}
        <div className="bg-blue-600 h-20 flex items-center justify-center">
          <span className="text-white font-bold tracking-widest">DETALHES</span>
        </div>
        
        <div className="p-8 text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Informação do Item</h1>
          
          <div className="bg-gray-50 rounded-lg py-4 mb-6 border border-dashed border-gray-300">
            <p className="text-sm text-gray-500 uppercase font-semibold">ID Identificado:</p>
            <p className="text-3xl font-mono font-black text-blue-600">{id}</p>
          </div>

          <p className="text-gray-600 text-sm mb-8">
            Esta página foi gerada dinamicamente usando o parâmetro da URL.
          </p>

          <button
            onClick={() => router.back()}
            className="w-full bg-gray-900 text-white font-bold py-3 rounded-lg hover:bg-gray-800 transition-all"
          >
            ← Voltar
          </button>
        </div>
      </div>
    </main>
  );
}