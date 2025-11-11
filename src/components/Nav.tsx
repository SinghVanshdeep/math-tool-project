import "bootstrap-icons/font/bootstrap-icons.css";
import { useNavigate } from "react-router-dom";

function Nav() {
  const navigate = useNavigate();
  return (
    <div id="navigation">
      <button id="nav-button" className="btn" onClick={() => navigate("/")}>
        <i className="bi bi-arrow-left-circle"></i>
      </button>
    </div>
  );
}

export default Nav;
