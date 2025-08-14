import React from "react";

type ImageProps = React.ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  priority?: boolean;
};

export default function Image({ src, priority: _priority, ...rest }: ImageProps) {
  // "priority" is ignored in Vite runtime; keep API compatible
  return <img src={src} {...rest} />;
}
