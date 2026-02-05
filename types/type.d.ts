// declare interface ButtonProps {
//   label: string;
//   url: string;
//   bgColor?: string;
//   hvrColor?: string;
//   bdrColor?: string;
//   width?: string;
//   color?: string;
// }
declare interface SmallBtnProps {
  label: string;
  url: string;
  bgColor?: string;
  hvrColor?: string;
  bdrColor?: string;
  width?: string;
}

declare interface CarouselItem {
  src: string;
  title: string;
  category: string;
  content: React.JSX.Element;
}

declare interface CarouselProps {
  items: CarouselItem[]; // Array of JSX elements
}

declare interface ContactFormModalProps {
  onClose: () => void;
}

declare interface HighlightOnScrollProps {
  paragraph: string;
  defaultColor?: string;
  revealColor?: string;
  width?: string;
  start?: string;
  end?: string;
}

declare type ButtonProps = {
  label: string;
  link: string;
  onClick?: () => void; // Optional click handler if needed
};
