import Link from "next/link";

export default function Section1() {
  return (
    <>

     <section className="l0-workshop" style={{ marginTop: '78px', marginBottom: '200px' , padding: '30px' }}>
        <div className="container">
          <div className="section-title text-center">
            <span id="realStruggle" className="section-title__tagline">L1: Clinical Applications of Laser Dentistry</span>
            <h6 className="section-title__title"
              id="struggling-laser">Duration: 3 months.  2 procedures hands on clinical</h6>
              {/* Duration: 6-8 Hours | Target: Intermediate / Experienced Dentists</h6> */}
          </div>
          <div className="row">
            {/* <!--Services One Single Start--> */}
            <div className="col-xl-6 col-lg-6 wow fadeInUp" data-wow-delay="100ms">
              <div className="l0-workshop__single" id="beforeAfterMasterclassName">
                <div className="l0-workshop__single-inner">
                  <h2><i className="fas fa-tooth"></i>
                    Laser Treatment for Soft Tissue Procedures</h2>
                  <ul>
                    <li>- Master the use of lasers for gingival contouring, biopsy procedures, and fibroma removal.</li>
                    <li>- Learn the advantages of using lasers for soft tissue management, including minimal bleeding, faster healing, and increased patient comfort.</li>
                  </ul>
                  <h2><i className="fas fa-wave-square"></i>Laser-Assisted Periodontal Therapy</h2>
                  <ul>
                    <li>- Apply lasers for non-surgical periodontal treatments, such as scaling and root planing.</li>
                    <li>- Learn how laser technology can help treat gingivitis and periodontitis more effectively by reducing bacteria and promoting healing.</li>
                  </ul>
                  <h2><i className="fas fa-hand-sparkles"></i>Hard Tissue Laser Applications</h2>
                  <ul>
                    <li>- Discover how lasers can be used in tooth preparation, hard tissue cutting, and cavity treatments.</li>
                    <li>- Understand the key differences between soft tissue and hard tissue lasers, and how to make the best use of both in a clinical setting.</li>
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
                  <h2><i className="fas fa-layer-group"></i>Laser-Aided Endodontics</h2>
                  <ul>
                    <li>- Learn how to enhance root canal treatments using laser technology for better cleaning, disinfection, and canal shaping.</li>
                    <li>- Explore the benefits of lasers for re-treatment cases and root canal disinfection.</li>
                  </ul>
                  <h2><i className="fas fa-shield-alt"></i>Laser for Whitening and Aesthetic Dentistry</h2>
                  <ul>
                    <li>- Learn how to use lasers for cosmetic enhancements like tooth whitening and gum reshaping.</li>
                    <li>- Understand how lasers can help achieve faster, safer, and more effective aesthetic outcomes.</li>
                  </ul>
                  <h2><i className="fas fa-user-md"></i>Laser Safety and Patient Care</h2>
                  <ul>
                    <li>- Focus on maintaining the highest standards of safety, including patient preparation, proper eyewear, and ensuring laser safety protocols are followed in every procedure.</li>
                    {/* <li>Understand the essential patient education and consent procedures before using lasers in practice.</li> */}
                  </ul>
                </div>
              </div>
            </div>
            {/* <!--Services One Single End--> */}

            <div className="vl-cta-btns enquire-btn aos-init aos-animate" id="bookNowBtn" data-aos="fade-up" data-aos-duration="800" data-aos-delay="300">
              <a className=" " href="https://rzp.io/rzp/HuMPxFtT">Book Now for Rs.35,000/-</a>
            </div>
            
          </div>
          
        </div>
      </section>

    </>
  );
}
