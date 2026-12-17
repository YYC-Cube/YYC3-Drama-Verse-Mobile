import { useState, useEffect, useRef } from "react";
import {
  Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Settings, Maximize,
  Search, Bell, Heart, Bookmark, Share2, Download, ChevronRight, ChevronLeft,
  ChevronDown, ChevronUp, Star, Eye, Users, MessageCircle, Send, Gift,
  Home, Compass, Radio, List, User, ArrowLeft, X, Check, Lock, Crown,
  Zap, Shield, Globe, Moon, Sun, Trash2, Edit3, Camera, Phone, Mail,
  Key, LogOut, RefreshCw, Wifi, WifiOff, AlertTriangle, Clock, Plus,
  Mic, Filter, Grid, MoreVertical, ThumbsUp, Flag, Info, PlayCircle,
  PauseCircle, Repeat, Shuffle, Subtitles, Gauge, Lightbulb, HardDrive,
  Upload, CheckCircle, XCircle, AlertCircle, Loader, Tv, Sparkles,
  TrendingUp, Award, Flame, Clapperboard
} from "lucide-react";

const C = {
  bg: "#080808",
  surface: "#141414",
  surface2: "#1e1e1e",
  surface3: "#252525",
  border: "rgba(255,255,255,0.08)",
  primary: "#e8175d",
  primaryDark: "#b8124a",
  primaryLight: "#ff3b7a",
  accent: "#7c3aed",
  accentLight: "#9d6ef5",
  grad: "linear-gradient(135deg, #e8175d 0%, #7c3aed 100%)",
  gradSoft: "linear-gradient(135deg, rgba(232,23,93,0.15) 0%, rgba(124,58,237,0.15) 100%)",
  white: "#f5f5f5",
  gray: "#888888",
  grayLight: "#aaaaaa",
  grayDark: "#444444",
  gold: "#f59e0b",
  green: "#10b981",
  red: "#ef4444",
};

const SCREENS = [
  "Splash", "Onboard1", "Onboard2", "Onboard3",
  "Welcome", "Login", "SignUp", "OTP", "ForgotPwd", "ResetPwd",
  "SubLanding", "SubPlans", "Payment", "PaySuccess", "PayFail",
  "Home", "Search", "SearchResults", "Categories", "GenreDetail",
  "DramaDetail", "Episodes", "Player", "ResumePopup", "NextEpPopup",
  "PlayError", "NoInternet",
  "LiveHome", "LivePlayer", "LiveEnded",
  "Watchlist", "Profile", "EditProfile", "Notifications", "Language", "Settings",
  "AccountSettings", "PrivacySettings", "SecuritySettings", "AppPrefs", "ThemeSettings",
  "Downloads", "DownloadProgress", "StorageMgmt",
  "Comments", "Reviews", "ShareScreen", "InviteFriends",
  "Recommendations", "ContinueWatchingDash",
  "PremiumLocked", "UpgradeMembership",
  "EmptyWatchlist", "EmptyDownloads", "NoSearchResults", "NoNotifications",
  "SessionExpired", "AccountBlocked", "ServerError", "Maintenance",
  "DesignSystem",
];

const SCREEN_LABELS: Record<string, string> = {
  Splash: "1. Splash", Onboard1: "2. Onboard 1", Onboard2: "3. Onboard 2", Onboard3: "4. Onboard 3",
  Welcome: "5. Welcome", Login: "6. Login", SignUp: "7. Sign Up", OTP: "8. OTP", ForgotPwd: "9. Forgot Pwd", ResetPwd: "10. Reset Pwd",
  SubLanding: "11. Sub Landing", SubPlans: "12. Sub Plans", Payment: "13. Payment", PaySuccess: "14. Pay Success", PayFail: "15. Pay Fail",
  Home: "16. Home", Search: "17. Search", SearchResults: "18. Search Results", Categories: "19. Categories", GenreDetail: "20. Genre Detail",
  DramaDetail: "21. Drama Detail", Episodes: "22. Episodes", Player: "23. Player", ResumePopup: "24. Resume Popup", NextEpPopup: "25. Next Ep",
  PlayError: "26. Play Error", NoInternet: "27. No Internet",
  LiveHome: "28. Live Home", LivePlayer: "29. Live Player", LiveEnded: "30. Live Ended",
  Watchlist: "31. Watchlist", Profile: "32. Profile", EditProfile: "33. Edit Profile", Notifications: "34. Notifications", Language: "35. Language", Settings: "36. Settings",
  AccountSettings: "37. Account", PrivacySettings: "38. Privacy", SecuritySettings: "39. Security", AppPrefs: "40. App Prefs", ThemeSettings: "41. Theme",
  Downloads: "42. Downloads", DownloadProgress: "43. DL Progress", StorageMgmt: "44. Storage",
  Comments: "45. Comments", Reviews: "46. Reviews", ShareScreen: "47. Share", InviteFriends: "48. Invite",
  Recommendations: "49. Recommendations", ContinueWatchingDash: "50. CW Dashboard",
  PremiumLocked: "51. Premium Locked", UpgradeMembership: "52. Upgrade",
  EmptyWatchlist: "53. Empty Watchlist", EmptyDownloads: "54. Empty DL", NoSearchResults: "55. No Results", NoNotifications: "56. No Notifs",
  SessionExpired: "57. Session Expired", AccountBlocked: "58. Blocked", ServerError: "59. Server Error", Maintenance: "60. Maintenance",
  DesignSystem: "Design System",
};

const GROUPS: { label: string; screens: string[] }[] = [
  { label: "Splash & Onboarding", screens: ["Splash","Onboard1","Onboard2","Onboard3"] },
  { label: "Auth", screens: ["Welcome","Login","SignUp","OTP","ForgotPwd","ResetPwd"] },
  { label: "Subscription", screens: ["SubLanding","SubPlans","Payment","PaySuccess","PayFail"] },
  { label: "Home & Browse", screens: ["Home","Search","SearchResults","Categories","GenreDetail"] },
  { label: "Content", screens: ["DramaDetail","Episodes","Player","ResumePopup","NextEpPopup","PlayError","NoInternet"] },
  { label: "Live", screens: ["LiveHome","LivePlayer","LiveEnded"] },
  { label: "Profile & Settings", screens: ["Watchlist","Profile","EditProfile","Notifications","Language","Settings","AccountSettings","PrivacySettings","SecuritySettings","AppPrefs","ThemeSettings"] },
  { label: "Downloads", screens: ["Downloads","DownloadProgress","StorageMgmt"] },
  { label: "Social", screens: ["Comments","Reviews","ShareScreen","InviteFriends"] },
  { label: "Discovery", screens: ["Recommendations","ContinueWatchingDash"] },
  { label: "Premium", screens: ["PremiumLocked","UpgradeMembership"] },
  { label: "Empty States", screens: ["EmptyWatchlist","EmptyDownloads","NoSearchResults","NoNotifications"] },
  { label: "Error States", screens: ["SessionExpired","AccountBlocked","ServerError","Maintenance"] },
  { label: "Design System", screens: ["DesignSystem"] },
];

const dramas = [
  { id:1, title:"Shattered Vows", genre:"Romance", rating:4.8, eps:48, img:"photo-1536440136628-849c177e76a1", tag:"HOT" },
  { id:2, title:"Dark Obsession", genre:"Thriller", rating:4.7, eps:36, img:"photo-1541701494587-cb58502866ab", tag:"NEW" },
  { id:3, title:"CEO's Secret Bride", genre:"Romance", rating:4.9, eps:60, img:"photo-1500462918059-b1a0cb512f1d", tag:"TOP" },
  { id:4, title:"Midnight Revenge", genre:"Action", rating:4.6, eps:24, img:"photo-1489599849927-2ee91cede3ba", tag:"" },
  { id:5, title:"Forbidden Love", genre:"Romance", rating:4.8, eps:52, img:"photo-1526374965328-7f61d4dc18c5", tag:"HOT" },
  { id:6, title:"Ghost of You", genre:"Horror", rating:4.5, eps:18, img:"photo-1478720568477-152d9b164e26", tag:"NEW" },
  { id:7, title:"Billionaire's Trap", genre:"Comedy", rating:4.7, eps:30, img:"photo-1574267432553-4b4628081c31", tag:"" },
  { id:8, title:"Blood Pact", genre:"Thriller", rating:4.6, eps:22, img:"photo-1551816230-ef5deaed4a26", tag:"TOP" },
];

