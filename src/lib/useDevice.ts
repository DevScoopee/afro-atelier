"use client";

import { useEffect, useSyncExternalStore } from "react";

export type DeviceKind = "mobile" | "tablet" | "desktop";

export interface DeviceProfile {
  device: DeviceKind;
  isTouch: boolean;
}

const DEFAULT_PROFILE: DeviceProfile = {
  device: "desktop",
  isTouch: false,
};

let cachedProfile: DeviceProfile = DEFAULT_PROFILE;

function readDeviceProfile(): DeviceProfile {
  if (typeof window === "undefined") return DEFAULT_PROFILE;
  const width = window.innerWidth;
  const device: DeviceKind =
    width < 640 ? "mobile" : width < 1024 ? "tablet" : "desktop";
  const isTouch =
    typeof window.matchMedia === "function" &&
    (window.matchMedia("(hover: none)").matches ||
      window.matchMedia("(pointer: coarse)").matches);

  if (
    cachedProfile.device === device &&
    cachedProfile.isTouch === isTouch
  ) {
    return cachedProfile;
  }
  cachedProfile = { device, isTouch };
  return cachedProfile;
}

function subscribeDevice(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("resize", callback, { passive: true });
  const mq =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(pointer: coarse)")
      : null;
  mq?.addEventListener("change", callback);
  return () => {
    window.removeEventListener("resize", callback);
    mq?.removeEventListener("change", callback);
  };
}

export function useDeviceProfile(): DeviceProfile {
  return useSyncExternalStore(
    subscribeDevice,
    readDeviceProfile,
    () => DEFAULT_PROFILE
  );
}

export function DeviceObserver() {
  const { device, isTouch } = useDeviceProfile();

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-device", device);
    root.setAttribute("data-input", isTouch ? "touch" : "pointer");
  }, [device, isTouch]);

  return null;
}
