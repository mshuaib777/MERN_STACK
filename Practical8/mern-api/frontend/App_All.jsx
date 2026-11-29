import { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  // Load all students
  const getStudents = () => {
    axios
      .get("http://localhost:5000/all-students")
      .then((response) => {
        setStudents(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  useEffect(() => {
    getStudents();
  }, []);

  // Add Student
  const addStudent = () => {
    axios
      .post("http://localhost:5000/add-student", {
        name,
        course,
      })
      .then((response) => {
        alert(response.data.message);

        setName("");
        setCourse("");

        getStudents();
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>MERN Student Management</h1>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="Enter Course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />

      <br />
      <br />

      <button onClick={addStudent}>Add Student</button>

      <hr />

      <h2>Student List</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Course</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student._id}>
              <td>{student.name}</td>
              <td>{student.course}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default App;