
import api from "../api/api";

export const getAllServiceZones = () => api.get("/service-zones/all");

export const getFreeServiceZones = () => api.get("/service-zones/free");

export const createServiceZone = (data) => api.post("/service-zones/save", data);

export const updateServiceZone = (id, data) => api.put(`/service-zones/update/${id}`, data);

export const deleteServiceZone = (id) => api.delete(`/service-zones/delete/${id}`);
