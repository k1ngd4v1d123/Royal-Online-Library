import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";
import "../signup.css";

const Login: React.FC = () => {
  const { signup, login, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as any)?.from?.pathname;


  const [isActive, setIsActive] = useState(false);
  const [signupData, setSignupData] = useState({ name: "", email: "", password: "", role: "user" });
  const [loginData, setLoginData] = useState({ email: "", password: "", role: "user" });
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSignupChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setSignupData({ ...signupData, [e.target.name]: e.target.value });

  const handleLoginChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setLoginData({ ...loginData, [e.target.name]: e.target.value });

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setLoading(true);
    try {
      await signup(signupData.name, signupData.email, signupData.password, signupData.role);
      setSignupData({ name: "", email: "", password: "", role: "user" });
      setMessage("Signup successful");
    } catch (err: any) {
      setMessage(err.message || "Signup failed");
    } finally { setLoading(false); }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setLoading(true);
    try {
      await login(loginData.email, loginData.password);
      setLoginData({ email: "", password: "", role: "user" });
      setMessage("Login successful");
    } catch (err: any) {
      setMessage(err.message || "Login failed");
    } finally { setLoading(false); }
  };

  useEffect(() => {
    if (user) {
      if (from) {
        navigate(from, {replace: true});
      }
      if (user.role === "author"){
        navigate("/Dashboard", {replace: true});
      } else {
        navigate("/Library", {replace: true})
      }
    }
  }, [user, navigate, from]);

  return (
    <div className="App">
      <div className="back-div"></div>
      <div className="hold">
        <div className={`container ${isActive ? "active" : ""}`} id="container">
          <div className="form-container sign-up">
            <form onSubmit={handleSignupSubmit}>
              <h1>Create Account</h1>
              <span>or use your email for registration</span>
              <input name="name" value={signupData.name} onChange={handleSignupChange} placeholder="Name" required />
              <input name="email" value={signupData.email} onChange={handleSignupChange} placeholder="Email" required />
              <input name="password" type="password" value={signupData.password} onChange={handleSignupChange} placeholder="Password" required />
              <div className="role-toggle">
                <label><input type="radio" name="role" value="user" checked={signupData.role === "user"} onChange={handleSignupChange} /> Regular User</label>
                <label><input type="radio" name="role" value="author" checked={signupData.role === "author"} onChange={handleSignupChange} /> Author</label>
              </div>
              <button type="submit" disabled={loading}>{loading ? "Please wait..." : "Sign Up"}</button>
            </form>
          </div>

          <div className="form-container sign-in">
            <form onSubmit={handleLoginSubmit}>
              <h1>Sign In</h1>
              <span>or use your email password</span>
              <input name="email" value={loginData.email} onChange={handleLoginChange} placeholder="Email" required />
              <input name="password" type="password" value={loginData.password} onChange={handleLoginChange} placeholder="Password" required />
              <div className="role-toggle">
                <label><input type="radio" name="role" value="user" checked={loginData.role === "user"} onChange={handleLoginChange} /> Regular User</label>
                <label><input type="radio" name="role" value="author" checked={loginData.role === "author"} onChange={handleLoginChange} /> Author</label>
              </div>
              <a href="#">Forgot your Password?</a>
              <button type="submit" disabled={loading}>{loading ? "Please wait..." : "Sign In"}</button>
            </form>
          </div>

          <div className="toggle-container">
            <div className="toggle">
              <div className="toggle-panel toggle-left">
                <h1>Welcome Back!</h1>
                <p>Enter your personal details to use all of site features</p>
                <button className="hidden" onClick={() => setIsActive(false)}>Sign In</button>
              </div>
              <div className="toggle-panel toggle-right">
                <h1>Hello, Friend!</h1>
                <p>Register with your personal details to use all of site features</p>
                <button className="hidden" onClick={() => setIsActive(true)}>Sign Up</button>
              </div>
            </div>
          </div>

        </div>
      </div>
      {message && <div className="auth-message">{message}</div>}
    </div>
  );
};

export default Login;
