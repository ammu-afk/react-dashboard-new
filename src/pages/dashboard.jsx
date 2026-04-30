import { useState ,useEffect} from "react";




import { useQuery } from "@tanstack/react-query";
import { fetchUsers } from "../api/users";

function Dashboard() {
  const [search, setSearch] = useState("");
  const[debouncedSearch, setDebouncedSearch] = useState("");
  const[page, setPage] = useState(1);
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
  if (isError) return <h2>Error loading data</h2>;

  return (
    <div>
      <h1>User Dashboard</h1>

      <input
  type="text"
  placeholder="Search user..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>

     {data.users. slice((page - 1) * 10, page * 10).filter((user) =>
    `${user.firstName} ${user.lastName}`
      .toLowerCase()
      .includes(debouncedSearch.toLowerCase())
  )
  .map((user) => (
        <div key={user.id}>
          <p>{user.firstName}</p>
          <p>{user.email}</p>
        </div>
      ))}
      <button onClick={() => setPage(page - 1)} disabled={page === 1}>
  Prev
</button>

<button onClick={() => setPage(page + 1)}>
  Next
</button>
    </div>
  );
}


export default Dashboard;