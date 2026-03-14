import { useState } from "react";


function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email && password) {
      alert("Login Successful ✅");
    } else {
      alert("Please fill all details ❌");
    }
  };

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      backgroundColor: "#f3e8ff"
    }}>
      <form
        onSubmit={handleSubmit}
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "10px",
          width: "300px"
        }}
      >
        <h2 style={{ textAlign: "center" }}>Sign In</h2>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            margin: "10px 0"
          }}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            margin: "10px 0"
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "8px",
            backgroundColor: "purple",
            color: "white",
            border: "none",
            borderRadius: "5px"
          }}
        >
          Sign In
        </button>
      </form>
    </div>
  );
}

export default SignIn;