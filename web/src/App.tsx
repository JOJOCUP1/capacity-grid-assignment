import { CapacityGrid } from './CapacityGrid'

const FROM = '2025-12-29'
const TO = '2026-01-16'

export function App() {
  return (
    <main>
      <h1>Team capacity</h1>
      <p className="range">
        {FROM} to {TO}
      </p>
      <CapacityGrid from={FROM} to={TO} />
    </main>
  )
}
