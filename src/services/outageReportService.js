
import api from "../api/api";

export const getAllOutageReports = () => api.get("/outage-reports/all");

export const getOutageReportById = (id) => api.get(`/outage-reports/${id}`);

export const createOutageReport = (data) => api.post("/outage-reports/save", data);

export const getOutageReportsByStatus = (status) =>
    api.get("/outage-reports/by-status", { params: { status } });

export const updateOutageReportStatus = (id, status) =>
    api.patch(`/outage-reports/${id}/status`, null, { params: { status } });

export const deleteOutageReport = (id) =>
    api.delete(`/outage-reports/delete/${id}`);
