import { useState } from "react";
import TranscriptInput from "./components/TranscriptInput";
import SummaryOutput from "./components/SummaryOutput";
import { generateMeetingSummary } from "./services/geminiService";
import VoiceRecorder from "./components/VoiceRecorder";
import MeetingStats from "./components/MeetingStats";
import Login from "./pages/Login";

function App() {
  const [user, setUser] = useState(null);
  const [transcript, setTranscript] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [meetingTitle, setMeetingTitle] = useState("");

  const handleGenerateSummary = async () => {
    if (!transcript.trim()) return;

    setLoading(true);

    try {
      const result = await generateMeetingSummary(transcript);

      setSummary(result);

      const meeting = {
        title: meetingTitle,
        transcript,
        summary: result,
        date: new Date().toLocaleString(),
      };

      const existingMeetings =
        JSON.parse(localStorage.getItem("meetings")) || [];

      existingMeetings.push(meeting);

      localStorage.setItem("meetings", JSON.stringify(existingMeetings));
    } catch (error) {
      console.error(error);
      setSummary("Failed to generate summary.");
    } finally {
      setLoading(false);
    }
  };
  const clearTranscript = () => {
    setTranscript("");
    setSummary("");
  };
  const copyTranscript = async () => {
    await navigator.clipboard.writeText(transcript);
    setMessage("Transcript copied!");

    setTimeout(() => {
      setMessage("");
    }, 2000);
  };

  const copySummary = async () => {
    await navigator.clipboard.writeText(summary);
    setMessage("Summary copied!");

    setTimeout(() => {
      setMessage("");
    }, 2000);
  };
  const downloadSummary = () => {
    const blob = new Blob([summary], {
      type: "text/plain",
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = "meeting-summary.txt";

    a.click();

    URL.revokeObjectURL(url);
  };
  const handleLogout = () => {
    setUser(null);
  };
  const sendToGmail = () => {
    const subject = encodeURIComponent(meetingTitle || "Meeting Summary");

    const body = encodeURIComponent(`
Meeting Title: ${meetingTitle}

=== AI SUMMARY ===

${summary}

=== TRANSCRIPT ===

${transcript}
  `);

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&su=${subject}&body=${body}`;

    window.open(gmailUrl, "_blank");
  };

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "40px auto",
        padding: "20px",
        borderRadius: "5px",
      }}
    >
      <h1>AI Meeting Assistant</h1>
      <MeetingStats transcript={transcript} summary={summary} />
      <input
        type="text"
        placeholder="Meeting Title"
        value={meetingTitle}
        onChange={(e) => setMeetingTitle(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "20px",
          borderRadius: "10px",
          border: "1px solid #ccc",
          borderTop: "10px",
        }}
      />
      <TranscriptInput transcript={transcript} setTranscript={setTranscript} />
      <VoiceRecorder setTranscript={setTranscript} />

      <button
        onClick={handleGenerateSummary}
        disabled={loading}
        style={{
          padding: "10px 20px",
          marginTop: "20px",
          cursor: loading ? "not-allowed" : "pointer",
          borderRadius: "5px",
        }}
      >
        {loading ? "Analyzing Meeting..." : "Generate Summary"}
      </button>
      <button
        onClick={clearTranscript}
        style={{
          marginLeft: "10px",
          padding: "10px 20px",
          borderRadius: "5px",
        }}
      >
        Clear
      </button>
      <button
        onClick={copyTranscript}
        style={{
          marginLeft: "10px",
          padding: "10px 20px",
          borderRadius: "5px",
        }}
      >
        Copy Transcript
      </button>

      {summary && (
        <button
          onClick={copySummary}
          style={{
            marginLeft: "10px",
            padding: "10px 20px",
            borderRadius: "5px",
          }}
        >
          Copy Summary
        </button>
      )}

      {message && (
        <p
          style={{
            marginTop: "10px",
            color: "green",
            fontWeight: "bold",
          }}
        >
          {message}
        </p>
      )}
      {summary && (
        <button
          onClick={downloadSummary}
          style={{
            marginLeft: "10px",
            padding: "10px 20px",
            borderRadius: "5px",
          }}
        >
          Download Summary
        </button>
      )}
      {summary && (
        <button
          onClick={sendToGmail}
          style={{
            marginLeft: "10px",
            padding: "10px 20px",
            borderRadius: "5px",
          }}
        >
          📧 Send via Gmail
        </button>
      )}
      <button
        onClick={handleLogout}
        style={{
          marginBottom: "20px",
          padding: "8px 16px",
          marginLeft: "10px",
          borderRadius: "5px",
        }}
      >
        Logout
      </button>

      <SummaryOutput summary={summary} />
    </div>
  );
}

export default App;
