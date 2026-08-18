"use client";

import { useState } from "react";

const phases = [
    {
        icon: "fa-magnifying-glass",
        title: "Phase 1: Diagnosis & Planning",
        topics: [
            { title: "Diagnosis", detail: "Etiology of malocclusion, habits, skeletal maturity indications, and orthodontic diagnosis" },
            { title: "Model Analysis & Cephalometry", detail: "Theory & hands-on" },
            { title: "Early Treatment Planning in Orthodontics", detail: "" },
        ],
    },
    {
        icon: "fa-screwdriver-wrench",
        title: "Phase 2: Clinical & Appliance Skills",
        topics: [
            { title: "Bonding", detail: "Theory & hands-on" },
            { title: "Wire Bending", detail: "" },
            { title: "Airotor Stripping", detail: "Theory & hands-on" },
            { title: "Biology of Tooth Movement", detail: "Biomechanics & appliance formation" },
            { title: "Levelling & Aligning", detail: "In orthodontic patients" },
        ],
    },
    {
        icon: "fa-stethoscope",
        title: "Phase 3: Case Correction & Finishing",
        topics: [
            { title: "Correction of Class II & Class III Malocclusion", detail: "" },
            { title: "Correction of Open Bite & Deep Bite", detail: "" },
            { title: "Space Closure & Sliding Mechanics", detail: "" },
            { title: "Finishing a Case & Retention Protocol", detail: "" },
            { title: "Recent Advances in Orthodontics", detail: "" },
        ],
    },
];

const handsOn = [
    "Placing separators & banding on models",
    "Cephalometric tracing",
    "OPG reading",
    "Identifying instruments & materials",
    "Bonding brackets & wiring on models",
    "Wire sequencing & changing exercises",
    "Fabrication of TPA, Nance button, Twin Block, Bite Planes",
];

const topicsCovered = [
    "Lectures focusing on clinical knowledge",
    "Hands-on on models",
    "Live demo on patients",
    "Doing patients under guidance",
    "Course mentored by experienced MDS faculty",
    "Interactive sessions with your mentor",
    "Help and guidance for your future cases",
];

export default function Section3() {
    const [openIndex, setOpenIndex] = useState(-1);

    return (
        <>
            {/*================= Solution section start =================*/}
            <section className="ortho-solution">
                <div className="container">
                    <span className="ortho-eyebrow-tag">The Programme</span>
                    <h2 className="ortho-block-title">A Structured, 3-Phase Curriculum</h2>
                    <p className="ortho-block-lede">
                        A 12-month Orthodontics Shadow Programme designed to take you from fundamentals to confident, real-world case management &mdash; with 6 total cases across the programme.
                    </p>

                    <div className="ortho-phase-accordion">
                        {phases.map((phase, index) => {
                            const isOpen = openIndex === index;
                            return (
                                <div className="ortho-phase-wrap" key={phase.title}>
                                    <div className={`ortho-phase-item ${isOpen ? "ortho-phase-item-open" : ""}`}>
                                        <button
                                            type="button"
                                            className="ortho-phase-header"
                                            aria-expanded={isOpen}
                                            onClick={() => setOpenIndex(isOpen ? -1 : index)}
                                        >
                                            <span className="ortho-phase-icon">
                                                <i className={`fas ${phase.icon}`}></i>
                                            </span>
                                            <div className="ortho-phase-header-text">
                                                <h3>{phase.title}</h3>
                                                <span className="ortho-phase-scope">{phase.topics.length} Topics</span>
                                            </div>
                                            <i className="fas fa-chevron-down ortho-phase-chevron"></i>
                                        </button>

                                        <div className="ortho-phase-body" style={{ maxHeight: isOpen ? "600px" : "0px" }}>
                                            <div className="ortho-phase-topics">
                                                {phase.topics.map((topic) => (
                                                    <div className="ortho-phase-topic" key={topic.title}>
                                                        <h4>{topic.title}</h4>
                                                        {topic.detail && <span>{topic.detail}</span>}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="ortho-handson">
                        <h3 className="ortho-handson-title">Hands-On Training Includes</h3>
                        <div className="ortho-handson-tags">
                            {handsOn.map((item) => (
                                <span className="ortho-handson-tag" key={item}>{item}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
            {/*================= Solution section End =================*/}

            {/*================= Topics covered start =================*/}
            <section className="ortho-included">
                <div className="container">
                    <span className="ortho-eyebrow-tag">Topics Covered Will Be</span>
                    <h2 className="ortho-block-title">What the Programme Covers</h2>

                    <div className="ortho-topics-tags">
                        {topicsCovered.map((item) => (
                            <span className="ortho-topics-tag" key={item}>
                                <i className="fas fa-check"></i>
                                {item}
                            </span>
                        ))}
                    </div>
                </div>
            </section>
            {/*================= Topics covered End =================*/}
        </>
    );
}
