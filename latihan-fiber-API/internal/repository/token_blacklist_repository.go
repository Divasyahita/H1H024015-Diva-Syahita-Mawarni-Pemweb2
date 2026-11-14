
package repository

import (
	"crypto/sha256"
	"encoding/hex"
	"errors"
	"time"

	"gorm.io/gorm"

	"latihan-fiber-api/internal/config"
	"latihan-fiber-api/internal/model"
)

// HashToken membuat hash SHA-256 dari token JWT.
func HashToken(token string) string {
	hash := sha256.Sum256([]byte(token))
	return hex.EncodeToString(hash[:])
}

// SimpanBlacklist menyimpan hash token ke database.
func SimpanBlacklist(token string, kedaluwarsa time.Time) error {
	data := model.TokenBlacklist{
		HashToken:       HashToken(token),
		KedaluwarsaPada: kedaluwarsa,
	}

	return config.DB.Create(&data).Error
}

// PeriksaBlacklist memeriksa apakah token sudah dicabut.
func PeriksaBlacklist(token string) (bool, error) {
	var data model.TokenBlacklist

	err := config.DB.
		Where("hash_token = ? AND kedaluwarsa_pada > ?", HashToken(token), time.Now()).
		First(&data).Error

	if errors.Is(err, gorm.ErrRecordNotFound) {
		return false, nil
	}

	if err != nil {
		return false, err
	}

	return true, nil
}
