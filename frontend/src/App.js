import { useState } from "react";
import axios from 'axios'
import Header from "./components/Header";
import VoiceButton from "./components/VoiceButton";
import ChatBx from "./components/ChatBx";
import "./App.css";
function App() {
  const [messages, setMessages] = useState([]);

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.interimResults = false;

    recognition.start();

    recognition.onresult = async (event) => {
      const text = event.results[0][0].transcript;

      

      try {
        const res = await axios.post("https://voice-assistant-1-l5i0.onrender.com/tell", {
          question: text,
        });

        setMessages((prev) => [
  ...prev,
  {
    question: text,
    answer: res.data.answer,
  },
]);

        const speech = new SpeechSynthesisUtterance(res.data.answer);

        speech.lang = "en-US";

        window.speechSynthesis.speak(speech);

      } catch (err) {
        alert("Backend Error");
        console.log(err);
      }
    };
  };

  return (
    <div className="container">

      <Header />

      <VoiceButton onClick={startListening} />

      <ChatBx messages={messages} />

    </div>
  );
}

export default App;