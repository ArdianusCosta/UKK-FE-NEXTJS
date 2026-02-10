import api from "@/lib/axios";
import axios from "axios";

export const apiService = {
    //ini md kategori alat
    getMDKategoriAlat: () => {
        return api.get("/api/master-data/kategori-alat");
    },
    createKategoriAlat(payload: { nama_kategori_alat: string }) {
        return api.post("/api/master-data/kategori-alat", payload)
    },
    updateKategoriAlat(id: number, payload: { nama_kategori_alat: string }) {
    return api.put(`/api/master-data/kategori-alat/${id}`, payload)
    },
    deleteKategoriAlat(id: number) {
        return api.delete(`/api/master-data/kategori-alat/${id}`)
    },
};
