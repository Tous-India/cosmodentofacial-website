import Link from "next/link";

export default function Section1() {
    return (
        <>

            <section className="laser-safety-programSec1">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6 col-md-6">
                            <img src="/assets/img/about/about-img.webp" alt="" />
                        </div>
                        <div className="col-lg-6 col-md-6" id="dentists">
                            <ul>
                                <li><i className="fas fa-users"></i>&nbsp;&nbsp;
                                    Dentists, Dental Assistants,
                                    Hygienists, Office Managers</li><br />
                                    <li><i className="fas fa-clock"></i>&nbsp;&nbsp;
                                    1.75 CEU</li><br />
                                    <li><i className="fas fa-dollar-sign"></i>&nbsp;&nbsp;
                                    $150</li>
                            </ul>

                        </div>

                    </div>
                </div>

            </section>

        </>
    );
}
