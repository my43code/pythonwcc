import { useState } from "react";
import { setToken } from "../services/api";
import { signIn } from "../services/supabase";
import { Link, useNavigate } from "../services/router";

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault(); setBusy(true); setError("");
    try { const data = await signIn(form.email, form.password); setToken(data.access_token); navigate("/admin"); }
    catch (err) { setError(err.message); } finally { setBusy(false); }
  }
  return (
    <main className="login-page">
      <section className="login-panel">
        <Link className="brand" to="/">
          <img className="brand-logo login-logo" src="/images/wcc-logo.png" alt="Waigani Christian College crest" />
          <span>Waigani Christian College<small>Administration</small></span>
        </Link>
        <div>
          <p className="eyebrow">Secure workspace</p>
          <h1>Welcome back.</h1>
          <p>Sign in to manage the WCC website.</p>
          <form onSubmit={submit}>
            <label>Email<input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></label>
            <label>Password<input type="password" required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} /></label>
            {error && <p className="form-error">{error}</p>}
            <button className="button" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
          </form>
          <p className="forgot-link"><Link to="/admin/forgot-password">Forgot your password?</Link></p>
        </div>
        <small>Authorised WCC staff only</small>
      </section>
      <section className="login-art">
        <img className="login-watermark" src="/images/wcc-logo.png" alt="" />
        <blockquote>{"“Let all things be done decently and in order.”"}</blockquote>
        <span>1 Corinthians 14:40</span>
      </section>
    </main>
  );
}
