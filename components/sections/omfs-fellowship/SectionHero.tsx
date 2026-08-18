import Link from "next/link";

export default function SectionHero() {
    return (
        <>
            <section>
                <div className="general-dentistry-breadcrumb">
                    <div className="container">
                        <div className="row justify-content-center">
                            <div className="col-lg-9">
                                <div className="vl-breadcrumb-text text-center">
                                    <h2 className="text-center">
                                        Stop Referring Away Craniofacial Emergencies.<br />
                                        Become the Confident First Responder in Your Region.
                                    </h2>
                                    <p className="omfs-hero-sub">
                                        The definitive Hybrid Fellowship that bridges the massive gap between dental school theory and real-world, high-ticket oral &amp; maxillofacial surgery.
                                    </p>
                                    <div className="vl-cta-btns enquire-btn omfs-hero-btn">
                                        <a className=" " href="#omfs-pricing">Secure My Fellowship Seat</a>
                                    </div>
                                    <ul className="d-flex justify-content-center" style={{ marginTop: "24px" }}>
                                        <li className="text-center">
                                            <Link href="/">Home <i className="fa-solid fa-chevron-right">&nbsp;</i></Link>
                                        </li>
                                        <li className="text-center">OMFS Fellowship</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
