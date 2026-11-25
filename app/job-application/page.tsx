"use client";
import { useForm } from "react-hook-form";

interface JobFormData {
  fullName: string;
  email: string;
  phone: string;
  position: string;
  resume: FileList;
  coverLetter: string;
}

export default function JobApplication() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<JobFormData>();

  const onSubmit = (data: JobFormData) => {
    console.log("Job Application:", data);
  };

  return (
    <main>
      <h1>Job Application Form</h1>

      <form onSubmit={handleSubmit(onSubmit)}>

        
        <div>
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            {...register("fullName", {
              required: "Name is required",
              minLength: {
                value: 3,
                message: "Name must be at least 3 characters",
              },
            })}
          />

          {errors.fullName && (
            <p style={{ color: "red" }}>
              {errors.fullName.message}
            </p>
          )}
        </div>

       
        <div>
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email",
              },
            })}
          />

          {errors.email && (
            <p style={{ color: "red" }}>
              {errors.email.message}
            </p>
          )}
        </div>

       
        <div>
          <label>Phone</label>
          <input
            type="tel"
            placeholder="Enter phone number"
            {...register("phone", {
              required: "Phone number is required",
              minLength: {
                value: 10,
                message: "Enter at least 10 characters",
              },
            })}
          />

          {errors.phone && (
            <p style={{ color: "red" }}>
              {errors.phone.message}
            </p>
          )}
        </div>

       
        <div>
          <label>Job Position</label>
          <select
            {...register("position", {
              required: "Please select a job position",
            })}
          >
            <option value="">Select Position</option>
            <option value="Frontend Developer">
              Frontend Developer
            </option>
            <option value="Backend Developer">
              Backend Developer
            </option>
            <option value="Full Stack Developer">
              Full Stack Developer
            </option>
            <option value="UI/UX Designer">
              UI/UX Designer
            </option>
          </select>

          {errors.position && (
            <p style={{ color: "red" }}>
              {errors.position.message}
            </p>
          )}
        </div>

       
        <div>
          <label>Upload Resume</label>
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            {...register("resume", {
              required: "Please upload your resume",
            })}
          />

          {errors.resume && (
            <p style={{ color: "red" }}>
              {errors.resume.message}
            </p>
          )}
        </div>

      
        <div>
          <label>Cover Letter</label>
          <textarea
            placeholder="Write your cover letter"
            {...register("coverLetter", {
              required: "Cover letter is required",
              minLength: {
                value: 20,
                message: "Write at least 20 characters",
              },
            })}
          />

          {errors.coverLetter && (
            <p style={{ color: "red" }}>
              {errors.coverLetter.message}
            </p>
          )}
        </div>

        <button type="submit">
          Submit Application
        </button>

      </form>
    </main>
  );
}
