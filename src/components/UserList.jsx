import React, { useEffect, useState } from "react";
import axios from "axios";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users") // API endpoint
      .then((res) => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
        throw err; // Trigger ErrorBoundary
      });
  }, []);

  if (loading) return <p className="text-blue-600 m-6">Loading users...</p>;

  return (
    <div className="m-6 grid gap-4">
      {users.map((user) => (
        <div
          key={user.id}
          className="p-4 border rounded shadow hover:bg-gray-100 transition"
        >
          <h3 className="font-bold">{user.name}</h3>
          <p className="text-sm text-gray-600">{user.email}</p>
          <p className="text-sm text-gray-500">{user.website}</p>
        </div>
      ))}
    </div>
  );
}
