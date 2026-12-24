import { useState, useEffect } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getUsers() {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) throw new Error("Failed to load");
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    getUsers();
  }, []);

  if (loading) return <h2 style={{textAlign:"center"}}>Loading...</h2>;
  if (error) return <h2 style={{textAlign:"center",color:"red"}}>Error: {error}</h2>;

  return (
    <div style={{maxWidth:"600px",margin:"30px auto",fontFamily:"sans-serif"}}>
      <h1 style={{textAlign:"center"}}>Users from API</h1>
      <p style={{textAlign:"center"}}>Total Users: {users.length}</p>
      {users.map((user) => (
        <div key={user.id} style={{border:"1px solid #ddd",padding:"12px",margin:"10px 0",borderRadius:"8px"}}>
          <b>{user.name}</b>
          <p>Email: {user.email}</p>
          <p>City: {user.address.city}</p>
        </div>
      ))}
    </div>
  );
}

export default App;