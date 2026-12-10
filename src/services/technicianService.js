
import api from "../api/api";

export const getAllTechnicians = () => api.get("/technicians/all");

export const getTechnicianById = (id) => api.get(`/technicians/${id}`);

export const createTechnician = (data) => api.post("/technicians/save", data);

export const updateTechnician = (id, data) => api.put(`/technicians/update/${id}`, data);

export const deleteTechnician = (id) => api.delete(`/technicians/delete/${id}`);

export const addTradeSkill = (technicianId, tradeSkillId) =>
    api.put(`/technicians/${technicianId}/trade-skills/${tradeSkillId}`);

export const changeServiceZone = (technicianId, zoneNumber) =>
    api.patch(`/technicians/${technicianId}/service-zone`, null, {
        params: { zoneNumber }
    });
