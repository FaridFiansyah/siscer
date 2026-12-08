import { useEffect, useMemo, useRef, useState } from 'react'
import { extendedQuestions } from './extendedQuestions'
import './App.css'

const questions = extendedQuestions
const categoryCount = new Set(questions.map((question) => question.category)).size

const Icon = ({ name, size = 20 }) => {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    cards: <><rect x="5" y="4" width="14" height="16" rx="3"/><path d="M9 8h6M9 12h6M9 16h4"/></>,
    chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></>,
    arrow: <><path d="M5 12h14M14 7l5 5-5 5"/></>,
    left: <><path d="M19 12H5M10 7l-5 5 5 5"/></>,
    check: <path d="M5 12l4 4L19 7"/>,
    bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7z"/>,
    flag: <><path d="M5 21V4"/><path d="M5 5h11l-2 4 2 4H5"/></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5)
}

function App() {
  const [screen, setScreen] = useState('home')
  const [mode, setMode] = useState('quiz')
  const [session, setSession] = useState([])
  const [learnSession] = useState(() => shuffle(questions))
  const [index, setIndex] = useState(0)
  const [learnIndex, setLearnIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [timeLeft, setTimeLeft] = useState(15)
  const [answers, setAnswers] = useState([])
  const [flashAnswer, setFlashAnswer] = useState(false)
  const [flashSelected, setFlashSelected] = useState(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [stopReason, setStopReason] = useState('')
  const audioContext = useRef(null)

  const current = session[index]

  const startSession = (nextMode) => {
    if (nextMode === 'learn') {
      setSession(learnSession)
      setMode('learn')
      setIndex(learnIndex)
      setScreen('learn')
      return
    }
    if (nextMode === 'quiz' && document.fullscreenEnabled) {
      document.documentElement.requestFullscreen().catch(() => {})
    }
    const pool = shuffle(questions)
    setSession(pool)
    setMode(nextMode)
    setIndex(0)
    setSelected(null)
    setTimeLeft(15)
    setAnswers([])
    setFlashAnswer(false)
    setShowFeedback(false)
    setStopReason('')
    setScreen(nextMode === 'quiz' ? 'quiz' : 'learn')
  }

  const playButtonSound = (event) => {
    const button = event.target.closest('button')
    if (!button || button.disabled) return
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (!AudioContextClass) return
    try {
      audioContext.current ??= new AudioContextClass()
      const context = audioContext.current
      if (context.state === 'suspended') context.resume()
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      oscillator.type = 'sine'
      oscillator.frequency.setValueAtTime(560, context.currentTime)
      oscillator.frequency.exponentialRampToValueAtTime(760, context.currentTime + 0.055)
      gain.gain.setValueAtTime(0.045, context.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.075)
      oscillator.connect(gain)
      gain.connect(context.destination)
      oscillator.start()
      oscillator.stop(context.currentTime + 0.08)
    } catch {
      // Keep the interaction available if browser audio is unavailable.
    }
  }

  const submitAnswer = () => {
    if (selected === null || showFeedback) return
    setAnswers((old) => [...old, selected])
    setShowFeedback(true)
  }

  const nextQuestion = () => {
    if (mode !== 'quiz') return
    if (index + 1 >= session.length) {
      setScreen('result')
      return
    }
    setIndex((old) => old + 1)
    setSelected(null)
    setShowFeedback(false)
    setTimeLeft(15)
  }

  useEffect(() => {
    if (screen !== 'quiz' || showFeedback) return undefined

    const advanceOnTimeout = () => {
      setAnswers((old) => [...old, null])
      if (index + 1 >= session.length) {
        setScreen('result')
        return
      }
      setIndex((oldIndex) => oldIndex + 1)
      setSelected(null)
      setShowFeedback(false)
      setTimeLeft(15)
    }

    if (timeLeft <= 1) {
      const timeout = window.setTimeout(advanceOnTimeout, 1000)
      return () => window.clearTimeout(timeout)
    }

    const timer = window.setTimeout(() => setTimeLeft((value) => value - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [screen, timeLeft, index, session.length, showFeedback])

  useEffect(() => {
    if (screen !== 'quiz') return undefined
    const stopQuiz = (reason) => {
      setStopReason(reason)
      setScreen('result')
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    }
    const handleVisibility = () => {
      if (document.hidden) stopQuiz('Kuis dihentikan karena tab atau jendela kuis ditinggalkan.')
    }
    const handleFullscreen = () => {
      if (!document.fullscreenElement && !document.hidden) {
        stopQuiz('Kuis dihentikan karena mode layar penuh ditutup.')
      }
    }
    document.addEventListener('visibilitychange', handleVisibility)
    document.addEventListener('fullscreenchange', handleFullscreen)
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility)
      document.removeEventListener('fullscreenchange', handleFullscreen)
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    }
  }, [screen])

  const score = useMemo(() => {
    if (!session.length) return 0
    return answers.reduce((total, answer, i) => total + (answer === session[i]?.answer ? 1 : 0), 0)
  }, [answers, session])

  const scorePercent = session.length ? Math.round((score / session.length) * 100) : 0

  const goHome = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    setScreen('home')
    setSession([])
    setIndex(0)
  }

  const nextFlashcard = () => {
    if (index + 1 < session.length) {
      setIndex(index + 1)
      setLearnIndex(index + 1)
      setFlashAnswer(false)
      setFlashSelected(null)
    }
  }

  const previousFlashcard = () => {
    if (index > 0) {
      setIndex(index - 1)
      setLearnIndex(index - 1)
      setFlashAnswer(false)
      setFlashSelected(null)
    }
  }

  return (
    <div className="app-shell" onClickCapture={playButtonSound}>
      <aside className="sidebar">
        <button className="brand" onClick={goHome} aria-label="Ke beranda Pandora">
          <span className="brand-mark">P</span>
          <span className="brand-name">Pandora</span>
        </button>
        <nav className="side-nav" aria-label="Navigasi utama">
          <button className={screen === 'home' ? 'active' : ''} onClick={goHome}><Icon name="grid" />Beranda</button>
          <button className={screen === 'quiz' ? 'active' : ''} onClick={() => startSession('quiz')}><Icon name="clock" />Mode Ujian</button>
          <button className={screen === 'learn' ? 'active' : ''} onClick={() => startSession('learn')}><Icon name="cards" />Belajar</button>
        </nav>
      </aside>

      <main className="main-content">
        {screen === 'home' && (
          <>
            <header className="topbar">
              <div>
                <p className="eyebrow">Pembelajaran harian</p>
                <h1>Siap menambah ilmu hari ini? <span>✨</span></h1>
              </div>
            </header>

            <section className="stats-grid" aria-label="Ringkasan belajar">
              <article><div className="stat-icon violet"><Icon name="cards" /></div><div><span>Bank soal</span><strong>{questions.length} soal</strong></div></article>
              <article><div className="stat-icon coral"><Icon name="clock" /></div><div><span>Waktu per soal</span><strong>15 detik</strong></div></article>
              <article><div className="stat-icon green"><Icon name="chart" /></div><div><span>Materi tersedia</span><strong>{categoryCount} kategori</strong></div></article>
            </section>

            <section className="mode-section">
              <div className="section-heading"><div><p className="eyebrow">Pilih cara belajar</p><h2>Mulai aktivitasmu</h2></div></div>
              <div className="mode-grid">
                <article className="mode-card exam-card">
                  <div className="mode-card-top"><div className="mode-icon"><Icon name="flag" size={24}/></div><span className="mode-label">Simulasi ujian</span></div>
                  <h3>Mode Quiz</h3>
                  <p>Uji kemampuanmu dengan timer dan hasil akhir. Jawaban tidak ditampilkan sebelum selesai.</p>
                  <button className="primary-button" onClick={() => startSession('quiz')}>Mulai Ujian <Icon name="arrow" /></button>
                </article>

                <article className="mode-card learn-card">
                  <div className="mode-card-top"><div className="mode-icon"><Icon name="cards" size={24}/></div><span className="mode-label">Belajar santai</span></div>
                  <h3>Mode Flashcard</h3>
                  <p>Pelajari satu soal sekaligus, lihat jawaban benar, lalu pahami penjelasannya.</p>
                  <div className="learn-preview"><span>Termasuk</span><strong>Jawaban & penjelasan</strong></div>
                  <button className="secondary-button" onClick={() => startSession('learn')}>Mulai Belajar <Icon name="arrow" /></button>
                </article>
              </div>
            </section>
          </>
        )}

        {screen === 'quiz' && current && (
          <section className="quiz-view" onCopy={(event) => event.preventDefault()} onContextMenu={(event) => event.preventDefault()}>
            <header className="quiz-header">
              <button className="back-button" onClick={goHome}><Icon name="left" /> Keluar</button>
              <div className="quiz-progress-copy"><span>Soal {index + 1} dari {session.length}</span><strong>{current.category}</strong></div>
              <div className={`timer ${timeLeft <= 10 ? 'urgent' : ''}`}>
                <svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19"/><circle className="timer-ring" cx="22" cy="22" r="19" style={{strokeDashoffset: 119.38 - (119.38 * timeLeft / 15)}}/></svg>
                <span>{timeLeft}</span>
              </div>
            </header>
            <div className="progress-track"><div style={{width: `${((index + 1) / session.length) * 100}%`}} /></div>

            <div className="question-layout">
              <div className="question-main">
                <p className="question-number">PERTANYAAN {String(index + 1).padStart(2, '0')}</p>
                <h2>{current.q}</h2>
                <div className="options-list no-copy">
                  {current.options.map((option, optionIndex) => (
                    <button key={option} disabled={showFeedback} className={`${selected === optionIndex ? 'selected' : ''} ${showFeedback && optionIndex === current.answer ? 'correct-answer-option' : ''} ${showFeedback && selected === optionIndex && selected !== current.answer ? 'wrong-answer-option' : ''}`} onClick={() => setSelected(optionIndex)}>
                      <span className="option-letter">{String.fromCharCode(65 + optionIndex)}</span>
                      <span>{option}</span>
                      <span className="option-check"><Icon name="check" size={16}/></span>
                    </button>
                  ))}
                </div>
                {showFeedback && (
                  <div className={`answer-feedback ${selected === current.answer ? 'is-correct' : 'is-wrong'}`} role="status" aria-live="polite">
                    <div className="feedback-heading"><span>{selected === current.answer ? '🎉 Jawaban kamu benar!' : '💡 Jawaban kamu belum tepat'}</span><strong>Jawaban benar: {current.options[current.answer]}</strong></div>
                    <p>{current.explanation}</p>
                  </div>
                )}
              </div>
              <aside className="quiz-side">
                <div className="time-card"><span>Sisa waktu</span><strong>{timeLeft} detik</strong><div className="time-bar"><i style={{width: `${(timeLeft / 15) * 100}%`}} /></div></div>
                <button className="save-button" disabled={selected === null} onClick={showFeedback ? nextQuestion : submitAnswer}>{showFeedback ? (index + 1 === session.length ? 'Lihat hasil' : 'Soal berikutnya') : 'Periksa jawaban'} <Icon name="arrow" /></button>
                <p className="no-back"><Icon name="bolt" size={15}/>{showFeedback ? 'Jawaban sudah dikunci' : 'Periksa jawaban untuk melihat pembahasan'}</p>
              </aside>
            </div>
          </section>
        )}

        {screen === 'learn' && current && (
          <section className="learn-view">
            <header className="learn-header">
              <button className="back-button" onClick={goHome}><Icon name="left" /> Kembali</button>
              <div className="learn-count"><strong>{index + 1}</strong><span>/ {session.length}</span></div>
              <span className="category-pill">{current.category}</span>
            </header>
            <div className="progress-track"><div style={{width: `${((index + 1) / session.length) * 100}%`}} /></div>

            <div className="flashcard-wrap">
              <button className="card-nav" onClick={previousFlashcard} disabled={index === 0} aria-label="Kartu sebelumnya"><Icon name="left" /></button>
              <article className={`flashcard ${flashAnswer ? 'revealed' : ''}`}>
                <div className="flashcard-top"><span>Pertanyaan {index + 1}</span><span>{current.category}</span></div>
                <h2>{current.q}</h2>
                <div className="options-list flash-options" role="group" aria-label="Pilihan jawaban flashcard">
                  {current.options.map((option, optionIndex) => (
                    <button
                      key={option}
                      disabled={flashAnswer}
                      className={`${flashSelected === optionIndex ? 'selected' : ''} ${flashAnswer && optionIndex === current.answer ? 'correct-answer-option' : ''} ${flashAnswer && flashSelected === optionIndex && flashSelected !== current.answer ? 'wrong-answer-option' : ''}`}
                      onClick={() => setFlashSelected(optionIndex)}
                    >
                      <span className="option-letter">{String.fromCharCode(65 + optionIndex)}</span>
                      <span>{option}</span>
                      <span className="option-check"><Icon name="check" size={16}/></span>
                    </button>
                  ))}
                </div>
                {flashAnswer ? (
                  <div className={`answer-feedback ${flashSelected === current.answer ? 'is-correct' : 'is-wrong'}`} role="status" aria-live="polite">
                    <div className="feedback-heading"><span>{flashSelected === current.answer ? '🎉 Jawaban kamu benar!' : '💡 Jawaban kamu belum tepat'}</span><strong>Jawaban benar: {current.options[current.answer]}</strong></div>
                    <p>{current.explanation}</p>
                  </div>
                ) : (
                  <button className="reveal-button" disabled={flashSelected === null} onClick={() => setFlashAnswer(true)}>Periksa jawaban <Icon name="check" /></button>
                )}
              </article>
              <button className="card-nav next" onClick={nextFlashcard} disabled={index === session.length - 1} aria-label="Kartu berikutnya"><Icon name="arrow" /></button>
            </div>
          </section>
        )}

        {screen === 'result' && (
          <section className="result-view">
            <div className="result-card">
              <div className="confetti c1"></div><div className="confetti c2"></div><div className="confetti c3"></div>
              <p className="eyebrow">Hasil simulasi</p>
              {stopReason ? <div className="quiz-warning" role="alert">⚠️ {stopReason}</div> : null}
              <h2>{stopReason ? 'Sesi kuis berakhir' : scorePercent >= 75 ? 'Luar biasa!' : scorePercent >= 50 ? 'Usaha yang bagus!' : 'Terus semangat!'}</h2>
              {stopReason ? <p className="stopped-summary">Kuis berhenti di soal {index + 1} dari {session.length}.</p> : (
                <>
                  <div className="score-ring" style={{'--score': `${scorePercent * 3.6}deg`}}><div><strong>{score}</strong><span>dari {session.length}</span></div></div>
                  <p className="score-percent">Nilai akhir <strong>{scorePercent}</strong></p>
                  <div className="result-stats">
                    <div><span>Benar</span><strong className="green-text">{score}</strong></div>
                    <div><span>Salah</span><strong className="red-text">{session.length - score}</strong></div>
                    <div><span>Akumulasi</span><strong>{session.length}</strong></div>
                  </div>
                </>
              )}
              <div className="result-actions"><button className="secondary-button" onClick={goHome}>Kembali ke Beranda</button><button className="primary-button" onClick={() => startSession('quiz')}>Ulangi Ujian <Icon name="arrow" /></button></div>
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

export default App
