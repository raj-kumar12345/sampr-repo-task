import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/authSlice";

const Navbar = () => {
  const { user, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <Link to="/" className="text-2xl font-bold">
          ServiceHub
        </Link>

        <div className="flex gap-5 items-center">
          <Link to="/">Home</Link>

          <Link to="/services">Services</Link>

          {isAuthenticated && (
            <>
              <Link to="/cart">Cart</Link>

              <Link to="/bookings">Bookings</Link>
            </>
          )}

          {user?.role === "admin" && (
            <Link to="/admin">
              Dashboard
            </Link>
          )}

          {!isAuthenticated ? (
            <>
              <Link to="/login">Login</Link>

              <Link to="/register">Register</Link>
            </>
          ) : (
            <>
              <span className="font-semibold">
                {user?.name}
              </span>

              <button
                onClick={handleLogout}
                className="bg-red-500 px-4 py-2 rounded"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;