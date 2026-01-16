import BaseCard from "./BaseCard";

export default function EmotionCard({ emoji = "😄", label = "HAPPY" }) {
  return (
    <BaseCard title="Current Emotion">
      <div className="flex flex-col items-center">
        <span className="text-6xl">{emoji}</span>
        <p className="mt-2 text-lg font-medium">{label}</p>
      </div>
    </BaseCard>
  );
}