const imgUrl = (id: string, w=400, h=600) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format`;

/* ---- Reusable atoms ---- */
const Btn = ({ children, style="primary", className="", onClick }: any) => {
  const base = "rounded-2xl font-semibold transition-all active:scale-95 flex items-center justify-center gap-2 px-5 py-3 text-sm";
  const styles: any = {
    primary: `text-white` ,
    outline: "border border-white/20 text-white bg-white/5 hover:bg-white/10",
    ghost: "text-white/70 hover:text-white",
    danger: "bg-red-500/20 text-red-400 border border-red-500/30",
  };
  return (
    <button
      onClick={onClick}
      className={`${base} ${styles[style]} ${className}`}
      style={style === "primary" ? { background: C.grad } : {}}
    >{children}</button>
  );
};

const Input = ({ label, type="text", placeholder="", icon: Icon }: any) => (
  <div className="flex flex-col gap-1.5 w-full">
    {label && <label className="text-xs font-semibold uppercase tracking-widest" style={{color:C.gray}}>{label}</label>}
    <div className="flex items-center gap-3 rounded-2xl px-4 py-3.5 border" style={{background:C.surface2, borderColor:C.border}}>
      {Icon && <Icon size={16} color={C.gray} />}
      <input type={type} placeholder={placeholder} className="bg-transparent outline-none flex-1 text-sm placeholder:text-gray-600" style={{color:C.white}} />
    </div>
  </div>
);

const Tag = ({ children, color="primary" }: any) => {
  const colors: any = { primary: {bg:"rgba(232,23,93,0.15)",color:C.primary}, accent: {bg:"rgba(124,58,237,0.15)",color:C.accentLight}, gold: {bg:"rgba(245,158,11,0.15)",color:C.gold}, green: {bg:"rgba(16,185,129,0.15)",color:C.green} };
  const c = colors[color] || colors.primary;
  return <span className="text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wide" style={{background:c.bg,color:c.color}}>{children}</span>;
};

const Avatar = ({ size=32, src="" }: any) => (
  <div className="rounded-full overflow-hidden flex-shrink-0" style={{width:size,height:size,background:C.grad}}>
    {src ? <img src={src} className="w-full h-full object-cover" alt="avatar"/> : <div className="w-full h-full flex items-center justify-center text-white font-bold text-xs">S</div>}
  </div>
);

const StarRow = ({ rating }: any) => (
  <div className="flex items-center gap-1">
    {[1,2,3,4,5].map(i => <Star key={i} size={10} fill={i<=Math.round(rating)?C.gold:"none"} color={i<=Math.round(rating)?C.gold:C.grayDark}/>)}
    <span className="text-xs ml-1" style={{color:C.gray}}>{rating}</span>
  </div>
);

const BottomNav = ({ active, onNav }: any) => {
  const items = [
    { id:"Home", icon:Home, label:"Home" },
    { id:"Search", icon:Search, label:"Search" },
    { id:"LiveHome", icon:Radio, label:"Live" },
    { id:"Watchlist", icon:Bookmark, label:"Watchlist" },
    { id:"Profile", icon:User, label:"Profile" },
  ];
  return (
    <div className="flex items-center justify-around px-2 py-2 border-t" style={{background:C.surface, borderColor:C.border}}>
      {items.map(({id,icon:Icon,label}) => {
        const isActive = active===id;
        return (
          <button key={id} onClick={()=>onNav(id)} className="flex flex-col items-center gap-1 flex-1 py-1 transition-all">
            {id==="LiveHome" ? (
              <div className="relative">
                <Icon size={20} color={isActive?C.primary:C.gray}/>
                {isActive && <span className="absolute -top-0.5 -right-1 w-2 h-2 rounded-full animate-pulse" style={{background:C.primary}}/>}
              </div>
            ) : <Icon size={20} color={isActive?C.primary:C.gray}/>}
            <span className="text-[10px] font-semibold" style={{color:isActive?C.primary:C.gray}}>{label}</span>
          </button>
        );
      })}
    </div>
  );
};

const TopBar = ({ title, onBack, onNav, right }: any) => (
  <div className="flex items-center justify-between px-4 py-3 sticky top-0 z-10" style={{background:C.bg}}>
    {onBack ? (
      <button onClick={onBack} className="w-8 h-8 rounded-full flex items-center justify-center" style={{background:C.surface2}}>
        <ArrowLeft size={18} color={C.white}/>
      </button>
    ) : <div className="w-8"/>}
    <span className="font-bold text-base" style={{color:C.white}}>{title}</span>
    <div className="flex items-center gap-2">{right || <div className="w-8"/>}</div>
  </div>
);

const DramaCard = ({ drama, size="md", onPress }: any) => {
  const sizes: any = { sm:{w:"120px",h:"160px"}, md:{w:"150px",h:"200px"}, lg:{w:"180px",h:"240px"} };
  const s = sizes[size];
  return (
    <div className="flex-shrink-0 rounded-2xl overflow-hidden relative cursor-pointer active:scale-95 transition-all" style={{width:s.w,height:s.h,background:C.surface}} onClick={onPress}>
      <img src={imgUrl(drama.img)} className="w-full h-full object-cover" alt={drama.title}/>
      <div className="absolute inset-0" style={{background:"linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 60%)"}}/>
      {drama.tag && <div className="absolute top-2 left-2"><Tag>{drama.tag}</Tag></div>}
      <div className="absolute bottom-2 left-2 right-2">
        <p className="text-xs font-bold leading-tight" style={{color:C.white}}>{drama.title}</p>
        <p className="text-[10px] mt-0.5" style={{color:C.gray}}>{drama.eps} eps</p>
      </div>
    </div>
  );
};

const Section = ({ title, children, onSeeAll }: any) => (
  <div className="mb-6">
    <div className="flex items-center justify-between px-4 mb-3">
      <h3 className="font-bold text-base" style={{color:C.white}}>{title}</h3>
      <button onClick={onSeeAll} className="text-xs font-semibold" style={{color:C.primary}}>See All</button>
    </div>
    <div className="flex gap-3 overflow-x-auto px-4 pb-1" style={{scrollbarWidth:"none"}}>{children}</div>
  </div>
);

const Skeleton = ({ w="100%", h="16px", rounded="8px" }: any) => (
  <div className="animate-pulse" style={{width:w,height:h,borderRadius:rounded,background:`linear-gradient(90deg, ${C.surface2} 25%, ${C.surface3} 50%, ${C.surface2} 75%)`,backgroundSize:"200% 100%"}}/>
);

/* ---- SCREENS ---- */

function SplashScreen({ onNav }: any) {
  const [progress, setProgress] = useState(0);
  const navigated = useRef(false);
  useEffect(() => {
    const t = setInterval(()=>setProgress(p => p >= 100 ? 100 : p + 2), 40);
    return () => clearInterval(t);
  }, []);
  useEffect(()=>{
    if (progress >= 100 && !navigated.current) {
      navigated.current = true;
      const timer = setTimeout(()=>onNav("Onboard1"), 300);
      return () => clearTimeout(timer);
    }
  }, [progress]);
  return (
    <div className="flex flex-col items-center justify-center h-full relative overflow-hidden" style={{background:"#050505"}}>
      <div className="absolute inset-0" style={{background:"radial-gradient(ellipse at center, rgba(232,23,93,0.12) 0%, rgba(124,58,237,0.08) 50%, transparent 70%)"}}/>
      <div className="relative z-10 flex flex-col items-center gap-6">
        <div className="w-24 h-24 rounded-3xl flex items-center justify-center shadow-2xl" style={{background:C.grad}}>
          <Clapperboard size={42} color="white"/>
        </div>
        <div className="text-center">
          <h1 className="text-4xl font-black tracking-tight" style={{fontFamily:"'Playfair Display',serif",color:C.white}}>Drama<span style={{color:C.primary}}>Verse</span></h1>
          <p className="text-sm mt-2 font-medium" style={{color:C.gray}}>Your Stage. Every Story.</p>
        </div>
        <div className="w-48 h-1 rounded-full mt-8 overflow-hidden" style={{background:C.surface3}}>
          <div className="h-full rounded-full transition-all duration-75" style={{width:`${progress}%`,background:C.grad}}/>
        </div>
        <p className="text-xs" style={{color:C.grayDark}}>Loading experience...</p>
      </div>
    </div>
  );
}

const onboardData = [
  { title:"Discover Premium Stories", sub:"Thousands of exclusive micro dramas crafted by world-class directors. Binge-watch in minutes, not hours.", img:"photo-1536440136628-849c177e76a1", accent:"#e8175d" },
  { title:"Watch Anywhere, Anytime", sub:"Seamlessly continue your drama across all your devices. Your story never pauses when life gets busy.", img:"photo-1489599849927-2ee91cede3ba", accent:"#7c3aed" },
  { title:"Made Just For You", sub:"Our AI learns your taste and serves personalized drama picks that keep you hooked episode after episode.", img:"photo-1526374965328-7f61d4dc18c5", accent:"#e8175d" },
];

function OnboardScreen({ idx, onNext, onSkip }: any) {
  const d = onboardData[idx];
  const isLast = idx===2;
  return (
    <div className="flex flex-col h-full relative" style={{background:C.bg}}>
      <div className="relative h-72 overflow-hidden">
        <img src={imgUrl(d.img,400,400)} className="w-full h-full object-cover" alt=""/>
        <div className="absolute inset-0" style={{background:`linear-gradient(to bottom, transparent 40%, ${C.bg} 100%)`}}/>
        <button onClick={onSkip} className="absolute top-4 right-4 text-xs font-semibold px-3 py-1.5 rounded-full" style={{background:"rgba(0,0,0,0.5)",color:C.grayLight}}>Skip</button>
      </div>
      <div className="flex-1 flex flex-col px-6 pt-4 pb-8">
        <div className="flex gap-1.5 mb-6">
          {[0,1,2].map(i=><div key={i} className="h-1 rounded-full flex-1 transition-all" style={{background:i===idx?d.accent:C.surface3}}/>)}
        </div>
        <h2 className="text-2xl font-black leading-tight mb-3" style={{color:C.white,fontFamily:"'Playfair Display',serif"}}>{d.title}</h2>
        <p className="text-sm leading-relaxed mb-8" style={{color:C.gray}}>{d.sub}</p>
        <div className="mt-auto">
          <Btn className="w-full py-4 text-base" onClick={onNext}>{isLast?"Get Started →":"Next →"}</Btn>
        </div>
      </div>
    </div>
  );
}

function WelcomeScreen({ onNav }: any) {
  return (
    <div className="flex flex-col h-full relative" style={{background:C.bg}}>
      <div className="relative h-72 overflow-hidden">
        <img src={imgUrl("photo-1500462918059-b1a0cb512f1d",400,400)} className="w-full h-full object-cover" alt=""/>
        <div className="absolute inset-0" style={{background:`linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, ${C.bg} 100%)`}}/>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-black" style={{fontFamily:"'Playfair Display',serif",color:C.white}}>Drama<span style={{color:C.primary}}>Verse</span></h1>
            <p className="text-sm mt-1" style={{color:"rgba(255,255,255,0.7)"}}>Premium Short Drama Streaming</p>
          </div>
        </div>
      </div>
      <div className="flex-1 flex flex-col px-6 py-8 gap-4">
        <Btn className="w-full py-4" onClick={()=>onNav("Login")}>Login to Account</Btn>
        <Btn style="outline" className="w-full py-4" onClick={()=>onNav("SignUp")}>Create Account</Btn>
        <button onClick={()=>onNav("Home")} className="text-center text-sm py-2" style={{color:C.gray}}>Continue as Guest →</button>
        <div className="mt-4 text-center">
          <p className="text-xs" style={{color:C.grayDark}}>By continuing you agree to our <span style={{color:C.primary}}>Terms</span> &amp; <span style={{color:C.primary}}>Privacy Policy</span></p>
        </div>
      </div>
    </div>
  );
}

function LoginScreen({ onNav }: any) {
  return (
    <div className="flex flex-col h-full overflow-y-auto" style={{background:C.bg}}>
      <TopBar title="Sign In" onBack={()=>onNav("Welcome")}/>
      <div className="flex flex-col px-6 py-4 gap-4">
        <div className="text-center mb-2">
          <h2 className="text-xl font-black" style={{color:C.white}}>Welcome Back</h2>
          <p className="text-sm mt-1" style={{color:C.gray}}>Continue watching your stories</p>
        </div>
        <Input label="Email" type="email" placeholder="you@example.com" icon={Mail}/>
        <Input label="Password" type="password" placeholder="••••••••" icon={Key}/>
        <div className="flex justify-end"><button className="text-xs font-semibold" style={{color:C.primary}} onClick={()=>onNav("ForgotPwd")}>Forgot Password?</button></div>
        <Btn className="w-full py-4 mt-2" onClick={()=>onNav("SubLanding")}>Continue</Btn>
        <div className="flex items-center gap-3 my-2"><div className="flex-1 h-px" style={{background:C.border}}/><span className="text-xs" style={{color:C.gray}}>or</span><div className="flex-1 h-px" style={{background:C.border}}/></div>
        <div className="flex gap-3">
          <button className="flex-1 flex items-center justify-center gap-2 rounded-2xl py-3.5 border text-sm font-semibold" style={{background:C.surface2,borderColor:C.border,color:C.white}}>
            <span className="text-base">G</span> Google
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 rounded-2xl py-3.5 border text-sm font-semibold" style={{background:C.surface2,borderColor:C.border,color:C.white}}>
            <span className="text-base">🍎</span> Apple
          </button>
        </div>
        <p className="text-center text-sm mt-2" style={{color:C.gray}}>No account? <button className="font-bold" style={{color:C.primary}} onClick={()=>onNav("SignUp")}>Sign Up</button></p>
      </div>
    </div>
  );
}

function SignUpScreen({ onNav }: any) {
  return (
    <div className="flex flex-col h-full overflow-y-auto" style={{background:C.bg}}>
      <TopBar title="Create Account" onBack={()=>onNav("Welcome")}/>
      <div className="flex flex-col px-6 py-4 gap-4">
        <div className="text-center mb-2">
          <h2 className="text-xl font-black" style={{color:C.white}}>Join DramaVerse</h2>
          <p className="text-sm mt-1" style={{color:C.gray}}>Start your drama journey today</p>
        </div>
        <Input label="Full Name" placeholder="Sarah Johnson" icon={User}/>
        <Input label="Email" type="email" placeholder="you@example.com" icon={Mail}/>
        <Input label="Mobile Number" type="tel" placeholder="+1 234 567 8900" icon={Phone}/>
        <Input label="Password" type="password" placeholder="Create a strong password" icon={Key}/>
        <Input label="Confirm Password" type="password" placeholder="Repeat password" icon={Key}/>
        <Btn className="w-full py-4 mt-2" onClick={()=>onNav("OTP")}>Create Account</Btn>
        <p className="text-center text-sm" style={{color:C.gray}}>Already have an account? <button className="font-bold" style={{color:C.primary}} onClick={()=>onNav("Login")}>Login</button></p>
      </div>
    </div>
  );
}

function OTPScreen({ onNav }: any) {
  const [otp, setOtp] = useState(["","","","","",""]);
  const [countdown, setCountdown] = useState(59);
  useEffect(()=>{const t=setInterval(()=>setCountdown(c=>c>0?c-1:0),1000);return()=>clearInterval(t);},[]);
  return (
    <div className="flex flex-col h-full" style={{background:C.bg}}>
      <TopBar title="Verify OTP" onBack={()=>onNav("SignUp")}/>
      <div className="flex flex-col px-6 py-8 gap-6">
        <div className="text-center">
          <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center" style={{background:"rgba(232,23,93,0.15)"}}>
            <Phone size={32} color={C.primary}/>
          </div>
          <h2 className="text-xl font-black" style={{color:C.white}}>Verify Your Number</h2>
          <p className="text-sm mt-2" style={{color:C.gray}}>We sent a 6-digit code to +1 234 567 8900</p>
        </div>
        <div className="flex justify-center gap-3">
          {otp.map((v,i)=>(
            <div key={i} className="w-11 h-13 rounded-xl border-2 flex items-center justify-center text-lg font-bold" style={{background:C.surface2,borderColor:v?C.primary:C.border,color:C.white}}>
              {v||""}
            </div>
          ))}
        </div>
        <div className="text-center">
          <p className="text-sm" style={{color:C.gray}}>Resend in <span style={{color:C.primary}}>0:{countdown<10?`0${countdown}`:countdown}</span></p>
        </div>
        <Btn className="w-full py-4" onClick={()=>onNav("SubLanding")}>Verify & Continue</Btn>
      </div>
    </div>
  );
}

function ForgotPwdScreen({ onNav }: any) {
  return (
    <div className="flex flex-col h-full" style={{background:C.bg}}>
      <TopBar title="Forgot Password" onBack={()=>onNav("Login")}/>
      <div className="flex flex-col px-6 py-8 gap-6">
        <div className="text-center">
          <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center" style={{background:"rgba(124,58,237,0.15)"}}>
            <Key size={32} color={C.accent}/>
          </div>
          <h2 className="text-xl font-black" style={{color:C.white}}>Reset Password</h2>
          <p className="text-sm mt-2" style={{color:C.gray}}>Enter your email to receive reset instructions</p>
        </div>
        <Input label="Email Address" type="email" placeholder="you@example.com" icon={Mail}/>
        <Btn className="w-full py-4" onClick={()=>onNav("ResetPwd")}>Send Reset Link</Btn>
        <button className="text-center text-sm" style={{color:C.gray}} onClick={()=>onNav("Login")}>← Back to Login</button>
      </div>
    </div>
  );
}

function ResetPwdScreen({ onNav }: any) {
  return (
    <div className="flex flex-col h-full" style={{background:C.bg}}>
      <TopBar title="New Password" onBack={()=>onNav("ForgotPwd")}/>
      <div className="flex flex-col px-6 py-8 gap-6">
        <div className="text-center">
          <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center" style={{background:"rgba(16,185,129,0.15)"}}>
            <Shield size={32} color={C.green}/>
          </div>
          <h2 className="text-xl font-black" style={{color:C.white}}>Create New Password</h2>
          <p className="text-sm mt-2" style={{color:C.gray}}>Must be at least 8 characters</p>
        </div>
        <Input label="New Password" type="password" placeholder="Strong password" icon={Key}/>
        <Input label="Confirm Password" type="password" placeholder="Repeat password" icon={Key}/>
        <div className="rounded-2xl p-4" style={{background:"rgba(16,185,129,0.08)",border:`1px solid rgba(16,185,129,0.2)`}}>
          {["8+ characters","One uppercase letter","One number","One special character"].map(r=>(
            <div key={r} className="flex items-center gap-2 mb-1"><Check size={12} color={C.green}/><span className="text-xs" style={{color:C.grayLight}}>{r}</span></div>
          ))}
        </div>
        <Btn className="w-full py-4" onClick={()=>onNav("Login")}>Reset Password</Btn>
      </div>
    </div>
  );
}

function SubLandingScreen({ onNav }: any) {
  const benefits = [
    { icon:Crown, text:"Unlimited Premium Dramas", sub:"Access 10,000+ exclusive episodes" },
    { icon:Zap, text:"Zero Ads, Pure Drama", sub:"Uninterrupted binge-watching experience" },
    { icon:Download, text:"Download & Watch Offline", sub:"Save episodes for offline viewing" },
    { icon:Globe, text:"Early Access to New Releases", sub:"Watch before anyone else" },
  ];
  return (
    <div className="flex flex-col h-full overflow-y-auto" style={{background:C.bg}}>
      <div className="relative h-56 overflow-hidden">
        <img src={imgUrl("photo-1536440136628-849c177e76a1",400,300)} className="w-full h-full object-cover" alt=""/>
        <div className="absolute inset-0" style={{background:`linear-gradient(to bottom, rgba(0,0,0,0.5), ${C.bg})`}}/>
        <div className="absolute bottom-4 left-4 right-4 text-center">
          <Tag color="gold"><Crown size={10} className="inline mr-1"/>PREMIUM</Tag>
          <h2 className="text-2xl font-black mt-2" style={{color:C.white,fontFamily:"'Playfair Display',serif"}}>Unlock the Full Experience</h2>
        </div>
      </div>
      <div className="flex flex-col px-6 py-4 gap-4">
        {benefits.map(({icon:Icon,text,sub})=>(
          <div key={text} className="flex items-center gap-4 rounded-2xl p-4" style={{background:C.surface}}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{background:C.gradSoft}}>
              <Icon size={18} color={C.primary}/>
            </div>
            <div>
              <p className="text-sm font-bold" style={{color:C.white}}>{text}</p>
              <p className="text-xs mt-0.5" style={{color:C.gray}}>{sub}</p>
            </div>
          </div>
        ))}
        <Btn className="w-full py-4 mt-2" onClick={()=>onNav("SubPlans")}>Choose Your Plan →</Btn>
        <button className="text-center text-sm py-2" style={{color:C.gray}} onClick={()=>onNav("Home")}>Maybe later</button>
      </div>
    </div>
  );
}

function SubPlansScreen({ onNav }: any) {
  const [selected, setSelected] = useState("yearly");
  const plans = [
    { id:"monthly", label:"Monthly", price:"$9.99", period:"/mo", save:"", badge:"" },
    { id:"quarterly", label:"Quarterly", price:"$24.99", period:"/3mo", save:"Save 17%", badge:"" },
    { id:"yearly", label:"Yearly", price:"$79.99", period:"/yr", save:"Save 33%", badge:"BEST VALUE" },
    { id:"lifetime", label:"Lifetime", price:"$199", period:"once", save:"Best Deal", badge:"LIMITED" },
  ];
  return (
    <div className="flex flex-col h-full overflow-y-auto" style={{background:C.bg}}>
      <TopBar title="Choose Plan" onBack={()=>onNav("SubLanding")}/>
      <div className="flex flex-col px-6 py-4 gap-4">
        <div className="text-center mb-2">
          <h2 className="text-xl font-black" style={{color:C.white}}>Pick Your DramaVerse Plan</h2>
          <p className="text-sm mt-1" style={{color:C.gray}}>Cancel anytime. No hidden fees.</p>
        </div>
        {plans.map(p=>(
          <button key={p.id} onClick={()=>setSelected(p.id)} className="relative rounded-2xl p-4 border-2 text-left transition-all" style={{background:selected===p.id?C.gradSoft:C.surface,borderColor:selected===p.id?C.primary:C.border}}>
            {p.badge && <div className="absolute -top-2 right-4"><Tag color={p.id==="lifetime"?"gold":"accent"}>{p.badge}</Tag></div>}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center" style={{borderColor:selected===p.id?C.primary:C.grayDark}}>
                  {selected===p.id && <div className="w-2.5 h-2.5 rounded-full" style={{background:C.primary}}/>}
                </div>
                <div>
                  <p className="font-bold text-sm" style={{color:C.white}}>{p.label}</p>
                  {p.save && <p className="text-xs font-semibold" style={{color:C.green}}>{p.save}</p>}
                </div>
              </div>
              <div className="text-right">
                <span className="text-xl font-black" style={{color:C.white}}>{p.price}</span>
                <span className="text-xs ml-1" style={{color:C.gray}}>{p.period}</span>
              </div>
            </div>
          </button>
        ))}
        <div className="rounded-2xl p-4 flex items-center gap-3" style={{background:C.surface}}>
          <Shield size={16} color={C.green}/>
          <p className="text-xs" style={{color:C.gray}}>7-day free trial • Cancel anytime • Secure payment</p>
        </div>
        <Btn className="w-full py-4" onClick={()=>onNav("Payment")}>Start Free Trial →</Btn>
      </div>
    </div>
  );
}

function PaymentScreen({ onNav }: any) {
  const [method, setMethod] = useState("card");
  return (
    <div className="flex flex-col h-full overflow-y-auto" style={{background:C.bg}}>
      <TopBar title="Payment" onBack={()=>onNav("SubPlans")}/>
      <div className="flex flex-col px-6 py-4 gap-4">
        <div className="rounded-2xl p-4" style={{background:C.gradSoft,border:`1px solid rgba(232,23,93,0.2)`}}>
          <div className="flex justify-between items-center">
            <div><p className="text-xs" style={{color:C.gray}}>Yearly Plan</p><p className="text-lg font-black" style={{color:C.white}}>$79.99 / year</p></div>
            <Tag color="gold"><Crown size={10} className="inline mr-1"/>PREMIUM</Tag>
          </div>
        </div>
        <p className="text-xs font-bold uppercase tracking-widest" style={{color:C.gray}}>Payment Method</p>
        {[{id:"card",label:"Credit / Debit Card"},{id:"paypal",label:"PayPal"},{id:"apple",label:"Apple Pay"},{id:"google",label:"Google Pay"}].map(m=>(
          <button key={m.id} onClick={()=>setMethod(m.id)} className="flex items-center gap-3 rounded-2xl p-4 border-2 transition-all" style={{background:C.surface,borderColor:method===m.id?C.primary:C.border}}>
            <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center" style={{borderColor:method===m.id?C.primary:C.grayDark}}>
              {method===m.id && <div className="w-2.5 h-2.5 rounded-full" style={{background:C.primary}}/>}
            </div>
            <span className="text-sm font-semibold" style={{color:C.white}}>{m.label}</span>
          </button>
        ))}
        {method==="card" && (
          <div className="flex flex-col gap-3">
            <Input label="Card Number" placeholder="1234 5678 9012 3456" icon={Key}/>
            <div className="flex gap-3">
              <Input label="Expiry" placeholder="MM/YY"/>
              <Input label="CVV" placeholder="•••"/>
            </div>
            <Input label="Cardholder Name" placeholder="Sarah Johnson" icon={User}/>
          </div>
        )}
        <Btn className="w-full py-4 mt-2" onClick={()=>onNav("PaySuccess")}>Pay $79.99</Btn>
        <div className="flex items-center justify-center gap-2"><Shield size={14} color={C.green}/><p className="text-xs" style={{color:C.gray}}>256-bit SSL encrypted payment</p></div>
      </div>
    </div>
  );
}

function PaySuccessScreen({ onNav }: any) {
  return (
    <div className="flex flex-col h-full items-center justify-center px-6" style={{background:C.bg}}>
      <div className="text-center">
        <div className="w-28 h-28 rounded-full mx-auto mb-6 flex items-center justify-center" style={{background:"rgba(16,185,129,0.15)"}}>
          <CheckCircle size={56} color={C.green}/>
        </div>
        <Tag color="green">PAYMENT SUCCESSFUL</Tag>
        <h2 className="text-2xl font-black mt-4 mb-2" style={{color:C.white,fontFamily:"'Playfair Display',serif"}}>Welcome to Premium!</h2>
        <p className="text-sm mb-8" style={{color:C.gray}}>Your DramaVerse Premium subscription is now active. Enjoy unlimited drama!</p>
        <div className="rounded-2xl p-4 mb-8 text-left" style={{background:C.surface}}>
          {[["Plan","Yearly Premium"],["Amount","$79.99"],["Next Billing","Jun 24, 2027"],["Transaction ID","DVX-2024-8847"]].map(([k,v])=>(
            <div key={k} className="flex justify-between py-1.5 border-b last:border-0" style={{borderColor:C.border}}>
              <span className="text-xs" style={{color:C.gray}}>{k}</span>
              <span className="text-xs font-bold" style={{color:C.white}}>{v}</span>
            </div>
          ))}
        </div>
        <Btn className="w-full py-4" onClick={()=>onNav("Home")}>Start Watching →</Btn>
      </div>
    </div>
  );
}

function PayFailScreen({ onNav }: any) {
  return (
    <div className="flex flex-col h-full items-center justify-center px-6" style={{background:C.bg}}>
      <div className="text-center">
        <div className="w-28 h-28 rounded-full mx-auto mb-6 flex items-center justify-center" style={{background:"rgba(232,23,93,0.15)"}}>
          <XCircle size={56} color={C.primary}/>
        </div>
        <Tag>PAYMENT FAILED</Tag>
        <h2 className="text-2xl font-black mt-4 mb-2" style={{color:C.white}}>Oops! Something Went Wrong</h2>
        <p className="text-sm mb-8" style={{color:C.gray}}>Your payment could not be processed. Please check your card details and try again.</p>
        <div className="rounded-2xl p-4 mb-6" style={{background:"rgba(232,23,93,0.08)",border:`1px solid rgba(232,23,93,0.2)`}}>
          <div className="flex items-center gap-3"><AlertCircle size={16} color={C.primary}/><p className="text-sm" style={{color:C.primary}}>Card declined — insufficient funds</p></div>
        </div>
        <Btn className="w-full py-4 mb-3" onClick={()=>onNav("Payment")}>Try Again</Btn>
        <Btn style="outline" className="w-full py-4" onClick={()=>onNav("SubPlans")}>Change Plan</Btn>
      </div>
    </div>
  );
}

function HomeScreen({ onNav }: any) {
  const [heroIdx, setHeroIdx] = useState(0);
  const heroItems = dramas.slice(0,4);
  useEffect(()=>{ const t=setInterval(()=>setHeroIdx(i=>(i+1)%heroItems.length),3000); return()=>clearInterval(t); },[]);
  const hero = heroItems[heroIdx];
  return (
    <div className="flex flex-col h-full" style={{background:C.bg}}>
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <div className="flex items-center gap-3">
          <Avatar size={36}/>
          <div><p className="text-xs" style={{color:C.gray}}>Good evening,</p><p className="text-sm font-bold" style={{color:C.white}}>Sarah 👋</p></div>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={()=>onNav("Search")} className="w-9 h-9 rounded-full flex items-center justify-center" style={{background:C.surface2}}><Search size={16} color={C.white}/></button>
          <button onClick={()=>onNav("Notifications")} className="relative w-9 h-9 rounded-full flex items-center justify-center" style={{background:C.surface2}}>
            <Bell size={16} color={C.white}/>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full" style={{background:C.primary}}/>
          </button>
        </div>
      </div>
      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto" style={{scrollbarWidth:"none"}}>
        {/* Hero Banner */}
        <div className="relative mx-4 mb-5 rounded-3xl overflow-hidden" style={{height:"200px"}}>
          <img src={imgUrl(hero.img,400,250)} className="w-full h-full object-cover transition-all duration-500" alt={hero.title}/>
          <div className="absolute inset-0" style={{background:"linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 60%)"}}/>
          <div className="absolute bottom-4 left-4 right-4">
            <Tag>{hero.tag||hero.genre}</Tag>
            <h3 className="text-lg font-black mt-1 mb-2" style={{color:C.white,fontFamily:"'Playfair Display',serif"}}>{hero.title}</h3>
            <div className="flex items-center gap-3">
              <Btn className="py-2 px-4 text-xs" onClick={()=>onNav("Player")}><Play size={12}/>Watch Now</Btn>
              <button onClick={()=>onNav("DramaDetail")} className="py-2 px-4 rounded-xl text-xs font-bold border" style={{background:"rgba(255,255,255,0.1)",borderColor:"rgba(255,255,255,0.2)",color:C.white}}>+ Watchlist</button>
            </div>
          </div>
          <div className="absolute top-3 right-3 flex gap-1">
            {heroItems.map((_,i)=><div key={i} className="h-1 rounded-full transition-all" style={{width:i===heroIdx?20:6,background:i===heroIdx?C.primary:"rgba(255,255,255,0.4)"}}/>)}
          </div>
        </div>

        {/* Genre chips */}
        <div className="flex gap-2 overflow-x-auto px-4 mb-5" style={{scrollbarWidth:"none"}}>
          {["All","Romance","Thriller","Action","Comedy","Horror","Drama"].map((g,i)=>(
            <button key={g} className="flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-bold transition-all" style={{background:i===0?C.primary:C.surface2,color:i===0?C.white:C.gray}}>{g}</button>
          ))}
        </div>

        {/* Continue Watching */}
        <Section title="Continue Watching" onSeeAll={()=>onNav("ContinueWatchingDash")}>
          {dramas.slice(0,3).map(d=>(
            <div key={d.id} className="flex-shrink-0 rounded-2xl overflow-hidden relative cursor-pointer" style={{width:"160px"}} onClick={()=>onNav("Player")}>
              <img src={imgUrl(d.img,200,130)} className="w-full object-cover" style={{height:"100px"}} alt={d.title}/>
              <div className="absolute inset-0 bottom-0" style={{background:"linear-gradient(to top, rgba(0,0,0,0.8), transparent 50%)"}}/>
              <div className="absolute bottom-0 left-0 right-0 p-2">
                <div className="h-1 w-full rounded-full mb-1" style={{background:C.surface3}}>
                  <div className="h-full rounded-full" style={{width:`${30+d.id*12}%`,background:C.primary}}/>
                </div>
                <p className="text-[10px] font-bold" style={{color:C.white}}>Ep {d.id+3}</p>
              </div>
            </div>
          ))}
        </Section>

        {/* Trending Now */}
        <Section title="🔥 Trending Now" onSeeAll={()=>onNav("Categories")}>
          {dramas.map(d=><DramaCard key={d.id} drama={d} onPress={()=>onNav("DramaDetail")}/>)}
        </Section>

        {/* New Releases */}
        <Section title="✨ New Releases" onSeeAll={()=>onNav("Categories")}>
          {dramas.slice(2).map(d=><DramaCard key={d.id} drama={d} size="sm" onPress={()=>onNav("DramaDetail")}/>)}
        </Section>

        {/* Romance */}
        <Section title="💕 Romance" onSeeAll={()=>onNav("GenreDetail")}>
          {dramas.filter(d=>d.genre==="Romance").map(d=><DramaCard key={d.id} drama={d} size="lg" onPress={()=>onNav("DramaDetail")}/>)}
        </Section>

        {/* Most Popular */}
        <Section title="👑 Most Popular" onSeeAll={()=>onNav("Categories")}>
          {dramas.slice(1,5).map(d=><DramaCard key={d.id} drama={d} onPress={()=>onNav("DramaDetail")}/>)}
        </Section>

        {/* Thriller */}
        <Section title="🔪 Thriller" onSeeAll={()=>onNav("GenreDetail")}>
          {dramas.filter(d=>d.genre==="Thriller").map(d=><DramaCard key={d.id} drama={d} size="sm" onPress={()=>onNav("DramaDetail")}/>)}
        </Section>

        {/* Recommended */}
        <Section title="⭐ Recommended For You" onSeeAll={()=>onNav("Recommendations")}>
          {dramas.slice(3).map(d=><DramaCard key={d.id} drama={d} onPress={()=>onNav("DramaDetail")}/>)}
        </Section>
        <div className="h-4"/>
      </div>
      <BottomNav active="Home" onNav={onNav}/>
    </div>
  );
}

function SearchScreen({ onNav }: any) {
  const [query, setQuery] = useState("");
  const recent = ["CEO's Secret Bride","Dark Obsession","Forbidden Love"];
  const trending = ["Shattered Vows","Ghost of You","Blood Pact","Midnight Revenge"];
  const genres = [{label:"Romance",color:"#e8175d"},{label:"Thriller",color:"#7c3aed"},{label:"Action",color:"#f59e0b"},{label:"Comedy",color:"#10b981"},{label:"Horror",color:"#3b82f6"},{label:"Drama",color:"#ec4899"}];
  return (
    <div className="flex flex-col h-full" style={{background:C.bg}}>
      <div className="px-4 pt-4 pb-3">
        <p className="text-xl font-black mb-4" style={{color:C.white}}>Search</p>
        <div className="flex items-center gap-3 rounded-2xl px-4 py-3 border" style={{background:C.surface2,borderColor:C.border}}>
          <Search size={16} color={C.gray}/>
          <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search dramas, actors, genres..." className="bg-transparent outline-none flex-1 text-sm" style={{color:C.white}} onFocus={()=>query&&onNav("SearchResults")}/>
          <button onClick={()=>onNav("SearchResults")}><Mic size={16} color={C.primary}/></button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-4" style={{scrollbarWidth:"none"}}>
        <div className="mb-5">
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{color:C.gray}}>Recent Searches</p>
          <div className="flex flex-wrap gap-2">
            {recent.map(r=>(
              <button key={r} onClick={()=>onNav("SearchResults")} className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm" style={{background:C.surface,color:C.grayLight}}>
                <Clock size={12}/>{r}
              </button>
            ))}
          </div>
        </div>
        <div className="mb-5">
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{color:C.gray}}>Trending Searches</p>
          {trending.map((t,i)=>(
            <button key={t} onClick={()=>onNav("SearchResults")} className="flex items-center gap-3 py-2.5 w-full border-b" style={{borderColor:C.border}}>
              <span className="text-sm font-bold w-5" style={{color:C.primary}}>#{i+1}</span>
              <TrendingUp size={14} color={C.gray}/>
              <span className="text-sm" style={{color:C.white}}>{t}</span>
            </button>
          ))}
        </div>
        <div className="mb-5">
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{color:C.gray}}>Browse by Genre</p>
          <div className="grid grid-cols-2 gap-3">
            {genres.map(g=>(
              <button key={g.label} onClick={()=>onNav("GenreDetail")} className="rounded-2xl overflow-hidden relative" style={{height:"70px",background:C.surface}}>
                <div className="absolute inset-0" style={{background:`linear-gradient(135deg, ${g.color}33, ${g.color}11)`}}/>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-bold text-sm" style={{color:C.white}}>{g.label}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
      <BottomNav active="Search" onNav={onNav}/>
    </div>
  );
}

function SearchResultsScreen({ onNav }: any) {
  return (
    <div className="flex flex-col h-full" style={{background:C.bg}}>
      <div className="px-4 pt-4 pb-3">
        <div className="flex items-center gap-3 mb-4">
          <button onClick={()=>onNav("Search")}><ArrowLeft size={20} color={C.white}/></button>
          <div className="flex-1 flex items-center gap-3 rounded-2xl px-4 py-3 border" style={{background:C.surface2,borderColor:C.primary}}>
            <Search size={16} color={C.primary}/>
            <input defaultValue="CEO's Secret Bride" className="bg-transparent outline-none flex-1 text-sm" style={{color:C.white}}/>
          </div>
          <button className="rounded-xl px-3 py-2 text-xs font-bold" style={{background:C.surface2,color:C.gray}}><Filter size={14}/></button>
        </div>
        <p className="text-xs" style={{color:C.gray}}>24 results for "CEO's Secret Bride"</p>
      </div>
      <div className="flex-1 overflow-y-auto px-4" style={{scrollbarWidth:"none"}}>
        <div className="grid grid-cols-2 gap-3">
          {dramas.map(d=>(
            <div key={d.id} className="rounded-2xl overflow-hidden cursor-pointer" style={{background:C.surface}} onClick={()=>onNav("DramaDetail")}>
              <div className="relative" style={{height:"120px"}}>
                <img src={imgUrl(d.img,200,150)} className="w-full h-full object-cover" alt={d.title}/>
                <div className="absolute inset-0" style={{background:"linear-gradient(to top, rgba(0,0,0,0.7), transparent 60%)"}}/>
                {d.tag && <div className="absolute top-2 left-2"><Tag>{d.tag}</Tag></div>}
              </div>
              <div className="p-3">
                <p className="text-xs font-bold" style={{color:C.white}}>{d.title}</p>
                <StarRow rating={d.rating}/>
                <p className="text-[10px] mt-1" style={{color:C.gray}}>{d.eps} Episodes • {d.genre}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <BottomNav active="Search" onNav={onNav}/>
    </div>
  );
}

function CategoriesScreen({ onNav }: any) {
  const cats = [
    {label:"Romance",count:1240,color:"#e8175d",img:"photo-1500462918059-b1a0cb512f1d"},
    {label:"Thriller",count:890,color:"#7c3aed",img:"photo-1541701494587-cb58502866ab"},
    {label:"Action",count:654,color:"#f59e0b",img:"photo-1489599849927-2ee91cede3ba"},
    {label:"Comedy",count:432,color:"#10b981",img:"photo-1574267432553-4b4628081c31"},
    {label:"Horror",count:321,color:"#3b82f6",img:"photo-1478720568477-152d9b164e26"},
    {label:"Drama",count:987,color:"#ec4899",img:"photo-1536440136628-849c177e76a1"},
  ];
  return (
    <div className="flex flex-col h-full" style={{background:C.bg}}>
      <TopBar title="Categories" onBack={()=>onNav("Home")}/>
      <div className="flex-1 overflow-y-auto px-4 pt-2" style={{scrollbarWidth:"none"}}>
        <div className="grid grid-cols-2 gap-3">
          {cats.map(c=>(
            <button key={c.label} onClick={()=>onNav("GenreDetail")} className="relative rounded-2xl overflow-hidden" style={{height:"120px"}}>
              <img src={imgUrl(c.img,200,150)} className="w-full h-full object-cover" alt={c.label}/>
              <div className="absolute inset-0" style={{background:`linear-gradient(to top, rgba(0,0,0,0.85), ${c.color}22)`}}/>
              <div className="absolute bottom-3 left-3">
                <p className="font-black text-base" style={{color:C.white}}>{c.label}</p>
                <p className="text-xs" style={{color:"rgba(255,255,255,0.6)"}}>{c.count} dramas</p>
              </div>
            </button>
          ))}
        </div>
      </div>
      <BottomNav active="Search" onNav={onNav}/>
    </div>
  );
}

function GenreDetailScreen({ onNav }: any) {
  return (
    <div className="flex flex-col h-full" style={{background:C.bg}}>
      <div className="relative h-40 overflow-hidden">
        <img src={imgUrl("photo-1500462918059-b1a0cb512f1d",400,200)} className="w-full h-full object-cover" alt="Romance"/>
        <div className="absolute inset-0" style={{background:"linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(8,8,8,0.95))"}}/>
        <button onClick={()=>onNav("Categories")} className="absolute top-4 left-4 w-8 h-8 rounded-full flex items-center justify-center" style={{background:"rgba(0,0,0,0.5)"}}>
          <ArrowLeft size={16} color={C.white}/>
        </button>
        <div className="absolute bottom-3 left-4">
          <Tag>💕 ROMANCE</Tag>
          <h2 className="text-xl font-black mt-1" style={{color:C.white}}>1,240 Dramas</h2>
        </div>
      </div>
      <div className="flex gap-2 overflow-x-auto px-4 py-3" style={{scrollbarWidth:"none"}}>
        {["Latest","Top Rated","Most Watched","New"].map((f,i)=>(
          <button key={f} className="flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-bold" style={{background:i===0?C.primary:C.surface2,color:i===0?C.white:C.gray}}>{f}</button>
        ))}
      </div>
      <div className="flex-1 overflow-y-auto px-4" style={{scrollbarWidth:"none"}}>
        <div className="grid grid-cols-3 gap-2.5">
          {dramas.map(d=>(
            <div key={d.id} className="rounded-xl overflow-hidden relative cursor-pointer" style={{height:"140px"}} onClick={()=>onNav("DramaDetail")}>
              <img src={imgUrl(d.img,150,170)} className="w-full h-full object-cover" alt={d.title}/>
              <div className="absolute inset-0" style={{background:"linear-gradient(to top, rgba(0,0,0,0.8), transparent 50%)"}}/>
              {d.tag && <div className="absolute top-1.5 left-1.5"><Tag>{d.tag}</Tag></div>}
              <div className="absolute bottom-2 left-1.5 right-1.5">
                <p className="text-[10px] font-bold leading-tight" style={{color:C.white}}>{d.title}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="h-4"/>
      </div>
      <BottomNav active="Search" onNav={onNav}/>
    </div>
  );
}

function DramaDetailScreen({ onNav }: any) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const drama = dramas[0];
  const cast = ["Emma Stone","Ryan Gosling","Cate Blanchett","Tom Hardy"];
  return (
    <div className="flex flex-col h-full" style={{background:C.bg}}>
      <div className="flex-1 overflow-y-auto" style={{scrollbarWidth:"none"}}>
        {/* Banner */}
        <div className="relative" style={{height:"260px"}}>
          <img src={imgUrl(drama.img,400,300)} className="w-full h-full object-cover" alt={drama.title}/>
          <div className="absolute inset-0" style={{background:"linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(8,8,8,0.95) 100%)"}}/>
          <button onClick={()=>onNav("Home")} className="absolute top-4 left-4 w-8 h-8 rounded-full flex items-center justify-center" style={{background:"rgba(0,0,0,0.6)"}}>
            <ArrowLeft size={16} color={C.white}/>
          </button>
          <div className="absolute top-4 right-4 flex gap-2">
            <button className="w-8 h-8 rounded-full flex items-center justify-center" style={{background:"rgba(0,0,0,0.6)"}} onClick={()=>setLiked(!liked)}>
              <Heart size={16} color={liked?C.primary:C.white} fill={liked?C.primary:"none"}/>
            </button>
            <button className="w-8 h-8 rounded-full flex items-center justify-center" style={{background:"rgba(0,0,0,0.6)"}} onClick={()=>setSaved(!saved)}>
              <Bookmark size={16} color={saved?C.primary:C.white} fill={saved?C.primary:"none"}/>
            </button>
          </div>
          {/* Play button overlay */}
          <button onClick={()=>onNav("Player")} className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full flex items-center justify-center" style={{background:"rgba(232,23,93,0.9)"}}>
            <Play size={24} color="white" fill="white"/>
          </button>
        </div>
        {/* Details */}
        <div className="px-4 py-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h2 className="text-xl font-black" style={{color:C.white,fontFamily:"'Playfair Display',serif"}}>{drama.title}</h2>
              <div className="flex items-center gap-2 mt-1">
                <StarRow rating={drama.rating}/>
                <span className="text-xs" style={{color:C.gray}}>• {drama.eps} Episodes • 2024</span>
              </div>
            </div>
            <Tag color="gold"><Crown size={10} className="inline mr-1"/>PREMIUM</Tag>
          </div>
          <div className="flex gap-2 mb-4">
            <Tag>{drama.genre}</Tag>
            <Tag color="accent">HD</Tag>
            <Tag color="green">18+</Tag>
          </div>
          <p className="text-sm leading-relaxed mb-4" style={{color:C.grayLight}}>
            When billionaire CEO Marcus Chen meets the fierce and independent Aria Huang, sparks fly in this electrifying romantic drama.
            Secrets, betrayal, and forbidden desire collide in this addictive 60-episode micro series that will keep you binge-watching till dawn.
          </p>
          {/* Action buttons */}
          <Btn className="w-full py-4 mb-3" onClick={()=>onNav("Player")}><Play size={16}/>Watch Now — Ep 1</Btn>
          <div className="flex gap-2 mb-6">
            <button onClick={()=>setSaved(!saved)} className="flex-1 flex items-center justify-center gap-2 rounded-2xl py-3 border text-xs font-bold" style={{background:saved?"rgba(232,23,93,0.15)":C.surface,borderColor:saved?C.primary:C.border,color:saved?C.primary:C.white}}>
              <Bookmark size={14} fill={saved?C.primary:"none"} color={saved?C.primary:C.white}/>{saved?"Saved":"Watchlist"}
            </button>
            <button onClick={()=>onNav("ShareScreen")} className="flex-1 flex items-center justify-center gap-2 rounded-2xl py-3 border text-xs font-bold" style={{background:C.surface,borderColor:C.border,color:C.white}}>
              <Share2 size={14}/>Share
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 rounded-2xl py-3 border text-xs font-bold" style={{background:C.surface,borderColor:C.border,color:C.white}}>
              <Download size={14}/>Download
            </button>
          </div>
          {/* Cast */}
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{color:C.gray}}>Cast</p>
          <div className="flex gap-3 mb-6 overflow-x-auto" style={{scrollbarWidth:"none"}}>
            {cast.map((name,i)=>(
              <div key={name} className="flex-shrink-0 flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full overflow-hidden" style={{background:C.surface2}}>
                  <img src={`https://i.pravatar.cc/48?img=${i+10}`} className="w-full h-full object-cover" alt={name}/>
                </div>
                <p className="text-[10px] text-center" style={{color:C.grayLight,maxWidth:"50px"}}>{name.split(" ")[0]}</p>
              </div>
            ))}
          </div>
          {/* Info table */}
          <div className="rounded-2xl overflow-hidden mb-4" style={{background:C.surface}}>
            {[["Director","James Cameron"],["Duration","1–3 min/ep"],["Language","English"],["Subtitles","12 languages"],["Released","Jan 15, 2024"]].map(([k,v])=>(
              <div key={k} className="flex justify-between px-4 py-3 border-b last:border-0" style={{borderColor:C.border}}>
                <span className="text-xs" style={{color:C.gray}}>{k}</span>
                <span className="text-xs font-bold" style={{color:C.white}}>{v}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-bold uppercase tracking-widest" style={{color:C.gray}}>Reviews</p>
            <button onClick={()=>onNav("Reviews")} className="text-xs font-bold" style={{color:C.primary}}>See All</button>
          </div>
          {[{u:"@drama_queen",r:5,t:"Absolutely addictive! Can't stop watching!"},{u:"@binge_queen99",r:4,t:"The chemistry between leads is electric!"}].map(rev=>(
            <div key={rev.u} className="rounded-2xl p-3 mb-2" style={{background:C.surface}}>
              <div className="flex items-center gap-2 mb-1"><Avatar size={24}/><span className="text-xs font-bold" style={{color:C.white}}>{rev.u}</span><StarRow rating={rev.r}/></div>
              <p className="text-xs" style={{color:C.grayLight}}>{rev.t}</p>
            </div>
          ))}
          <button onClick={()=>onNav("Episodes")} className="w-full mt-4 rounded-2xl py-3 border flex items-center justify-center gap-2 text-sm font-bold" style={{borderColor:C.border,color:C.white,background:C.surface}}>
            <List size={16}/>View All Episodes
          </button>
        </div>
      </div>
    </div>
  );
}

function EpisodesScreen({ onNav }: any) {
  const [season, setSeason] = useState(1);
  return (
    <div className="flex flex-col h-full" style={{background:C.bg}}>
      <TopBar title="Episodes" onBack={()=>onNav("DramaDetail")}/>
      {/* Season tabs */}
      <div className="flex gap-2 px-4 pb-3 overflow-x-auto" style={{scrollbarWidth:"none"}}>
        {[1,2,3].map(s=>(
          <button key={s} onClick={()=>setSeason(s)} className="flex-shrink-0 px-4 py-2 rounded-xl text-sm font-bold transition-all" style={{background:season===s?C.primary:C.surface2,color:season===s?C.white:C.gray}}>
            Season {s}
          </button>
        ))}
      </div>
      <div className="flex-1 overflow-y-auto px-4" style={{scrollbarWidth:"none"}}>
        {Array.from({length:20},(_,i)=>({ep:i+1,title:`Episode ${i+1}`,dur:"2:34",locked:i>4,progress:i<3?Math.floor(Math.random()*100):0})).map(ep=>(
          <button key={ep.ep} onClick={()=>ep.locked?onNav("PremiumLocked"):onNav("Player")} className="flex items-center gap-3 py-3 border-b w-full" style={{borderColor:C.border}}>
            <div className="relative w-20 h-14 rounded-xl overflow-hidden flex-shrink-0" style={{background:C.surface2}}>
              <img src={imgUrl(dramas[ep.ep%8].img,80,56)} className="w-full h-full object-cover" alt=""/>
              {ep.locked && <div className="absolute inset-0 flex items-center justify-center" style={{background:"rgba(0,0,0,0.7)"}}>
                <Lock size={16} color={C.gold}/>
              </div>}
              {!ep.locked && ep.progress===0 && <div className="absolute inset-0 flex items-center justify-center"><Play size={14} color="white"/></div>}
              {ep.progress>0 && <div className="absolute bottom-1 left-1 right-1"><div className="h-0.5 rounded-full" style={{background:C.surface3}}><div className="h-full rounded-full" style={{width:`${ep.progress}%`,background:C.primary}}/></div></div>}
            </div>
            <div className="flex-1 text-left">
              <div className="flex items-center gap-2">
                <p className="text-sm font-bold" style={{color:ep.locked?C.gray:C.white}}>Ep {ep.ep}: {ep.title}</p>
                {ep.locked && <Tag color="gold"><Crown size={8} className="inline"/>PRO</Tag>}
              </div>
              <p className="text-xs mt-0.5" style={{color:C.gray}}>{ep.dur} • {ep.locked?"Premium only":"Free"}</p>
            </div>
            <ChevronRight size={16} color={C.grayDark}/>
          </button>
        ))}
        <div className="h-4"/>
      </div>
    </div>
  );
}

function PlayerScreen({ onNav }: any) {
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(35);
  const [showControls, setShowControls] = useState(true);
  const [muted, setMuted] = useState(false);
  const [showSkipIntro, setShowSkipIntro] = useState(true);
  useEffect(()=>{ if(showControls){const t=setTimeout(()=>setShowControls(false),3000);return()=>clearTimeout(t);} },[showControls]);
  return (
    <div className="relative w-full h-full flex flex-col" style={{background:"#000"}}>
      {/* Video */}
      <div className="relative flex-1 cursor-pointer" onClick={()=>setShowControls(s=>!s)} style={{background:"#000"}}>
        <img src={imgUrl("photo-1536440136628-849c177e76a1",400,700)} className="w-full h-full object-cover opacity-70" alt=""/>
        {/* Controls overlay */}
        {showControls && (
          <div className="absolute inset-0 flex flex-col" style={{background:"rgba(0,0,0,0.4)"}}>
            {/* Top bar */}
            <div className="flex items-center justify-between p-4">
              <button onClick={()=>onNav("DramaDetail")} className="w-8 h-8 rounded-full flex items-center justify-center" style={{background:"rgba(0,0,0,0.5)"}}>
                <ArrowLeft size={16} color="white"/>
              </button>
              <div className="text-center">
                <p className="text-xs font-bold" style={{color:"rgba(255,255,255,0.7)"}}>Shattered Vows</p>
                <p className="text-[10px]" style={{color:"rgba(255,255,255,0.5)"}}>S1 Ep 7 — The Revelation</p>
              </div>
              <button className="w-8 h-8 rounded-full flex items-center justify-center" style={{background:"rgba(0,0,0,0.5)"}}>
                <Settings size={16} color="white"/>
              </button>
            </div>
            {/* Center controls */}
            <div className="flex-1 flex items-center justify-center gap-8">
              <button onClick={()=>setProgress(p=>Math.max(0,p-10))} className="w-12 h-12 rounded-full flex items-center justify-center" style={{background:"rgba(0,0,0,0.5)"}}>
                <SkipBack size={22} color="white"/>
              </button>
              <button onClick={()=>setPlaying(!playing)} className="w-16 h-16 rounded-full flex items-center justify-center" style={{background:"rgba(232,23,93,0.9)"}}>
                {playing?<Pause size={28} color="white"/>:<Play size={28} color="white" fill="white"/>}
              </button>
              <button onClick={()=>setProgress(p=>Math.min(100,p+10))} className="w-12 h-12 rounded-full flex items-center justify-center" style={{background:"rgba(0,0,0,0.5)"}}>
                <SkipForward size={22} color="white"/>
              </button>
            </div>
            {/* Bottom controls */}
            <div className="p-4">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs" style={{color:"rgba(255,255,255,0.7)"}}>0:49</span>
                <div className="flex-1 h-1 rounded-full" style={{background:"rgba(255,255,255,0.2)"}}>
                  <div className="h-full rounded-full relative" style={{width:`${progress}%`,background:C.primary}}>
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full" style={{background:"white"}}/>
                  </div>
                </div>
                <span className="text-xs" style={{color:"rgba(255,255,255,0.7)"}}>2:19</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button onClick={()=>setMuted(!muted)}>{muted?<VolumeX size={18} color="white"/>:<Volume2 size={18} color="white"/>}</button>
                  <button><Subtitles size={18} color="white"/></button>
                  <button><Gauge size={18} color="white"/></button>
                </div>
                <div className="flex items-center gap-3">
                  <button><Lightbulb size={18} color="white"/></button>
                  <button><Maximize size={18} color="white"/></button>
                </div>
              </div>
            </div>
          </div>
        )}
        {/* Skip intro */}
        {showSkipIntro && (
          <button onClick={()=>setShowSkipIntro(false)} className="absolute bottom-20 right-4 px-4 py-2 rounded-xl text-sm font-bold border" style={{background:"rgba(0,0,0,0.8)",borderColor:"rgba(255,255,255,0.3)",color:"white"}}>
            Skip Intro →
          </button>
        )}
      </div>
      {/* Episode list below player */}
      <div style={{background:C.bg, height:"120px"}} className="flex-shrink-0 overflow-x-auto">
        <div className="flex items-center gap-3 p-3">
          <p className="text-xs font-bold flex-shrink-0" style={{color:C.gray}}>Up Next:</p>
          {dramas.slice(0,4).map((d,i)=>(
            <div key={d.id} className="flex-shrink-0 flex items-center gap-2 rounded-xl p-2 cursor-pointer" style={{background:i===0?C.surface:C.surface2,width:"160px"}}>
              <img src={imgUrl(d.img,60,45)} className="w-14 h-10 rounded-lg object-cover" alt=""/>
              <div><p className="text-[10px] font-bold" style={{color:C.white}}>Ep {7+i+1}</p><p className="text-[10px]" style={{color:C.gray}}>2:{Math.floor(Math.random()*59).toString().padStart(2,"0")}</p></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ResumePopupScreen({ onNav }: any) {
  return (
    <div className="flex flex-col h-full items-center justify-end" style={{background:"rgba(0,0,0,0.8)"}}>
      <div className="w-full rounded-t-3xl p-6" style={{background:C.surface}}>
        <div className="w-10 h-1 rounded-full mx-auto mb-5" style={{background:C.grayDark}}/>
        <div className="flex gap-4 mb-5">
          <img src={imgUrl("photo-1536440136628-849c177e76a1",80,56)} className="w-20 h-14 rounded-xl object-cover" alt=""/>
          <div>
            <p className="text-sm font-black" style={{color:C.white}}>Shattered Vows</p>
            <p className="text-xs mt-1" style={{color:C.gray}}>S1 Ep 7 • 0:49 remaining</p>
            <div className="mt-2 h-1 w-32 rounded-full" style={{background:C.surface3}}>
              <div className="h-full rounded-full" style={{width:"35%",background:C.primary}}/>
            </div>
          </div>
        </div>
        <p className="text-sm mb-5" style={{color:C.grayLight}}>You were watching Episode 7. Would you like to continue from where you left off?</p>
        <div className="flex gap-3">
          <Btn className="flex-1 py-3" onClick={()=>onNav("Player")}><Play size={14}/>Resume</Btn>
          <Btn style="outline" className="flex-1 py-3" onClick={()=>onNav("Player")}>Restart</Btn>
        </div>
      </div>
    </div>
  );
}

function NextEpPopupScreen({ onNav }: any) {
  const [countdown, setCountdown] = useState(5);
  useEffect(()=>{
    const t = setInterval(()=>setCountdown(c => c > 1 ? c - 1 : 0), 1000);
    return () => clearInterval(t);
  }, []);
  useEffect(()=>{ if (countdown === 0) onNav("Player"); }, [countdown]);
  return (
    <div className="flex flex-col h-full" style={{background:"#000"}}>
      <img src={imgUrl("photo-1536440136628-849c177e76a1",400,700)} className="w-full h-full object-cover opacity-30 absolute inset-0" alt=""/>
      <div className="relative z-10 flex flex-col h-full items-center justify-end pb-12 px-6">
        <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{color:C.gray}}>Up Next in {countdown}s</p>
        <h2 className="text-2xl font-black text-center mb-2" style={{color:C.white,fontFamily:"'Playfair Display',serif"}}>Episode 8: The Truth Revealed</h2>
        <p className="text-sm text-center mb-6" style={{color:C.grayLight}}>Marcus confronts Aria about the secret she has been hiding since the beginning.</p>
        <div className="flex gap-3 w-full">
          <Btn className="flex-1 py-4" onClick={()=>onNav("Player")}><Play size={14}/>Play Now ({countdown})</Btn>
          <Btn style="outline" className="flex-1 py-4" onClick={()=>onNav("Episodes")}>Episodes</Btn>
        </div>
      </div>
    </div>
  );
}

function PlayErrorScreen({ onNav }: any) {
  return (
    <div className="flex flex-col h-full items-center justify-center px-6" style={{background:"#000"}}>
      <AlertTriangle size={56} color={C.primary} className="mb-4"/>
      <h2 className="text-xl font-black mb-2 text-center" style={{color:C.white}}>Playback Error</h2>
      <p className="text-sm text-center mb-8" style={{color:C.gray}}>We encountered an error while trying to play this episode. Please try again.</p>
      <Btn className="w-full py-4 mb-3" onClick={()=>onNav("Player")}><RefreshCw size={14}/>Try Again</Btn>
      <Btn style="ghost" className="w-full py-4" onClick={()=>onNav("DramaDetail")}>Go Back</Btn>
    </div>
  );
}

function NoInternetScreen({ onNav }: any) {
  return (
    <div className="flex flex-col h-full items-center justify-center px-6" style={{background:C.bg}}>
      <WifiOff size={64} color={C.grayDark} className="mb-6"/>
      <h2 className="text-xl font-black mb-2" style={{color:C.white}}>No Internet Connection</h2>
      <p className="text-sm text-center mb-4" style={{color:C.gray}}>Please check your connection and try again. You can still watch your downloaded content.</p>
      <div className="rounded-2xl p-4 w-full mb-6" style={{background:C.surface,border:`1px solid ${C.border}`}}>
        <p className="text-xs font-bold mb-2" style={{color:C.white}}>Available Offline:</p>
        {dramas.slice(0,2).map(d=>(
          <div key={d.id} className="flex items-center gap-3 py-2">
            <img src={imgUrl(d.img,40,40)} className="w-10 h-10 rounded-lg object-cover" alt=""/>
            <div><p className="text-xs font-bold" style={{color:C.white}}>{d.title}</p><p className="text-xs" style={{color:C.gray}}>5 episodes downloaded</p></div>
          </div>
        ))}
      </div>
      <Btn className="w-full py-4 mb-3" onClick={()=>{}}><RefreshCw size={14}/>Retry Connection</Btn>
      <Btn style="outline" className="w-full py-4" onClick={()=>onNav("Downloads")}>View Downloads</Btn>
    </div>
  );
}

function LiveHomeScreen({ onNav }: any) {
  const streams = [
    {id:1,host:"@drama_recap",title:"Reacting to Shattered Vows Finale!",viewers:12400,img:"photo-1500462918059-b1a0cb512f1d",live:true},
    {id:2,host:"@kdrama_fan",title:"Weekly Drama Discussion Night",viewers:8200,img:"photo-1536440136628-849c177e76a1",live:true},
    {id:3,host:"@official_dramaverse",title:"Cast Interview: CEO's Secret Bride",viewers:45000,img:"photo-1489599849927-2ee91cede3ba",live:false,upcoming:"7:00 PM"},
    {id:4,host:"@fan_reacts",title:"Horror Drama Marathon Watch Party",viewers:3100,img:"photo-1478720568477-152d9b164e26",live:false,upcoming:"9:30 PM"},
  ];
  return (
    <div className="flex flex-col h-full" style={{background:C.bg}}>
      <div className="px-4 pt-4 pb-2 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black" style={{color:C.white}}>Live</h2>
          <p className="text-xs" style={{color:C.gray}}>Watch with the community</p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full" style={{background:"rgba(232,23,93,0.15)"}}>
          <span className="w-2 h-2 rounded-full animate-pulse" style={{background:C.primary}}/>
          <span className="text-xs font-bold" style={{color:C.primary}}>LIVE</span>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto px-4" style={{scrollbarWidth:"none"}}>
        {/* Live Now */}
        <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{color:C.gray}}>🔴 Live Now</p>
        {streams.filter(s=>s.live).map(s=>(
          <button key={s.id} onClick={()=>onNav("LivePlayer")} className="w-full rounded-2xl overflow-hidden mb-3" style={{background:C.surface}}>
            <div className="relative" style={{height:"160px"}}>
              <img src={imgUrl(s.img,400,200)} className="w-full h-full object-cover" alt=""/>
              <div className="absolute inset-0" style={{background:"linear-gradient(to top, rgba(0,0,0,0.8), transparent 40%)"}}/>
              <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full" style={{background:"rgba(232,23,93,0.9)"}}>
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"/>
                <span className="text-[10px] font-black text-white">LIVE</span>
              </div>
              <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full" style={{background:"rgba(0,0,0,0.7)"}}>
                <Eye size={10} color={C.white}/><span className="text-[10px] text-white font-bold">{(s.viewers/1000).toFixed(1)}K</span>
              </div>
              <div className="absolute bottom-3 left-3 right-3">
                <p className="text-sm font-black text-white">{s.title}</p>
                <p className="text-xs mt-1" style={{color:"rgba(255,255,255,0.7)"}}>{s.host}</p>
              </div>
            </div>
          </button>
        ))}
        <p className="text-xs font-bold uppercase tracking-widest mb-3 mt-4" style={{color:C.gray}}>📅 Upcoming Streams</p>
        {streams.filter(s=>!s.live).map(s=>(
          <div key={s.id} className="flex gap-3 mb-3 rounded-2xl p-3" style={{background:C.surface}}>
            <img src={imgUrl(s.img,80,60)} className="w-20 h-14 rounded-xl object-cover" alt=""/>
            <div className="flex-1">
              <p className="text-sm font-bold" style={{color:C.white}}>{s.title}</p>
              <p className="text-xs mt-0.5" style={{color:C.gray}}>{s.host}</p>
              <div className="flex items-center gap-1 mt-1"><Clock size={10} color={C.primary}/><span className="text-xs font-bold" style={{color:C.primary}}>{s.upcoming}</span></div>
            </div>
            <button className="self-center px-3 py-1.5 rounded-xl text-xs font-bold" style={{background:"rgba(232,23,93,0.15)",color:C.primary}}>Remind</button>
          </div>
        ))}
        <div className="h-4"/>
      </div>
      <BottomNav active="LiveHome" onNav={onNav}/>
    </div>
  );
}

function LivePlayerScreen({ onNav }: any) {
  const [message, setMessage] = useState("");
  const [reaction, setReaction] = useState("");
  const messages = [
    {u:"@fan_girl",m:"OMG this is so good!! 💕",t:"just now"},
    {u:"@drama_lover",m:"Best live stream ever!!!",t:"1m"},
    {u:"@kpop_stan",m:"I literally cried at that scene 😭",t:"2m"},
    {u:"@binge_queen",m:"Can't believe the ending!!",t:"3m"},
    {u:"@movie_buff",m:"Sarah's acting is incredible",t:"4m"},
  ];
  return (
    <div className="flex flex-col h-full" style={{background:"#000"}}>
      {/* Video */}
      <div className="relative" style={{flex:"1 1 55%",minHeight:0}}>
        <img src={imgUrl("photo-1500462918059-b1a0cb512f1d",400,500)} className="w-full h-full object-cover opacity-80" alt=""/>
        <div className="absolute inset-0" style={{background:"linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, transparent 40%, rgba(0,0,0,0.3) 100%)"}}/>
        {/* Top controls */}
        <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between">
          <button onClick={()=>onNav("LiveHome")}><ArrowLeft size={20} color="white"/></button>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full" style={{background:"rgba(232,23,93,0.9)"}}>
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"/>
              <span className="text-xs font-black text-white">LIVE</span>
            </div>
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-full" style={{background:"rgba(0,0,0,0.6)"}}>
              <Eye size={11} color="white"/><span className="text-xs font-bold text-white">45.2K</span>
            </div>
          </div>
          <button onClick={()=>onNav("ShareScreen")}><Share2 size={18} color="white"/></button>
        </div>
        {/* Host info */}
        <div className="absolute bottom-3 left-4 right-16 flex items-center gap-3">
          <Avatar size={36}/>
          <div>
            <p className="text-sm font-black text-white">@official_dramaverse</p>
            <p className="text-xs" style={{color:"rgba(255,255,255,0.7)"}}>Cast Interview Live</p>
          </div>
          <button className="px-3 py-1.5 rounded-full text-xs font-bold" style={{background:C.primary,color:"white"}}>Follow</button>
        </div>
        {/* Reactions sidebar */}
        <div className="absolute bottom-3 right-4 flex flex-col gap-2">
          {["❤️","🔥","😂","👏"].map(r=>(
            <button key={r} onClick={()=>setReaction(r)} className="w-9 h-9 rounded-full flex items-center justify-center text-lg" style={{background:"rgba(0,0,0,0.5)"}}>{r}</button>
          ))}
          <button className="w-9 h-9 rounded-full flex items-center justify-center" style={{background:"rgba(0,0,0,0.5)"}}>
            <Gift size={16} color={C.gold}/>
          </button>
        </div>
      </div>
      {/* Chat */}
      <div className="flex flex-col" style={{flex:"1 1 45%",background:C.bg,minHeight:0}}>
        <div className="flex-1 overflow-y-auto px-4 pt-3" style={{scrollbarWidth:"none"}}>
          {messages.map((m,i)=>(
            <div key={i} className="flex gap-2 mb-2">
              <Avatar size={20}/>
              <div>
                <span className="text-[10px] font-bold mr-1" style={{color:C.primary}}>{m.u}</span>
                <span className="text-xs" style={{color:C.grayLight}}>{m.m}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 px-4 py-3 border-t" style={{borderColor:C.border}}>
          <div className="flex-1 flex items-center gap-2 rounded-full px-4 py-2.5" style={{background:C.surface2}}>
            <input value={message} onChange={e=>setMessage(e.target.value)} placeholder="Send a message..." className="bg-transparent outline-none flex-1 text-xs" style={{color:C.white}}/>
          </div>
          <button className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0" style={{background:C.primary}}>
            <Send size={14} color="white"/>
          </button>
        </div>
      </div>
    </div>
  );
}

function LiveEndedScreen({ onNav }: any) {
  return (
    <div className="flex flex-col h-full items-center justify-center px-6" style={{background:C.bg}}>
      <div className="w-24 h-24 rounded-full mx-auto mb-5 flex items-center justify-center" style={{background:C.surface}}>
        <Tv size={40} color={C.grayDark}/>
      </div>
      <h2 className="text-xl font-black mb-2" style={{color:C.white}}>Stream Has Ended</h2>
      <p className="text-sm text-center mb-6" style={{color:C.gray}}>@official_dramaverse ended the live stream. Thanks for watching with 45.2K viewers!</p>
      <div className="w-full rounded-2xl p-4 mb-6" style={{background:C.surface}}>
        <p className="text-xs font-bold mb-3" style={{color:C.gray}}>Stream Highlights</p>
        <div className="flex gap-4 text-center">
          {[["45.2K","Peak Viewers"],["1.2K","Comments"],["892","Gifts"]].map(([v,l])=>(
            <div key={l} className="flex-1"><p className="text-lg font-black" style={{color:C.primary}}>{v}</p><p className="text-xs" style={{color:C.gray}}>{l}</p></div>
          ))}
        </div>
      </div>
      <Btn className="w-full py-4 mb-3" onClick={()=>onNav("LiveHome")}>Back to Live</Btn>
      <Btn style="outline" className="w-full py-4" onClick={()=>onNav("Home")}>Explore Dramas</Btn>
    </div>
  );
}

function WatchlistScreen({ onNav }: any) {
  const [tab, setTab] = useState("dramas");
  return (
    <div className="flex flex-col h-full" style={{background:C.bg}}>
      <div className="px-4 pt-4 pb-2 flex items-center justify-between">
        <h2 className="text-xl font-black" style={{color:C.white}}>My Watchlist</h2>
        <button className="text-xs font-bold" style={{color:C.primary}}>Edit</button>
      </div>
      <div className="flex px-4 gap-1 mb-4 rounded-2xl p-1" style={{background:C.surface}}>
        {[{id:"dramas",l:"Saved Dramas"},{id:"episodes",l:"Episodes"},{id:"downloads",l:"Downloads"}].map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} className="flex-1 py-2.5 rounded-xl text-xs font-bold transition-all" style={{background:tab===t.id?C.primary:"transparent",color:tab===t.id?C.white:C.gray}}>{t.l}</button>
        ))}
      </div>
      <div className="flex-1 overflow-y-auto px-4" style={{scrollbarWidth:"none"}}>
        {tab==="dramas" && dramas.slice(0,5).map(d=>(
          <div key={d.id} className="flex gap-3 mb-3 rounded-2xl overflow-hidden" style={{background:C.surface}}>
            <img src={imgUrl(d.img,80,100)} className="w-20 object-cover flex-shrink-0" alt={d.title}/>
            <div className="flex-1 py-3 pr-3">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-black" style={{color:C.white}}>{d.title}</p>
                  <p className="text-xs mt-0.5" style={{color:C.gray}}>{d.eps} Episodes • {d.genre}</p>
                  <StarRow rating={d.rating}/>
                </div>
                <button onClick={()=>onNav("Player")} className="w-8 h-8 rounded-full flex items-center justify-center mt-1" style={{background:C.primary}}>
                  <Play size={12} color="white" fill="white"/>
                </button>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Tag>{d.tag||d.genre}</Tag>
                <p className="text-xs" style={{color:C.grayDark}}>Ep 4 of {d.eps}</p>
              </div>
            </div>
          </div>
        ))}
        {tab==="downloads" && <div onClick={()=>onNav("Downloads")} className="cursor-pointer">{dramas.slice(0,3).map(d=>(
          <div key={d.id} className="flex gap-3 mb-3 rounded-2xl p-3" style={{background:C.surface}}>
            <img src={imgUrl(d.img,60,60)} className="w-14 h-14 rounded-xl object-cover" alt=""/>
            <div className="flex-1">
              <p className="text-sm font-bold" style={{color:C.white}}>{d.title}</p>
              <p className="text-xs mt-0.5" style={{color:C.gray}}>3 episodes • 245 MB</p>
              <div className="flex items-center gap-2 mt-1">
                <HardDrive size={10} color={C.green}/><span className="text-xs" style={{color:C.green}}>Downloaded</span>
              </div>
            </div>
          </div>
        ))}</div>}
        {tab==="episodes" && dramas.slice(0,4).map(d=>(
          <div key={d.id} className="flex gap-3 mb-3 rounded-2xl p-3" style={{background:C.surface}}>
            <div className="relative w-24 h-16 rounded-xl overflow-hidden flex-shrink-0" style={{background:C.surface2}}>
              <img src={imgUrl(d.img,96,64)} className="w-full h-full object-cover" alt=""/>
              <div className="absolute bottom-1 left-1 right-1"><div className="h-0.5 rounded-full" style={{background:C.surface3}}><div className="h-full rounded-full" style={{width:`${Math.random()*80+10}%`,background:C.primary}}/></div></div>
            </div>
            <div>
              <p className="text-sm font-bold" style={{color:C.white}}>{d.title}</p>
              <p className="text-xs mt-0.5" style={{color:C.gray}}>Ep {d.id+2} • 2:34 min</p>
            </div>
          </div>
        ))}
        <div className="h-4"/>
      </div>
      <BottomNav active="Watchlist" onNav={onNav}/>
    </div>
  );
}

function ProfileScreen({ onNav }: any) {
  const menuItems = [
    {icon:Clock,label:"Watch History",screen:"Home"},
    {icon:Download,label:"My Downloads",screen:"Downloads"},
    {icon:Bookmark,label:"My Watchlist",screen:"Watchlist"},
    {icon:Bell,label:"Notifications",screen:"Notifications"},
    {icon:Globe,label:"Language",screen:"Language"},
    {icon:Settings,label:"Settings",screen:"Settings"},
    {icon:Crown,label:"Upgrade Plan",screen:"UpgradeMembership"},
    {icon:Users,label:"Invite Friends",screen:"InviteFriends"},
  ];
  return (
    <div className="flex flex-col h-full" style={{background:C.bg}}>
      <div className="flex-1 overflow-y-auto" style={{scrollbarWidth:"none"}}>
        {/* Profile header */}
        <div className="relative px-4 pt-6 pb-6" style={{background:C.surface}}>
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-20 h-20 rounded-full overflow-hidden" style={{background:C.grad}}>
                <img src="https://i.pravatar.cc/80?img=47" className="w-full h-full object-cover" alt="Profile"/>
              </div>
              <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full flex items-center justify-center" style={{background:C.primary}}>
                <Camera size={11} color="white"/>
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-black" style={{color:C.white}}>Sarah Johnson</h2>
              <p className="text-sm" style={{color:C.gray}}>@sarah_drama</p>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full" style={{background:"rgba(245,158,11,0.15)"}}>
                  <Crown size={11} color={C.gold}/>
                  <span className="text-xs font-bold" style={{color:C.gold}}>PREMIUM</span>
                </div>
                <span className="text-xs" style={{color:C.gray}}>Yearly Plan</span>
              </div>
            </div>
            <button onClick={()=>onNav("EditProfile")}><Edit3 size={18} color={C.gray}/></button>
          </div>
          {/* Stats */}
          <div className="flex mt-5 gap-0">
            {[["247","Watched"],["89","Watchlist"],["12","Downloads"]].map(([v,l])=>(
              <div key={l} className="flex-1 text-center border-r last:border-0" style={{borderColor:C.border}}>
                <p className="text-lg font-black" style={{color:C.white}}>{v}</p>
                <p className="text-xs" style={{color:C.gray}}>{l}</p>
              </div>
            ))}
          </div>
        </div>
        {/* Subscription card */}
        <div className="mx-4 mt-4 rounded-2xl p-4" style={{background:C.gradSoft,border:`1px solid rgba(232,23,93,0.2)`}}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2"><Crown size={16} color={C.gold}/><span className="text-sm font-black" style={{color:C.white}}>Premium Member</span></div>
            <button onClick={()=>onNav("UpgradeMembership")} className="text-xs font-bold" style={{color:C.primary}}>Manage</button>
          </div>
          <p className="text-xs" style={{color:C.gray}}>Renews on Jun 24, 2027 • Yearly Plan</p>
        </div>
        {/* Menu */}
        <div className="px-4 mt-4">
          {menuItems.map(({icon:Icon,label,screen})=>(
            <button key={label} onClick={()=>onNav(screen)} className="flex items-center gap-4 w-full py-4 border-b" style={{borderColor:C.border}}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{background:C.surface2}}>
                <Icon size={16} color={C.primary}/>
              </div>
              <span className="flex-1 text-sm font-semibold text-left" style={{color:C.white}}>{label}</span>
              <ChevronRight size={16} color={C.grayDark}/>
            </button>
          ))}
          <button className="flex items-center gap-4 w-full py-4 mt-2" onClick={()=>{}}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{background:"rgba(232,23,93,0.12)"}}>
              <LogOut size={16} color={C.primary}/>
            </div>
            <span className="text-sm font-semibold" style={{color:C.primary}}>Logout</span>
          </button>
        </div>
        <div className="h-4"/>
      </div>
      <BottomNav active="Profile" onNav={onNav}/>
    </div>
  );
}

function EditProfileScreen({ onNav }: any) {
  return (
    <div className="flex flex-col h-full overflow-y-auto" style={{background:C.bg}}>
      <TopBar title="Edit Profile" onBack={()=>onNav("Profile")} right={<button className="text-sm font-bold" style={{color:C.primary}}>Save</button>}/>
      <div className="flex flex-col items-center px-6 py-4 gap-5">
        <div className="relative">
          <div className="w-24 h-24 rounded-full overflow-hidden" style={{background:C.grad}}>
            <img src="https://i.pravatar.cc/96?img=47" className="w-full h-full object-cover" alt=""/>
          </div>
          <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full flex items-center justify-center" style={{background:C.primary}}>
            <Camera size={14} color="white"/>
          </button>
        </div>
        <div className="w-full flex flex-col gap-4">
          <Input label="Full Name" placeholder="Sarah Johnson" icon={User}/>
          <Input label="Username" placeholder="@sarah_drama" icon={User}/>
          <Input label="Email" type="email" placeholder="sarah@example.com" icon={Mail}/>
          <Input label="Mobile" type="tel" placeholder="+1 234 567 8900" icon={Phone}/>
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold uppercase tracking-widest" style={{color:C.gray}}>Bio</label>
            <textarea rows={3} placeholder="Tell us about yourself..." className="rounded-2xl px-4 py-3 text-sm resize-none outline-none border" style={{background:C.surface2,borderColor:C.border,color:C.white}}/>
          </div>
        </div>
        <Btn className="w-full py-4">Save Changes</Btn>
      </div>
    </div>
  );
}

function NotificationsScreen({ onNav }: any) {
  const notifs = [
    {type:"new_ep",title:"New Episode Available",sub:"CEO's Secret Bride — Ep 23 just dropped!",time:"2m ago",read:false,icon:PlayCircle,color:C.primary},
    {type:"live",title:"Live Stream Starting",sub:"@kdrama_fan goes live in 10 minutes",time:"10m ago",read:false,icon:Radio,color:C.primary},
    {type:"sub",title:"Subscription Renewing Soon",sub:"Your plan renews in 7 days — $79.99",time:"1h ago",read:true,icon:Crown,color:C.gold},
    {type:"rec",title:"Recommended For You",sub:"Based on your watching: Forbidden Love",time:"3h ago",read:true,icon:Sparkles,color:C.accent},
    {type:"friend",title:"Friend Activity",sub:"@binge_queen99 started watching Shattered Vows",time:"5h ago",read:true,icon:Users,color:C.green},
  ];
  return (
    <div className="flex flex-col h-full" style={{background:C.bg}}>
      <TopBar title="Notifications" onBack={()=>onNav("Profile")} right={<button className="text-xs font-bold" style={{color:C.primary}}>Mark All Read</button>}/>
      <div className="flex-1 overflow-y-auto px-4" style={{scrollbarWidth:"none"}}>
        {notifs.map((n,i)=>(
          <div key={i} className="flex gap-3 py-4 border-b" style={{borderColor:C.border,background:n.read?"transparent":"rgba(232,23,93,0.04)"}}>
            <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{background:`${n.color}22`}}>
              <n.icon size={18} color={n.color}/>
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <p className="text-sm font-bold" style={{color:C.white}}>{n.title}</p>
                {!n.read && <div className="w-2 h-2 rounded-full" style={{background:C.primary}}/>}
              </div>
              <p className="text-xs mt-0.5" style={{color:C.gray}}>{n.sub}</p>
              <p className="text-xs mt-1" style={{color:C.grayDark}}>{n.time}</p>
            </div>
          </div>
        ))}
        <div className="h-4"/>
      </div>
    </div>
  );
}

function LanguageScreen({ onNav }: any) {
  const [lang, setLang] = useState("en");
  const langs = [{id:"en",label:"English",native:"English"},{id:"ko",label:"Korean",native:"한국어"},{id:"ja",label:"Japanese",native:"日本語"},{id:"zh",label:"Chinese",native:"中文"},{id:"es",label:"Spanish",native:"Español"},{id:"fr",label:"French",native:"Français"},{id:"de",label:"German",native:"Deutsch"},{id:"pt",label:"Portuguese",native:"Português"},{id:"hi",label:"Hindi",native:"हिंदी"},{id:"ar",label:"Arabic",native:"العربية"}];
  return (
    <div className="flex flex-col h-full" style={{background:C.bg}}>
      <TopBar title="Language" onBack={()=>onNav("Profile")}/>
      <div className="flex-1 overflow-y-auto px-4" style={{scrollbarWidth:"none"}}>
        <p className="text-xs font-bold uppercase tracking-widest mb-3 pt-2" style={{color:C.gray}}>App Language</p>
        {langs.map(l=>(
          <button key={l.id} onClick={()=>setLang(l.id)} className="flex items-center justify-between w-full py-4 border-b" style={{borderColor:C.border}}>
            <div>
              <p className="text-sm font-bold" style={{color:C.white}}>{l.label}</p>
              <p className="text-xs" style={{color:C.gray}}>{l.native}</p>
            </div>
            {lang===l.id && <Check size={18} color={C.primary}/>}
          </button>
        ))}
        <div className="h-4"/>
      </div>
    </div>
  );
}

function SettingsScreen({ onNav }: any) {
  const sections = [
    {title:"Account",items:[{icon:User,label:"Account Settings",screen:"AccountSettings"},{icon:Shield,label:"Privacy Settings",screen:"PrivacySettings"},{icon:Key,label:"Security",screen:"SecuritySettings"}]},
    {title:"App",items:[{icon:Settings,label:"App Preferences",screen:"AppPrefs"},{icon:Moon,label:"Theme",screen:"ThemeSettings"},{icon:Globe,label:"Language",screen:"Language"}]},
    {title:"Subscription",items:[{icon:Crown,label:"Manage Subscription",screen:"SubPlans"},{icon:Download,label:"Downloads",screen:"Downloads"},{icon:HardDrive,label:"Storage",screen:"StorageMgmt"}]},
    {title:"Support",items:[{icon:Info,label:"Help Center",screen:"Home"},{icon:Flag,label:"Report a Bug",screen:"Home"},{icon:Users,label:"Invite Friends",screen:"InviteFriends"}]},
  ];
  return (
    <div className="flex flex-col h-full" style={{background:C.bg}}>
      <TopBar title="Settings" onBack={()=>onNav("Profile")}/>
      <div className="flex-1 overflow-y-auto px-4" style={{scrollbarWidth:"none"}}>
        {sections.map(sec=>(
          <div key={sec.title} className="mb-5">
            <p className="text-xs font-bold uppercase tracking-widest mb-2 pt-2" style={{color:C.gray}}>{sec.title}</p>
            <div className="rounded-2xl overflow-hidden" style={{background:C.surface}}>
              {sec.items.map(({icon:Icon,label,screen},i)=>(
                <button key={label} onClick={()=>onNav(screen)} className="flex items-center gap-4 w-full px-4 py-4 border-b last:border-0" style={{borderColor:C.border}}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{background:C.surface2}}>
                    <Icon size={15} color={C.primary}/>
                  </div>
                  <span className="flex-1 text-sm font-semibold text-left" style={{color:C.white}}>{label}</span>
                  <ChevronRight size={15} color={C.grayDark}/>
                </button>
              ))}
            </div>
          </div>
        ))}
        <button className="w-full py-4 rounded-2xl text-sm font-bold mb-4" style={{background:"rgba(232,23,93,0.1)",color:C.primary,border:`1px solid rgba(232,23,93,0.2)`}}>
          Delete Account
        </button>
        <p className="text-center text-xs mb-4" style={{color:C.grayDark}}>DramaVerse v2.4.1 • Build 2024.06</p>
        <div className="h-4"/>
      </div>
    </div>
  );
}

