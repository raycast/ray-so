import classNames from "classnames";
import { useAtom, useAtomValue } from "jotai";
import { CSSProperties } from "react";

import { fileNameAtom, showBackgroundAtom } from "../../store";
import { selectedLanguageAtom } from "../../store/code";
import { flashShownAtom } from "../../store/flash";
import { paddingAtom } from "../../store/padding";
import { themeDarkModeAtom } from "../../store/themes";

import Editor from "../Editor";
import sharedStyles from "./DefaultFrame.module.css";
import styles from "./EffectFrame.module.css";

const EffectFrame = () => {
  const darkMode = useAtomValue(themeDarkModeAtom);
  const [padding] = useAtom(paddingAtom);
  const [showBackground] = useAtom(showBackgroundAtom);
  const [fileName, setFileName] = useAtom(fileNameAtom);
  const [selectedLanguage] = useAtom(selectedLanguageAtom);
  const flashShown = useAtomValue(flashShownAtom);

  return (
    <div
      className={classNames(
        sharedStyles.frame,
        styles.frame,
        showBackground && styles.withBackground,
        !darkMode && styles.frameLightMode,
        !showBackground && sharedStyles.noBackground,
      )}
      style={{ padding, "--effect-frame-padding": `${padding}px` } as CSSProperties}
    >
      {!showBackground && <div data-ignore-in-export className={sharedStyles.transparentPattern}></div>}
      {showBackground && <div className={styles.guides}></div>}
      <div className={styles.window}>
        <div className={styles.header}>
          {fileName.length > 0 ? (
            <div className={classNames(sharedStyles.fileName, styles.fileName)} data-value={fileName}>
              <input
                type="text"
                value={fileName}
                onChange={(event) => setFileName(event.target.value)}
                spellCheck={false}
                tabIndex={-1}
                size={1}
              />
            </div>
          ) : flashShown ? null : (
            <div
              className={classNames(sharedStyles.fileName, styles.fileName)}
              data-value={fileName}
              data-ignore-in-export
            >
              <input
                type="text"
                value={fileName}
                onChange={(event) => setFileName(event.target.value)}
                spellCheck={false}
                tabIndex={-1}
                size={1}
              />
              <span>Untitled-1</span>
            </div>
          )}
          <span className={styles.language}>{selectedLanguage?.name}</span>
        </div>
        <Editor />
      </div>
    </div>
  );
};

export default EffectFrame;
