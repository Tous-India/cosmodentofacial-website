import Link from "next/link";

export default function Section1() {
    return (
        <>

            <section className="cdf-certification-programSec4">
                <div className="container">
                    <h3 className="text-center">Course Registration</h3>
                    <p className="text-center">
                        Once registered, access to Part 1: “Self-Paced Online Digital Learning” will be granted.
                        <br /> NOTE: Part 1 must be completed prior to Part 2: “In-Person Hands-On.”
                    </p>

                    {/* Button Section */}
                    <div className="enquire-btn text-center mt-4">
                        <a href="#">
                            Enroll Today
                        </a>
                    </div>

                </div>
            </section>

        </>
    );
}
