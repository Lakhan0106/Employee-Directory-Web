import React, { useEffect, useState } from 'react';
import { Button, Col, Container, Row, Table, Card } from 'react-bootstrap';
import './dashboard.css'; // (We’ll add a few custom styles here)
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/employee");
        const data = await response.json();
        setEmployees(data);
      } catch (error) {
        console.error("Error Fetching Employees: ", error.message);
      }
    };
    fetchEmployees();
  }, []);

  const handleDelete = async (employeeId) => {
    try {
        const response = await fetch(`http://localhost:8080/api/employee/${employeeId}`, {
            method: "DELETE",
        });

        if (response.ok) {
            setEmployees((PrevEmployees) =>
                PrevEmployees.filter((employee) => employee.id !== employeeId)
            );
        }

        console.log(`Employee with ID ${employeeId} deleted successfully`);
    } catch (error) {
        console.error("Error deleting employee:", error.message);
    }
  }

  const handleUpdate = (employeeId)=>{
    navigate(`/employee/${employeeId}`);
  }

  return (
    <Container className='dashboard-container'>
      <Row className="justify-content-center mb-4">
        <Col md={8}>
          <h1 className="text-center dashboard-title">📋 Employee Directory</h1>
          <p className="text-center text-muted">Manage and view your organization’s employee data.</p>
        </Col>
      </Row>
      <Row className="justify-content-center">
        <Col>
          <Card className="shadow-sm">
            <Card.Body>
              <Table className="custom-table" responsive hover>
                <thead>
                  <tr>
                    <th>👤 Name</th>
                    <th>📧 Email</th>
                    <th>📱 Phone</th>
                    <th>🏢 Department</th>
                    <th>⚙️ Action</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map((employee) => (
                    <tr key={employee.id}>
                      <td>{employee.name}</td>
                      <td>{employee.email}</td>
                      <td>{employee.phone}</td>
                      <td>{employee.department}</td>
                      <td>
                        <Button variant="outline-primary" size="sm" className="me-2" onClick={()=>handleUpdate(employee.id)}>Update</Button>
                        <Button variant="outline-danger" size="sm" onClick={() => handleDelete(employee.id)}>Delete</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
              {employees.length === 0 && (
                <p className="text-center text-muted mt-3">No employees found.</p>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Dashboard;
