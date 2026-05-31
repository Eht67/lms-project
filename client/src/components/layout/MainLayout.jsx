import { Outlet, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import logo from "../../assets/logo.jpg";
import { useState } from "react";

const MainLayout = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const getDashboardRoute = () => {
    if (!user) return "/";
    switch (user.role) {
      case "admin":
        return "/admin";

      case "instructor":
        return "/instructor";

      default:
        return "/student";
    }
  };

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <div>
      <div
        id="backdrop"
        className={isMenuOpen ? "active" : ""}
        onClick={closeMenu}
      ></div>
      <nav className="navbar">
        <div className="container navbar-container">
          <div className="logo">
            <Link to="/">
              <img src={logo} alt="" />
            </Link>
          </div>

          <div
            className={`hamburger ${isMenuOpen ? "is-active" : ""}`}
            id="hamburger"
            onClick={toggleMenu}
          >
            <span className="line"></span>
            <span className="line"></span>
            <span className="line"></span>
          </div>
          <div
            className={`nav-links ${isMenuOpen ? "open" : ""}`}
            onClick={closeMenu}
          >
            <Link to="/">Home</Link>

            {!user ? (
              <>
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
              </>
            ) : (
              <>
                <Link to={getDashboardRoute()}>Dashboard</Link>
                <span className="nav-user">{user.name}</span>
                <button className="logout-btn" onClick={handleLogout}>
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
