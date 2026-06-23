import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [students, setStudents] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8000/api/students")
      .then(res => setStudents(res.data));
  }, []);

  return (
    <>
      <h1>React Student Marks</h1>

      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Mark</th>
          </tr>
        </thead>

        <tbody>
          {
            students.map(s => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.mark}</td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </>
  );
}

export default App;