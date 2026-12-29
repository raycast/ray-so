import classNames from "classnames";
import { useAtomValue } from "jotai";
import { useEffect, useRef, useState } from "react";

import { showBackgroundAtom } from "../../store";
import { paddingAtom } from "../../store/padding";
import { themeDarkModeAtom } from "../../store/themes";

import Editor from "../Editor";
import sharedStyles from "./DefaultFrame.module.css";
import styles from "./ElevenLabsFrame.module.css";

const ElevenLabsFrame = () => {
  const darkMode = useAtomValue(themeDarkModeAtom);
  const padding = useAtomValue(paddingAtom);
  const showBackground = useAtomValue(showBackgroundAtom);

  const windowRef = useRef<HTMLDivElement>(null);
  const [circleDiameter, setCircleDiameter] = useState(0);

  useEffect(() => {
    const codeWindow = windowRef.current;
    if (!codeWindow) return;

    const updateCircleSize = () => {
      setCircleDiameter(Math.hypot(codeWindow.offsetWidth, codeWindow.offsetHeight));
    };

    updateCircleSize();

    const observer = new ResizeObserver(updateCircleSize);
    observer.observe(codeWindow, { box: "border-box" });
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={classNames(
        sharedStyles.frame,
        showBackground && styles.frame,
        showBackground && !darkMode && styles.frameLightMode,
        !showBackground && sharedStyles.noBackground,
        !showBackground && styles.noBackground,
      )}
      style={{ padding }}
    >
      {!showBackground && <div data-ignore-in-export className={sharedStyles.transparentPattern}></div>}
      <div className={styles.window} ref={windowRef}>
        <span
          className={styles.circle}
          style={{
            width: `${circleDiameter}px`,
            height: `${circleDiameter}px`,
          }}
        ></span>

        <span className={styles.gridlineHorizontalTop} data-grid></span>
        <span className={styles.gridlineHorizontalCenter} data-grid></span>
        <span className={styles.gridlineHorizontalBottom} data-grid></span>

        <span className={styles.gridlineVerticalLeft} data-grid></span>
        <span className={styles.gridlineVerticalCenter} data-grid></span>
        <span className={styles.gridlineVerticalRight} data-grid></span>

        <span className={styles.dotTopLeft} data-dot></span>
        <span className={styles.dotTopRight} data-dot></span>
        <span className={styles.dotBottomLeft} data-dot></span>
        <span className={styles.dotBottomRight} data-dot></span>

        <span className={styles.gridlineCornerTopLeft} data-grid></span>
        <span className={styles.gridlineCornerTopRight} data-grid></span>
        <span className={styles.gridlineCornerBottomRight} data-grid></span>
        <span className={styles.gridlineCornerBottomLeft} data-grid></span>

        <div className={styles.editor}>
          <Editor />
        </div>
      </div>
    </div>
  );
};

export default ElevenLabsFrame;
