import React from "react";
import { useI18n } from "../i18n";

interface Props {
  mode: string;
  onPrev: () => void;
  onNext: () => void;
  onList: () => void;
  onEnter: () => void;
}

/** Gallery navigation overlay. / 画廊导航浮层。 */
export default function Gui({ mode, onPrev, onNext, onList, onEnter }: Props) {
  const { t } = useI18n();
  const focus = mode === "focus";
  return (
    <div className="gui" id="gui">
      <div className="arrows">
        <button aria-label={t.previous} onClick={onPrev}>
          <svg viewBox="0 0 24 24">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
        </button>
        <button aria-label={t.next} onClick={onNext}>
          <svg viewBox="0 0 24 24">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </div>
      <div className="hint">
        <span className="ln">
          <i className="in">{focus ? t.hintFocus1 : t.hintWalk1}</i>
        </span>
        <span className="ln">
          <i className="in">{focus ? t.hintFocus2 : t.hintWalk2}</i>
        </span>
      </div>
      <div className="toggle">
        <button className="on">{t.gallery}</button>
        <button onClick={onList}>{t.list}</button>
      </div>
      <div className="caption">
        <div className="kicker">
          <i className="in">{t.kicker}</i>
        </div>
        <span className="hl-mask">
          <i className="in">
            <h1 className="headline">{t.headline}</h1>
          </i>
        </span>
        <button className="enterlink" onClick={onEnter}>
          <i className="in">{t.enter}</i>
        </button>
      </div>
    </div>
  );
}
