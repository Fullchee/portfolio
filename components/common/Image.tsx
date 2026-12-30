interface Props {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  /** Set it on the largest image that shows before the visitor scrolls. */
  isAboveFold?: boolean;
}

const cloudinaryUpload = "https://res.cloudinary.com/dnboci3v7/image/upload/";

const cloudinaryUrl = (src: string, width: number) =>
  `${cloudinaryUpload}c_limit,f_auto,q_auto,w_${width}/${src.slice(cloudinaryUpload.length)}`;

/** Cloudinary resizes its own images; files in public/ are served as they are. */
const sources = (src: string, width: number) =>
  src.startsWith(cloudinaryUpload)
    ? {
        src: cloudinaryUrl(src, width),
        srcSet: `${cloudinaryUrl(src, width)} 1x, ${cloudinaryUrl(src, width * 2)} 2x`,
      }
    : { src };

export const Image = ({ src, alt, width, height, className, isAboveFold = false }: Props) => (
  <img
    alt={alt}
    width={width}
    height={height}
    className={className}
    decoding="async"
    loading={isAboveFold ? "eager" : "lazy"}
    fetchPriority={isAboveFold ? "high" : "auto"}
    {...sources(src, width)}
  />
);
