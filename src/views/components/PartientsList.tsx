import { useState } from 'react'
import type { Patient } from '../../models/model'

interface Props {
    patients: Patient[]
    selectedName: string
    onSelect: (p: Patient) => void
}

export default function PatientsList({ patients, selectedName, onSelect }: Props) {
    const [searchOpen, setSearchOpen] = useState(false)
    const [query, setQuery] = useState('')

    const filtered = patients.filter((p) =>
        p.name.toLowerCase().includes(query.trim().toLowerCase())
    )

    return (
        <section className="card patients">
            <div className="card_header">
                <h2 className="card-title-24pt">Patients</h2>
                <button
                    type="button"
                    className="icon_btn"
                    aria-label="Search patients"
                    onClick={() => setSearchOpen((o) => !o)}
                >
                    <img src="icons/search_FILL0_wght300_GRAD0_opsz24 (1).svg" alt="" className="icon_sm" />
                </button>
            </div>

            {searchOpen && (
                <input
                    className="search_input"
                    placeholder="Search patient"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    autoFocus
                />
            )}

            <ul className="patients_list custom_scroll">
                {filtered.map((p) => (
                    <li
                        key={p.name}
                        className={`patient_item ${p.name === selectedName ? 'active' : ''}`}
                        onClick={() => onSelect(p)}
                    >
                        <img src={p.profile_picture} alt={p.name} className="patient_avatar" />
                        <div className="patient_info">
                            <span className="body-emphasized-14pt">{p.name}</span>
                            <span className="body-secondary-info-14pt">
                                {p.gender}, {p.age}
                            </span>
                        </div>
                        <img src="icons/more_horiz_FILL0_wght300_GRAD0_opsz24 (2).svg" alt="More" className="icon_sm" />
                    </li>
                ))}
                {filtered.length === 0 && (
                    <li className="body-secondary-info-14pt empty_text">No patients found</li>
                )}
            </ul>
        </section>
    )
}