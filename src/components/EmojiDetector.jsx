import { useState } from "react";
import SearchBar from "./SearchBar";
import EmotionResult from "./EmotionResult";
import EmotionHistory from "./HistoryCard";

const EMOTIONS = [
  // 😄 Happiness / Positive
  { label: "HAPPY", keys: ["happy", "joy", "glad"], emoji: "😄" },
  { label: "SMILING", keys: ["smile"], emoji: "😊" },
  { label: "GRINNING", keys: ["grin"], emoji: "😁" },
  { label: "LOVE", keys: ["love"], emoji: "❤️" },
  { label: "HEART EYES", keys: ["crush", "adore"], emoji: "😍" },
  { label: "KISS", keys: ["kiss"], emoji: "😘" },
  { label: "PROUD", keys: ["proud"], emoji: "🦁" },
  { label: "CONFIDENT", keys: ["confident"], emoji: "💪" },
  { label: "INSPIRED", keys: ["inspired", "motivated"], emoji: "✨" },
  { label: "THANKFUL", keys: ["thanks", "grateful"], emoji: "🙏" },

  // 😂 Fun / Social
  { label: "LAUGHING", keys: ["lol", "haha", "laugh"], emoji: "😂" },
  { label: "ROFL", keys: ["rofl"], emoji: "🤣" },
  { label: "SILLY", keys: ["silly", "crazy"], emoji: "🤪" },
  { label: "WINK", keys: ["wink"], emoji: "😉" },
  { label: "PARTY", keys: ["party", "celebrate"], emoji: "🥳" },
  { label: "COOL", keys: ["cool", "awesome"], emoji: "😎" },
  { label: "STARSTRUCK", keys: ["wow"], emoji: "🤯" },

  // 😢 Sad / Negative
  { label: "SAD", keys: ["sad", "unhappy"], emoji: "😢" },
  { label: "CRYING", keys: ["cry", "crying"], emoji: "😭" },
  { label: "BROKEN", keys: ["heartbroken"], emoji: "💔" },
  { label: "ANGRY", keys: ["angry", "mad"], emoji: "😡" },
  { label: "FURIOUS", keys: ["furious"], emoji: "🤬" },
  { label: "FRUSTRATED", keys: ["frustrated"], emoji: "😤" },
  { label: "JEALOUS", keys: ["jealous"], emoji: "😒" },
  { label: "LONELY", keys: ["lonely"], emoji: "🥺" },

  // 😨 Fear / Stress
  { label: "SCARED", keys: ["scared", "afraid"], emoji: "😨" },
  { label: "NERVOUS", keys: ["nervous", "anxious"], emoji: "😬" },
  { label: "PANIC", keys: ["panic"], emoji: "😱" },
  { label: "STRESSED", keys: ["stress"], emoji: "😖" },

  // 😐 Neutral / Thinking
  { label: "NEUTRAL", keys: ["ok", "fine"], emoji: "😐" },
  { label: "THINKING", keys: ["think", "thinking"], emoji: "🤔" },
  { label: "CONFUSED", keys: ["confused"], emoji: "😕" },
  { label: "SILENT", keys: ["silent"], emoji: "🤐" },
  { label: "BORED", keys: ["bored"], emoji: "😒" },
  { label: "SHY", keys: ["shy"], emoji: "😊" },

  // 😴 Physical States
  { label: "TIRED", keys: ["tired", "exhausted"], emoji: "😴" },
  { label: "SLEEPY", keys: ["sleepy"], emoji: "🥱" },
  { label: "SICK", keys: ["sick", "ill"], emoji: "🤒" },
  { label: "HURT", keys: ["hurt", "injured"], emoji: "🤕" },
  { label: "HUNGRY", keys: ["hungry"], emoji: "🍔" },
  { label: "THIRSTY", keys: ["thirsty"], emoji: "🥤" },

  // 🧠 Work / Daily Life
  { label: "WORKING", keys: ["work", "working"], emoji: "💻" },
  { label: "STUDYING", keys: ["study", "studying"], emoji: "📚" },
  { label: "CODING", keys: ["code", "coding"], emoji: "👨‍💻" },
  { label: "SUCCESS", keys: ["success", "win"], emoji: "🏆" },
  { label: "FAILURE", keys: ["fail", "lost"], emoji: "❌" },
  { label: "MONEY", keys: ["money", "rich"], emoji: "💰" },
  { label: "TRAVEL", keys: ["travel", "trip"], emoji: "✈️" },
  { label: "MUSIC", keys: ["music", "song"], emoji: "🎵" },
  { label: "FOCUSED", keys: ["focus", "focused"], emoji: "🎯" }
];

export default function EmojiDetector() {
  const [text, setText] = useState("");
  const [emoji, setEmoji] = useState("🙂");
  const [emotion, setEmotion] = useState("NEUTRAL");
  const [history, setHistory] = useState([]);

  const detectEmotion = (value) => {
    const lower = value.toLowerCase();

    for (let e of EMOTIONS) {
      if (e.keys.some((k) => lower.includes(k))) {
        return e;
      }
    }
    return { label: "NEUTRAL", emoji: "🙂" };
  };

  const handleChange = (value) => {
    setText(value);
    const result = detectEmotion(value);
    setEmoji(result.emoji);
    setEmotion(result.label);

    setHistory((prev) => [
      ...prev,
      { emoji: result.emoji, emotion: result.label }
    ]);
  };

  return (
    <div className="container">
      <SearchBar value={text} onChange={handleChange} />
      <EmotionResult emoji={emoji} emotion={emotion} />
      <EmotionHistory history={history} />
    </div>
  );
}
