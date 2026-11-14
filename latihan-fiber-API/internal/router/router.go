
package router

import (
	"latihan-fiber-api/internal/handler"
	"latihan-fiber-api/internal/middleware"

	"github.com/gofiber/fiber/v3"
)

func Daftarkan(app *fiber.App) {

	// Endpoint status API
	app.Get("/api/status", func(c fiber.Ctx) error {
		return c.JSON(fiber.Map{
			"sukses": true,
			"pesan":  "API Fiber aktif",
		})
	})

	// Endpoint autentikasi (publik)
	auth := app.Group("/api/auth")

	auth.Post("/registrasi", handler.Registrasi)
	auth.Post("/login", handler.Login)
	auth.Post("/segarkan", handler.SegarkanToken)

	// Grup endpoint yang membutuhkan token JWT
	terlindungi := app.Group("/api", middleware.Autentikasi())

	// Endpoint profil dan logout
	terlindungi.Get("/auth/profil", handler.Profil)
	terlindungi.Post("/auth/logout", handler.Logout)

	// Endpoint mahasiswa (memerlukan JWT)
	mahasiswa := terlindungi.Group("/mahasiswa")

	mahasiswa.Get("/", handler.DaftarMahasiswa)
	mahasiswa.Get("/nim/:nim", handler.CariMahasiswaNim)
	mahasiswa.Get("/:id", handler.DetailMahasiswa)

	// Tambah dan ubah mahasiswa: admin atau dosen
	mahasiswa.Post(
		"/",
		middleware.HanyaPeran("admin", "dosen"),
		handler.TambahMahasiswa,
	)

	mahasiswa.Put(
		"/:id",
		middleware.HanyaPeran("admin", "dosen"),
		handler.PerbaruiMahasiswa,
	)

	// Hapus mahasiswa: hanya admin
	mahasiswa.Delete(
		"/:id",
		middleware.HanyaPeran("admin"),
		handler.HapusMahasiswa,
	)

	// Pemulihan mahasiswa
	mahasiswa.Post("/:id/pulihkan", handler.PulihkanMahasiswa)

	// Endpoint Mata Kuliah (tetap menggunakan API Key)
	mataKuliah := app.Group("/api/mata-kuliah")
	mataKuliah.Use(middleware.KunciApi())

	mataKuliah.Get("/", handler.DaftarMataKuliah)
	mataKuliah.Post("/", handler.TambahMataKuliah)
	mataKuliah.Get("/:id", handler.DetailMataKuliah)
	mataKuliah.Put("/:id", handler.PerbaruiMataKuliah)
	mataKuliah.Delete("/:id", handler.HapusMataKuliah)

	// Endpoint Program Studi (tetap menggunakan API Key)
	app.Get(
		"/api/program-studi",
		middleware.KunciApi(),
		handler.DaftarProgramStudi,
	)
}
