import type { PointerEvent } from "react";

// The button stays fixed while the artwork moves. Its children ignore pointer
// events, so offsets remain relative to the same target throughout the hover.
export function followPointer(event: PointerEvent<HTMLButtonElement>) {
  if (event.pointerType === "touch") return;
  const { currentTarget: button, nativeEvent } = event;
  const size = button.clientWidth;
  if (!size) return;
  const x = (nativeEvent.offsetX / size - 0.5) * (button.closest('[dir="rtl"]') ? -1 : 1);
  const y = nativeEvent.offsetY / size - 0.5;
  button.style.setProperty("--hive-look-x", `${x * 22}%`);
  button.style.setProperty("--hive-look-y", `${y * 16}%`);
}

export function HiveMascot() {
  return (
    <span className="hive-orb" aria-hidden="true">
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeLinecap="round" focusable="false">
        <g className="hive-orb__gaze">
          <g className="hive-orb__eyes" strokeWidth="8.8">
            <path d="M37 43.9 Q35.7 49 36.5 55.2" />
            <path d="M63.8 43.3 Q62.2 49 63 55.9" />
          </g>
          <path className="hive-orb__smile" strokeWidth="6.6" d="M29 53 C31 43 42 43 44 53 M56 53 C58 43 69 43 71 53" />
        </g>
      </svg>
    </span>
  );
}
