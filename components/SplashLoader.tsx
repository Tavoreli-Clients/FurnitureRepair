/**
 * Logo reveal shown on the first page of a visit. Pure CSS (see globals.css,
 * "Splash loader"): it needs no JavaScript to play or to leave, so it never
 * blocks the page. The real page is rendered underneath and in the HTML, so
 * search engines read it as normal. A tiny inline script skips the splash on
 * later pages of the same visit, and it is skipped for reduced-motion users.
 */
export function SplashLoader() {
  return (
    <>
      <script
        // Runs before the splash is painted. Sets data-splash="seen" after the first page.
        dangerouslySetInnerHTML={{
          __html:
            "try{var s=sessionStorage;if(s.getItem('fr-splash'))document.documentElement.dataset.splash='seen';else s.setItem('fr-splash','1')}catch(e){}",
        }}
      />
      <div className="splash" aria-hidden="true">
        <div className="splash-inner">
          <svg className="splash-mark" viewBox="0 0 160 160" width="120" height="120">
            <rect className="splash-frame" x="13" y="16" width="134" height="130" rx="22" pathLength={100} />
            <path className="splash-tab" d="M64 4h32l-8 30H72z" />
            <text className="splash-fr" x="80" y="104" textAnchor="middle">
              FR
            </text>
          </svg>
          <div className="splash-word">
            <span className="splash-furniture">FURNITURE</span>
            <span className="splash-repair">REPAIR</span>
          </div>
          <span className="splash-line" />
        </div>
      </div>
    </>
  );
}
