"use client";

import { useState } from "react";
import { orthoFaqs } from "./orthoFaqs";

export default function Section5() {
    const [openIndex, setOpenIndex] = useState(-1);

    return (
        <>
            {/*================= Orthodontics FAQ start =================*/}
            <section className="ortho-faq-section">
                <div className="container">
                    <span className="ortho-eyebrow-tag ortho-eyebrow-center">FAQs</span>
                    <h2 className="ortho-block-title ortho-faq-title">Frequently Asked Questions</h2>
                    <div className="ortho-faq-list">
                        {orthoFaqs.map((faq, index) => {
                            const isOpen = openIndex === index;
                            return (
                                <div className={`ortho-faq-item ${isOpen ? "ortho-faq-item-open" : ""}`} key={faq.question}>
                                    <button
                                        type="button"
                                        className="ortho-faq-question"
                                        aria-expanded={isOpen}
                                        onClick={() => setOpenIndex(isOpen ? -1 : index)}
                                    >
                                        {faq.question}
                                        <i className="fas fa-chevron-down ortho-faq-chevron"></i>
                                    </button>
                                    <div className="ortho-faq-answer-wrap" style={{ maxHeight: isOpen ? "300px" : "0px" }}>
                                        <p className="ortho-faq-answer">{faq.answer}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
            {/*================= Orthodontics FAQ End =================*/}
        </>
    );
}
