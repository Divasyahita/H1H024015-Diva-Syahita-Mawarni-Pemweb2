import { useEffect, useState } from "react";
import {
  ambilMahasiswa,
  tambahMahasiswa,
  hapusMahasiswa,
} from "../api/layananMahasiswa";
import { ambilProgramStudi } from "../api/layananProgramStudi";

function Mahasiswa() {
  const [mahasiswa, setMahasiswa] = useState([]);
  const [programStudi, setProgramStudi] = useState([]);

  const [loading, setLoading] = useState(true);
  const [loadingProgramStudi, setLoadingProgramStudi] = useState(true);
  const [loadingTambah, setLoadingTambah] = useState(false);
  const [loadingHapus, setLoadingHapus] = useState(null);

  const [error, setError] = useState("");
  const [errorProgramStudi, setErrorProgramStudi] = useState("");
  const [errorValidasi, setErrorValidasi] = useState({});

  const [form, setForm] = useState({
    program_studi_id: "",
    nim: "",
    nama: "",
    email: "",
    angkatan: "",
    ipk: "",
    aktif: true,
  });

  const muatMahasiswa = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await ambilMahasiswa();
      const data = response.data?.data ?? response.data ?? response;

      setMahasiswa(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err.response?.data?.pesan ||
          err.response?.data?.message ||
          "Gagal mengambil data mahasiswa."
      );
    } finally {
      setLoading(false);
    }
  };

  const muatProgramStudi = async () => {
    try {
      setLoadingProgramStudi(true);
      setErrorProgramStudi("");

      const response = await ambilProgramStudi();
      const data = response.data?.data ?? response.data ?? response;

      setProgramStudi(
        (Array.isArray(data) ? data : []).map((prodi) => ({
          id: prodi.ID ?? prodi.id,
          nama: prodi.Nama ?? prodi.nama,
          jenjang: prodi.Jenjang ?? prodi.jenjang,
        }))
      );
    } catch (err) {
      setErrorProgramStudi(
        err.response?.data?.pesan ||
          err.response?.data?.message ||
          "Gagal mengambil data program studi."
      );
    } finally {
      setLoadingProgramStudi(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });

    // Hapus pesan validasi pada kolom yang sedang diubah
    if (errorValidasi[name]) {
      setErrorValidasi((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleTambah = async (e) => {
    e.preventDefault();

    setLoadingTambah(true);
    setError("");
    setErrorValidasi({});

    try {
      const dataKirim = {
        ...form,
        program_studi_id: Number(form.program_studi_id),
        angkatan: Number(form.angkatan),
        ipk: form.ipk === "" ? null : Number(form.ipk),
      };

      await tambahMahasiswa(dataKirim);

      alert("Data mahasiswa berhasil ditambahkan!");

      setForm({
        program_studi_id: "",
        nim: "",
        nama: "",
        email: "",
        angkatan: "",
        ipk: "",
        aktif: true,
      });

      await muatMahasiswa();
    } catch (err) {
      const dataError = err.response?.data;

      const errors =
        dataError?.errors ||
        dataError?.data?.errors ||
        dataError?.error?.errors;

      if (errors && typeof errors === "object") {
        const pesanValidasi = {};

        Object.entries(errors).forEach(([kolom, pesan]) => {
          pesanValidasi[kolom] = Array.isArray(pesan)
            ? pesan
            : [String(pesan)];
        });

        setErrorValidasi(pesanValidasi);
        setError("");
      } else {
        const pesan =
          dataError?.pesan ||
          dataError?.message ||
          dataError?.error ||
          dataError?.data?.pesan ||
          dataError?.data?.message;

        setError(
          typeof pesan === "string"
            ? pesan
            : "Gagal menambahkan mahasiswa."
        );
      }
    } finally {
      setLoadingTambah(false);
    }
  };

  const handleHapus = async (id, nama) => {
    const konfirmasi = window.confirm(
      `Apakah kamu yakin ingin menghapus mahasiswa ${nama}?`
    );

    if (!konfirmasi) {
      return;
    }

    try {
      setLoadingHapus(id);
      setError("");

      await hapusMahasiswa(id);

      alert("Data mahasiswa berhasil dihapus!");

      await muatMahasiswa();
    } catch (err) {
      setError(
        err.response?.data?.pesan ||
          err.response?.data?.message ||
          "Gagal menghapus data mahasiswa."
      );
    } finally {
      setLoadingHapus(null);
    }
  };

  useEffect(() => {
    muatMahasiswa();
    muatProgramStudi();
  }, []);

  return (
    <div>
      <h1>Daftar Mahasiswa</h1>

      <h2>Tambah Mahasiswa</h2>

      <form onSubmit={handleTambah}>
        <div>
          <label>Program Studi</label>
          <br />

          <select
            name="program_studi_id"
            value={form.program_studi_id}
            onChange={handleChange}
            required
            disabled={loadingProgramStudi}
          >
            <option value="">Pilih Program Studi</option>

            {programStudi.map((prodi) => (
              <option key={prodi.id} value={prodi.id}>
                {prodi.nama} ({prodi.jenjang})
              </option>
            ))}
          </select>

          {loadingProgramStudi && <p>Memuat program studi...</p>}

          {errorProgramStudi && (
            <p style={{ color: "red" }}>{errorProgramStudi}</p>
          )}

          {errorValidasi.program_studi_id && (
            <p style={{ color: "red" }}>
              {errorValidasi.program_studi_id[0]}
            </p>
          )}
        </div>

        <div>
          <label>NIM</label>
          <br />

          <input
            type="text"
            name="nim"
            value={form.nim}
            onChange={handleChange}
            required
          />

          {errorValidasi.nim && (
            <p style={{ color: "red" }}>{errorValidasi.nim[0]}</p>
          )}
        </div>

        <div>
          <label>Nama</label>
          <br />

          <input
            type="text"
            name="nama"
            value={form.nama}
            onChange={handleChange}
            required
          />

          {errorValidasi.nama && (
            <p style={{ color: "red" }}>{errorValidasi.nama[0]}</p>
          )}
        </div>

        <div>
          <label>Email</label>
          <br />

          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />

          {errorValidasi.email && (
            <p style={{ color: "red" }}>{errorValidasi.email[0]}</p>
          )}
        </div>

        <div>
          <label>Angkatan</label>
          <br />

          <input
            type="number"
            name="angkatan"
            value={form.angkatan}
            onChange={handleChange}
            required
          />

          {errorValidasi.angkatan && (
            <p style={{ color: "red" }}>{errorValidasi.angkatan[0]}</p>
          )}
        </div>

        <div>
          <label>IPK</label>
          <br />

          <input
            type="number"
            name="ipk"
            min="0"
            max="4"
            step="0.01"
            value={form.ipk}
            onChange={handleChange}
          />

          {errorValidasi.ipk && (
            <p style={{ color: "red" }}>{errorValidasi.ipk[0]}</p>
          )}
        </div>

        <div>
          <label>
            <input
              type="checkbox"
              name="aktif"
              checked={form.aktif}
              onChange={handleChange}
            />
            Mahasiswa Aktif
          </label>
        </div>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit" disabled={loadingTambah}>
          {loadingTambah ? "Menyimpan..." : "Tambah Mahasiswa"}
        </button>
      </form>

      <hr />

      <h2>Data Mahasiswa</h2>

      <button onClick={muatMahasiswa}>Muat Ulang</button>

      {loading ? (
        <p>Memuat data mahasiswa...</p>
      ) : error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : mahasiswa.length === 0 ? (
        <p>Belum ada data mahasiswa.</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>No</th>
              <th>NIM</th>
              <th>Nama</th>
              <th>Email</th>
              <th>Aksi</th>
            </tr>
          </thead>

          <tbody>
            {mahasiswa.map((mhs, index) => (
              <tr key={mhs.id ?? mhs.ID ?? mhs.nim ?? index}>
                <td>{index + 1}</td>
                <td>{mhs.nim ?? mhs.NIM}</td>
                <td>{mhs.nama ?? mhs.Nama}</td>
                <td>{mhs.email ?? mhs.Email}</td>
                <td>
                  <button
                    onClick={() =>
                      handleHapus(
                        mhs.id ?? mhs.ID,
                        mhs.nama ?? mhs.Nama
                      )
                    }
                    disabled={loadingHapus === (mhs.id ?? mhs.ID)}
                  >
                    {loadingHapus === (mhs.id ?? mhs.ID)
                      ? "Menghapus..."
                      : "Hapus"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Mahasiswa;
