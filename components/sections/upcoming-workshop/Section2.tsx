import Link from "next/link";
export default function Section2() {
    return (
        <>
            {/*================= Breadcrumb start =================*/}
           <section>
              <div className="general-dentistry-breadcrumb" >
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-12">
                                <div className="vl-breadcrumb-text">
                                    <h2 className="text-center">CDF 2025 HANDS-ON WORKSHOPS</h2>
                                    <ul className="d-flex justify-content-center">
                                        <li className="text-center">
                                            <Link href="/">Home <i className="fa-solid fa-chevron-right">&nbsp; </i></Link>
                                        </li>
                                        <li className="text-center">CDF 2025 HANDS-ON WORKSHOPS</li>  
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
           </section>
            
            {/*================= Breadcrumb End =================*/}
        </>
    );
}4