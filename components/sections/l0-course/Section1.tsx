import Link from "next/link";

export default function Section1() {
  return (
    <>
      {/* <section className="coursesSec mb-200">
                <div className="vl-hero vl-hero-bg vl-hero-height-lg vl-hero-center vl-hero-parallax" style={{ backgroundImage: 'url("/assets/images/bg/hero-bg-1.jpg")' }}>
                    <div className="container">
                        <div className="row">
                            <div className="col-12">
                                <div className="vl-hero-content">
                                    <h1 className="vl-hero-title text-center">CDF 2025 COURSES</h1>
                                   

                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="row courseContent">
                        <div className="container">
                            <div className="col-lg-6">
                                <div className="card-body">
                                    <h5 className="card-title">L0: Laser Dentistry Foundations</h5>
                                    <p className="card-text">Stay tuned for updates on our upcoming courses!</p>
                                    <ul>
                                        <li>Modules</li>

                                        <h5>Module 1: Introduction to Laser Technology in Dentistry</h5>
                                        <ul>
                                            <li>- What is Laser? History & Evolution in Dental Practice</li>
                                            <li>- Laser Physics: Wavelengths, Power, Modes</li>
                                            <li>- Basics of Tissue Interaction</li>
                                        </ul>
                                        <h5>Module 2: classNameification & Types of Dental Lasers</h5>
                                        <ul>
                                            <li>- Soft vs Hard Tissue Lasers</li>
                                            <li>- Common Laser Systems: Diode, CO₂, Nd:YAG, Er:YAG</li>
                                            <li>- How to Choose the Right Laser for the Procedure</li>
                                        </ul>
                                        <h5>Module 3: Safety & Regulatory Guidelines</h5>
                                        <ul>
                                            <li>- Laser Safety Protocols</li>
                                            <li>- Personal Protective Equipment (PPE)</li>
                                            <li>- Regulatory Guidelines (FDA/CE/Local Bodies)</li>
                                        </ul>
                                        <h5>Module 4: Setting Up Your Laser Practice</h5>
                                        <ul>
                                            <li>- Equipment Handling and Maintenance</li>
                                            <li>- Laser Room Setup</li>
                                            <li>- Patient Education & Consent</li>
                                        </ul>
                                    </ul>
                                </div>
                                <div className="col-lg-6">
                                    <div className="card-body">
                                        <h5 className="card-title">L1: Clinical Applications of Laser in Dentistry</h5>
                                        <p className="card-text">Stay tuned for updates on our upcoming courses!</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                    
                </div>
            </section>  */}

      <section className="l0-workshop" style={{ marginTop: '78px', marginBottom: '200px', padding: '30px' }}>
        <div className="container">
          <div className="section-title text-center">
            <span id="realStruggle" className="section-title__tagline">L0: Laser Dentistry Foundations</span>
            <h6 className="section-title__title"
              id="struggling-laser">
                Duration: 1day. hands on goat head/ tomato model.</h6>
              {/* Duration: 3-4 Hours | Target: Beginners / Fresh Graduates</h6> */}
          </div>
          <div className="row">
            {/* <!--Services One Single Start--> */}
            <div className="col-xl-6 col-lg-6 wow fadeInUp" data-wow-delay="100ms">
              <div className="l0-workshop__single" id="beforeAfterMasterclassName">
                <div className="l0-workshop__single-inner">
                  <h2><i className="fas fa-tooth"></i>
                    Introduction to Laser Technology in Dentistry</h2>
                  <ul>
                    <li>- Understand the evolution of lasers in dental practices.</li>
                    <li>- Learn about the different types of lasers and their impact on modern dentistry.</li>
                  </ul>
                  <h2><i className="fas fa-wave-square"></i>Laser Physics: Wavelengths, Power, and Modes</h2>
                  <ul>
                    <li>- Gain insight into how lasers work at a scientific level.</li>
                    <li>- Understand the role of wavelengths and power in dental procedures.</li>
                  </ul>
                  <h2><i className="fas fa-hand-sparkles"></i>Tissue Interaction Basics</h2>
                  <ul>
                    <li>- Learn how lasers interact with soft and hard tissues in the mouth.</li>
                    <li>- Explore the benefits of using lasers for various treatments.</li>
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
                  <h2><i className="fas fa-layer-group"></i>Classification & Types of Dental Lasers</h2>
                  <ul>
                    <li>- Discover the difference between soft tissue and hard tissue lasers.</li>
                    <li>- Get familiar with common laser systems used in dentistry, such as Diode, CO₂, Nd:YAG, and Er:YAG.</li>
                  </ul>
                  <h2><i className="fas fa-shield-alt"></i>Safety & Regulatory Guidelines</h2>
                  <ul>
                    <li>- Learn important safety protocols and how to protect yourself and your patients during laser procedures.</li>
                    <li>- Understand the FDA and CE regulations surrounding dental lasers.</li>
                  </ul>
                  <h2><i className="fas fa-user-md"></i>Setting Up Your Laser Practice</h2>
                  <ul>
                    <li>- Learn how to properly set up your laser equipment and workspace.</li>
                    <li>- Understand the essential patient education and consent procedures before using lasers in practice.</li>
                  </ul>
                </div>
              </div>
            </div>
            {/* <!--Services One Single End--> */}

            <div className="vl-cta-btns enquire-btn aos-init aos-animate" id="bookNowBtn" data-aos="fade-up" data-aos-duration="800" data-aos-delay="300">
              <h2></h2>
              <a className=" " href="https://rzp.io/rzp/HuMPxFtT">Book Now for Rs.15,000/-</a>
            </div>

          </div>
          
        </div>
      </section>

    </>
  );
}
