// The desktop supplies its React instance, existing login service and locale data.
const store = localStorage;
const virtual = "A-OS Virtual";
const pages = ["Hello.", "You", "Account", "Icon pack", "Search engine", "Internet", "Setting Up"];
const search = {Google:"https://www.google.com/search?q=", Bing:"https://www.bing.com/search?q=", DuckDuckGo:"https://duckduckgo.com/?q="};
window.AOSSearchURL = query => {
  const engine = store.getItem("aos-search-engine");
  return (Object.hasOwn(search,engine) ? search[engine] : search.Google) + encodeURIComponent(query);
};

function verifyName(name, profiles) {
  if (!name || /[\x00-\x1f\\/]/.test(name) || name.toLowerCase()==="sys user") return "Choose a valid profile name.";
  if (profiles.some(p=>p.name.toLowerCase()===name.toLowerCase())) return "That profile already exists. Choose a different name.";
}

function existingProfiles() {
  // A fresh desktop seeds a temporary Person entry before the user has a name.
  const profiles=JSON.parse(store.getItem("aos-profiles") || "[]");
  return profiles.filter(p => p.name!=="Person" || p.email || p.aApplicationsEmail ||
    store.getItem("aos-profile-password-Person")!==null || store.getItem("aos-profile") || profiles.length>1);
}

function commit({name,password,language,engine,network,session,sessionKey}) {
  if (store.getItem("aos-configured")==="true") throw Error("Setup was already completed in another window. Reload A-OS.");
  const profiles=existingProfiles();
  const invalid=verifyName(name,profiles);
  if (invalid) throw Error(invalid);
  const profile={name,email:"",role:profiles.length?"standard":"administrator"};
  if (session) profile.aApplicationsEmail=session.email;
  const updates={
    "aos-language":language,"aos-search-engine":engine,"aos-network":network,
    "aos-profile":name,"aos-username":name,"aos-profiles":JSON.stringify([...profiles,profile]),
    "aos-email":"","aos-password":password,
    [window.AOS_USER_PROFILES.passwordKey(name)]:password,
    [sessionKey]:session ? JSON.stringify(session) : null,
    "aos-configured":"true"
  };
  saveSettings(updates);
}
function saveSettings(updates) {
  const write=(key,value)=>value===null?store.removeItem(key):store.setItem(key,value);
  const before=new Map();
  try {
    for (const [key,value] of Object.entries(updates)) {
      before.set(key,store.getItem(key));
      write(key,value);
      if(store.getItem(key)!==value) throw Error("Unable to save setup.");
    }
  } catch {
    for(const [key,value] of [...before].reverse()) write(key,value);
    throw Error("Couldn’t save setup. Allow site storage or free some space and try again.");
  }
}

