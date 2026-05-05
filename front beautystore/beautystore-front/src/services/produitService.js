import api from "../api/axiosConfig";

export const getProduits = () => api.get("/api/produits").then(r => r.data);
export const getByCategorie = (cat) => api.get(`/api/produits/categorie/${cat}`).then(r => r.data);