import classNames from "classnames";
import { useAtom, useAtomValue } from "jotai";
import React, { useEffect, useRef, useState } from "react";

import { showBackgroundAtom } from "../../store";
import { paddingAtom } from "../../store/padding";
import { themeDarkModeAtom } from "../../store/themes";
import useIsSafari from "../../util/useIsSafari";

import Editor from "../Editor";
import sharedStyles from "./DefaultFrame.module.css";
import styles from "./StripeFrame.module.css";

const StripeFrame = () => {
  const darkMode = useAtomValue(themeDarkModeAtom);
  const [padding] = useAtom(paddingAtom);
  const [showBackground] = useAtom(showBackgroundAtom);
  const isSafari = useIsSafari();

  const windowRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [innerWindowWidth, setInnerWindowWidth] = useState(0);
  const [frameHeight, setFrameHeight] = useState(0);

  useEffect(() => {
    const codeWindow = windowRef.current;
    const frame = frameRef.current;
    if (!codeWindow || !frame) return;

    const updateDimensions = () => {
      setInnerWindowWidth(codeWindow.offsetWidth);
      setFrameHeight(frame.offsetHeight);
    };

    updateDimensions();

    const observer = new ResizeObserver(updateDimensions);
    observer.observe(codeWindow, { box: "border-box" });
    observer.observe(frame, { box: "border-box" });
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={classNames(
        sharedStyles.frame,
        showBackground && styles.frame,
        !darkMode && styles.frameLightMode,
        !showBackground && sharedStyles.noBackground,
        !showBackground && styles.noBackground,
      )}
      style={{ padding }}
      ref={frameRef}
    >
      {!showBackground && <div data-ignore-in-export className={sharedStyles.transparentPattern}></div>}
      {showBackground && (
        <div className={styles.background}>
          <div
            className={styles.backgroundGridlineContainer}
            style={{ "--window-width": `${innerWindowWidth}px` } as React.CSSProperties}
          >
            <div className={styles.backgroundGridline}></div>
            <div className={styles.backgroundGridline}></div>
            <div className={styles.backgroundGridline}></div>
            <div className={styles.backgroundGridline}></div>
            <div className={styles.backgroundGridline}></div>
          </div>

          <div className={classNames(styles.stripe)}>
            <div
              className={styles.backgroundGridlineContainer}
              style={{ "--window-width": `${innerWindowWidth}px` } as React.CSSProperties}
            >
              <div className={styles.backgroundGridline}></div>
              <div className={styles.backgroundGridline}></div>
              <div className={styles.backgroundGridline}></div>
              <div className={styles.backgroundGridline}></div>
              <div className={styles.backgroundGridline}></div>

              <div className={classNames(styles.set, frameHeight < 240 && styles.isSmall)}>
                <div className={styles.layer1} />
                <div className={styles.layer2} />
                <div className={styles.intersection} />
              </div>
            </div>
          </div>
        </div>
      )}

      <div className={classNames(styles.window, isSafari && styles.isSafari)} ref={windowRef}>
        <Editor />
      </div>
    </div>
  );
};

export default StripeFrame;
