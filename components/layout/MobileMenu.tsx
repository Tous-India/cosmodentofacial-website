"use client";

import Link from "next/link";
import { useState } from "react";

interface MobileMenuProps {
  isMobileMenu: boolean;
  handleMobileMenu: () => void;
  offcanvas_bg?: string;
  offcanvas_menu?: string;
  offcanvas_social?: string;
}

export default function MobileMenu({
  isMobileMenu,
  handleMobileMenu,
  offcanvas_bg,
  offcanvas_menu,
  offcanvas_social,
}: MobileMenuProps) {
  const [isAccordion, setIsAccordion] = useState<number | null>(null);
  const [isSubAccordion, setIsSubAccordion] = useState<number | null>(null);

  const handleAccordion = (key: number) => {
    setIsAccordion((prev) => (prev === key ? null : key));
  };

  const handleSubAccordion = (key: number) => {
    setIsSubAccordion((prev) => (prev === key ? null : key));
  };

  return (
    <>
      {isMobileMenu && (
        <div
          className="vl-offcanvas-overlay vl-offcanvas-overlay-open"
          onClick={handleMobileMenu}
        />
      )}

      <div
        className={`vl-offcanvas vl-offcanvas-bg-1 ${
          isMobileMenu ? "vl-offcanvas-open" : ""
        } ${offcanvas_bg}`}
      >
        <div className="vl-offcanvas-wrapper">
          {/* Header */}
          <div className="vl-offcanvas-header d-flex justify-content-between align-items-center mb-40">
            <div className="vl-offcanvas-logo">
              <Link href="/">
                <img src="assets/img/logo/phone-logo.webp" alt="" />
              </Link>
            </div>
            <div className="vl-offcanvas-close">
              <button className="vl-offcanvas-close-toggle" onClick={handleMobileMenu}>
                <i className="fal fa-times" />
              </button>
            </div>
          </div>

          {/* Menu */}
          <div className={`vl-offcanvas-menu ${offcanvas_menu} d-lg-none mb-40`}>
            <nav>
              <ul>
                <li>
                  <Link href="/">Home</Link>
                </li>

                <li>
                  <Link href="/about">About</Link>
                </li>

                {/* MAIN DROPDOWN */}
                <li className={`has-dropdown ${isAccordion === 3 ? "active" : ""}`}>
                  <button
                    className="accordion-toggle-btn"
                    onClick={() => handleAccordion(3)}
                  >
                    Laser Dentistry Courses
                    <span>
                      <i className="fa-regular fa-angle-down" />
                    </span>
                  </button>

                  <ul
                    className="sub-menu"
                    style={{ display: isAccordion === 3 ? "block" : "none" }}
                  >
                    <li>
                      <Link href="/upcoming-workshop">Workshop</Link>
                    </li>

                    {/* SUB-DROPDOWN */}
                    <li className={`has-dropdown ${isSubAccordion === 5 ? "active" : ""}`}>
                      <button
                        className="accordion-toggle-btn"
                        onClick={() => handleSubAccordion(5)}
                      >
                        Courses
                        <span>
                          <i className="fa-regular fa-angle-down" />
                        </span>
                      </button>

                      <ul
                        className="sub-menu"
                        style={{ display: isSubAccordion === 5 ? "block" : "none" }}
                      >
                        <li>
                          <Link href="/l0-course">Level 0</Link>
                        </li>
                        <li>
                          <Link href="/l1-course">Level 1</Link>
                        </li>
                        <li>
                          <Link href="/l2-course">Level 2</Link>
                        </li>
                        <li>
                          <Link href="/l3-course">Level 3</Link>
                        </li>
                        <li>
                          <Link href="/l4-course">Level 4</Link>
                        </li>
                      </ul>
                    </li>

                    <li>
                      <Link href="/laser-masterclass">Masterclass</Link>
                    </li>
                  </ul>
                </li>

                <li>
                  <Link href="/implantology-workshop">Implantology</Link>
                </li>

                <li>
                  <Link href="/craniofacial-trauma">Craniofacial Trauma</Link>
                </li>

                <li>
                  <Link href="/general-dentistry">General Dentistry</Link>
                </li>

                <li>
                  <Link href="/orthodontics">Orthodontics</Link>
                </li>

                <li>
                  <Link href="/contact">Contact</Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="vl-offcanvas-info mb-40">
            <h3 className="vl-offcanvas-sm-title">Contact Us</h3>
            <span>
              <Link href="tel:+91 8684900999">
                <span>
                  <i className="fas fa-phone"> </i>
                </span>
                +91 8684900999
              </Link>
            </span>
            <br />
            <span>
              <Link href="mailto:cosmodentofacial@gmail.com">
                <span>
                  <i className="fas fa-envelope"> </i>
                </span>
                cosmodentofacial@gmail.com
              </Link>
            </span>
          </div>

          {/* Social */}
          <div className="vl-offcanvas-social mb-40">
            <h3 className="vl-offcanvas-sm-title">Follow Us</h3>
            <div className={`vl-footer-social ${offcanvas_social}`}>
              <ul>
                <li>
                  <Link href="#">
                    <i className="fa-brands fa-facebook-f" />
                  </Link>
                </li>
                <li>
                  <Link href="#">
                    <i className="fa-brands fa-linkedin-in" />
                  </Link>
                </li>
                <li>
                  <Link href="https://www.instagram.com/cosmodentofacial/">
                    <i className="fa-brands fa-instagram" />
                  </Link>
                </li>
                <li>
                  <Link href="#">
                    <i className="fa-brands fa-youtube" />
                  </Link>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
