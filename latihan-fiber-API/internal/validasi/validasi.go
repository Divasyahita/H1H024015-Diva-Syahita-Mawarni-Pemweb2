package validasi

import (
	"fmt"

	"github.com/go-playground/validator/v10"
)

var pemeriksa = validator.New()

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
	default:
		return "Format tidak valid"
	}
}
