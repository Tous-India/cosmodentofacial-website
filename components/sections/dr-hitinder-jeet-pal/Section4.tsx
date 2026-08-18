"use client";

import { useState } from "react";

const workshops = [
    "Fellowship in FESS at MCV Hospital, Pollachi, Tamil Nadu",
    "Dissector: 16th Hands-on Cadaver Dissection FESS Course, Vivekananda Institute of Medical Sciences, Kolkata (March 2014)",
    "3rd FESS and Anterior Skull Base Workshop, ENT KGMU, Lucknow — as Delegate (March 2025)",
    "Observership in Head & Neck Oncosurgery, Rajiv Gandhi Cancer Hospital, Rohini (3 months)",
    "OM Neck Dissection Training Programme, HCG Cancer Hospital, Ahmedabad (April 2024)",
    "OM Neck Dissection Training Programme, HCG Cancer Hospital, Ahmedabad (September 2023)",
    "Dissector: Cadaver Dissection Workshop, Apollo Hospital, Navi Mumbai (April 2024)",
    "AIIMS Cadaveric Dissector Programme of Head & Neck Dissection (April 2018)",
    "Hands-on Training in CMF Trauma by AO CMF, Agra (October 2024)",
    "Hands-on Training in CMF Trauma by AO CMF, AIIMS New Delhi (2022)",
    "2nd Facial Trauma Live Surgery Workshop, Medica Superspeciality Hospital, Kolkata (March 2015)",
    "5th AIIMS Facial Plastics Workshop, New Delhi — as Dissector (April 2023)",
    "6th AIIMS Facial Plastics Workshop, New Delhi — as Dissector (October 2024)",
    "Rhinoplasty Conference, Sir Ganga Ram Hospital, New Delhi — as Delegate (November 2015)",
    "5th Global Rhinoplasty Update, Jaipur — as Delegate (March 2022)",
    "7th Global Rhinoplasty Update, Jaipur — as Delegate (March 2023)",
    "Temporal Bone Dissection Course, Delhi ENT Hospital — as Dissector (September 2008)",
    "Hands-on Temporal Bone Dissector, Santosh Medical College (March 2025)",
    "Observer: Cadaveric Dissection Course on Transtemporal Approaches to Jugular Foramen, AIIMS, New Delhi (November 2024)",
    "Temporal Bone Dissector, EARCON 2024, Mahatma Gandhi University of Medical Sciences (February 2024)",
    "Dissector: Anterior Skull Base Cadaveric Dissection Course, Dept. of Neurosurgery, AIIMS New Delhi (February 2018)",
    "AOICON 2009, Jaipur — as Delegate",
    "AOICON 2018, Gurugram — as Delegate",
    "Neurosurgery Skull Base Endoscopic Course, AIIMS — as Dissector (April 2026)",
];

const INITIAL_COUNT = 10;

function extractYear(text: string) {
    const matches = text.match(/(19|20)\d{2}/g);
    return matches ? matches[matches.length - 1] : "—";
}

export default function Section4() {
    const [showAll, setShowAll] = useState(false);
    const visible = showAll ? workshops : workshops.slice(0, INITIAL_COUNT);
    const mid = Math.ceil(visible.length / 2);
    const columns = [visible.slice(0, mid), visible.slice(mid)];

    return (
        <>
            {/*================= Workshops start =================*/}
            <section className="dr-detail-section dr-detail-section-last">
                <div className="container">
                    <span className="dr-detail-eyebrow">Continuing Education</span>
                    <h2 className="dr-detail-title">Workshops &amp; Conferences</h2>
                    <p className="dr-detail-count">{workshops.length} workshops, conferences &amp; hands-on courses attended</p>

                    <div className="dr-workshop-columns">
                        {columns.map((col, colIndex) => (
                            <div className="dr-workshop-col" key={colIndex}>
                                {col.map((item) => (
                                    <div className="dr-workshop-row" key={item}>
                                        <span className="dr-workshop-year">{extractYear(item)}</span>
                                        <p>{item}</p>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>

                    {workshops.length > INITIAL_COUNT && (
                        <button type="button" className="dr-workshop-toggle" onClick={() => setShowAll((prev) => !prev)}>
                            {showAll ? "Show Less" : `View All ${workshops.length} Workshops & Conferences`}
                            <i className={`fas fa-chevron-${showAll ? "up" : "down"}`}></i>
                        </button>
                    )}
                </div>
            </section>
            {/*================= Workshops End =================*/}
        </>
    );
}
