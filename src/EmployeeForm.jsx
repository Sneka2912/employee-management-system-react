import { useState } from "react";

export default function EmployeeForm({ addEmployee }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");

  function submitForm() {

    if (!name || !email || !department) {
      alert("Fill all fields");
      return;
    }

    addEmployee(name, email, department);

    setName("");
    setEmail("");
    setDepartment("");
  }

  return (
    <div>

      <h2>Add Employee</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Department"
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      />

      <br /><br />

      <button onClick={submitForm}>
        Add Employee
      </button>

    </div>
  );
}