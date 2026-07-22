import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../api/axios";

function Login() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const login = async () => {
        try {
            const res = await api.post("token/", {
                username,
                password,
            });

            const isAdmin = res.data.is_staff || res.data.is_superuser;
            localStorage.setItem("access", res.data.access);
            localStorage.setItem("refresh", res.data.refresh);
            localStorage.setItem("username", username);
            localStorage.setItem("isAdmin", isAdmin);
            toast.success("Login Successful!");
            navigate("/posts");
        } catch (err) {
            toast.error("Invalid Credentials. Please check your username and password.");
        }
    };

    return (
        <div
            style={{
                background:
                    "linear-gradient(135deg, #dbeafe 0%, #bfdbfe 45%, #e0f2fe 100%)",
                minHeight: "100vh",
            }}
        >
            <div className="container">
                <div className="row min-vh-100 d-flex align-items-center justify-content-center">
                    <div className="col-12 col-sm-8 col-md-6 col-lg-4">
                        <div className="text-center mb-4">
                            <h1 className="fw-bold text-primary display-5 mb-2">BlogSpace</h1>
                            <p className="text-muted">create, manage, and share your blogs.</p>
                        </div>
                        <div className="card shadow-sm border-0 rounded-3">
                            <div className="card-body p-4 p-sm-5">
                                <h3 className="text-center mb-4 fw-bold text-secondary">Login</h3>

                                <div className="mb-3">
                                    <label className="form-label">Username</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter username"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                    />
                                </div>

                                <div className="mb-4">
                                    <label className="form-label">Password</label>
                                    <input
                                        type="password"
                                        className="form-control"
                                        placeholder="Enter password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>

                                <button
                                    className="btn btn-primary w-100 py-2 fw-semibold"
                                    onClick={login}
                                >
                                    Login
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;