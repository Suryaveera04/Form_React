import React, { useState } from "react";
import "./App.css";
import * as Yup from "yup";

function App() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    contact: "",
    gender: "",
    birthDate: "",
    college: "",
    department: "",
    resume: null,
    url: "",
    about: ""
  });

  const [errors, setErrors] = useState({});

  const validationSchema = Yup.object({
    firstName: Yup.string().required("First Name is Required"),
    lastName: Yup.string().required("Last Name is Required"),
    email: Yup.string().email("Invalid email format").required("Email is Required"),
    contact: Yup.string().matches(/^\d{10}$/, "Phone Number must be 10 digits").required(),
    gender: Yup.string().required("Gender is required"),
    college: Yup.string().required("College Name is required"),
    department: Yup.string().required("Department is required"),
    about: Yup.string().max(500, "About section cannot exceed 500 characters"),
    birthDate: Yup.date().required("Date of birth is required"),
  });

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "file" ? files[0] : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await validationSchema.validate(formData, { abortEarly: false });
      alert("Form submitted successfully!");
      console.log(formData);
    } catch (err) {
      const formattedErrors = {};
      err.inner.forEach((error) => {
        formattedErrors[error.path] = error.message;
      });
      setErrors(formattedErrors);
    }
  };

  return (
    <div className="container">
      <h1>Form In React</h1>
      <form onSubmit={handleSubmit}>
        <label>First Name*</label>
        <input
          type="text"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
          placeholder="Enter First Name"
        />
        <p>{errors.firstName}</p>

        <label>Last Name*</label>
        <input
          type="text"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
          placeholder="Enter Last Name"
        />
        <p>{errors.lastName}</p>

        <label>Email*</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter Email"
        />
        <p>{errors.email}</p>

        <label>Contact Number*</label>
        <input
          type="text"
          name="contact"
          value={formData.contact}
          onChange={handleChange}
          placeholder="Enter Contact Number"
        />
        <p>{errors.contact}</p>

        <label>Gender</label>
        <div>
          <input type="radio" name="gender" value="Male" onChange={handleChange} /> Male
          <input type="radio" name="gender" value="Female" onChange={handleChange} /> Female
          <input type="radio" name="gender" value="Other" onChange={handleChange} /> Other
        </div>
        <p>{errors.gender}</p>

        <label>Date of Birth:</label>
        <input
          type="date"
          name="birthDate"
          value={formData.birthDate}
          onChange={handleChange}
        />
        <p>{errors.birthDate}</p>

        <label>College Name:</label>
        <input
          type="text"
          name="college"
          value={formData.college}
          onChange={handleChange}
          placeholder="Enter your college name"
        />
        <p>{errors.college}</p>

        <label>Department*</label>
        <select name="department" value={formData.department} onChange={handleChange}>
          <option value="">Select Department</option>
          <option value="CSE-Networks">CSE-Networks</option>
          <option value="CSE-AIML">CSE-AIML</option>
          <option value="CSE-DS">CSE-DS</option>
          <option value="CSE-CS">CSE-CS</option>
          <option value="ECE">ECE</option>
          <option value="EEE">EEE</option>
          <option value="MECH">MECH</option>
          <option value="CIVIL">CIVIL</option>
          <option value="IT">IT</option>
        </select>
        <p>{errors.department}</p>

        <label>Resume</label>
        <input type="file" name="resume" onChange={handleChange} />

        <label>Portfolio URL</label>
        <input
          type="url"
          name="url"
          value={formData.url}
          onChange={handleChange}
          placeholder="Enter Your Portfolio URL"
        />

        <label>About</label>
        <textarea
          name="about"
          value={formData.about}
          onChange={handleChange}
          placeholder="Enter your description"
          rows="5"
        ></textarea>
        <p>{errors.about}</p>

        <button type="reset">Reset</button>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;