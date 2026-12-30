import { Image } from "#components/common/Image";
import type { ReactNode } from "react";

interface SectionImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  onRight?: boolean;
}

interface DescriptionProps {
  children?: ReactNode;
  image: SectionImage;
}

export const CaseStudySection = ({ children, image }: DescriptionProps) => {
  return (
    <div className="grid items-center py-12 sm:grid-cols-2 sm:grid-rows-1">
      <div className={image.onRight === true ? "order-1 justify-self-end" : ""}>
        <Image src={image.src} width={image.width} height={image.height} alt={image.alt} />
      </div>
      <div>{children}</div>
    </div>
  );
};
