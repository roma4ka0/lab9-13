import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchEmployees } from "../features/employees/employeesThunks";
import EmployeeCard from "../components/EmployeeCard";

export default function About() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((s) => s.employees);
  const [q, setQ] = useState("");

  useEffect(() => {
    if (status === "idle") dispatch(fetchEmployees());
  }, [status, dispatch]);

  const list = useMemo(() => {
    const n = q.trim().toLowerCase();
    const arr = Array.isArray(items) ? items : [];
    if (!n) return arr;
    return arr.filter((u) =>
      u.name.toLowerCase().includes(n) ||
      u.company?.name?.toLowerCase().includes(n)
    );
  }, [items, q]);

  if (status === "loading") return <p>Завантаження…</p>;
  if (status === "failed") return <p style={{ color: "crimson" }}>Помилка: {error}</p>;

  return (
    <section className="employees-page">
      <h2 className="employees-title">Employees</h2>
      <input
        className="employee-search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search by name or company"
      />

      <div className="employee-list">
        {list.map((u) => (
          <EmployeeCard key={u.id} employee={u} />
        ))}
      </div>
    </section>
  );
}
