'use client';

export default function TestPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Página de Prueba
        </h1>
        <p className="text-gray-600">
          Si puedes ver esta página, Next.js está funcionando correctamente.
        </p>
        <div className="mt-8 p-4 bg-green-100 rounded-lg">
          <p className="text-green-800 font-semibold">
            ✅ Sistema funcionando correctamente
          </p>
        </div>
      </div>
    </div>
  );
}