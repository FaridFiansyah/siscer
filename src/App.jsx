import { useMemo, useRef, useState } from 'react'
import { extendedQuestions } from './extendedQuestions'
import { jarkomdatPracticeQuestions } from './jarkomdatPracticeQuestions'
import './App.css'

const questions = extendedQuestions

function shuffleWithSeed(items, seedText) {
  let seed = 2166136261
  for (const character of seedText) seed = Math.imul(seed ^ character.charCodeAt(0), 16777619)
  const random = () => {
    seed += 0x6D2B79F5
    let value = seed
    value = Math.imul(value ^ (value >>> 15), value | 1)
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61)
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296
  }
  const shuffled = [...items]
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(random() * (index + 1))
    ;[shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]]
  }
  return shuffled
}

const jarkomdatChapters = Object.values(jarkomdatPracticeQuestions.reduce((chapters, question) => {
  chapters[question.category] ??= { category: question.category, questions: [] }
  chapters[question.category].questions.push(question)
  return chapters
}, {})).map((chapter) => ({
  ...chapter,
  questions: shuffleWithSeed(chapter.questions, `jarkomdat-${chapter.category}`),
}))
const jarkomdatBank = shuffleWithSeed(jarkomdatPracticeQuestions, 'jarkomdat-full-bank-v1')
const chapterTitles = {
  'IP ADDRESS': 'IP Address',
  'OSPF ROUTING': 'OSPF Routing',
  'IPv6 ADDRESSING': 'IPv6 Addressing',
  ACL: 'ACL',
  AAA: 'AAA',
  'NETWORK SERVICES': 'Network Services',
  NAT: 'NAT',
  'WLAN BASICS': 'WLAN Basics',
  'WLAN NETWORK ARCHITECTURE': 'WLAN Network Architecture',
}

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
  const shuffled = [...items]
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))
    ;[shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]]
  }
  return shuffled
}

