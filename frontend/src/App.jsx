import { useEffect, useState } from 'react'

function App() {
  const [status, setStatus] = useState('CHECKING')

  useEffect(() => {
    fetch('/actuator/health')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Health check failed')
        }
        return response.json()
      })
      .then((data) => setStatus(data.status))
      .catch(() => setStatus('UNAVAILABLE'))
  }, [])

  return (
    <main>
      <h1>APIWatch</h1>
      <p>Automated API Monitoring & Performance Analytics Platform</p>

      <h2>System Status</h2>
      <p>Backend: {status}</p>
    </main>
  )
}

export default App