import Link from "next/link";
import MobileMenu from "../MobileMenu";
import MainMenu from "../MainMenu";
import MainMenuOnePage2 from "../MainMenuOnePage2";

export default function Header({ scroll, isMobileMenu, mainMenuStyle, handleMobileMenu, offcanvas_bg, offcanvas_menu, offcanvas_social }: any) {
    return (
        <>

            <section className="small-header-area Marquee()" >

                <div className="row">
                    <div className="col">
                        <p
                            style={{

                            }}
                        >
                            Upcoming Events Information | Hands-On Courses at Cosmodentofacial Academy | Upcoming Events Information | Hands-On Courses at Cosmodentofacial Academy
                        </p>
                    </div>
                </div>
            </section>
            <header>
                <div id="vl-header-sticky" className={`vl-header-area vl-header-area-2 vl-transparent-header ${scroll ? "header-sticky top-0 position-fixed" : ""}`}>
                    <div className="container">
                        <div className="row header-style-2 align-items-center ">
                            <div className="col-lg-2 col-md-6 col-6">
                                <div className="vl-logo">
                                    <Link href="/">
                                        <img src="/assets/img/logo/logo.webp" alt="cosmo-logo" />
                                    </Link>
                                </div>
                            </div>
                            <div className="col-lg-8 d-none d-lg-block" style={{   }}>
                                <div className="vl-main-menu vl-main-menu-2 text-center">
                                    <nav className="vl-mobile-menu-active">
                                        {!mainMenuStyle && <MainMenu />}
                                        {mainMenuStyle == "one-page" ? <MainMenuOnePage2 /> : null}
                                    </nav>
                                </div>
                            </div>
                            <div className="col-lg-2 col-md-6 col-6">
                                {/* header icon box */}
                                <div className="d-none d-lg-block">
                                    <div className="vl-header-icon-box-flex-2 enquire-btn">
                                        <a href="tel:+91 8684900999">Enquire Now</a>
                                    </div>
                                </div>
                                <div className="vl-header-action-item d-block d-lg-none">
                                    <button type="button" className="vl-offcanvas-toggle" onClick={() => handleMobileMenu()}>
                                        <i className="fas fa-bars"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <MobileMenu isMobileMenu={isMobileMenu} handleMobileMenu={handleMobileMenu} offcanvas_bg={offcanvas_bg} offcanvas_menu={offcanvas_menu} offcanvas_social={offcanvas_social} />
                </div>
            </header>
        </>
    );
}
