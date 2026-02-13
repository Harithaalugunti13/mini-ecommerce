import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];

    users.push({ username, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registered Successfully!");
    navigate("/login");
  };

  return (
    <div style={{ textAlign: "center", marginTop: 100 }}>
      <h2>Register</h2>
      <form onSubmit={handleRegister}>
        <input placeholder="Username" onChange={(e) => setUsername(e.target.value)} required /><br /><br />
        <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} required /><br /><br />
        <button>Register</button>
      </form>
      <p>Already user? <Link to="/login">Login</Link></p>
    </div>
  );
}

export default Register;
