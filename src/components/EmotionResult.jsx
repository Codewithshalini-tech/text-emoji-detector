export default function EmotionResult({ emoji, emotion }) {
  return (
    <div>
      <div className="emoji">{emoji}</div>
      <p><strong>{emotion}</strong></p>
    </div>
  );
}
