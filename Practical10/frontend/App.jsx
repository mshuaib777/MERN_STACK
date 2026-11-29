import { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [users, setUsers] = useState([]);

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [editId, setEditId] = useState(null);

  const loadUsers = () => {
    axios.get("http://localhost:5000/users").then((response) => {
      setUsers(response.data);
    });
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const saveUser = () => {
    // Form Validation
    if (name.trim() === "") {
      alert("Enter Name");
      return;
    }

    if (email.trim() === "") {
      alert("Enter Email");
      return;
    }

    if (editId === null) {
      axios
        .post("http://localhost:5000/users", {
          name,
          email,
        })
        .then(() => {
          alert("User Added");
          loadUsers();
        });
    } else {
      axios
        .put(`http://localhost:5000/users/${editId}`, {
          name,
          email,
        })
        .then(() => {
          alert("User Updated");

          setEditId(null);

          loadUsers();
        });
    }

    setName("");
    setEmail("");
  };

  const editUser = (user) => {
    setEditId(user._id);

    setName(user.name);

    setEmail(user.email);
  };

  const deleteUser = (id) => {
    axios.delete(`http://localhost:5000/users/${id}`).then(() => {
      alert("User Deleted");

      loadUsers();
    });
  };

  return (
    <div>
      <h1>User Management System</h1>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />
      <br />

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br />
      <br />

      <button onClick={saveUser}>{editId ? "Update User" : "Add User"}</button>

      <hr />

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Edit</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              <td>{user.name}</td>

              <td>{user.email}</td>

              <td>
                <button onClick={() => editUser(user)}>Edit</button>
              </td>

              <td>
                <button onClick={() => deleteUser(user._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default App;
