import BaseCard from "./BaseCard";

const EMOJIS = [
  "😀","😃","😄","😁","😆","😂","🤣","😊","😍","🥰",
  "😎","🤩","😏","😒","😞","😢","😭","😡","🤬","😱",
  "😴","🥱","🤔","😐","😑","🤯","🥺","😇","😈","👿",
  "🥳","🤗","🤫","🤭","🫢","😬","😮","😲","😵","🤪",
  "🤨","🧐","🙃","😕","😟","😤","😩","😫","😶","😷"
];

export default function EmojiListCard() {
  return (
    <BaseCard title="Supported Emojis">
      <div className="flex flex-wrap gap-3 text-2xl">
        {EMOJIS.map((e, i) => (
          <span key={i}>{e}</span>
        ))}
      </div>
    </BaseCard>
  );
}
