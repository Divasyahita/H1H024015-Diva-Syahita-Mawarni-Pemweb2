import { apiAktif } from "./apiAktif";

export const ambilProgramStudi = async () => {
  const response = await apiAktif.get("/program-studi");
  return response.data;
};
