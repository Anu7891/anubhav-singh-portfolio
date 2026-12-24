import { getImageProps, type ImageProps } from "next/image";

/** next/image's resizing and srcset, as a plain <img>: no JavaScript in the browser. */
export function Img(props: ImageProps) {
  const { props: img } = getImageProps(props);
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  return <img {...img} />;
}
