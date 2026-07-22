import { Link, useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();
    const username = localStorage.getItem("username");
    const isAdmin = localStorage.getItem("isAdmin") === "true";

    const logout = () => {
        localStorage.clear();
        navigate("/");
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm fixed-top">
            <div className="container">
                <Link className="navbar-brand fw-bold" to="/posts">
                    BlogSpace
                </Link>
                
                <button 
                    className="navbar-toggler" 
                    type="button" 
                    data-bs-toggle="collapse" 
                    data-bs-target="#navbarContent" 
                    aria-controls="navbarContent" 
                    aria-expanded="false" 
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarContent">
                    <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center gap-3">
                        <li className="nav-item">
                            <Link className="nav-link" to="/posts">
                                Posts
                            </Link>
                        </li>
                        {isAdmin ? (
                            <li className="nav-item">
                                <a 
                                    className="nav-link" 
                                    href="#" 
                                    onClick={(e) => {
                                        e.preventDefault();
                                        window.location.href = "http://localhost:8000/admin/";
                                    }}
                                >
                                    Admin Panel
                                </a>
                            </li>
                        ) : (
                            <li className="nav-item">
                                <Link className="nav-link" to="/profile">
                                    Profile
                                </Link>
                            </li>
                        )}
                        <li className="nav-item">
                            <button
                                className="btn btn-sm btn-danger px-3"
                                onClick={logout}
                            >
                                Logout
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;