function GenericSettingsScreen({ title, onNav, items }: any) {
  const [toggles, setToggles] = useState<Record<string,boolean>>({});
  return (
    <div className="flex flex-col h-full" style={{background:C.bg}}>
      <TopBar title={title} onBack={()=>onNav("Settings")}/>
      <div className="flex-1 overflow-y-auto px-4 pt-2" style={{scrollbarWidth:"none"}}>
        {items.map((section: any) => (
          <div key={section.title} className="mb-5">
            <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{color:C.gray}}>{section.title}</p>
            <div className="rounded-2xl overflow-hidden" style={{background:C.surface}}>
              {section.items.map((item: any) => (
                <div key={item.label} className="flex items-center justify-between px-4 py-4 border-b last:border-0" style={{borderColor:C.border}}>
                  <div>
                    <p className="text-sm font-semibold" style={{color:C.white}}>{item.label}</p>
                    {item.sub && <p className="text-xs mt-0.5" style={{color:C.gray}}>{item.sub}</p>}
                  </div>
                  {item.toggle !== false ? (
                    <button onClick={()=>setToggles(t=>({...t,[item.label]:!t[item.label]}))} className="w-12 h-6 rounded-full relative transition-all" style={{background:toggles[item.label]?C.primary:C.grayDark}}>
                      <div className="w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all" style={{left:toggles[item.label]?"26px":"2px"}}/>
                    </button>
                  ) : <ChevronRight size={15} color={C.grayDark}/>}
                </div>
              ))}
            </div>
          </div>
        ))}
        <div className="h-4"/>
      </div>
    </div>
  );
}

