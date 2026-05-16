import { useState, useEffect } from "react";

export default function Mashq4() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setIsLoading(true);

    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setIsLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setIsLoading(false);
      });
  }, []);

  if (isLoading) return <p>Yuklanmoqda...</p>;
  if (error) return <p>Xato: {error}</p>;

  return (
    <div>
      <h2>Mashq 4 — Foydalanuvchilar</h2>
      {users.map((user) => (
        <div key={user.id} style={{ border: "1px solid #ccc", margin: 8, padding: 8 }}>
          <b>{user.name}</b>
          <p>Email: {user.email}</p>
          <p>Tel: {user.phone}</p>
        </div>
      ))}
    </div>
  );
}
