import { BACKEND_AKTIF } from "./konfigurasi";
import { apiLaravel, apiFiber } from "./klien";

export const apiAktif =
  BACKEND_AKTIF === "fiber" ? apiFiber : apiLaravel;