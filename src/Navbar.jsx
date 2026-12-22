
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {

  const [show, setShow] = useState(false);

  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-dark px-3">

      <Link className="navbar-brand" to="/">
        My Website
      </Link>

      {!show && (
        <button
          className="navbar-toggler"
          onClick={() => setShow(true)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
      )}

      <div className={`collapse navbar-collapse ${show ? "show" : ""}`}>

        <div className="navbar-nav ms-auto">

          <Link className="nav-link" to="/" onClick={() => setShow(false)}>Home</Link>

          <Link className="nav-link" to="/login" onClick={() => setShow(false)}>Login</Link>

          <Link className="nav-link" to="/register" onClick={() => setShow(false)}>Register</Link>

          <Link className="nav-link" to="/patient" onClick={() => setShow(false)}>Patient</Link>

          <Link className="nav-link" to="/add-doctor" onClick={() => setShow(false)}>Add Doctor</Link>

        </div>
      </div>

    </nav>
  );
}
