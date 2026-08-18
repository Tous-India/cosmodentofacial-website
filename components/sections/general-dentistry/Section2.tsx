import Link from "next/link";
export default function Section2() {
    return (
        <>
            {/*================= General Dentistry start =================*/}
            <section className="general-dentistry">
                <div className="container justify-content-center">
                    <div className="row">
                        <p className="text-center">Our General Dentistry Hands-on Course helps dental professionals refine practical skills and build confidence in everyday procedures. Covering diagnosis, treatment planning, restorative techniques, and patient care under expert guidance, the program ensures enhanced clinical expertise through focused hands-on training.</p>
                    </div>
                    <div className="row">
                        <div className="col-lg-12 col-md-12" >
                            <Link href="https://rzp.io/rzp/qbsnuJ8"><img src="/assets/img/general-dentistry/1.webp" alt="general-dentistry-banner1" /></Link>
                        </div>
                        
                    </div>
                    <div className="row">
                        <div className="col-lg-12 col-md-12" data-aos="fade-up" data-aos-duration={800} data-aos-delay={100}>
                            <Link href="https://rzp.io/rzp/qbsnuJ8"><img src="/assets/img/general-dentistry/2.webp" alt="general-dentistry-banner2" /></Link>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-12 col-md-12" data-aos="fade-up" data-aos-duration={800} data-aos-delay={100}>
                            <Link href="https://rzp.io/rzp/qbsnuJ8"><img src="/assets/img/general-dentistry/3.webp" alt="general-dentistry-banner3" /></Link>
                        </div>
                        
                    </div>
                    <div className="vl-cta-btns enquire-btn" id="bookNowBtn" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300} >
                        <a className=" " href="https://rzp.io/rzp/qbsnuJ8">Book Now</a>
                    </div>
                </div>
            </section>
            
            {/*================= About section End =================*/}
        </>
    );
}
