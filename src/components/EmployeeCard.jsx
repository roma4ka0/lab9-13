export default function EmployeeCard({ employee }) {
  return (
    <div className="emp-card">
      <h3>{employee.name}</h3>
      <p><b>Email:</b> {employee.email}</p>
      <p><b>Company:</b> {employee.company?.name}</p>
      <p><b>City:</b> {employee.address?.city}</p>
    </div>
  );
}
