import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'

// Importar todas as fotos
import img1 from '../assets/IMG-20250813-WA0002.jpg'
import img2 from '../assets/IMG-20250813-WA0007.jpg'
import img3 from '../assets/IMG-20250813-WA0008.jpg'
import img4 from '../assets/IMG-20250813-WA0009.jpg'
import img5 from '../assets/IMG-20250813-WA0011.jpg'
import img6 from '../assets/IMG-20250813-WA0014.jpg'
import img7 from '../assets/IMG-20250813-WA0015.jpg'
import img8 from '../assets/IMG-20250813-WA0018.jpg'
import img9 from '../assets/IMG-20250813-WA0019.jpg'
import img10 from '../assets/IMG-20250813-WA0022.jpg'
import img11 from '../assets/IMG-20250813-WA0024.jpg'
import img12 from '../assets/IMG-20250813-WA0025.jpg'
import img13 from '../assets/IMG-20250813-WA0026.jpg'
import img14 from '../assets/IMG-20250813-WA0028.jpg'
import img15 from '../assets/IMG-20250813-WA0029.jpg'
import img16 from '../assets/IMG-20250813-WA0031.jpg'
import img17 from '../assets/IMG-20250813-WA0034.jpg'
import img18 from '../assets/IMG-20250813-WA0035.jpg'
import img19 from '../assets/IMG-20250813-WA0038.jpg'
import img20 from '../assets/IMG-20250813-WA0042.jpg'

const SlideshowScreen = ({ onComplete }) => {
  const photos = [
    img1, img2, img3, img4, img5, img6, img7, img8, img9, img10,
    img11, img12, img13, img14, img15, img16, img17, img18, img19, img20
  ]

  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  useEffect(() => {
    if (!isPlaying) return

    const timer = setInterval(() => {
      setCurrentPhotoIndex((prevIndex) => {
        const nextIndex = prevIndex + 1
        if (nextIndex >= photos.length) {
          // Slideshow terminou
          setTimeout(() => onComplete(), 500)
          return prevIndex
        }
        return nextIndex
      })
    }, 4000) // 4 segundos por foto

    return () => clearInterval(timer)
  }, [isPlaying, photos.length, onComplete])

  const handleSkip = () => {
    setIsPlaying(false)
    onComplete()
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-pink-100 via-purple-50 to-blue-100 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Fundo com corações flutuantes */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute text-pink-300 animate-bounce opacity-30"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
              fontSize: `${1 + Math.random() * 2}rem`,
            }}
          >
            💕
          </div>
        ))}
      </div>

      {/* Conteúdo principal */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-4">
        {/* Título */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-pink-600 mb-2">
            Nossa História de Amor 💕
          </h1>
          <p className="text-lg text-purple-600">
            Foto {currentPhotoIndex + 1} de {photos.length}
          </p>
        </div>

        {/* Container da foto */}
        <div className="relative w-full h-96 md:h-[500px] mb-8 rounded-2xl overflow-hidden shadow-2xl bg-white">
          <img
            src={photos[currentPhotoIndex]}
            alt={`Momento especial ${currentPhotoIndex + 1}`}
            className="w-full h-full object-cover transition-all duration-1000 ease-in-out"
          />
          
          {/* Overlay com gradiente */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
          
          {/* Indicador de progresso */}
          <div className="absolute bottom-4 left-4 right-4">
            <div className="w-full bg-white/30 rounded-full h-2">
              <div 
                className="bg-pink-500 h-2 rounded-full transition-all duration-1000 ease-linear"
                style={{ width: `${((currentPhotoIndex + 1) / photos.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Botão Pular */}
        <div className="text-center">
          <Button 
            onClick={handleSkip}
            className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 text-lg font-medium rounded-full shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            Pular ⏭️
          </Button>
        </div>

        {/* Pontos indicadores */}
        <div className="flex justify-center mt-6 space-x-2">
          {photos.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentPhotoIndex 
                  ? 'bg-pink-500 scale-125' 
                  : index < currentPhotoIndex 
                    ? 'bg-pink-300' 
                    : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default SlideshowScreen

