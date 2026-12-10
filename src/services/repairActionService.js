
import api from "../api/api";

export const createRepairAction = (data, outageReportId) =>
    api.post("/repair-actions/save", data, {
        params: { outageReportId }
    });

export const getRepairActionsBySubscriber = (meterNumber) =>
    api.get(`/repair-actions/subscriber/${meterNumber}`);

export const deleteRepairAction = (id) =>
    api.delete(`/repair-actions/delete/${id}`);
