import { loadBushuData, mountBushu } from "@johnmorrisdotca/bushu/picker";
import { useEffect, useRef } from "react";

export function Picker() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let mounted: ReturnType<typeof mountBushu> | undefined;
    let gone = false;
    void loadBushuData().then((data) => {
      if (!gone) mounted = mountBushu(box.current!, { ...data, chosen: ["日", "月"], language: "en" });
    });
    return () => {
      gone = true;
      mounted?.destroy();
    };
  }, []);
  return <div ref={box} style={{ maxWidth: 480 }} />;
}
