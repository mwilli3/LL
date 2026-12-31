import { useState } from "react";
import { subscribe } from "./subscribe.js";

/**
 * EmailGate — styled hard gate for the free apps.
 * On submit, subscribes the email to the configured Klaviyo list (single
 * opt-in honors the list's setting) with a per-app source tag, persists
 * capture in localStorage, then calls onCaptured() so the app mounts.
 *
 * Klaviyo public company_id comes from VITE_KLAVIYO_PUBLIC_KEY (build-time).
 * If unset, the gate silently grants access (no subscription) so the app is
 * never blocked by a config gap.
 */

const B = {
  bg: "#FAF6F2", tx: "#3A2018", txm: "#6B5B52", txl: "#766459", ln: "#8C7766",
  wh: "#FFFFFF", pri: "#A84A30",
};
const F = "'Outfit', sans-serif";
const H = "'Cormorant Garamond', serif";

const STORAGE_KEY = (source) => `larice_email_${source}`;

export function hasEmail(source) {
  try { return !!localStorage.getItem(STORAGE_KEY(source)); } catch { return false; }
}

export default function EmailGate({ listId, source, accent = "#3A2018", title, subtitle, onCaptured }) {
  const [email, setEmail] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    const e = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) { setErr("Please enter a valid email address."); return; }
    setLoading(true); setErr("");
    const result = await subscribe({ email: e, listId, source });
    // A missing key is our config gap, not the visitor's problem: let them in.
    if (result.ok || !result.configured) {
      try { localStorage.setItem(STORAGE_KEY(source), e); } catch {}
      onCaptured(e);
      return;
    }
    setLoading(false);
    setErr(result.status === 400
      ? "That email didn’t go through. Please check it and try again."
      : "We couldn’t save your email. Please check your connection and try again.");
  };

  return (
    <div style={{fontFamily:F,background:B.bg,color:B.tx,minHeight:"100vh",WebkitFontSmoothing:"antialiased"}}>
      <div style={{maxWidth:500,margin:"0 auto",padding:"72px 24px 56px"}}>
        <div style={{textAlign:"center",marginBottom:36}}>
          <h1 style={{fontFamily:H,fontSize:"clamp(34px,9vw,46px)",fontWeight:600,lineHeight:1,letterSpacing:-.5,marginBottom:14}}>{title}</h1>
          <p style={{fontSize:14,color:B.txm,lineHeight:1.7,maxWidth:360,margin:"0 auto"}}>{subtitle}</p>
        </div>
        <form noValidate onSubmit={ev => { ev.preventDefault(); submit(); }} style={{background:B.wh,padding:"28px 24px",borderRadius:12,border:`1px solid ${accent}20`}}>
          <label htmlFor="gate-email" style={{display:"block",fontSize:13,fontWeight:600,color:B.txm}}>Email address</label>
          <input id="gate-email" name="email" type="email" autoComplete="email" inputMode="email" required
            aria-invalid={!!err} aria-describedby={err ? "gate-err" : undefined} value={email}
            onChange={ev => { setEmail(ev.target.value); setErr(""); }}
            placeholder="you@email.com"
            style={{width:"100%",padding:"14px 0 12px",fontSize:16,fontFamily:F,border:"none",borderBottom:`2px solid ${err?B.pri:B.ln}`,background:"transparent",color:B.tx,outline:"none",boxSizing:"border-box"}}
            onFocus={ev => { if (!err) ev.target.style.borderBottomColor = accent; }}
            onBlur={ev => { if (!err) ev.target.style.borderBottomColor = B.ln; }}
          />
          {err && <p id="gate-err" role="alert" style={{fontSize:12,color:B.pri,marginTop:8,fontWeight:500,lineHeight:1.5}}>{err}</p>}
          <button type="submit" disabled={loading}
            style={{width:"100%",marginTop:22,padding:"15px 0",fontSize:14,fontWeight:600,fontFamily:F,color:B.wh,background:loading?B.txl:accent,border:"none",borderRadius:8,cursor:loading?"default":"pointer",letterSpacing:1,textTransform:"uppercase",transition:"background .2s"}}>
            {loading ? "Subscribing…" : "Continue"}
          </button>
          <p style={{fontSize:11,color:B.txl,marginTop:14,textAlign:"center",lineHeight:1.5}}>
            Unsubscribe anytime. We never share your email.
          </p>
        </form>
      </div>
    </div>
  );
}
