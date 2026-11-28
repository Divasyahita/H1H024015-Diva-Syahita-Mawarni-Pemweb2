import { apiFiber } from "./klien";

export const loginFiber = async (data) => {
  const response = await apiFiber.post("/auth/login", data);

  const token = response.data.data?.token;

  if (token) {
    sessionStorage.setItem("token_fiber", token);
  }

  return response.data;
};

export const logoutFiber = async () => {
  try {
    const response = await apiFiber.post("/auth/logout");
    return response.data;
  } finally {
    sessionStorage.removeItem("token_fiber");
  }
};

export const ambilPenggunaFiber = async () => {
  const response = await apiFiber.get("/auth/profil");
  return response.data;
};
