import { useNavigate } from "react-router-dom";

function App() {
  const navigate = useNavigate();

  return (
    <div id="main">
      <div id="container">
        <p className="h2 libertinus-mono-regular mt-4">Math Tool</p>
        <p className="info-text libertinus-mono-regular">
          Use the various tools below to solve your mathematic problems. This
          app will be updated with additional options
        </p>
        <div id="topics-container">
          <button
            className="btn btn btn-outline-dark"
            onClick={() => navigate("/linear")}
          >
            Linear
          </button>
          <button
            className="btn btn btn-outline-dark"
            onClick={() => navigate("/prime-checker")}
          >
            Prime Checker
          </button>
          <button className="btn btn btn-outline-dark">
            Quadratic (Coming Soon...)
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
