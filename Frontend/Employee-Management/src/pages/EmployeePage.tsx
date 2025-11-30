import { useEffect, useState } from "react";

const API_URL = "http://localhost:3000/api/employees";

interface Employee {
  Id: number;
  FullName: string;
  Department: string;
  Salary: string;
}

export const EmployeePage = () => {
  const [employeeData, setEmployeeData] = useState<Employee[]>([]);
  const [fullName, setFullName] = useState<string>("");
  const [department, setDepartment] = useState<string>("");
  const [salary, setSalary] = useState<number>(0);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editedFullName, setEditedFullName] = useState<string>("");
  const [editedDepartment, setEditedDepartment] = useState<string>("");
  const [editedSalary, setEditedSalary] = useState<number>(0);

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchEmployeeData = async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error("Failed to fetch employee data");
      }

      const data = await response.json();
      setEmployeeData(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployeeData();
  }, []);

  const addEmployee = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const newEmployee = {
        FullName: fullName,
        Department: department,
        Salary: salary,
      };
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newEmployee),
      });
      if (!response.ok) {
        throw new Error("Failed to add employee");
      }
      setFullName("");
      setDepartment("");
      setSalary(0);
      fetchEmployeeData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const startEditEmployee = (emp: Employee) => {
    // Implementation for starting edit (not implemented in this snippet)
    setEditingId(emp.Id);
    setEditedFullName(emp.FullName);
    setEditedDepartment(emp.Department);
    setEditedSalary(Number(emp.Salary));
  };

  const saveEditedEmployee = async () => {
    // Implementation for saving edited employee (not implemented in this snippet)
    if (editingId === null) return;
    try {
      const updatedEmployee = {
        FullName: editedFullName,
        Department: editedDepartment,
        Salary: editedSalary,
      };
      const response = await fetch(`${API_URL}/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedEmployee),
      });
      if (!response.ok) {
        throw new Error("Failed to update employee");
      }
      setEditingId(null);
      fetchEmployeeData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const deleteEmployee = async (id: number) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error("Failed to delete employee");
      }
      fetchEmployeeData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }
  if (error) {
    return <div>Error: {error}</div>;
  }
  if (!employeeData) {
    return <div>No employee data found.</div>;
  }
  return (
    <div style={{ padding: 20, maxWidth: 800, margin: "auto" }}>
      <h1>Employee Page</h1>

      <form onSubmit={addEmployee} style={{ marginBottom: 20 }}>
        <div>
          <label>Full Name:</label>
          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
          {""}

          <label>Department:</label>
          <input
            type="text"
            placeholder="Department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            required
          />

          <label>Salary:</label>
          <input
            type="number"
            placeholder="Salary"
            value={salary}
            onChange={(e) => setSalary(Number(e.target.value))}
            required
          />

          <button type="submit">Add Employee</button>
        </div>
      </form>

      <table border={1} cellPadding={10} width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>FullName</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employeeData.map((emp) => (
            <tr key={emp.Id}>
              {editingId === emp.Id ? (
                <>
                  <td>{emp.Id}</td>
                  <td>
                    <input
                      type="text"
                      value={editedFullName}
                      onChange={(e) => setEditedFullName(e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={editedDepartment}
                      onChange={(e) => setEditedDepartment(e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="number"
                      value={editedSalary}
                      onChange={(e) => setEditedSalary(Number(e.target.value))}
                    />
                  </td>
                  <td>
                    <button onClick={saveEditedEmployee}>Save</button>
                    <button onClick={() => setEditingId(null)}>Cancel</button>
                  </td>
                </>
              ) : (
                <>
                  <td>{emp.Id}</td>
                  <td>{emp.FullName}</td>
                  <td>{emp.Department}</td>
                  <td>{emp.Salary}</td>
                  <td>
                    <button onClick={() => startEditEmployee(emp)}>Edit</button>
                    <button onClick={() => deleteEmployee(emp.Id)}>
                      Delete
                    </button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
