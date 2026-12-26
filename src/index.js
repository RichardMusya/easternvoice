const PAGE = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#f7f8fc">
    <meta name="robots" content="noindex, nofollow">
    <title>We'll be right back | Eastern Voice</title>
    <style>
      :root {
        color-scheme: light;
        font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        color: #20263a;
        background: #f7f8fc;
        font-synthesis: none;
        text-rendering: optimizeLegibility;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }

      * { box-sizing: border-box; }

      body {
        min-width: 320px;
        min-height: 100vh;
        margin: 0;
        display: grid;
        place-items: center;
        overflow-x: hidden;
        background:
          radial-gradient(ellipse at 14% 18%, rgb(221 230 255 / 55%), transparent 37%),
          radial-gradient(ellipse at 88% 82%, rgb(220 245 239 / 62%), transparent 34%),
          #f7f8fc;
      }

      .page {
        width: min(100% - 40px, 960px);
        padding: 34px 0;
      }

      .topbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        margin-bottom: 28px;
      }

      .brand {
        display: inline-flex;
        align-items: center;
        gap: 11px;
        color: #20263a;
        font-size: 15px;
        font-weight: 750;
        letter-spacing: -0.025em;
        text-decoration: none;
      }

      .brand-mark {
        display: grid;
        width: 38px;
        height: 38px;
        place-items: center;
        border-radius: 13px;
        background: #5966d8;
        color: #fff;
        box-shadow: 0 6px 14px rgb(89 102 216 / 22%);
      }

      .brand-mark svg { width: 21px; height: 21px; }

      .availability {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 9px 13px;
        border: 1px solid #e8eaf1;
        border-radius: 999px;
        background: rgb(255 255 255 / 76%);
        color: #626a7e;
        font-size: 12px;
        font-weight: 650;
        letter-spacing: 0.015em;
      }

      .availability-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #eeaa55;
        box-shadow: 0 0 0 4px rgb(238 170 85 / 15%);
        animation: pulse 2s ease-in-out infinite;
      }

      .card {
        position: relative;
        display: grid;
        min-height: 490px;
        grid-template-columns: 1fr 0.88fr;
        align-items: center;
        gap: 18px;
        overflow: hidden;
        padding: clamp(30px, 6vw, 68px);
        border: 1px solid rgb(226 229 239 / 90%);
        border-radius: 30px;
        background: rgb(255 255 255 / 91%);
        box-shadow: 0 24px 70px rgb(37 48 86 / 9%), 0 2px 8px rgb(37 48 86 / 3%);
      }

      .copy {
        position: relative;
        z-index: 1;
        max-width: 440px;
        animation: arrive 700ms cubic-bezier(.2,.75,.25,1) both;
      }

      .eyebrow {
        margin: 0 0 18px;
        color: #5966d8;
        font-size: 11px;
        font-weight: 750;
        letter-spacing: 0.16em;
        text-transform: uppercase;
      }

      h1 {
        margin: 0;
        color: #20263a;
        font-size: clamp(38px, 5vw, 58px);
        font-weight: 720;
        letter-spacing: -0.065em;
        line-height: 1.07;
      }

      .description {
        max-width: 390px;
        margin: 21px 0 0;
        color: #70788d;
        font-size: 15px;
        line-height: 1.8;
      }

      .note {
        display: flex;
        align-items: flex-start;
        gap: 11px;
        max-width: 350px;
        margin-top: 29px;
        padding: 14px 15px;
        border: 1px solid #edf0f7;
        border-radius: 14px;
        background: #fafbfe;
        color: #596176;
        font-size: 12px;
        line-height: 1.65;
      }

      .note svg {
        flex: 0 0 auto;
        width: 17px;
        height: 17px;
        margin-top: 1px;
        color: #7a86de;
      }

      .illustration {
        position: relative;
        display: grid;
        min-height: 290px;
        place-items: center;
        animation: arrive 850ms 100ms cubic-bezier(.2,.75,.25,1) both;
      }

      .scene {
        position: relative;
        display: grid;
        width: min(100%, 310px);
        aspect-ratio: 1;
        place-items: center;
        border-radius: 50%;
        background: radial-gradient(circle at 50% 43%, #f0f2ff 0, #f6f7ff 50%, #fbfcff 72%);
      }

      .scene::before, .scene::after {
        position: absolute;
        content: "";
        border: 1px solid rgb(111 123 219 / 12%);
        border-radius: 50%;
      }

      .scene::before { inset: 9%; }
      .scene::after { inset: 18%; border-style: dashed; }

      .person {
        position: relative;
        z-index: 1;
        width: 170px;
        height: 205px;
        animation: breathe 3.8s ease-in-out infinite;
      }

      .halo {
        position: absolute;
        top: 9px;
        left: 23px;
        width: 124px;
        height: 124px;
        border-radius: 50%;
        background: #e4e8ff;
      }

      .hair {
        position: absolute;
        z-index: 3;
        top: 25px;
        left: 51px;
        width: 70px;
        height: 80px;
        border-radius: 45% 50% 43% 45%;
        background: #34354e;
        transform: rotate(-4deg);
      }

      .face {
        position: absolute;
        z-index: 4;
        top: 39px;
        left: 61px;
        width: 56px;
        height: 67px;
        border-radius: 44% 45% 48% 48%;
        background: #d99b78;
        transform: rotate(-2deg);
      }

      .face::before {
        position: absolute;
        top: 28px;
        left: 13px;
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: #34354e;
        box-shadow: 20px 0 #34354e;
        content: "";
      }

      .face::after {
        position: absolute;
        top: 43px;
        left: 22px;
        width: 12px;
        height: 6px;
        border-bottom: 1.5px solid #965e55;
        border-radius: 50%;
        content: "";
      }

      .fringe {
        position: absolute;
        z-index: 5;
        top: 34px;
        left: 58px;
        width: 61px;
        height: 29px;
        border-radius: 80% 40% 50% 20%;
        background: #34354e;
        transform: rotate(-7deg);
      }

      .body-shape {
        position: absolute;
        z-index: 2;
        top: 104px;
        left: 34px;
        width: 104px;
        height: 91px;
        overflow: hidden;
        border-radius: 48px 48px 21px 21px;
        background: #717ce0;
      }

      .body-shape::before {
        position: absolute;
        top: 6px;
        left: 43px;
        width: 18px;
        height: 28px;
        border-radius: 0 0 8px 8px;
        background: #f8f8ff;
        content: "";
      }

      .arm {
        position: absolute;
        z-index: 3;
        top: 120px;
        left: 115px;
        width: 47px;
        height: 15px;
        border-radius: 10px;
        background: #d99b78;
        transform: rotate(-34deg);
        transform-origin: 8px center;
      }

      .tool {
        position: absolute;
        z-index: 4;
        top: 92px;
        left: 150px;
        width: 30px;
        height: 30px;
        color: #5966d8;
        transform: rotate(-28deg);
      }

      .spark {
        position: absolute;
        z-index: 2;
        color: #e5ad61;
        animation: twinkle 2.6s ease-in-out infinite;
      }

      .spark-one { top: 20%; right: 18%; font-size: 21px; }
      .spark-two { bottom: 22%; left: 15%; font-size: 16px; animation-delay: 900ms; }

      .footer {
        padding-top: 22px;
        color: #9299aa;
        font-size: 11px;
        text-align: center;
      }

      @keyframes pulse {
        50% { box-shadow: 0 0 0 7px rgb(238 170 85 / 8%); }
      }

      @keyframes breathe {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-5px); }
      }

      @keyframes twinkle {
        0%, 100% { opacity: .45; transform: scale(.85) rotate(0); }
        50% { opacity: 1; transform: scale(1.12) rotate(12deg); }
      }

      @keyframes arrive {
        from { opacity: 0; transform: translateY(12px); }
        to { opacity: 1; transform: translateY(0); }
      }

      @media (max-width: 680px) {
        .page { width: min(100% - 28px, 460px); padding: 18px 0; }
        .topbar { margin-bottom: 15px; }
        .brand { font-size: 14px; }
        .availability { padding: 8px 10px; font-size: 11px; }
        .card {
          min-height: auto;
          grid-template-columns: 1fr;
          gap: 0;
          padding: 35px 26px 25px;
          border-radius: 24px;
        }
        .copy { text-align: center; }
        .eyebrow { margin-bottom: 13px; }
        .description { margin: 16px auto 0; font-size: 14px; }
        .note { margin: 22px auto 0; text-align: left; }
        .illustration { min-height: 225px; margin-top: 6px; }
        .scene { width: min(100%, 240px); }
        .person { transform: scale(.83); }
        .footer { padding-top: 16px; }
      }

      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
          animation-duration: .01ms !important;
          animation-iteration-count: 1 !important;
          scroll-behavior: auto !important;
        }
      }
    </style>
  </head>
  <body>
    <main class="page">
      <header class="topbar">
        <a class="brand" href="/" aria-label="Eastern Voice home">
          <span class="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M4 9.5v5m4-8v11m4-14v17m4-13v9m4-6v3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
            </svg>
          </span>
          <span>Eastern Voice</span>
        </a>
        <span class="availability"><span class="availability-dot" aria-hidden="true"></span>Temporarily offline</span>
      </header>

      <section class="card" aria-labelledby="page-title">
        <div class="copy">
          <p class="eyebrow">A little behind-the-scenes work</p>
          <h1 id="page-title">We’ll be<br>right back.</h1>
          <p class="description">We’re making a few improvements to give you a better experience. Our team is on it, and we’ll be back online as soon as we can.</p>
          <div class="note">
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M10 2.8a7.2 7.2 0 1 0 7.2 7.2A7.2 7.2 0 0 0 10 2.8Z" stroke="currentColor" stroke-width="1.5"/>
              <path d="M10 6.2v4.1l2.7 1.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>Thanks for stopping by. Please check back a little later — we appreciate your patience.</span>
          </div>
        </div>

        <div class="illustration" role="img" aria-label="A friendly team member working on improvements">
          <div class="scene" aria-hidden="true">
            <span class="spark spark-one">✦</span>
            <span class="spark spark-two">✦</span>
            <div class="person">
              <div class="halo"></div>
              <div class="hair"></div>
              <div class="face"></div>
              <div class="fringe"></div>
              <div class="body-shape"></div>
              <div class="arm"></div>
              <svg class="tool" viewBox="0 0 32 32" fill="none">
                <path d="M19.2 5.2a8 8 0 0 0-9.8 9.8L4.1 20.3a3.5 3.5 0 0 0 5 5l5.3-5.3a8 8 0 0 0 9.8-9.8l-4.6 4.6-4.1-4.1 4.7-4.5Z" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
          </div>
        </div>
      </section>
      <footer class="footer">Eastern Voice · Thank you for your patience</footer>
    </main>
  </body>
</html>`;

export default {
  async fetch() {
    return new Response(PAGE, {
      status: 503,
      headers: {
        "Cache-Control": "no-store",
        "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
        "Content-Type": "text/html; charset=utf-8",
        "Referrer-Policy": "no-referrer",
        "X-Content-Type-Options": "nosniff",
        "X-Frame-Options": "DENY",
      },
    });
  },
};
