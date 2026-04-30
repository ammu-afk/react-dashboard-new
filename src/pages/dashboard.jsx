import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

function fetchUsers() {
  return fetch("https://dummyjson.com/users").then((res) => res.json());
}

function Dashboard() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);

  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  if (isLoading) return <h2>Loading...</h2>;
  if (isError) return <h2>Error loading users</h2>;

  const filtered = data.users
    .filter((u) =>
      `${u.firstName} ${u.lastName}`
        .toLowerCase()
        .includes(debouncedSearch.toLowerCase())
    )
    .slice((page - 1) * 10, page * 10);

  return (
    <div style={{ padding: "20px" }}>
      <h1>User Dashboard</h1>

      <input
        placeholder="Search user..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "8px", marginBottom: "10px" }}
      />

      {filtered.map((user) => (
        <div
          key={user.id}
          onClick={() => navigate(`/user/${user.id}`)}
          style={{
            padding: "10px",
            borderBottom: "1px solid #ddd",
            cursor: "pointer",
          }}
        >
          {user.firstName} {user.lastName}
        </div>
      ))}

      <div style={{ marginTop: "20px" }}>
        <button onClick={() => setPage(page - 1)} disabled={page === 1}>
          Prev
        </button>

        <span style={{ margin: "0 10px" }}>Page {page}</span>

        <button
          onClick={() => setPage(page + 1)}
          disabled={page * 10 >= data.users.length}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Dashboard;