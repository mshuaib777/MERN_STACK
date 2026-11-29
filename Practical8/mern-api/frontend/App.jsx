// c. Fetch Data from API in React
import { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/students")
      .then((response) => {
        setStudents(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div>
      <h2>Student List</h2>

      <ul>
        {students.map((student) => (
          <li key={student._id}>
            {student.name} - {student.course}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;