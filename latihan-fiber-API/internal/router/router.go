
package router

import (
	"latihan-fiber-api/internal/handler"
	"latihan-fiber-api/internal/middleware"

	"github.com/gofiber/fiber/v3"
)

func Daftarkan(app *fiber.App) {

	app.Get("/api/status", func(c fiber.Ctx) error {
		return c.JSON(fiber.Map{
			"sukses": true,
			"pesan":  "API Fiber aktif",
		})
	})

	auth := app.Group("/api/auth")

	auth.Post("/registrasi", handler.Registrasi)
	auth.Post("/login", handler.Login)
	auth.Post("/segarkan", handler.SegarkanToken)

	terlindungi := app.Group("/api", middleware.Autentikasi())

	terlindungi.Get("/auth/profil", handler.Profil)
	terlindungi.Post("/auth/logout", handler.Logout)

	mahasiswa := terlindungi.Group("/mahasiswa")

	mahasiswa.Get("/", handler.DaftarMahasiswa)
	mahasiswa.Get("/nim/:nim", handler.CariMahasiswaNim)
	mahasiswa.Get("/:id", handler.DetailMahasiswa)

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

	mahasiswa.Delete(
		"/:id",
		middleware.HanyaPeran("admin"),
		handler.HapusMahasiswa,
	)

	mahasiswa.Post("/:id/pulihkan", handler.PulihkanMahasiswa)

	mataKuliah := app.Group("/api/mata-kuliah")
	mataKuliah.Use(middleware.KunciApi())

	mataKuliah.Get("/", handler.DaftarMataKuliah)
	mataKuliah.Post("/", handler.TambahMataKuliah)
	mataKuliah.Get("/:id", handler.DetailMataKuliah)
	mataKuliah.Put("/:id", handler.PerbaruiMataKuliah)
	mataKuliah.Delete("/:id", handler.HapusMataKuliah)

	app.Get(
		"/api/program-studi",
		middleware.KunciApi(),
		handler.DaftarProgramStudi,
	)
}
