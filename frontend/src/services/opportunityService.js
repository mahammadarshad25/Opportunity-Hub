
import api from "../api/axios";

// GET ALL ACTIVE OPPORTUNITIES
export const getAllOpportunities = async () => {
    const response = await api.get("/opportunities");
    return response.data;
};

// GET SINGLE OPPORTUNITY
export const getOpportunityById = async (id) => {
    const response = await api.get(`/opportunities/${id}`);
    return response.data;
};

// CREATE OPPORTUNITY
export const createOpportunity = async (opportunityData) => {
    const response = await api.post("/opportunities", opportunityData);
    return response.data;
};

// UPDATE OPPORTUNITY
export const updateOpportunity = async (id, opportunityData) => {
    const response = await api.put(
        `/opportunities/${id}`,
        opportunityData
    );
    return response.data;
};

// DELETE OPPORTUNITY
export const deleteOpportunity = async (id) => {
    const response = await api.delete(`/opportunities/${id}`);
    return response.data;
};
