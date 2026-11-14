
package middleware

import (
	"strconv"
	"strings"

	"latihan-fiber-api/internal/auth"
	"latihan-fiber-api/internal/config"
	"latihan-fiber-api/internal/repository"

	"github.com/gofiber/fiber/v3"
)

func Autentikasi() fiber.Handler {
	return func(c fiber.Ctx) error {
		header := c.Get("Authorization")

		if header == "" {
			return fiber.NewError(
				fiber.StatusUnauthorized,
				"Token autentikasi diperlukan",
			)
		}

		bagian := strings.SplitN(header, " ", 2)

		if len(bagian) != 2 || bagian[0] != "Bearer" {
			return fiber.NewError(
				fiber.StatusUnauthorized,
				"Format token tidak valid",
			)
		}

		tokenString := bagian[1]

		konf := config.Muat()

		klaim, err := auth.PeriksaToken(tokenString, konf.JwtSecret)
		if err != nil {
			return fiber.NewError(
				fiber.StatusUnauthorized,
				"Token tidak valid atau sudah kedaluwarsa",
			)
		}

		// Periksa apakah token sudah masuk blacklist.
		diblokir, err := repository.PeriksaBlacklist(tokenString)
		if err != nil {
			return fiber.NewError(
				fiber.StatusInternalServerError,
				"Gagal memeriksa status token",
			)
		}

		if diblokir {
			return fiber.NewError(
				fiber.StatusUnauthorized,
				"Token sudah dicabut atau logout",
			)
		}

		idPengguna, err := strconv.ParseUint(klaim.Subject, 10, 64)
		if err != nil {
			return fiber.NewError(
				fiber.StatusUnauthorized,
				"Identitas pengguna tidak valid",
			)
		}

		c.Locals("id_pengguna", uint(idPengguna))
		c.Locals("peran", klaim.Peran)

		return c.Next()
	}
}

func HanyaPeran(peranDiizinkan ...string) fiber.Handler {
	return func(c fiber.Ctx) error {
		peranPengguna := c.Locals("peran")

		for _, peran := range peranDiizinkan {
			if peranPengguna == peran {
				return c.Next()
			}
		}

		return fiber.NewError(
			fiber.StatusForbidden,
			"Anda tidak memiliki izin untuk mengakses fitur ini",
		)
	}
}
