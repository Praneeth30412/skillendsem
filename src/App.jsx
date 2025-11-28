import React, { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [rating, setRating] = useState("");
  const [comments, setComments] = useState("");
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    // Validation
    if (!name || !course || !rating || !comments || !file) {
      alert("Please fill all fields and upload a file!");
      return;
    }

    // Logging to console
    console.log("Name:", name);
    console.log("Course:", course);
    console.log("Rating:", rating);
    console.log("Comments:", comments);
    console.log("File:", file);

    setMessage("Feedback submitted successfully!");
  };

  return (
    <div style={{ width: "350px", margin: "20px auto", fontFamily: "Arial" }}>
      <h3>Student Feedback Form</h3>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ width: "100%", marginBottom: 10, padding: 8 }}
      />

      <input
        type="text"
        placeholder="Enter Course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
        style={{ width: "100%", marginBottom: 10, padding: 8 }}
      />

      <select
        value={rating}
        onChange={(e) => setRating(e.target.value)}
        style={{ width: "100%", marginBottom: 10, padding: 8 }}
      >
        <option value="">Select Rating</option>
        <option>1</option>
        <option>2</option>
        <option>3</option>
        <option>4</option>
        <option>5</option>
      </select>

      <textarea
        rows={4}
        placeholder="Enter Comments"
        value={comments}
        onChange={(e) => setComments(e.target.value)}
        style={{ width: "100%", marginBottom: 10, padding: 8 }}
      />

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        style={{ width: "100%", marginBottom: 10 }}
      />

      <button
        onClick={handleSubmit}
        style={{
          padding: "10px",
          width: "100%",
          background: "#4CAF50",
          color: "white",
          border: "none",
        }}
      >
        Submit
      </button>

      <p style={{ color: "green", marginTop: 10, fontWeight: "bold" }}>
        {message}
      </p>
    </div>
  );
}

export default App;
