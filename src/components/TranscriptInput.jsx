function TranscriptInput({ transcript, setTranscript }) {
  return (
    <div>
      <h2>Meeting Transcript</h2>

      <textarea
        rows="10"
        placeholder="Paste transcript or use voice recording..."
        value={transcript}
        onChange={(e) => setTranscript(e.target.value)}
        style={{
          width: "100%",
          padding: "15px",
          borderRadius: "10px",
          border: "1px solid #ccc",
          fontSize: "16px",
        }}
      />
    </div>
  );
}

export default TranscriptInput;
