function MeetingStats({ transcript, summary }) {
  const wordCount = transcript
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const summaryWords = summary
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        marginTop: "20px",
        padding: "15px",
        border: "1px solid #ddd",
        borderRadius: "10px",
      }}
    >
      <div>
        <strong>Transcript Words:</strong> {wordCount}
      </div>

      <div>
        <strong>Summary Words:</strong> {summaryWords}
      </div>
    </div>
  );
}

export default MeetingStats;