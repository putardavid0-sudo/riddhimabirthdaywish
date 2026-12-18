
import { useState } from 'react'
import './App.css'

const questions = [
  {
    tag: 'LEVEL 01 · CALENDAR MASTER',
    question: 'Which number represents December?',
    hint: 'Hint: The last month of the year 🎄',
    options: [10, 11, 12, 13],
    answer: 12,
    success: 'Correct! December queen detected. 👑',
  },
  {
    tag: 'LEVEL 02 · MATH GENIUS',
    question: 'What is 10 + 10?',
    hint: 'Hint: Use those two brain cells. 😂',
    options: [15, 18, 20, 22],
    answer: 20,
    success: 'YAY! You actually have brain cells. 🧠',
  },
]

function App() {
  const [questionIndex, setQuestionIndex] = useState(0)
  const [puzzleSolved, setPuzzleSolved] = useState(false)
  const [wrongAnswer, setWrongAnswer] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)
  const [unlocked, setUnlocked] = useState(false)

  const handleAnswer = (answer: number) => {
    if (answer !== questions[questionIndex].answer) {
      setWrongAnswer(true)
      setSuccessMessage('')
      return
    }

    setWrongAnswer(false)
    setSuccessMessage(questions[questionIndex].success)

    if (questionIndex === questions.length - 1) {
      setPuzzleSolved(true)
    } else {
      window.setTimeout(() => {
        setQuestionIndex(1)
        setSuccessMessage('')
      }, 1000)
    }
  }

  const unlockSurprise = () => {
    if (password.trim() === '20-12') {
      setUnlocked(true)
      setError(false)
    } else {
      setError(true)
    }
  }

  if (unlocked) {
    return (
      <iframe
        className="birthday-frame"
        src="/aqsa/index.html"
        title="Happy Birthday Riddhima"
      />
    )
  }

  return (
    <main className="arcade-page">
      <div className="arcade-grid" />

      <div className="arcade-decoration decor-one">✦</div>
      <div className="arcade-decoration decor-two">♡</div>
      <div className="arcade-decoration decor-three">✧</div>
      <div className="arcade-decoration decor-four">🎀</div>
      <div className="arcade-decoration decor-five">⭐</div>

      <section className="arcade-container">
        <header className="arcade-header">
          <div className="arcade-logo">
            <span>🎮</span>
            <span>RIDDHIMA ARCADE</span>
          </div>

          <div className="level-indicator">
            <span className="live-dot" />
            PLAYER 01 · ONLINE
          </div>
        </header>

        <div className="arcade-content">
          <div className="arcade-hero">
            <div className="hero-sticker sticker-star">⭐</div>
            <div className="hero-sticker sticker-cake">🎂</div>

            <div className="quest-label">
              ✨ A SPECIAL MISSION FOR YOU ✨
            </div>

            <h1>
              OYE, <span>BANDARIYA!</span>
            </h1>

            <p className="hero-description">
              So you thought you could just walk into your birthday
              surprise? NAH. First, complete your birthday mission. 😂
            </p>

            <div className="game-stats">
              <div className="stat-chip">💛 1 PLAYER</div>
              <div className="stat-chip">🎯 2 LEVELS</div>
              <div className="stat-chip">🏆 1 BIG SURPRISE</div>
            </div>
          </div>

          {!puzzleSolved ? (
            <section className="game-card">
              <div className="game-card-top">
                <span className="game-mode">BIRTHDAY QUEST</span>
                <span className="level-number">
                  {questionIndex + 1} / 2
                </span>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{ width: questionIndex === 0 ? '50%' : '100%' }}
                />
              </div>

              <div className="puzzle-icon">
                {questionIndex === 0 ? '🗓️' : '🧠'}
              </div>

              <p className="question-tag">
                {questions[questionIndex].tag}
              </p>

              <h2>{questions[questionIndex].question}</h2>
              <p className="question-hint">
                {questions[questionIndex].hint}
              </p>

              <div className="answer-grid">
                {questions[questionIndex].options.map((option) => (
                  <button
                    className="answer-button"
                    key={option}
                    onClick={() => handleAnswer(option)}
                  >
                    {option}
                  </button>
                ))}
              </div>

              {wrongAnswer && (
                <div className="game-feedback wrong">
                  ❌ Wrong answer! Try again, genius. 😂
                </div>
              )}

              {successMessage && (
                <div className="game-feedback correct">
                  {successMessage}
                </div>
              )}

              <p className="game-footer">
                NO GOOGLE. WE TRUST YOUR TWO BRAIN CELLS. 🤨
              </p>
            </section>
          ) : (
            <section className="game-card code-card">
              <div className="victory-icon">🏆</div>

              <div className="quest-label">MISSION COMPLETED!</div>

              <h2>Look who's a genius! 🎉</h2>

              <p className="question-hint">
                You've unlocked the secret birthday code.
              </p>

              <div className="secret-code">
                <span>20</span>
                <span className="code-dash">-</span>
                <span>12</span>
              </div>

              <p className="code-caption">
                YOUR SECRET PASSWORD IS REVEALED 💌
              </p>

              <label className="password-label" htmlFor="birthday-password">
                ENTER YOUR SECRET CODE
              </label>

              <input
                id="birthday-password"
                className="arcade-input"
                type="password"
                placeholder="Enter 20-12"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  setError(false)
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') unlockSurprise()
                }}
              />

              {error && (
                <div className="game-feedback wrong">
                  Nice try! Wrong code, Bandariya. 😂
                </div>
              )}

              <button
                className="unlock-button"
                onClick={unlockSurprise}
              >
                UNLOCK THE SURPRISE <span>💖</span>
              </button>

              <p className="game-footer">
                WARNING: EXTREME CUTENESS AHEAD. 🎀
              </p>
            </section>
          )}
        </div>

        <footer className="arcade-footer">
          <span>MADE WITH 💗 AND QUESTIONABLE FRIENDSHIP DECISIONS</span>
          <span>© PROJECT RIDDHIMA · 2026</span>
        </footer>
      </section>
    </main>
  )
}

export default App
