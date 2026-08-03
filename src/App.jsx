import { useEffect, useState } from 'react'
import './App.css'

const WORD = 'Hello World'

function useTypingEffect(text, speed = 120) {
  const [index, setIndex] = useState(0)
  const [showCursor, setShowCursor] = useState(true)

  useEffect(() => {
    if (index < text.length) {
      const timer = setTimeout(() => setIndex((i) => i + 1), speed)
      return () => clearTimeout(timer)
    }
  }, [index, text, speed])

  useEffect(() => {
    const cursor = setInterval(() => setShowCursor((c) => !c), 500)
    return () => clearInterval(cursor)
  }, [])

  return { typed: text.slice(0, index), done: index === text.length, showCursor }
}

function App() {
  const { typed, done, showCursor } = useTypingEffect(WORD)
  const [showSubtitle, setShowSubtitle] = useState(false)

  useEffect(() => {
    if (done) {
      const t = setTimeout(() => setShowSubtitle(true), 600)
      return () => clearTimeout(t)
    }
  }, [done])

  return (
    <div className="container">
      <h1 className="title">
        <span className="typed">{typed}</span>
        {!done && <span className={`cursor ${showCursor ? 'visible' : ''}`}>|</span>}
      </h1>
      {showSubtitle && (
        <>
          <p className="subtitle">Animasi ketikan dengan React</p>
          <div className="info">
            <p>Selamat datang di website ini!</p>
            <p>Website ini dibuat menggunakan React dan Vite.</p>
            <p>
              Teknologi yang digunakan:{' '}
              <span className="badge">React</span> <span className="badge">Vite</span>{' '}
              <span className="badge">CSS Animations</span>
            </p>
          </div>
        </>
      )}
    </div>
  )
}

export default App
