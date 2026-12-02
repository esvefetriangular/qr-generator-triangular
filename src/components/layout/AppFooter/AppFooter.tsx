/* eslint-disable @next/next/no-img-element -- SVG de marca servido desde /public */
import { BRAND_ASSETS, FOOTER_TEXTS } from "@/constants";

/** `.app-footer` */
export function AppFooter() {
  return (
    <footer className="app-footer">
      <img className="app-footer__symbol" src={BRAND_ASSETS.symbol} alt="" />
      {FOOTER_TEXTS.note}
    </footer>
  );
}
