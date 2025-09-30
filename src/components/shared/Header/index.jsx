import { Link, NavLink } from "react-router";

const Header = () => {
    return (
        <header className="border-bottom fixed-top bg-body">
            <nav className="navbar navbar-expand-lg bg-body py-3">
                <div className="container-fluid">
                    {/* Logo / Brand */}
                    <Link className="navbar-brand d-flex align-items-center ps-5" to="/">
                        <i className="fa-solid fa-book fa-2xl" style={{ color: "#74C0FC" }}></i>
                        <span className="ms-2 fs-4 fw-semibold">Bookstore</span>
                    </Link>

                    {/* Hamburger */}
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarNav"
                        aria-controls="navbarNav"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    {/* Navigation Menu */}
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <NavLink 
                                    to="/" 
                                    className={({ isActive }) => 
                                        "nav-link fw-semibold" + (isActive ? " text-primary" : "")
                                    }
                                >
                                    Home
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink 
                                    to="/books" 
                                    className={({ isActive }) => 
                                        "nav-link fw-semibold" + (isActive ? " text-primary" : "")
                                    }
                                >
                                    Books
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink to="/team" className={({ isActive }) => 
                                    "nav-link fw-semibold" + (isActive ? " text-primary" : "")
                                }>
                                    Team
                                </NavLink>
                            </li>
                            <li className="nav-item">
                                <NavLink to="/contact" className={({ isActive }) => 
                                    "nav-link fw-semibold" + (isActive ? " text-primary" : "")
                                }>
                                    Contact
                                </NavLink>
                            </li>
                        </ul>

                        {/* Buttons */}
                        <div className="d-flex pe-5 justify-content-center">
                            <Link to="/auth/login" className="btn btn-outline-primary me-2">Login</Link>
                            <Link to="/auth/register" className="btn btn-primary">Register</Link>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Header;