function DownloadsScreen({ onNav }: any) {
  return (
    <div className="flex flex-col h-full" style={{background:C.bg}}>
      <TopBar title="Downloads" onBack={()=>onNav("Profile")} right={<button className="text-xs font-bold" style={{color:C.primary}}>Manage</button>}/>
      <div className="px-4 py-3 rounded-2xl mx-4 mb-4 flex items-center justify-between" style={{background:C.surface}}>
        <div className="flex items-center gap-2"><HardDrive size={16} color={C.primary}/><span className="text-sm font-bold" style={{color:C.white}}>2.4 GB Used</span></div>
        <div className="text-right"><span className="text-xs" style={{color:C.gray}}>of 5 GB</span></div>
      </div>
      <div className="flex-1 overflow-y-auto px-4" style={{scrollbarWidth:"none"}}>
        {dramas.slice(0,5).map(d=>(
          <div key={d.id} className="flex gap-3 mb-3 rounded-2xl overflow-hidden" style={{background:C.surface}}>
            <img src={imgUrl(d.img,70,90)} className="w-16 object-cover flex-shrink-0" alt=""/>
            <div className="flex-1 py-3">
              <p className="text-sm font-bold" style={{color:C.white}}>{d.title}</p>
              <p className="text-xs mt-0.5" style={{color:C.gray}}>3 episodes • {(Math.random()*300+100).toFixed(0)} MB</p>
              <div className="flex items-center gap-2 mt-1">
                <HardDrive size={10} color={C.green}/><span className="text-xs" style={{color:C.green}}>Downloaded</span>
              </div>
            </div>
            <button className="pr-3 self-center"><Trash2 size={16} color={C.grayDark}/></button>
          </div>
        ))}
        <button onClick={()=>onNav("DownloadProgress")} className="flex items-center gap-3 py-3 px-4 rounded-2xl w-full border" style={{background:C.surface,borderColor:C.border}}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center animate-spin" style={{border:`2px solid ${C.surface3}`,borderTopColor:C.primary}}/><span className="text-sm font-bold" style={{color:C.white}}>CEO&apos;s Secret Bride — Downloading...</span>
        </button>
        <div className="h-4"/>
      </div>
    </div>
  );
}

