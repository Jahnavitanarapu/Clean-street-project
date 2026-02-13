import { useState } from "react";
import "./index.css";

function App() {
  const [page, setPage] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");

  const validateEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please fill all fields!");
      return;
    }

    if (!validateEmail(email)) {
      alert("Enter valid email!");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters!");
      return;
    }

    alert("Login Successful 🎉");
  };

  const handleRegister = () => {
    if (!username || !email || !password) {
      alert("Please fill all fields!");
      return;
    }

    if (!validateEmail(email)) {
      alert("Enter valid email!");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters!");
      return;
    }

    alert("Registration Successful 🎉");
  };

  return (
    <div className="container">
      {page === "login" ? (
        <div className="card">
          <h2>Login To Clean Street</h2>

          <input
            type="email"
            placeholder="Enter your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter your Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={handleLogin}>Login</button>

          <p>
            Don't have an account?{" "}
            <span onClick={() => setPage("register")} className="link">
              Register
            </span>
          </p>
        </div>
      ) : (
        <div className="card">
          <h2>Register To Clean Street</h2>

          <input
            type="text"
            placeholder="Enter your Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="email"
            placeholder="Enter your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter your Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={handleRegister}>Register</button>

          <p>
            Already have an account?{" "}
            <span onClick={() => setPage("login")} className="link">
              Login
            </span>
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
