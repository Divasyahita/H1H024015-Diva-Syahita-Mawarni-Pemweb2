
package validasi

import (
	"fmt"
	"strings"

	"github.com/go-playground/validator/v10"
)

var pemeriksa = validator.New()

func init() {
	err := pemeriksa.RegisterValidation("nim_unsoed", func(fl validator.FieldLevel) bool {
		nim := fl.Field().String()

		if len(nim) != 9 || !strings.HasPrefix(nim, "H1H") {
			return false
		}

		for _, karakter := range nim[3:] {
			if karakter < '0' || karakter > '9' {
				return false
			}
		}

		return true
	})

	if err != nil {
		panic(err)
	}
}

type PesanGalat struct {
	Field string `json:"field"`
	Pesan string `json:"pesan"`
}

func Periksa(data any) []PesanGalat {
	err := pemeriksa.Struct(data)

	if err == nil {
		return nil
	}

	var daftarGalat []PesanGalat

	for _, err := range err.(validator.ValidationErrors) {
		daftarGalat = append(daftarGalat, PesanGalat{
			Field: err.Field(),
			Pesan: susunPesan(err),
		})
	}

	return daftarGalat
}

func susunPesan(err validator.FieldError) string {
	switch err.Tag() {
	case "required":
		return "Wajib diisi"
	case "email":
		return "Format email tidak valid"
	case "min":
		return fmt.Sprintf("Minimal %s karakter", err.Param())
	case "max":
		return fmt.Sprintf("Maksimal %s karakter", err.Param())
	case "gte":
		return fmt.Sprintf("Nilai minimal %s", err.Param())
	case "lte":
		return fmt.Sprintf("Nilai maksimal %s", err.Param())
	case "nim_unsoed":
		return "NIM harus diawali H1H dan diikuti 6 angka"
	default:
		return "Format tidak valid"
	}
}
