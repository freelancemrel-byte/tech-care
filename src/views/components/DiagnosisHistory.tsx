import { useMemo, useState } from 'react'
import { Line } from 'react-chartjs-2'
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    type ChartOptions,
} from 'chart.js'
import type { Patient, Measurement } from '../../models/model'
import { sortHistory, trend } from '../../utils/format'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip)

const SYSTOLIC = '#E66FD2'
const DIASTOLIC = '#8C6FE6'

const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: { display: false },
        tooltip: { backgroundColor: '#072635', titleFont: { family: 'Manrope' }, bodyFont: { family: 'Manrope' } },
    },
    elements: {
        line: { tension: 0.4, borderWidth: 3 },
        point: { radius: 6, hoverRadius: 8, borderWidth: 2, borderColor: '#FFFFFF' },
    },
    scales: {
        y: {
            min: 60,
            max: 180,
            ticks: { stepSize: 20, color: '#072635', font: { family: 'Manrope', size: 12 } },
            grid: { color: '#CBC8D4' },
            border: { display: false },
        },
        x: {
            ticks: { color: '#072635', font: { family: 'Manrope', size: 12 } },
            grid: { display: false },
            border: { display: false },
        },
    },
}

function Trend({ levels }: { levels: string }) {
    const t = trend(levels)
    return (
        <p className="bp_levels body-regular-14">
            {t === 'up' && <span className="trend_arrow">&#9650;</span>}
            {t === 'down' && <span className="trend_arrow">&#9660;</span>}
            {levels}
        </p>
    )
}

function VitalCard({
    title, icon, data, unit, className,
}: { title: string; icon: string; data: Measurement; unit: string; className: string }) {
    return (
        <div className={`vital_card ${className}`}>
            <div className="vital_icon_wrap">
                <img src={icon} alt={title} className="vital_icon" />
            </div>
            <p className="body-regular-14 vital_title">{title}</p>
            <p className="card-title-24pt vital_value">
                {data.value} {unit}
            </p>
            <Trend levels={data.levels} />
        </div>
    )
}

export default function DiagnosisHistory({ patient }: { patient: Patient }) {
    const [range, setRange] = useState(6) // 0 = all

    const sorted = useMemo(() => sortHistory(patient.diagnosis_history), [patient])
    const visible = range ? sorted.slice(-range) : sorted
    const latest = sorted[sorted.length - 1]

    const data = {
        labels: visible.map((h) => `${h.month.slice(0, 3)}, ${h.year}`),
        datasets: [
            {
                label: 'Systolic',
                data: visible.map((h) => h.blood_pressure.systolic.value),
                borderColor: SYSTOLIC,
                pointBackgroundColor: SYSTOLIC,
            },
            {
                label: 'Diastolic',
                data: visible.map((h) => h.blood_pressure.diastolic.value),
                borderColor: DIASTOLIC,
                pointBackgroundColor: DIASTOLIC,
            },
        ],
    }

    return (
        <section className="card">
            <h2 className="card-title-24pt">Diagnosis History</h2>

            {!latest ? (
                <p className="body-secondary-info-14pt empty_text">No history available</p>
            ) : (
                <>
                    <div className="bp_panel">
                        <div className="bp_chart_area">
                            <div className="bp_header">
                                <h3 className="inner-card-title-18pt">Blood Pressure</h3>
                                <label className="range_select body-regular-14">
                                    <select value={range} onChange={(e) => setRange(Number(e.target.value))}>
                                        <option value={6}>Last 6 months</option>
                                        <option value={12}>Last 12 months</option>
                                        <option value={0}>All time</option>
                                    </select>
                                </label>
                            </div>
                            <div className="bp_chart">
                                <Line data={data} options={options} />
                            </div>
                        </div>

                        <div className="bp_summary">
                            <div className="bp_summary_item">
                                <p className="bp_legend body-emphasized-14pt">
                                    <span className="dot" style={{ background: SYSTOLIC }} /> Systolic
                                </p>
                                <p className="card-title-24pt">{latest.blood_pressure.systolic.value}</p>
                                <Trend levels={latest.blood_pressure.systolic.levels} />
                            </div>
                            <hr className="bp_divider" />
                            <div className="bp_summary_item">
                                <p className="bp_legend body-emphasized-14pt">
                                    <span className="dot" style={{ background: DIASTOLIC }} /> Diastolic
                                </p>
                                <p className="card-title-24pt">{latest.blood_pressure.diastolic.value}</p>
                                <Trend levels={latest.blood_pressure.diastolic.levels} />
                            </div>
                        </div>
                    </div>

                    <div className="vitals">
                        <VitalCard
                            className="vital_resp"
                            title="Respiratory Rate"
                            icon="icons/respiratory rate.svg"
                            data={latest.respiratory_rate}
                            unit="bpm"
                        />
                        <VitalCard
                            className="vital_temp"
                            title="Temperature"
                            icon="icons/temperature.svg"
                            data={latest.temperature}
                            unit="°F"
                        />
                        <VitalCard
                            className="vital_heart"
                            title="Heart Rate"
                            icon="icons/HeartBPM.svg"
                            data={latest.heart_rate}
                            unit="bpm"
                        />
                    </div>
                </>
            )}
        </section>
    )
}