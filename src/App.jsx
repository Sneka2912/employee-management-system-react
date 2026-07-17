import { useState } from "react";
import Navbar from "./Navbar";
import EmployeeForm from "./EmployeeForm";
import EmployeeTable from "./EmployeeTable";
import SearchBar from "./SearchBar";

function App() {

  const [employees, setEmployees] = useState([
    {
      id: 101,
      name: "John",
      email: "john@gmail.com",
      department: "HR"
    },
    {
      id: 102,
      name: "Alice",
      email: "alice@gmail.com",
      department: "IT"
    },
    {
      id: 103,
      name: "Robert",
      email: "robert@gmail.com",
      department: "Finance"
    }
  ]);

  const [search, setSearch] = useState("");

  function addEmployee(name, email, department) {

    const newEmployee = {
      id: employees.length + 101,
      name,
      email,
      department
    };

    setEmployees([...employees, newEmployee]);

  }

  function deleteEmployee(id) {

    setEmployees(
      employees.filter((emp) => emp.id !== id)
    );

  }
  function editEmployee(id) {

  const newName = prompt("Enter new employee name");

  if (!newName) return;

  const updatedEmployees = employees.map((emp) =>

    emp.id === id
      ? { ...emp, name: newName }
      : emp

  );

  setEmployees(updatedEmployees);

}

  const filteredEmployees = employees.filter((emp) =>
    emp.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>

      <Navbar />

      <div style={{ padding: "30px" }}>

        <EmployeeForm addEmployee={addEmployee} />

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <EmployeeTable
  employees={filteredEmployees}
  deleteEmployee={deleteEmployee}
  editEmployee={editEmployee}
/>

      </div>

    </div>
  );
}

export default App;