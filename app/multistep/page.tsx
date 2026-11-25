
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

interface FormData {
  name: string;
  email: string;
  phone: string;
  country: string;
  skills: string[];
}

export default function MultiStepForm() {
  const [step, setStep] = useState(1);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    console.log("Final Form Data:", data);
  };

  return (
    <main>
      <h1>MultiStep Form</h1>

      <h3>Step {step} of 3</h3>

      <form onSubmit={handleSubmit(onSubmit)}>

        {/* STEP 1 */}
        {step === 1 && (
          <div>
            <h2>Personal Information</h2>

            <label>Name</label>
            <input
              type="text"
              placeholder="Enter name"
              {...register("name", {
                required: "Name is required",
              })}
            />
            {errors.name && <p>{errors.name.message}</p>}

            <br />

            <label>Email</label>
            <input
              type="email"
              placeholder="Enter email"
              {...register("email", {
                required: "Email is required",
              })}
            />
            {errors.email && <p>{errors.email.message}</p>}

            <br />

            <button
              type="button"
              onClick={() => setStep(2)}
            >
              Next
            </button>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div>
            <h2>Additional Details</h2>

            <label>Phone</label>
            <input
              type="tel"
              placeholder="Enter phone"
              {...register("phone")}
            />

            <br />

            <label>Country</label>
            <select {...register("country")}>
              <option value="">Select Country</option>
              <option value="Pakistan">Pakistan</option>
              <option value="India">India</option>
              <option value="USA">USA</option>
            </select>

            <br />

            <button
              type="button"
              onClick={() => setStep(1)}
            >
              Previous
            </button>

            <button
              type="button"
              onClick={() => setStep(3)}
            >
              Next
            </button>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div>
            <h2>Review & Submit</h2>

            <p>Check your information before submitting.</p>

            <button
              type="button"
              onClick={() => setStep(2)}
            >
              Previous
            </button>

            <button type="submit">
              Submit
            </button>
          </div>
        )}

      </form>
    </main>
  );
}
