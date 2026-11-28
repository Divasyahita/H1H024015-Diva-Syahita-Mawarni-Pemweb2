import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import LoginFiber from "./pages/LoginFiber";
import Mahasiswa from "./pages/Mahasiswa";
import MahasiswaFiber from "./pages/MahasiswaFiber";

import ProtectedRoute from "./components/ProtectedRoute";
import ProtectedRouteFiber from "./components/ProtectedRouteFiber";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login Laravel */}
        <Route path="/" element={<Login />} />

        {/* Login Fiber */}
        <Route path="/login-fiber" element={<LoginFiber />} />

        {/* Halaman mahasiswa Laravel */}
        <Route element={<ProtectedRoute />}>
          <Route path="/mahasiswa" element={<Mahasiswa />} />
        </Route>

        {/* Halaman mahasiswa Fiber */}
        <Route element={<ProtectedRouteFiber />}>
          <Route path="/mahasiswa-fiber" element={<MahasiswaFiber />} />
        </Route>

        {/* Halaman tidak ditemukan */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
