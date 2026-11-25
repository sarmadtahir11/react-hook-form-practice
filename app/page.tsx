
"use client";

import { useForm } from "react-hook-form";

interface FormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  gender: string;
  skills: string[];
  country: string;
}

export default function Home() {
  const {
    register,
    handleSubmit,
    watch,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      skills: [],
    },
  });

  const onSubmit = (data: FormData) => {
    if (!data.skills || data.skills.length === 0) {
      setError("skills", {
        type: "required",
        message: "Please select at least one skill",
      });
      return;
    }

    clearErrors("skills");

    console.log("Form Submitted:", data);
  };

  const onError = (formErrors: typeof errors) => {
    console.log("Validation Errors:", formErrors);
  };

  return (
    <main>
      <h1>Registration Form</h1>

      <form
        noValidate
        onSubmit={handleSubmit(onSubmit, onError)}
      >

        {/* Name */}
        <div>
          <label>Name</label>

          <input
            type="text"
            placeholder="Enter your name"
            {...register("name", {
              required: "Name is required",
            })}
          />

          {errors.name && (
            <p style={{ color: "red" }}>
              {errors.name.message}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label>Email</label>

          <input
            type="email"
            placeholder="Enter your email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Please enter a valid email",
              },
            })}
          />

          {errors.email && (
            <p style={{ color: "red" }}>
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password */}
        <div>
          <label>Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 8,
                message: "Password must be at least 8 characters",
              },
            })}
          />

          {errors.password && (
            <p style={{ color: "red" }}>
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Confirm Password */}
        <div>
          <label>Confirm Password</label>

          <input
            type="password"
            placeholder="Confirm your password"
            {...register("confirmPassword", {
              required: "Please confirm your password",
              validate: (value) =>
                value === watch("password") ||
                "Passwords do not match",
            })}
          />

          {errors.confirmPassword && (
            <p style={{ color: "red" }}>
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {/* Gender */}
        <div>
          <label>Gender</label>

          {(["Male", "Female", "Other"] as const).map(
            (gender) => (
              <div key={gender}>
                <input
                  type="radio"
                  value={gender}
                  {...register("gender", {
                    required: "Please select your gender",
                  })}
                />
                <label>{gender}</label>
              </div>
            )
          )}

          {errors.gender && (
            <p style={{ color: "red" }}>
              {errors.gender.message}
            </p>
          )}
        </div>

        {/* Skills */}
        <div>
          <label>Skills</label>

          {(
            ["HTML", "CSS", "JavaScript", "React", "Next.js"] as const
          ).map((skill) => (
            <div key={skill}>
              <input
                type="checkbox"
                value={skill}
                {...register("skills")}
                onChange={() => clearErrors("skills")}
              />
              <label>{skill}</label>
            </div>
          ))}

          {errors.skills && (
            <p style={{ color: "red" }}>
              {errors.skills.message}
            </p>
          )}
        </div>


<div>
  <label>Country</label>

  <select
    {...register("country", {
      required: "Please select your country",
    })}
  >
    <option value="">Select your country</option>
    <option value="Pakistan">Pakistan</option>
    <option value="India">India</option>
    <option value="USA">USA</option>
    <option value="UK">UK</option>
    <option value="Canada">Canada</option>
  </select>

  {errors.country && (
    <p style={{ color: "red" }}>
      {errors.country.message}
    </p>
  )}
</div>



        <button type="submit">
          Register
        </button>

      </form>
    </main>
  );
}
