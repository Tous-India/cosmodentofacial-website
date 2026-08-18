import Link from "next/link";

const heroChecklist = [
    "Lectures focusing on clinical knowledge",
    "Hands-on exercises on models",
    "Live demonstrations on patients",
];

export default function Section1() {
    return (
        <>
            {/*================= Orthodontics hero start =================*/}
            <section className="ortho-hero">
                <Link href="/contact" className="ortho-enroll-tab">Enquire Now</Link>

                <div className="container">
                    <div className="ortho-hero-grid">
                        <div className="ortho-hero-media">
                            <img src="/assets/img/about/ortho-hero.webp" alt="Orthodontics Shadow Programme" className="ortho-hero-img" />
                        </div>

                        <div className="ortho-hero-content">
                            <span className="ortho-hero-badge">
                                <i className="fas fa-graduation-cap"></i> Orthodontics Shadow Programme &middot; 12 Months
                            </span>

                            <h1 className="ortho-hero-title">
                                Orthodontics Shadow Programme
                            </h1>

                            <p className="ortho-hero-desc">
                                An Orthodontics Shadow Programme that includes lectures and hands-on exercises on models for the various aspects of fixed orthodontic treatment &mdash; bonding brackets, banding, wire ligation, welding, soldering, cephalometrics, fixed retainers, and wiring exercises. Topics cover straight wire and the latest techniques.
                            </p>

                            <ul className="ortho-hero-checklist">
                                {heroChecklist.map((item) => (
                                    <li key={item}>
                                        <i className="fas fa-check"></i>
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            <Link href="/contact" className="ortho-hero-cta">
                                <i className="fas fa-lock"></i> Enquire Now
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
            {/*================= Orthodontics hero End =================*/}
        </>
    );
}
