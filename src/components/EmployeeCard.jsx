export default function EmployeeCard({ employee }) {
  return (
    <div className="employee-card">
      <h3 className="employee-name">{employee.name}</h3>

      <div className="employee-info">
        <p><strong>Email:</strong> {employee.email}</p>
        <p><strong>Company:</strong> {employee.company.name}</p>
        <p><strong>City:</strong> {employee.address.city}</p>
      </div>
    </div>
  );
}
