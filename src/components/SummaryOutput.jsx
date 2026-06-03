function SummaryOutput({ summary }) {
  if (!summary) return null;

  return (
    <div
      style={{
        marginTop: "30px",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "10px",
      }}
    >
      <h2>Meeting Analysis</h2>

      <pre
        style={{
          whiteSpace: "pre-wrap",
          fontFamily: "inherit",
        }}
      >
        {summary}
      </pre>
    </div>
  );
}

export default SummaryOutput;