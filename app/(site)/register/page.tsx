"use client";

import { useState } from "react";

export default function RegisterForm() {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    phone: "",
    course: "",
    qualification: "",
    experience: "",
    notes: ""
  });

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = (e: any) => {
    e.preventDefault();
    console.log("Final Data:", formData);
    alert("Registration Submitted!");
  };

  return (
    <section className="multiStepForm container">
      <h2 className="text-center mb-20">Course Registration</h2>

      {/* Progress Bar */}
      <div className="progressbar">
        <div className={step >= 1 ? "active" : ""}>Step 1</div>
        <div className={step >= 2 ? "active" : ""}>Step 2</div>
        <div className={step >= 3 ? "active" : ""}>Step 3</div>
      </div>

      <form onSubmit={handleSubmit} className="formBox">

        {/* ---------------- STEP 1 ---------------- */}
        {step === 1 && (
          <div className="step">
            <h4>Personal Information</h4>

            <div className="formGroup">
              <label>Full Name *</label>
              <input type="text" name="fullname" required onChange={handleChange} />
            </div>

            <div className="formGroup">
              <label>Email *</label>
              <input type="email" name="email" required onChange={handleChange} />
            </div>

            <div className="formGroup">
              <label>Phone *</label>
              <input type="tel" name="phone" required onChange={handleChange} />
            </div>

            <button type="button" className="nextBtn" onClick={nextStep}>
              Next →
            </button>
          </div>
        )}

        {/* ---------------- STEP 2 ---------------- */}
        {step === 2 && (
          <div className="step">
            <h4>Course Details</h4>

            <div className="formGroup">
              <label>Select Course *</label>
              <select name="course" required onChange={handleChange}>
                <option value="">-- Select Course --</option>
                <option value="Level 0">Level 0</option>
                <option value="Level 1">Level 1</option>
                <option value="Level 2">Level 2</option>
                <option value="Level 2">Level 3</option>
                <option value="Level 2">Level 4</option>
                <option value="Level 2">Laser Dentistry</option>
                <option value="Level 2">Implantology</option>
                <option value="Laser Safety">Laser Safety Program</option>
              </select>
            </div>

            <div className="formGroup">
              <label>Qualification *</label>
              <input type="text" name="qualification" required onChange={handleChange} />
            </div>

            <div className="formGroup">
              <label>Experience (Years)</label>
              <input type="number" name="experience" onChange={handleChange} />
            </div>

            <button type="button" className="prevBtn" onClick={prevStep}>
              ← Back
            </button>
            <button type="button" className="nextBtn" onClick={nextStep}>
              Next →
            </button>
          </div>
        )}

        {/* ---------------- STEP 3 ---------------- */}
        {step === 3 && (
          <div className="step">
            <h4>Additional Notes</h4>

            <div className="formGroup">
              <label>Any Comments (Optional)</label>
              <textarea name="notes" onChange={handleChange}></textarea>
            </div>

            <button type="button" className="prevBtn" onClick={prevStep}>
              ← Back
            </button>
            <button type="submit" className="submitBtn">
              Submit Registration ✓
            </button>
          </div>
        )}

      </form>
    </section>
  );
}
