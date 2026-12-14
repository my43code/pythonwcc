import { useState } from "react";
import { api } from "../services/api";
import { Link } from "../services/router";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await api("/auth/forgot-password", { method: "POST", body: JSON.stringify({ email }) });
      setSent(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="login-page">
      <section className="login-panel">
        <Link className="brand" to="/">
          <img className="brand-logo login-logo" src="/images/wcc-logo.png" alt="Waigani Christian College crest" />
          <span>Waigani Christian College<small>Administration</small></span>
        </Link>
        <div>
          <p className="eyebrow">Account recovery</p>
          <h1>Forgot password?</h1>
          <p>Enter your admin email and we'll send you a link to reset your password.</p>
          {sent ? (
            <div className="form-notice success" style={{ marginTop: 24 }}>
              <strong>Check your inbox.</strong>
              <p style={{ margin: "8px 0 0" }}>If that email is registered, a password reset link has been sent. It may take a minute to arrive.</p>
            </div>
          ) : (
            <form onSubmit={submit}>
              <label>
                Email
                <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@wcc.ac.pg" />
              </label>
              {error && <p className="form-error">{error}</p>}
              <button className="button" disabled={busy}>{busy ? "Sending…" : "Send reset link"}</button>
            </form>
          )}
          <p className="forgot-back-link">
            <Link to="/admin/login">← Back to sign in</Link>
          </p>
        </div>
        <small>Authorised WCC staff only</small>
      </section>
      <section className="login-art">
        <img className="login-watermark" src="/images/wcc-logo.png" alt="" />
        <blockquote>"Let all things be done decently and in order."</blockquote>
        <span>1 Corinthians 14:40</span>
      </section>
    </main>
  );
}
