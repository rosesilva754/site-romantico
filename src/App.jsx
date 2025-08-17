import { useState } from 'react'
import './App.css'
import LoginScreen from './components/LoginScreen'
import SlideshowScreen from './components/SlideshowScreen'
import FinalScreen from './components/FinalScreen'

function App() {
  const [currentScreen, setCurrentScreen] = useState('login') // 'login', 'slideshow', 'final'

  const handleLogin = (success) => {
    if (success) {
      setCurrentScreen('slideshow')
    }
  }

  const handleSlideshowComplete = () => {
    setCurrentScreen('final')
  }

  return (
    <div className="min-h-screen w-full overflow-hidden">
      {currentScreen === 'login' && (
        <LoginScreen onLogin={handleLogin} />
      )}
      {currentScreen === 'slideshow' && (
        <SlideshowScreen onComplete={handleSlideshowComplete} />
      )}
      {currentScreen === 'final' && (
        <FinalScreen />
      )}
    </div>
  )
}

export default App

