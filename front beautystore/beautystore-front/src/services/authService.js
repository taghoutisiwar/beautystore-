import api from "../api/axiosConfig";

export const login = async (email, motDePasse) => {
  const res = await api.post("/api/auth/login", { email, motDePasse });
  localStorage.setItem("token", res.data.token);
  return res.data;
};

export const register = async (data) => {
  const res = await api.post("/api/auth/register", data);
  localStorage.setItem("token", res.data.token);
  return res.data;
};

export const logout = () => localStorage.removeItem("token");