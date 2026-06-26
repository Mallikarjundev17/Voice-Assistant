import { FaMicrophone } from "react-icons/fa";
import "./VoiceButton.css";

function VoiceButton({ onClick }) {
  return (
    <div className="voice-container">

      <button
        type="button"
        className="voice-btn"
        onClick={onClick}
      >
        <FaMicrophone />
      </button>

      <h3>Tap to Speak</h3>

      <p>Your AI assistant is listening...</p>

    </div>
  );
}

export default VoiceButton;