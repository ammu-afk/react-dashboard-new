import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

function UserDetails() {
  const { id } = useParams();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["user", id],
    queryFn: async () => {
      const res = await fetch(`https://dummyjson.com/users/${id}`);
      return res.json();
    },
  });

  if (isLoading) return <h2>Loading user...</h2>;
  if (isError) return <h2>Error loading user</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>User Details</h1>

      <h2>
        {data.firstName} {data.lastName}
      </h2>
      <p>Email: {data.email}</p>
      <p>Phone: {data.phone}</p>
      <p>Age: {data.age}</p>
      <p>Gender: {data.gender}</p>
      <p>University: {data.university}</p>
    </div>
  );
}

export default UserDetails;
