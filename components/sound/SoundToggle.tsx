"use client";

import { Icon } from "#components/common/icons";
import { useClickSound, useSoundEnabled } from "#components/sound/useClickSound";
import { setSoundEnabled } from "#lib/soundPreference";

const enableOptions = { volume: 0.4 };
const disableOptions = { volume: 0.25 };

/** Plays its own click even when turning sound off, so the visitor hears the change. */
export const SoundToggle = () => {
  const soundEnabled = useSoundEnabled();
  const enableSound = useClickSound("tonal-on", enableOptions);
  const disableSound = useClickSound("tonal-off", disableOptions);
  const nextSound = soundEnabled ? disableSound : enableSound;

  return (
    <button
      type="button"
      aria-label={soundEnabled ? "Disable sounds" : "Enable sounds"}
      title={soundEnabled ? "Disable sounds" : "Enable sounds"}
      className="mx-3 cursor-pointer text-xl"
      onPointerDown={nextSound.press}
      onPointerUp={nextSound.release}
      onClick={() => setSoundEnabled(localStorage, !soundEnabled)}
    >
      <Icon icon={soundEnabled ? "volume-on" : "volume-off"} />
    </button>
  );
};
