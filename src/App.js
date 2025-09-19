import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="App">
      <h1>User Profiles</h1>
      <div className="user-list">
        {users.map((user) => (
          <div key={user.id} className="user-profile">
            <img
              src={`https://avatars.dicebear.com/api/avataaars/${user.id}.svg`}
              alt={user.name}
            />
            <div className="details">
              <h3>{user.name}</h3>
              <p>
                <strong>Email:</strong> {user.email}
              </p>
              <p>
                <strong>Phone:</strong> {user.phone}
              </p>
              <p>
                <strong>Website:</strong>{" "}
                <a href={`http://${user.website}`} target="_blank" rel="noreferrer">
                  {user.website}
                </a>
              </p>
              <p>
                <strong>Address:</strong> {user.address.street}, {user.address.suite},{" "}
                {user.address.city} - {user.address.zipcode}
              </p>
              <p>
                <strong>Company:</strong> {user.company.name}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
