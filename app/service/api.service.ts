import api from "@/lib/axios";
import { AlatPayload, KategoriAlatPayload } from "@/types";

export const apiService = {
  //ini md kategori alat
  getMDKategoriAlat: async () => {
    const response = await api.get("/api/master-data/kategori-alat");
    return response.data;
  },
  getMDKategoriAlatByKategori: async (kategori: string) => {
    const response = await api.get(`/api/master-data/kategori-alat-by-kategori?kategori=${kategori}`);
    return response.data;
  },
  createKategoriAlat: async (payload: KategoriAlatPayload) => {
    const response = await api.post("/api/master-data/kategori-alat", payload);
    return response.data;
  },
  updateKategoriAlat: async (id: number, payload: KategoriAlatPayload) => {
    const response = await api.patch(`/api/master-data/kategori-alat/${id}`, payload);
    return response.data;
  },
  deleteKategoriAlat: async (id: number) => {
    const response = await api.delete(`/api/master-data/kategori-alat/${id}`);
    return response.data;
  },

  getMDKategorAlatByKategori: async (id: number) => {
    const response = await api.get(`/api/master-data/kategori-alat/${id}/alats`);
    return response.data;
  },

  //ini alat crud
  getAlat: async () => {
    const response = await api.get("/api/alats");
    return response.data;
  },
  postAlat: async (payload: AlatPayload) => {
    const response = await api.post("/api/alats", payload);
    return response.data;
  },
  updateAlat: async (id: number, payload: AlatPayload) => {
    const response = await api.patch(`/api/alats/${id}`, payload);
    return response.data;
  },
  deleteAlat: async (id: number) => {
    const response = await api.delete(`/api/alats/${id}`);
    return response.data;
  }
};
