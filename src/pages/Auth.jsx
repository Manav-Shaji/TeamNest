import { useState } from "react";
import { ArrowRight, Heart, ShieldCheck, Users } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { userLoggedIn, userRegistered } from "../redux/userSlice.js";

function Auth() {
  const isRegistering = useLocation().pathname === "/register";
  const users = useSelector((state) => state.user.users);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [message, setMessage] = useState("");

  function signInAccount(account) {
    dispatch(userLoggedIn({
      name: account.name,
      email: account.email,
      role: account.role,
      status: account.status,
    }));
    navigate("/profile");
  }

  function registerAccount(name, email, password, confirmPassword) {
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
    signInAccount(account);
  }

  function loginAccount(email, password) {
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
    signInAccount(account);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email")).trim().toLowerCase();
    const password = String(formData.get("password"));
    const confirmPassword = String(formData.get("confirmPassword") || "");

    if (isRegistering) {
      registerAccount(name, email, password, confirmPassword);
    } else {
      loginAccount(email, password);
    }
  }

  return (
    <main className="page-shell team-auth-page">
      <div className="team-auth-layout card">
        <aside className="team-auth-visual">
          <div className="team-auth-mark"><Users size={32} aria-hidden="true" /></div>
          <span>YOUR PEOPLE WORKSPACE</span>
          <h2>Better connected. Better together.</h2>
          <p>Explore your team directory, find the right skills, and keep your colleagues close.</p>
          <div className="team-auth-benefits"><span><Users size={18} /> People directory</span><span><Heart size={18} /> Saved colleagues</span><span><ShieldCheck size={18} /> Account workspace</span></div>
        </aside>
      <section className="team-auth-form" aria-labelledby="team-account-heading">
        <p className="section-eyebrow">TeamNest account</p>
        <h1 id="team-account-heading">
          {isRegistering ? "Create an employee account" : "Sign in"}
        </h1>
        <form className="team-auth-fields" onSubmit={handleSubmit}>
          {isRegistering && (
            <label>
              Full name
              <input className="form-control" placeholder="Your full name" name="name" autoComplete="name" required />
            </label>
          )}
          <label>
            Work email
            <input className="form-control" placeholder="you@example.com" name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Password
            <input
              className="form-control" placeholder="Your password"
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
              <input className="form-control" placeholder="Confirm your password" name="confirmPassword" type="password" autoComplete="new-password" required />
            </label>
          )}
          {message && <p className="field-error" role="alert">{message}</p>}
          <button type="submit" className="primary-button w-100">
            {isRegistering ? "Create account" : "Sign in"} <ArrowRight size={17} aria-hidden="true" />
          </button>
        </form>
        <p>
          {isRegistering ? "Already registered?" : "New to TeamNest?"}{" "}
          <Link to={isRegistering ? "/login" : "/register"}>
            {isRegistering ? "Sign in" : "Create account"}
          </Link>
        </p>
      </section>
      </div>
    </main>
  );
}

export default Auth;
