(() => {
  "use strict";
  const key = "aos-device-style";
  const choices = ["Default", "GradientIcon", "OldShadow", "A-Emoji 3D"];
  const root = document.documentElement;
  const regions = ("AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW").split(" ");
  function read() {
    let saved;
    try { saved = JSON.parse(localStorage.getItem(key)); } catch (_) {}
    return {
      pack: choices.includes(saved?.pack) ? saved.pack : "Default",
      logo: choices.includes(saved?.logo) ? saved.logo : "Match",
      region: regions.includes(saved?.region) ? saved.region : ""
    };
  }
  let prefs = read();
  function loadPack(name) {
    if (name === "Default" || name === "A-Emoji 3D" || document.getElementById("art-" + name)) return;
    const link = document.createElement("link");
    link.id = "art-" + name;
    link.rel = "stylesheet";
    link.href = "./aos-" + name + ".css?v=1";
    document.head.append(link);
  }
  function apply() {
    const logo = prefs.logo === "Match" ? (prefs.pack === "A-Emoji 3D" ? "Default" : prefs.pack) : prefs.logo;
    loadPack(prefs.pack);
    loadPack(logo);
    root.dataset.aosPack = prefs.pack;
    root.dataset.aosLogo = logo;
    root.dataset.aosRegion = prefs.region;
    document.querySelectorAll(".aos-device-style").forEach(panel => {
      panel.querySelectorAll("[data-choice]").forEach(button => {
        button.setAttribute("aria-pressed", String(button.dataset.choice === prefs.pack));
      });
      panel.querySelector("[data-logo]").value = prefs.logo;
      panel.querySelector("[data-region]").value = prefs.region;
      panel.querySelector("[data-logo-image]").dataset.packPreview = logo + "-OS Logo";
    });
  }
  function save(changes) {
    Object.assign(prefs, changes);
    apply();
    try { localStorage.setItem(key, JSON.stringify(prefs)); }
    catch (_) { document.querySelectorAll(".aos-device-style output").forEach(out => {
      out.textContent = "Storage is full. Changes apply to this session only.";
    }); }
  }
  function choosePack(pack) {
    save({pack});
    window.dispatchEvent(new CustomEvent("aos-icon-pack-change", {detail:pack}));
  }
  window.AOSDeviceIcons = {
    mountPicker(host) {
      host.replaceChildren(picker());
      apply();
    },
    previews() { choices.forEach(loadPack); },
    restore(settings) {
      // Import an existing Language selection once, before profile packs take precedence.
      if (!settings.devicePackSynced && settings.iconPack === "Default") settings.iconPack = prefs.pack;
      settings.devicePackSynced = true;
      this.applyProfile(settings.iconPack);
    },
    applyProfile(name) {
      const pack = choices.includes(name) ? name : "Default";
      if (prefs.pack !== pack) save({pack});
    }
  };
  function picker() {
    choices.forEach(loadPack);
    const panel = document.createElement("fieldset");
    panel.className = "aos-device-style";
    panel.innerHTML = `<legend>Customise your device</legend>
      <strong>Icon pack</strong><div class="art-choices"></div>
      <label>Device logo <img data-logo-image data-pack-preview alt="" src="./assets/icons/OS Logo.png">
        <select data-logo><option value="Match">Match icon pack</option></select></label>
      <label>Country or region <select data-region><option value="">Device default</option></select></label>
      <output></output>`;
    const logo = panel.querySelector("[data-logo]");
    const region = panel.querySelector("[data-region]");
    for (const name of choices) {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.choice = name;
      button.dataset.noTranslate = "true";
      for (const icon of ["Files","Internet","Settings"]) {
        const image = document.createElement("img");
        image.alt = "";
        image.dataset.packPreview = name + "-" + icon;
        image.src = name === "A-Emoji 3D" ? window.aosEmojiIcon(icon === "Internet" ? "weba" : icon.toLowerCase()) : "./assets/icons/" + icon + ".png";
        button.append(image);
      }
      const text = document.createElement("b");
      text.textContent = name;
      button.append(text);
      button.onclick = () => choosePack(name);
      panel.querySelector(".art-choices").append(button);
      if (name !== "A-Emoji 3D") logo.add(new Option(name,name));
    }
    const names = typeof Intl.DisplayNames === "function" ? new Intl.DisplayNames(navigator.languages,{type:"region"}) : null;
    regions.map(code => [names?.of(code) || code,code]).sort((a,b) => a[0].localeCompare(b[0]))
      .forEach(([name,code]) => region.add(new Option(name,code)));
    logo.onchange = () => save({logo:logo.value});
    region.onchange = () => save({region:region.value});
    return panel;
  }
  function mount() {
    document.querySelectorAll(".language-settings > section:first-child, .setup-content > .hero-setup").forEach(anchor => {
      const parent = anchor.parentElement;
      if (parent.querySelector(":scope > .aos-device-style")) return;
      if (anchor.classList.contains("hero-setup")) anchor.before(picker());
      else anchor.after(picker());
      apply();
    });
    document.querySelectorAll(".setup-content > .aos-device-style").forEach(panel => {
      if (!panel.parentElement.querySelector(".hero-setup")) panel.remove();
    });
  }
  apply();
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) { prefs = read(); apply(); }
  });
  document.addEventListener("DOMContentLoaded", () => {
    const style = document.createElement("style");
    style.textContent = `
      .aos-device-style { min-width:0; max-width:820px; margin:18px 0; padding:16px; border:1px solid #899ebc55; border-radius:17px; color:inherit; font-size:14px; }
      .aos-device-style legend { padding:0 6px; font-size:17px; font-weight:700 }
      .art-choices { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(126px,100%),1fr)); gap:8px; margin:10px 0 14px }
      .aos-device-style .art-choices button { display:flex; flex-wrap:wrap; justify-content:center; align-items:center; gap:4px; background:#93adca0d; color:inherit; border:1px solid #899ebc66; padding:12px 4px; border-radius:12px; cursor:pointer }
      .aos-device-style .art-choices button:hover { background:#2088db12 }
      .aos-device-style .art-choices button[aria-pressed=true] { border-color:#1987dc; box-shadow:inset 0 0 0 1px #1987dc; background:#2088db1c }
      .aos-device-style .art-choices b { width:100%; margin-top:5px; font-size:13px }
      .aos-device-style img { width:31px; height:31px; object-fit:contain }
      .aos-device-style label { display:flex; flex-wrap:wrap; align-items:center; gap:8px; margin-top:10px }
      .aos-device-style select { margin-left:auto; width:min(210px,100%); padding:7px; border:1px solid #899ebc80; border-radius:8px; font:inherit; color:inherit; background:transparent }
      .dark-mode .aos-device-style select { color-scheme:dark }
      .aos-device-style output:not(:empty) { display:block; margin-top:10px }
    `;
    document.head.append(style);
    mount();
    new MutationObserver(records => {
      if (records.some(r => [...r.addedNodes,...r.removedNodes].some(n => n.nodeType === 1 &&
        (n.matches(".hero-setup,.language-settings,.setup-content") || n.querySelector(".hero-setup,.language-settings"))))) mount();
    }).observe(document.body,{childList:true,subtree:true});
  },{once:true});
})();

