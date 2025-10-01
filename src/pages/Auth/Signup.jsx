import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function SignUp() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSignUp = (e) => {
        e.preventDefault();
        const users = JSON.parse(localStorage.getItem("users")) || [];
        const userExists = users.find(u => u.email === email);

        if (userExists) {
            setError("User already exists. Please login.");
            return;
        }

        users.push({ email, password });
        localStorage.setItem("users", JSON.stringify(users));
        navigate("/login"); // redirect to login after signup
    };

    return (
        <div className="container mt-5">
            <h2>Sign Up</h2>
            {error && <p className="text-danger">{error}</p>}
            <form onSubmit={handleSignUp}>
                <div className="mb-3">
                    <label>Email:</label>
                    <input
                        type="email"
                        className="form-control"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label>Password:</label>
                    <input
                        type="password"
                        className="form-control"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" className="btn btn-primary">Sign Up</button>
            </form>
            <p className="mt-3">
                Already have an account? <Link to="/login">Login</Link>
            </p>
        </div>
    );
}

export default SignUp;
