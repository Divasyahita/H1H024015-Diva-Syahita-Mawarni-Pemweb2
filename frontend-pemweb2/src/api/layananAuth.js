import { BACKEND_AKTIF } from "./konfigurasi";
import { apiAktif } from "./apiAktif";

// Login
export const login = async (data) => {
  const dataLogin =
    BACKEND_AKTIF === "fiber"
      ? {
          email: data.email,
          kata_sandi: data.password,
        }
      : data;

  const response = await apiAktif.post("/auth/login", dataLogin);

  const token = response.data.data?.token;

  if (token) {
    const namaToken =
      BACKEND_AKTIF === "fiber" ? "token_fiber" : "token";

    sessionStorage.setItem(namaToken, token);
  }

  return response.data;
};

// Logout
export const logout = async () => {
  const namaToken =
    BACKEND_AKTIF === "fiber" ? "token_fiber" : "token";

  try {
    const response = await apiAktif.post("/auth/logout");
    return response.data;
  } finally {
    sessionStorage.removeItem(namaToken);
  }
};

// Mengambil profil pengguna
export const ambilPengguna = async () => {
  const endpoint =
    BACKEND_AKTIF === "fiber" ? "/auth/profil" : "/auth/profile";

  const response = await apiAktif.get(endpoint);
  return response.data;
};
