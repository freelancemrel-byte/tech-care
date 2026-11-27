import { useEffect, useState } from 'react'
import fetchPatients from './network/coalition'
import type { Patient } from './models/model'
import Navbar from './views/components/navbar'
import PatientsList from './views/components/PartientsList'
import DiagnosisHistory from './views/components/DiagnosisHistory'
import DiagnosticList from './views/components/DiagnosticList'
import PatientProfile from './views/components/PatientProfile'
import LabResults from './views/components/LapResults'
import './styles/dashboard.css'

export default function App() {
  const [patients, setPatients] = useState<Patient[]>([])
  const [selected, setSelected] = useState<Patient | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchPatients()
      .then((data: Patient[]) => {
        setPatients(data)
        setSelected(data.find((p) => p.name === 'Jessica Taylor') ?? data[0] ?? null)
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <Navbar />
      {loading && <p className="page_message">Loading...</p>}
      {error && <p className="page_message">{error}</p>}
      {selected && (
        <main className="dashboard">
          <PatientsList
            patients={patients}
            selectedName={selected.name}
            onSelect={setSelected}
          />
          <section className="dashboard_middle">
            <DiagnosisHistory patient={selected} />
            <DiagnosticList items={selected.diagnostic_list} />
          </section>
          <aside className="dashboard_right">
            <PatientProfile patient={selected} />
            <LabResults results={selected.lab_results} />
          </aside>
        </main>
      )}
    </>
  )
}
