import type { JSX } from "react";

export type Players = 1 | 0 | null;

type CardProps = {
  flipped: boolean;
  frontImg: string;
  matched: Players;
  disabled: boolean;
  onClick?: () => void;
};

export type Card = {
  id: string;
  img: string;
  matched: Players;
  flipped: boolean;
  cardIndex: number;
};

export default function Card({
  flipped,
  matched,
  frontImg,
  disabled,
  onClick = () => {},
}: CardProps): JSX.Element {
  const className = flipped
    ? matched !== null
      ? matched === 0
        ? "player1"
        : "player2"
      : "front"
    : "back";

  return (
    <button onClick={onClick} className={className} disabled={disabled}>
      {flipped && <img src={frontImg} />}
    </button>
  );
}
