import assert from "node:assert/strict";
import { test } from "vite-plus/test";

import { isSoundEnabled, setSoundEnabled, subscribeToSoundEnabled } from "#lib/soundPreference";

const fakeStorage = () => {
  const items = new Map<string, string>();

  return {
    getItem: (key: string) => items.get(key) ?? null,
    setItem: (key: string, value: string) => {
      items.set(key, value);
    },
  };
};

test("sound is enabled when the visitor has never chosen", () => {
  assert.equal(isSoundEnabled(fakeStorage()), true);
});

test("the visitor's choice is saved", () => {
  const storage = fakeStorage();

  setSoundEnabled(storage, false);
  assert.equal(isSoundEnabled(storage), false);

  setSoundEnabled(storage, true);
  assert.equal(isSoundEnabled(storage), true);
});

test("subscribers hear about each change until they unsubscribe", () => {
  const storage = fakeStorage();
  let calls = 0;

  const unsubscribe = subscribeToSoundEnabled(() => {
    calls += 1;
  });

  setSoundEnabled(storage, false);
  unsubscribe();
  setSoundEnabled(storage, true);

  assert.equal(calls, 1);
});