window.AOSSetup = function Setup({React,languages,language,setLanguage,authenticate,sessionKey,engines,favicon,exit}) {
  const {useState,useEffect,useRef}=React;
  const [step,setStep]=useState(0);
  const [name,setName]=useState("");
  const [secure,setSecure]=useState(true);
  const [passwords,setPasswords]=useState(["",""]);
  const [revealed,show]=useState([false,false]);
  const [local,setLocal]=useState(false);
  const [session,setSession]=useState(null);
  const [engine,choose]=useState(()=>exit && store.getItem("aos-search-engine") || "Google");
  const [network,select]=useState(()=>exit && store.getItem("aos-network") || virtual);
  const [nearby,setNearby]=useState([]);
  const [busy,setBusy]=useState(false);
  const [error,report]=useState("");
  const [progress,advance]=useState(0);
  const [online,connected]=useState(navigator.onLine);
  const picker=useRef(null), heading=useRef(null);
  const go=page=>{report("");setStep(page);};
  useEffect(()=>{
    if(exit || step===6 || busy) return;
    const restart=()=>go(0);
    window.addEventListener("aos-show-setup",restart);
    return ()=>window.removeEventListener("aos-show-setup",restart);
  },[exit,step,busy]);
  useEffect(()=>{
    heading.current?.focus({preventScroll:true});
    if(step===3) window.AOSDeviceIcons.mountPicker(picker.current);
    if(step===5) scan();
  },[step]);
  useEffect(()=>{
    const update=()=>connected(navigator.onLine);
    window.addEventListener("online",update);
    window.addEventListener("offline",update);
    return ()=>{window.removeEventListener("online",update);window.removeEventListener("offline",update);};
  },[]);
  useEffect(()=>{
    if(step!==6) return;
    const timers=[];
    const after=(ms,fn)=>timers.push(setTimeout(fn,ms));
    after(80,()=>advance(25));
    after(520,()=>advance(60));
    after(1250,()=>{
      try {
        if(exit) saveSettings({"aos-language":language,"aos-search-engine":engine,"aos-network":network});
        else commit({name:name.trim(),password:secure?passwords[0]:"",language,engine,network,session:local?null:session,sessionKey});
        advance(100);
        after(720,exit || (()=>location.reload()));
      } catch(e) { report(e.message); }
    });
    return ()=>timers.forEach(clearTimeout);
  },[step]);

  async function scan() {
    report("");connected(navigator.onLine);
    if(!window.aosNetworkBridge?.scan) return;
    setBusy(true);
    try {
      const list=await window.aosNetworkBridge.scan();
      const seen=new Set([virtual]);
      setNearby(list.filter(item=>{
        if(!item?.ssid || seen.has(item.ssid)) return false;
        seen.add(item.ssid);return true;
      }));
    } catch { report("Couldn’t refresh nearby networks. You can continue with A-OS Virtual."); }
    finally { setBusy(false); }
  }
  async function join(item) {
    report("");
    if(item.ssid===virtual) { select(virtual);connected(navigator.onLine);return; }
    const pass=item.secure===false?"":window.prompt("Password for "+item.ssid);
    if(pass===null) return;
    setBusy(true);
    try {
      if(!await window.aosNetworkBridge.connect(item.ssid,pass)) throw Error();
      select(item.ssid);
    } catch { report("Couldn’t join the network. Check your password and try again."); }
    finally {setBusy(false);}
  }
  async function signIn(event) {
    event.preventDefault();
    const form=event.currentTarget;
    const signup=event.nativeEvent.submitter?.value==="signup";
    const {email,secret}=form.elements;
    if(signup && secret.value.length<6) return report("Use at least 6 characters for your A-Applications password.");
    setBusy(true);report("");
    try {
      const account=await authenticate(signup?"signup":"login",email.value.trim(),secret.value,false);
      setSession(account);
    } catch(e) { report(e.message || "Couldn’t sign in. Try again or choose Local Account."); }
    finally {setBusy(false);}
  }
  function next() {
    if(busy) return;
    if(step===1) {
      const invalid=verifyName(name.trim(),existingProfiles());
      if(invalid) return report(invalid);
      if(secure && passwords[0].length<4) return report("Use at least 4 characters for your password.");
      if(secure && passwords[0]!==passwords[1]) return report("The passwords don’t match.");
      show([false,false]);
    }
    if(step===2 && !local && !session) return report("Log in, sign up or select Local Account to continue.");
    go(exit && step===0 ? 3 : step+1);
  }
  if(step===0) return <main className="hello-setup hello-start">
    <div>
      <h1 data-no-translate="">Hello<span>.</span></h1>
      <label><select aria-label="Language" data-no-translate="" value={language} onChange={e=>setLanguage(e.target.value)}>
        {languages.map(l=><option key={l.code} value={l.code}>{l.native}</option>)}
      </select></label>
      <button className="hello-next" onClick={next}>Let’s GO!</button>
      {exit && <button className="hello-leave" onClick={exit}>Back to desktop</button>}
    </div>
  </main>;

  return <main className="hello-setup">
    <section className="hello-sheet" aria-labelledby="hello-title" key={step}>
      <header>
        <h1 id="hello-title" ref={heading} tabIndex={-1}>{pages[step]}</h1>
        {step!==6 ? <nav>
          <button disabled={busy} className="hello-back" onClick={()=>go(exit && step===3 ? 0 : step-1)}>Back</button>
          <button disabled={busy} className="hello-next" onClick={next}>Next</button>
        </nav> : <span>{exit?"Saving your preferences":"System will restart when done"}</span>}
      </header>
      {step===1 && <form className="hello-you" onSubmit={e=>{e.preventDefault();next();}}>
        <input aria-label="Name" autoComplete="nickname" placeholder="Name" maxLength={48} value={name} onChange={e=>setName(e.target.value)}/>
        {secure && <div className="hello-pair">{passwords.map((value,i)=>
          <label key={i}>
            <input type={revealed[i]?"text":"password"} placeholder={i?"Confirm":"Password"} aria-label={i?"Confirm password":"Password"} autoComplete="new-password"
              value={value} onChange={e=>setPasswords(passwords.map((p,j)=>j===i?e.target.value:p))}/>
            <button type="button" aria-label={(revealed[i]?"Hide ":"Show ")+(i?"confirmation":"password")} aria-pressed={revealed[i]} onClick={()=>show(revealed.map((p,j)=>j===i?!p:p))}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1 12Q12 -4 23 12Q12 28 1 12Z"/><circle cx="12" cy="12" r="5"/>{revealed[i]&&<path d="M3 3L21 21"/>}</svg>
            </button>
          </label>)}</div>}
        <div className="hello-choice">{[true,false].map(mode=><button key={String(mode)} type="button" aria-pressed={secure===mode}
          onClick={()=>{setSecure(mode);report("");if(!mode){setPasswords(["",""]);show([false,false]);}}}>{mode?"With Password":"Without Password"}</button>)}</div>
        <button hidden type="submit">Next</button>
      </form>}
      {step===2 && <div className="hello-accounts">
        <div className={!local?"chosen":""}>
          <button disabled={busy} aria-pressed={!local} onClick={()=>{setLocal(false);report("");}}>Login with A-Applications<i/></button>
          {!local && (session ? <div className="hello-connected"><span data-no-translate="">{session.email}</span> <button onClick={()=>setSession(null)}>Change account</button></div> :
            <form onSubmit={signIn}>
              <input name="email" type="email" placeholder="Email" aria-label="Email" autoComplete="username" required/>
              <input name="secret" type="password" placeholder="Password" aria-label="A-Applications password" autoComplete="current-password" required/>
              <div><button value="login" disabled={busy}>{busy?"Connecting…":"LOGIN!"}</button><button value="signup" disabled={busy}>Sign Up</button></div>
            </form>)}
        </div>
        <div className={local?"chosen":""}><button disabled={busy} aria-pressed={local} onClick={()=>{setLocal(true);setSession(null);report("");}}>Local Account<i/></button></div>
      </div>}
      {step===3 && <div className="hello-pack" ref={picker}/>}
      {step===4 && <div className="hello-options">{engines.map((item,index)=>
        <button key={item.name} aria-pressed={engine===item.name} onClick={()=>choose(item.name)}>
          <span className={"hello-engine engine-"+index} data-no-translate="">{["G","⌕","🦆"][index]}<img alt="" src={favicon(item.domain)} onError={e=>e.target.hidden=true}/></span>
          <span><b data-no-translate="">{item.name}</b><small>{item.copy}</small></span><i/>
        </button>)}</div>}
      {step===5 && <React.Fragment>
        <div className="hello-nets">{[{ssid:virtual,secure:false,strength:3},...nearby].map(item=>
          <button key={item.ssid} disabled={busy} aria-pressed={network===item.ssid} onClick={()=>join(item)}>
            <span className="hello-bars" aria-hidden="true">{[1,2,3].map(n=><i key={n} style={{opacity:n>(item.strength||2) ? .24 : 1}}/>)}</span>
            <span><b data-no-translate="">{item.ssid}</b><small>{network===item.ssid?(item.ssid===virtual&&!online?"Offline":"Connected")+" · ":""}{item.secure===false?"No password":"Password required"}</small></span>
            <span aria-hidden="true">→</span>
          </button>)}</div>
        <button className="hello-refresh" disabled={busy} onClick={scan}>{busy?"Checking…":"Refresh"}</button>
      </React.Fragment>}
      {step===6 && <div className="hello-progress">
        <progress aria-label="Setting up" value={progress} max="100"/>
        <p aria-live="polite">{exit?(progress===100?"Saved":"Saving… "+progress+"%"):progress===100?"All done. Restarting…":"Installing... "+progress+"% There."}</p>
        {error && <button className="hello-back" onClick={()=>{advance(0);go(5);}}>Back</button>}
      </div>}
      {error && <div role="alert">{error}</div>}
    </section>
  </main>;
};
