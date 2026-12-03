import type React from 'react';
import { Link } from 'react-router';

export function Signup() {
  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '400px' }}>
      <div className="card shadow">
        <div className="card-body p-4">
          <h3>Create an account</h3>

          <form onSubmit={handleSubmit}>
            <p>Start organizing your work</p>

            <label htmlFor="firstName">First Name</label>
            <input type="text" id="first-name" className="form-control" name="firstName" />

            <label htmlFor="lastName">First Name</label>
            <input type="text" id="last-name" className="form-control" name="lastName" />

            <label htmlFor="email">Email</label>
            <input type="email" id="email" className="form-control" name="email" />

            <label htmlFor="password">Password</label>
            <input type="password" id="password" className="form-control" name="password" />

            <label htmlFor="confirmPassword">Confirm Password</label>
            <input type="password" id="confirm-password" className="form-control" name="confirmPassword" />

            <button type="submit" className="btn btn-secondary w-100 mt-2">
              Create Account
            </button>
          </form>

          <hr />

          <Link to="/login" className="btn btn-primary w-100 mt-2">
            Already registered? Login
          </Link>
        </div>
      </div>
    </div>
  );
}
