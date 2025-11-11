import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = React.useState([]);
  const [userValues, setUserValues] = useState({
    username: "",
  });

  useEffect(() => {
   const saveUsers = JSON.parse(localStorage.getItem("users")) || [];
   setUsers(saveUsers)
  }, []);

  const addUser = () => {
    const newUser = [...users, userValues];
    setUsers(newUser);
    localStorage.setItem("users", JSON.stringify(newUser));
    setUserValues({
      username: "",
    });
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    setUserValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <>
      <input
        type="text"
        name="username"
        onChange={onChange}
        value={userValues.username}
        id="username"
      />
      <button onClick={addUser}>addUser</button>

      <div>
        {users?.map((user, i) => (
          <div key={i}>
            <h2>{user.username}</h2>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
