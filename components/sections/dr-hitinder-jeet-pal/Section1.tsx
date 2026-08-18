import Link from "next/link";

export default function Section1() {
    return (
        <>
            {/*================= Doctor bio section start =================*/}
            <section className="dr-bio-section">
                <div className="container">
                    <ul className="dr-bio-breadcrumb">
                        <li><Link href="/">Home</Link></li>
                        <li>Dr. Hitinder Jeet Pal</li>
                    </ul>

                    <div className="dr-bio-grid">
                        <div className="dr-bio-photo-col">
                            <div className="dr-bio-photo-card">
                                <img src="/assets/img/about/hitinder.webp" alt="Dr. Hitinder Jeet Pal" />
                            </div>
                        </div>

                        <div className="dr-bio-text-col">
                            <span className="dr-bio-eyebrow">About the Doctor</span>
                            <h1 className="dr-bio-name">Dr. Hitinder Jeet Pal</h1>

                            <p className="dr-bio-credentials">
                                M.B.B.S, DLO, DNB (ENT)
                            </p>

                            <p className="dr-bio-para">
                                Dr. Hitinder Jeet Pal is an ENT and Head &amp; Neck surgeon with 15 years of experience performing the full spectrum of ENT procedures &mdash; from basic ENT care to advanced head and neck onco &amp; skull base surgeries and facial plastic surgeries such as rhinoplasty and maxillofacial trauma &mdash; independently, averaging 50 surgeries a month.
                            </p>

                            <p className="dr-bio-para">
                                Alongside his clinical practice, Dr. Pal has an extensive teaching background, having served as senior resident faculty at Gyan Sagar Medical College, Rajpura, and Mata Gujri Medical College, Kishanganj, and as ENT faculty for various NEET PG coaching institutes (including Dr. Bhatia, IAMS, and PGDIAMS) from 2013 to 2020.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            {/*================= Doctor bio section End =================*/}
        </>
    );
}
