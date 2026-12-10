
import api from "../api/api";

export const getAllTradeSkills = () => api.get("/trade-skills/all");

export const createTradeSkill = (data) => api.post("/trade-skills/save", data);

export const updateTradeSkill = (id, data) => api.put(`/trade-skills/update/${id}`, data);

export const deleteTradeSkill = (id) => api.delete(`/trade-skills/delete/${id}`);
