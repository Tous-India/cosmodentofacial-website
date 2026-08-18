"use client";

import { useState } from "react";

type Status = { ok: boolean; msg: string };

export default function Section1() {
  const [status, setStatus] = useState<Status | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      message: String(formData.get("message") || ""),
    };

    // simple client-side checks
    if (!payload.name || !payload.email || !payload.message) {
      setLoading(false);
      setStatus({ ok: false, msg: "Please fill name, email, and message." });
      return;
    }

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = (await res.json()) as Status;

    setLoading(false);
    setStatus(data);
    if (data.ok) form.reset();
  }

  return (

    // <section className="contactSec mx-auto w-full max-w-2xl rounded-2xl border bg-white p-6 shadow-sm">
    //   {/* <h4>Contact Us</h4>
    //   <nav className="breadcrumb" aria-label="Breadcrumb">
        
    //     <ul className="d-flex items-center gap-2 text-sm text-gray-600">
    //       <a href="/">Home</a>
    //       <i className="fa fa-angle-right"></i>
    //       <a href="#">Contact Us</a>
    //     </ul>
    //   </nav> */}
    //   <div className="row contactRow">
    //     <div className="col">
    //       <img src="/assets/img/contact/contact-form.webp" alt="contact" />
    //     </div>
    //     <div className="col vl-about-content-box">
    //       <h2 className="title text-anime-style-3">Contact Us</h2>
    //   <p className="mt-1">
    //     We’ll get back to you within 24 hours.
    //   </p>

    //   <form onSubmit={onSubmit} className="contact-form mt-6 grid gap-4">
    //     <div>
    //       <label className="mb-1 block text-sm font-medium">Name*</label>
    //       <input
    //         name="name"
    //         type="text"
    //         required
    //         className="w-full rounded-lg border px-3 py-2 outline-none focus:ring"
    //         placeholder="Your full name"
    //       />
    //     </div>

    //     <div className="grid gap-4 sm:grid-cols-2">
    //       <div>
    //         <label className="mb-1 block text-sm font-medium">Email*</label>
    //         <input
    //           name="email"
    //           type="email"
    //           required
    //           className="w-full rounded-lg border px-3 py-2 outline-none focus:ring"
    //           placeholder="you@example.com"
    //         />
    //       </div>
    //       <div>
    //         <label className="mb-1 block text-sm font-medium">Phone*</label>
    //         <input
    //           name="phone"
    //           type="tel"
    //           required
    //           className="w-full rounded-lg border px-3 py-2 outline-none focus:ring"
    //           placeholder="+91 98XXXXXXX"
    //         />
    //       </div>
    //     </div>
    //     <div>
    //       <label className="mb-1 block text-sm font-medium">Message*</label>
    //       <textarea
    //         name="message"
    //         required
    //         rows={5}
    //         className="message w-full rounded-lg border px-3 py-2 outline-none focus:ring"
    //         placeholder="Tell us a bit about your query…"
    //       />
    //     </div>

    //     <button
    //       type="submit"
    //       disabled={loading}
    //       className="enquire-btn mt-20"
    //     >
    //       {loading ? "Sending…" : "Send message"}
    //     </button>

    //     {status && (
    //       <p
    //         className={`text-sm ${status.ok ? "text-green-600" : "text-red-600"
    //           }`}
    //       >
    //         {status.msg}
    //       </p>
    //     )}
    //   </form>
    //     </div>
        
    //   </div>
    // </section>

    <section className="vl-contact-inner pt-100">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 mb-30">
                            <div className="vl-contact-form-iner">
                                <h4 className="title">Send Us A Message</h4>
                                <p className="para pt-16 pb-22">We’ll get back to you within 24 hours.</p>
                                <form action="#">
                                    <div className="vl-conatct-iner-form">
                                        <div className="row">
                                            <div className="col-lg-6">
                                                <input className="mb-20" type="text" placeholder="First Name" />
                                            </div>
                                            <div className="col-lg-6">
                                                <input className="mb-20" type="number" placeholder="Phone Number" />
                                            </div>
                                            <div className="col-lg-6">
                                                <input className="mb-20" name="email" type="email" placeholder="Email Address" />
                                            </div>
                                            <div className="col-lg-6">
                                                <input className="mb-20" type="date" placeholder="Date" />
                                            </div>
                                            <div className="col-lg-12">
                                                <textarea name="msg" id="msg" placeholder="Message" defaultValue={""} />
                                            </div>
                                            <div className="col-lg-12">
                                                <div className="vl-cmt-btn mt-24 enquire-btn">
                                                    <a className="">Enquire Now</a>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                        <div className="col-lg-6 mb-30">
                            <div className="vl-con-thum-iner ml-30">
                                <img className="w-100 br-8" src="/assets/img/contact/contact-form.webp" alt="contact-img" />
                            </div>
                        </div>
                    </div>
            <div className="row mt-18 pb-10">
                        {/* <div className="col-lg-4 col-md-6 mb-30">
                            <div className="vl-contact-iner-icon-box">
                                <div className="icon">
                                    <span>
                                        <img src="assets/img/icons/vl-contact-ic-iner1.1.svg" alt="" />
                                    </span>
                                </div>
                                <div className="content">
                                    <h5 className="title">Contact us</h5>
                                    <a href="#">
                                        8708 Technology Forest Pl Suite <br /> 125 -G, The Woodlands, TX 77381
                                    </a>
                                </div>
                            </div>
                        </div> */}
                        <div className="col-lg-4 col-md-6 mb-30">
                            <div className="vl-contact-iner-icon-box">
                                <div className="icon">
                                    <span>
                                        <img src="assets/img/icons/vl-contact-ic-iner1.2.svg" alt="" />
                                    </span>
                                </div>
                                <div className="content">
                                    
                                    <h5 className="title "><i className="fas fa-phone"> </i> Call or text</h5>
                                    <a className="" href="tel:91 8684900999">+91 8684900999</a> <br />
                                    {/* <a href="tel:1234567890">123-456-7890</a> */}
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 mb-30">
                            <div className="vl-contact-iner-icon-box">
                                <div className="icon">
                                    <span>
                                        <img src="assets/img/icons/vl-contact-ic-iner1.3.svg" alt="" />
                                    </span>
                                </div>
                                <div className="content">
                                    
                                    <h5 className="title"><i className="fa-regular fa-envelope"> </i> Email us today</h5>
                                    <a className="text-center" href="mailto:cosmodentofacial@gmail.com">cosmodentofacial@gmail.com</a>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6 mb-30">
                            <div className="vl-contact-iner-icon-box">
                                <div className="icon">
                                    <span>
                                        <img src="assets/img/icons/vl-contact-ic-iner1.3.svg" alt="" />
                                    </span>
                                </div>
                                <div className="content">
                                    
                                    <h5 className="title"><i className="fas fa-map-marker-alt"> </i> Visit Us At</h5>
                                    <a className="text-center">Sonipat, Haryana</a>
                                </div>
                            </div>
                        </div>
                    </div>
            </div>
            {/* map start 
            <div className="vl-map-area pb-100">
                <div className="container">
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387193.05051518494!2d-74.30915526394072!3d40.69719336604221!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sbd!4v1739716009465!5m2!1sen!2sbd" className="vl-maps" />
                </div>
            </div>*/}
            </section>
            

    
  );
}
