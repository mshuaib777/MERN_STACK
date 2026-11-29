import { useState } from "react";
import axios from "axios";

const App = () => {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  const saveStudent = () => {
    axios
      .post("http://localhost:5000/students", {
        name,
        course
      })
      .then(() => {
        alert("Student Added");
      });
  };

  return (
    <div>
      <h2>Add Student</h2>

      <input
        type="text"
        placeholder="Enter Name"
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Enter Course"
        onChange={(e) => setCourse(e.target.value)}
      />

      <br /><br />

      <button onClick={saveStudent}>
        Save
      </button>
    </div>
  );
};

export default App;