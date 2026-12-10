
import api from "../api/api";

export const getAllSubscribers = () => api.get("/subscribers/all");

export const createSubscriber = (data) => api.post("/subscribers/save", data);

export const updateSubscriber = (id, data) => api.put(`/subscribers/update/${id}`, data);

export const deleteSubscriber = (id) => api.delete(`/subscribers/delete/${id}`);

export const searchSubscribers = (lastName) =>
    api.get("/subscribers/by-last-name", { params: { lastName } });

export const getSubscribersOfTechnician = (technicianId) =>
    api.get(`/subscribers/of-technician/${technicianId}`);
