import React, { useState } from "react";

function App() {
  const [users, setUsers] = useState([]);

  // Fetch data from an API or use hardcoded data
  const fetchUsers = () => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((error) => console.error("Error fetching data:", error));
  };

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={fetchUsers}>USER</button>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <pre>{JSON.stringify(user, null, 2)}</pre>
          </li>
        ))}
      </ul>
    </div>
  );
}



export default App;
