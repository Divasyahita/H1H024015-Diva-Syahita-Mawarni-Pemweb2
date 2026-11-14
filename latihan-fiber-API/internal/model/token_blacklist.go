package model

import "time"

type TokenBlacklist struct {
	ID             uint      `gorm:"primaryKey" json:"id"`
	HashToken      string    `gorm:"size:64;uniqueIndex;not null" json:"-"`
	KedaluwarsaPada time.Time `gorm:"index;not null" json:"kedaluwarsa_pada"`
	CreatedAt      time.Time `json:"dibuat_pada"`
}
