import { useState } from 'react'
import '../../styles/navbar.css'

const links = [
    { label: 'Overview', icon: 'icons/home_FILL0_wght300_GRAD0_opsz24 (1).svg' },
    { label: 'Patients', icon: 'icons/group_FILL0_wght300_GRAD0_opsz24 (1).svg' },
    { label: 'Schedule', icon: 'icons/BirthIcon (1).svg' },
    { label: 'Message', icon: 'icons/chat_bubble_FILL0_wght300_GRAD0_opsz24 (1).svg' },
    { label: 'Transaction', icon: 'icons/credit_card_FILL0_wght300_GRAD0_opsz24 (1).svg' },
]

export default function Navbar() {
    const [open, setOpen] = useState(false)

    return (
        <nav className="navbar">
            {/* Hamburger: only visible on smaller screens, always first */}
            <button
                type="button"
                className="navbar_toggle"
                aria-label="Toggle menu"
                aria-expanded={open}
                onClick={() => setOpen((prev) => !prev)}
            >
                {open ? (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#072635" strokeWidth="2" strokeLinecap="round">
                        <path d="M6 6l12 12M18 6L6 18" />
                    </svg>
                ) : (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#072635" strokeWidth="2" strokeLinecap="round">
                        <path d="M4 7h16M4 12h16M4 17h16" />
                    </svg>
                )}
            </button>

            <div className="navbar_brand">
                <img src="brands/TestLogo.svg" alt="Logo" className="navbar_logo" />
            </div>

            <div className={`navbar_links ${open ? 'open' : ''}`}>
                {links.map((item) => (
                    <div
                        key={item.label}
                        className={`navbar_link_item ${item.label === 'Overview' ? 'active' : ''}`}
                        onClick={() => setOpen(false)}
                    >
                        <img src={item.icon} alt={item.label} className="navbar_icon" />
                        <span className="navbar_link">{item.label}</span>
                    </div>
                ))}
            </div>

            <div className="navbar_user">
                <img
                    src="icons/senior-woman-doctor-and-portrait-smile-for-health-2023-11-27-05-18-16-utc.png"
                    alt="Doctor"
                    className="navbar_icon"
                />
                <div className="navbar_user_info">
                    <span className="navbar_user_name">Dr. John Doe</span>
                    <span className="navbar_user_role">Cardiologist</span>
                </div>
                <div className="navbar_divider"></div>
                <div className="navbar_user_actions">
                    <img src="icons/settings_FILL0_wght300_GRAD0_opsz24 (2).svg" alt="Settings" className="navbar_icon" />
                    <img src="icons/more_vert_FILL0_wght300_GRAD0_opsz24 (1).svg" alt="More" className="navbar_icon" />
                </div>
            </div>
        </nav>
    )
}