import { useState } from 'react'
import { type Finding } from '../../server/types'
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
    <section className="code-section">
      <button onClick={() => setCode('')}>Clear</button>
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="Enter your code here..."

      />
      <button onClick={analyzeCodeHandler}>Analyze</button>
    </section>
    <section className="findings-section">
      {loading ? (
        <p>Loading...</p>
      ) : (
        findings.map((finding, index) => (
          <div key={index} className={`finding ${finding.severity}`}>
            <h3>{finding.name}</h3>
            <p>Category: {finding.owasp_category || 'N/A'}</p>
            <p>Severity: {finding.severity}</p>
            <p>Explanation: {finding.explanation}</p>
            <p>Fix: {finding.fix}</p>
          </div>
        ))
      )}
      {findings.length === 0 && !loading && <p>No findings yet. Enter code and click "Analyze".</p>}
    </section>
      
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
