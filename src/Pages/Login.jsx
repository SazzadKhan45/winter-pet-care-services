import { use, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { GoogleAuthProvider } from "firebase/auth";
import { AuthContext } from "../Providers/AuthContext";
import { toast } from "react-toastify";

const googleProvider = new GoogleAuthProvider();

const Login = () => {
  const [toggteButton, setToggleButton] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const navigate = useNavigate();

  // Context api
  const {
    user,
    setUser,
    loginWithGoogle,
    loginUserEmailPassword,
    resetPassword,
  } = use(AuthContext);

  if (user) {
    navigate("/");
    return;
  }

  //
  const handleLogin = (e) => {
    e.preventDefault();

    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    console.log({ email, password });

    // Register user with email & password
    loginUserEmailPassword(email, password)
      .then((userCredential) => {
        // Signed in
        const user = userCredential.user;
        console.log(user);
        toast.success("Login Successfully");
        form.reset();
        navigate("/");
        // ...
      })
      .catch((error) => {
        toast.error("Invalid User");
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log(errorCode, errorMessage);
      });
  };

  const handleRegisterGoogle = () => {
    // Register with Google
    loginWithGoogle(googleProvider)
      .then((result) => {
        const user = result.user;
        toast.success("Login Successfully");
        setUser(user);
        navigate("/");
      })
      .catch((error) => {
        console.log(error.message);
        toast.error("Invalid User");
      });
  };

  // Reset password function
  const emailRef = useRef(null);
  const resetUserPassword = () => {
    const email = emailRef.current?.value; // get the value safely
    if (!email) {
      toast.error("Please Enter your email");
      return;
    }

    resetPassword(email)
      .then(() => {
        // Password reset email sent!
        toast.success("Please check Your email");
        window.open("https://mail.google.com/", "_blank");
        setToggleButton(false);
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.error(errorCode, errorMessage);
      });
  };

  // ui data
  return (
    <div className="flex items-center justify-center min-h-screen py-5">
      <div className="card bg-base-100 w-full max-w-lg shadow-2xl px-12">
        <div className="card-body">
          <h2 className="text-2xl font-bold text-center underline">
            Login Now
          </h2>
          <div>
            <button
              onClick={handleRegisterGoogle}
              className="btn w-full flex items-center justify-center gap-2 mt-3"
            >
              <img
                src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                alt="Google logo"
                className="w-5 h-5"
              />
              Continue with Google
            </button>
          </div>
          <form onSubmit={handleLogin}>
            <fieldset className="fieldset">
              <label className="label">Email</label>
              <input
                type="email"
                name="email"
                className="input w-full"
                placeholder="Email"
                ref={emailRef}
                required
              />

              <div className={`${toggteButton ? "hidden" : "flex flex-col"}`}>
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
              </div>
              <div className={`${toggteButton ? "hidden" : "flex flex-col"}`}>
                <Link
                  onClick={() => setToggleButton(true)}
                  className="text-blue-600 font-medium pt-2 duration-500 hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>
              {toggteButton ? (
                <button
                  type="button"
                  onClick={resetUserPassword}
                  className="btn btn-neutral text-lg mt-4"
                >
                  Reset password
                </button>
              ) : (
                <button type="submit" className="btn btn-neutral text-lg mt-4">
                  Login
                </button>
              )}
            </fieldset>
          </form>

          <p className="text-center py-2">
            Already have an account?{" "}
            <span className="ml-1 font-medium cursor-pointer hover:underline text-red-500">
              <Link to="/auth/register">Register</Link>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
