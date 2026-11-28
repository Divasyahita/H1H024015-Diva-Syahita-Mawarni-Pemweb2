
import { useEffect, useState } from "react";
import { ambilMahasiswaFiber } from "../api/layananMahasiswaFiber";

function MahasiswaFiber() {
  const [mahasiswa, setMahasiswa] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const muatMahasiswa = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await ambilMahasiswaFiber();

      setMahasiswa(response.data ?? []);
      setPagination(response.pagination ?? {});
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.response?.data?.pesan ||
        "Gagal mengambil data mahasiswa Fiber."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    muatMahasiswa();
  }, []);

  if (loading) {
    return <p>Memuat data mahasiswa Fiber...</p>;
  }

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  return (
    <div>
      <h1>Daftar Mahasiswa Fiber</h1>

      <button onClick={muatMahasiswa}>Muat Ulang</button>

      {mahasiswa.length === 0 ? (
        <p>Belum ada data mahasiswa.</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>No</th>
              <th>NIM</th>
              <th>Nama</th>
              <th>Email</th>
              <th>Angkatan</th>
              <th>IPK</th>
            </tr>
          </thead>

          <tbody>
            {mahasiswa.map((mhs, index) => (
              <tr key={mhs.id ?? index}>
                <td>{index + 1}</td>
                <td>{mhs.nim}</td>
                <td>{mhs.nama}</td>
                <td>{mhs.email}</td>
                <td>{mhs.angkatan}</td>
                <td>{mhs.ipk}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <p>
        Halaman: {pagination.halaman ?? 1} dari{" "}
        {pagination.total_halaman ?? 0}
      </p>

      <p>
        Total data: {pagination.total_data ?? 0}
      </p>
    </div>
  );
}

export default MahasiswaFiber;
