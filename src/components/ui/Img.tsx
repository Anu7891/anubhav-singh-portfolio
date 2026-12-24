type ImgProps = {
  src: string;
  alt: string;
  /** Widths to offer the browser. Each must be one of Next's default image sizes. */
  widths?: number[];
  sizes: string;
  title?: string;
  className?: string;
  loading?: "lazy" | "eager";
} & ({ width: number; height: number; fill?: never } | { fill: true; width?: never; height?: never });

const url = (src: string, w: number) => `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=75`;

/**
 * Next's image resizing as a plain <img>. Importing next/image, even only for
 * getImageProps, puts its whole client component in the first download.
 */
export function Img({ src, alt, widths = [640, 828, 1200], fill, loading = "lazy", ...rest }: ImgProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...rest}
      alt={alt}
      loading={loading}
      decoding="async"
      style={fill ? { position: "absolute", inset: 0, width: "100%", height: "100%" } : undefined}
      srcSet={widths.map((w) => `${url(src, w)} ${w}w`).join(", ")}
      src={url(src, widths[widths.length - 1])}
    />
  );
}
