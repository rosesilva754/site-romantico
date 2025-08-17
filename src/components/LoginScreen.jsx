import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const LoginScreen = ({ onLogin }) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (username === 'Rose&Jeff' && password === '18082023') {
      setError('')
      onLogin(true)
    } else {
      setError('Usuário ou senha incorretos. Tente novamente!')
      setUsername('')
      setPassword('')
    }
  }

  // Gerar estrelas aleatórias
  const generateStars = () => {
    const stars = []
    for (let i = 0; i < 100; i++) {
      const size = Math.random() * 3 + 1
      const left = Math.random() * 100
      const top = Math.random() * 100
      const delay = Math.random() * 3
      const duration = Math.random() * 2 + 2
      
      stars.push(
        <div
          key={i}
          className="absolute rounded-full animate-pulse"
          style={{
            width: `${size}px`,
            height: `${size}px`,
            left: `${left}%`,
            top: `${top}%`,
            backgroundColor: Math.random() > 0.5 ? '#ffffff' : '#fbbf24',
            animationDelay: `${delay}s`,
            animationDuration: `${duration}s`,
          }}
        />
      )
    }
    return stars
  }

  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-gradient-to-br from-sky-300 via-blue-500 to-blue-900">
      {/* Estrelas de fundo */}
      <div className="absolute inset-0">
        {generateStars()}
      </div>
      
      {/* Conteúdo principal */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-md bg-white/90 backdrop-blur-sm shadow-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-blue-900 mb-2">
              💙 Bem-vindos 💙
            </CardTitle>
            <p className="text-blue-700">Entre para ver nossa história de amor</p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-blue-900 font-medium">
                  Usuário
                </Label>
                <Input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Digite o usuário"
                  className="border-blue-300 focus:border-blue-500"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password" className="text-blue-900 font-medium">
                  Senha
                </Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Digite a senha"
                  className="border-blue-300 focus:border-blue-500"
                  required
                />
              </div>
              
              {error && (
                <div className="text-red-600 text-sm text-center bg-red-50 p-2 rounded">
                  {error}
                </div>
              )}
              
              <Button 
                type="submit" 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2"
              >
                Entrar 💕
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default LoginScreen

