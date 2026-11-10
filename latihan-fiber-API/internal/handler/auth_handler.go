package handler

import (
	"latihan-fiber-api/internal/auth"
	"latihan-fiber-api/internal/config"
	"latihan-fiber-api/internal/model"
	"latihan-fiber-api/internal/validasi"

	"github.com/gofiber/fiber/v3"
	"golang.org/x/crypto/bcrypt"
)

func Registrasi(c fiber.Ctx) error {
	var permintaan PermintaanRegistrasi

	if err := c.Bind().Body(&permintaan); err != nil {
		return fiber.NewError(fiber.StatusBadRequest, "Format data tidak valid")
	}

	galat := validasi.Periksa(permintaan)
	if len(galat) > 0 {
		return c.Status(fiber.StatusUnprocessableEntity).JSON(fiber.Map{
			"sukses": false,
			"pesan":  "Validasi data gagal",
			"galat":  galat,
		})
	}

	var penggunaLama model.Pengguna
	if err := config.DB.Where("email = ?", permintaan.Email).First(&penggunaLama).Error; err == nil {
		return fiber.NewError(fiber.StatusConflict, "Email sudah terdaftar")
	}

	hashSandi, err := bcrypt.GenerateFromPassword(
		[]byte(permintaan.KataSandi),
		bcrypt.DefaultCost,
	)
	if err != nil {
		return fiber.NewError(fiber.StatusInternalServerError, "Gagal memproses kata sandi")
	}

	pengguna := model.Pengguna{
		Nama:      permintaan.Nama,
		Email:     permintaan.Email,
		KataSandi: string(hashSandi),
		Peran:     "mahasiswa",
	}

	if err := config.DB.Create(&pengguna).Error; err != nil {
		return fiber.NewError(fiber.StatusInternalServerError, "Gagal menyimpan data pengguna")
	}

	return c.Status(fiber.StatusCreated).JSON(fiber.Map{
		"sukses": true,
		"pesan":  "Registrasi berhasil",
		"data": fiber.Map{
			"id":    pengguna.ID,
			"nama":  pengguna.Nama,
			"email": pengguna.Email,
			"peran": pengguna.Peran,
		},
	})
}

func Login(c fiber.Ctx) error {
	var permintaan PermintaanLogin

	if err := c.Bind().Body(&permintaan); err != nil {
		return fiber.NewError(fiber.StatusBadRequest, "Format data tidak valid")
	}

	galat := validasi.Periksa(permintaan)
	if len(galat) > 0 {
		return c.Status(fiber.StatusUnprocessableEntity).JSON(fiber.Map{
			"sukses": false,
			"pesan":  "Validasi data gagal",
			"galat":  galat,
		})
	}

	var pengguna model.Pengguna
	if err := config.DB.Where("email = ?", permintaan.Email).First(&pengguna).Error; err != nil {
		return fiber.NewError(fiber.StatusUnauthorized, "Email atau kata sandi salah")
	}

	err := bcrypt.CompareHashAndPassword(
		[]byte(pengguna.KataSandi),
		[]byte(permintaan.KataSandi),
	)
	if err != nil {
		return fiber.NewError(fiber.StatusUnauthorized, "Email atau kata sandi salah")
	}

	konf := config.Muat()
	token, err := auth.TerbitkanToken(
		pengguna.ID,
		pengguna.Peran,
		konf.JwtSecret,
		konf.JwtTtlMenit,
	)
	if err != nil {
		return fiber.NewError(fiber.StatusInternalServerError, "Gagal membuat token")
	}

	return c.JSON(fiber.Map{
		"sukses": true,
		"pesan":  "Login berhasil",
		"data": fiber.Map{
			"token":                   token,
			"tipe_token":              "Bearer",
			"kedaluwarsa_dalam_menit": konf.JwtTtlMenit,
			"pengguna": fiber.Map{
				"id":    pengguna.ID,
				"nama":  pengguna.Nama,
				"email": pengguna.Email,
				"peran": pengguna.Peran,
			},
		},
	})
}

func Profil(c fiber.Ctx) error {
	idPengguna := c.Locals("id_pengguna")

	var pengguna model.Pengguna
	if err := config.DB.First(&pengguna, idPengguna).Error; err != nil {
		return fiber.NewError(fiber.StatusNotFound, "Pengguna tidak ditemukan")
	}

	return c.JSON(fiber.Map{
		"sukses": true,
		"pesan":  "Profil pengguna berhasil diambil",
		"data": fiber.Map{
			"id":    pengguna.ID,
			"nama":  pengguna.Nama,
			"email": pengguna.Email,
			"peran": pengguna.Peran,
		},
	})
}
