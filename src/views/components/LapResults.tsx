export default function LabResults({ results }: { results: string[] }) {
    return (
        <section className="card">
            <h2 className="card-title-24pt">Lab Results</h2>
            <ul className="lab_list custom_scroll">
                {results.map((name) => (
                    <li key={name} className="lab_item">
                        <span className="body-regular-14">{name}</span>
                        <button type="button" className="icon_btn" aria-label={`Download ${name}`}>
                            <img src="icons/download_FILL0_wght300_GRAD0_opsz24 (1).svg" alt="" className="icon_sm" />
                        </button>
                    </li>
                ))}
            </ul>
        </section>
    )
}