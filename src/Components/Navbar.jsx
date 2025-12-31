import { Link, NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { FiLogOut } from "react-icons/fi";
import logoImg from "../assets/logo.png";
import avatarImg from "../assets/man.png";
import MyContainer from "./MyContainer";
import { AuthContext } from "../Providers/AuthContext";

const Navbar = () => {
  const { user, loading, logoutUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const profileImage =
    user?.photoURL && user.photoURL.trim() !== "" ? user.photoURL : avatarImg;

  const Links = (
    <>
      <NavLink
        to="/"
        className="border-b-2 border-transparent hover:border-gray-600"
      >
        Home
      </NavLink>
      <NavLink
        to="/services"
        className="border-b-2 border-transparent hover:border-gray-600"
      >
        Services
      </NavLink>
      {user && (
        <NavLink
          to="/myProfile"
          className="border-b-2 border-transparent hover:border-gray-600"
        >
          My Profile
        </NavLink>
      )}
    </>
  );

  const handleLogout = () => {
    logoutUser()
      .then(() => {
        navigate("/auth/login");
      })
      .catch((error) => {
        console.log(error.code);
      });
  };

  return (
    <div className="bg-blue-300 shadow-sm sticky top-0 z-50">
      <MyContainer>
        <div className="navbar flex justify-between items-center">
          {/* Left (Logo + Mobile Menu) */}
          <div className="navbar-start flex items-center">
            {/* Mobile Menu */}
            <div className="dropdown md:hidden">
              <div
                tabIndex={0}
                role="button"
                aria-label="Open menu"
                className="btn btn-ghost"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16m-8 6h8"
                  />
                </svg>
              </div>
              <ul
                tabIndex={-1}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 p-2 shadow"
              >
                {Links}
              </ul>
            </div>

            {/* Logo */}
            <Link to="/" className="w-[120px] ml-2 flex items-center">
              <img src={logoImg} alt="Main-logo" className="w-full" />
            </Link>
          </div>

          {/* Center (Links for Desktop) */}
          <div className="navbar-center hidden md:flex">
            <ul className="flex gap-6 font-bold">{Links}</ul>
          </div>

          {/* Right (User / Login) */}
          <div className="navbar-end flex items-center">
            {loading ? (
              <div className="flex items-center justify-center w-12">
                <span className="loading loading-bars loading-md"></span>
              </div>
            ) : user ? (
              <div className="dropdown dropdown-end">
                <div
                  tabIndex={0}
                  role="button"
                  aria-label="User profile"
                  className="cursor-pointer tooltip tooltip-bottom"
                  data-tip={user?.displayName || "User"}
                >
                  <img
                    src={profileImage}
                    alt="Profile"
                    className="h-12 w-12 rounded-full object-cover border-2 border-white shadow-md"
                  />
                </div>
                <ul
                  tabIndex={-1}
                  className="dropdown-content menu bg-base-100 rounded-box shadow mt-2 w-40"
                >
                  <li>
                    <button
                      onClick={handleLogout}
                      className="text-lg btn btn-soft btn-secondary w-full flex items-center justify-center gap-2"
                    >
                      <FiLogOut size={20} /> Logout
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <Link
                to="/auth/login"
                className="text-lg btn btn-soft btn-secondary px-6 duration-700"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </MyContainer>
    </div>
  );
};

export default Navbar;
