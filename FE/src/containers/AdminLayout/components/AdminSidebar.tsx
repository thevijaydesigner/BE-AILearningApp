import { NavLink } from "react-router-dom";
import "./AdminSidebar.scss";
import dashboard from "../../../assets/Sidebar/dashboard.svg";
import Assessment from "../../../assets/Sidebar/assessment-creation.svg";
import AddCandidate from "../../../assets/Sidebar/add-candidate.svg";
import CandidateList from "../../../assets/Sidebar/candidate-list.svg";
import Settings from "../../../assets/Sidebar/settings.svg";
import AdminLogo from "../../../assets/Sidebar/logo.svg";

const AdminSidebar = () => {
  return (
    <div className="admin-sidebar">
      <div className="admin-logo">
        <img
            src={AdminLogo}
            alt="Logo" />
      </div>

      <nav className="admin-nav">
        <NavLink to="/admin/dashboard" className="admin-link">
        <img
            src={dashboard}
            alt="Dashboard"
            className="sidebar-icon"
          />
          Dashboard
        </NavLink>

        <NavLink to="/admin/assessment" className="admin-link">
          <img
            src={Assessment}
            alt="Assessment Creation"
            className="sidebar-icon"
          />
          Assessment Creation
        </NavLink>

        <NavLink to="/admin/add-candidate" className="admin-link">
          <img
            src={AddCandidate}
            alt="Add Candidate"
            className="sidebar-icon"
          />
          Add Candidate
        </NavLink>

        <NavLink to="/admin/candidate-list" className="admin-link">
          <img
            src={CandidateList}
            alt="Candidate List"
            className="sidebar-icon"
          />
          Candidate List
        </NavLink>

        {/* <NavLink to="/admin/requirement" className="admin-link">
          Requirement Creation
        </NavLink> */}

        <NavLink to="/admin/settings" className="admin-link">
        <img
            src={Settings}
            alt="Settings"
            className="sidebar-icon"
          />
          Settings
        </NavLink>
      </nav>
    </div>
  );
};

export default AdminSidebar;
