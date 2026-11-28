
import { apiFiber } from "./klien";

export const ambilMahasiswaFiber = async (params = {}) => {
  const response = await apiFiber.get("/mahasiswa/", { params });
  return response.data;
};

export const ambilDetailMahasiswaFiber = async (id) => {
  const response = await apiFiber.get(`/mahasiswa/${id}`);
  return response.data;
};
