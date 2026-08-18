import Link from "next/link";

export default function Section1() {
  return (
    <>
    
      <section className="l0-workshop" style={{ marginTop: '78px', marginBottom: '200px', padding: '30px' }}>
        <div className="container">
          <div className="section-title text-center">
            <span id="realStruggle" className="section-title__tagline">L2: Advanced Laser Dentistry Techniques</span>
            <h6 className="section-title__title"
              id="struggling-laser">5 procedures( per procedure 1 surgery)</h6>
              {/* Duration: 8-10 Hours | Target: Advanced Dentists</h6> */}
          </div>
          <div className="row">
            {/* <!--Services One Single Start--> */}
            <div className="col-xl-6 col-lg-6 wow fadeInUp" data-wow-delay="100ms">
              <div className="l0-workshop__single" id="beforeAfterMasterclassName">
                <div className="l0-workshop__single-inner">
                  <h2><i className="fas fa-tooth"></i>
                    Advanced Soft Tissue Laser Surgery</h2>
                  <ul>
                    <li>- Perform laser-assisted soft tissue surgeries for more complex procedures, such as frenectomy, periodontal plastic surgery, and crown lengthening.</li>
                    <li>- Learn how to handle challenging cases with precise incision control, reducing trauma, bleeding, and recovery time.</li>
                  </ul>
                  <h2><i className="fas fa-wave-square"></i>Hard Tissue Laser Treatments</h2>
                  <ul>
                    <li>- Master laser techniques for more intricate tooth preparations, including minimally invasive restorations, cavity prep, and tooth structure refinement.</li>
                    <li>- Explore the use of lasers for hard tissue removal with minimal heat, enhancing the precision of restorative procedures.</li>
                  </ul>
                  <h2><i className="fas fa-hand-sparkles"></i>Laser-Assisted Implantology</h2>
                  <ul>
                    <li>- Understand how lasers can be used to enhance implant placement and osseointegration.</li>
                    <li>- Learn the benefits of using lasers to reduce bone bleeding, infection rates, and healing times in dental implant surgeries.</li>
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
                  <h2><i className="fas fa-layer-group"></i>Laser Use in Endodontics</h2>
                  <ul>
                    <li>- Perform advanced root canal procedures with lasers to clean and disinfect the canal more thoroughly.</li>
                    <li>- Gain expertise in laser-activated irrigation, improving the success rate of root canal treatments and reducing the risk of reinfection.</li>
                  </ul>
                  <h2><i className="fas fa-shield-alt"></i>Laser for Oral Pathology</h2>
                  <ul>
                    <li>- Learn to use lasers for diagnosing and treating oral lesions, pre-cancerous conditions, and biopsy procedures.</li>
                    <li>- Understand the role of lasers in early detection, treatment of oral cancer, and soft tissue healing.</li>
                  </ul>
                  <h2><i className="fas fa-user-md"></i>Laser for Aesthetic and Cosmetic Dentistry</h2>
                  <ul>
                    <li>- Master aesthetic laser procedures like gum contouring and laser gum depigmentation for creating perfect smiles.</li>
                    <li>- Learn how lasers improve cosmetic outcomes, offering better precision and minimal healing time for your patients.</li>
                  </ul>
                  <h2><i className="fas fa-user-md"></i>Comprehensive Laser Safety for Complex Procedures</h2>
                  <ul>
                    <li>- Focus on advanced safety protocols for handling more complex laser treatments, ensuring maximum safety for both you and your patients.</li>
                    <li>- Learn to manage laser settings, eyewear protection, and safety procedures in high-risk treatments.</li>
                  </ul>
                </div>
              </div>
            </div>
            {/* <!--Services One Single End--> */}

            <div className="vl-cta-btns enquire-btn aos-init aos-animate" id="bookNowBtn" data-aos="fade-up" data-aos-duration="800" data-aos-delay="300">
              <a className=" " href="https://rzp.io/rzp/Ot87GQW">Book Now for Rs.75,000/-</a>
            </div>

          </div>
          
        </div>
      </section>

    </>
  );
}
