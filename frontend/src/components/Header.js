import { FaRobot } from "react-icons/fa";
import "./Header.css";

function Header() {
  return (
    <div className="header">
      <div className="logo">
        <FaRobot />
      </div>

      <h1>Nova AI Assistant</h1>

      <p>
        Your intelligent voice companion.
        Ask anything using your voice.
      </p>
    </div>
  );
}

export default Header;