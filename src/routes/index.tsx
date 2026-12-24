import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, BriefcaseBusiness, Check, Database, Eye, EyeOff, Layers, LockKeyhole, Mail, Network, Settings2, ShieldCheck, X } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { profiles, toggleProfile, validateLogin, type Profile } from "@/lib/personas";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "BANKX | Sign in" },
    { name: "description", content: "One bank. Connected knowledge. Sign in to BANKX with your Business, Operations, Data, and Technology persona." },
    { property: "og:title", content: "BANKX | Connected intelligence" },
    { property: "og:description", content: "Access your banking intelligence workspace with a connected persona." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const profileIcons = { Business: BriefcaseBusiness, Operations: Settings2, Data: Database, Technology: Layers };
const nodes = [[78,154],[298,99],[518,220],[850,176],[232,352],[453,464],[916,531],[629,619],[122,576]];

function BrandPanel() {
  return <section className="brand-panel" aria-label="BANKX connected intelligence">
    <svg className="network-art" viewBox="0 0 992 768" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d="M78 154 298 99 518 220 850 176 700 363 916 531 629 619 453 464 232 352 78 154 M122 576 232 352 453 464 700 363 518 220" />
      {nodes.map(([x,y], i) => <g key={i}><circle className="node-halo" cx={x} cy={y} r="16"/><circle className="node-core" cx={x} cy={y} r="4"/></g>)}
    </svg>
    <div className="brand-logo"><span className="logo-mark"><svg viewBox="0 0 40 40" aria-hidden="true"><path className="cube-top" d="m20 5 16 9-16 9L4 14Z"/><path className="cube-left" d="m4 14 16 9v17L4 31Z"/><path className="cube-right" d="m20 23 16-9v17l-16 9Z"/></svg></span><div><div className="brand-name">BANK<span>X</span></div><div className="brand-tagline">CONNECTED INTELLIGENCE</div></div></div>
    <div className="brand-message"><div className="intelligence-badge"><Network size={17}/> Banking intelligence</div><h1>One bank. <span>Connected<br className="wide-break"/> knowledge.</span></h1><p>Domains, applications and evidence in one view.</p></div>
    <footer className="brand-footer">© BANKX · Internal use only</footer>
  </section>;
}

function Index() {
  const [selected, setSelected] = useState<Profile[]>([]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [recoveryOpen, setRecoveryOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("");
    const validation = validateLogin(selected, username, password);
    setError(validation ?? "");
    if (!validation) setNotice(`Your ${selected.join(" + ")} persona is ready. This is a login interface preview; no credentials were sent and no account was signed in.`);
  }

  return <main className="login-layout"><BrandPanel/><section className="login-panel" aria-label="Sign in">
    <div className="login-card">
      <header className="login-heading"><h2>Welcome back</h2><p>Sign in to BANKX.</p></header>
      <form onSubmit={submit} noValidate>
        <fieldset className="persona-fieldset"><legend>Your persona <span>Select one or more profiles</span></legend>
          <div className="profile-grid">{profiles.map(profile => {
            const Icon = profileIcons[profile]; const active = selected.includes(profile);
            return <label className={`profile-option${active ? " selected" : ""}`} key={profile}>
              <input type="checkbox" checked={active} onChange={() => {setSelected(toggleProfile(selected, profile)); setError(""); setNotice("");}} aria-label={profile}/>
              <Icon size={20} strokeWidth={1.7}/><span>{profile}</span><span className="profile-check">{active && <Check size={11} strokeWidth={3}/>}</span>
            </label>;
          })}</div>
          <div className="persona-summary" aria-live="polite"><span className="summary-dot"/>{selected.length ? <><strong>{selected.join(" + ")}</strong><span> persona</span></> : "One workspace. A persona that fits your role."}</div>
        </fieldset>
        <div className="form-field"><label htmlFor="username">Username or work email</label><div className="input-shell"><Mail size={21}/><input id="username" name="username" autoComplete="username" placeholder="you@bankx.com" value={username} onChange={e => { setUsername(e.target.value); setError(""); }} aria-invalid={!!error} /></div></div>
        <div className="form-field password-field"><div className="field-label-row"><label htmlFor="password">Password</label><button type="button" className="text-button" onClick={() => setRecoveryOpen(true)}>Forgot password?</button></div><div className="input-shell"><LockKeyhole size={21}/><input id="password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Enter your password" value={password} onChange={e => {setPassword(e.target.value); setError("");}} aria-invalid={!!error}/><button className="visibility-button" type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={21}/> : <Eye size={21}/>}</button></div></div>
        <label className="remember-option"><input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)}/><span className="remember-check">{remember && <Check size={15} strokeWidth={3}/>}</span><span>Remember me on this device</span></label>
        {error && <p className="form-error" role="alert">{error}</p>}
        {notice && <div className="setup-notice" role="status"><ShieldCheck size={20}/><p>{notice}</p><button type="button" aria-label="Dismiss sign-in message" onClick={() => setNotice("")}><X size={16}/></button></div>}
        <button type="submit" className="sign-in-button" disabled={!ready}>Sign in <ArrowRight size={20}/></button>
      </form>
      <div className="security-note"><ShieldCheck size={14}/><span>Secure access. Connected intelligence.</span></div>
    </div>
    <p className="access-note">Persona-based access · For authorized BANKX users</p>
    <Dialog open={recoveryOpen} onOpenChange={setRecoveryOpen}><DialogContent className="recovery-dialog"><DialogHeader><DialogTitle>Recover your BANKX access</DialogTitle><DialogDescription>Password recovery needs your organization’s identity provider. Contact your BANKX administrator to reset your credentials. No reset email has been sent.</DialogDescription></DialogHeader><button type="button" className="sign-in-button" onClick={() => setRecoveryOpen(false)}>Back to sign in <ArrowRight size={18}/></button></DialogContent></Dialog>
  </section></main>;
}
