(() => {
  // setup.jsx
  var store = localStorage;
  var virtual = "A-OS Virtual";
  var pages = ["Hello.", "You", "Account", "Icon pack", "Search engine", "Internet", "Setting Up"];
  var search = { Google: "https://www.google.com/search?q=", Bing: "https://www.bing.com/search?q=", DuckDuckGo: "https://duckduckgo.com/?q=" };
  window.AOSSearchURL = (query) => {
    const engine = store.getItem("aos-search-engine");
    return (Object.hasOwn(search, engine) ? search[engine] : search.Google) + encodeURIComponent(query);
  };
  function verifyName(name, profiles) {
    if (!name || /[\x00-\x1f\\/]/.test(name) || name.toLowerCase() === "sys user") return "Choose a valid profile name.";
    if (profiles.some((p) => p.name.toLowerCase() === name.toLowerCase())) return "That profile already exists. Choose a different name.";
  }
  function existingProfiles() {
    const profiles = JSON.parse(store.getItem("aos-profiles") || "[]");
    return profiles.filter((p) => p.name !== "Person" || p.email || p.aApplicationsEmail || store.getItem("aos-profile-password-Person") !== null || store.getItem("aos-profile") || profiles.length > 1);
  }
  function commit({ name, password, language, engine, network, session, sessionKey }) {
    if (store.getItem("aos-configured") === "true") throw Error("Setup was already completed in another window. Reload A-OS.");
    const profiles = existingProfiles();
    const invalid = verifyName(name, profiles);
    if (invalid) throw Error(invalid);
    const profile = { name, email: "", role: profiles.length ? "standard" : "administrator" };
    if (session) profile.aApplicationsEmail = session.email;
    const updates = {
      "aos-language": language,
      "aos-search-engine": engine,
      "aos-network": network,
      "aos-profile": name,
      "aos-username": name,
      "aos-profiles": JSON.stringify([...profiles, profile]),
      "aos-email": "",
      "aos-password": password,
      [window.AOS_USER_PROFILES.passwordKey(name)]: password,
      [sessionKey]: session ? JSON.stringify(session) : null,
      "aos-configured": "true"
    };
    saveSettings(updates);
  }
  function saveSettings(updates) {
    const write = (key, value) => value === null ? store.removeItem(key) : store.setItem(key, value);
    const before = /* @__PURE__ */ new Map();
    try {
      for (const [key, value] of Object.entries(updates)) {
        before.set(key, store.getItem(key));
        write(key, value);
        if (store.getItem(key) !== value) throw Error("Unable to save setup.");
      }
    } catch {
      for (const [key, value] of [...before].reverse()) write(key, value);
      throw Error("Couldn\u2019t save setup. Allow site storage or free some space and try again.");
    }
  }
  window.AOSSetup = function Setup({ React, languages, language, setLanguage, authenticate, sessionKey, engines, favicon, exit }) {
    const { useState, useEffect, useRef } = React;
    const [step, setStep] = useState(0);
    const [name, setName] = useState("");
    const [secure, setSecure] = useState(true);
    const [passwords, setPasswords] = useState(["", ""]);
    const [revealed, show] = useState([false, false]);
    const [local, setLocal] = useState(false);
    const [session, setSession] = useState(null);
    const [engine, choose] = useState(() => exit && store.getItem("aos-search-engine") || "Google");
    const [network, select] = useState(() => exit && store.getItem("aos-network") || virtual);
    const [nearby, setNearby] = useState([]);
    const [busy, setBusy] = useState(false);
    const [error, report] = useState("");
    const [progress, advance] = useState(0);
    const [online, connected] = useState(navigator.onLine);
    const picker = useRef(null), heading = useRef(null);
    const go = (page) => {
      report("");
      setStep(page);
    };
    useEffect(() => {
      if (exit || step === 6 || busy) return;
      const restart = () => go(0);
      window.addEventListener("aos-show-setup", restart);
      return () => window.removeEventListener("aos-show-setup", restart);
    }, [exit, step, busy]);
    useEffect(() => {
      heading.current?.focus({ preventScroll: true });
      if (step === 3) window.AOSDeviceIcons.mountPicker(picker.current);
      if (step === 5) scan();
    }, [step]);
    useEffect(() => {
      const update = () => connected(navigator.onLine);
      window.addEventListener("online", update);
      window.addEventListener("offline", update);
      return () => {
        window.removeEventListener("online", update);
        window.removeEventListener("offline", update);
      };
    }, []);
    useEffect(() => {
      if (step !== 6) return;
      const timers = [];
      const after = (ms, fn) => timers.push(setTimeout(fn, ms));
      after(80, () => advance(25));
      after(520, () => advance(60));
      after(1250, () => {
        try {
          if (exit) saveSettings({ "aos-language": language, "aos-search-engine": engine, "aos-network": network });
          else commit({ name: name.trim(), password: secure ? passwords[0] : "", language, engine, network, session: local ? null : session, sessionKey });
          advance(100);
          after(720, exit || (() => location.reload()));
        } catch (e) {
          report(e.message);
        }
      });
      return () => timers.forEach(clearTimeout);
    }, [step]);
    async function scan() {
      report("");
      connected(navigator.onLine);
      if (!window.aosNetworkBridge?.scan) return;
      setBusy(true);
      try {
        const list = await window.aosNetworkBridge.scan();
        const seen = /* @__PURE__ */ new Set([virtual]);
        setNearby(list.filter((item) => {
          if (!item?.ssid || seen.has(item.ssid)) return false;
          seen.add(item.ssid);
          return true;
        }));
      } catch {
        report("Couldn\u2019t refresh nearby networks. You can continue with A-OS Virtual.");
      } finally {
        setBusy(false);
      }
    }
    async function join(item) {
      report("");
      if (item.ssid === virtual) {
        select(virtual);
        connected(navigator.onLine);
        return;
      }
      const pass = item.secure === false ? "" : window.prompt("Password for " + item.ssid);
      if (pass === null) return;
      setBusy(true);
      try {
        if (!await window.aosNetworkBridge.connect(item.ssid, pass)) throw Error();
        select(item.ssid);
      } catch {
        report("Couldn\u2019t join the network. Check your password and try again.");
      } finally {
        setBusy(false);
      }
    }
    async function signIn(event) {
      event.preventDefault();
      const form = event.currentTarget;
      const signup = event.nativeEvent.submitter?.value === "signup";
      const { email, secret } = form.elements;
      if (signup && secret.value.length < 6) return report("Use at least 6 characters for your A-Applications password.");
      setBusy(true);
      report("");
      try {
        const account = await authenticate(signup ? "signup" : "login", email.value.trim(), secret.value, false);
        setSession(account);
      } catch (e) {
        report(e.message || "Couldn\u2019t sign in. Try again or choose Local Account.");
      } finally {
        setBusy(false);
      }
    }
    function next() {
      if (busy) return;
      if (step === 1) {
        const invalid = verifyName(name.trim(), existingProfiles());
        if (invalid) return report(invalid);
        if (secure && passwords[0].length < 4) return report("Use at least 4 characters for your password.");
        if (secure && passwords[0] !== passwords[1]) return report("The passwords don\u2019t match.");
        show([false, false]);
      }
      if (step === 2 && !local && !session) return report("Log in, sign up or select Local Account to continue.");
      go(exit && step === 0 ? 3 : step + 1);
    }
    if (step === 0) return /* @__PURE__ */ React.createElement("main", { className: "hello-setup hello-start" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h1", { "data-no-translate": "" }, "Hello", /* @__PURE__ */ React.createElement("span", null, ".")), /* @__PURE__ */ React.createElement("label", null, /* @__PURE__ */ React.createElement("select", { "aria-label": "Language", "data-no-translate": "", value: language, onChange: (e) => setLanguage(e.target.value) }, languages.map((l) => /* @__PURE__ */ React.createElement("option", { key: l.code, value: l.code }, l.native)))), /* @__PURE__ */ React.createElement("button", { className: "hello-next", onClick: next }, "Let\u2019s GO!"), exit && /* @__PURE__ */ React.createElement("button", { className: "hello-leave", onClick: exit }, "Back to desktop")));
    return /* @__PURE__ */ React.createElement("main", { className: "hello-setup" }, /* @__PURE__ */ React.createElement("section", { className: "hello-sheet", "aria-labelledby": "hello-title", key: step }, /* @__PURE__ */ React.createElement("header", null, /* @__PURE__ */ React.createElement("h1", { id: "hello-title", ref: heading, tabIndex: -1 }, pages[step]), step !== 6 ? /* @__PURE__ */ React.createElement("nav", null, /* @__PURE__ */ React.createElement("button", { disabled: busy, className: "hello-back", onClick: () => go(exit && step === 3 ? 0 : step - 1) }, "Back"), /* @__PURE__ */ React.createElement("button", { disabled: busy, className: "hello-next", onClick: next }, "Next")) : /* @__PURE__ */ React.createElement("span", null, exit ? "Saving your preferences" : "System will restart when done")), step === 1 && /* @__PURE__ */ React.createElement("form", { className: "hello-you", onSubmit: (e) => {
      e.preventDefault();
      next();
    } }, /* @__PURE__ */ React.createElement("input", { "aria-label": "Name", autoComplete: "nickname", placeholder: "Name", maxLength: 48, value: name, onChange: (e) => setName(e.target.value) }), secure && /* @__PURE__ */ React.createElement("div", { className: "hello-pair" }, passwords.map((value, i) => /* @__PURE__ */ React.createElement("label", { key: i }, /* @__PURE__ */ React.createElement(
      "input",
      {
        type: revealed[i] ? "text" : "password",
        placeholder: i ? "Confirm" : "Password",
        "aria-label": i ? "Confirm password" : "Password",
        autoComplete: "new-password",
        value,
        onChange: (e) => setPasswords(passwords.map((p, j) => j === i ? e.target.value : p))
      }
    ), /* @__PURE__ */ React.createElement("button", { type: "button", "aria-label": (revealed[i] ? "Hide " : "Show ") + (i ? "confirmation" : "password"), "aria-pressed": revealed[i], onClick: () => show(revealed.map((p, j) => j === i ? !p : p)) }, /* @__PURE__ */ React.createElement("svg", { viewBox: "0 0 24 24", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("path", { d: "M1 12Q12 -4 23 12Q12 28 1 12Z" }), /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "5" }), revealed[i] && /* @__PURE__ */ React.createElement("path", { d: "M3 3L21 21" })))))), /* @__PURE__ */ React.createElement("div", { className: "hello-choice" }, [true, false].map((mode) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: String(mode),
        type: "button",
        "aria-pressed": secure === mode,
        onClick: () => {
          setSecure(mode);
          report("");
          if (!mode) {
            setPasswords(["", ""]);
            show([false, false]);
          }
        }
      },
      mode ? "With Password" : "Without Password"
    ))), /* @__PURE__ */ React.createElement("button", { hidden: true, type: "submit" }, "Next")), step === 2 && /* @__PURE__ */ React.createElement("div", { className: "hello-accounts" }, /* @__PURE__ */ React.createElement("div", { className: !local ? "chosen" : "" }, /* @__PURE__ */ React.createElement("button", { disabled: busy, "aria-pressed": !local, onClick: () => {
      setLocal(false);
      report("");
    } }, "Login with A-Applications", /* @__PURE__ */ React.createElement("i", null)), !local && (session ? /* @__PURE__ */ React.createElement("div", { className: "hello-connected" }, /* @__PURE__ */ React.createElement("span", { "data-no-translate": "" }, session.email), " ", /* @__PURE__ */ React.createElement("button", { onClick: () => setSession(null) }, "Change account")) : /* @__PURE__ */ React.createElement("form", { onSubmit: signIn }, /* @__PURE__ */ React.createElement("input", { name: "email", type: "email", placeholder: "Email", "aria-label": "Email", autoComplete: "username", required: true }), /* @__PURE__ */ React.createElement("input", { name: "secret", type: "password", placeholder: "Password", "aria-label": "A-Applications password", autoComplete: "current-password", required: true }), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("button", { value: "login", disabled: busy }, busy ? "Connecting\u2026" : "LOGIN!"), /* @__PURE__ */ React.createElement("button", { value: "signup", disabled: busy }, "Sign Up"))))), /* @__PURE__ */ React.createElement("div", { className: local ? "chosen" : "" }, /* @__PURE__ */ React.createElement("button", { disabled: busy, "aria-pressed": local, onClick: () => {
      setLocal(true);
      setSession(null);
      report("");
    } }, "Local Account", /* @__PURE__ */ React.createElement("i", null)))), step === 3 && /* @__PURE__ */ React.createElement("div", { className: "hello-pack", ref: picker }), step === 4 && /* @__PURE__ */ React.createElement("div", { className: "hello-options" }, engines.map((item, index) => /* @__PURE__ */ React.createElement("button", { key: item.name, "aria-pressed": engine === item.name, onClick: () => choose(item.name) }, /* @__PURE__ */ React.createElement("span", { className: "hello-engine engine-" + index, "data-no-translate": "" }, ["G", "\u2315", "\u{1F986}"][index], /* @__PURE__ */ React.createElement("img", { alt: "", src: favicon(item.domain), onError: (e) => e.target.hidden = true })), /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("b", { "data-no-translate": "" }, item.name), /* @__PURE__ */ React.createElement("small", null, item.copy)), /* @__PURE__ */ React.createElement("i", null)))), step === 5 && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "hello-nets" }, [{ ssid: virtual, secure: false, strength: 3 }, ...nearby].map((item) => /* @__PURE__ */ React.createElement("button", { key: item.ssid, disabled: busy, "aria-pressed": network === item.ssid, onClick: () => join(item) }, /* @__PURE__ */ React.createElement("span", { className: "hello-bars", "aria-hidden": "true" }, [1, 2, 3].map((n) => /* @__PURE__ */ React.createElement("i", { key: n, style: { opacity: n > (item.strength || 2) ? 0.24 : 1 } }))), /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("b", { "data-no-translate": "" }, item.ssid), /* @__PURE__ */ React.createElement("small", null, network === item.ssid ? (item.ssid === virtual && !online ? "Offline" : "Connected") + " \xB7 " : "", item.secure === false ? "No password" : "Password required")), /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true" }, "\u2192")))), /* @__PURE__ */ React.createElement("button", { className: "hello-refresh", disabled: busy, onClick: scan }, busy ? "Checking\u2026" : "Refresh")), step === 6 && /* @__PURE__ */ React.createElement("div", { className: "hello-progress" }, /* @__PURE__ */ React.createElement("progress", { "aria-label": "Setting up", value: progress, max: "100" }), /* @__PURE__ */ React.createElement("p", { "aria-live": "polite" }, exit ? progress === 100 ? "Saved" : "Saving\u2026 " + progress + "%" : progress === 100 ? "All done. Restarting\u2026" : "Installing... " + progress + "% There."), error && /* @__PURE__ */ React.createElement("button", { className: "hello-back", onClick: () => {
      advance(0);
      go(5);
    } }, "Back")), error && /* @__PURE__ */ React.createElement("div", { role: "alert" }, error)));
  };
})();