function DownloadProgressScreen({ onNav }: any) {
  const [prog, setProg] = useState(62);
  useEffect(()=>{ const t=setInterval(()=>setProg(p=>Math.min(100,p+1)),200);return()=>clearInterval(t); },[]);
  return (
    <div className="flex flex-col h-full" style={{background:C.bg}}>
      <TopBar title="Downloading" onBack={()=>onNav("Downloads")}/>
      <div className="flex flex-col px-6 py-8 gap-6">
        <div className="rounded-2xl overflow-hidden" style={{height:"180px",background:C.surface}}>
          <img src={imgUrl("photo-1500462918059-b1a0cb512f1d",400,200)} className="w-full h-full object-cover" alt=""/>
        </div>
        <div>
          <h2 className="text-lg font-black" style={{color:C.white}}>CEO&apos;s Secret Bride</h2>
          <p className="text-sm mt-1" style={{color:C.gray}}>Season 1 • 5 Episodes Queued</p>
        </div>
        <div>
          <div className="flex justify-between mb-2">
            <span className="text-xs font-bold" style={{color:C.white}}>Episode 3 of 5</span>
            <span className="text-xs font-bold" style={{color:C.primary}}>{prog}%</span>
          </div>
          <div className="h-2 rounded-full overflow-hidden" style={{background:C.surface3}}>
            <div className="h-full rounded-full transition-all" style={{width:`${prog}%`,background:C.grad}}/>
          </div>
          <p className="text-xs mt-2" style={{color:C.gray}}>2.3 MB/s • ~18 seconds remaining</p>
        </div>
        {prog<100 ? (
          <Btn style="outline" className="w-full py-4">Pause Download</Btn>
        ) : (
          <Btn className="w-full py-4" onClick={()=>onNav("Downloads")}><CheckCircle size={14}/>Download Complete!</Btn>
        )}
      </div>
    </div>
  );
}

