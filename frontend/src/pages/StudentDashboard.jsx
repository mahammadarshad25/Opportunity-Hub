

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    getAllOpportunities
} from "../services/opportunityService";
import {
    applyForOpportunity,
    getMyApplications
} from "../services/applicationService";

function StudentDashboard() {
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const [activeTab, setActiveTab] = useState("opportunities");
    const [opportunities, setOpportunities] = useState([]);
    const [applications, setApplications] = useState([]);
    const [search, setSearch] = useState("");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [selectedOpportunity, setSelectedOpportunity] = useState(null);
    const [resume, setResume] = useState(null);
    const [coverLetter, setCoverLetter] = useState("");
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (!localStorage.getItem("token")) {
            navigate("/login");
            return;
        }

        loadDashboard();
    }, []);

    const loadDashboard = async () => {
        try {
            setLoading(true);
            setError("");

            const [opportunityResponse, applicationResponse] =
                await Promise.all([
                    getAllOpportunities(),
                    getMyApplications()
                ]);

            setOpportunities(opportunityResponse.opportunities || []);
            setApplications(applicationResponse.applications || []);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load dashboard. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    const handleApply = async (event) => {
        event.preventDefault();

        if (!resume) {
            setError("Please select your resume.");
            return;
        }

        try {
            setSubmitting(true);
            setError("");
            setSuccess("");

            const response = await applyForOpportunity(
                selectedOpportunity._id,
                resume,
                coverLetter
            );

            setSuccess(response.message || "Application submitted successfully!");

            setSelectedOpportunity(null);
            setResume(null);
            setCoverLetter("");

            await loadDashboard();

            setActiveTab("applications");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to submit application. Please try again."
            );
        } finally {
            setSubmitting(false);
        }
    };

    const filteredOpportunities = opportunities.filter((opportunity) => {
        const searchText = search.toLowerCase();

        return (
            opportunity.title?.toLowerCase().includes(searchText) ||
            opportunity.company?.toLowerCase().includes(searchText) ||
            opportunity.location?.toLowerCase().includes(searchText) ||
            opportunity.type?.toLowerCase().includes(searchText)
        );
    });

    const hasApplied = (opportunityId) => {
        return applications.some(
            (application) =>
                application.opportunity?._id === opportunityId
        );
    };

    const formatDate = (date) => {
        if (!date) return "Not specified";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    };

    return (
        <div className="dashboard-container">

            <header className="dashboard-header">
                <h2>OpportunityHub</h2>

                <div className="student-header-actions">
                    <span>Welcome, {user.name || "Student"}</span>
                    <button onClick={handleLogout}>Logout</button>
                </div>
            </header>

            <main className="dashboard-content">

                <section className="student-welcome">
                    <div>
                        <p className="student-eyebrow">STUDENT DASHBOARD</p>
                        <h1>Hello, {user.name || "Student"}!</h1>
                        <p>
                            Explore opportunities, apply for positions
                            and track your applications.
                        </p>
                    </div>
                </section>

                <section className="student-stats">

                    <div className="student-stat-card">
                        <span>Available Opportunities</span>
                        <h2>{opportunities.length}</h2>
                    </div>

                    <div className="student-stat-card">
                        <span>My Applications</span>
                        <h2>{applications.length}</h2>
                    </div>

                    <div className="student-stat-card">
                        <span>Shortlisted</span>
                        <h2>
                            {applications.filter(
                                (application) =>
                                    application.status === "Shortlisted"
                            ).length}
                        </h2>
                    </div>

                </section>

                <div className="student-tabs">
                    <button
                        className={activeTab === "opportunities" ? "active" : ""}
                        onClick={() => {
                            setActiveTab("opportunities");
                            setError("");
                            setSuccess("");
                        }}
                    >
                        Explore Opportunities
                    </button>

                    <button
                        className={activeTab === "applications" ? "active" : ""}
                        onClick={() => {
                            setActiveTab("applications");
                            setError("");
                            setSuccess("");
                        }}
                    >
                        My Applications
                    </button>
                </div>

                {error && (
                    <div className="student-message student-error">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="student-message student-success">
                        {success}
                    </div>
                )}

                {loading ? (
                    <div className="student-empty">
                        Loading dashboard...
                    </div>
                ) : (

                    <>
                        {activeTab === "opportunities" && (
                            <section className="student-section">

                                <div className="student-section-heading">
                                    <div>
                                        <h2>Explore Opportunities</h2>
                                        <p>
                                            Find internships and jobs that match your interests.
                                        </p>
                                    </div>

                                    <input
                                        type="text"
                                        placeholder="Search by title, company or location..."
                                        value={search}
                                        onChange={(event) =>
                                            setSearch(event.target.value)
                                        }
                                    />
                                </div>

                                {filteredOpportunities.length === 0 ? (
                                    <div className="student-empty">
                                        No opportunities found.
                                    </div>
                                ) : (

                                    <div className="opportunity-grid">

                                        {filteredOpportunities.map((opportunity) => (
                                            <article
                                                className="opportunity-card"
                                                key={opportunity._id}
                                            >
                                                <div className="opportunity-card-top">
                                                    <span className="opportunity-type">
                                                        {opportunity.type}
                                                    </span>

                                                    <span className="opportunity-deadline">
                                                        Deadline: {formatDate(opportunity.deadline)}
                                                    </span>
                                                </div>

                                                <h3>{opportunity.title}</h3>

                                                <p className="opportunity-company">
                                                    {opportunity.company}
                                                </p>

                                                <p className="opportunity-description">
                                                    {opportunity.description}
                                                </p>

                                                <div className="opportunity-details">
                                                    <span>
                                                        Location: {opportunity.location}
                                                    </span>

                                                    <span>
                                                        Stipend: {opportunity.stipend || "Not specified"}
                                                    </span>
                                                </div>

                                                {opportunity.skills?.length > 0 && (
                                                    <div className="opportunity-skills">
                                                        {opportunity.skills.map((skill, index) => (
                                                            <span key={index}>{skill}</span>
                                                        ))}
                                                    </div>
                                                )}

                                                {hasApplied(opportunity._id) ? (
                                                    <button
                                                        className="applied-button"
                                                        disabled
                                                    >
                                                        Already Applied
                                                    </button>
                                                ) : (
                                                    <button
                                                        className="apply-button"
                                                        onClick={() => {
                                                            setSelectedOpportunity(opportunity);
                                                            setResume(null);
                                                            setCoverLetter("");
                                                            setError("");
                                                            setSuccess("");
                                                        }}
                                                    >
                                                        Apply Now
                                                    </button>
                                                )}

                                                {selectedOpportunity?._id === opportunity._id && (
                                                    <form
                                                        className="application-form"
                                                        onSubmit={handleApply}
                                                    >
                                                        <h4>Apply for {opportunity.title}</h4>

                                                        <label>Upload Resume (PDF, DOC or DOCX)</label>

                                                        <input
                                                            type="file"
                                                            accept=".pdf,.doc,.docx"
                                                            required
                                                            onChange={(event) =>
                                                                setResume(event.target.files[0] || null)
                                                            }
                                                        />

                                                        <label>Cover Letter (Optional)</label>

                                                        <textarea
                                                            rows="4"
                                                            maxLength="2000"
                                                            placeholder="Write a short cover letter..."
                                                            value={coverLetter}
                                                            onChange={(event) =>
                                                                setCoverLetter(event.target.value)
                                                            }
                                                        />

                                                        <div className="application-form-actions">
                                                            <button
                                                                type="submit"
                                                                disabled={submitting}
                                                            >
                                                                {submitting ? "Submitting..." : "Submit Application"}
                                                            </button>

                                                            <button
                                                                type="button"
                                                                className="cancel-apply"
                                                                onClick={() => {
                                                                    setSelectedOpportunity(null);
                                                                    setResume(null);
                                                                }}
                                                            >
                                                                Cancel
                                                            </button>
                                                        </div>
                                                    </form>
                                                )}

                                            </article>
                                        ))}

                                    </div>
                                )}

                            </section>
                        )}

                        {activeTab === "applications" && (
                            <section className="student-section">

                                <div className="student-section-heading">
                                    <div>
                                        <h2>My Applications</h2>
                                        <p>
                                            Track the status of opportunities you have applied for.
                                        </p>
                                    </div>
                                </div>

                                {applications.length === 0 ? (
                                    <div className="student-empty">
                                        <h3>No applications yet</h3>
                                        <p>
                                            Explore opportunities and submit your first application.
                                        </p>

                                        <button
                                            className="apply-button"
                                            onClick={() => setActiveTab("opportunities")}
                                        >
                                            Explore Opportunities
                                        </button>
                                    </div>
                                ) : (

                                    <div className="applications-list">

                                        {applications.map((application) => (
                                            <article
                                                className="application-card"
                                                key={application._id}
                                            >
                                                <div>
                                                    <h3>
                                                        {application.opportunity?.title || "Opportunity"}
                                                    </h3>

                                                    <p>
                                                        {application.opportunity?.company || "Company"}
                                                    </p>

                                                    <div className="application-meta">
                                                        <span>
                                                            Applied: {formatDate(application.createdAt)}
                                                        </span>

                                                        <span>
                                                            Location: {application.opportunity?.location || "Not specified"}
                                                        </span>
                                                    </div>
                                                </div>

                                                <span
                                                    className={`application-status status-${(application.status || "Pending").toLowerCase().replace(/\s+/g, "-")}`}
                                                >
                                                    {application.status}
                                                </span>
                                            </article>
                                        ))}

                                    </div>
                                )}

                            </section>
                        )}
                    </>
                )}

            </main>
        </div>
    );
}

export default StudentDashboard;

