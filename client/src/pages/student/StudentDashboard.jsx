import { useAuth } from "../../context/AuthContext";

const StudentDashboard = () => {
  const { user } = useAuth();

  return (
    <div className="student-dashboard">
      <div className="container">
        {/* Header */}
        <section className="dashboard-header">
          <div>
            <h1>Welcome Back, {user?.name}</h1>
            <p>
              Continue building your skills and track your learning progress.
            </p>
          </div>

          <div className="dashboard-badge">
            <span>{user?.role}</span>
          </div>
        </section>

        {/* Stats */}
        <section className="stats-grid">
          <div className="stat-card">
            <h3>Enrolled Courses</h3>
            <span>0</span>
          </div>

          <div className="stat-card">
            <h3>Completed Lessons</h3>
            <span>0</span>
          </div>

          <div className="stat-card">
            <h3>Overall Progress</h3>
            <span>0%</span>
          </div>

          <div className="stat-card">
            <h3>Certificates</h3>
            <span>0</span>
          </div>
        </section>

        {/* Main Content */}
        <div className="dashboard-grid">
          {/* My Courses */}
          <section className="dashboard-card">
            <div className="card-header">
              <h2>My Courses</h2>
            </div>

            <div className="empty-state">
              <p>You are not enrolled in any courses yet.</p>
            </div>
          </section>

          {/* Profile */}
          <section className="dashboard-card">
            <div className="card-header">
              <h2>Profile Information</h2>
            </div>

            <div className="profile-info">
              <div className="profile-row">
                <span>Name</span>
                <strong>{user?.name}</strong>
              </div>

              <div className="profile-row">
                <span>Email</span>
                <strong>{user?.email}</strong>
              </div>

              <div className="profile-row">
                <span>Role</span>
                <strong>{user?.role}</strong>
              </div>
            </div>
          </section>
        </div>

        {/* Browse Courses */}
        <section className="dashboard-card">
          <div className="card-header">
            <h2>Browse Courses</h2>
          </div>

          <div className="empty-state">
            <p>Available courses will appear here once connected to the API.</p>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="dashboard-card">
          <div className="card-header">
            <h2>Recent Activity</h2>
          </div>

          <div className="empty-state">
            <p>No recent activity found.</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default StudentDashboard;