function StorageMgmtScreen({ onNav }: any) {
  return (
    <div className="flex flex-col h-full" style={{background:C.bg}}>
      <TopBar title="Storage" onBack={()=>onNav("Downloads")}/>
      <div className="flex flex-col px-6 py-4 gap-5">
        {/* Storage gauge */}
        <div className="rounded-3xl p-5" style={{background:C.surface}}>
          <div className="flex justify-between mb-3">
            <span className="text-sm font-bold" style={{color:C.white}}>Storage Used</span>
            <span className="text-sm font-bold" style={{color:C.primary}}>2.4 / 5 GB</span>
          </div>
          <div className="h-3 rounded-full overflow-hidden mb-3" style={{background:C.surface3}}>
            <div className="h-full rounded-full" style={{width:"48%",background:C.grad}}/>
          </div>
          <div className="flex gap-4">
            {[["#e8175d","Downloads","1.8 GB"],["#7c3aed","Cache","0.6 GB"],["#444","Free","2.6 GB"]].map(([color,label,size])=>(
              <div key={label} className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full" style={{background:color}}/><span className="text-xs" style={{color:C.gray}}>{label} {size}</span></div>
            ))}
          </div>
        </div>
        <Btn style="outline" className="w-full py-3" onClick={()=>{}}><RefreshCw size={14}/>Clear Cache (612 MB)</Btn>
        <div className="rounded-2xl overflow-hidden" style={{background:C.surface}}>
          {[["Download Quality","HD 720p"],["Auto Delete Watched","After 30 days"],["Download Over WiFi Only","Enabled"]].map(([k,v])=>(
            <div key={k} className="flex justify-between px-4 py-4 border-b last:border-0" style={{borderColor:C.border}}>
              <span className="text-sm" style={{color:C.white}}>{k}</span>
              <span className="text-sm font-bold" style={{color:C.primary}}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CommentsScreen({ onNav }: any) {
  const [msg, setMsg] = useState("");
  const comments = [
    {u:"@drama_addict",t:"The ending of episode 7 literally had me screaming!! 😱",likes:234,time:"2h ago"},
    {u:"@kdrama_fan88",t:"Sarah's acting is absolutely phenomenal in this series",likes:187,time:"4h ago"},
    {u:"@binge_watch_life",t:"Can't believe Marcus was the one behind it all this time 🤯",likes:342,time:"6h ago"},
    {u:"@romantic_at_heart",t:"The chemistry between the leads is off the charts 💕",likes:156,time:"8h ago"},
  ];
  return (
    <div className="flex flex-col h-full" style={{background:C.bg}}>
      <TopBar title="Comments" onBack={()=>onNav("DramaDetail")} right={<span className="text-xs" style={{color:C.gray}}>1.2K</span>}/>
      <div className="flex-1 overflow-y-auto px-4 pt-2" style={{scrollbarWidth:"none"}}>
        {comments.map((c,i)=>(
          <div key={i} className="flex gap-3 py-4 border-b" style={{borderColor:C.border}}>
            <Avatar size={32}/>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-bold" style={{color:C.white}}>{c.u}</span>
                <span className="text-xs" style={{color:C.grayDark}}>{c.time}</span>
              </div>
              <p className="text-sm" style={{color:C.grayLight}}>{c.t}</p>
              <div className="flex items-center gap-4 mt-2">
                <button className="flex items-center gap-1"><Heart size={13} color={C.gray}/><span className="text-xs" style={{color:C.gray}}>{c.likes}</span></button>
                <button className="flex items-center gap-1"><MessageCircle size={13} color={C.gray}/><span className="text-xs" style={{color:C.gray}}>Reply</span></button>
                <button><Flag size={13} color={C.grayDark}/></button>
              </div>
            </div>
          </div>
        ))}
        <div className="h-4"/>
      </div>
      <div className="flex items-center gap-3 px-4 py-3 border-t" style={{borderColor:C.border}}>
        <Avatar size={32}/>
        <div className="flex-1 flex items-center gap-2 rounded-full px-4 py-2.5" style={{background:C.surface2}}>
          <input value={msg} onChange={e=>setMsg(e.target.value)} placeholder="Write a comment..." className="bg-transparent outline-none flex-1 text-xs" style={{color:C.white}}/>
        </div>
        <button className="w-9 h-9 rounded-full flex items-center justify-center" style={{background:C.primary}}>
          <Send size={14} color="white"/>
        </button>
      </div>
    </div>
  );
}

function ReviewsScreen({ onNav }: any) {
  const reviews = [
    {u:"@drama_queen",r:5,t:"Absolutely masterful storytelling! Every episode left me breathless. The production quality rivals any Netflix original.",date:"Jun 2024",helpful:89},
    {u:"@binge_king",r:4,t:"Great drama! The leads have incredible chemistry. The only complaint is some episodes felt rushed.",date:"May 2024",helpful:45},
    {u:"@story_lover",r:5,t:"Best micro drama of 2024! Can't believe how they packed so much emotion into 2-minute episodes.",date:"Apr 2024",helpful:112},
  ];
  return (
    <div className="flex flex-col h-full" style={{background:C.bg}}>
      <TopBar title="Reviews" onBack={()=>onNav("DramaDetail")}/>
      <div className="flex-1 overflow-y-auto px-4 pt-2" style={{scrollbarWidth:"none"}}>
        {/* Overall rating */}
        <div className="rounded-2xl p-4 mb-4" style={{background:C.surface}}>
          <div className="flex items-center gap-4">
            <div className="text-center">
              <p className="text-4xl font-black" style={{color:C.white}}>4.8</p>
              <StarRow rating={4.8}/>
              <p className="text-xs mt-1" style={{color:C.gray}}>2,847 reviews</p>
            </div>
            <div className="flex-1">
              {[5,4,3,2,1].map(n=>(
                <div key={n} className="flex items-center gap-2 mb-1">
                  <span className="text-xs w-3" style={{color:C.gray}}>{n}</span>
                  <div className="flex-1 h-1.5 rounded-full" style={{background:C.surface3}}>
                    <div className="h-full rounded-full" style={{width:`${[85,10,3,1,1][5-n]}%`,background:C.gold}}/>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <Btn className="w-full py-3 mb-4">Write a Review</Btn>
        {reviews.map((r,i)=>(
          <div key={i} className="rounded-2xl p-4 mb-3" style={{background:C.surface}}>
            <div className="flex items-center gap-2 mb-2"><Avatar size={28}/><span className="text-xs font-bold" style={{color:C.white}}>{r.u}</span><StarRow rating={r.r}/></div>
            <p className="text-sm mb-2" style={{color:C.grayLight}}>{r.t}</p>
            <div className="flex items-center justify-between">
              <span className="text-xs" style={{color:C.grayDark}}>{r.date}</span>
              <button className="flex items-center gap-1 text-xs" style={{color:C.gray}}><ThumbsUp size={12}/>{r.helpful} helpful</button>
            </div>
          </div>
        ))}
        <div className="h-4"/>
      </div>
    </div>
  );
}

function ShareScreen({ onNav }: any) {
  const options = [
    {icon:"📱",label:"WhatsApp"},{icon:"📘",label:"Facebook"},{icon:"🐦",label:"Twitter"},{icon:"📸",label:"Instagram"},
    {icon:"💬",label:"iMessage"},{icon:"📧",label:"Email"},{icon:"🔗",label:"Copy Link"},{icon:"⬆️",label:"More"},
  ];
  return (
    <div className="flex flex-col h-full items-center justify-end" style={{background:"rgba(0,0,0,0.7)"}}>
      <div className="w-full rounded-t-3xl p-6" style={{background:C.surface}}>
        <div className="w-10 h-1 rounded-full mx-auto mb-5" style={{background:C.grayDark}}/>
        <p className="text-base font-black mb-4" style={{color:C.white}}>Share Drama</p>
        <div className="flex gap-3 mb-5 rounded-2xl p-3" style={{background:C.surface2}}>
          <img src={imgUrl("photo-1536440136628-849c177e76a1",60,60)} className="w-14 h-14 rounded-xl object-cover" alt=""/>
          <div><p className="text-sm font-bold" style={{color:C.white}}>Shattered Vows</p><p className="text-xs" style={{color:C.gray}}>48 Episodes • Romance</p><p className="text-xs mt-1" style={{color:C.primary}}>dramaverse.com/shattered-vows</p></div>
        </div>
        <div className="grid grid-cols-4 gap-4 mb-6">
          {options.map(o=>(
            <button key={o.label} className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl" style={{background:C.surface2}}>{o.icon}</div>
              <span className="text-xs" style={{color:C.gray}}>{o.label}</span>
            </button>
          ))}
        </div>
        <Btn style="outline" className="w-full py-3" onClick={()=>onNav("DramaDetail")}>Cancel</Btn>
      </div>
    </div>
  );
}

function InviteFriendsScreen({ onNav }: any) {
  return (
    <div className="flex flex-col h-full overflow-y-auto" style={{background:C.bg}}>
      <TopBar title="Invite Friends" onBack={()=>onNav("Profile")}/>
      <div className="flex flex-col px-6 py-4 gap-5">
        <div className="rounded-3xl p-5 text-center" style={{background:C.gradSoft,border:`1px solid rgba(232,23,93,0.2)`}}>
          <Crown size={32} color={C.gold} className="mx-auto mb-3"/>
          <h2 className="text-lg font-black" style={{color:C.white}}>Give 7 Days Free</h2>
          <p className="text-sm mt-1" style={{color:C.gray}}>Invite friends and they get 7 days free premium. You get 1 month free for each friend who subscribes!</p>
        </div>
        <div className="rounded-2xl p-4 flex items-center gap-3" style={{background:C.surface}}>
          <div className="flex-1">
            <p className="text-xs" style={{color:C.gray}}>Your referral code</p>
            <p className="text-lg font-black" style={{color:C.primary}}>SARAH2024</p>
          </div>
          <button className="px-4 py-2 rounded-xl text-xs font-bold" style={{background:C.primary,color:"white"}}>Copy</button>
        </div>
        <Btn className="w-full py-4"><Share2 size={14}/>Share Invite Link</Btn>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{color:C.gray}}>Your Invites</p>
          {[{name:"Alex Kim",status:"Joined",date:"Jun 10"}].map(f=>(
            <div key={f.name} className="flex items-center gap-3 py-3 border-b" style={{borderColor:C.border}}>
              <Avatar size={36}/>
              <div className="flex-1"><p className="text-sm font-bold" style={{color:C.white}}>{f.name}</p><p className="text-xs" style={{color:C.gray}}>{f.date}</p></div>
              <Tag color="green">{f.status}</Tag>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function RecommendationsScreen({ onNav }: any) {
  return (
    <div className="flex flex-col h-full" style={{background:C.bg}}>
      <TopBar title="For You" onBack={()=>onNav("Home")}/>
      <div className="flex-1 overflow-y-auto" style={{scrollbarWidth:"none"}}>
        <div className="px-4 py-3 mb-2 rounded-2xl mx-4" style={{background:C.gradSoft,border:`1px solid rgba(232,23,93,0.15)`}}>
          <div className="flex items-center gap-2"><Sparkles size={16} color={C.primary}/><p className="text-sm font-bold" style={{color:C.white}}>AI-Powered Picks Just For You</p></div>
          <p className="text-xs mt-1" style={{color:C.gray}}>Based on 247 episodes watched</p>
        </div>
        <Section title="Because You Liked Romance" onSeeAll={()=>{}}>
          {dramas.filter(d=>d.genre==="Romance").map(d=><DramaCard key={d.id} drama={d} size="lg" onPress={()=>onNav("DramaDetail")}/>)}
        </Section>
        <Section title="Trending in Your Network" onSeeAll={()=>{}}>
          {dramas.slice(1,5).map(d=><DramaCard key={d.id} drama={d} onPress={()=>onNav("DramaDetail")}/>)}
        </Section>
        <Section title="Hidden Gems" onSeeAll={()=>{}}>
          {dramas.slice(3).map(d=><DramaCard key={d.id} drama={d} size="sm" onPress={()=>onNav("DramaDetail")}/>)}
        </Section>
        <div className="h-4"/>
      </div>
    </div>
  );
}

function ContinueWatchingScreen({ onNav }: any) {
  return (
    <div className="flex flex-col h-full" style={{background:C.bg}}>
      <TopBar title="Continue Watching" onBack={()=>onNav("Home")}/>
      <div className="flex-1 overflow-y-auto px-4 pt-2" style={{scrollbarWidth:"none"}}>
        {dramas.slice(0,6).map((d,i)=>(
          <button key={d.id} onClick={()=>onNav("Player")} className="flex gap-3 w-full mb-4 rounded-2xl overflow-hidden" style={{background:C.surface}}>
            <div className="relative flex-shrink-0" style={{width:"120px",height:"80px"}}>
              <img src={imgUrl(d.img,120,80)} className="w-full h-full object-cover" alt=""/>
              <div className="absolute inset-0 flex items-center justify-center"><Play size={20} color="white" fill="white"/></div>
              <div className="absolute bottom-1 left-1 right-1"><div className="h-1 rounded-full" style={{background:"rgba(0,0,0,0.5)"}}><div className="h-full rounded-full" style={{width:`${(i+1)*15}%`,background:C.primary}}/></div></div>
            </div>
            <div className="flex-1 py-3 pr-3 text-left">
              <p className="text-sm font-black" style={{color:C.white}}>{d.title}</p>
              <p className="text-xs mt-0.5" style={{color:C.gray}}>S1 Ep {i+3} • {(i+1)*15}% watched</p>
              <p className="text-xs mt-1" style={{color:C.grayDark}}>Last watched {i+1}d ago</p>
            </div>
          </button>
        ))}
        <div className="h-4"/>
      </div>
    </div>
  );
}

function PremiumLockedScreen({ onNav }: any) {
  return (
    <div className="flex flex-col h-full items-center justify-center px-6" style={{background:C.bg}}>
      <div className="relative mb-6">
        <div className="w-28 h-28 rounded-3xl overflow-hidden opacity-50">
          <img src={imgUrl("photo-1500462918059-b1a0cb512f1d",200,200)} className="w-full h-full object-cover" alt=""/>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{background:C.grad}}>
            <Lock size={22} color="white"/>
          </div>
        </div>
      </div>
      <Tag color="gold"><Crown size={10} className="inline mr-1"/>PREMIUM CONTENT</Tag>
      <h2 className="text-xl font-black mt-4 mb-2 text-center" style={{color:C.white}}>This Episode is Premium Only</h2>
      <p className="text-sm text-center mb-8" style={{color:C.gray}}>Unlock unlimited episodes, exclusive dramas, and zero ads with DramaVerse Premium.</p>
      <div className="w-full rounded-2xl p-4 mb-6" style={{background:C.surface}}>
        {["Unlimited episode access","No ads ever","Download for offline","Early access to new releases"].map(b=>(
          <div key={b} className="flex items-center gap-3 py-2"><Check size={14} color={C.green}/><span className="text-sm" style={{color:C.white}}>{b}</span></div>
        ))}
      </div>
      <Btn className="w-full py-4 mb-3" onClick={()=>onNav("SubPlans")}><Crown size={14}/>Upgrade to Premium</Btn>
      <Btn style="ghost" className="w-full py-3" onClick={()=>onNav("Episodes")}>Watch Free Episodes</Btn>
    </div>
  );
}

function UpgradeMembershipScreen({ onNav }: any) {
  return (
    <div className="flex flex-col h-full overflow-y-auto" style={{background:C.bg}}>
      <TopBar title="Upgrade" onBack={()=>onNav("Profile")}/>
      <div className="flex flex-col px-6 py-4 gap-4">
        <div className="rounded-3xl p-5 text-center" style={{background:`linear-gradient(135deg, #1a0a0f, #0e0a1a)`,border:`1px solid rgba(232,23,93,0.3)`}}>
          <Crown size={40} color={C.gold} className="mx-auto mb-3"/>
          <h2 className="text-2xl font-black" style={{color:C.white,fontFamily:"'Playfair Display',serif"}}>Go Premium</h2>
          <p className="text-sm mt-2" style={{color:C.gray}}>The ultimate micro drama experience</p>
        </div>
        <div className="rounded-2xl p-4" style={{background:C.surface}}>
          <p className="text-sm font-black mb-3" style={{color:C.white}}>Current Plan</p>
          <div className="flex justify-between items-center">
            <div><p className="text-sm" style={{color:C.grayLight}}>Free Plan</p><p className="text-xs" style={{color:C.gray}}>Limited to 5 episodes/day</p></div>
            <Tag>FREE</Tag>
          </div>
        </div>
        {[{plan:"Monthly",price:"$9.99",period:"per month",highlight:false},{plan:"Yearly",price:"$79.99",period:"per year • Save 33%",highlight:true},{plan:"Lifetime",price:"$199",period:"one-time payment",highlight:false}].map(p=>(
          <button key={p.plan} onClick={()=>onNav("SubPlans")} className="rounded-2xl p-4 border-2 text-left" style={{background:p.highlight?C.gradSoft:C.surface,borderColor:p.highlight?C.primary:C.border}}>
            <div className="flex justify-between items-center">
              <div><p className="font-black" style={{color:C.white}}>{p.plan}</p><p className="text-xs mt-0.5" style={{color:C.gray}}>{p.period}</p></div>
              <div className="text-right">
                {p.highlight && <Tag color="gold">BEST</Tag>}
                <p className="text-xl font-black mt-1" style={{color:p.highlight?C.primary:C.white}}>{p.price}</p>
              </div>
            </div>
          </button>
        ))}
        <Btn className="w-full py-4" onClick={()=>onNav("SubPlans")}>Choose Plan →</Btn>
        <p className="text-center text-xs" style={{color:C.grayDark}}>7-day free trial • Cancel anytime</p>
      </div>
    </div>
  );
}

const EmptyState = ({ icon: Icon, title, sub, action, onAction }: any) => (
  <div className="flex flex-col h-full items-center justify-center px-6" style={{background:"inherit"}}>
    <div className="w-24 h-24 rounded-full flex items-center justify-center mb-5" style={{background:C.surface}}>
      <Icon size={40} color={C.grayDark}/>
    </div>
    <h2 className="text-xl font-black mb-2 text-center" style={{color:C.white}}>{title}</h2>
    <p className="text-sm text-center mb-8" style={{color:C.gray}}>{sub}</p>
    {action && <Btn className="px-8 py-4" onClick={onAction}>{action}</Btn>}
  </div>
);

const ErrorState = ({ icon: Icon, color, title, sub, action, onAction, extra }: any) => (
  <div className="flex flex-col h-full items-center justify-center px-6" style={{background:"inherit"}}>
    <div className="w-24 h-24 rounded-full flex items-center justify-center mb-5" style={{background:`${color}15`}}>
      <Icon size={40} color={color}/>
    </div>
    <h2 className="text-xl font-black mb-2 text-center" style={{color:C.white}}>{title}</h2>
    <p className="text-sm text-center mb-8" style={{color:C.gray}}>{sub}</p>
    {extra && <div className="w-full rounded-2xl p-4 mb-5" style={{background:`${color}10`,border:`1px solid ${color}30`}}>{extra}</div>}
    {action && <Btn className="w-full py-4" onClick={onAction}>{action}</Btn>}
  </div>
);

function DesignSystemScreen({ onNav }: any) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [toggles, setToggles] = useState({a:false,b:true,c:false});
  return (
    <div className="flex flex-col h-full" style={{background:C.bg}}>
      <TopBar title="Design System" onBack={()=>onNav("Home")}/>
      <div className="flex-1 overflow-y-auto px-4 pt-2" style={{scrollbarWidth:"none"}}>
        {/* Colors */}
        <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{color:C.gray}}>Color System</p>
        <div className="grid grid-cols-4 gap-2 mb-5">
          {[[C.primary,"Primary"],[C.accent,"Accent"],[C.green,"Success"],[C.gold,"Warning"],[C.bg,"Background"],[C.surface,"Surface"],[C.surface2,"Surface 2"],[C.grayDark,"Border"]].map(([color,name])=>(
            <div key={name as string} className="flex flex-col items-center gap-1">
              <div className="w-full h-10 rounded-xl" style={{background:color as string, border:`1px solid ${C.border}`}}/>
              <span className="text-[9px] text-center" style={{color:C.gray}}>{name as string}</span>
            </div>
          ))}
        </div>
        {/* Typography */}
        <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{color:C.gray}}>Typography</p>
        <div className="rounded-2xl p-4 mb-5" style={{background:C.surface}}>
          <p className="text-3xl font-black mb-1" style={{fontFamily:"'Playfair Display',serif",color:C.white}}>Display Heading</p>
          <p className="text-xl font-black mb-1" style={{color:C.white}}>H1 — Outfit Black</p>
          <p className="text-base font-bold mb-1" style={{color:C.white}}>H2 — Outfit Bold</p>
          <p className="text-sm font-semibold mb-1" style={{color:C.grayLight}}>Body — Outfit Semibold</p>
          <p className="text-xs mb-1" style={{color:C.gray}}>Caption — Outfit Regular</p>
          <p className="text-[10px] uppercase tracking-widest" style={{color:C.grayDark}}>LABEL — OUTFIT TRACKING</p>
        </div>
        {/* Buttons */}
        <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{color:C.gray}}>Buttons</p>
        <div className="flex flex-col gap-3 mb-5">
          <Btn className="w-full py-4"><Play size={14}/>Primary — Gradient</Btn>
          <Btn style="outline" className="w-full py-4">Outline Button</Btn>
          <Btn style="danger" className="w-full py-3">Danger Action</Btn>
          <Btn style="ghost" className="w-full py-3">Ghost Button</Btn>
          <div className="flex gap-2">
            <Btn className="flex-1 py-3 text-xs">Small</Btn>
            <Btn style="outline" className="flex-1 py-3 text-xs">Small Alt</Btn>
          </div>
        </div>
        {/* Tags & Chips */}
        <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{color:C.gray}}>Tags & Chips</p>
        <div className="flex flex-wrap gap-2 mb-5">
          <Tag>HOT</Tag><Tag color="accent">NEW</Tag><Tag color="gold"><Crown size={10} className="inline mr-1"/>PREMIUM</Tag><Tag color="green">✓ Downloaded</Tag>
          {["Romance","Thriller","Action","Comedy"].map(g=><button key={g} className="px-3 py-1.5 rounded-full text-xs font-bold" style={{background:C.surface2,color:C.gray}}>{g}</button>)}
        </div>
        {/* Inputs */}
        <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{color:C.gray}}>Input Fields</p>
        <div className="flex flex-col gap-3 mb-5">
          <Input label="Email" type="email" placeholder="you@example.com" icon={Mail}/>
          <Input label="Password" type="password" placeholder="••••••••" icon={Key}/>
        </div>
        {/* Cards */}
        <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{color:C.gray}}>Drama Cards</p>
        <div className="flex gap-3 mb-5 overflow-x-auto" style={{scrollbarWidth:"none"}}>
          <DramaCard drama={dramas[0]} size="sm" onPress={()=>{}}/>
          <DramaCard drama={dramas[1]} size="md" onPress={()=>{}}/>
          <DramaCard drama={dramas[2]} size="lg" onPress={()=>{}}/>
        </div>
        {/* Toggles */}
        <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{color:C.gray}}>Toggles</p>
        <div className="rounded-2xl overflow-hidden mb-5" style={{background:C.surface}}>
          {([["a","Push Notifications"],["b","Auto-play Next Episode"],["c","Download on WiFi Only"]] as [keyof typeof toggles, string][]).map(([k,l])=>(
            <div key={k} className="flex items-center justify-between px-4 py-4 border-b last:border-0" style={{borderColor:C.border}}>
              <span className="text-sm" style={{color:C.white}}>{l}</span>
              <button onClick={()=>setToggles(t=>({...t,[k]:!t[k]}))} className="w-12 h-6 rounded-full relative transition-all" style={{background:toggles[k]?C.primary:C.grayDark}}>
                <div className="w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all" style={{left:toggles[k]?"26px":"2px"}}/>
              </button>
            </div>
          ))}
        </div>
        {/* Micro interactions */}
        <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{color:C.gray}}>Micro Interactions</p>
        <div className="rounded-2xl p-4 flex items-center justify-around mb-5" style={{background:C.surface}}>
          <button onClick={()=>setLiked(!liked)} className="flex flex-col items-center gap-2 transition-all active:scale-90">
            <Heart size={28} color={liked?C.primary:C.grayDark} fill={liked?C.primary:"none"} className={liked?"scale-125 transition-all":"transition-all"}/>
            <span className="text-xs" style={{color:C.gray}}>Like</span>
          </button>
          <button onClick={()=>setSaved(!saved)} className="flex flex-col items-center gap-2 transition-all active:scale-90">
            <Bookmark size={28} color={saved?C.primary:C.grayDark} fill={saved?C.primary:"none"} className={saved?"scale-125 transition-all":"transition-all"}/>
            <span className="text-xs" style={{color:C.gray}}>Save</span>
          </button>
          <div className="flex flex-col items-center gap-2">
            <div className="w-7 h-7 rounded-full animate-spin border-2" style={{borderColor:C.surface3,borderTopColor:C.primary}}/>
            <span className="text-xs" style={{color:C.gray}}>Loading</span>
          </div>
          <button className="flex flex-col items-center gap-2 active:scale-95"><Share2 size={28} color={C.grayDark}/><span className="text-xs" style={{color:C.gray}}>Share</span></button>
        </div>
        {/* Skeleton */}
        <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{color:C.gray}}>Skeleton Loader</p>
        <div className="rounded-2xl p-4 mb-5" style={{background:C.surface}}>
          <div className="flex gap-3">
            <Skeleton w="80px" h="80px" rounded="12px"/>
            <div className="flex-1 flex flex-col gap-2 justify-center">
              <Skeleton w="70%" h="14px" rounded="6px"/>
              <Skeleton w="50%" h="12px" rounded="6px"/>
              <Skeleton w="40%" h="10px" rounded="6px"/>
            </div>
          </div>
        </div>
        {/* Toast examples */}
        <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{color:C.gray}}>Toast Messages</p>
        <div className="flex flex-col gap-2 mb-5">
          {[[C.green,CheckCircle,"Episode added to watchlist!"],[C.primary,XCircle,"Download failed. Try again."],[C.gold,AlertCircle,"Subscription expires in 3 days"]].map(([color,Icon,msg])=>(
            <div key={msg as string} className="flex items-center gap-3 rounded-2xl px-4 py-3" style={{background:C.surface,border:`1px solid ${color}30`}}>
              {/* @ts-ignore */}
              <Icon size={16} color={color}/>
              <span className="text-xs font-semibold" style={{color:C.white}}>{msg as string}</span>
            </div>
          ))}
        </div>
        {/* Bottom navigation */}
        <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{color:C.gray}}>Navigation</p>
        <div className="rounded-2xl overflow-hidden mb-5" style={{background:C.surface}}>
          <BottomNav active="Home" onNav={()=>{}}/>
        </div>
        <div className="h-4"/>
      </div>
    </div>
  );
}

