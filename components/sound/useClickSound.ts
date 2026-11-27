"use client";

import { useSyncExternalStore } from "react";
import { setPath, type SoundName, type TriggerOptions } from "button-sounds";
import { useImperativeButtonSounds } from "button-sounds/react";
import { isSoundEnabled, subscribeToSoundEnabled } from "#lib/soundPreference";

// The package's default CDN path pins an old version, so serve the files from public/sounds.
setPath("/sounds");

declare global {
  /** Safari's Audio Session API; TypeScript's DOM types don't include it yet. */
  interface Navigator {
    audioSession?: { type: string };
  }
}

// "ambient" obeys the iPhone silent switch and doesn't pause the visitor's music.
const followSilentSwitch = () => {
  if (navigator.audioSession) navigator.audioSession.type = "ambient";
};

export const useSoundEnabled = () =>
  useSyncExternalStore(
    subscribeToSoundEnabled,
    () => isSoundEnabled(localStorage),
    () => true,
  );

export const useClickSound = (name: SoundName, options: TriggerOptions) => {
  const { press, release } = useImperativeButtonSounds(name, options);

  return {
    press: () => {
      followSilentSwitch();
      press();
    },
    release: () => release(),
  };
};
