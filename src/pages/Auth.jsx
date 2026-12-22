import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { userLoggedIn, userRegistered } from "../redux/userSlice.js";

function Auth() {
  const isRegistering = useLocation().pathname === "/register";
  const users = useSelector((state) => state.user.users);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email")).trim().toLowerCase();
    const password = String(formData.get("password"));
    const confirmPassword = String(formData.get("confirmPassword") || "");

    if (isRegistering) {
      if (!name || password.length < 6) {
        setMessage("Enter your name and choose a password with at least 6 characters.");
        return;
      }
      if (password !== confirmPassword) {
        setMessage("Passwords do not match.");
        return;
      }
      if (users.some((user) => user.email === email)) {
        setMessage("An account already uses this email.");
        return;
      }
      const account = {
        name,
        email,
        password,
        role: users.length === 0 ? "admin" : "user",
        status: "Active",
      };
      dispatch(userRegistered(account));
      dispatch(
        userLoggedIn({
          name: account.name,
          email: account.email,
          role: account.role,
          status: account.status,
        }),
      );
      navigate("/profile");
      return;
    }

    const account = users.find(
      (user) => user.email === email && user.password === password,
    );
    if (!account) {
      setMessage("Email or password is incorrect.");
      return;
    }
    if (account.status === "Inactive") {
      setMessage("This account is inactive.");
      return;
    }
    dispatch(
      userLoggedIn({
        name: account.name,
        email: account.email,
        role: account.role,
        status: account.status,
      }),
    );
    navigate("/profile");
  };

  return (
    <main className="page-shell">
      <section className="add-modal" aria-labelledby="team-account-heading">
        <p className="section-eyebrow">TeamNest account</p>
        <h1 id="team-account-heading">
          {isRegistering ? "Create an employee account" : "Sign in"}
        </h1>
        <form className="edit-form" onSubmit={handleSubmit}>
          {isRegistering && (
            <label>
              Full name
              <input name="name" autoComplete="name" required />
            </label>
          )}
          <label>
            Work email
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              minLength="6"
              autoComplete={isRegistering ? "new-password" : "current-password"}
              required
            />
          </label>
          {isRegistering && (
            <label>
              Confirm password
              <input name="confirmPassword" type="password" autoComplete="new-password" required />
            </label>
          )}
          {message && <p className="field-error" role="alert">{message}</p>}
          <button type="submit" className="primary-button">
            {isRegistering ? "Create account" : "Sign in"}
          </button>
        </form>
        <p>
          {isRegistering ? "Already registered?" : "New to TeamNest?"}{" "}
          <Link to={isRegistering ? "/login" : "/register"}>
            {isRegistering ? "Sign in" : "Create account"}
          </Link>
        </p>
        <small>Demo only: account information is stored in this browser and is not secure authentication.</small>
      </section>
    </main>
  );
}

export default Auth;
