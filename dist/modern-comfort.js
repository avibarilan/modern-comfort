/* Modern Comfort v1.0.2 — a complete phone dashboard for Home Assistant.
   https://github.com/avibarilan/modern-comfort · MIT licence
   Builds itself from your areas, devices and people. Every setting is optional; see the README.
   Usage (one card filling a panel view):   type: custom:modern-comfort                                    */
(() => {
  const TAG = "mc-daylight-page";
  if (customElements.get(TAG)) return;

  const CSS = `
  :host{display:block}
  *{box-sizing:border-box}
  .page{position:relative;min-height:calc(100vh - var(--header-height,56px));color:var(--ink);
    font-family:var(--ha-font-family-body,Roboto,system-ui,sans-serif);-webkit-font-smoothing:antialiased;
    --ink:#1f2a44;--ink2:#5a6684;--cink:#0f2a45;--gl:255,255,255;--rim:rgba(255,255,255,.55);--hi:rgba(255,255,255,.95);
    --shadow:rgba(40,60,110,.45);--knob:rgba(255,255,255,.55);--knobc:#8e98b3;--sheen:rgba(255,255,255,.55);
    --track:rgba(31,42,68,.12);--vc:255,255,255;--edge:#ffffff}
  .page.clouds{--rim:rgba(150,165,195,.32);--shadow:rgba(40,60,110,.5);--knob:rgba(255,255,255,.7)}
  .page.night{--ink:#eef2ff;--ink2:#a9b4d4;--cink:#ffffff;--gl:26,32,60;--rim:rgba(255,255,255,.1);--hi:rgba(255,255,255,.16);
    --shadow:rgba(0,0,0,.7);--knob:rgba(255,255,255,.1);--knobc:#9aa6c8;--sheen:rgba(255,255,255,.07);--track:rgba(255,255,255,.16);--vc:8,12,30;--edge:#1c2246}

  /* ---------- background ---------- */
  .bg{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none;
    background:linear-gradient(160deg,var(--g1) 0%,var(--g2) 50%,var(--g3) 100%)}
  .sun{position:absolute;width:80vmax;height:80vmax;right:-36vmax;top:-40vmax;border-radius:50%;
    background:radial-gradient(circle,var(--sun) 0%,transparent 64%)}
  .rays{position:absolute;inset:0;border-radius:50%;opacity:.6;
    background:repeating-conic-gradient(from 0deg,var(--ray) 0deg 7deg,transparent 7deg 18deg);
    -webkit-mask:radial-gradient(circle,#000 20%,transparent 68%);mask:radial-gradient(circle,#000 20%,transparent 68%);
    animation:turn 140s linear infinite}
  .aura{position:absolute;border-radius:50%;filter:blur(46px);will-change:transform}
  .au1{width:min(75vw,620px);height:min(75vw,620px);left:-18vw;top:52vh;background:var(--a1);animation:f1 26s ease-in-out infinite alternate}
  .au2{width:min(58vw,480px);height:min(58vw,480px);left:38vw;top:22vh;background:var(--a2);animation:f2 32s ease-in-out infinite alternate}
  .au3{width:min(52vw,440px);height:min(52vw,440px);right:-12vw;top:74vh;background:var(--a3);animation:f3 22s ease-in-out infinite alternate}
  .stars{position:absolute;inset:0;display:none;opacity:.75;animation:twinkle 5s ease-in-out infinite alternate;
    background-image:radial-gradient(1.3px 1.3px at 20% 30%,#fff,transparent),radial-gradient(1px 1px at 70% 18%,#fff,transparent),
    radial-gradient(1.5px 1.5px at 42% 68%,#fff,transparent),radial-gradient(1px 1px at 86% 58%,#fff,transparent),
    radial-gradient(1.2px 1.2px at 10% 86%,#fff,transparent),radial-gradient(1px 1px at 56% 44%,#fff,transparent),
    radial-gradient(1.1px 1.1px at 92% 90%,#fff,transparent);background-size:280px 280px}
  .night .stars{display:block}
  .night .rays{display:none}
  .sky{position:absolute;inset:0;display:none;overflow:hidden}
  .clouds .sky{display:block}
  .clouds .rays{display:none}
  .cld{position:absolute;left:0;width:var(--w,60vw);height:calc(var(--w,60vw) * .42);filter:blur(16px);opacity:.9;will-change:transform;
    background:radial-gradient(closest-side at 22% 62%,rgba(178,190,210,.55),transparent),
      radial-gradient(closest-side at 45% 42%,rgba(190,200,218,.6),transparent),
      radial-gradient(closest-side at 68% 55%,rgba(182,194,214,.55),transparent),
      radial-gradient(closest-side at 50% 75%,rgba(170,183,205,.45),transparent);
    animation:sail var(--t,140s) linear infinite;animation-delay:var(--d,0s)}
  .photo{position:absolute;inset:-4%;display:none;background:center/cover no-repeat;animation:kb 60s ease-in-out infinite alternate}
  .veil{position:absolute;inset:0;display:none;background:rgba(var(--vc),var(--veil))}
  .pic .photo,.pic .veil{display:block}
  .pic .sun,.pic .aura,.pic .stars,.pic .sky{display:none}
  .still .rays,.still .aura,.still .photo,.still .stars{animation:none}
  .still .cld{animation-play-state:paused}

  /* ---------- layout ---------- */
  .content{position:relative;z-index:1;max-width:640px;margin:0 auto;padding:12px 12px 28px;display:flex;flex-direction:column;gap:16px}
  .content.wide{max-width:1600px;padding:16px 20px 32px;gap:18px}
  .secs{display:flex;flex-direction:column;gap:16px}
  .wide .secs{display:grid;gap:22px;align-items:start;
    grid-template-columns:repeat(auto-fill,minmax(max(320px,calc((100% - (var(--mc) - 1) * 22px) / var(--mc))),1fr))}
  .wide .sec.span{grid-column:1/-1}
  .ph{display:flex;align-items:center;gap:12px;padding:4px 4px 0}
  .ph .tt{min-width:0;flex:1}
  .ph h1{margin:0;font-size:calc(26px * var(--ts));font-weight:800;letter-spacing:-.02em;line-height:1.1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .ph p{margin:3px 0 0;color:var(--ink2);font-size:calc(13px * var(--ts));font-weight:600}
  .hs{flex:none;display:flex;align-items:baseline;gap:7px;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent}
  .ht{font-size:calc(24px * var(--ts));font-weight:300;letter-spacing:-.03em;line-height:1;color:var(--ink)}
  .hh{display:flex;align-items:center;gap:1px;font-size:calc(18px * var(--ts));font-weight:300;letter-spacing:-.02em;line-height:1;color:var(--ink2);--mdc-icon-size:calc(15px * var(--ts))}
  .hh b{font-weight:inherit}
  .bk{flex:none;width:calc(40px * var(--is));height:calc(40px * var(--is));border-radius:50%;border:0;margin:0;padding:0;display:grid;place-items:center;cursor:pointer;
    --mdc-icon-size:calc(22px * var(--is));color:var(--ink);background:rgba(var(--gl),var(--go));
    -webkit-backdrop-filter:blur(var(--blur)) saturate(170%);backdrop-filter:blur(var(--blur)) saturate(170%);
    box-shadow:0 8px 18px -12px var(--shadow),inset 0 0 0 1px var(--rim),inset 0 1.5px 0 var(--hi);
    -webkit-tap-highlight-color:transparent;transition:transform .15s}
  .bk:active{transform:scale(.9)}
  .sec{display:flex;flex-direction:column;gap:8px;min-width:0}
  .sec>h2{margin:0 4px;font-size:calc(11.5px * var(--ts));font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--ink2)}
  .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
  .grid.c4{grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
  .grid.c1{grid-template-columns:minmax(0,1fr)}
  .full{grid-column:1/-1}
  .hide{display:none!important}

  /* ---------- glass ---------- */
  .g{position:relative;z-index:0;overflow:hidden;border-radius:20px;background:rgba(var(--gl),var(--go));
    -webkit-backdrop-filter:blur(var(--blur)) saturate(170%);backdrop-filter:blur(var(--blur)) saturate(170%);
    box-shadow:0 12px 26px -18px var(--shadow),inset 0 0 0 1px var(--rim),inset 0 1.5px 0 var(--hi);
    -webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;transition:opacity .4s;
    animation:pop .6s cubic-bezier(.34,1.56,.64,1) backwards;animation-delay:calc(var(--n,0) * 35ms)}
  .g::before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;pointer-events:none;
    background:linear-gradient(135deg,var(--sheen) 0%,transparent 45%)}
  .clouds .g{box-shadow:0 14px 28px -16px var(--shadow),inset 0 0 0 1px var(--rim),inset 0 1.5px 0 var(--hi)}
  .tap{cursor:pointer}
  .g.push{animation:squish .45s cubic-bezier(.34,1.56,.64,1)}
  .g.gone{opacity:.45}

  /* ---------- shared tile ---------- */
  .tl{display:flex;align-items:center;gap:10px;padding:10px 12px;min-height:calc(62px * var(--is))}
  .tx{min-width:0;flex:1;display:flex;flex-direction:column}
  .nm{font-size:calc(14.5px * var(--ts));font-weight:700;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .st{font-size:calc(12px * var(--ts));font-weight:600;color:var(--ink2);margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:color .5s}
  .st:empty{display:none}
  .on .st{color:var(--ac)}
  .val{flex:none;margin-left:auto;padding-left:6px;font-size:calc(19px * var(--ts));font-weight:300;letter-spacing:-.02em;white-space:nowrap}
  .val small{font-size:.58em;font-weight:600;color:var(--ink2);margin-left:2px;letter-spacing:0}
  .ic{position:relative;flex:none;width:calc(40px * var(--is));height:calc(40px * var(--is));border-radius:50%;display:grid;place-items:center;
    --mdc-icon-size:calc(22px * var(--is));background:var(--knob);color:var(--knobc);
    box-shadow:0 6px 14px -9px var(--shadow),inset 0 0 0 1px var(--rim),inset 0 1.5px 0 var(--hi);transition:background .5s,color .5s,box-shadow .6s}
  .on .ic{background:var(--ac);color:#fff;box-shadow:0 6px 18px -6px var(--ac),inset 0 1.5px 0 rgba(255,255,255,.5)}
  .on[data-anim=spin] .ic ha-icon{animation:turn var(--spd,1.2s) linear infinite}
  .on[data-anim=wash] .ic ha-icon{animation:wash 3.6s ease-in-out infinite}
  .on[data-anim=bob] .ic ha-icon{animation:bob 1.4s ease-in-out infinite}
  .on[data-anim=blink] .ic ha-icon{animation:blink 1.4s ease-in-out infinite}
  .on[data-anim=swing] .ic ha-icon{animation:swing 2.6s ease-in-out infinite}
  .on[data-anim=glow] .ic{animation:glowp 2.6s ease-in-out infinite}
  .on[data-anim=radar] .ic ha-icon{animation:turn 2.4s linear infinite}
  .on[data-anim=radar] .ic::after,.on[data-anim=pulse] .ic::after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid var(--ac);animation:halo 2s ease-out infinite}
  .wait .ic ha-icon,.wait .knob ha-icon{animation:throb .8s ease-in-out infinite!important}

  /* ---------- buttons, sliders ---------- */
  .rb{border:0;margin:0;padding:0;font:inherit;cursor:pointer;display:grid;place-items:center;flex:none;
    width:calc(36px * var(--is));height:calc(36px * var(--is));border-radius:50%;--mdc-icon-size:calc(20px * var(--is));
    background:var(--knob);color:var(--ink);box-shadow:0 5px 12px -8px var(--shadow),inset 0 0 0 1px var(--rim),inset 0 1.5px 0 var(--hi);
    -webkit-tap-highlight-color:transparent;transition:transform .2s,background .4s,color .4s}
  .rb:active{transform:scale(.9)}
  .acts{display:flex;gap:6px;padding:0 12px 12px}
  .acts .rb,.modes .rb{flex:1;border-radius:14px;height:calc(38px * var(--is))}
  .pb{border:0;flex:none;border-radius:999px;padding:7px 14px;font:inherit;font-weight:800;font-size:calc(12.5px * var(--ts));cursor:pointer;
    background:var(--ac);color:#fff;box-shadow:0 6px 14px -8px var(--ac)}
  .sl{display:flex;align-items:center;gap:10px;padding:0 14px 10px;--mdc-icon-size:18px;color:var(--ink2)}
  input[type=range]{-webkit-appearance:none;appearance:none;flex:1;width:100%;height:30px;margin:0;background:transparent;--p:0%}
  input[type=range]::-webkit-slider-runnable-track{height:8px;border-radius:5px;background:linear-gradient(90deg,var(--ac) 0 var(--p),var(--track) var(--p) 100%)}
  input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:22px;height:22px;margin-top:-7px;border-radius:50%;background:#fff;box-shadow:0 3px 10px -2px rgba(0,0,0,.35)}
  input[type=range]::-moz-range-track{height:8px;border-radius:5px;background:var(--track)}
  input[type=range]::-moz-range-progress{height:8px;border-radius:5px;background:var(--ac)}
  input[type=range]::-moz-range-thumb{width:22px;height:22px;border:0;border-radius:50%;background:#fff;box-shadow:0 3px 10px -2px rgba(0,0,0,.35)}

  /* ---------- light pill ---------- */
  .lt{height:calc(62px * var(--is));--k:calc(46px * var(--is))}
  .lt .fill{position:absolute;inset:0;z-index:-2;transform:scaleX(0);transform-origin:left center;opacity:.92;
    transition:transform .65s cubic-bezier(.65,0,.35,1);background:var(--lc,linear-gradient(100deg,#ffe07a 0%,#ffc247 55%,#ffab2e 100%))}
  .lt .spark{position:absolute;inset:0;z-index:-2;opacity:0;transition:opacity .6s;
    background-image:radial-gradient(circle,rgba(255,255,255,.9) 1.1px,transparent 1.5px);background-size:18px 18px;
    -webkit-mask:linear-gradient(90deg,transparent,#000 40%,transparent);mask:linear-gradient(90deg,transparent,#000 40%,transparent);
    -webkit-mask-size:200% 100%;mask-size:200% 100%}
  .lt .tx{position:absolute;top:50%;left:calc(var(--k) + 16px);right:8px;transform:translateY(-50%);
    transition:left .6s cubic-bezier(.65,0,.35,1),right .6s cubic-bezier(.65,0,.35,1)}
  .lt .knob{position:absolute;top:50%;left:8px;width:var(--k);height:var(--k);transform:translateY(-50%);border-radius:50%;
    display:grid;place-items:center;--mdc-icon-size:calc(23px * var(--is));background:var(--knob);color:var(--knobc);
    box-shadow:0 6px 14px -8px var(--shadow),inset 0 0 0 1px var(--rim),inset 0 2px 0 var(--hi);
    transition:left .6s cubic-bezier(.65,0,.35,1),background .5s,color .5s,box-shadow .6s}
  .lt .knob::before{content:"";position:absolute;inset:-9px;border-radius:50%;opacity:0;transition:opacity .6s;
    background:repeating-conic-gradient(rgba(255,255,255,.75) 0deg 5deg,transparent 5deg 30deg);
    -webkit-mask:radial-gradient(circle,transparent 52%,#000 54%,transparent 72%);mask:radial-gradient(circle,transparent 52%,#000 54%,transparent 72%)}
  .lt .knob ha-icon{position:relative}
  .lt.on .fill{transform:scaleX(1)}
  .lt.on .spark{opacity:.55;animation:glint 3.8s linear infinite}
  .lt.on .tx{left:12px;right:calc(var(--k) + 16px)}
  .lt.on .knob{left:calc(100% - 8px - var(--k));background:rgba(255,253,245,.95);color:var(--kc,#f59e0b);box-shadow:0 8px 20px -6px rgba(214,120,0,.55),inset 0 2px 0 #fff}
  .lt.on .knob::before{opacity:1;animation:turn 12s linear infinite}
  .lt.on .nm{color:#2b1a00}
  .lt.on .st{color:#6b3f00}
  .lt.on.dk .nm{color:#fff}
  .lt.on.dk .st{color:rgba(255,255,255,.85)}

  /* ---------- climate ---------- */
  .cl{padding:14px;display:flex;flex-direction:column;gap:10px;--tint:#3ea8f5;--tint2:#a9dcff}
  .cl .tank{position:absolute;left:0;right:0;bottom:0;height:0;z-index:-2;opacity:.9;transition:height 1.4s cubic-bezier(.65,0,.35,1)}
  .cl.on .tank{height:64%}
  .cl .body{position:absolute;inset:14px 0 0 0;background:linear-gradient(180deg,var(--tint2),var(--tint))}
  .cl .wave{position:absolute;left:0;top:0;width:200%;height:16px;animation:slide 5s linear infinite}
  .cl .wave.back{top:-3px;opacity:.5;animation-duration:8s;animation-direction:reverse}
  .cl .wave path{fill:var(--tint2)}
  .bub{position:absolute;bottom:-12px;width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.7);opacity:0}
  .cl.on .bub{animation:bub 4.2s ease-in infinite}
  .bub.b1{left:18%}.bub.b2{left:52%;width:5px;height:5px;animation-delay:1.4s!important}.bub.b3{left:80%;width:9px;height:9px;animation-delay:2.6s!important}
  .cl .row{display:flex;align-items:center;justify-content:space-between;gap:10px}
  .cl .tag{font-size:calc(12px * var(--ts));font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:var(--ink2)}
  .cl .mi{--mdc-icon-size:calc(24px * var(--is));color:var(--knobc);transition:color .5s}
  .cl.on .mi{color:var(--tint);animation:turn 10s linear infinite}
  .cl .big{font-size:calc(40px * var(--ts));font-weight:300;letter-spacing:-.045em;line-height:1}
  .cl .big sup{font-size:.44em;font-weight:400;vertical-align:top;line-height:1.6}
  .cl .sub{font-size:calc(12.5px * var(--ts));font-weight:700;color:var(--ink2);margin-top:4px}
  .cl.on .sub,.cl.on .big,.cl.on .tgt b{color:var(--cink)}
  .tgt{display:flex;align-items:center;gap:6px;flex:none;transition:opacity .4s}
  .tgt b{font-size:calc(20px * var(--ts));font-weight:600;min-width:3ch;text-align:center}
  .cl:not(.on) .tgt{opacity:.55}
  .modes{display:flex;gap:6px}
  .cl .rb.act{background:var(--tint);color:#fff}
  .cl .rb.act[data-m=off]{background:#8e98b3}

  /* ---------- cover, progress, media ---------- */
  .cv .blind{position:absolute;left:0;right:0;top:0;height:100%;z-index:-2;transition:height 1.2s cubic-bezier(.65,0,.35,1);
    background:repeating-linear-gradient(180deg,rgba(var(--gl),.5) 0 9px,rgba(120,132,165,.22) 9px 11px)}
  .pg .pf{position:absolute;left:0;top:0;bottom:0;width:0;z-index:-2;overflow:hidden;transition:width 1.2s;
    background:linear-gradient(90deg,rgba(3,169,244,.16),rgba(3,169,244,.42))}
  .pg .pf::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,.45),transparent);animation:shim 2.4s linear infinite}
  .md .art{position:absolute;inset:-30px;z-index:-2;background:center/cover no-repeat;filter:blur(26px) saturate(1.5);opacity:0;transition:opacity .8s}
  .md.on .art{opacity:.4}
  .cov{flex:none;width:calc(46px * var(--is));height:calc(46px * var(--is));border-radius:13px;display:grid;place-items:center;
    background:var(--knob) center/cover no-repeat;color:var(--knobc);--mdc-icon-size:calc(24px * var(--is));
    box-shadow:0 6px 14px -9px var(--shadow),inset 0 0 0 1px var(--rim);transition:background-color .5s,color .5s}
  .cov.has ha-icon{display:none}
  .md.on .cov:not(.has){background-color:var(--ac);color:#fff}
  .eq{display:none;align-items:flex-end;gap:3px;height:16px;flex:none}
  .md.play .eq{display:flex}
  .eq i{display:block;width:3px;height:40%;border-radius:2px;background:var(--ac);animation:eq .9s ease-in-out infinite}
  .eq i:nth-child(2){animation-delay:.25s}.eq i:nth-child(3){animation-delay:.5s}.eq i:nth-child(4){animation-delay:.15s}
  .tk .st{white-space:normal;line-height:1.35;color:var(--ink)}

  /* ---------- people ---------- */
  .pp{display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px;padding:10px 4px 9px;min-width:0;--pc:#8e98b3}
  .avw{position:relative;margin-bottom:2px}
  .av{width:calc(44px * var(--is));height:calc(44px * var(--is));border-radius:50%;display:grid;place-items:center;
    --mdc-icon-size:24px;color:var(--knobc);background:var(--knob) center/cover no-repeat;filter:grayscale(.6);
    box-shadow:0 0 0 2.5px rgba(142,152,179,.45),0 6px 14px -8px var(--shadow);transition:box-shadow .6s,filter .6s}
  .av.has ha-icon{display:none}
  .pp.on .av{filter:none;box-shadow:0 0 0 2.5px #2fbf71,0 0 14px -2px rgba(47,191,113,.75)}
  .pbg{position:absolute;right:-5px;bottom:-4px;width:calc(19px * var(--is));height:calc(19px * var(--is));border-radius:50%;
    display:grid;place-items:center;--mdc-icon-size:calc(12px * var(--is));color:#fff;background:var(--pc);
    box-shadow:0 0 0 2px var(--edge),0 3px 8px -2px var(--pc);transition:background .5s}
  .pp.on .pbg{animation:bob 2.4s ease-in-out infinite}
  .pp .nm{font-size:calc(12.5px * var(--ts));max-width:100%}
  .pp .st{font-size:calc(10.5px * var(--ts));max-width:100%;margin-top:0;color:var(--pc)}

  /* ---------- rooms ---------- */
  .rm{display:flex;flex-direction:column;padding:10px 12px 0}
  .rm .top{display:flex;align-items:center;gap:10px;padding-right:22px}
  .rm.lit .ic{background:#ffc247;color:#fff;box-shadow:0 6px 18px -4px rgba(255,176,32,.9),inset 0 1.5px 0 rgba(255,255,255,.6)}
  .rm.lit::after{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;pointer-events:none;
    background:radial-gradient(120% 90% at 0% 0%,rgba(255,194,71,.38),transparent 62%)}
  .bdg{position:absolute;top:8px;right:8px;display:flex;flex-direction:column;gap:4px}
  .bdg span{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;--mdc-icon-size:13px;color:#fff;background:var(--bc);box-shadow:0 4px 10px -3px var(--bc)}
  .bdg .sp ha-icon{animation:turn 1.3s linear infinite}
  .bdg .bb ha-icon{animation:bob 1.6s ease-in-out infinite}
  .tp{font-size:calc(13px * var(--ts));font-weight:600;color:var(--ink2);line-height:1.2;margin-top:1px}
  .spk{display:block;width:calc(100% + 24px);height:26px;margin:8px -12px 0;color:#8e98b3;transition:color .6s}

  /* ---------- nav ---------- */
  .nv{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:10px 4px 9px;min-width:0}
  .nv .ic{background:var(--ac);color:#fff;box-shadow:0 6px 16px -6px var(--ac),inset 0 1.5px 0 rgba(255,255,255,.5)}
  .nv .nm{font-size:calc(12.5px * var(--ts));max-width:100%;text-align:center}
  .nv[data-anim=squash] ha-icon{animation:squash 2.4s ease-in-out infinite}
  .nv[data-anim=pulse] ha-icon{animation:pulse 1.8s ease-in-out infinite}
  .nv[data-anim=spin] ha-icon{animation:turn 2.8s linear infinite}
  .nv[data-anim=blink] ha-icon{animation:blink 1.5s ease-in-out infinite}

  /* ---------- hero ---------- */
  .hero{padding:14px 16px;display:flex;flex-direction:column;gap:12px}
  .hero .row{display:flex;align-items:center;justify-content:space-between;gap:10px}
  .hero h1{margin:0;font-size:calc(20px * var(--ts));font-weight:800;letter-spacing:-.02em;line-height:1.15}
  .hero p{margin:3px 0 0;font-size:calc(12.5px * var(--ts));font-weight:600;color:var(--ink2)}
  .wx{position:relative;display:flex;align-items:center;gap:4px;flex:none;cursor:pointer}
  .wx ha-icon{--mdc-icon-size:calc(36px * var(--is));color:#f5a524;filter:drop-shadow(0 5px 10px rgba(245,165,36,.45))}
  .wx.w-sun ha-icon{animation:turn 40s linear infinite}
  .wx.w-cloud ha-icon{color:#8fa6cc;filter:drop-shadow(0 5px 10px rgba(100,130,190,.35));animation:drift 5s ease-in-out infinite alternate}
  .wx.w-rain ha-icon{color:#4f9df5;filter:drop-shadow(0 5px 10px rgba(79,157,245,.4));animation:bob 2.2s ease-in-out infinite}
  .wx.w-moon ha-icon{color:#c3ccff;filter:drop-shadow(0 0 12px rgba(170,185,255,.6))}
  .wx b{font-size:calc(26px * var(--ts));font-weight:300;letter-spacing:-.04em}
  .chips{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 -4px;padding:2px 4px}
  .chips::-webkit-scrollbar{display:none}
  .chip{flex:none;display:flex;align-items:center;gap:5px;padding:6px 11px 6px 8px;border-radius:999px;cursor:pointer;white-space:nowrap;
    background:var(--knob);box-shadow:inset 0 0 0 1px var(--rim),inset 0 1.5px 0 var(--hi);
    font-size:calc(12.5px * var(--ts));font-weight:700;--mdc-icon-size:16px;color:var(--ink);transition:transform .2s;-webkit-tap-highlight-color:transparent}
  .chip:active{transform:scale(.94)}
  .chip ha-icon{color:var(--knobc);transition:color .5s}
  .chip.on ha-icon{color:var(--ac)}

  /* ---------- badges row (free-floating glass chips) ---------- */
  .bdr{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
  .bdr .chip{padding:8px 15px 8px 11px;gap:7px;--mdc-icon-size:18px;background:rgba(var(--gl),var(--go));
    -webkit-backdrop-filter:blur(var(--blur)) saturate(170%);backdrop-filter:blur(var(--blur)) saturate(170%);
    box-shadow:0 8px 18px -12px var(--shadow),inset 0 0 0 1px var(--rim),inset 0 1.5px 0 var(--hi);
    animation:pop .6s cubic-bezier(.34,1.56,.64,1) backwards}
  .bdr .chip b{font-weight:700}
  .bdr .chip span{font-weight:600;color:var(--ink2);transition:color .5s}
  .bdr .chip.on span{color:var(--ac)}

  @keyframes turn{to{transform:rotate(360deg)}}
  @keyframes pop{from{opacity:0;transform:translateY(10px) scale(.96)}}
  @keyframes squish{0%{transform:scale(1)}35%{transform:scale(.95)}100%{transform:scale(1)}}
  @keyframes throb{50%{opacity:.3}}
  @keyframes halo{0%{transform:scale(1);opacity:.8}100%{transform:scale(1.8);opacity:0}}
  @keyframes glowp{50%{box-shadow:0 6px 26px -2px var(--ac),inset 0 1.5px 0 rgba(255,255,255,.5)}}
  @keyframes bob{50%{transform:translateY(-2.5px)}}
  @keyframes blink{50%{opacity:.35}}
  @keyframes swing{0%,100%{transform:rotate(14deg)}50%{transform:rotate(-12deg)}}
  @keyframes wash{0%,10%{transform:rotate(0)}40%,50%{transform:rotate(360deg)}80%,100%{transform:rotate(0)}}
  @keyframes squash{0%,40%,80%,100%{transform:scale(1)}20%{transform:scaleX(1.1) scaleY(.85)}60%{transform:scaleX(.85) scaleY(1.1)}}
  @keyframes pulse{50%{transform:scale(1.12) rotate(-4deg)}}
  @keyframes drift{to{transform:translateX(4px)}}
  @keyframes f1{to{transform:translate(20vw,-14vh) scale(1.15)}}
  @keyframes f2{to{transform:translate(-18vw,16vh) scale(.85)}}
  @keyframes f3{to{transform:translate(-22vw,-18vh) scale(1.2)}}
  @keyframes twinkle{to{opacity:.35}}
  @keyframes sail{from{transform:translateX(-65vw)}to{transform:translateX(110vw)}}
  @keyframes slide{to{transform:translateX(-50%)}}
  @keyframes bub{0%{transform:translateY(0);opacity:0}15%{opacity:.9}100%{transform:translateY(-120px);opacity:0}}
  @keyframes glint{from{-webkit-mask-position:150% 0;mask-position:150% 0}to{-webkit-mask-position:-50% 0;mask-position:-50% 0}}
  @keyframes eq{0%,100%{height:30%}50%{height:100%}}
  @keyframes shim{from{transform:translateX(-100%)}to{transform:translateX(100%)}}
  @keyframes kb{to{transform:scale(1.08) translate(-1.5%,-1%)}}
  @media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
  `;

  const PRESETS = {
    sunrise:  { g: ["#fff1dc", "#f3eeff", "#dff0ff"], sun: "rgba(255,200,95,.75)",  ray: "rgba(255,190,80,.2)",   a: ["rgba(96,178,255,.6)", "rgba(255,150,185,.42)", "rgba(140,120,255,.35)"] },
    ocean:    { g: ["#e8f8ff", "#d9f2f4", "#cfe3ff"], sun: "rgba(255,255,255,.85)", ray: "rgba(255,255,255,.35)", a: ["rgba(0,170,215,.5)", "rgba(70,215,195,.42)", "rgba(60,120,255,.35)"] },
    sunset:   { g: ["#ffe4d2", "#ffd9e4", "#e9ddff"], sun: "rgba(255,140,80,.7)",   ray: "rgba(255,150,90,.22)",  a: ["rgba(255,110,90,.5)", "rgba(255,80,160,.38)", "rgba(150,90,255,.35)"] },
    forest:   { g: ["#f0f8e6", "#e4f4ea", "#e4f0f5"], sun: "rgba(255,228,140,.65)", ray: "rgba(255,215,110,.2)",  a: ["rgba(80,185,115,.5)", "rgba(175,215,85,.4)", "rgba(40,160,160,.32)"] },
    lavender: { g: ["#f5eeff", "#fcedf7", "#e8efff"], sun: "rgba(255,205,240,.65)", ray: "rgba(255,180,230,.22)", a: ["rgba(165,125,255,.5)", "rgba(255,145,210,.4)", "rgba(115,160,255,.35)"] },
    clouds:   { g: ["#fbfcfe", "#f2f4f8", "#eaeef5"], sun: "rgba(255,255,255,.95)", ray: "transparent",           a: ["rgba(190,202,222,.35)", "rgba(225,220,232,.3)", "rgba(200,212,230,.3)"], clouds: true }
  };
  const SKY = '<div class="sky">' + [
    [66, 3, 150, -20], [50, 20, 120, -75], [72, 38, 170, -110], [54, 57, 135, -40], [68, 75, 160, -130], [48, 90, 125, -95]
  ].map(([w, top, t, d]) => `<span class="cld" style="--w:${w}vw;top:${top}%;--t:${t}s;--d:${d}s"></span>`).join("") + "</div>";
  const NIGHT = { g: ["#0d1330", "#191640", "#0a2136"], sun: "rgba(150,170,255,.25)", ray: "transparent", a: ["rgba(60,90,210,.42)", "rgba(150,70,180,.3)", "rgba(30,130,170,.3)"] };
  const COLORS = { amber: "#ffb020", orange: "#ff8a3d", red: "#ff5a5f", green: "#2fbf71", teal: "#20b2aa", blue: "#3ea8f5", indigo: "#6c7cff", purple: "#9b6bff", pink: "#ff5fa2", cyan: "#22c3e6", grey: "#8e98b3" };
  const TINT_D = { cool: ["#3ea8f5", "#a9dcff"], heat: ["#ff8a4c", "#ffd0a8"], dry: ["#9b7bff", "#d9ccff"], fan_only: ["#2fc6a0", "#b7f0e0"], auto: ["#2fc6a0", "#b7f0e0"], heat_cool: ["#2fc6a0", "#b7f0e0"] };
  const TINT_N = { cool: ["#1d6fb8", "#2c8fd9"], heat: ["#c2521f", "#e0733a"], dry: ["#5a3fc0", "#7a5de0"], fan_only: ["#16806a", "#22a488"], auto: ["#16806a", "#22a488"], heat_cool: ["#16806a", "#22a488"] };
  const MODE_ICON = { cool: "mdi:snowflake", heat: "mdi:fire", dry: "mdi:water-percent", fan_only: "mdi:fan", auto: "mdi:autorenew", heat_cool: "mdi:autorenew", off: "mdi:power" };
  const MODE_TXT = { cool: "Cooling", heat: "Heating", dry: "Drying", fan_only: "Fan only", auto: "Auto", heat_cool: "Auto" };
  const WX = { "sunny": ["mdi:weather-sunny", "sun"], "clear-night": ["mdi:weather-night", "moon"], "partlycloudy": ["mdi:weather-partly-cloudy", "cloud"],
    "cloudy": ["mdi:weather-cloudy", "cloud"], "fog": ["mdi:weather-fog", "cloud"], "rainy": ["mdi:weather-rainy", "rain"], "pouring": ["mdi:weather-pouring", "rain"],
    "lightning": ["mdi:weather-lightning", "rain"], "lightning-rainy": ["mdi:weather-lightning-rainy", "rain"], "snowy": ["mdi:weather-snowy", "rain"],
    "snowy-rainy": ["mdi:weather-snowy-rainy", "rain"], "hail": ["mdi:weather-hail", "rain"], "windy": ["mdi:weather-windy", "cloud"],
    "windy-variant": ["mdi:weather-windy-variant", "cloud"], "exceptional": ["mdi:alert-circle-outline", "cloud"] };
  const BIN = { motion: ["Motion", "Clear", "radar", "#3ea8f5"], occupancy: ["Occupied", "Clear", "pulse", "#9b6bff"], presence: ["Occupied", "Clear", "pulse", "#9b6bff"],
    door: ["Open", "Closed", "swing", "#ff8a3d"], opening: ["Open", "Closed", "swing", "#ff8a3d"], window: ["Open", "Closed", "swing", "#ff8a3d"],
    garage_door: ["Open", "Closed", "swing", "#ff8a3d"], moisture: ["Wet", "Dry", "bob", "#3ea8f5"] };
  const FULL = new Set(["climate", "vacuum", "cover", "media", "update", "progress", "hero", "ticker", "badges"]);
  const WAVE = '<svg class="wave WHICH" viewBox="0 0 200 16" preserveAspectRatio="none"><path d="M0 8 C 12.5 0, 37.5 0, 50 8 S 87.5 16, 100 8 S 137.5 0, 150 8 S 187.5 16, 200 8 V 16 H 0 Z"/></svg>';

  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m]));
  const num = (v, d, lo, hi) => { const x = Number(v); return v !== "" && v != null && Number.isFinite(x) ? Math.min(hi, Math.max(lo, x)) : d; };
  const rnd = (v, p) => { const x = parseFloat(v); return Number.isFinite(x) ? +x.toFixed(p) : null; };
  const dom = (e) => String(e || "").split(".")[0];
  const dead = (s) => !s || s.state === "unavailable" || s.state === "unknown";
  const col = (c, d) => (c ? COLORS[c] || c : d);
  const tcol = (v, th) => (v < th[0] ? "#2fbf71" : v <= th[1] ? "#ffb020" : "#ff5a4a");
  const cssUrl = (u) => 'url("' + String(u).replace(/["\\\n\r]/g, encodeURIComponent) + '")';
  const cap = (v) => {
    let s = String(v == null ? "" : v);
    if (/^[A-Za-z_.]+$/.test(s) && s.includes(".")) s = s.split(".").pop();
    s = s.replace(/_/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2");
    if (s === s.toUpperCase()) s = s.toLowerCase();
    return s.charAt(0).toUpperCase() + s.slice(1);
  };
  const kindOf = (it) => it.kind || ({ light: "light", fan: "fan", switch: "toggle", input_boolean: "toggle", group: "toggle", climate: "climate",
    vacuum: "vacuum", cover: "cover", media_player: "media", binary_sensor: "binary", camera: "camera", update: "update", button: "button", person: "person" })[dom(it.entity)] || "sensor";
  function defIcon(d, dc, on) {
    switch (d) {
      case "light": return "mdi:lightbulb";
      case "fan": return "mdi:fan";
      case "switch": case "input_boolean": return on ? "mdi:toggle-switch" : "mdi:toggle-switch-off-outline";
      case "group": return "mdi:checkbox-multiple-marked-outline";
      case "climate": return "mdi:air-conditioner";
      case "vacuum": return "mdi:robot-vacuum";
      case "cover": return on ? "mdi:window-shutter-open" : "mdi:window-shutter";
      case "media_player": return "mdi:speaker";
      case "camera": return "mdi:cctv";
      case "update": return "mdi:package-up";
      case "button": return "mdi:gesture-tap-button";
      case "person": return "mdi:account";
      case "binary_sensor": return ({ motion: "mdi:motion-sensor", occupancy: on ? "mdi:account" : "mdi:account-outline", presence: on ? "mdi:account" : "mdi:account-outline",
        door: on ? "mdi:door-open" : "mdi:door-closed", opening: on ? "mdi:door-open" : "mdi:door-closed", window: on ? "mdi:window-open" : "mdi:window-closed",
        garage_door: on ? "mdi:garage-open" : "mdi:garage", connectivity: on ? "mdi:lan-connect" : "mdi:lan-disconnect", moisture: on ? "mdi:water" : "mdi:water-off" })[dc]
        || (on ? "mdi:checkbox-marked-circle" : "mdi:checkbox-blank-circle-outline");
      default: return ({ temperature: "mdi:thermometer", humidity: "mdi:water-percent", moisture: "mdi:water", energy: "mdi:lightning-bolt",
        power: "mdi:flash", monetary: "mdi:cash", battery: "mdi:battery" })[dc] || "mdi:eye";
    }
  }

  class DaylightPage extends HTMLElement {
    setConfig(c) {
      if (!c || !Array.isArray(c.sections)) throw new Error(TAG + ": 'sections' is required");
      this.cfg = c;
      this.built = false;
      if (c.settings) { const seg = location.pathname.split("/")[1] || ""; window.__dlSettings = window.__dlSettings || {}; window.__dlSettings[seg] = Promise.resolve(c.settings); }
      if (this._h) { this.build(); this.sync(); }
    }
    set hass(h) { this._h = h; if (!this.built) this.build(); this.sync(); }
    getCardSize() { return 20; }
    connectedCallback() {
      clearInterval(this.tm); this.tm = setInterval(() => this.tick(), 30000);
      if (this.built) { this.tick(); this.loadHistory(); }
    }
    disconnectedCallback() { clearInterval(this.tm); clearInterval(this.hm); }

    globalSettings() {
      const seg = location.pathname.split("/")[1] || "";
      window.__dlSettings = window.__dlSettings || {};
      if (!window.__dlSettings[seg]) {
        window.__dlSettings[seg] = this._h.callWS({ type: "lovelace/config", url_path: seg }).then((cfg) => {
          for (const v of (cfg && cfg.views) || []) for (const c of v.cards || []) if (c.type === "custom:" + TAG && c.settings) return c.settings;
          return {};
        }).catch(() => ({}));
      }
      return window.__dlSettings[seg];
    }

    own(it) {
      let s = "";
      if (it.text_size != null && it.text_size !== "") s += "--ts:" + num(it.text_size, 100, 50, 200) / 100 + ";";
      if (it.icon_size != null && it.icon_size !== "") s += "--is:" + num(it.icon_size, 100, 50, 180) / 100 + ";";
      return s;
    }

    build() {
      if (!this.shadowRoot) this.attachShadow({ mode: "open" });
      const c = this.cfg;
      this.items = [];
      let n = 0;
      const secs = c.sections.map((sec) => {
        const lay = sec.layout === "nav" || sec.layout === "people" ? " c4" : sec.columns === 1 ? " c1" : "";
        const cells = (sec.items || []).map((it) => {
          const k = kindOf(it), i = this.items.length;
          const s = this._h.states[it.entity];
          const name = it.name || (s && s.attributes.friendly_name) || it.entity || "";
          this.items.push({ it, k, name });
          return this.cell(it, k, i, n++, name);
        }).join("");
        return `<section class="sec${sec.span ? " span" : ""}">${sec.title ? `<h2>${esc(sec.title)}</h2>` : ""}<div class="grid${lay}">${cells}</div></section>`;
      }).join("");
      const uname = ((this._h.user && this._h.user.name) || "").split(" ")[0];
      const title = c.title ? String(c.title).replace(/\{user\}/g, uname) : "";
      const back = c.back ? `<button class="bk" aria-label="Back"><ha-icon icon="mdi:arrow-left"></ha-icon></button>` : "";
      const stats = c.temperature || c.humidity
        ? `<div class="hs">${c.temperature ? '<span class="ht">--°</span>' : ""}${c.humidity ? '<span class="hh"><ha-icon icon="mdi:water-percent"></ha-icon><b>--</b></span>' : ""}</div>` : "";
      const head = title || c.back || stats
        ? `<header class="ph">${back}<div class="tt">${title ? `<h1>${esc(title)}</h1>` : ""}${c.subtitle ? `<p>${esc(c.subtitle)}</p>` : ""}</div>${stats}</header>` : "";
      const wide = c.wide ? " wide" : "";
      const mc = num(c.max_columns, 4, 1, 8);
      this.shadowRoot.innerHTML = `<style>${CSS}</style><div class="page"><div class="bg"><div class="sun"><div class="rays"></div></div><div class="stars"></div>
        <span class="aura au1"></span><span class="aura au2"></span><span class="aura au3"></span>${SKY}<div class="photo"></div><div class="veil"></div></div>
        <div class="content${wide}" style="--mc:${mc}">${head}<div class="secs">${secs}</div></div></div>`;
      this.page = this.shadowRoot.querySelector(".page");
      const bk = this.shadowRoot.querySelector(".bk");
      if (bk) bk.addEventListener("click", () => { this.buzz(); this.nav(String(c.back)); });
      this.hsT = this.shadowRoot.querySelector(".ht");
      this.hsH = this.shadowRoot.querySelector(".hh b");
      const hs = this.shadowRoot.querySelector(".hs");
      if (hs) hs.addEventListener("click", () => this.more(c.temperature || c.humidity));
      this.items.forEach((o, i) => { o.el = this.shadowRoot.querySelector(`[data-i="${i}"]`); this.wire(o); });
      this.built = true;
      this.lookKey = null; this.picUrl = null; this.picOk = false;
      this.set = Object.assign({}, c.settings || {});
      this.applyLook();
      this.globalSettings().then((g) => { this.set = Object.assign({}, g || {}, this.cfg.settings || {}); this.lookKey = null; this.sync(); });
      this.tick();
      this.loadHistory();
      clearInterval(this.hm); this.hm = setInterval(() => this.loadHistory(), 15 * 60000);
    }

    headStats() {
      const c = this.cfg, S = this._h.states;
      if (this.hsT) {
        const v = rnd(S[c.temperature] && S[c.temperature].state, 1);
        const t = (v == null ? "--" : v) + "°";
        if (this.hsT.textContent !== t) this.hsT.textContent = t;
      }
      if (this.hsH) {
        const v = rnd(S[c.humidity] && S[c.humidity].state, 0);
        const t = (v == null ? "--" : v) + "%";
        if (this.hsH.textContent !== t) this.hsH.textContent = t;
      }
    }

    cell(it, k, i, n, name) {
      const nm = esc(name);
      const full = FULL.has(k) || it.wide || (k === "fan" && it.speed) ? " full" : "";
      const A = (extra) => `data-i="${i}" style="--n:${n};${this.own(it)}${extra || ""}"`;
      const tile = (cls, right, after, anim) => `<div class="g tap${full}${cls}" ${A()}${anim ? ` data-anim="${esc(anim)}"` : ""}><div class="tl"><div class="ic"><ha-icon></ha-icon></div><div class="tx"><div class="nm">${nm}</div><div class="st"></div></div>${right || ""}</div>${after || ""}</div>`;
      const btn = (cmd, icon, extra) => `<button class="rb" data-cmd="${cmd}"${extra || ""}><ha-icon icon="${icon}"></ha-icon></button>`;
      switch (k) {
        case "hero":
          return `<div class="g hero full" ${A()}><div class="row"><div><h1></h1><p></p></div><div class="wx" data-cmd="wx"><ha-icon></ha-icon><b></b></div></div>
            <div class="chips">${(it.chips || []).map((ch, ci) => `<div class="chip" data-cmd="chip" data-c="${ci}" style="--ac:${col(ch.color, "#3ea8f5")}"><ha-icon icon="${esc(ch.icon || "")}"></ha-icon><span></span></div>`).join("")}</div></div>`;
        case "badges": {
          const S = this._h.states;
          return `<div class="bdr full" ${A()}>${(it.chips || []).map((ch, ci) => {
            const cs = S[ch.entity], label = ch.name || (cs && cs.attributes.friendly_name) || ch.entity || "";
            return `<div class="chip" data-cmd="chip" data-c="${ci}" style="--ac:${col(ch.color, "#3ea8f5")};animation-delay:${ci * 50}ms"><ha-icon icon="${esc(ch.icon || "")}"></ha-icon><b>${esc(label)}</b><span></span></div>`;
          }).join("")}</div>`;
        }
        case "ticker":
          return `<div class="g tap full tk on hide" ${A("--ac:" + col(it.color, "#ff4757"))}><div class="tl"><div class="ic"><ha-icon icon="${esc(it.icon || "mdi:newspaper-variant-outline")}"></ha-icon></div><div class="tx"><div class="nm">${esc(it.name || "News")}</div><div class="st"></div></div></div></div>`;
        case "light":
          return `<div class="g tap lt${full}" ${A()}><span class="fill"></span><span class="spark"></span><div class="tx"><div class="nm">${nm}</div><div class="st"></div></div><div class="knob"><ha-icon></ha-icon></div></div>`;
        case "fan":
          return tile(" fn", "", it.speed ? `<div class="sl"><ha-icon icon="mdi:speedometer"></ha-icon><input type="range" min="0" max="100" step="1" data-cmd="pct"></div>` : "", "spin");
        case "toggle":
          return tile(" tg", "", "", it.animation || "glow");
        case "sensor":
          return tile(" sn", `<div class="val"></div>`);
        case "binary":
          return tile(" bn");
        case "camera":
          return tile(" cm", "", "", it.animation || "swing");
        case "button":
          return tile(" bt");
        case "update":
          return tile(" up", `<button class="pb hide" data-cmd="install">Install</button>`);
        case "progress":
          return tile(" pg", `<div class="val"></div>`, `<span class="pf"></span>`, it.animation || "bob");
        case "vacuum":
          return tile(" vc", `<div class="val"></div>`, `<div class="acts">${btn("start", "mdi:play")}${btn("pause", "mdi:pause")}${btn("dock", "mdi:home-import-outline")}</div>`, "bob");
        case "cover":
          return tile(" cv", "", `<span class="blind"></span><div class="acts">${btn("open", "mdi:arrow-up")}${btn("stop", "mdi:stop")}${btn("close", "mdi:arrow-down")}</div><div class="sl"><ha-icon icon="mdi:arrow-expand-vertical"></ha-icon><input type="range" min="0" max="100" step="1" data-cmd="pos"></div>`);
        case "media":
          return `<div class="g tap full md${it.only_playing ? " hide" : ""}" ${A()}><span class="art"></span><div class="tl"><div class="cov"><ha-icon icon="${esc(it.icon || "mdi:speaker")}"></ha-icon></div><div class="tx"><div class="nm">${nm}</div><div class="st"></div></div><div class="eq"><i></i><i></i><i></i><i></i></div></div>
            <div class="acts">${btn("power", "mdi:power")}${btn("pp", "mdi:play")}${btn("next", "mdi:skip-next")}</div>
            <div class="sl vol"><ha-icon icon="mdi:volume-high"></ha-icon><input type="range" min="0" max="100" step="1" data-cmd="vol"></div></div>`;
        case "climate": {
          const s = this._h.states[it.entity];
          const avail = (s && s.attributes.hvac_modes) || ["cool", "heat", "fan_only", "off"];
          const modes = (it.modes || ["cool", "heat", "fan_only", "off"]).filter((m) => avail.includes(m));
          return `<div class="g tap full cl" ${A()}><div class="tank">${WAVE.replace("WHICH", "back")}${WAVE.replace("WHICH", "")}<div class="body"></div><span class="bub b1"></span><span class="bub b2"></span><span class="bub b3"></span></div>
            <div class="row"><span class="tag">${nm}</span><ha-icon class="mi"></ha-icon></div>
            <div class="row"><div><div class="big">--</div><div class="sub"></div></div><div class="tgt">${btn("dn", "mdi:minus")}<b>--</b>${btn("up", "mdi:plus")}</div></div>
            <div class="modes">${modes.map((m) => btn("mode", MODE_ICON[m] || "mdi:help", ` data-m="${m}"`)).join("")}</div></div>`;
        }
        case "person":
          return `<div class="g tap pp" ${A()}><div class="avw"><div class="av"><ha-icon icon="mdi:account"></ha-icon></div><span class="pbg"><ha-icon icon="mdi:help"></ha-icon></span></div><div class="nm">${esc(it.name || String(name).split(" ")[0])}</div><div class="st"></div></div>`;
        case "room":
          return `<div class="g tap rm" ${A()}><div class="top"><div class="ic"><ha-icon icon="${esc(it.icon || "mdi:home")}"></ha-icon></div><div class="tx"><div class="nm">${esc(it.name || "")}</div><div class="tp">--</div></div></div><div class="bdg"></div>
            <svg class="spk" viewBox="0 0 100 32" preserveAspectRatio="none"><defs><linearGradient id="sg${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".35"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs>
            <path class="ar" fill="url(#sg${i})" d=""/><path class="ln" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" d=""/></svg></div>`;
        case "nav":
          return `<div class="g tap nv" ${A("--ac:" + col(it.color, "#3ea8f5"))} data-anim="${esc(it.animation || "")}"><div class="ic"><ha-icon icon="${esc(it.icon || "mdi:arrow-right")}"></ha-icon></div><div class="nm">${esc(it.name || "")}</div></div>`;
        default:
          return tile(" sn", `<div class="val"></div>`);
      }
    }

    wire(o) {
      const el = o.el;
      if (!el) return;
      let t = 0, live = false, sx = 0, sy = 0;
      el.addEventListener("pointerdown", (e) => {
        if (!el.classList.contains("tap") || e.target.closest("[data-cmd],input")) return;
        live = true; sx = e.clientX; sy = e.clientY;
        t = setTimeout(() => { live = false; this.hold(o); }, 550);
      });
      el.addEventListener("pointermove", (e) => {
        if (live && (Math.abs(e.clientX - sx) > 10 || Math.abs(e.clientY - sy) > 10)) { clearTimeout(t); live = false; }
      });
      el.addEventListener("pointerup", () => { clearTimeout(t); if (!live) return; live = false; this.tap(o); });
      ["pointerleave", "pointercancel"].forEach((ev) => el.addEventListener(ev, () => { clearTimeout(t); live = false; }));
      el.addEventListener("contextmenu", (e) => e.preventDefault());
      el.querySelectorAll("[data-cmd]").forEach((b) => {
        if (b.tagName === "INPUT") {
          b.addEventListener("input", () => b.style.setProperty("--p", b.value + "%"));
          b.addEventListener("change", () => this.cmd(o, b.dataset.cmd, b));
        } else {
          b.addEventListener("click", (ev) => { ev.stopPropagation(); this.cmd(o, b.dataset.cmd, b); });
        }
      });
    }

    buzz(p) { if (navigator.vibrate) navigator.vibrate(p || 10); }
    squish(el) { el.classList.remove("push"); void el.offsetWidth; el.classList.add("push"); }
    pend(o) { o.el.classList.add("wait"); clearTimeout(o.wt); o.wt = setTimeout(() => o.el.classList.remove("wait"), 4000); }
    more(e) { if (e) this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: e } })); }
    nav(p) {
      if (!p) return;
      const url = p.startsWith("/") ? p : "/" + (location.pathname.split("/")[1] || "") + "/" + p;
      history.pushState(null, "", url);
      window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
    }
    toggle(e) {
      const h = this._h, s = h.states[e], d = dom(e);
      if (d === "climate") return h.callService("climate", "toggle", { entity_id: e });
      if (d === "vacuum") return h.callService("vacuum", s && ["cleaning", "returning"].includes(s.state) ? "return_to_base" : "start", { entity_id: e });
      if (d === "media_player") return h.callService("media_player", "toggle", { entity_id: e });
      return h.callService("homeassistant", "toggle", { entity_id: e });
    }
    arm(o, fn) {
      clearTimeout(o.at);
      if (o.armed) { o.armed = false; fn(); }
      else { o.armed = true; o.at = setTimeout(() => { o.armed = false; o.key = null; this.upd(o); }, 3000); }
      o.key = null; this.upd(o);
    }

    tap(o) {
      const it = o.it, h = this._h;
      if (!h) return;
      this.buzz(); this.squish(o.el);
      switch (o.k) {
        case "light": case "fan": case "toggle": this.pend(o); return this.toggle(it.entity);
        case "climate": this.pend(o); return h.callService("climate", "toggle", { entity_id: it.entity });
        case "room": case "nav": return this.nav(it.path);
        case "button": return this.arm(o, () => h.callService("button", "press", { entity_id: it.entity }));
        default: return it.tap === "toggle" ? this.toggle(it.entity) : this.more(it.entity);
      }
    }
    hold(o) {
      const it = o.it;
      this.buzz([6, 30, 6]);
      if (o.k === "room") { const e = it.toggle || it.light; if (e) { this.squish(o.el); this.toggle(e); } return; }
      if (o.k === "nav") return;
      this.more(it.entity);
    }

    cmd(o, c, b) {
      const h = this._h, e = o.it.entity, s = h.states[e];
      this.buzz();
      switch (c) {
        case "pct": return h.callService("fan", "set_percentage", { entity_id: e, percentage: +b.value });
        case "pos": return h.callService("cover", "set_cover_position", { entity_id: e, position: +b.value });
        case "vol": return h.callService("media_player", "volume_set", { entity_id: e, volume_level: +b.value / 100 });
        case "open": case "close": case "stop": return h.callService("cover", c + "_cover", { entity_id: e });
        case "start": return h.callService("vacuum", "start", { entity_id: e });
        case "pause": return h.callService("vacuum", "pause", { entity_id: e });
        case "dock": return h.callService("vacuum", "return_to_base", { entity_id: e });
        case "power": { /* speakers that can't be turned on/off (e.g. Music Assistant players) get Stop instead */
          const f = (s && s.attributes.supported_features) || 0;
          return h.callService("media_player", (f & 384) === 384 ? "toggle" : "media_stop", { entity_id: e }); }
        case "pp": return h.callService("media_player", "media_play_pause", { entity_id: e });
        case "next": return h.callService("media_player", "media_next_track", { entity_id: e });
        case "mode": return h.callService("climate", "set_hvac_mode", { entity_id: e, hvac_mode: b.dataset.m });
        case "up": case "dn": {
          const A = s && s.attributes;
          if (!A) return;
          const step = A.target_temp_step || 1;
          let t = o.pt != null ? o.pt : A.temperature;
          if (t == null) return;
          t = Math.min(A.max_temp || 32, Math.max(A.min_temp || 16, +(t + (c === "up" ? step : -step)).toFixed(1)));
          o.pt = t;
          o.el.querySelector(".tgt b").textContent = t + "°";
          clearTimeout(o.tt);
          o.tt = setTimeout(() => { h.callService("climate", "set_temperature", { entity_id: e, temperature: t }); setTimeout(() => { o.pt = null; }, 6000); }, 700);
          return;
        }
        case "install": return this.arm(o, () => h.callService("update", "install", { entity_id: e }));
        case "chip": { const ch = (o.it.chips || [])[+b.dataset.c]; if (!ch) return; return ch.tap === "toggle" ? this.toggle(ch.entity) : this.more(ch.entity); }
        case "wx": return this.more(o.it.weather);
      }
    }

    applyLook() {
      if (!this.page) return;
      const s = this.set || {}, S = (this._h && this._h.states) || {};
      const m = String(s.night_mode == null ? "auto" : s.night_mode).toLowerCase();
      const night = m === "on" || m === "true" || (m === "auto" && !!S["sun.sun"] && S["sun.sun"].state === "below_horizon");
      const url = s.background_image ? String(s.background_image).trim() : "";
      if (url !== this.picUrl) {
        this.picUrl = url; this.picOk = false;
        if (url) {
          const im = new Image();
          im.onload = () => {
            if (this.picUrl !== url) return;
            this.shadowRoot.querySelector(".photo").style.backgroundImage = cssUrl(url);
            this.picOk = true; this.lookKey = null; this.applyLook();
          };
          im.onerror = () => console.warn(TAG + ": background_image could not be loaded: " + url);
          im.src = url;
        }
      }
      const key = [night, this.picOk, JSON.stringify(s)].join("|");
      if (key === this.lookKey) return;
      this.lookKey = key;
      this.night = night;
      const p = night ? NIGHT : PRESETS[String(s.background || "sunrise").toLowerCase()] || PRESETS.sunrise;
      this.page.setAttribute("style", [
        "--g1:" + p.g[0], "--g2:" + p.g[1], "--g3:" + p.g[2], "--sun:" + p.sun, "--ray:" + p.ray, "--a1:" + p.a[0], "--a2:" + p.a[1], "--a3:" + p.a[2],
        "--go:" + (night ? 0.5 : num(s.glass_opacity, 34, 0, 100) / 100), "--blur:" + num(s.glass_blur, 22, 0, 40) + "px",
        "--ts:" + num(s.text_size, 100, 60, 180) / 100, "--is:" + num(s.icon_size, 100, 60, 160) / 100, "--veil:" + num(s.background_veil, 15, 0, 80) / 100
      ].join(";"));
      this.page.className = ["page", night && "night", !night && p.clouds && "clouds", s.background_animation === false && "still", this.picOk && "pic"].filter(Boolean).join(" ");
    }

    deps(o) {
      const it = o.it, a = [it.entity, it.progress, it.temperature, it.humidity, it.light, it.toggle, it.weather];
      (it.badges || []).forEach((b) => a.push(b.entity));
      (it.chips || []).forEach((c) => a.push(c.entity));
      return a.filter(Boolean);
    }

    sync() {
      if (!this.built || !this._h) return;
      this.applyLook();
      this.headStats();
      const S = this._h.states;
      this.items.forEach((o) => {
        const key = (this.night ? "n" : "d") + (o.armed ? "A" : "") + this.deps(o).map((e) => { const s = S[e]; return s ? s.state + s.last_updated : "x"; }).join("|");
        if (key === o.key) return;
        if (o.key != null && o.el) o.el.classList.remove("wait");
        o.key = key;
        this.upd(o);
      });
    }

    txt(el, sel, v) { const n = el.querySelector(sel); if (n && n.textContent !== v) n.textContent = v; }
    ico(el, sel, v) { const n = el.querySelector(sel); if (n && v && n.getAttribute("icon") !== v) n.setAttribute("icon", v); }
    img(node, u) { if (!node || node.dataset.u === u) return; node.dataset.u = u; node.style.backgroundImage = u; node.classList.toggle("has", !!u); }
    slide(el, v) { const inp = el && el.querySelector("input"); if (!inp || this.shadowRoot.activeElement === inp) return; inp.value = v; inp.style.setProperty("--p", v + "%"); }

    /* value + active flag for a chip (hero chips and the badges row) */
    chipInfo(ch) {
      const cs = this._h.states[ch.entity], dd = dom(ch.entity);
      let v = "—", active = false;
      if (!dead(cs)) {
        active = true;
        if (dd === "climate") { active = cs.state !== "off"; v = active ? MODE_TXT[cs.state] || cap(cs.state) : "Off"; }
        else if (dd === "vacuum") { active = ["cleaning", "returning"].includes(cs.state); v = cap(cs.state); }
        else if (cs.state === "on" || cs.state === "off") { active = cs.state === "on"; v = active ? "On" : "Off"; }
        else { const x = rnd(cs.state, ch.decimals != null ? ch.decimals : 1); const u = cs.attributes.unit_of_measurement; v = x != null ? x + (u ? " " + u : "") : cap(cs.state); }
      }
      return { v, active, cs, dd };
    }

    paintChips(el, it) {
      (it.chips || []).forEach((ch, ci) => {
        const node = el.querySelector(`.chip[data-c="${ci}"]`);
        if (!node) return;
        const { v, active, cs, dd } = this.chipInfo(ch);
        node.classList.toggle("on", active);
        const sp = node.querySelector("span"); if (sp.textContent !== v) sp.textContent = v;
        if (!ch.icon) this.ico(node, "ha-icon", defIcon(dd, cs && cs.attributes.device_class, active));
      });
    }

    upd(o) {
      const el = o.el, it = o.it, k = o.k;
      if (!el || !this._h) return;
      const S = this._h.states, s = S[it.entity], A = (s && s.attributes) || {};
      /* buttons and scenes normally sit at "unknown" until first pressed, so only "unavailable" means offline for them */
      const d = k === "button" ? !s || s.state === "unavailable" : dead(s);
      const on = (v) => el.classList.toggle("on", !!v);
      const ac = (c) => el.style.setProperty("--ac", c);
      const icon = (v) => this.ico(el, ".ic ha-icon, .knob ha-icon", v);
      if (it.entity && !["hero", "badges", "room", "nav", "ticker", "person"].includes(k)) el.classList.toggle("gone", d);
      switch (k) {
        case "light": {
          const lit = !d && s.state === "on";
          on(lit);
          icon(it.icon || A.icon || "mdi:lightbulb");
          let st = d ? "Unavailable" : lit ? "On" : "Off";
          if (lit && A.brightness != null) st += " · " + Math.round(A.brightness / 2.55) + "%";
          this.txt(el, ".st", st);
          const rgb = lit && A.rgb_color && ["hs", "rgb", "rgbw", "rgbww", "xy"].includes(A.color_mode) ? A.rgb_color : null;
          if (rgb) {
            const [R, G, B] = rgb;
            el.style.setProperty("--lc", `linear-gradient(100deg,rgba(${R},${G},${B},.5),rgba(${R},${G},${B},.95))`);
            el.style.setProperty("--kc", `rgb(${R},${G},${B})`);
            el.classList.toggle("dk", 0.299 * R + 0.587 * G + 0.114 * B < 150);
          } else { el.style.removeProperty("--lc"); el.style.removeProperty("--kc"); el.classList.remove("dk"); }
          break;
        }
        case "fan": {
          const run = !d && s.state === "on", p = A.percentage;
          on(run); ac(col(it.color, "#3ea8f5"));
          icon(it.icon || A.icon || "mdi:fan");
          this.txt(el, ".st", d ? "Unavailable" : run ? (p != null ? `On · ${Math.round(p)}%` : "On") : "Off");
          el.style.setProperty("--spd", (2.4 - 1.9 * ((p == null ? 60 : p) / 100)).toFixed(2) + "s");
          if (it.speed) { const inp = el.querySelector("input"); if (A.percentage_step) inp.step = A.percentage_step; this.slide(el, run ? Math.round(p || 0) : 0); }
          break;
        }
        case "toggle": {
          const dd = dom(it.entity), v = !d && s.state === "on";
          on(v); ac(col(it.color, dd === "group" ? "#ffb020" : "#2fbf71"));
          icon(it.icon || A.icon || defIcon(dd, null, v));
          this.txt(el, ".st", d ? "Unavailable" : v ? "On" : "Off");
          break;
        }
        case "binary": {
          const dc = it.device_class || A.device_class || "", v = !d && s.state === "on";
          icon(it.icon || defIcon("binary_sensor", dc, v));
          if (dc === "connectivity") {
            on(!d); ac(v ? "#2fbf71" : "#ff5a4a"); el.dataset.anim = v ? "" : "blink";
            this.txt(el, ".st", d ? "Unavailable" : v ? "Connected" : "Disconnected");
          } else {
            const m = BIN[dc] || ["On", "Off", "pulse", "#3ea8f5"];
            on(v); ac(col(it.color, m[3])); el.dataset.anim = it.animation || m[2];
            this.txt(el, ".st", d ? "Unavailable" : v ? m[0] : m[1]);
          }
          break;
        }
        case "camera": {
          on(!d && ["recording", "streaming"].includes(s.state)); ac(col(it.color, "#ff5a5f"));
          icon(it.icon || "mdi:cctv");
          this.txt(el, ".st", d ? "Unavailable" : cap(s.state));
          break;
        }
        case "button": {
          const id = String(it.entity || "").toLowerCase();
          icon(it.icon || A.icon || (/reboot|restart/.test(id) ? "mdi:restart" : /shutdown/.test(id) ? "mdi:power" : /start/.test(id) ? "mdi:play-circle-outline" : /stop/.test(id) ? "mdi:stop-circle-outline" : "mdi:gesture-tap-button"));
          on(!!o.armed); ac(col(it.color, "#ff5a4a"));
          this.txt(el, ".st", o.armed ? "Tap again to confirm" : d ? "Unavailable" : it.subtitle || "Tap to run");
          break;
        }
        case "update": {
          const avail = !d && s.state === "on", busy = !!A.in_progress;
          on(avail); ac(col(it.color, "#9b6bff"));
          icon(it.icon || "mdi:package-up");
          this.txt(el, ".st", d ? "Unavailable" : busy ? "Installing…" : avail ? `${A.installed_version || ""} → ${A.latest_version || ""}` : `Up to date · ${A.installed_version || ""}`);
          const b = el.querySelector(".pb");
          b.classList.toggle("hide", !avail || busy);
          b.textContent = o.armed ? "Confirm?" : "Install";
          break;
        }
        case "progress": {
          const ps = S[it.progress], p = ps ? parseInt(ps.state, 10) || 0 : 0, run = p > 0 && p < 100;
          on(run); ac(col(it.color, "#03a9f4"));
          icon(it.icon || "mdi:dishwasher");
          this.txt(el, ".st", d ? "Unavailable" : cap(s.state));
          this.txt(el, ".val", run ? p + "%" : "");
          el.querySelector(".pf").style.width = (run ? p : 0) + "%";
          break;
        }
        case "vacuum": {
          on(!d && ["cleaning", "returning"].includes(s.state)); ac(col(it.color, "#20b2aa"));
          icon(it.icon || "mdi:robot-vacuum");
          this.txt(el, ".st", d ? "Unavailable" : cap(s.state));
          this.txt(el, ".val", A.battery_level != null ? Math.round(A.battery_level) + "%" : "");
          break;
        }
        case "cover": {
          const pos = A.current_position, open = !d && s.state !== "closed";
          on(open); ac(col(it.color, "#6c7cff"));
          icon(it.icon || defIcon("cover", null, open));
          this.txt(el, ".st", d ? "Unavailable" : cap(s.state) + (pos != null ? ` · ${pos}%` : ""));
          el.querySelector(".blind").style.height = (pos != null ? 100 - pos : open ? 0 : 100) + "%";
          el.querySelector(".sl").classList.toggle("hide", pos == null);
          if (pos != null) this.slide(el, pos);
          break;
        }
        case "media": {
          const st = d ? "unavailable" : s.state, play = st === "playing", act = !d && !["off", "standby"].includes(st);
          on(act); el.classList.toggle("play", play); ac(col(it.color, "#9b6bff"));
          if (it.only_playing) el.classList.toggle("hide", !play);
          const title = act && A.media_title;
          this.txt(el, ".nm", title || o.name);
          this.txt(el, ".st", d ? "Unavailable" : !act ? "Off" : title ? A.media_artist || A.app_name || o.name : A.app_name || cap(st));
          const u = act && A.entity_picture ? cssUrl(A.entity_picture) : "";
          this.img(el.querySelector(".cov"), u);
          const art = el.querySelector(".art"); if (art.dataset.u !== u) { art.dataset.u = u; art.style.backgroundImage = u; }
          this.ico(el, "[data-cmd=pp] ha-icon", play ? "mdi:pause" : "mdi:play");
          el.querySelector(".vol").classList.toggle("hide", !act || A.volume_level == null);
          if (A.volume_level != null) this.slide(el, Math.round(A.volume_level * 100));
          break;
        }
        case "climate": {
          const st = d ? "off" : s.state, run = !d && st !== "off", T = (this.night ? TINT_N : TINT_D);
          const tint = T[run ? st : "cool"] || T.cool;
          on(run);
          el.style.setProperty("--tint", tint[0]); el.style.setProperty("--tint2", tint[1]);
          this.ico(el, ".mi", MODE_ICON[run ? st : "cool"] || "mdi:air-conditioner");
          const ts = it.temperature && S[it.temperature];
          const room = rnd(ts ? ts.state : A.current_temperature, 1);
          el.querySelector(".big").innerHTML = (room == null ? "--" : room) + "<sup>°</sup>";
          const hs = it.humidity && S[it.humidity], hum = rnd(hs && hs.state, 0);
          if (o.pt != null && A.temperature === o.pt) o.pt = null;
          const tgt = o.pt != null ? o.pt : A.temperature;
          this.txt(el, ".sub", (d ? "Unavailable" : run ? MODE_TXT[st] || cap(st) : "Off") + (hum != null ? ` · ${hum}% humidity` : ""));
          this.txt(el, ".tgt b", tgt != null ? tgt + "°" : "--");
          el.querySelectorAll(".modes .rb").forEach((b) => b.classList.toggle("act", b.dataset.m === st));
          break;
        }
        case "person": {
          const home = !d && s.state === "home", away = !d && s.state === "not_home";
          on(home);
          this.img(el.querySelector(".av"), A.entity_picture ? cssUrl(A.entity_picture) : "");
          const [pic, pc] = d ? ["mdi:help", "#8e98b3"] : home ? ["mdi:home", "#2fbf71"] : away ? ["mdi:home-export-outline", "#ff5a4a"] : ["mdi:map-marker", "#3ea8f5"];
          el.style.setProperty("--pc", pc);
          this.ico(el, ".pbg ha-icon", pic);
          this.txt(el, ".st", d ? "Unknown" : home ? "Home" : away ? "Away" : cap(s.state));
          break;
        }
        case "room": {
          const ts = S[it.temperature];
          const t = rnd(it.temperature_attribute ? ts && ts.attributes[it.temperature_attribute] : ts && ts.state, 1);
          this.txt(el, ".tp", t == null ? "--" : t + "°");
          el.querySelector(".spk").style.color = t == null ? "#8e98b3" : tcol(t, it.thresholds || [22, 25]);
          const L = it.light && S[it.light];
          el.classList.toggle("lit", !!L && L.state === "on");
          const html = (it.badges || []).map((b) => {
            const bs = S[b.entity], bd = dom(b.entity);
            if (dead(bs)) return "";
            const active = bd === "climate" ? bs.state !== "off" : bs.state === "on";
            if (!active) return "";
            let ic = b.icon, c = col(b.color, "#3ea8f5"), spin = bd === "fan";
            if (bd === "climate") { ic = ic || MODE_ICON[bs.state]; if (!b.color) c = (TINT_D[bs.state] || TINT_D.cool)[0]; spin = bs.state === "fan_only"; }
            return `<span class="${spin ? "sp" : "bb"}" style="--bc:${c}"><ha-icon icon="${esc(ic || defIcon(bd, null, true))}"></ha-icon></span>`;
          }).join("");
          const bw = el.querySelector(".bdg");
          if (bw.dataset.h !== html) { bw.dataset.h = html; bw.innerHTML = html; }
          break;
        }
        case "hero": {
          const W = S[it.weather], wx = (W && WX[W.state]) || ["mdi:weather-partly-cloudy", "cloud"];
          el.querySelector(".wx").className = "wx w-" + wx[1];
          this.ico(el, ".wx ha-icon", wx[0]);
          this.txt(el, ".wx b", W && W.attributes.temperature != null ? Math.round(W.attributes.temperature) + "°" : "");
          this.paintChips(el, it);
          this.tick();
          break;
        }
        case "badges":
          this.paintChips(el, it);
          break;
        case "ticker": {
          const tt = d ? "" : dom(it.entity) === "event" ? String(s.attributes.title || "") : String(s.state);
          this.txt(el, ".st", tt);
          el.classList.toggle("hide", d || !tt || !this.inWindow(it, new Date()));
          break;
        }
        case "nav":
          break;
        default: {
          const raw = it.attribute ? A[it.attribute] : s && s.state;
          const dc = it.device_class || A.device_class;
          const unit = it.unit != null ? it.unit : it.attribute ? "" : A.unit_of_measurement || "";
          const v = rnd(raw, it.decimals != null ? it.decimals : 1);
          icon(it.icon || A.icon || defIcon("sensor", dc));
          on(!d);
          const val = el.querySelector(".val");
          if (v != null && !d) {
            const isT = dc === "temperature" || /°/.test(unit);
            const th = it.thresholds || (isT ? [22, 25] : null);
            ac(th ? tcol(v, th) : col(it.color, "#3ea8f5"));
            val.innerHTML = `${v}<small>${esc(unit)}</small>`;
            this.txt(el, ".st", it.subtitle || "");
          } else {
            ac(col(it.color, "#3ea8f5"));
            val.innerHTML = "";
            this.txt(el, ".st", d ? "Unavailable" : cap(raw));
          }
        }
      }
    }

    inWindow(it, d) {
      if (!it.after && !it.before) return true;
      const m = d.getHours() * 60 + d.getMinutes();
      const p = (x) => { const [a, b] = String(x).split(":"); return +a * 60 + (+b || 0); };
      const a = it.after ? p(it.after) : 0, b = it.before ? p(it.before) : 1440;
      return a <= b ? m >= a && m < b : m >= a || m < b;
    }

    tick() {
      if (!this.built || !this._h) return;
      const d = new Date();
      this.items.forEach((o) => {
        if (o.k === "hero") {
          const u = ((this._h.user && this._h.user.name) || "").split(" ")[0], hr = d.getHours();
          const g = o.it.greeting || (hr < 5 ? "Good night" : hr < 12 ? "Good morning" : hr < 17 ? "Good afternoon" : hr < 22 ? "Good evening" : "Good night");
          this.txt(o.el, "h1", u ? `${g}, ${u}` : g);
          this.txt(o.el, "p", d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" }));
        } else if (o.k === "ticker") {
          const s = this._h.states[o.it.entity];
          const tt = dead(s) ? "" : dom(o.it.entity) === "event" ? s.attributes.title : s.state;
          o.el.classList.toggle("hide", !tt || !this.inWindow(o.it, d));
        }
      });
    }

    async loadHistory() {
      const h = this._h;
      if (!h || !this.built) return;
      const rooms = this.items.filter((o) => o.k === "room" && o.it.temperature);
      if (!rooms.length) return;
      const end = new Date(), start = new Date(end.getTime() - (this.cfg.history_hours || 8) * 3600e3);
      const ask = (ids, attrs) => h.callWS({ type: "history/history_during_period", start_time: start.toISOString(), end_time: end.toISOString(),
        entity_ids: ids, minimal_response: !attrs, no_attributes: !attrs, significant_changes_only: false });
      const plain = rooms.filter((o) => !o.it.temperature_attribute);
      const byAttr = rooms.filter((o) => o.it.temperature_attribute);
      if (plain.length) {
        try {
          const r = await ask([...new Set(plain.map((o) => o.it.temperature))], false);
          plain.forEach((o) => this.spark(o, ((r && r[o.it.temperature]) || []).map((p) => parseFloat(p.s != null ? p.s : p.state)).filter(Number.isFinite)));
        } catch (e) { console.warn(TAG + ": history unavailable", e); }
      }
      if (byAttr.length) {
        try {
          const r = await ask([...new Set(byAttr.map((o) => o.it.temperature))], true);
          byAttr.forEach((o) => {
            const key = o.it.temperature_attribute;
            let last = null;
            const vals = ((r && r[o.it.temperature]) || []).map((p) => {
              const a = p.a || p.attributes;
              const v = a && a[key] != null ? parseFloat(a[key]) : last;
              last = v;
              return v;
            }).filter(Number.isFinite);
            this.spark(o, vals);
          });
        } catch (e) { console.warn(TAG + ": attribute history unavailable", e); }
      }
    }

    spark(o, arr) {
      const svg = o.el && o.el.querySelector(".spk");
      if (!svg) return;
      if (arr.length < 2) { svg.style.visibility = "hidden"; return; }
      svg.style.visibility = "";
      const N = 36, pts = [];
      for (let j = 0; j < N; j++) pts.push(arr[Math.round((j * (arr.length - 1)) / (N - 1))]);
      let mn = Math.min(...pts), mx = Math.max(...pts);
      if (mx - mn < 0.4) { const m = (mx + mn) / 2; mn = m - 0.2; mx = m + 0.2; }
      const xy = pts.map((v, j) => [(j * 100) / (N - 1), 29 - ((v - mn) / (mx - mn)) * 24]);
      let d = `M${xy[0][0].toFixed(1)} ${xy[0][1].toFixed(1)}`;
      for (let j = 1; j < xy.length; j++) {
        const [x0, y0] = xy[j - 1], [x1, y1] = xy[j], cx = ((x0 + x1) / 2).toFixed(1);
        d += ` C${cx} ${y0.toFixed(1)} ${cx} ${y1.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
      }
      svg.querySelector(".ln").setAttribute("d", d);
      svg.querySelector(".ar").setAttribute("d", d + " L100 32 L0 32 Z");
    }
  }

  customElements.define(TAG, DaylightPage);
})();
customElements.whenDefined("mc-daylight-page").then((C) => {
  if (C.prototype.__compactAc) return;
  C.prototype.__compactAc = true;
  const CSS = `
    .cl{padding:11px 13px;gap:7px}
    .cl .body{inset:12px 0 0 0}
    .cl .tag{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .cl .mst{font-weight:800;color:var(--ink2);transition:color .5s}
    .cl.on .mst{color:var(--tint)}
    .cl .sub{display:none}
    .cl .bigw{display:flex;align-items:baseline;gap:8px;white-space:nowrap}
    .cl .big{font-size:calc(34px * var(--ts))}
    .cl .hum{display:flex;align-items:center;gap:1px;font-size:calc(18px * var(--ts));font-weight:300;letter-spacing:-.02em;line-height:1;
      color:var(--ink2);--mdc-icon-size:calc(15px * var(--ts));transition:color .5s}
    .cl .hum:empty{display:none}
    .cl.on .hum{color:var(--cink)}
    .cl .tgt .rb{width:calc(32px * var(--is));height:calc(32px * var(--is))}
    .cl .tgt b{font-size:calc(18px * var(--ts))}
    .cl .modes .rb{height:calc(31px * var(--is));border-radius:12px;--mdc-icon-size:calc(18px * var(--is))}

    /* ---- heating: soft warmth instead of water ---- */
    .cl.heat .wave{display:none}
    .cl.heat .tank{overflow:hidden}
    .cl.heat .body{inset:0;
      background:linear-gradient(180deg,rgba(255,190,120,0) 0%,rgba(255,178,108,.5) 24%,rgba(255,148,76,.82) 58%,#f06a35 100%);
      animation:warmth 4.5s ease-in-out infinite alternate}
    .cl.heat .tank::before,.cl.heat .tank::after{content:"";position:absolute;bottom:-35%;border-radius:50%;pointer-events:none;
      background:radial-gradient(closest-side,rgba(255,238,200,.8),rgba(255,226,170,.35) 55%,rgba(255,226,170,0));
      filter:blur(8px);opacity:0;will-change:transform,opacity}
    .cl.heat.on .tank::before{left:-8%;width:58%;height:95%;animation:rise1 8s ease-in-out infinite}
    .cl.heat.on .tank::after{right:-6%;width:48%;height:80%;animation:rise2 10s ease-in-out infinite;animation-delay:-4s}
    .cl.heat .bub{width:3px;height:3px;bottom:6px;background:rgba(255,248,232,.95);box-shadow:0 0 5px 1px rgba(255,214,150,.85)}
    .cl.heat.on .bub{animation:mote 6.5s ease-in-out infinite}
    .cl.heat.on .mi{animation:glowp2 2.8s ease-in-out infinite}
    @keyframes warmth{from{filter:saturate(1) brightness(1)}to{filter:saturate(1.12) brightness(1.06)}}
    @keyframes rise1{0%{transform:translate(0,15%) scale(.9);opacity:0}30%{opacity:.85}100%{transform:translate(22%,-70%) scale(1.15);opacity:0}}
    @keyframes rise2{0%{transform:translate(0,15%) scale(.85);opacity:0}35%{opacity:.75}100%{transform:translate(-20%,-75%) scale(1.1);opacity:0}}
    @keyframes mote{0%{transform:translate(0,0);opacity:0}20%{opacity:.8}100%{transform:translate(9px,-95px);opacity:0}}
    @keyframes glowp2{0%,100%{transform:scale(1);filter:drop-shadow(0 0 0 rgba(255,140,60,0))}
      50%{transform:scale(1.08);filter:drop-shadow(0 0 6px rgba(255,140,60,.7))}}

    .bdg span.a-spin ha-icon{animation:turn 2s linear infinite}
    .bdg span.a-wash ha-icon{animation:wash 3.6s ease-in-out infinite}
    .bdg span.a-bob ha-icon{animation:bob 1.6s ease-in-out infinite}
    .rm .ic[data-cmd]{cursor:pointer;transition:transform .15s,background .5s,color .5s,box-shadow .6s}
    .rm .ic[data-cmd]:active{transform:scale(.88)}
    .rm .ic.ipend ha-icon{animation:throb .8s ease-in-out infinite}`;

  const build = C.prototype.build;
  C.prototype.build = function (...a) {
    const r = build.apply(this, a);
    const root = this.shadowRoot;
    if (root && !root.querySelector("style[data-compact-ac]")) {
      const s = document.createElement("style");
      s.setAttribute("data-compact-ac", "");
      s.textContent = CSS;
      root.appendChild(s);
    }
    return r;
  };

  const cell = C.prototype.cell;
  C.prototype.cell = function (it, k, ...rest) {
    let h = cell.call(this, it, k, ...rest);
    if (k === "climate") {
      h = h.replace(/(<span class="tag">[\s\S]*?)(<\/span>)/, '$1<span class="mst"></span>$2');
      h = h.replace('<div class="big">--</div><div class="sub"></div>', '<div class="bigw"><div class="big">--</div><span class="hum"></span></div><div class="sub"></div>');
    } else if (k === "room" && it.icon_light) {
      h = h.replace('<div class="top"><div class="ic">', '<div class="top"><div class="ic" data-cmd="ilight">');
    }
    return h;
  };

  /* make the card refresh when the icon light changes */
  const deps = C.prototype.deps;
  C.prototype.deps = function (o) {
    const a = deps.call(this, o);
    if (o && o.it && o.it.icon_light) a.push(o.it.icon_light);
    return a;
  };

  const cmd = C.prototype.cmd;
  C.prototype.cmd = function (o, c, b) {
    if (c !== "ilight") return cmd.call(this, o, c, b);
    const h = this._h, e = o.it.icon_light;
    if (!h || !e) return;
    this.buzz();
    const ic = o.el.querySelector(".ic");
    if (ic) { ic.classList.add("ipend"); clearTimeout(o.ipt); o.ipt = setTimeout(() => ic.classList.remove("ipend"), 1500); }
    return h.callService("homeassistant", "toggle", { entity_id: e });
  };

  const upd = C.prototype.upd;
  C.prototype.upd = function (o) {
    const r = upd.call(this, o);
    if (!o || !o.el) return r;
    if (o.k === "climate") {
      const sub = o.el.querySelector(".sub"), mst = o.el.querySelector(".mst"), hum = o.el.querySelector(".hum");
      const parts = String((sub && sub.textContent) || "").split(" · ");
      const mode = parts[0] ? " · " + parts[0] : "";
      if (mst && mst.textContent !== mode) mst.textContent = mode;
      const m = (parts[1] || "").match(/([\d.]+)%/);
      const key = m ? m[1] : "";
      if (hum && hum.dataset.v !== key) {
        hum.dataset.v = key;
        hum.innerHTML = key ? '<ha-icon icon="mdi:water-percent"></ha-icon>' + key + "%" : "";
      }
      const s = this._h && this._h.states[o.it.entity];
      o.el.classList.toggle("heat", !!s && s.state === "heat");
      const modes = (s && s.attributes && s.attributes.hvac_modes) || [];
      if (s && s.state === "off" && !modes.includes("cool")) {
        const mi = o.el.querySelector(".mi"), want = o.it.icon || "mdi:radiator";
        if (mi && mi.getAttribute("icon") !== want) mi.setAttribute("icon", want);
      }
    } else if (o.k === "room" && this._h) {
      const S = this._h.states;
      if (o.it.icon_light) {
        const on = (e) => !!e && !!S[e] && S[e].state === "on";
        o.el.classList.toggle("lit", on(o.it.icon_light) || on(o.it.light));
        const ic = o.el.querySelector(".ic");
        if (ic) ic.classList.remove("ipend");
      }
      const active = (o.it.badges || []).filter((b) => {
        const s = S[b.entity];
        if (!s || s.state === "unavailable" || s.state === "unknown") return false;
        return String(b.entity).split(".")[0] === "climate" ? s.state !== "off" : s.state === "on";
      });
      const spans = o.el.querySelectorAll(".bdg > span");
      active.forEach((b, i) => {
        const sp = spans[i], a = String(b.animation || "").toLowerCase();
        if (!sp || !["spin", "wash", "bob"].includes(a)) return;
        const cls = "a-" + a;
        if (!sp.classList.contains(cls)) { sp.classList.remove("sp", "bb"); sp.classList.add(cls); }
      });
    }
    return r;
  };
});

customElements.whenDefined("mc-daylight-page").then((C) => {
  if (C.prototype.__pictureAddon) return;
  C.prototype.__pictureAddon = true;
  const orig = C.prototype.cell;
  C.prototype.cell = function (it, k, i, n, name) {
    let h = orig.call(this, it, k, i, n, name);
    if (k === "ticker" && it.picture) {
      const u = String(it.picture).replace(/["'\\\n\r()]/g, encodeURIComponent);
      h = h.replace(/<div class="ic">[\s\S]*?<\/ha-icon><\/div>/,
        `<div class="ic" style="background:#fff url('${u}') center/cover no-repeat;box-shadow:0 6px 14px -9px rgba(40,60,110,.45)"></div>`);
    }
    return h;
  };
});

(() => {
const TAG = "modern-comfort";
if (customElements.get(TAG)) return;
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const dom = (e) => e.split(".")[0];
const tc = (t) => (t < 22 ? "#2fbf71" : t <= 25 ? "#ffb020" : "#ff5a4a");
const MODE_ICON = { cool: "mdi:snowflake", heat: "mdi:fire", dry: "mdi:water-percent", fan_only: "mdi:fan", auto: "mdi:autorenew", heat_cool: "mdi:autorenew" };
const MODE_COL = { cool: "#3ea8f5", heat: "#ff8a4c", dry: "#9b7bff", fan_only: "#2fc6a0", auto: "#2fc6a0", heat_cool: "#2fc6a0" };
const CSS = `
:host{display:block;--bar:max(var(--safe-area-inset-bottom,0px),env(safe-area-inset-bottom,0px),48px)}*{box-sizing:border-box}
.page{min-height:calc(100vh - var(--header-height,56px));color:#1f2a44;font-family:Roboto,system-ui,sans-serif;
background:radial-gradient(60% 18% at 15% 10%,rgba(182,194,216,.55),transparent),radial-gradient(60% 18% at 90% 40%,rgba(182,194,216,.5),transparent),
radial-gradient(70% 18% at 10% 70%,rgba(182,194,216,.5),transparent),linear-gradient(160deg,#fbfcfe,#f2f4f8 50%,#eaeef5)}
.content{max-width:520px;margin:0 auto;padding:14px 12px calc(var(--bar) + 24px);display:flex;flex-direction:column;gap:14px}
.g{position:relative;overflow:hidden;border-radius:20px;background:linear-gradient(135deg,rgba(255,255,255,.82),rgba(255,255,255,.45) 45%);
box-shadow:0 14px 28px -16px rgba(40,60,110,.5),inset 0 0 0 1px rgba(150,165,195,.32),inset 0 1.5px 0 #fff}
button{font:inherit;color:inherit;border:0;margin:0;cursor:pointer;text-align:left;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}
button:active{transform:scale(.97)}
h2{margin:0 4px 8px;font-size:11.5px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#5a6684}
.sub{font-size:12px;font-weight:600;color:#5a6684}
.two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.three{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.four{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
.hd{padding:14px 14px 10px}.hd .top{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
.clock{font-size:34px;font-weight:300;line-height:1}.wx{display:flex;align-items:center;gap:6px;font-size:28px;font-weight:300;--mdc-icon-size:34px;color:#1f2a44;background:none}
.pp{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:0;background:none;padding:0}
.av{position:relative;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:#e4e9f4 center/cover;font-weight:800;font-size:17px;box-shadow:0 0 0 2.5px rgba(142,152,179,.45)}
.av.h{box-shadow:0 0 0 2.5px #2fbf71,0 0 14px -2px rgba(47,191,113,.75)}
.bd{position:absolute;right:-5px;bottom:-4px;width:19px;height:19px;border-radius:50%;display:grid;place-items:center;color:#fff;box-shadow:0 0 0 2px #fff;--mdc-icon-size:12px}
.nm{font-size:13.5px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.ban{display:flex;align-items:center;gap:10px;padding:10px 10px 10px 14px;box-shadow:inset 0 0 0 2px #ffb020}
.dark{background:#1f2a44;color:#fff;border-radius:999px;height:48px;padding:0 18px;font-weight:800;font-size:13.5px;text-align:center}
.cat .sub{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:11.5px}
.cat{min-width:0;height:78px;padding:9px 8px;display:flex;flex-direction:column;justify-content:space-between;--mdc-icon-size:22px}
.hot,.fav.on{background:linear-gradient(100deg,#ffe07a,#ffc247 55%,#ffab2e);color:#2b1a00}.hot .sub,.fav.on .sub{color:#6b3f00}
.now{display:flex;align-items:center;gap:10px;padding:8px 8px 8px 10px;min-height:60px}
.dot{flex:none;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.75);color:#8e98b3;--mdc-icon-size:22px;box-shadow:0 6px 14px -9px rgba(40,60,110,.5),inset 0 0 0 1px rgba(150,165,195,.32)}
.dot.on{background:#ffc247;color:#fff}.dot.blue{background:#3ea8f5;color:#fff}
.pill{height:44px;padding:0 16px;border-radius:999px;background:rgba(255,255,255,.8);font-weight:800;font-size:13px;box-shadow:inset 0 0 0 1px rgba(150,165,195,.4);text-align:center}
.grow{flex:1;min-width:0;display:block}.grow span{display:block}
.fav{height:64px;padding:0 8px 0 12px;display:flex;align-items:center;justify-content:space-between;gap:6px}
.fav .dot{width:44px;height:44px}.fav .nm{display:block;white-space:normal;line-height:1.2}.fav.on .dot{background:#fffdf5;color:#b45309}
.rm{height:94px;padding:0}.rm.lit{background:radial-gradient(120% 90% at 0 0,rgba(255,194,71,.45),transparent 62%),rgba(255,255,255,.6)}
.rm svg{position:absolute;left:0;bottom:0;width:100%;height:34px;pointer-events:none}
.rm .open{position:absolute;inset:0;width:100%;background:none;border-radius:20px}
.rm .ic{position:absolute;left:10px;top:8px;background:none;padding:2px;border-radius:50%}
.rm .tx{position:absolute;left:60px;right:8px;top:12px;pointer-events:none}.rm .tx span{display:block}
.rm .bg{position:absolute;right:8px;top:8px;display:flex;flex-direction:column;gap:4px;pointer-events:none}
.rm .bg span{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;background:var(--bc);box-shadow:0 4px 10px -3px var(--bc);color:#fff;--mdc-icon-size:13px}
.rm .bg ha-icon{display:flex}.rm .bg .a-turn ha-icon{animation:turn 1.3s linear infinite}.rm .bg .a-spin ha-icon{animation:turn 2s linear infinite}
.rm .bg .a-bob ha-icon{animation:bob 1.6s ease-in-out infinite}
.rm.badged .tx{right:32px;left:58px}
@keyframes turn{to{transform:rotate(360deg)}}@keyframes bob{50%{transform:translateY(-2.5px)}}
.scrim{position:fixed;inset:0;z-index:6;background:rgba(31,42,68,.45)}
.sheet{position:fixed;left:0;right:0;bottom:0;margin:0 auto;max-width:520px;max-height:calc(100vh - 12px);max-height:calc(100dvh - 12px);overflow:auto;overscroll-behavior:contain;z-index:7;border-radius:30px 30px 0 0;
background:#f6f8fd;padding:14px 18px 28px;border-bottom:var(--bar) solid #f6f8fd;box-shadow:0 -18px 40px -16px rgba(20,30,60,.5)}
.sh{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}.sh h1{margin:0;font-size:22px}
h2.gap{margin-top:10px}
.x{width:44px;height:44px;border-radius:50%;background:#fff;font-size:22px;text-align:center;box-shadow:inset 0 0 0 1px rgba(150,165,195,.4)}
.wait{opacity:.55}
.sheet{animation:up .32s cubic-bezier(.22,.9,.3,1) both}.scrim{animation:fade .25s ease both}
.sheet.out{animation:down .22s ease-in both;pointer-events:none}.scrim.out{animation:unfade .22s ease both;pointer-events:none}
@keyframes up{from{transform:translateY(100%)}to{transform:translateY(0)}}
@keyframes down{from{transform:translateY(0)}to{transform:translateY(100%)}}
@keyframes fade{from{opacity:0}to{opacity:1}}
@keyframes unfade{from{opacity:1}to{opacity:0}}
@media (prefers-reduced-motion:reduce){.sheet,.scrim,.sheet.out,.scrim.out{animation-duration:.01s}}
.cat .ci{align-self:flex-start;display:flex;width:22px;height:22px}.cat ha-icon{display:flex}
.ci.house{animation:squash 2.4s ease-in-out infinite}.ci.lights{animation:pulse 1.8s ease-in-out infinite}.ci.climate{animation:turn 3s linear infinite}.ci.lab{animation:blink 1.4s ease-in-out infinite}
@keyframes squash{0%,40%,80%,100%{transform:scale(1)}20%{transform:scaleX(1.1) scaleY(.85)}60%{transform:scaleX(.85) scaleY(1.1)}}
@keyframes pulse{50%{transform:scale(1.12) rotate(-4deg)}}@keyframes blink{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){.cat .ci{animation:none!important}}
.big{margin-bottom:10px}.big .v{display:block;padding:10px 14px 12px}.big b{display:block;font-size:34px;font-weight:300}
.big svg{display:block;width:100%;height:52px}
`;
class ComfortBase extends HTMLElement {
setConfig(c) {
if (!c || !Array.isArray(c.rooms)) throw new Error(TAG + ": settings missing");
this.c = c; this.hist = {}; this.pending = {}; this.sheet = null; this.key = null;
}
getCardSize() { return 20; }
set hass(h) {
this._h = h;
if (!this.shadowRoot) this.init();
this.render();
if (!this.histAt || Date.now() - this.histAt > 900000) this.loadHistory();
}
connectedCallback() {
this.tm = setInterval(() => this._h && this.render(), 15000);
this.pop = () => { if (this.sheet && !(history.state && history.state.ltSheet)) { this.sheet = null; this.render(true); } };
window.addEventListener("popstate", this.pop);
}
disconnectedCallback() { clearInterval(this.tm); window.removeEventListener("popstate", this.pop); this.sheet = null; const o = this.shadowRoot && this.shadowRoot.querySelector(".over"); if (o) o.innerHTML = ""; }
init() {
this.attachShadow({ mode: "open" });
this.shadowRoot.innerHTML = `<style>${CSS}</style><div class="page"><div class="content"></div><div class="over"></div></div>`;
const r = this.shadowRoot;
let t = 0, held = false, x = 0, y = 0;
r.addEventListener("pointerdown", (e) => {
held = false; x = e.clientX; y = e.clientY;
const el = e.target.closest("[data-more],[data-hold]");
clearTimeout(t);
if (el) t = setTimeout(() => { held = true; if (el.dataset.hold) { if (navigator.vibrate) navigator.vibrate([6, 30, 6]); this.toggle(el.dataset.hold); } else this.more(el.dataset.more); }, 550);
});
r.addEventListener("pointermove", (e) => { if (Math.abs(e.clientX - x) > 10 || Math.abs(e.clientY - y) > 10) clearTimeout(t); });
["pointerup", "pointercancel"].forEach((n) => r.addEventListener(n, () => clearTimeout(t)));
r.addEventListener("contextmenu", (e) => e.preventDefault());
r.addEventListener("click", (e) => {
if (held) { held = false; return; }
const el = e.target.closest("[data-a]");
if (el) this.act(el.dataset.a, el.dataset.e);
});
}
s(e) { return this._h.states[e]; }
dead(e) { const s = this.s(e); return !s || s.state === "unavailable" || s.state === "unknown"; }
isOn(e) {
if (this.dead(e)) return false;
const v = this.s(e).state, d = dom(e);
if (d === "climate" || d === "media_player") return !["off", "standby", "idle"].includes(v);
if (d === "cover") return v !== "closed";
if (d === "vacuum") return ["cleaning", "returning"].includes(v);
return v === "on";
}
label(e) {
if (this.dead(e)) return "Unavailable";
const v = this.s(e).state, d = dom(e), dc = this.s(e).attributes.device_class;
if (d === "binary_sensor") return ["door", "opening", "window"].includes(dc) ? (v === "on" ? "Open" : "Closed") : (v === "on" ? "Detected" : "Clear");
return (v.charAt(0).toUpperCase() + v.slice(1)).replace(/_/g, " ");
}
all() {
const m = new Map();
this.c.rooms.forEach((r) => (r.devices || []).forEach((d) => { if (!d.alias && !m.has(d.entity)) m.set(d.entity, Object.assign({ room: r.name }, d)); }));
return [...m.values()];
}
group(g) {
const a = this.all();
if (g === "lights") return a.filter((d) => dom(d.entity) === "light");
return a.filter((d) => ["fan", "climate"].includes(dom(d.entity)));
}
someoneHome() {
const z = this.s("zone.home");
return (z && +z.state > 0) || (this.c.guest_mode && this.isOn(this.c.guest_mode));
}
offList() { return this.all().filter((d) => (["light", "fan", "climate"].includes(dom(d.entity)) || d.type === "tv") && this.isOn(d.entity)); }
more(e) { this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: e } })); }
call(domain, service, e) {
[].concat(e).forEach((id) => { this.pending[id] = { was: this.s(id) && this.s(id).state, until: Date.now() + 5000 }; });
Promise.resolve(this._h.callService(domain, service, { entity_id: e })).catch(() => { [].concat(e).forEach((id) => delete this.pending[id]); this.render(true); });
setTimeout(() => this.render(true), 5100);
this.render(true);
}
toggle(e) {
const d = dom(e);
if (d === "climate") return this.call("climate", this.isOn(e) ? "turn_off" : "turn_on", e);
if (d === "media_player") return this.call("media_player", this.isOn(e) ? "turn_off" : "turn_on", e);
if (d === "cover") return this.call("cover", this.isOn(e) ? "close_cover" : "open_cover", e);
if (d === "vacuum") return this.call("vacuum", this.isOn(e) ? "return_to_base" : "start", e);
if (d === "binary_sensor") return this.more(e);
return this.call("homeassistant", "toggle", e);
}
confirm(id, fn) {
if (this.armed === id) { this.armed = null; clearTimeout(this.at); fn(); }
else { this.armed = id; clearTimeout(this.at); this.at = setTimeout(() => { this.armed = null; this.render(true); }, 3500); }
this.render(true);
}
act(a, e) {
if (navigator.vibrate) navigator.vibrate(10);
if (a === "toggle") return this.toggle(e);
if (a === "more") return this.more(e);
if (a === "sheet") { this.sheet = e; history.pushState({ ltSheet: true }, ""); return this.render(true); }
if (a === "close") { if (history.state && history.state.ltSheet) return history.back(); this.sheet = null; return this.render(true); }
if (a === "alloff") return this.confirm("all", () => this.offList().forEach((d) => this.call(dom(d.entity), "turn_off", d.entity)));
if (a === "lightsoff") return this.confirm("lights", () => { const l = this.group("lights").map((d) => d.entity).filter((i) => this.isOn(i)); if (l.length) this.call("light", "turn_off", l); });
if (a === "pause") return this.call("vacuum", "pause", e);
if (a === "dock") return this.call("vacuum", "return_to_base", e);
if (a === "stop") return this.call("switch", "turn_off", e);
if (a === "open") return this.call("cover", "open_cover", e);
}
async loadHistory() {
this.histAt = Date.now();
const ids = [...new Set(this.c.rooms.map((r) => r.temperature).filter(Boolean))];
try {
const res = await this._h.callWS({ type: "history/history_during_period", start_time: new Date(Date.now() - 8 * 3600e3).toISOString(),
entity_ids: ids, minimal_response: false, no_attributes: false, significant_changes_only: false });
ids.forEach((id) => {
this.hist[id] = (res[id] || []).map((p) => ({ t: p.lu || p.lc, v: parseFloat(dom(id) === "weather" ? p.a && p.a.temperature : p.s) })).filter((p) => !isNaN(p.v));
});
this.render(true);
} catch (err) { console.warn(TAG, "history", err); }
}
temp(r) {
const s = r.temperature && this.s(r.temperature);
const v = s ? parseFloat(dom(r.temperature) === "weather" ? s.attributes.temperature : s.state) : NaN;
return isNaN(v) ? null : v;
}
graph(r, h) {
const pts = this.hist[r.temperature] || [], now = Date.now() / 1000, t0 = now - 8 * 3600, cur = this.temp(r);
if (cur == null || !pts.length) return "";
const vals = []; let j = 0, last = pts[0].v;
for (let i = 0; i < 36; i++) { const t = t0 + (i + 1) * 800; while (j < pts.length && pts[j].t <= t) last = pts[j++].v; vals.push(last); }
vals[35] = cur;
const lo = Math.min(...vals), hi = Math.max(...vals), span = Math.max(hi - lo, 1);
const xy = vals.map((v, i) => `${(i * 200 / 35).toFixed(1)} ${(4 + (1 - (v - lo) / span) * (h * 0.55)).toFixed(1)}`);
const d = "M" + xy.join("L"), c = tc(cur);
return `<svg viewBox="0 0 200 ${h}" preserveAspectRatio="none"><path d="${d}V${h}H0Z" fill="${c}" opacity=".28"/><path d="${d}" fill="none" stroke="${c}" stroke-width="2.2" vector-effect="non-scaling-stroke"/></svg>`;
}
icon(i) { return `<ha-icon icon="${esc(i)}"></ha-icon>`; }
wait(e) {
const p = this.pending[e];
if (!p) return "";
if (Date.now() > p.until || (this.s(e) && this.s(e).state !== p.was)) { delete this.pending[e]; return ""; }
return " wait";
}
devIcon(d) {
if (d.icon) return d.icon;
return ({ light: "mdi:lightbulb", fan: "mdi:fan", climate: "mdi:air-conditioner", cover: "mdi:window-shutter", media_player: "mdi:television",
vacuum: "mdi:robot-vacuum", switch: "mdi:sprinkler-variant", camera: "mdi:cctv", automation: "mdi:calendar-clock", input_boolean: "mdi:toggle-switch", sensor: "mdi:eye", binary_sensor: d.type === "presence" ? "mdi:motion-sensor" : "mdi:door" })[dom(d.entity)] || "mdi:eye";
}
header() {
const now = new Date(), w = this.s(this.c.weather);
const wi = { sunny: "mdi:weather-sunny", "clear-night": "mdi:weather-night", partlycloudy: "mdi:weather-partly-cloudy", cloudy: "mdi:weather-cloudy", rainy: "mdi:weather-rainy", pouring: "mdi:weather-pouring", fog: "mdi:weather-fog", windy: "mdi:weather-windy", "lightning-rainy": "mdi:weather-lightning-rainy" };
const people = (this.c.people || []).map((p) => {
const s = this.s(p.entity), v = s ? s.state : "unknown", pic = s && s.attributes.entity_picture;
const [col, ic, txt] = v === "home" ? ["#2fbf71", "mdi:home", "Home"] : v === "not_home" ? ["#ff5a4a", "mdi:home-export-outline", "Away"] : v === "unknown" || v === "unavailable" ? ["#8e98b3", "mdi:help", "Unknown"] : ["#3ea8f5", "mdi:map-marker", v];
const tcol = { "#2fbf71": "#14763f", "#ff5a4a": "#c22f20", "#3ea8f5": "#1566a8", "#8e98b3": "#5a6684" }[col];
return `<button class="pp" data-a="more" data-e="${p.entity}"><span class="av${v === "home" ? " h" : ""}"${pic ? ` style="background-image:url('${esc(pic)}')"` : ""}>${pic ? "" : esc(p.name[0])}<span class="bd" style="background:${col}">${this.icon(ic)}</span></span><span class="nm" style="font-size:12px;margin-top:4px">${esc(p.name)}</span><span class="sub" style="font-size:10.5px;color:${tcol};white-space:nowrap;max-width:100%;overflow:hidden;text-overflow:ellipsis">${esc(txt)}</span></button>`;
}).join("");
return `<div class="g hd"><div class="top"><div><div class="clock">${now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}</div><div class="sub">${now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}</div></div>${w ? `<button class="wx" data-a="more" data-e="${this.c.weather}">${this.icon(wi[w.state] || "mdi:weather-cloudy")}${Math.round(w.attributes.temperature)}°</button>` : ""}</div><div class="four">${people}</div></div>`;
}
banner(home) {
if (home) return "";
const on = this.offList();
if (!on.length) return `<div class="g now"><span class="dot blue">${this.icon("mdi:check")}</span><span class="grow"><span class="nm">Nobody Is Home</span><span class="sub">Everything Is Off</span></span></div>`;
const n = (f) => on.filter(f).length, part = (k, w) => (k ? `${k} ${w}${k > 1 ? "s" : ""}` : "");
const txt = [part(n((d) => dom(d.entity) === "light"), "Light"), part(n((d) => dom(d.entity) === "fan"), "Fan"), part(n((d) => dom(d.entity) === "climate"), "AC/Heater"), n((d) => d.type === "tv") ? "TV" : ""].filter(Boolean).join(", ");
return `<div class="g ban"><span class="grow"><span class="nm" style="font-size:15px">Nobody Is Home</span><span class="sub">On: ${txt}</span></span><button class="dark" data-a="alloff">${this.armed === "all" ? "Tap to Confirm" : "Turn All Off"}</button></div>`;
}
cats(home) {
const one = (key, name, icon, color, status, hot) => `<button class="g cat${hot ? " hot" : ""}" data-a="sheet" data-e="${key}"><span class="ci ${name.toLowerCase()}" style="color:${hot ? "#7a4300" : color}">${this.icon(icon)}</span><span class="grow"><span class="nm">${name}</span><span class="sub">${status}</span></span></button>`;
const l = this.group("lights").filter((d) => this.isOn(d.entity)).length;
const c = this.group("climate").filter((d) => this.isOn(d.entity)).length;
const m = this.c.modes || {};
const mode = m.vacation && this.isOn(m.vacation) ? "Vacation" : this.c.guest_mode && this.isOn(this.c.guest_mode) ? "Guests" : "Normal";
const list = [
(this.c.house && this.c.house.length) || this.c.guest_mode || this.c.modes ? one("p:house", "House", "mdi:home", "#2f7fe0", mode, false) : "",
one("g:lights", "Lights", "mdi:lightbulb-outline", "#e09100", l ? `${l} On` : "All Off", !home && l),
one("g:climate", "Climate", "mdi:fan", "#2fbf71", c ? `${c} On` : "All Off", !home && c)];
if (this.labUser()) { const [txt, bad] = this.labStatus(); list.push(one("p:lab", "Lab", "mdi:server", "#8b5cf6", txt, bad)); }
const shown = list.filter(Boolean);
return `<div class="cats ${["", "two", "two", "three", "four"][shown.length]}">${shown.join("")}</div>`;
}
labUser() {
if (!this.c.lab) return false;
const id = this._h.user && this._h.user.id;
return !this.c.lab_users || this.c.lab_users.some((p) => this.s(p) && this.s(p).attributes.user_id === id);
}
labStatus() {
const w = this.c.lab_watch || {}, v = (e) => (e && !this.dead(e) ? this.s(e).state : null);
if (w.internet && v(w.internet) === "off") return ["No Internet", true];
if (w.ups && v(w.ups) != null && !/^(online|ol( |$))/i.test(v(w.ups))) return ["Check UPS", true];
if (w.nas && +v(w.nas) >= (w.nas_max || 50)) return ["NAS Hot", true];
const n = this.c.lab.reduce((t, x) => t.concat(x.items), []).filter((i) => dom(i.entity) === "update" && this.isOn(i.entity)).length;
return [n ? `${n} Update${n > 1 ? "s" : ""}` : "All OK", false];
}
nowStrip(home) {
const items = [], row = (icon, name, sub, a, e, btn) => items.push(`<div class="g now"><span class="dot blue">${this.icon(icon)}</span><span class="grow"><span class="nm">${esc(name)}</span><span class="sub">${esc(sub)}</span></span><button class="pill${this.wait(e)}" data-a="${a}" data-e="${e}">${btn}</button></div>`);
const v = this.c.vacuum && this.s(this.c.vacuum);
if (v && ["cleaning", "returning", "paused", "error"].includes(v.state)) {
const cl = v.state === "cleaning";
row("mdi:robot-vacuum", { cleaning: "Vacuum Cleaning", returning: "Vacuum Returning", paused: "Vacuum Paused", error: "Vacuum Needs Help" }[v.state], "Robot Vacuum", cl ? "pause" : "dock", this.c.vacuum, cl ? "Pause" : "Send Home");
}
this.all().filter((d) => d.type === "irrigation" && this.isOn(d.entity)).forEach((d) => row("mdi:sprinkler-variant", "Irrigation Running", d.room, "stop", d.entity, "Stop"));
this.all().filter((d) => dom(d.entity) === "cover" && this.s(d.entity) && this.s(d.entity).state === "closed").forEach((d) => row("mdi:window-shutter", d.room + " Shutter", "Closed", "open", d.entity, "Open"));
if (!home) {
this.all().filter((d) => d.type === "door" && this.isOn(d.entity)).forEach((d) => row("mdi:door-open", d.name + " Open", d.room, "more", d.entity, "Details"));
}
return items.join("");
}
favs() {
return `<div><h2>Favourites</h2><div class="two">${(this.c.favourites || []).map((f) => {
const on = this.isOn(f.entity);
return `<button class="g fav${on ? " on" : ""}${this.wait(f.entity)}" data-a="toggle" data-e="${f.entity}" data-more="${f.entity}"><span class="grow"><span class="nm">${esc(f.name)}</span><span class="sub">${this.label(f.entity)}</span></span><span class="dot">${this.icon(this.devIcon(f))}</span></button>`;
}).join("")}</div></div>`;
}
badges(r) {
return (r.badges || []).map((b) => {
const e = b.entity, d = dom(e);
if (this.dead(e)) return "";
const v = this.s(e).state;
if (!(d === "climate" ? v !== "off" : v === "on")) return "";
let ic = b.icon, c = "#3ea8f5", anim = d === "fan" ? "turn" : "bob";
if (d === "climate") { ic = ic || MODE_ICON[v]; c = MODE_COL[v] || c; if (v === "fan_only") anim = "turn"; }
if (b.animation === "spin" || b.animation === "bob") anim = b.animation;
return `<span class="a-${anim}" style="--bc:${c}">${this.icon(ic || this.devIcon(b))}</span>`;
}).join("");
}
roomCard(r, i) {
const il = r.icon_light, hold = r.toggle || r.light, t = this.temp(r);
const lit = (il && this.isOn(il)) || (r.light && this.isOn(r.light)), badges = this.badges(r);
const h = hold ? ` data-hold="${hold}"` : "";
return `<div class="g rm${lit ? " lit" : ""}${badges ? " badged" : ""}${hold ? this.wait(hold) : ""}">${this.graph(r, 34)}<button class="open" aria-label="Open ${esc(r.name)}" data-a="sheet" data-e="r:${i}"${h}></button><button class="ic${il ? this.wait(il) : ""}" ${il ? `data-a="toggle" data-e="${il}" aria-label="${esc(r.name)} light"` : `data-a="sheet" data-e="r:${i}"`}${h}><span class="dot${lit ? " on" : ""}">${this.icon(r.icon)}</span></button><span class="tx"><span class="nm">${esc(r.name)}</span><span class="sub">${t == null ? "--" : t.toFixed(1)}°</span></span><span class="bg">${badges}</span></div>`;
}
rooms() {
const part = (title, g) => `<div><h2>${title}</h2><div class="two">${this.c.rooms.map((r, i) => (!!r.garden === g ? this.roomCard(r, i) : "")).join("")}</div></div>`;
if (!this.c.rooms.length) return `<div class="g now"><span class="dot blue">${this.icon("mdi:sofa")}</span><span class="grow"><span class="nm">No Rooms Yet</span><span class="sub">Give your devices an area in Home Assistant (Settings → Areas) and they appear here.</span></span></div>`;
const has = (g) => this.c.rooms.some((r) => !!r.garden === g);
return (has(false) ? part("Rooms", false) : "") + (has(true) ? part("Gardens", true) : "");
}
item(d, r) {
const it = Object.assign({}, d), k = dom(d.entity);
delete it.type; delete it.alias; delete it.room;
if (d.type === "progress") it.kind = "progress";
if (k === "media_player" && d.type === "tv") it.icon = it.icon || "mdi:television";
if (k === "light" && /led-strip/.test(it.icon || "")) it.wide = true;
if (k === "camera") it.wide = true;
if (k === "climate" && r) {
if (dom(r.temperature || "") === "sensor") it.temperature = r.temperature;
if (r.humidity) it.humidity = r.humidity;
}
return it;
}
sections(list, r) {
const kind = { light: 0, fan: 1, climate: 1, media_player: 2, cover: 3, vacuum: 4, input_boolean: 5, switch: 6, automation: 6, camera: 7 };
const of = (d) => (d.type === "progress" ? 5 : dom(d.entity) in kind ? kind[dom(d.entity)] : 8);
return ["Lights", "Climate", "Media", "Shutter", "Cleaning", "Appliances", "Irrigation", "Cameras", "Doors and Sensors"]
.map((title, i) => ({ title, items: this.fill(list.filter((d) => of(d) === i).map((d) => this.item(d, r))) })).filter((x) => x.items.length);
}
fill(items) {
let half = null;
items.forEach((it) => {
const full = it.wide || it.speed || it.kind === "progress" || ["climate", "vacuum", "cover", "media_player"].includes(dom(it.entity));
if (full) { if (half) half.wide = true; half = null; } else half = half ? null : it;
});
if (half) half.wide = true;
return items;
}
sheetData() {
if (!this.sheet) return null;
const [k, v] = this.sheet.split(":");
let title, sub, top = "", sections;
if (k === "r") {
const r = this.c.rooms[+v], t = this.temp(r), hu = r.humidity && !this.dead(r.humidity) ? parseFloat(this.s(r.humidity).state) : NaN;
title = r.name; sub = `${(r.devices || []).filter((d) => ["light", "fan", "climate", "media_player", "switch", "input_boolean"].includes(dom(d.entity)) && this.isOn(d.entity)).length} On`;
top = `<div class="g big"><span class="v"><b>${t == null ? "--" : t.toFixed(1)}°</b><span class="sub">Last 8 Hours${isNaN(hu) ? "" : ` · ${Math.round(hu)}% Humidity`}</span></span>${this.graph(r, 70)}</div>`;
sections = this.sections(r.devices || [], r);
} else if (k === "p") {
if (v === "lab" && !this.labUser()) return null;
title = v === "lab" ? "The Lab" : "House"; sub = v === "lab" ? this.labStatus()[0] : "Modes and Energy";
sections = (v === "lab" ? this.c.lab : this.c.house) || [];
} else {
const list = this.group(v);
const item = (d) => {
const r = this.c.rooms.find((x) => x.name === d.room), it = this.item(d, r);
it.name = dom(d.entity) === "climate" || dom(d.entity) === "fan" || d.name !== "Ceiling Light" ? `${d.room} · ${d.name}` : d.room;
it.wide = true;
return it;
};
title = { lights: "Lights", climate: "Climate" }[v];
const on = list.filter((d) => this.isOn(d.entity)), off = list.filter((d) => !this.isOn(d.entity));
const words = ["On", "Off"];
sub = `${on.length} ${words[0]} · ${off.length} ${words[1]}`;
if (v === "lights" && on.length) top = `<button class="dark" style="width:100%;margin-bottom:10px" data-a="lightsoff">${this.armed === "lights" ? "Tap to Confirm" : "Turn Off All Lights"}</button>`;
sections = [[words[0], on], [words[1], off]].filter((x) => x[1].length).map((x) => ({ title: x[0], items: x[1].map(item) }));
}
const head = `<div class="sh"><div><h1>${esc(title)}</h1><div class="sub">${sub}</div></div><button class="x" aria-label="Close" data-a="close">&#215;</button></div>${top}`;
return { head, sections };
}
cards(box, sections) {
if (!customElements.get("mc-daylight-page")) {
box.innerHTML = `<div class="sub">Loading Device Cards...</div>`;
this.cardsKey = null;
customElements.whenDefined("mc-daylight-page").then(() => this._h && this.render());
return;
}
const key = JSON.stringify(sections);
let el = box.firstElementChild;
if (key !== this.cardsKey || !el || el.tagName !== "MC-DAYLIGHT-PAGE") {
this.cardsKey = key;
el = document.createElement("mc-daylight-page");
el.setConfig({ sections, settings: { night_mode: "auto", background: "clouds", background_animation: false, glass_opacity: 75 } });
el.hass = this._h;
box.innerHTML = "";
box.appendChild(el);
const st = document.createElement("style");
st.textContent = ".page{min-height:0}.bg{display:none}.content{padding:0;max-width:none}.secs{gap:14px}.sec+.sec{border-top:1px solid rgba(90,102,132,.18);padding-top:14px}.g:not(.push){animation:none}";
el.shadowRoot.appendChild(st);
} else el.hass = this._h;
}
render() {
const home = this.someoneHome(), r = this.shadowRoot;
const main = this.header() + this.banner(home) + this.nowStrip(home) + this.cats(home) + this.favs() + this.rooms();
const data = this.sheetData();
const c = r.querySelector(".content"), o = r.querySelector(".over");
if (main !== this.mainHtml) {
this.mainHtml = main; c.innerHTML = main;
const at = -performance.now() / 1000 + "s";
c.querySelectorAll(".ci,.rm .bg ha-icon").forEach((n) => { n.style.animationDelay = at; });
}
let sh = o.querySelector(".sheet:not(.out)");
if (data) {
if (!sh) {
o.innerHTML = `<div class="scrim" data-a="close"></div><div class="sheet" role="dialog"><div class="shead"></div><div class="sbody"></div></div>`;
sh = o.querySelector(".sheet"); this.overHtml = null; this.cardsKey = null;
}
if (data.head !== this.overHtml) { this.overHtml = data.head; sh.querySelector(".shead").innerHTML = data.head; }
const top = sh.scrollTop;
this.cards(sh.querySelector(".sbody"), data.sections);
sh.scrollTop = top;
} else if (sh) {
const old = [...o.children];
old.forEach((n) => n.classList.add("out"));
setTimeout(() => old.forEach((n) => n.remove()), 240);
this.overHtml = null;
}
}
}
/* ---------- Modern Comfort: greeting, weather animation, Now playing, news, appliances, night mode ---------- */
  const WFX_CSS = `
  .wfx{position:absolute;top:0;right:0;width:68%;height:100%;z-index:0;pointer-events:none;overflow:hidden;
    -webkit-mask-image:radial-gradient(130% 120% at 100% 0%,#000 22%,rgba(0,0,0,.55) 48%,transparent 74%);
    mask-image:radial-gradient(130% 120% at 100% 0%,#000 22%,rgba(0,0,0,.55) 48%,transparent 74%);
    --rain:rgba(55,95,165,.62);--snow:rgba(140,168,212,.75);--snowe:rgba(255,255,255,.6);--cloud:rgba(125,140,175,.32);
    --sun:rgba(255,184,60,.5);--ray:rgba(255,196,90,.22);--fog:rgba(135,148,180,.42);--wind:rgba(80,108,160,.6);--flash:rgba(255,255,255,.75)}
  .wfx i{position:absolute;display:block}
  /* rain */
  .wfx .dr{top:-24px;width:1.7px;height:18px;border-radius:1px;background:linear-gradient(to bottom,transparent,var(--rain));
    transform:rotate(14deg);animation:wfx-fall var(--t) linear infinite;animation-delay:calc(var(--d,0s) + var(--t0,0s))}
  .wfx.pour .dr{height:24px;width:1.9px}
  @keyframes wfx-fall{from{transform:translate3d(0,0,0) rotate(14deg)}to{transform:translate3d(-32px,150px,0) rotate(14deg)}}
  .wfx .fl{inset:0;background:radial-gradient(90% 80% at 80% 10%,var(--flash),transparent 70%);opacity:0;animation:wfx-flash 7s linear infinite}
  @keyframes wfx-flash{0%,62%,66%,69%,100%{opacity:0}63%{opacity:.9}64.5%{opacity:.15}67%{opacity:.6}}
  /* snow */
  .wfx .sn{top:-10px;width:var(--s);height:var(--s);border-radius:50%;background:var(--snow);box-shadow:0 0 0 1px var(--snowe);
    animation:wfx-snow var(--t) linear infinite;animation-delay:calc(var(--d,0s) + var(--t0,0s))}
  @keyframes wfx-snow{0%{transform:translate3d(0,0,0)}25%{transform:translate3d(7px,40px,0)}50%{transform:translate3d(-5px,80px,0)}75%{transform:translate3d(6px,120px,0)}100%{transform:translate3d(-3px,165px,0)}}
  /* clouds */
  .wfx .cl{width:var(--w);height:calc(var(--w) * .42);border-radius:50%;background:var(--cloud);filter:blur(9px);
    animation:wfx-drift var(--t) ease-in-out infinite alternate;animation-delay:calc(var(--d,0s) + var(--t0,0s))}
  @keyframes wfx-drift{from{transform:translate3d(0,0,0)}to{transform:translate3d(-60px,4px,0)}}
  /* sun / moon */
  .wfx .sg{top:-60px;right:-50px;width:190px;height:190px;border-radius:50%;background:radial-gradient(circle,var(--sun) 0%,transparent 62%);animation:wfx-breathe 6s ease-in-out infinite}
  .wfx .ry{top:-115px;right:-105px;width:300px;height:300px;border-radius:50%;background:repeating-conic-gradient(from 0deg,var(--ray) 0deg 6deg,transparent 6deg 18deg);
    -webkit-mask:radial-gradient(circle,#000 18%,transparent 62%);mask:radial-gradient(circle,#000 18%,transparent 62%);animation:wfx-turn 70s linear infinite}
  @keyframes wfx-turn{to{transform:rotate(360deg)}}
  @keyframes wfx-breathe{50%{transform:scale(1.08);opacity:.8}}
  .wfx .mg{top:-50px;right:-40px;width:160px;height:160px;border-radius:50%;background:radial-gradient(circle,rgba(200,212,255,.32) 0%,transparent 62%)}
  .wfx .st{width:var(--s);height:var(--s);border-radius:50%;background:#fff;box-shadow:0 0 6px rgba(255,255,255,.8);animation:wfx-tw var(--t) ease-in-out infinite;animation-delay:calc(var(--d,0s) + var(--t0,0s))}
  @keyframes wfx-tw{0%,100%{opacity:.35}50%{opacity:1}}
  /* fog */
  .wfx .fg{left:-20%;width:140%;height:34px;border-radius:50%;background:var(--fog);filter:blur(8px);animation:wfx-drift var(--t) ease-in-out infinite alternate;animation-delay:calc(var(--d,0s) + var(--t0,0s))}
  /* wind */
  .wfx .wd{height:2px;width:var(--w);border-radius:2px;background:linear-gradient(to right,transparent,var(--wind),transparent);
    animation:wfx-wind var(--t) ease-in-out infinite;animation-delay:calc(var(--d,0s) + var(--t0,0s));opacity:0}
  @keyframes wfx-wind{0%{transform:translate3d(120px,0,0);opacity:0}25%{opacity:1}100%{transform:translate3d(-160px,-6px,0);opacity:0}}
  .wfx .st{background:#8fa3d6;box-shadow:0 0 6px rgba(110,135,200,.7)}
  .wfx .mg{background:radial-gradient(circle,rgba(150,170,230,.35) 0%,transparent 62%)}
  .greet{font-size:20px;font-weight:800;letter-spacing:-.02em;line-height:1.15;color:#1f2a44}.hd .top .sub{margin-top:2px}
  .hd{padding:11px 14px 8px}.hd .top{margin-bottom:6px}.hd .wx{--mdc-icon-size:30px;font-size:26px}
  .hd .pp{gap:0}.hd .av{width:40px;height:40px;font-size:15px}.hd .bd{width:17px;height:17px;right:-4px;bottom:-3px;--mdc-icon-size:11px}
  .hd .pp .nm{margin-top:3px!important;line-height:1.2}.hd .pp .sub{line-height:1.25}
  .hd{isolation:isolate}.hd>.top,.hd>.four{position:relative;z-index:1}
  .wfx .fl,.wfx .sg,.wfx .ry{animation-delay:var(--t0,0s)}
  @media (prefers-reduced-motion:reduce){.wfx *{animation:none!important}}
  /* ---------- night mode (sunset to sunrise) ---------- */
  .page.night{color:#eef2ff;background:radial-gradient(60% 22% at 12% 72%,rgba(60,90,210,.3),transparent),radial-gradient(55% 20% at 88% 30%,rgba(150,70,180,.22),transparent),
    linear-gradient(160deg,#0d1330,#191640 50%,#0a2136)}
  .page.night::before{content:"";position:fixed;inset:0;pointer-events:none;opacity:.6;animation:md-tw 5s ease-in-out infinite alternate;
    background-image:radial-gradient(1.3px 1.3px at 20% 30%,#fff,transparent),radial-gradient(1px 1px at 70% 18%,#fff,transparent),
    radial-gradient(1.5px 1.5px at 42% 68%,#fff,transparent),radial-gradient(1px 1px at 86% 58%,#fff,transparent),
    radial-gradient(1.2px 1.2px at 10% 86%,#fff,transparent),radial-gradient(1px 1px at 56% 44%,#fff,transparent),
    radial-gradient(1.1px 1.1px at 92% 90%,#fff,transparent);background-size:280px 280px}
  @keyframes md-tw{from{opacity:.35}to{opacity:.8}}
  .page.night .content{position:relative}
  .night .g{background:linear-gradient(135deg,rgba(34,42,78,.78),rgba(26,32,60,.55) 45%);
    box-shadow:0 14px 28px -16px rgba(0,0,0,.7),inset 0 0 0 1px rgba(255,255,255,.1),inset 0 1.5px 0 rgba(255,255,255,.14)}
  .night h2,.night .sub{color:#a9b4d4}.night .greet,.night .wx{color:#eef2ff}
  .night .av{background-color:#2a3358}.night .bd{box-shadow:0 0 0 2px #1c2246}.night .pp .sub{filter:brightness(1.9) saturate(1.2)}
  .night .dark{background:#eef2ff;color:#1f2a44}.night .g.hot{background:linear-gradient(100deg,#ffe07a,#ffc247 55%,#ffab2e)}.night .hot .sub{color:#6b3f00}
  .night .dot{background:rgba(255,255,255,.1);color:#9aa6c8;box-shadow:0 6px 14px -9px rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,255,255,.12)}
  .night .dot.on{background:#ffc247;color:#fff}.night .dot.blue{background:#3ea8f5;color:#fff}
  .night .pill,.night .x{background:rgba(255,255,255,.1);box-shadow:inset 0 0 0 1px rgba(255,255,255,.16)}
  .night .rm.lit{background:radial-gradient(120% 90% at 0 0,rgba(255,194,71,.3),transparent 62%),rgba(26,32,60,.65)}
  .night .sheet{background:#151b3a;border-bottom-color:#151b3a}
  .night .wfx{--rain:rgba(170,195,255,.55);--snow:rgba(235,240,255,.85);--snowe:rgba(255,255,255,.25);--cloud:rgba(200,212,245,.16);
    --fog:rgba(200,212,245,.2);--wind:rgba(190,205,240,.5);--flash:rgba(200,215,255,.5)}
  .night .wfx .st{background:#fff;box-shadow:0 0 6px rgba(255,255,255,.8)}
  @media (prefers-reduced-motion:reduce){.page.night::before{animation:none}}`;

  /* small deterministic random so the layout doesn't jump on every update */
  let seed = 7;
  const r = (a, b) => { seed = (seed * 9301 + 49297) % 233280; return a + (seed / 233280) * (b - a); };
  const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const sty = (o) => Object.keys(o).map((k) => k + ":" + o[k]).join(";");

  const rain = (n, fast) => many(n, () => `<i class="dr" style="${sty({ left: r(30, 110).toFixed(1) + "%", "--t": r(fast ? 0.45 : 0.7, fast ? 0.7 : 1.1).toFixed(2) + "s", "--d": -r(0, 1.2).toFixed(2) + "s" })}"></i>`);
  const snow = (n, fast) => many(n, () => `<i class="sn" style="${sty({ left: r(30, 100).toFixed(1) + "%", "--s": r(3.5, 6.5).toFixed(1) + "px", "--t": r(fast ? 1.6 : 5, fast ? 2.4 : 8).toFixed(2) + "s", "--d": -r(0, 8).toFixed(2) + "s" })}"></i>`);
  const clouds = (n) => many(n, (i) => `<i class="cl" style="${sty({ top: (8 + i * 22 + r(-4, 6)).toFixed(0) + "%", right: (r(-10, 30)).toFixed(0) + "%", "--w": r(90, 140).toFixed(0) + "px", "--t": r(14, 22).toFixed(1) + "s", "--d": -r(0, 14).toFixed(1) + "s" })}"></i>`);
  const stars = (n) => many(n, () => `<i class="st" style="${sty({ top: r(6, 70).toFixed(0) + "%", left: r(20, 96).toFixed(0) + "%", "--s": r(2.2, 3.4).toFixed(1) + "px", "--t": r(2.5, 5).toFixed(1) + "s", "--d": -r(0, 5).toFixed(1) + "s" })}"></i>`);
  const fog = (n) => many(n, (i) => `<i class="fg" style="${sty({ top: (4 + i * 22).toFixed(0) + "%", "--t": r(9, 14).toFixed(1) + "s", "--d": -r(0, 9).toFixed(1) + "s" })}"></i>`);
  const wind = (n) => many(n, () => `<i class="wd" style="${sty({ top: r(10, 80).toFixed(0) + "%", right: r(-10, 20).toFixed(0) + "%", "--w": r(70, 120).toFixed(0) + "px", "--t": r(2.2, 3.4).toFixed(1) + "s", "--d": -r(0, 3.4).toFixed(1) + "s" })}"></i>`);
  const sun = `<i class="ry"></i><i class="sg"></i>`;

  function scene(cond, night) {
    seed = 7;
    switch (cond) {
      case "rainy": return ["rain", rain(24)];
      case "pouring": return ["rain pour", rain(40, true)];
      case "lightning-rainy": return ["rain", `<i class="fl"></i>` + rain(30, true)];
      case "lightning": return ["", `<i class="fl"></i>` + clouds(2)];
      case "snowy": return ["", snow(24)];
      case "snowy-rainy": return ["rain", snow(12) + rain(12)];
      case "hail": return ["", snow(20, true)];
      case "cloudy": return ["", clouds(3)];
      case "partlycloudy": return ["", (night ? `<i class="mg"></i>` + stars(4) : `<i class="sg"></i>`) + clouds(2)];
      case "sunny": return ["", night ? `<i class="mg"></i>` + stars(9) : sun];
      case "clear-night": return ["", `<i class="mg"></i>` + stars(9)];
      case "fog": return ["", fog(4)];
      case "windy": case "windy-variant": return ["", wind(9) + (cond === "windy-variant" ? clouds(2) : "")];
      default: return ["", ""];
    }
  }

/* ---------- automatic setup: builds the dashboard from Home Assistant's areas, devices and entities ---------- */
const OUTSIDE = /\b(garden|gardens|yard|backyard|front yard|outdoor|outdoors|outside|patio|terrace|balcony|porch|driveway|pool|deck|lawn)\b/i;
const AREA_ICONS = [[/living|lounge|family room|salon/i, "mdi:sofa"], [/kitchen/i, "mdi:silverware-fork-knife"], [/dining/i, "mdi:table-chair"],
  [/kid|child|nursery|baby|playroom/i, "mdi:teddy-bear"], [/bed|master|guest room/i, "mdi:bed"], [/bath|toilet|wc|shower|restroom/i, "mdi:shower"],
  [/office|study|work/i, "mdi:desk"], [/laundry|utility|service/i, "mdi:washing-machine"], [/garage|carport/i, "mdi:garage"],
  [/hall|entrance|entry|corridor|lobby|foyer/i, "mdi:door"], [/stair/i, "mdi:stairs"], [/storage|closet|store|attic|basement|cellar/i, "mdi:archive"],
  [/gym|fitness/i, "mdi:dumbbell"], [/pool/i, "mdi:pool"], [/patio|terrace|balcony|deck|porch/i, "mdi:umbrella-outline"],
  [/garden|yard|lawn/i, "mdi:flower"], [/cinema|theater|theatre|media|tv room/i, "mdi:television"]];
const MAIN_LIGHT = /main|ceiling|celling|overhead|centre|center|chandelier/i;
const APPLIANCE_ICON = (n) => (/dish/i.test(n) ? "mdi:dishwasher" : /dry/i.test(n) ? "mdi:tumble-dryer" : /oven|cook|hob/i.test(n) ? "mdi:stove"
  : /fridge|freez/i.test(n) ? "mdi:fridge" : /coffee/i.test(n) ? "mdi:coffee-maker" : "mdi:washing-machine");
const listOf = (v) => [].concat(v == null ? [] : v);

function autoConfig(h, uc) {
  const E = h.entities || {}, D = h.devices || {}, AR = h.areas || {}, FL = h.floors || {}, S = h.states;
  const ex = new Set(listOf(uc.exclude));
  const outside = new Set(listOf(uc.outside_areas));
  const dev = (e) => (e.device_id && D[e.device_id]) || null;
  const areaOf = (e) => e.area_id || (dev(e) && dev(e).area_id) || null;
  const fname = (id) => String((S[id] && S[id].attributes.friendly_name) || id);
  const feat = (id) => (S[id] && S[id].attributes.supported_features) || 0;
  const dc = (id) => S[id] && S[id].attributes.device_class;
  const ents = Object.values(E).filter((e) => S[e.entity_id] && !e.hidden && !e.hidden_by && !e.entity_category && !ex.has(e.entity_id)
    && !(e.device_id && ex.has(e.device_id)));
  const byDevice = {};
  ents.forEach((e) => { if (e.device_id) (byDevice[e.device_id] = byDevice[e.device_id] || []).push(e); });
  const sibling = (e, re) => (byDevice[e.device_id] || []).find((x) => re.test(x.entity_id));
  /* a short name for a device inside its room: drop the room's name from the front ("Kitchen Main Light" -> "Main Light") */
  const short = (id, area) => {
    let n = fname(id).trim();
    const strip = (w) => { if (w && n.toLowerCase().startsWith(w.toLowerCase() + " ")) n = n.slice(w.length).replace(/^[\s\-–·:]+/, ""); };
    for (let i = 0; i < 2; i++) strip(area);
    return n || fname(id);
  };

  /* media players: TVs vs speakers; the same speaker added twice (e.g. Google Cast + Music Assistant) shares a name */
  const players = ents.filter((e) => e.entity_id.startsWith("media_player."));
  const tvDevice = new Set(players.filter((e) => dc(e.entity_id) === "tv" && e.device_id).map((e) => e.device_id));
  const isTv = (e) => dc(e.entity_id) === "tv" || (e.device_id && tvDevice.has(e.device_id));
  const isGroup = (e) => listOf(S[e.entity_id].attributes.group_members).length > 1 || /group/i.test((dev(e) && dev(e).model) || "");
  const speakers = {}, groups = {};
  players.filter((e) => !isTv(e)).forEach((e) => {
    const n = fname(e.entity_id), bag = isGroup(e) ? groups : speakers;
    (bag[n] = bag[n] || { name: n, entities: [], ents: [] }).entities.push(e.entity_id);
    bag[n].ents.push(e);
  });
  /* the entry that can be switched off goes first, so its power button works */
  const sortPower = (x) => x.entities.sort((a, b) => ((feat(b) & 384) === 384) - ((feat(a) & 384) === 384));
  Object.values(speakers).forEach(sortPower);
  Object.values(groups).forEach(sortPower);
  const speakerOf = {};
  Object.values(speakers).forEach((sp) => sp.entities.forEach((id) => { speakerOf[id] = sp.name; }));

  /* rooms */
  const roomsByArea = {};
  ents.forEach((e) => { const a = areaOf(e); if (a && AR[a] && !ex.has(a)) (roomsByArea[a] = roomsByArea[a] || []).push(e); });
  const usedSpeaker = new Set(), applianceRooms = [];
  const rooms = Object.keys(AR).filter((a) => roomsByArea[a]).map((a) => {
    const area = AR[a], list = roomsByArea[a], aname = area.name || a;
    const fl = area.floor_id && FL[area.floor_id];
    const labels = listOf(area.labels).join(" ");
    const garden = outside.has(a) || OUTSIDE.test(aname) || OUTSIDE.test(labels) || !!(fl && (OUTSIDE.test(fl.name || "") || OUTSIDE.test(area.floor_id)));
    const r = { name: aname, icon: area.icon || (AREA_ICONS.find(([re]) => re.test(aname)) || [0, garden ? "mdi:tree" : "mdi:home-outline"])[1], devices: [] };
    if (garden) r.garden = true;
    const of = (d) => list.filter((e) => e.entity_id.startsWith(d + "."));
    const num = (e) => !isNaN(parseFloat(S[e.entity_id].state));
    const temp = of("sensor").find((e) => dc(e.entity_id) === "temperature" && num(e) && !/battery|cpu|chip|device|internal/i.test(e.entity_id));
    const hum = of("sensor").find((e) => dc(e.entity_id) === "humidity" && num(e));
    if (temp) r.temperature = temp.entity_id;
    if (hum) r.humidity = hum.entity_id;
    const add = (d) => r.devices.push(d);

    /* lights: a light group in the room switches them all; the main light sits on the room's icon */
    const lights = of("light");
    const grp = lights.find((e) => listOf(S[e.entity_id].attributes.entity_id).length > 1);
    const single = lights.filter((e) => e !== grp);
    const main = single.find((e) => MAIN_LIGHT.test(fname(e.entity_id))) || single[0];
    if (main) r.icon_light = main.entity_id;
    if (grp || main) r.light = (grp || main).entity_id;
    single.forEach((e) => add({ name: short(e.entity_id, aname), entity: e.entity_id,
      icon: /strip|led|wled/i.test(fname(e.entity_id)) ? "mdi:led-strip-variant" : e === main ? "mdi:ceiling-light" : undefined }));

    of("fan").forEach((e) => add({ name: short(e.entity_id, aname), entity: e.entity_id, speed: !!(feat(e.entity_id) & 1) || undefined }));
    of("climate").forEach((e) => add({ name: short(e.entity_id, aname), entity: e.entity_id }));
    of("media_player").forEach((e) => {
      if (isTv(e)) { if (!tvDevice.has(e.device_id) || dc(e.entity_id) === "tv") add({ name: short(e.entity_id, aname), entity: e.entity_id, type: "tv" }); return; }
      const sp = speakerOf[e.entity_id] && speakers[speakerOf[e.entity_id]];
      if (!sp || usedSpeaker.has(sp.name)) return;
      usedSpeaker.add(sp.name);
      add({ name: short(sp.entities[0], aname), entity: sp.entities[0], icon: "mdi:speaker" });
    });
    of("cover").forEach((e) => add({ name: short(e.entity_id, aname), entity: e.entity_id }));
    of("vacuum").forEach((e) => add({ name: short(e.entity_id, aname), entity: e.entity_id }));
    of("switch").forEach((e) => {
      const n = fname(e.entity_id), irr = /irrigat|sprinkl|water valve|garden water/i.test(n);
      add(irr ? { name: short(e.entity_id, aname), entity: e.entity_id, type: "irrigation", icon: "mdi:sprinkler-variant", color: "blue", wide: true }
        : { name: short(e.entity_id, aname), entity: e.entity_id });
    });
    of("input_boolean").forEach((e) => {
      const n = fname(e.entity_id);
      if (/guest|vacation|holiday|away mode/i.test(n)) return;
      add(/wash|dryer|dishwasher/i.test(n) ? { name: short(e.entity_id, aname), entity: e.entity_id, type: "appliance", icon: APPLIANCE_ICON(n), color: "blue", wide: true }
        : { name: short(e.entity_id, aname), entity: e.entity_id });
    });
    /* Home Connect (Bosch, Siemens, Neff ...) appliances: running / delayed start / paused, with progress and a Stop button */
    of("sensor").filter((e) => /operation_?state$/i.test(e.entity_id) && /OperationState/.test(S[e.entity_id].state + JSON.stringify(S[e.entity_id].attributes.options || ""))).forEach((e) => {
      const dn = (dev(e) && (dev(e).name_by_user || dev(e).name)) || fname(e.entity_id);
      const p = sibling(e, /program_?progress$/i), stop = (byDevice[e.device_id] || []).find((x) => /^button\..*_stop(_program)?$/i.test(x.entity_id));
      add({ name: dn.replace(aname, "").trim() || dn, entity: e.entity_id, type: "progress", icon: APPLIANCE_ICON(dn),
        progress: p ? p.entity_id : undefined, stop: stop ? stop.entity_id : undefined });
    });
    of("camera").forEach((e) => add({ name: short(e.entity_id, aname), entity: e.entity_id }));
    of("binary_sensor").forEach((e) => {
      const c = dc(e.entity_id);
      if (["door", "window", "opening", "garage_door"].includes(c)) add({ name: short(e.entity_id, aname), entity: e.entity_id, type: "door" });
      else if (["motion", "occupancy", "presence"].includes(c)) add({ name: short(e.entity_id, aname), entity: e.entity_id, type: "presence" });
    });
    if (!r.temperature && garden && h.__mcWeather) r.temperature = h.__mcWeather;
    /* animated badges on the room card: fans, ACs and heaters */
    const badges = of("fan").concat(of("climate")).map((e) => ({ entity: e.entity_id }));
    r.devices.filter((d) => d.type === "irrigation" || d.type === "appliance").forEach((d) => badges.push({ entity: d.entity, icon: d.icon, animation: d.type === "appliance" ? "spin" : undefined }));
    if (badges.length) r.badges = badges.slice(0, 3);
    if (!r.light) { const t = r.devices.find((d) => /^fan\./.test(d.entity) || d.type === "irrigation"); if (t) r.toggle = t.entity; }
    r.devices.forEach((d) => Object.keys(d).forEach((k) => d[k] === undefined && delete d[k]));
    return r.devices.length || r.temperature ? r : null;
  }).filter(Boolean);

  /* everything else at the top level */
  const people = ents.filter((e) => e.entity_id.startsWith("person.")).map((e) => ({ name: fname(e.entity_id).split(" ")[0], entity: e.entity_id }));
  const vac = ents.find((e) => e.entity_id.startsWith("vacuum."));
  const bool = (re) => ents.find((e) => e.entity_id.startsWith("input_boolean.") && re.test(fname(e.entity_id)));
  const guest = bool(/guest/i), vacation = bool(/vacation|holiday/i);
  const cfg = { rooms, people, weather: h.__mcWeather, auto: true,
    speakers: Object.values(speakers).map((s) => ({ name: s.name, entities: s.entities })),
    speaker_groups: Object.values(groups).map((g) => {
      const mem = new Set();
      g.ents.forEach((e) => listOf(S[e.entity_id].attributes.group_members).forEach((m) => speakerOf[m] && mem.add(speakerOf[m])));
      return { name: g.name, entities: g.entities, members: [...mem] };
    }) };
  if (vac) cfg.vacuum = vac.entity_id;
  if (guest) cfg.guest_mode = guest.entity_id;
  if (vacation) cfg.modes = { vacation: vacation.entity_id };
  if (guest || vacation) cfg.house = [{ title: "Modes", items: [guest, vacation].filter(Boolean).map((e) => ({ name: fname(e.entity_id), entity: e.entity_id,
    icon: e === guest ? "mdi:account-multiple" : "mdi:palm-tree", color: e === guest ? "purple" : "teal" })) }];
  return cfg;
}

function pickWeather(h) {
  const w = Object.keys(h.states).filter((id) => id.startsWith("weather."));
  return w.find((id) => /^weather\.(home|forecast_home)$/.test(id)) || w[0];
}

/* the newest headline from Home Assistant's Feed Reader integration (event entities) */
function pickFeed(h) {
  let best = null;
  Object.keys(h.states).forEach((id) => {
    if (!id.startsWith("event.")) return;
    const s = h.states[id], a = s.attributes;
    if (!a || !a.title || !(a.event_type === "feedreader" || listOf(a.event_types).includes("feedreader"))) return;
    const t = Date.parse(s.state) || 0;
    if (!best || t > best.t) best = { id, t };
  });
  return best && best.id;
}

class ModernComfort extends ComfortBase {
setConfig(c) {
this.uc = Object.assign({}, c || {});
delete this.uc.type;
this.autoMode = !Array.isArray(this.uc.rooms);
this.c = this.autoMode ? Object.assign({ rooms: [] }, this.uc) : this.uc;
this.hist = this.hist || {}; this.pending = this.pending || {}; this.sheet = null; this.key = null; this.built = 0;
}
set hass(h) {
if (this.autoMode) {
if (!h.entities || !h.areas) { this.c = Object.assign({ rooms: [] }, this.uc); }
else if (h.entities !== this.regE || h.areas !== this.regA || h.devices !== this.regD || Date.now() - this.built > 300000) {
this.regE = h.entities; this.regA = h.areas; this.regD = h.devices; this.built = Date.now();
h.__mcWeather = this.uc.weather || pickWeather(h);
try { this.c = Object.assign(autoConfig(h, this.uc), this.uc); } catch (err) { console.error("modern-comfort: automatic setup failed", err); }
delete h.__mcWeather;
this.mainHtml = null; this.histAt = 0;
}
}
Object.getOwnPropertyDescriptor(ComfortBase.prototype, "hass").set.call(this, h);
}
get hass() { return this._h; }
favs() { return ""; }
init() {
super.init();
const st = document.createElement("style");
st.textContent = WFX_CSS;
this.shadowRoot.appendChild(st);
}
header() {
const d = new Date(), hr = d.getHours(), u = ((this._h.user && this._h.user.name) || "").split(" ")[0];
const g = hr < 5 ? "Good night" : hr < 12 ? "Good morning" : hr < 17 ? "Good afternoon" : hr < 22 ? "Good evening" : "Good night";
const html = super.header().replace(/<div class="clock">[^<]*<\/div>/, `<div class="greet">${esc(u ? `${g}, ${u}` : g)}</div>`);
const w = this.s(this.c.weather);
const [cls, fx] = scene(w ? w.state : "", this.isNight());
if (!fx) return html;
return html.replace('<div class="g hd">', `<div class="g hd"><div class="wfx ${cls}">${fx}</div>`);
}
nowStrip(home) {
const extra = [], S = this._h.states;
const row = (icon, name, sub, btn) => extra.push(`<div class="g now"><span class="dot blue">${this.icon(icon)}</span><span class="grow"><span class="nm">${esc(name)}</span><span class="sub">${esc(sub)}</span></span>${btn || ""}</div>`);
const details = (e) => `<button class="pill" data-a="more" data-e="${e}">Details</button>`;
const stop = (e) => (e && this.s(e) && this.s(e).state !== "unavailable" ? `<button class="pill${this.wait(e)}" data-a="hcstop" data-e="${e}">${this.armed === "stop:" + e ? "Tap to Confirm" : "Stop"}</button>` : "");
const HC = { Run: "Running", DelayedStart: "Delayed Start", Pause: "Paused", ActionRequired: "Needs Attention", Error: "Error" };
this.all().forEach((d) => {
const s = S[d.entity];
if (!s) return;
if (d.type === "progress") {
const st = HC[String(s.state).split(".").pop()];
if (!st) return;
const p = d.progress && S[d.progress] ? parseFloat(S[d.progress].state) : NaN;
row(d.icon || "mdi:dishwasher", d.name + " " + st, st === "Running" && !isNaN(p) ? `${Math.round(p)}% · ${d.room}` : d.room, stop(d.stop));
} else if (d.type === "appliance" && s.state === "on") {
row(d.icon || "mdi:washing-machine", d.name + " Running", d.room, details(d.entity));
}
});
return super.nowStrip(home) + extra.join("");
}
act(a, e) {
if (a === "hcstop") {
if (navigator.vibrate) navigator.vibrate(10);
return this.confirm("stop:" + e, () => { this.pending[e] = { was: this.s(e) && this.s(e).state, until: Date.now() + 5000 }; this._h.callService("button", "press", { entity_id: e }); });
}
return super.act(a, e);
}
nowPlaying() {
/* one card per playing group, then per playing speaker that isn't already covered by a playing group */
const S = this._h.states, out = [], covered = new Set();
const pick = (x) => (x.entities || []).find((e) => S[e] && S[e].state === "playing");
(this.c.speaker_groups || []).forEach((g) => {
const e = pick(g);
if (e) { out.push({ name: g.name, entity: e }); (g.members || []).forEach((m) => covered.add(m)); }
});
(this.c.speakers || []).forEach((sp) => {
const e = !covered.has(sp.name) && pick(sp);
if (e) out.push({ name: sp.name, entity: e });
});
return out;
}
playing() {
/* lives in its own slot so the page's redraws don't rebuild it (no flicker, volume slider keeps working) */
if (!this.np) {
this.np = document.createElement("div");
this.np.className = "np";
}
const cats = this.shadowRoot.querySelector(".content > .cats");
if (cats && cats.previousElementSibling !== this.np) cats.before(this.np); /* right above House / Lights / Climate */
if (!customElements.get("mc-daylight-page")) { customElements.whenDefined("mc-daylight-page").then(() => this._h && this.render()); return; }
const list = this.nowPlaying(), key = list.map((x) => x.entity).join(",");
this.np.hidden = !list.length;
if (key !== this.npKey) {
this.npKey = key;
this.np.innerHTML = "";
if (list.length) {
const el = document.createElement("mc-daylight-page");
el.setConfig({ sections: [{ items: list.map((x) => ({ name: x.name, entity: x.entity, icon: "mdi:speaker" })) }],
settings: { night_mode: "auto", background: "clouds", background_animation: false, glass_opacity: 75 } });
el.hass = this._h;
this.np.appendChild(el);
const st = document.createElement("style");
st.textContent = ".page{min-height:0}.bg{display:none}.content{padding:0;max-width:none}.g:not(.push){animation:none}" +
  /* a little more compact than the standard media card */
  ".md .tl{padding:8px 12px;min-height:54px}.md .cov{width:42px;height:42px}.md .acts{padding:0 12px 8px}.md .acts .rb{height:32px}.md .sl{padding:0 14px 6px}" +
  ".md input[type=range]{height:24px}.md input[type=range]::-webkit-slider-runnable-track{height:6px}.md input[type=range]::-webkit-slider-thumb{width:18px;height:18px;margin-top:-6px}" +
  ".md input[type=range]::-moz-range-track{height:6px}.md input[type=range]::-moz-range-progress{height:6px}.md input[type=range]::-moz-range-thumb{width:18px;height:18px}";
el.shadowRoot.appendChild(st);
this.npEl = el;
} else this.npEl = null;
} else if (this.npEl) this.npEl.hass = this._h;
}
newsConfig() {
const n = this.c.news;
if (n === false) return null;
if (n && n.entity) return n;
const id = pickFeed(this._h);
if (!id) return null;
const reg = this._h.entities && this._h.entities[id], dv = reg && reg.device_id && this._h.devices && this._h.devices[reg.device_id];
const name = (dv && (dv.name_by_user || dv.name)) || String(this._h.states[id].attributes.friendly_name || "News").split(" - ")[0];
return Object.assign({ name }, n && typeof n === "object" ? n : {}, { entity: id });
}
news() {
/* the news headline, in its own slot right after the House / Lights / Climate row */
const cfg = customElements.get("mc-daylight-page") && this.newsConfig();
const key = cfg ? JSON.stringify(cfg) : "";
if (key !== this.nwKey) { if (this.nw) this.nw.remove(); this.nw = null; this.nwKey = key; }
if (!cfg) return;
if (!this.nw) {
this.nw = document.createElement("div");
this.nw.className = "nw";
const el = document.createElement("mc-daylight-page");
el.setConfig({ sections: [{ items: [Object.assign({ name: "News" }, cfg, { kind: "ticker" })] }],
settings: { night_mode: "auto", background: "clouds", background_animation: false, glass_opacity: 75 } });
el.hass = this._h;
this.nw.appendChild(el);
const st = document.createElement("style");
st.textContent = ".page{min-height:0}.bg{display:none}.content{padding:0;max-width:none}.g:not(.push){animation:none}";
el.shadowRoot.appendChild(st);
this.nwEl = el;
/* tap: open the article (Feed Reader gives its link); otherwise the normal details */
this.nw.addEventListener("click", (ev) => {
const s = this._h.states[cfg.entity], link = cfg.link || (s && s.attributes.link);
if (!link) return;
ev.stopPropagation(); ev.preventDefault();
window.open(link, "_blank", "noopener");
}, true);
} else this.nwEl.hass = this._h;
const prev = this.shadowRoot.querySelector(".content > .cats");
if (prev && prev.nextElementSibling !== this.nw) prev.after(this.nw);
const tk = this.nwEl.shadowRoot && this.nwEl.shadowRoot.querySelector(".tk");
this.nw.hidden = !tk || tk.classList.contains("hide");
/* show the news site's logo (news: picture) in place of the newspaper icon */
const ic = tk && tk.querySelector(".ic"), pic = cfg.picture;
if (ic && pic && !ic.dataset.pic) { ic.dataset.pic = "1"; ic.innerHTML = ""; ic.style.background = `#fff url("${pic}") center/cover no-repeat`; }
}
isNight() {
const sun = this._h && this._h.states["sun.sun"];
return !!sun && sun.state === "below_horizon";
}
render(force) {
super.render(force);
const pg = this.shadowRoot && this.shadowRoot.querySelector(".page");
if (pg) pg.classList.toggle("night", this.isNight());
if (this._h && this.shadowRoot) { this.playing(); this.news(); }
/* the top card is redrawn when anything changes; keep the animation running smoothly instead of restarting */
const fx = this.shadowRoot && this.shadowRoot.querySelector(".content .wfx");
if (fx && !fx.dataset.t) { fx.dataset.t = "1"; fx.style.setProperty("--t0", -performance.now() / 1000 + "s"); }
}
}
customElements.define(TAG, ModernComfort);
window.customCards = window.customCards || [];
window.customCards.push({ type: TAG, name: "Modern Comfort", description: "A complete phone dashboard that builds itself from your areas", preview: false });
console.info("%c MODERN-COMFORT %c v1.0.2 ", "background:#1f2a44;color:#fff;border-radius:4px 0 0 4px;padding:2px 4px", "background:#ffc247;color:#1f2a44;border-radius:0 4px 4px 0;padding:2px 4px");
})();
