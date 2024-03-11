import { useRef, useState } from "react";
import useMesaure from "react-use-measure";

interface CardCarouselProps {}

export function CardCarousel(props: CardCarouselProps) {
  const [ref, { width }] = useMesaure();
  const [offset, setOffset] = useState(0);

  const CARD_BUFFER = 1;
  const CAN_SHIFT_LEFT = offset < 0;
  const CAN_SHIFT_RIGHT = offset > -width * (CARD_BUFFER - 1);

  return <></>;
}
