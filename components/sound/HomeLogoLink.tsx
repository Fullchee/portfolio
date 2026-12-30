import { Image } from "#components/common/Image";
import { Link } from "@tanstack/react-router";
import { useClickSound, useSoundEnabled } from "#components/sound/useClickSound";

const clickOptions = { volume: 0.3 };

export const HomeLogoLink = () => {
  const soundEnabled = useSoundEnabled();
  const click = useClickSound("mx-master-3", clickOptions);

  return (
    <Link
      to="/"
      onPointerDown={soundEnabled ? click.press : undefined}
      onPointerUp={soundEnabled ? click.release : undefined}
    >
      <Image src="/fullchee.svg" alt="home page" width={50} height={40} className="dark:invert" />
    </Link>
  );
};
