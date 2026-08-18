import Link from "next/link";

export default function Section1() {
  return (
    <>

     <section className="l0-workshop" style={{ marginTop: '78px', marginBottom: '200px', padding: '30px'}}>
        <div className="container">
          <div className="section-title text-center">
            <span id="realStruggle" className="section-title__tagline">L3: Masterclass in Laser Dentistry</span>
            <h6 className="section-title__title"
              id="struggling-laser">Duration: 6 months  beginning with detailed case evaluation and extending to the formulation of the final treatment plan</h6>
              {/* Duration: 10-12 Hours | Target: Expert Dentists</h6> */}
          </div>
          <div className="row">
            {/* <!--Services One Single Start--> */}
            <div className="col-xl-6 col-lg-6 wow fadeInUp" data-wow-delay="100ms">
              <div className="l0-workshop__single" id="beforeAfterMasterclassName">
                <div className="l0-workshop__single-inner">
                  <h2><i className="fas fa-tooth"></i>
                    Complex Soft Tissue Laser Surgery</h2>
                  <ul>
                    <li>- Master advanced laser techniques for intricate soft tissue surgeries, such as oral and peri-oral tissue grafting, complex frenectomies, and advanced gingival surgeries.</li>
                    <li>- Learn how to handle difficult tissue cases, improving both aesthetic and functional outcomes with minimal post-operative discomfort.</li>
                  </ul>
                  <h2><i className="fas fa-wave-square"></i>Advanced Hard Tissue Applications</h2>
                  <ul>
                    <li>- Focus on hard tissue laser procedures such as laser-based bone sculpting, tooth and bone reshaping, and dental osseous surgery.</li>
                    <li>- Gain expertise in using laser technology for precise, non-invasive dental restorations, minimizing heat and damage to surrounding tissue.</li>
                  </ul>
                  <h2><i className="fas fa-hand-sparkles"></i>Laser for Complex Implantology</h2>
                  <ul>
                    <li>- Learn laser-assisted techniques to enhance dental implant placement, including laser bone cutting and sinus lift procedures for implants in challenging anatomical areas.</li>
                    <li>- Understand how lasers improve the success rate of implants by accelerating osseointegration and reducing recovery time.</li>
                  </ul>
                  <h2><i className="fas fa-hand-sparkles"></i>Integrating Lasers in Multidisciplinary Treatment Plans</h2>
                  <ul>
                    <li>- Master how to integrate laser dentistry into multidisciplinary treatment plans, working seamlessly with other dental and medical specialists.</li>
                    <li>- Learn advanced strategies for creating comprehensive care plans for complex cases, enhancing patient outcomes.</li>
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
                  <h2><i className="fas fa-layer-group"></i>Laser-Assisted Periodontal Regeneration</h2>
                  <ul>
                    <li>- Master advanced laser techniques for periodontal regeneration and tissue stimulation to promote the healing of gum and bone tissues.</li>
                    <li>- Learn how lasers can be used in the treatment of advanced periodontal diseases, improving patient outcomes and reducing inflammation.</li>
                  </ul>
                  <h2><i className="fas fa-shield-alt"></i>Laser in Advanced Endodontics</h2>
                  <ul>
                    <li>- Perform laser root canal procedures for deep cleaning, disinfection, and laser-assisted apexification.</li>
                    <li>- Learn advanced methods to ensure long-term success of root canal treatments and prevention of reinfection.</li>
                  </ul>
                  <h2><i className="fas fa-user-md"></i>Laser in Oral Cancer Diagnosis and Treatment</h2>
                  <ul>
                    <li>- Utilize lasers for early detection, biopsy, and treatment of oral cancer and precancerous lesions.</li>
                    <li>- Learn cutting-edge laser techniques for both diagnostic and therapeutic purposes, improving patient care and clinical outcomes.</li>
                  </ul>
                  <h2><i className="fas fa-user-md"></i>Expert Laser Safety and Protocols</h2>
                  <ul>
                    <li>- Understand the highest standards in laser safety, including advanced safety practices for complex procedures and challenging clinical environments.</li>
                    <li>- Ensure patient and practitioner safety through careful management of laser parameters and personal protective equipment (PPE).</li>
                  </ul>
                </div>
              </div>
            </div>
            {/* <!--Services One Single End--> */}

            <div className="vl-cta-btns enquire-btn aos-init aos-animate" id="bookNowBtn" data-aos="fade-up" data-aos-duration="800" data-aos-delay="300">
              <a className=" " href="https://rzp.io/rzp/QZYUgnp">Book Now for Rs.1,45,000/-</a>
            </div>

          </div>
          
        </div>
      </section>

    </>
  );
}
