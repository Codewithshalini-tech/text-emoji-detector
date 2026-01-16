import BaseCard from "./BaseCard";

export default function HistoryCard({ history = [] }) {
  return (
    <BaseCard title="Emotion History">
      <ul className="space-y-2 text-sm">
        {history.length === 0 ? (
          <li className="text-gray-500">No history yet</li>
        ) : (
          history.map((item, i) => (
            <li key={i}>
              {item.emoji} {item.label}
            </li>
          ))
        )}
      </ul>
    </BaseCard>
  );
}
