import { useEffect } from "react";
import { navigate } from "../services/router";

export default function AuthCallbackPage() {
  useEffect(() => {
    const hash = window.location.hash.substring(1);
    const params = new URLSearchParams(hash);
    const type = params.get("type");

    if (type === "recovery") {
      navigate(`/admin/reset-password#${hash}`, true);
    } else {
      navigate("/admin/login", true);
    }
  }, []);

  return (
    <main style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh" }}>
      <p>Redirecting…</p>
    </main>
  );
}
