import { useMemo, useState } from "react";
import { useFetchEmployees } from "../hooks/useFetchEmployees.js";
import EmployeeCard from "../components/EmployeeCard.jsx";

const ENDPOINT = "https://jsonplaceholder.typicode.com/users";

export default function About() {
  const { data, loading, error } = useFetchEmployees(ENDPOINT);
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const list = Array.isArray(data) ? data : [];
    const query = q.trim().toLowerCase();
    if (!query) return list;

    return list.filter((u) => {
      const name = (u.name || "").toLowerCase();
      const company = (u.company?.name || "").toLowerCase();
      return name.includes(query) || company.includes(query);
    });
  }, [data, q]);

  return (
    <section>
      <h2>Employees</h2>

      <input
        placeholder="Search by name or company..."
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />

      {loading && <p>Завантаження…</p>}
      {error && <p style={{ color: "crimson" }}>{error}</p>}

      {!loading && !error && filtered.length === 0 && (
        <p>Нічого не знайдено.</p>
      )}

      <div className="emp-grid">
        {filtered.map((emp) => (
          <EmployeeCard key={emp.id} employee={emp} />
        ))}
      </div>
    </section>
  );
}
