import { BACKEND_AKTIF } from "./konfigurasi";
import { apiAktif } from "./apiAktif";

// Menentukan endpoint berdasarkan backend
const endpointMahasiswa =
  BACKEND_AKTIF === "fiber" ? "/mahasiswa/" : "/mahasiswa";

// Mengambil daftar mahasiswa
export const ambilMahasiswa = async (params = {}) => {
  const response = await apiAktif.get(endpointMahasiswa, {
    params: {
      per_halaman: 10,
      urut: "nim",
      arah: "desc",
      ...params,
    },
  });

  return response.data;
};

// Mengambil detail mahasiswa berdasarkan ID
export const ambilDetailMahasiswa = async (id) => {
  const response = await apiAktif.get(`/mahasiswa/${id}`);
  return response.data;
};

// Menambahkan mahasiswa baru
export const tambahMahasiswa = async (data) => {
  const response = await apiAktif.post(endpointMahasiswa, data);
  return response.data;
};

// Mengubah data mahasiswa
export const ubahMahasiswa = async (id, data) => {
  const response = await apiAktif.put(`/mahasiswa/${id}`, data);
  return response.data;
};

// Menghapus mahasiswa
export const hapusMahasiswa = async (id) => {
  const response = await apiAktif.delete(`/mahasiswa/${id}`);
  return response.data;
};