(() => {
  const style=document.createElement("style");
  style.textContent=`
    .custom-wall{display:grid;gap:12px;padding:14px;border:1px solid #8195ac55;border-radius:16px;margin:10px 0 16px;min-width:0;background:#83adcc0b}
    .custom-wall .wall-sources,.custom-wall form,.custom-wall .wall-preview{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
    .custom-wall button,.custom-wall input,.custom-wall select{font:inherit;font-size:14px;border-radius:10px;padding:10px 13px;border:1px solid #8499ad66;color:inherit;background:transparent;min-width:0;max-width:100%}
    .custom-wall button{cursor:pointer;font-weight:600}
    .custom-wall input{flex:1 1 190px}
    .custom-wall select{width:100%}
    .dark-mode .custom-wall select{color-scheme:dark}
    .custom-wall button[aria-pressed=true],.custom-wall .wall-preview button{background:#086fca;color:white}
    .custom-wall button:hover{box-shadow:0 0 0 2px #318bdb55}
    .custom-wall button:disabled{opacity:.65;cursor:default}
    .custom-wall .wall-preview{justify-content:space-between}
    .custom-wall .wall-preview img{width:min(230px,100%);aspect-ratio:16/9;object-fit:cover;border-radius:10px}
    .custom-wall small{font-size:13px;line-height:1.5}
    .custom-wall [role=alert]{color:#ce4c40}
  `;
  document.head.append(style);
})();