/* ---- MAIN APP ---- */
export default function App() {
  const [screen, setScreen] = useState("Splash");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeGroup, setActiveGroup] = useState<string|null>(null);

  const nav = (s: string) => { setScreen(s); setMenuOpen(false); };

  const renderScreen = () => {
    switch(screen) {
      case "Splash": return <SplashScreen onNav={nav}/>;
      case "Onboard1": return <OnboardScreen idx={0} onNext={()=>nav("Onboard2")} onSkip={()=>nav("Welcome")}/>;
      case "Onboard2": return <OnboardScreen idx={1} onNext={()=>nav("Onboard3")} onSkip={()=>nav("Welcome")}/>;
      case "Onboard3": return <OnboardScreen idx={2} onNext={()=>nav("Welcome")} onSkip={()=>nav("Welcome")}/>;
      case "Welcome": return <WelcomeScreen onNav={nav}/>;
      case "Login": return <LoginScreen onNav={nav}/>;
      case "SignUp": return <SignUpScreen onNav={nav}/>;
      case "OTP": return <OTPScreen onNav={nav}/>;
      case "ForgotPwd": return <ForgotPwdScreen onNav={nav}/>;
      case "ResetPwd": return <ResetPwdScreen onNav={nav}/>;
      case "SubLanding": return <SubLandingScreen onNav={nav}/>;
      case "SubPlans": return <SubPlansScreen onNav={nav}/>;
      case "Payment": return <PaymentScreen onNav={nav}/>;
      case "PaySuccess": return <PaySuccessScreen onNav={nav}/>;
      case "PayFail": return <PayFailScreen onNav={nav}/>;
      case "Home": return <HomeScreen onNav={nav}/>;
      case "Search": return <SearchScreen onNav={nav}/>;
      case "SearchResults": return <SearchResultsScreen onNav={nav}/>;
      case "Categories": return <CategoriesScreen onNav={nav}/>;
      case "GenreDetail": return <GenreDetailScreen onNav={nav}/>;
      case "DramaDetail": return <DramaDetailScreen onNav={nav}/>;
      case "Episodes": return <EpisodesScreen onNav={nav}/>;
      case "Player": return <PlayerScreen onNav={nav}/>;
      case "ResumePopup": return <ResumePopupScreen onNav={nav}/>;
      case "NextEpPopup": return <NextEpPopupScreen onNav={nav}/>;
      case "PlayError": return <PlayErrorScreen onNav={nav}/>;
      case "NoInternet": return <NoInternetScreen onNav={nav}/>;
      case "LiveHome": return <LiveHomeScreen onNav={nav}/>;
      case "LivePlayer": return <LivePlayerScreen onNav={nav}/>;
      case "LiveEnded": return <LiveEndedScreen onNav={nav}/>;
      case "Watchlist": return <WatchlistScreen onNav={nav}/>;
      case "Profile": return <ProfileScreen onNav={nav}/>;
      case "EditProfile": return <EditProfileScreen onNav={nav}/>;
      case "Notifications": return <NotificationsScreen onNav={nav}/>;
      case "Language": return <LanguageScreen onNav={nav}/>;
      case "Settings": return <SettingsScreen onNav={nav}/>;
      case "AccountSettings": return <GenericSettingsScreen title="Account Settings" onNav={nav} items={[{title:"Profile",items:[{label:"Change Email",sub:"sarah@example.com",toggle:false},{label:"Change Password",toggle:false},{label:"Two-Factor Auth",sub:"Protect your account",toggle:true}]},{title:"Danger Zone",items:[{label:"Delete Account",sub:"This cannot be undone",toggle:false}]}]}/>;
      case "PrivacySettings": return <GenericSettingsScreen title="Privacy" onNav={nav} items={[{title:"Data",items:[{label:"Share Watch History",toggle:true},{label:"Personalized Ads",toggle:false},{label:"Analytics Sharing",sub:"Help improve DramaVerse",toggle:true}]}]}/>;
      case "SecuritySettings": return <GenericSettingsScreen title="Security" onNav={nav} items={[{title:"Security",items:[{label:"Biometric Login",toggle:true},{label:"Login Alerts",toggle:true},{label:"Manage Sessions",toggle:false}]}]}/>;
      case "AppPrefs": return <GenericSettingsScreen title="App Preferences" onNav={nav} items={[{title:"Playback",items:[{label:"Auto-play Next Episode",toggle:true},{label:"Skip Intro Automatically",toggle:false},{label:"Default Quality",sub:"HD 720p",toggle:false}]},{title:"Notifications",items:[{label:"New Episodes",toggle:true},{label:"Live Streams",toggle:true},{label:"Promotions",toggle:false}]}]}/>;
      case "ThemeSettings": return <GenericSettingsScreen title="Theme" onNav={nav} items={[{title:"Appearance",items:[{label:"Dark Mode",sub:"Always on",toggle:true},{label:"AMOLED Black",sub:"Pure black for OLED screens",toggle:false},{label:"Auto Brightness",toggle:true}]}]}/>;
      case "Downloads": return <DownloadsScreen onNav={nav}/>;
      case "DownloadProgress": return <DownloadProgressScreen onNav={nav}/>;
      case "StorageMgmt": return <StorageMgmtScreen onNav={nav}/>;
      case "Comments": return <CommentsScreen onNav={nav}/>;
      case "Reviews": return <ReviewsScreen onNav={nav}/>;
      case "ShareScreen": return <ShareScreen onNav={nav}/>;
      case "InviteFriends": return <InviteFriendsScreen onNav={nav}/>;
      case "Recommendations": return <RecommendationsScreen onNav={nav}/>;
      case "ContinueWatchingDash": return <ContinueWatchingScreen onNav={nav}/>;
      case "PremiumLocked": return <PremiumLockedScreen onNav={nav}/>;
      case "UpgradeMembership": return <UpgradeMembershipScreen onNav={nav}/>;
      case "EmptyWatchlist": return <div style={{background:C.bg,height:"100%"}}><EmptyState icon={Bookmark} title="Your Watchlist is Empty" sub="Save dramas and episodes to watch them later. Build your perfect binge list!" action="Explore Dramas" onAction={()=>nav("Home")}/></div>;
      case "EmptyDownloads": return <div style={{background:C.bg,height:"100%"}}><EmptyState icon={Download} title="No Downloads Yet" sub="Download your favorite episodes to watch them offline anytime, anywhere." action="Browse Dramas" onAction={()=>nav("Home")}/></div>;
      case "NoSearchResults": return <div style={{background:C.bg,height:"100%"}}><EmptyState icon={Search} title="No Results Found" sub="We couldn't find anything matching your search. Try different keywords or browse categories." action="Browse Categories" onAction={()=>nav("Categories")}/></div>;
      case "NoNotifications": return <div style={{background:C.bg,height:"100%"}}><EmptyState icon={Bell} title="No Notifications" sub="You're all caught up! We'll notify you when new episodes drop or streams go live." icon2={undefined}/></div>;
      case "SessionExpired": return <div style={{background:C.bg,height:"100%"}}><ErrorState icon={Clock} color={C.gold} title="Session Expired" sub="Your session has timed out for security. Please log in again to continue watching." action="Log In Again" onAction={()=>nav("Login")}/></div>;
      case "AccountBlocked": return <div style={{background:C.bg,height:"100%"}}><ErrorState icon={Shield} color={C.red} title="Account Suspended" sub="Your account has been temporarily suspended. Contact support for assistance." extra={<p className="text-xs text-center" style={{color:C.grayLight}}>Reason: Violation of Terms of Service • Case #DVX-2024-0847</p>} action="Contact Support" onAction={()=>{}}/></div>;
      case "ServerError": return <div style={{background:C.bg,height:"100%"}}><ErrorState icon={AlertTriangle} color={C.primary} title="Server Error" sub="Something went wrong on our end. Our team has been notified and is working on a fix." action="Try Again" onAction={()=>nav("Home")}/></div>;
      case "Maintenance": return <div style={{background:C.bg,height:"100%"}}><ErrorState icon={Settings} color={C.accent} title="Under Maintenance" sub="DramaVerse is getting an upgrade! We'll be back better than ever in a few minutes." extra={<div className="text-center"><p className="text-sm font-bold" style={{color:C.white}}>Estimated time: 15 minutes</p><p className="text-xs mt-1" style={{color:C.gray}}>We apologize for any inconvenience</p></div>}/></div>;
      case "DesignSystem": return <DesignSystemScreen onNav={nav}/>;
      default: return <HomeScreen onNav={nav}/>;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{background:"#030303",fontFamily:"'Outfit','DM Sans',sans-serif"}}>
      <div className="flex gap-4 items-start max-w-6xl w-full">
        {/* Screen navigator panel */}
        <div className="hidden lg:flex flex-col gap-1 flex-shrink-0" style={{width:"220px",maxHeight:"812px",overflowY:"auto",scrollbarWidth:"none"}}>
          <p className="text-xs font-black uppercase tracking-widest mb-2 px-1" style={{color:C.primary}}>DramaVerse Screens</p>
          {GROUPS.map(g=>(
            <div key={g.label}>
              <button onClick={()=>setActiveGroup(activeGroup===g.label?null:g.label)} className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-left mb-0.5 text-xs font-bold transition-all" style={{color:C.gray,background:"rgba(255,255,255,0.03)"}}>
                {g.label}
                {activeGroup===g.label?<ChevronUp size={12}/>:<ChevronDown size={12}/>}
              </button>
              {activeGroup===g.label && g.screens.map(s=>(
                <button key={s} onClick={()=>nav(s)} className="w-full text-left px-3 py-1.5 rounded-lg text-xs transition-all mb-0.5 ml-2" style={{background:screen===s?"rgba(232,23,93,0.15)":"transparent",color:screen===s?C.primary:C.grayLight,borderLeft:screen===s?`2px solid ${C.primary}`:"2px solid transparent"}}>
                  {SCREEN_LABELS[s]}
                </button>
              ))}
            </div>
          ))}
        </div>

        {/* Phone frame */}
        <div className="flex-1 flex flex-col items-center">
          {/* Phone shell */}
          <div className="relative flex-shrink-0" style={{width:"390px"}}>
            {/* Outer shell */}
            <div className="rounded-[52px] p-[10px] shadow-2xl" style={{background:"#1a1a1a",boxShadow:"0 40px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.06)"}}>
              {/* Inner frame */}
              <div className="rounded-[44px] overflow-hidden relative" style={{background:C.bg,height:"812px",boxShadow:"inset 0 0 0 1px rgba(255,255,255,0.05)"}}>
                {/* Status bar */}
                <div className="flex items-center justify-between px-8 py-2 flex-shrink-0" style={{background:"rgba(0,0,0,0.6)",backdropFilter:"blur(10px)",position:"absolute",top:0,left:0,right:0,zIndex:50}}>
                  <span className="text-xs font-bold" style={{color:C.white}}>9:41</span>
                  <div className="w-24 h-5 rounded-full" style={{background:"#000"}}/>
                  <div className="flex items-center gap-1">
                    <Wifi size={11} color={C.white}/>
                    <div className="flex gap-0.5">{[3,4,5,5].map((h,i)=><div key={i} className="w-1 rounded-sm" style={{height:`${h}px`,background:C.white,opacity:i<3?1:0.4}}/>)}</div>
                  </div>
                </div>
                {/* Screen content */}
                <div className="absolute inset-0 pt-10 overflow-hidden">
                  {renderScreen()}
                </div>
              </div>
            </div>
            {/* Side buttons */}
            <div className="absolute left-[-3px] top-28 w-1 h-8 rounded-l-sm" style={{background:"#2a2a2a"}}/>
            <div className="absolute left-[-3px] top-40 w-1 h-14 rounded-l-sm" style={{background:"#2a2a2a"}}/>
            <div className="absolute left-[-3px] top-56 w-1 h-14 rounded-l-sm" style={{background:"#2a2a2a"}}/>
            <div className="absolute right-[-3px] top-36 w-1 h-20 rounded-r-sm" style={{background:"#2a2a2a"}}/>
          </div>
          {/* Screen label */}
          <div className="mt-3 flex items-center gap-2">
            <span className="text-xs font-bold px-3 py-1.5 rounded-full" style={{background:"rgba(232,23,93,0.15)",color:C.primary}}>{SCREEN_LABELS[screen]||screen}</span>
            <span className="text-xs" style={{color:C.grayDark}}>of {SCREENS.length} screens</span>
          </div>
          {/* Mobile screen picker */}
          <div className="lg:hidden mt-4 w-full max-w-sm">
            <select value={screen} onChange={e=>nav(e.target.value)} className="w-full rounded-2xl px-4 py-3 text-sm font-bold" style={{background:C.surface,color:C.white,border:`1px solid ${C.border}`}}>
              {SCREENS.map(s=><option key={s} value={s}>{SCREEN_LABELS[s]}</option>)}
            </select>
          </div>
        </div>

        {/* Quick nav (right side for desktop) */}
        <div className="hidden xl:flex flex-col gap-1.5 flex-shrink-0" style={{width:"180px"}}>
          <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{color:C.gray}}>Quick Jump</p>
          {[["Home","Home"],["DramaDetail","Drama Detail"],["Player","Video Player"],["LivePlayer","Live Player"],["Profile","Profile"],["SubPlans","Subscription"],["DesignSystem","Design System"]].map(([s,l])=>(
            <button key={s} onClick={()=>nav(s)} className="text-left px-3 py-2 rounded-xl text-xs font-semibold transition-all" style={{background:screen===s?"rgba(232,23,93,0.15)":C.surface,color:screen===s?C.primary:C.grayLight}}>
              {l}
            </button>
          ))}
          <div className="mt-3 pt-3" style={{borderTop:`1px solid ${C.border}`}}>
            <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{color:C.gray}}>Flows</p>
            {[["Splash","Onboarding"],["Login","Auth"],["SubLanding","Subscribe"],["PaySuccess","Pay Success"],["PayFail","Pay Fail"],["EmptyWatchlist","Empty States"],["SessionExpired","Error States"]].map(([s,l])=>(
              <button key={s} onClick={()=>nav(s)} className="text-left px-3 py-2 rounded-xl text-xs font-semibold transition-all w-full mb-0.5" style={{background:screen===s?"rgba(232,23,93,0.15)":C.surface,color:screen===s?C.primary:C.grayLight}}>
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
