import axios from "axios";

export const apiLaravel = axios.create({
  baseURL: import.meta.env.VITE_API_LARAVEL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export const apiFiber = axios.create({
  baseURL: import.meta.env.VITE_API_FIBER,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
    "X-Api-Key": import.meta.env.VITE_API_KEY,
  },
});

const pasangInterceptor = (api, namaToken) => {
  api.interceptors.request.use(
    (config) => {
      const token = sessionStorage.getItem(namaToken);

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    },
    (error) => Promise.reject(error)
  );

  api.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        sessionStorage.removeItem(namaToken);
      }

      return Promise.reject(error);
    }
  );
};

pasangInterceptor(apiLaravel, "token");

pasangInterceptor(apiFiber, "token_fiber");
