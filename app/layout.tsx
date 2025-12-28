import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { AuthProvider } from '@/contexts/AuthContext'

export const metadata: Metadata = {
  title: 'StarRank Nicaragua - Los Mejores Restaurantes y Bares',
  description: 'Encuentra los mejores bares y restaurantes de Nicaragua según la opinión de la gente. Califica, comenta y descubre nuevos lugares.',
  keywords: 'restaurantes, bares, Nicaragua, comida, calificaciones, reseñas, León, Managua, Granada',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>
        <AuthProvider>
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  )
}
