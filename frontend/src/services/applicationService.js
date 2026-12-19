
import api from "../api/axios";

// APPLY FOR OPPORTUNITY
export const applyForOpportunity = async (
    opportunityId,
    resume,
    coverLetter
) => {
    const formData = new FormData();

    formData.append("opportunityId", opportunityId);
    formData.append("resume", resume);
    formData.append("coverLetter", coverLetter || "");

    const response = await api.post(
        "/applications/apply",
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        }
    );

    return response.data;
};

// GET STUDENT APPLICATIONS
export const getMyApplications = async () => {
    const response = await api.get(
        "/applications/my-applications"
    );

    return response.data;
};

// GET APPLICATIONS FOR EDUCATOR'S OPPORTUNITY
export const getOpportunityApplications = async (opportunityId) => {
    const response = await api.get(
        `/applications/opportunity/${opportunityId}`
    );

    return response.data;
};

// UPDATE APPLICATION STATUS
export const updateApplicationStatus = async (
    applicationId,
    status
) => {
    const response = await api.put(
        `/applications/${applicationId}/status`,
        { status }
    );

    return response.data;
};
