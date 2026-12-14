import { useState, useEffect } from "react";
import { api } from "../services/api";
import { Link, useNavigate } from "../services/router";

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [token, setToken] = useState("");

  useEffect(() => {
    const hash = window.location.hash.substring(1);
    const params = new URLSearchParams(hash);
    const accessToken = params.get("access_token");
    if (accessToken) {
      setToken(accessToken);
      window.history.replaceState({}, "", window.location.pathname);
    }
  }, []);

  async function submit(e) {
    e.preventDefault();
    if (password.length < 8) { setError("Password must be at least 8 characters."); return; }
    if (password !== confirm) { setError("Passwords do not match."); return; }
    setBusy(true);
    setError("");
    try {
      await api("/auth/reset-password", {
        method: "POST",
        body: JSON.stringify({ access_token: token, new_password: password }),
      });
      setDone(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (!token && !done) {
    return (
      <main className="login-page">
        <section className="login-panel">
          <Link className="brand" to="/">
            <img className="brand-logo login-logo" src="/images/wcc-logo.png" alt="Waigani Christian College crest" />
            <span>Waigani Christian College<small>Administration</small></span>
          </Link>
          <div>
            <h1>Invalid link</h1>
            <p>This password reset link is invalid or has expired.</p>
            <p className="forgot-back-link">
              <Link to="/admin/forgot-password">Request a new reset link →</Link>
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

  return (
    <main className="login-page">
      <section className="login-panel">
        <Link className="brand" to="/">
          <img className="brand-logo login-logo" src="/images/wcc-logo.png" alt="Waigani Christian College crest" />
          <span>Waigani Christian College<small>Administration</small></span>
        </Link>
        <div>
          <p className="eyebrow">Account recovery</p>
          <h1>Set new password</h1>
          {done ? (
            <div className="form-notice success" style={{ marginTop: 24 }}>
              <strong>Password updated!</strong>
              <p style={{ margin: "8px 0 0" }}>Your password has been changed. You can now sign in.</p>
              <p className="forgot-back-link" style={{ marginTop: 16 }}>
                <Link to="/admin/login">← Sign in</Link>
              </p>
            </div>
          ) : (
            <>
              <p>Choose a new password for your admin account.</p>
              <form onSubmit={submit}>
                <label>
                  New password
                  <input type="password" required minLength={8} value={password} onChange={e => setPassword(e.target.value)} placeholder="At least 8 characters" />
                </label>
                <label>
                  Confirm password
                  <input type="password" required value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="Re-enter password" />
                </label>
                {error && <p className="form-error">{error}</p>}
                <button className="button" disabled={busy}>{busy ? "Updating…" : "Update password"}</button>
              </form>
            </>
          )}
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
