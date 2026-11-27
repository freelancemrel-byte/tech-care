import type { Patient } from '../../models/model'
import { formatDob } from '../../utils/format'

export default function PatientProfile({ patient }: { patient: Patient }) {
    const isFemale = patient.gender.toLowerCase() === 'female'

    const rows = [
        { icon: 'icons/BirthIcon (1).svg', label: 'Date Of Birth', value: formatDob(patient.date_of_birth) },
        {
            icon: isFemale ? 'icons/FemaleIcon.svg' : 'icons/MaleIcon.svg',
            label: 'Gender',
            value: patient.gender,
        },
        { icon: 'icons/PhoneIcon.svg', label: 'Contact Info.', value: patient.phone_number },
        { icon: 'icons/PhoneIcon.svg', label: 'Emergency Contacts', value: patient.emergency_contact },
        { icon: 'icons/InsuranceIcon.svg', label: 'Insurance Provider', value: patient.insurance_type },
    ]

    return (
        <section className="card profile">
            <img src={patient.profile_picture} alt={patient.name} className="profile_photo" />
            <h2 className="card-title-24pt profile_name">{patient.name}</h2>

            <ul className="profile_rows">
                {rows.map((r) => (
                    <li key={r.label} className="profile_row">
                        <span className="profile_icon_wrap">
                            <img src={r.icon} alt="" className="icon_sm" />
                        </span>
                        <div>
                            <p className="body-regular-14">{r.label}</p>
                            <p className="body-emphasized-14pt">{r.value}</p>
                        </div>
                    </li>
                ))}
            </ul>

            <button type="button" className="primary_btn">Show All Information</button>
        </section>
    )
}