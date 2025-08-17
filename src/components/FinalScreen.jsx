import { useState, useEffect } from 'react'
import videoFile from '../assets/VID-20250718-WA0149.mp4'

const FinalScreen = () => {
  const [timeElapsed, setTimeElapsed] = useState({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  const [hearts, setHearts] = useState([])

  // Data de início do namoro: 18/08/2023 às 19:00:00
  const startDate = new Date('2023-08-18T19:00:00')

  // Função para calcular o tempo decorrido
  const calculateTimeElapsed = () => {
    const now = new Date()
    const diff = now - startDate

    const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365))
    const months = Math.floor((diff % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24 * 30))
    const days = Math.floor((diff % (1000 * 60 * 60 * 24 * 30)) / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    const seconds = Math.floor((diff % (1000 * 60)) / 1000)

    setTimeElapsed({ years, months, days, hours, minutes, seconds })
  }

  // Função para criar corações explodindo
  const createExplodingHearts = () => {
    const newHearts = []
    for (let i = 0; i < 50; i++) {
      newHearts.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2 + 1,
        color: ['🩵', '💙', '❤️', '💕'][Math.floor(Math.random() * 4)],
        animationDelay: Math.random() * 2,
        animationDuration: Math.random() * 3 + 2
      })
    }
    setHearts(newHearts)
  }

  useEffect(() => {
    // Inicializar contador
    calculateTimeElapsed()
    
    // Atualizar contador a cada segundo
    const timer = setInterval(calculateTimeElapsed, 1000)

    // Criar animação de corações explodindo
    createExplodingHearts()

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 relative overflow-hidden">
      {/* Animação de corações explodindo */}
      <div className="absolute inset-0 pointer-events-none">
        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="absolute animate-bounce opacity-80"
            style={{
              left: `${heart.x}%`,
              top: `${heart.y}%`,
              fontSize: `${heart.size}rem`,
              animationDelay: `${heart.animationDelay}s`,
              animationDuration: `${heart.animationDuration}s`,
              animation: `heartExplode ${heart.animationDuration}s ease-out ${heart.animationDelay}s infinite`
            }}
          >
            {heart.color}
          </div>
        ))}
      </div>

      {/* Faixa em U na parte superior */}
      <div className="absolute top-0 left-0 right-0 z-10">
        <div className="relative w-full h-32">
          <svg
            viewBox="0 0 1200 200"
            className="w-full h-full"
            preserveAspectRatio="none"
          >
            <path
              d="M0,0 Q600,150 1200,0 L1200,80 Q600,200 0,80 Z"
              fill="url(#gradient)"
              className="drop-shadow-lg"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ec4899" />
                <stop offset="50%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
            </defs>
          </svg>
          
          {/* Texto da faixa */}
          <div className="absolute inset-0 flex items-center justify-center">
            <h1 className="text-white text-2xl md:text-4xl font-bold text-center px-4 drop-shadow-lg"
                style={{ fontFamily: 'Georgia, serif' }}>
              Feliz 2 anos de namoro
            </h1>
          </div>
        </div>
      </div>

      {/* Conteúdo principal */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 pt-32 pb-24">
        {/* Vídeo no centro */}
        <div className="w-full max-w-2xl mb-8">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white p-2">
            <video
              src={videoFile}
              controls
              autoPlay
              muted
              loop
              className="w-full h-auto rounded-xl"
              style={{ maxHeight: '400px' }}
            >
              Seu navegador não suporta vídeos HTML5.
            </video>
          </div>
        </div>

        {/* Mensagem romântica */}
        <div className="text-center mb-8">
          <p className="text-lg md:text-xl text-purple-800 font-medium max-w-2xl mx-auto leading-relaxed">
            Cada momento ao seu lado é um presente. Obrigado por tornar minha vida mais colorida e cheia de amor! 💕
          </p>
        </div>
      </div>

      {/* Contador na parte inferior */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <div className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white py-6">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-center text-xl md:text-2xl font-bold mb-4">
              Tempo juntos ⏰
            </h2>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-4 text-center">
              <div className="bg-white/20 rounded-lg p-3 backdrop-blur-sm">
                <div className="text-2xl md:text-3xl font-bold">{timeElapsed.years}</div>
                <div className="text-sm md:text-base">Anos</div>
              </div>
              <div className="bg-white/20 rounded-lg p-3 backdrop-blur-sm">
                <div className="text-2xl md:text-3xl font-bold">{timeElapsed.months}</div>
                <div className="text-sm md:text-base">Meses</div>
              </div>
              <div className="bg-white/20 rounded-lg p-3 backdrop-blur-sm">
                <div className="text-2xl md:text-3xl font-bold">{timeElapsed.days}</div>
                <div className="text-sm md:text-base">Dias</div>
              </div>
              <div className="bg-white/20 rounded-lg p-3 backdrop-blur-sm">
                <div className="text-2xl md:text-3xl font-bold">{timeElapsed.hours}</div>
                <div className="text-sm md:text-base">Horas</div>
              </div>
              <div className="bg-white/20 rounded-lg p-3 backdrop-blur-sm">
                <div className="text-2xl md:text-3xl font-bold">{timeElapsed.minutes}</div>
                <div className="text-sm md:text-base">Minutos</div>
              </div>
              <div className="bg-white/20 rounded-lg p-3 backdrop-blur-sm">
                <div className="text-2xl md:text-3xl font-bold">{timeElapsed.seconds}</div>
                <div className="text-sm md:text-base">Segundos</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CSS personalizado para animação de corações */}
      <style jsx>{`
        @keyframes heartExplode {
          0% {
            transform: scale(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            transform: scale(1.2) rotate(180deg);
            opacity: 1;
          }
          50% {
            transform: scale(1) rotate(360deg);
            opacity: 0.8;
          }
          100% {
            transform: scale(0.8) rotate(720deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  )
}

export default FinalScreen

