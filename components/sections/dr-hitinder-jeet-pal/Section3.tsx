const procedureGroups = [
    {
        category: "Ear",
        icon: "fa-ear-listen",
        procedures: ["Tympanoplasty", "Endoscopic Tympanoplasty", "Mastoidectomy (Canal Wall Up & Down)", "Stapes Surgery", "Preauricular Sinus Surgery", "Ossiculoplasty"],
    },
    {
        category: "Nose",
        icon: "fa-head-side-mask",
        procedures: ["Septoplasty", "FESS", "Nasal Tumour Surgery", "Medial Maxillectomy"],
    },
    {
        category: "Throat",
        icon: "fa-lungs",
        procedures: ["Adenotonsillectomy", "M.L.S.", "Thyroplasty"],
    },
    {
        category: "Head & Neck",
        icon: "fa-user-doctor",
        procedures: ["Thyroidectomy", "Parotidectomy", "Submandibular Gland Excision", "Neck Dissection (All Types)", "Head & Neck Malignancy with Flap Reconstruction (Submental / PMMC / Deltopectoral Flaps)"],
    },
    {
        category: "Facial Plastic",
        icon: "fa-syringe",
        procedures: ["Open Rhinoplasty", "Facial Trauma Management (IMF)", "Open Reduction & Internal Fixation with Miniplating", "Local Flaps"],
    },
    {
        category: "Skull Base",
        icon: "fa-brain",
        procedures: ["Pituitary Tumor Excision", "CSF Rhinorrhea Repair", "Translabyrinthine CP Angle Tumor Surgery"],
    },
];

export default function Section3() {
    return (
        <>
            {/*================= Procedures start =================*/}
            <section className="dr-detail-section">
                <div className="container">
                    <span className="dr-detail-eyebrow">Areas of Expertise</span>
                    <h2 className="dr-detail-title">Procedures Performed Independently</h2>
                    <span className="dr-detail-rule" />

                    <div className="dr-expertise-grid">
                        {procedureGroups.map((group) => (
                            <div className="dr-expertise-row" key={group.category}>
                                <div className="dr-expertise-mark">
                                    <i className={`fas ${group.icon}`}></i>
                                </div>
                                <div className="dr-expertise-body">
                                    <h3>{group.category}</h3>
                                    <p>{group.procedures.join("  ·  ")}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            {/*================= Procedures End =================*/}
        </>
    );
}
