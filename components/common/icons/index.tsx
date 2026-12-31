import { Image } from "#components/common/Image";
import type { ReactNode } from "react";
import { Database, Volume2, VolumeX } from "lucide-react";
import { iconFiles, iconFilesDirectory } from "#components/common/icons/files";
import SvgHtml5 from "./html5";
import SvgJs from "./js";
import SvgNodeJs from "./node-js";
import SvgReact from "./react";
import SvgSass from "./sass";

/** Where a drawn icon comes from, for the attributions page. */
export interface IconCredit {
  library: "Font Awesome" | "Lucide";
  name: string;
}

const fillClassName = "fill-current";

const fontAwesome = (name: string): IconCredit => ({ library: "Font Awesome", name });
const lucide = (name: string): IconCredit => ({ library: "Lucide", name });

const drawnIcons = {
  database: { draw: () => <Database size="1em" />, credit: lucide("database") },
  html5: { draw: () => <SvgHtml5 className={fillClassName} />, credit: fontAwesome("html5") },
  js: { draw: () => <SvgJs className={fillClassName} />, credit: fontAwesome("js-square") },
  "node-js": {
    draw: () => <SvgNodeJs className={fillClassName} />,
    credit: fontAwesome("node-js"),
  },
  react: { draw: () => <SvgReact className={fillClassName} />, credit: fontAwesome("react") },
  sass: { draw: () => <SvgSass className={fillClassName} />, credit: fontAwesome("sass") },
  "volume-off": { draw: () => <VolumeX size="1em" />, credit: lucide("volume-x") },
  "volume-on": { draw: () => <Volume2 size="1em" />, credit: lucide("volume-2") },
} satisfies Record<string, { draw: () => ReactNode; credit: IconCredit }>;

type DrawnIconName = keyof typeof drawnIcons;

type FileIconName = keyof typeof iconFiles;

export type IconName = DrawnIconName | FileIconName;

/** The menu's own icons, from `components/menu/pages.ts` and groundwork's menu button. */
const menuIconCredits = [
  "menu",
  "house",
  "briefcase-business",
  "wrench",
  "sparkles",
  "file-text",
].map((name) => lucide(name));

export const iconCredits = [
  ...Object.values(drawnIcons).map(({ credit }) => credit),
  ...menuIconCredits,
];

const isDrawn = (icon: IconName): icon is DrawnIconName => Object.hasOwn(drawnIcons, icon);

export const Icon = ({ icon }: { icon: IconName }) => {
  if (isDrawn(icon)) return drawnIcons[icon].draw();

  const { file, width, height } = iconFiles[icon];

  return <Image src={`${iconFilesDirectory}/${file}`} alt="" width={width} height={height} />;
};
