"use client";
import Link from "next/link";

export default function MainMenu() {
    return (
        <ul className="main-menu">
            <li className="has-dropdown">
                <Link href="/">
                    Home

                </Link>

            </li>
            <li className="has-dropdown">
                <Link href="/about">
                    About
                </Link>
            </li>
            <li>
                <Link href="">Laser Dentistry Courses
                    <span>
                        <i className="fa-regular fa-angle-down" />
                    </span>
                </Link>
                <ul className="sub-menu">
                    <li>
                        <Link href="/upcoming-workshop">Workshop</Link>
                    </li>
                    <li>
                        <Link href="#">Courses <span>
                            <i className="fa-regular fa-angle-down" />
                        </span></Link>
                        <ul className="sub-menu">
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
                    {/* <li>
                        <Link href="/join-cdf">Join CDF</Link>
                    </li>
                    <li>
                        <Link href="/laser-safety-program">Laser Safety Program</Link>
                    </li> */}

                    {/* <li>
                        <Link href="/brochure-pricing">Brochure & Pricing</Link>
                    </li> */}
                    <li>
                        <Link href="/laser-masterclass">Masterclass</Link>
                    </li>
                    {/* <li>
                        <Link href="/schedule-program">Schedule/Program</Link>
                    </li> */}
                </ul>
            </li>
            {/* <li className="has-dropdown">
                <Link href="#">
                    Events
                    
                </Link>
                
            </li> */}
            {/* <li className="has-dropdown">
                <Link href="#">
                    Resources
                    <span>
                        <i className="fa-regular fa-angle-down" />
                    </span>
                </Link>
                <ul className="sub-menu">
                    <li>
                        <Link href="/blog">Blog</Link>
                    </li>
                    <li>
                        <Link href="#"></Link>
                    </li>

                </ul>
            </li> */}
            {/* <li>
                <Link href="/general-dentistry">General Dentistry</Link>
            </li> */}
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
            {/* <li>
                <Link href="">Courses
                    <span>
                        <i className="fa-regular fa-angle-down" />
                    </span>
                </Link>
                <ul className="sub-menu">
                    <li>
                        <Link href="/about">Master Class</Link>
                    </li>
                    <li>
                        <Link href="#">Shadow Class</Link>
                    </li>
                </ul>
            </li> 
            <li className="has-dropdown">
                <Link href="#">
                    Events
                    
                </Link>
                
            </li>
            <li className="has-dropdown">
                <Link href="#">
                    Resources
                    <span>
                        <i className="fa-regular fa-angle-down" />
                    </span>
                </Link>
                <ul className="sub-menu">
                    <li>
                        <Link href="#">Blog</Link>
                    </li>
                    <li>
                        <Link href="#"></Link>
                    </li>
                    
                </ul>
            </li>
            <li>
                <Link href="#">Contact</Link>
            </li>*/}
        </ul>
    );
}
