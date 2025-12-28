import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-wrap justify-center items-center space-x-8 text-sm">
          <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
            Nosotros
          </Link>
          <Link href="/contact" className="text-gray-300 hover:text-white transition-colors">
            Contacto
          </Link>
          <Link href="/terms" className="text-gray-300 hover:text-white transition-colors">
            Términos de Servicio
          </Link>
        </div>
        <div className="text-center mt-6 text-gray-400 text-sm">
          <p>&copy; {new Date().getFullYear()} StarRank Nicaragua. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
