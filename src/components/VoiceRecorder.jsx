import { useState, useRef } from "react";

function VoiceRecorder({ setTranscript }) {
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Speech Recognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = "en-IN";
    console.log("Starting recognition...");
    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const result = event.results[event.results.length - 1][0].transcript;

      console.log("Transcript:", result);

      setTranscript((prev) => prev + " " + result);
    };
    recognition.onerror = (event) => {
      console.error("Speech Recognition Error:", event.error);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  return (
    <div style={{ marginTop: "20px" }}>
      {!isListening ? (
        <button
          onClick={startListening}
          style={{
            padding: "10px 20px",
            cursor: "pointer",
            borderRadius: "5px",
          }}
        >
          🎤 Start Recording
        </button>
      ) : (
        <button
          onClick={stopListening}
          style={{
            padding: "10px 20px",
            cursor: "pointer",
            borderRadius: "5px",
          }}
        >
          ⏹ Stop Recording
        </button>
      )}
    </div>
  );
}

export default VoiceRecorder;
