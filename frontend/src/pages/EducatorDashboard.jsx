
import { useNavigate, Link } from "react-router-dom";

function EducatorDashboard() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const handleLogout = () => {
        localStorage.clear();
        navigate("/login");
    };

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h2>OpportunityHub</h2>
                <button onClick={handleLogout}>Logout</button>
            </header>

            <main className="dashboard-content">
                <h1>Welcome, {user.name || "Educator"}! 👋</h1>
                <p>Manage opportunities and connect with talented students.</p>

                <div className="dashboard-cards">
                    <div className="dashboard-card">
                        <h3>📢 Post Opportunities</h3>
                        <p>Create and publish internships and job opportunities.</p>
                        <Link to="/">Get Started →</Link>
                    </div>

                    <div className="dashboard-card">
                        <h3>📋 Manage Opportunities</h3>
                        <p>View and manage your published opportunities.</p>
                    </div>

                    <div className="dashboard-card">
                        <h3>👥 Applications</h3>
                        <p>Review applications submitted by students.</p>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default EducatorDashboard;
