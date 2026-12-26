
import { useState } from 'react'
import { Camera, Flag, ChartNoAxesCombined, CirclePlay } from 'lucide-react'

export default function App() {
  const [tab, setTab] = useState('Practice')
  const [club, setClub] = useState('Driver')

  return (
    <main className="app">
      <header>
        <div className="logo">⛳ MY GOLF SIM</div>
        <span className="status">● PRIVATE GOLF LAB</span>
      </header>

      <section className="hero">
        <p>PRACTICE • ANALYZE • IMPROVE</p>
        <h1>Your personal<br/><em>golf simulator.</em></h1>
        <span>Build your own golf simulator.</span>
      </section>

      <nav>
        <button onClick={() => setTab('Practice')}> <Camera/> Practice </button>
        <button onClick={() => setTab('Course')}> <Flag/> Course </button>
        <button onClick={() => setTab('Stats')}> <ChartNoAxesCombined/> Stats </button>
      </nav>

      {tab === 'Practice' && (
        <section className="panel">
          <h2>Record a shot</h2>
          <div className="camera">
            <Camera size={42}/>
            <p>Camera preview</p>
            <small>Camera feature coming next</small>
          </div>
          <label>Select club</label>
          <select value={club} onChange={e => setClub(e.target.value)}>
            {['Driver','3 Wood','5 Wood','Hybrid','Iron 5','Iron 6','Iron 7','Iron 8','Iron 9','Pitching Wedge','Sand Wedge','Putter'].map(c => <option key={c}>{c}</option>)}
          </select>
          <button className="start" onClick={() => alert('Camera recording will be added next!')}>
            <CirclePlay/> Start practice
          </button>
        </section>
      )}

      {tab === 'Course' && (
        <section className="panel">
          <h2>Virtual golf</h2>
          <div className="course">🏌️‍♂️<br/>Your golf course is coming soon.</div>
        </section>
      )}

      {tab === 'Stats' && (
        <section className="panel">
          <h2>Your statistics</h2>
          <p>Shot tracking will be added in a future update.</p>
        </section>
      )}

      <footer>MY GOLF SIM · VERSION 0.1</footer>
    </main>
  )
}
