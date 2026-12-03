import { INTRO_TEXTS } from "@/constants";

/** `.page-intro` — título y propósito de la herramienta, bajo el header. */
export function PageIntro() {
  return (
    <div className="page-intro">
      <div className="page-intro__inner">
        <h1 className="page-intro__title">{INTRO_TEXTS.title}</h1>
        <p className="page-intro__text">{INTRO_TEXTS.text}</p>
      </div>
    </div>
  );
}
