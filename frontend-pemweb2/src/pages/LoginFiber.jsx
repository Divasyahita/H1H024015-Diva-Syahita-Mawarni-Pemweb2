import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginFiber } from "../api/layananAuthFiber";

function LoginFiber() {
  const [email, setEmail] = useState("");
  const [kataSandi, setKataSandi] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await loginFiber({
        email,
        kata_sandi: kataSandi,
      });

      navigate("/mahasiswa-fiber");
    } catch (err) {
      setError(
        err.response?.data?.pesan ||
        err.response?.data?.message ||
        "Login Fiber gagal. Periksa email dan kata sandi."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Login Fiber</h1>

      <form onSubmit={handleLogin}>
        <div>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Kata Sandi</label>
          <input
            type="password"
            value={kataSandi}
            onChange={(e) => setKataSandi(e.target.value)}
            required
          />
        </div>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Memproses..." : "Login Fiber"}
        </button>
      </form>
    </div>
  );
}

export default LoginFiber;
