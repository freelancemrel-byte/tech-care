import type { Diagnostic } from '../../models/model'

export default function DiagnosticList({ items }: { items: Diagnostic[] }) {
    return (
        <section className="card">
            <h2 className="card-title-24pt">Diagnostic List</h2>
            <div className="table_wrap custom_scroll">
                <table className="diag_table">
                    <thead>
                        <tr>
                            <th>Problem/Diagnosis</th>
                            <th>Description</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((d) => (
                            <tr key={d.name}>
                                <td>{d.name}</td>
                                <td>{d.description}</td>
                                <td>{d.status}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    )
}