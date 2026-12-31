interface Props {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  /** Set it on the largest image that shows before the visitor scrolls. */
  isAboveFold?: boolean;
}

export const Image = ({ src, alt, width, height, className, isAboveFold = false }: Props) => (
  <img
    src={src}
    alt={alt}
    width={width}
    height={height}
    className={className}
    decoding="async"
    loading={isAboveFold ? "eager" : "lazy"}
    fetchPriority={isAboveFold ? "high" : "auto"}
  />
);
