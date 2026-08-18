import Link from "next/link";

export default function Section1() {
  return (
    <>

      <section className="l0-workshop" style={{ marginTop: '78px', marginBottom: '200px', padding: '30px' }}>
        <div className="container">
          <div className="section-title text-center">
            <span id="realStruggle" className="section-title__tagline">L4: Expert Laser Dentistry Leadership Program</span>
            <h6 className="section-title__title"
              id="struggling-laser">Duration: 1 yr , from thorough case evaluation to comprehensive treatment planning</h6>
            {/* Duration: 12–15 Hours | Target: Master Practitioners & Innovators</h6> */}
          </div>
          <div className="row">
            {/* <!--Services One Single Start--> */}
            <div className="col-xl-6 col-lg-6 wow fadeInUp" data-wow-delay="100ms">
              <div className="l0-workshop__single" id="beforeAfterMasterclassName">
                <div className="l0-workshop__single-inner">
                  <h2><i className="fas fa-tooth"></i>
                    Advanced Laser Protocols & Customization</h2>
                  <ul>
                    <li>- Master procedure-specific laser settings, optimizing power, wavelength, and technique for each clinical situation.</li>
                    <li>- Learn personalized laser approaches for unique patient anatomies, complex pathologies, and high-risk cases.</li>
                  </ul>
                  <h2><i className="fas fa-wave-square"></i>Complex Surgical Mastery</h2>
                  <ul>
                    <li>- Perform full-mouth soft and hard tissue surgeries, including bone grafting, advanced gingivectomy, and multi-implant procedures.</li>
                    <li>- Reduce operative time, minimize bleeding, and enhance patient comfort using expert laser techniques.</li>
                  </ul>
                  <h2><i className="fas fa-hand-sparkles"></i>Laser in Cosmetic & Aesthetic Dentistry</h2>
                  <ul>
                    <li>- Master esthetic laser procedures, including gum contouring, smile design, and biostimulation for enhanced healing.</li>
                    <li>- Learn to deliver exceptional cosmetic results with precision and predictability.</li>
                  </ul>
                  <h2><i className="fas fa-hand-sparkles"></i>Multidisciplinary Integration & Leadership</h2>
                  <ul>
                    <li>- Integrate laser technology across orthodontics, periodontics, endodontics, implantology, and restorative dentistry.</li>
                    <li>- Develop the ability to plan and execute multidisciplinary treatment plans, positioning yourself as a clinic leader.</li>
                  </ul>

                </div>
              </div>
            </div>

            {/* <!-- <div className="arrowIcon">
            
          </div> --> */}
            <div className="col-xl-6 col-lg-6 wow fadeInUp" id="arrowIcon" data-wow-delay="100ms">
              <div className="afterIcon">
                {/* <!-- <img src="assets/cosmo-img/laser-dentistry.png" alt="after-icon"> --> */}
              </div>
              <div className="l0-workshop__single" id="beforeAfterMasterclassName">
                <div className="l0-workshop__single-inner">
                  <h2><i className="fas fa-layer-group"></i>Advanced Patient Management & Education</h2>
                  <ul>
                    <li>- Learn strategies for patient education, laser marketing, and premium service positioning.</li>
                    <li>- Master communication for patient trust, treatment acceptance, and enhanced clinic growth.</li>
                  </ul>
                  <h2><i className="fas fa-shield-alt"></i>Research & Innovation in Laser Dentistry</h2>
                  <ul>
                    <li>- Understand latest research, technological advancements, and innovations in laser applications.</li>
                    <li>- Learn how to apply evidence-based strategies to clinical practice and mentor others.</li>
                  </ul>
                  <h2><i className="fas fa-user-md"></i>Expert Safety & Risk Management</h2>
                  <ul>
                    <li>- Implement advanced safety protocols for complex procedures and high-volume practices.</li>
                    <li>- Learn to manage risks effectively, ensuring patient and practitioner safety at all times.</li>
                  </ul>
                  <h2><i className="fas fa-user-md"></i>Leadership & Mentorship in Laser Dentistry</h2>
                  <ul>
                    <li>- Train to become a thought leader, mentoring junior dentists and promoting laser adoption in your community.</li>
                    <li>- Learn how to organize workshops, conduct live training, and contribute to industry growth.</li>
                  </ul>
                </div>
              </div>
            </div>
            {/* <!--Services One Single End--> */}

            <div className="vl-cta-btns enquire-btn aos-init aos-animate" id="bookNowBtn" data-aos="fade-up" data-aos-duration="800" data-aos-delay="300">
              <a href="https://rzp.io/rzp/qltQEhNi">Book Now for Rs.2,10,000/-</a>
            </div>

          </div>
          
        </div>
      </section>

    </>
  );
}
