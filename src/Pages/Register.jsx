import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { AuthContext } from "../Providers/AuthContext";
import { toast } from "react-toastify";
import { updateProfile } from "firebase/auth";

const Register = () => {
  const [showPass, setShowPass] = useState(false);

  const navigate = useNavigate();

  // Context API
  const { setUser, loading, setLoading, registerUserEmailPassword } =
    useContext(AuthContext);

  // User register email & password
  const handleRegister = (e) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target;
    const displayName = form.name.value;
    const photoURL = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;
    const profileInfo = { displayName, photoURL };

    console.log({ displayName, photoURL, email, password });

    const regex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;

    if (!regex.test(password)) {
      toast.error(
        "Invalid password (Use at least 6 characters, including uppercase & lowercase)"
      );
      return;
    }

    // Firebase register
    registerUserEmailPassword(email, password)
      .then((result) => {
        const user = result.user;
        updateProfile(user, profileInfo)
          .then(() => {
            if (loading) {
              return <span className="loading loading-bars loading-xl"></span>;
            }
            toast.success("Successfully Register");
            setUser(user);
            navigate("/");
          })
          .catch((error) => {
            toast.error(error.message);
          });
        // Update user profile
        form.reset();
      })
      .catch((error) => {
        toast.error("Invalid User Info");
        console.log("Registration error:", error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="flex items-center justify-center min-h-screen py-5">
      <div className="card bg-base-100 w-full max-w-lg shrink-0 shadow-2xl px-12">
        <h2 className="text-2xl font-bold text-center underline pt-4">
          Register Now !
        </h2>
        <div className="card-body">
          <form onSubmit={handleRegister}>
            <fieldset className="fieldset">
              {/* Name */}
              <label className="label">Name</label>
              <input
                type="text"
                name="name"
                className="input w-full"
                placeholder="Your Name"
                required
              />

              {/* Photo Url */}
              <label className="label">Photo</label>
              <input
                type="text"
                name="photo"
                className="input w-full"
                placeholder="Your Photo URL"
                required
              />

              {/* Email */}
              <label className="label">Email</label>
              <input
                type="email"
                name="email"
                className="input w-full"
                placeholder="Email"
                required
              />

              {/* Password */}
              <label className="label">Password</label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  name="password"
                  className="input w-full"
                  placeholder="Password"
                  required
                />
                {showPass ? (
                  <FaEye
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-lg"
                  />
                ) : (
                  <FaEyeSlash
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-lg"
                  />
                )}
              </div>

              <button type="submit" className="btn btn-neutral text-lg mt-4">
                Register
              </button>
            </fieldset>
          </form>

          <p className="text-center py-2">
            Already have an account?{" "}
            <span className="ml-1 font-medium cursor-pointer hover:underline text-red-500">
              <Link to="/auth/login">Login</Link>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
