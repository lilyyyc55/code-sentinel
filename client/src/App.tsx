import { useState } from 'react'
import { type Finding } from '../../server/types'
import FindingCard from './components/FindingCard'
import './App.css'

function App() {
  const [code, setCode] = useState<string>('')
  const [findings, setFindings] = useState<Finding[]>([])
  const [loading, setLoading] = useState<boolean>(false)

  function analyzeCodeHandler() {
    setLoading(true)
    analyzeCode(code)
      .then((findings) => {
        setFindings(findings)
        setLoading(false)
      })
      .catch((error) => {
        console.error('Error analyzing code:', error)
        setLoading(false)
      })
  } 

  return (
    <>
    <div className="container">
    <section className="code-section">
      <h2>Code Sentinel</h2>
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="Enter your code here..."

      />
      <div className="button-section">
        <button className="btn-clear" onClick={() => setCode('')}>Clear</button>
        <button className="btn-analyze" onClick={analyzeCodeHandler}>Analyze</button>
      </div>
    </section>
    <section className="findings-section">
      <h2>Findings</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        findings.map((finding, index) => (
          <FindingCard key={index} finding={finding} />
        ))
      )}
      {findings.length === 0 && !loading && <p>No findings yet. Enter code and click "Analyze".</p>}
    </section>
      </div>
    </>
  )
}


function analyzeCode(code: string): Promise<Finding[]> {
  return fetch('http://localhost:3000/analyze', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ code }),
  })
    .then((response) => response.json())
    .then((data) => data.findings as Finding[])
    .catch((error) => {
      console.error('Error analyzing code:', error)
      return []
    })
}

export default App