function App() {
  const [screen, setScreen] = useState('home')
  const [mode, setMode] = useState('quiz')
  const [session, setSession] = useState([])
  const [questionBank, setQuestionBank] = useState('previous')
  const [index, setIndex] = useState(0)
  const [learnIndex, setLearnIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [answers, setAnswers] = useState([])
  const [flashAnswer, setFlashAnswer] = useState(false)
  const [flashSelected, setFlashSelected] = useState(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [stopReason, setStopReason] = useState('')
  const audioContext = useRef(null)

  const current = session[index]

  const startSession = (nextMode, bank = 'previous') => {
    const chapter = bank.startsWith('chapter:')
      ? jarkomdatChapters.find((item) => item.category === bank.slice('chapter:'.length))
      : null
    const bankQuestions = chapter ? chapter.questions : bank === 'jarkomdat' ? jarkomdatBank : questions
    setQuestionBank(bank)
    if (nextMode === 'learn') {
      setSession(bank === 'previous' ? shuffle(bankQuestions) : bankQuestions)
      setMode('learn')
      setIndex(learnIndex)
      setScreen('learn')
      return
    }
    const pool = bank === 'previous' ? shuffle(bankQuestions) : bankQuestions
    setSession(pool)
    setMode(nextMode)
    setIndex(0)
    setSelected(null)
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
  }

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
          <button className={screen === 'quiz' ? 'active' : ''} onClick={() => startSession('quiz')}><Icon name="clock" />Mode Quiz</button>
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
              <article><div className="stat-icon violet"><Icon name="cards" /></div><div><span>Quiz sebelumnya</span><strong>{questions.length} soal</strong></div></article>
              <article><div className="stat-icon coral"><Icon name="clock" /></div><div><span>Batas waktu</span><strong>Tanpa batas</strong></div></article>
              <article><div className="stat-icon green"><Icon name="chart" /></div><div><span>Quiz Jarkomdat</span><strong>{jarkomdatBank.length} soal</strong></div></article>
            </section>

            <section className="mode-section">
              <div className="section-heading"><div><p className="eyebrow">Pilih cara belajar</p><h2>Mulai aktivitasmu</h2></div></div>
              <div className="mode-grid">
                <article className="mode-card exam-card">
                  <div className="mode-card-top"><div className="mode-icon"><Icon name="flag" size={24}/></div><span className="mode-label">Belajar mandiri</span></div>
                  <h3>Quiz Sebelumnya</h3>
                  <p>Jawab soal dengan santai tanpa batas waktu. Lihat kunci dan penjelasan setiap kali memeriksa jawaban.</p>
                  <button className="primary-button" onClick={() => startSession('quiz')}>Mulai Quiz <Icon name="arrow" /></button>
                </article>

                <article className="mode-card jarkomdat-card">
                  <div className="mode-card-top"><div className="mode-icon"><Icon name="chart" size={24}/></div><span className="mode-label">Jaringan data</span></div>
                  <h3>Quiz Jarkomdat</h3>
                  <p>Latihan Jaringan Komunikasi Data dari semua bab dalam satu urutan tetap, dengan pembahasan setiap soal.</p>
                  <div className="learn-preview"><span>Termasuk</span><strong>{jarkomdatBank.length} soal dari 9 bab</strong></div>
                  <button className="primary-button" onClick={() => startSession('quiz', 'jarkomdat')}>Mulai Quiz Jarkomdat <Icon name="arrow" /></button>
                </article>

                <article className="mode-card learn-card">
                  <div className="mode-card-top"><div className="mode-icon"><Icon name="grid" size={24}/></div><span className="mode-label">Pilih materi</span></div>
                  <h3>Quiz Per Bab</h3>
                  <p>Pilih satu dari sembilan bab Jarkomdat untuk berlatih khusus pada materi tersebut.</p>
                  <div className="learn-preview"><span>Urutan soal</span><strong>Tetap untuk semua orang</strong></div>
                  <button className="secondary-button" onClick={() => setScreen('chapters')}>Pilih Bab <Icon name="arrow" /></button>
                </article>

                <article className="mode-card learn-card">
                  <div className="mode-card-top"><div className="mode-icon"><Icon name="cards" size={24}/></div><span className="mode-label">Belajar santai</span></div>
                  <h3>Mode Flashcard</h3>
                  <p>Pelajari satu soal sekaligus, lihat jawaban benar, lalu pahami penjelasannya.</p>
                  <div className="learn-preview"><span>Termasuk</span><strong>Jawaban & penjelasan</strong></div>
                  <button className="secondary-button" onClick={() => startSession('learn', 'previous')}>Mulai Belajar <Icon name="arrow" /></button>
                </article>
              </div>
            </section>
          </>
        )}

        {screen === 'chapters' && (
          <section className="mode-section chapter-selection">
            <header className="chapter-selection-header">
              <button className="back-button" onClick={goHome}><Icon name="left" /> Kembali</button>
              <div><p className="eyebrow">Quiz Jarkomdat</p><h2>Pilih bab</h2></div>
            </header>
            <div className="mode-grid chapter-grid">
              {jarkomdatChapters.map((chapter) => (
                <article className="mode-card learn-card chapter-mode-card" key={chapter.category}>
                  <div className="mode-card-top"><div className="mode-icon"><Icon name="cards" size={24}/></div><span className="mode-label">{chapter.questions.length} soal</span></div>
                  <h3>{chapterTitles[chapter.category] ?? chapter.category}</h3>
                  <p>Kerjakan soal bab ini dengan urutan tetap dan lihat pembahasan sebelum lanjut.</p>
                  <button className="secondary-button" onClick={() => startSession('quiz', `chapter:${chapter.category}`)}>Mulai Quiz <Icon name="arrow" /></button>
                </article>
              ))}
            </div>
          </section>
        )}

        {screen === 'quiz' && current && (
          <section className="quiz-view" onCopy={(event) => event.preventDefault()} onContextMenu={(event) => event.preventDefault()}>
            <header className="quiz-header">
              <button className="back-button" onClick={goHome}><Icon name="left" /> Keluar</button>
              <div className="quiz-progress-copy"><span>Soal {index + 1} dari {session.length}</span><strong>{current.category}</strong></div>
              <span className="category-pill">Tanpa batas waktu</span>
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
                <button className="save-button" disabled={selected === null} onClick={showFeedback ? nextQuestion : submitAnswer}>{showFeedback ? (index + 1 === session.length ? 'Lihat hasil' : 'Soal berikutnya') : 'Periksa jawaban'} <Icon name="arrow" /></button>
                <p className="no-back"><Icon name="bolt" size={15}/>{showFeedback ? 'Penjelasan jawaban sudah ditampilkan' : 'Periksa jawaban untuk melihat pembahasan sebelum lanjut'}</p>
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
              <p className="eyebrow">Hasil quiz</p>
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
              <div className="result-actions"><button className="secondary-button" onClick={goHome}>Kembali ke Beranda</button><button className="primary-button" onClick={() => startSession('quiz', questionBank)}>Ulangi Quiz <Icon name="arrow" /></button></div>
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

export default App
