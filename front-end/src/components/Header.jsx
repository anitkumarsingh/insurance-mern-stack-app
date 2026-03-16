import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import logoSrc from "../assets/hero.png";

const Header = () => {
	const { user, logout } = useContext(AuthContext);
	const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
	const storedUserId = typeof window !== "undefined" ? localStorage.getItem("userId") : null;
	const isLoggedIn = Boolean(token) || Boolean(user);

	return (
		<header className="site-header">
			<div className="site-header-inner">
				<div className="brand">
					<Link to="/proposals">
						<img src={logoSrc} alt="Red Tail" className="brand-logo" />
					</Link>
				</div>
				<nav className="site-nav">
					{isLoggedIn ? (
						<>
							<span className="nav-user">{user?.name || user?.email || storedUserId}</span>
							<button className="link-button" onClick={() => {
                                logout();
                                window.location.href = "/login"; // redirect to login after logout
                                }}>Logout</button>
						</>
					) : (
						<>
							<Link to="/login">Login</Link>
							<Link to="/register" className="btn-register">Register</Link>
						</>
					)}
				</nav>
			</div>
		</header>
	);
};

export default Header;
