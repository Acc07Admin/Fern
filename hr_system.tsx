import { useState } from "react";

const C = {
  primary:"#FF6600", primaryHover:"#FF7A00", primaryLight:"#FFF0E6",
  primaryBorder:"#FFB380", primaryDark:"#CC5200",
  text:"#111111", textMuted:"#666666", textLight:"#999999",
  bg:"#F5F5F5", white:"#FFFFFF",
  success:"#2D7A3A", successBg:"#E8F5EB",
  warning:"#7A5200", warningBg:"#FFF8E6",
  danger:"#A32D2D", dangerBg:"#FCEBEB",
  msBlue:"#0078D4",
};

// ── Demo data ──────────────────────────────────────────────
const DEMO_USERS = [
  { id:1, name:"Alice Suwanna", email:"alice@company.com", password:"alice123", role:"employee", dept:"Marketing", position:"Marketing Executive", phone:"081-234-5678", address:"123 Sukhumvit Rd, Bangkok", manager:"Bob Chen", joinDate:"2022-03-15", leaveBalance:12, idNumber:"1-1001-00001-00-1", bankName:"Bangkok Bank", bankAccount:"1234567890", emergencyName:"Mom Suwanna", emergencyRel:"Mother", emergencyPhone:"089-000-0001", salaryGrade:"G4", status:"active" },
  { id:2, name:"Bob Chen", email:"bob@company.com", password:"bob123", role:"manager", dept:"Marketing", position:"Marketing Manager", phone:"082-345-6789", address:"456 Silom Rd, Bangkok", manager:"Carol HR", joinDate:"2020-07-01", leaveBalance:15, idNumber:"1-1001-00002-00-2", bankName:"Kasikorn Bank", bankAccount:"0987654321", emergencyName:"Wife Chen", emergencyRel:"Spouse", emergencyPhone:"089-000-0002", salaryGrade:"M2", status:"active" },
  { id:3, name:"Carol HR", email:"carol@company.com", password:"carol123", role:"hr", dept:"Human Resources", position:"HR Manager", phone:"083-456-7890", address:"789 Rama IV, Bangkok", manager:"-", joinDate:"2019-01-10", leaveBalance:15, idNumber:"1-1001-00003-00-3", bankName:"SCB", bankAccount:"1122334455", emergencyName:"Husband HR", emergencyRel:"Spouse", emergencyPhone:"089-000-0003", salaryGrade:"M3", status:"active" },
  { id:4, name:"David Park", email:"david@company.com", password:"david123", role:"employee", dept:"Engineering", position:"Software Developer", phone:"084-567-8901", address:"321 Ratchada Rd, Bangkok", manager:"Eva Lee", joinDate:"2023-05-20", leaveBalance:10, idNumber:"1-1001-00004-00-4", bankName:"KTB", bankAccount:"5566778899", emergencyName:"Father Park", emergencyRel:"Father", emergencyPhone:"089-000-0004", salaryGrade:"G3", status:"active" },
  { id:5, name:"Eva Lee", email:"eva@company.com", password:"eva123", role:"manager", dept:"Engineering", position:"Engineering Manager", phone:"085-678-9012", address:"654 Phahon Yothin, Bangkok", manager:"Carol HR", joinDate:"2021-02-14", leaveBalance:14, idNumber:"1-1001-00005-00-5", bankName:"Bangkok Bank", bankAccount:"6677889900", emergencyName:"Brother Lee", emergencyRel:"Sibling", emergencyPhone:"089-000-0005", salaryGrade:"M2", status:"active" },
];

const DEMO_ACCOUNT_REQUESTS = [
  { id:101, name:"Frank New", email:"frank@company.com", dept:"Marketing", position:"Designer", phone:"086-111-2222", requestDate:"2024-05-20", status:"pending", note:"" },
  { id:102, name:"Grace Tan", email:"grace@company.com", dept:"Engineering", position:"QA Engineer", phone:"087-222-3333", requestDate:"2024-05-21", status:"pending", note:"" },
];

const DEMO_LEAVE = [
  { id:1, empId:1, empName:"Alice Suwanna", dept:"Marketing", type:"Annual Leave", from:"2024-06-10", to:"2024-06-12", days:3, reason:"Family trip", status:"approved", date:"2024-05-20", approver:"Bob Chen" },
  { id:2, empId:4, empName:"David Park", dept:"Engineering", type:"Sick Leave", from:"2024-05-28", to:"2024-05-28", days:1, reason:"Not feeling well", status:"pending", date:"2024-05-25", approver:null },
  { id:3, empId:1, empName:"Alice Suwanna", dept:"Marketing", type:"Personal Leave", from:"2024-07-01", to:"2024-07-01", days:1, reason:"Personal matter", status:"pending", date:"2024-05-22", approver:null },
];

const DEMO_UPDATE_REQS = [
  { id:1, empId:4, empName:"David Park", type:"phone", field:"Phone", oldVal:"084-000-0000", newVal:"084-567-8901", status:"pending", date:"2024-05-01", approver:null },
];

// ── Helpers ────────────────────────────────────────────────
const statusBadge = (s) => {
  const map = { pending:{bg:C.warningBg,c:C.warning,t:"Pending"}, approved:{bg:C.successBg,c:C.success,t:"Approved"}, rejected:{bg:C.dangerBg,c:C.danger,t:"Rejected"}, active:{bg:C.successBg,c:C.success,t:"Active"} };
  const m = map[s]||map.pending;
  return <span style={{background:m.bg,color:m.c,borderRadius:6,padding:"2px 10px",fontSize:12,fontWeight:500}}>{m.t}</span>;
};

const Avatar = ({name,size=36}) => {
  const ini = name.split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase();
  return <div style={{width:size,height:size,borderRadius:"50%",background:C.primaryLight,color:C.primaryDark,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:500,fontSize:size*0.34,flexShrink:0}}>{ini}</div>;
};

const Card = ({children,style={}}) => (
  <div style={{background:C.white,borderRadius:10,border:`1px solid ${C.primaryBorder}`,padding:20,...style}}>{children}</div>
);

const PrimaryBtn = ({children,onClick,disabled,style={}}) => (
  <button onClick={onClick} disabled={disabled} style={{padding:"9px 18px",background:disabled?"#ccc":C.primary,color:C.white,border:"none",borderRadius:7,cursor:disabled?"default":"pointer",fontWeight:500,fontSize:14,...style}}>{children}</button>
);

// ── App root ───────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("login"); // login | set_password | dashboard
  const [currentUser, setCurrentUser] = useState(null);
  const [view, setView] = useState("dashboard");
  const [employees, setEmployees] = useState(DEMO_USERS);
  const [accountReqs, setAccountReqs] = useState(DEMO_ACCOUNT_REQUESTS);
  const [leaveReqs, setLeaveReqs] = useState(DEMO_LEAVE);
  const [updateReqs, setUpdateReqs] = useState(DEMO_UPDATE_REQS);
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState(null);
  // activation link simulation
  const [activationUser, setActivationUser] = useState(null);

  const showToast = (msg, type="success") => { setToast({msg,type}); setTimeout(()=>setToast(null),2800); };

  const handleLogin = (email, password) => {
    const u = employees.find(e=>e.email.toLowerCase()===email.toLowerCase() && e.password===password);
    if(u) { setCurrentUser(u); setScreen("dashboard"); setView("dashboard"); return true; }
    return false;
  };

  const handleMicrosoft = () => {
    // Simulate MS login — pick first active employee for demo
    setCurrentUser(employees[0]);
    setScreen("dashboard");
    setView("dashboard");
    showToast("Signed in with Microsoft");
  };

  const handleActivationLink = (userId) => {
    const u = employees.find(e=>e.id===userId);
    if(u) { setActivationUser(u); setScreen("set_password"); }
  };

  const handleSetPassword = (newPw) => {
    setEmployees(prev=>prev.map(e=>e.id===activationUser.id?{...e,password:newPw}:e));
    setCurrentUser({...activationUser,password:newPw});
    setActivationUser(null);
    setScreen("dashboard");
    setView("dashboard");
    showToast("Password set! Welcome.");
  };

  const handleLogout = () => { setCurrentUser(null); setScreen("login"); };

  const canSee = (s) => {
    if(!currentUser) return false;
    const r = currentUser.role;
    if(s==="directory") return r==="hr"||r==="manager";
    if(s==="approvals") return r==="hr"||r==="manager";
    if(s==="account_requests") return r==="hr";
    return true;
  };

  const approveLeave = (id, approve) => {
    setLeaveReqs(prev=>prev.map(r=>r.id===id?{...r,status:approve?"approved":"rejected",approver:currentUser.name}:r));
    showToast(approve?"Leave approved":"Leave rejected", approve?"success":"danger");
  };

  const approveUpdate = (id, approve) => {
    setUpdateReqs(prev=>prev.map(r=>{
      if(r.id===id){
        if(approve) setEmployees(emp=>emp.map(e=>{ if(e.id===r.empId){let u={...e};u[r.type]=r.newVal;return u;} return e; }));
        return {...r,status:approve?"approved":"rejected",approver:currentUser.name};
      } return r;
    }));
    showToast(approve?"Update approved":"Update rejected", approve?"success":"danger");
  };

  const approveAccount = (id, approve) => {
    const req = accountReqs.find(r=>r.id===id);
    if(approve && req) {
      const newEmp = { id:Date.now(), name:req.name, email:req.email, password:"", role:"employee", dept:req.dept, position:req.position, phone:req.phone, address:"", manager:"", joinDate:new Date().toISOString().slice(0,10), leaveBalance:15, idNumber:"", bankName:"", bankAccount:"", emergencyName:"", emergencyRel:"", emergencyPhone:"", salaryGrade:"G1", status:"active" };
      setEmployees(prev=>[...prev,newEmp]);
      // simulate sending link
      showToast(`Account created for ${req.name}. Activation link sent.`);
    } else { showToast("Account request rejected","danger"); }
    setAccountReqs(prev=>prev.map(r=>r.id===id?{...r,status:approve?"approved":"rejected"}:r));
  };

  const submitLeave = (data) => {
    const days = Math.max(1,Math.round((new Date(data.to)-new Date(data.from))/86400000)+1);
    setLeaveReqs(prev=>[...prev,{id:Date.now(),empId:currentUser.id,empName:currentUser.name,dept:currentUser.dept,...data,days,status:"pending",date:new Date().toISOString().slice(0,10),approver:null}]);
    setModal(null); showToast("Leave request submitted");
  };

  const submitUpdate = (data) => {
    const emp = employees.find(e=>e.id===currentUser.id);
    setUpdateReqs(prev=>[...prev,{id:Date.now(),empId:currentUser.id,empName:currentUser.name,type:data.type,field:data.label,oldVal:emp[data.type]||"-",newVal:data.value,status:"pending",date:new Date().toISOString().slice(0,10),approver:null}]);
    setModal(null); showToast("Update request submitted — waiting for approval");
  };

  const addEmployee = (data) => {
    setEmployees(prev=>[...prev,{id:Date.now(),...data,password:"",leaveBalance:15,status:"active"}]);
    setModal(null); showToast("Employee added. Activation link sent.");
  };

  const pendingLeave = leaveReqs.filter(l=>l.status==="pending");
  const pendingUpdate = updateReqs.filter(r=>r.status==="pending");
  const pendingAccounts = accountReqs.filter(r=>r.status==="pending");
  const totalPending = pendingLeave.length + pendingUpdate.length + (currentUser?.role==="hr"?pendingAccounts.length:0);

  const navItems = [
    {id:"dashboard",label:"Dashboard",icon:"ti-home"},
    {id:"profile",label:"My Profile",icon:"ti-user"},
    {id:"my_leave",label:"My Leave",icon:"ti-calendar"},
    ...(canSee("directory")?[{id:"directory",label:"Directory",icon:"ti-users"}]:[]),
    ...(canSee("approvals")?[{id:"approvals",label:"Approvals",icon:"ti-checkbox",badge:totalPending||null}]:[]),
    ...(canSee("account_requests")?[{id:"accounts",label:"Account Requests",icon:"ti-user-plus",badge:pendingAccounts.length||null}]:[]),
  ];

  if(screen==="login") return <LoginScreen onLogin={handleLogin} onMicrosoft={handleMicrosoft} onRequestAccount={()=>setModal({type:"request_account"})} onSimulateLink={()=>handleActivationLink(4)} modal={modal} setModal={setModal} showToast={showToast} setAccountReqs={setAccountReqs} />;
  if(screen==="set_password") return <SetPasswordScreen user={activationUser} onSet={handleSetPassword} />;

  return (
    <div style={{display:"flex",minHeight:"100vh",fontFamily:"sans-serif",background:C.bg}}>
      {toast && <div style={{position:"fixed",top:20,right:20,zIndex:9999,background:toast.type==="success"?C.successBg:C.dangerBg,color:toast.type==="success"?C.success:C.danger,border:`1px solid ${toast.type==="success"?C.success:C.danger}`,borderRadius:8,padding:"10px 20px",fontWeight:500,fontSize:14}}>{toast.msg}</div>}

      {/* Sidebar */}
      <div style={{width:220,background:"#111",color:C.white,display:"flex",flexDirection:"column",flexShrink:0}}>
        <div style={{padding:"20px",borderBottom:"1px solid rgba(255,255,255,0.08)",display:"flex",alignItems:"center",gap:10}}>
          <div style={{width:34,height:34,background:C.primary,borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
            <i className="ti ti-building" style={{fontSize:18,color:C.white}} />
          </div>
          <div>
            <div style={{fontWeight:500,fontSize:14,color:C.white}}>HR System</div>
            <div style={{fontSize:11,color:"rgba(255,255,255,0.45)"}}>Company Portal</div>
          </div>
        </div>
        <div style={{padding:"8px 0",flex:1,overflowY:"auto"}}>
          {navItems.map(n=>(
            <button key={n.id} onClick={()=>setView(n.id)} style={{display:"flex",alignItems:"center",gap:10,width:"100%",padding:"10px 20px",background:view===n.id?C.primary:"transparent",border:"none",color:C.white,cursor:"pointer",fontSize:13,textAlign:"left"}}>
              <i className={`ti ${n.icon}`} style={{fontSize:17,opacity:view===n.id?1:0.65}} />
              <span style={{flex:1}}>{n.label}</span>
              {n.badge?<span style={{background:"rgba(255,255,255,0.2)",color:C.white,borderRadius:10,padding:"1px 7px",fontSize:11}}>{n.badge}</span>:null}
            </button>
          ))}
        </div>
        <div style={{padding:"14px 20px",borderTop:"1px solid rgba(255,255,255,0.08)"}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:10}}>
            <Avatar name={currentUser.name} size={32} />
            <div style={{minWidth:0}}>
              <div style={{fontSize:13,fontWeight:500,color:C.white,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{currentUser.name.split(" ")[0]}</div>
              <div style={{fontSize:11,color:"rgba(255,255,255,0.45)",textTransform:"capitalize"}}>{currentUser.role}</div>
            </div>
          </div>
          <button onClick={handleLogout} style={{width:"100%",padding:"6px",background:"rgba(255,255,255,0.07)",border:"1px solid rgba(255,255,255,0.12)",color:C.white,borderRadius:6,cursor:"pointer",fontSize:12}}>Sign out</button>
        </div>
      </div>

      {/* Content */}
      <div style={{flex:1,padding:26,overflowY:"auto"}}>
        {view==="dashboard" && <Dashboard user={currentUser} leaveReqs={leaveReqs} updateReqs={updateReqs} employees={employees} pendingLeave={pendingLeave} pendingUpdate={pendingUpdate} pendingAccounts={pendingAccounts} canSee={canSee} onAction={setModal} onViewApprovals={()=>setView("approvals")} />}
        {view==="profile" && <ProfileView user={employees.find(e=>e.id===currentUser.id)} updateReqs={updateReqs.filter(r=>r.empId===currentUser.id)} onRequestUpdate={()=>setModal({type:"update_request"})} />}
        {view==="my_leave" && <MyLeaveView myLeave={leaveReqs.filter(l=>l.empId===currentUser.id)} user={currentUser} onRequestLeave={()=>setModal({type:"leave_request"})} />}
        {view==="directory" && <DirectoryView employees={employees} canAdd={canSee("account_requests")} onAdd={()=>setModal({type:"add_employee"})} />}
        {view==="approvals" && <ApprovalsView leaveReqs={leaveReqs} updateReqs={updateReqs} currentUser={currentUser} onApproveLeave={approveLeave} onApproveUpdate={approveUpdate} />}
        {view==="accounts" && <AccountRequestsView requests={accountReqs} onApprove={approveAccount} onSimLink={handleActivationLink} employees={employees} />}
      </div>

      {modal?.type==="leave_request" && <LeaveModal onClose={()=>setModal(null)} onSubmit={submitLeave} />}
      {modal?.type==="update_request" && <UpdateModal onClose={()=>setModal(null)} onSubmit={submitUpdate} />}
      {modal?.type==="add_employee" && <AddEmployeeModal onClose={()=>setModal(null)} onSubmit={addEmployee} />}
      {modal?.type==="request_account" && <RequestAccountModal onClose={()=>setModal(null)} onSubmit={(d)=>{ setAccountReqs(prev=>[...prev,{id:Date.now(),...d,requestDate:new Date().toISOString().slice(0,10),status:"pending",note:""}]); setModal(null); showToast("Account request sent — wait for HR to activate your account"); }} />}
    </div>
  );
}

// ── Login Screen ───────────────────────────────────────────
function LoginScreen({onLogin,onMicrosoft,onRequestAccount,onSimulateLink,modal,setModal,showToast,setAccountReqs}) {
  const [email,setEmail]=useState("");
  const [pw,setPw]=useState("");
  const [err,setErr]=useState("");
  const [tab,setTab]=useState("ms"); // ms | email

  const tryLogin = () => {
    const ok = onLogin(email,pw);
    if(!ok) setErr("Incorrect email or password. Please try again.");
    else setErr("");
  };

  return (
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#f0f0f0"}}>
      <div style={{background:C.white,borderRadius:14,border:`1px solid ${C.primaryBorder}`,padding:"36px 32px",width:360,boxShadow:"0 4px 32px rgba(255,102,0,0.07)"}}>
        <div style={{textAlign:"center",marginBottom:28}}>
          <div style={{width:52,height:52,background:C.primary,borderRadius:14,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 14px"}}>
            <i className="ti ti-building" style={{fontSize:26,color:C.white}} />
          </div>
          <div style={{fontWeight:500,fontSize:20,color:C.text}}>HR Management System</div>
          <div style={{fontSize:13,color:C.textMuted,marginTop:4}}>Sign in to your account</div>
        </div>

        {/* Tab toggle */}
        <div style={{display:"flex",border:`1px solid ${C.primaryBorder}`,borderRadius:8,overflow:"hidden",marginBottom:22}}>
          {[{id:"ms",label:"Microsoft"},{id:"email",label:"Email & Password"}].map(t=>(
            <button key={t.id} onClick={()=>{setTab(t.id);setErr("");}} style={{flex:1,padding:"8px",background:tab===t.id?C.primary:C.white,color:tab===t.id?C.white:C.text,border:"none",cursor:"pointer",fontSize:13,fontWeight:500}}>{t.label}</button>
          ))}
        </div>

        {tab==="ms" && (
          <div>
            <button onClick={onMicrosoft} style={{width:"100%",padding:"11px",background:C.msBlue,color:C.white,border:"none",borderRadius:8,cursor:"pointer",fontSize:14,fontWeight:500,display:"flex",alignItems:"center",justifyContent:"center",gap:10,marginBottom:8}}>
              <svg width="18" height="18" viewBox="0 0 21 21" fill="none"><rect x="1" y="1" width="9" height="9" fill="#F25022"/><rect x="11" y="1" width="9" height="9" fill="#7FBA00"/><rect x="1" y="11" width="9" height="9" fill="#00A4EF"/><rect x="11" y="11" width="9" height="9" fill="#FFB900"/></svg>
              Sign in with Microsoft
            </button>
            <div style={{fontSize:12,color:C.textMuted,textAlign:"center",marginTop:6}}>Use your company Office 365 account</div>
          </div>
        )}

        {tab==="email" && (
          <div>
            <label style={lbl}>Email</label>
            <input value={email} onChange={e=>{setEmail(e.target.value);setErr("");}} style={inp} placeholder="your@company.com" type="email" />
            <label style={lbl}>Password</label>
            <input value={pw} onChange={e=>{setPw(e.target.value);setErr("");}} style={inp} placeholder="Enter password" type="password" onKeyDown={e=>e.key==="Enter"&&tryLogin()} />
            {err && <div style={{fontSize:12,color:C.danger,marginTop:6}}>{err}</div>}
            <button onClick={tryLogin} style={{width:"100%",padding:"10px",background:C.primary,color:C.white,border:"none",borderRadius:7,cursor:"pointer",fontWeight:500,fontSize:14,marginTop:14}}>Sign In</button>
            <div style={{fontSize:12,color:C.textMuted,textAlign:"center",marginTop:10}}>
              Demo: alice@company.com / alice123
            </div>
          </div>
        )}

        <div style={{borderTop:`1px solid #eee`,marginTop:22,paddingTop:16,textAlign:"center"}}>
          <div style={{fontSize:13,color:C.textMuted,marginBottom:8}}>New employee? No account yet?</div>
          <button onClick={onRequestAccount} style={{fontSize:13,color:C.primary,background:"none",border:`1px solid ${C.primaryBorder}`,borderRadius:7,padding:"7px 16px",cursor:"pointer",fontWeight:500}}>
            Request account access
          </button>
        </div>

        {/* Demo: simulate activation link */}
        <div style={{marginTop:14,padding:"10px 14px",background:"#fffbe6",borderRadius:8,border:"1px solid #ffe58f",fontSize:12,color:"#7A5200"}}>
          <strong>Demo tip:</strong> Simulate receiving an activation link →{" "}
          <span onClick={onSimulateLink} style={{color:C.primary,cursor:"pointer",textDecoration:"underline"}}>Click to set password</span>
        </div>
      </div>
      {modal?.type==="request_account" && <RequestAccountModal onClose={()=>setModal(null)} onSubmit={(d)=>{ setAccountReqs(prev=>[...prev,{id:Date.now(),...d,requestDate:new Date().toISOString().slice(0,10),status:"pending",note:""}]); setModal(null); showToast("Request sent — HR will activate your account"); }} />}
    </div>
  );
}

// ── Set Password Screen ────────────────────────────────────
function SetPasswordScreen({user,onSet}) {
  const [pw,setPw]=useState("");
  const [pw2,setPw2]=useState("");
  const match = pw&&pw===pw2;
  return (
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#f0f0f0"}}>
      <div style={{background:C.white,borderRadius:14,border:`1px solid ${C.primaryBorder}`,padding:"36px 32px",width:360}}>
        <div style={{width:48,height:48,background:C.successBg,borderRadius:12,display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"}}>
          <i className="ti ti-lock-open" style={{fontSize:24,color:C.success}} />
        </div>
        <div style={{textAlign:"center",marginBottom:24}}>
          <div style={{fontWeight:500,fontSize:18,color:C.text}}>Activate your account</div>
          <div style={{fontSize:13,color:C.textMuted,marginTop:4}}>Welcome, {user?.name}! Set your password to continue.</div>
        </div>
        <label style={lbl}>New password</label>
        <input type="password" value={pw} onChange={e=>setPw(e.target.value)} style={inp} placeholder="At least 8 characters" />
        <label style={lbl}>Confirm password</label>
        <input type="password" value={pw2} onChange={e=>setPw2(e.target.value)} style={inp} placeholder="Repeat password" />
        {pw2&&!match && <div style={{fontSize:12,color:C.danger,marginTop:4}}>Passwords do not match</div>}
        <button disabled={!match||pw.length<6} onClick={()=>onSet(pw)} style={{width:"100%",padding:"10px",background:match&&pw.length>=6?C.primary:"#ccc",color:C.white,border:"none",borderRadius:7,cursor:match?"pointer":"default",fontWeight:500,fontSize:14,marginTop:14}}>Set password & sign in</button>
      </div>
    </div>
  );
}

// ── Dashboard ──────────────────────────────────────────────
function Dashboard({user,leaveReqs,employees,pendingLeave,pendingUpdate,pendingAccounts,canSee,onAction,onViewApprovals}) {
  const myLeave = leaveReqs.filter(l=>l.empId===user.id);
  const totalPend = pendingLeave.length+pendingUpdate.length+(canSee("account_requests")?pendingAccounts.length:0);
  const cards = [
    {label:"Leave balance",val:user.leaveBalance+" days",icon:"ti-calendar"},
    {label:"My pending leave",val:myLeave.filter(l=>l.status==="pending").length,icon:"ti-clock"},
    {label:"Leave approved",val:myLeave.filter(l=>l.status==="approved").length,icon:"ti-circle-check"},
    ...(canSee("approvals")?[{label:"Pending approvals",val:totalPend,icon:"ti-bell",action:onViewApprovals}]:[]),
    ...(canSee("directory")?[{label:"Total employees",val:employees.filter(e=>e.status==="active").length,icon:"ti-users"}]:[]),
  ];
  return (
    <div>
      <div style={{marginBottom:22}}>
        <div style={{fontWeight:500,fontSize:20,color:C.text}}>Welcome back, {user.name.split(" ")[0]}</div>
        <div style={{fontSize:13,color:C.textMuted,marginTop:2,textTransform:"capitalize"}}>{user.role} · {user.dept}</div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(145px,1fr))",gap:13,marginBottom:26}}>
        {cards.map((c,i)=>(
          <div key={i} onClick={c.action||null} style={{background:C.white,borderRadius:10,border:`1px solid ${C.primaryBorder}`,borderTop:`3px solid ${C.primary}`,padding:"13px 15px",cursor:c.action?"pointer":"default"}}>
            <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:7}}>
              <i className={`ti ${c.icon}`} style={{fontSize:17,color:C.primary}} />
              <span style={{fontSize:12,color:C.textMuted}}>{c.label}</span>
            </div>
            <div style={{fontSize:22,fontWeight:500,color:C.text}}>{c.val}</div>
          </div>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        <Card>
          <div style={{fontWeight:500,fontSize:15,color:C.text,marginBottom:14}}>Quick actions</div>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            <button onClick={()=>onAction({type:"leave_request"})} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 14px",background:C.primaryLight,border:`1px solid ${C.primaryBorder}`,borderRadius:7,cursor:"pointer",color:C.primaryDark,fontSize:14,fontWeight:500}}>
              <i className="ti ti-calendar-plus" style={{fontSize:17}} /> Request leave
            </button>
            <button onClick={()=>onAction({type:"update_request"})} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 14px",background:C.primaryLight,border:`1px solid ${C.primaryBorder}`,borderRadius:7,cursor:"pointer",color:C.primaryDark,fontSize:14,fontWeight:500}}>
              <i className="ti ti-edit" style={{fontSize:17}} /> Update my info
            </button>
          </div>
        </Card>
        <Card>
          <div style={{fontWeight:500,fontSize:15,color:C.text,marginBottom:14}}>Recent leave</div>
          {myLeave.length===0 && <div style={{color:C.textMuted,fontSize:13}}>No leave requests yet</div>}
          {myLeave.slice(-4).reverse().map(l=>(
            <div key={l.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8,fontSize:13}}>
              <span style={{color:C.text}}>{l.type} ({l.days}d)</span>
              {statusBadge(l.status)}
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}

// ── Profile View ───────────────────────────────────────────
function ProfileView({user,updateReqs,onRequestUpdate}) {
  const sections = [
    {title:"Work info",fields:[["Department",user.dept],["Position",user.position],["Manager",user.manager],["Join date",user.joinDate],["Salary grade",user.salaryGrade]]},
    {title:"Personal info",fields:[["Email",user.email],["Phone",user.phone],["Address",user.address],["ID number",user.idNumber||"-"]]},
    {title:"Emergency contact",fields:[["Name",user.emergencyName||"-"],["Relationship",user.emergencyRel||"-"],["Phone",user.emergencyPhone||"-"]]},
    {title:"Bank account",fields:[["Bank",user.bankName||"-"],["Account number",user.bankAccount||"-"]]},
  ];
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
        <div style={{fontWeight:500,fontSize:20,color:C.text}}>My profile</div>
        <PrimaryBtn onClick={onRequestUpdate}>Request info update</PrimaryBtn>
      </div>
      <div style={{display:"flex",alignItems:"center",gap:16,marginBottom:20,background:C.white,borderRadius:10,border:`1px solid ${C.primaryBorder}`,padding:18}}>
        <Avatar name={user.name} size={58} />
        <div>
          <div style={{fontWeight:500,fontSize:18,color:C.text}}>{user.name}</div>
          <div style={{fontSize:13,color:C.textMuted,textTransform:"capitalize",marginTop:2}}>{user.role} · {user.dept}</div>
          <div style={{fontSize:12,color:C.primary,marginTop:2}}>{user.email}</div>
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:16}}>
        {sections.map(s=>(
          <Card key={s.title}>
            <div style={{fontWeight:500,fontSize:14,color:C.primaryDark,marginBottom:12,paddingBottom:8,borderBottom:`1px solid ${C.primaryBorder}`}}>{s.title}</div>
            {s.fields.map(([k,v])=>(
              <div key={k} style={{display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:"1px solid #f5f5f5",fontSize:13}}>
                <span style={{color:C.textMuted}}>{k}</span>
                <span style={{color:C.text,fontWeight:500,textAlign:"right",maxWidth:"55%",wordBreak:"break-all"}}>{v}</span>
              </div>
            ))}
          </Card>
        ))}
      </div>
      {updateReqs.length>0 && (
        <Card>
          <div style={{fontWeight:500,fontSize:14,color:C.text,marginBottom:12}}>Update request history</div>
          {updateReqs.map(r=>(
            <div key={r.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",borderBottom:"1px solid #f5f5f5",fontSize:13}}>
              <div><span style={{color:C.text,fontWeight:500}}>{r.field}</span> → <span style={{color:C.primary}}>{r.newVal}</span><div style={{fontSize:11,color:C.textMuted}}>{r.date}</div></div>
              {statusBadge(r.status)}
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}

// ── My Leave ───────────────────────────────────────────────
function MyLeaveView({myLeave,user,onRequestLeave}) {
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
        <div style={{fontWeight:500,fontSize:20,color:C.text}}>My leave</div>
        <PrimaryBtn onClick={onRequestLeave}>+ Request leave</PrimaryBtn>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:13,marginBottom:22}}>
        {[{l:"Balance",v:user.leaveBalance+" days"},{l:"Pending",v:myLeave.filter(l=>l.status==="pending").length},{l:"Used",v:myLeave.filter(l=>l.status==="approved").reduce((a,l)=>a+l.days,0)+" days"}].map((c,i)=>(
          <div key={i} style={{background:C.white,borderRadius:10,border:`1px solid ${C.primaryBorder}`,borderTop:`3px solid ${C.primary}`,padding:"13px 15px"}}>
            <div style={{fontSize:12,color:C.textMuted,marginBottom:5}}>{c.l}</div>
            <div style={{fontSize:22,fontWeight:500,color:C.text}}>{c.v}</div>
          </div>
        ))}
      </div>
      <Card>
        <div style={{fontWeight:500,fontSize:15,color:C.text,marginBottom:14}}>Leave history</div>
        {myLeave.length===0 && <div style={{color:C.textMuted,fontSize:13}}>No leave requests yet</div>}
        {myLeave.length>0 && <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
          <thead><tr>{["Type","From","To","Days","Reason","Status"].map(h=><th key={h} style={{textAlign:"left",padding:"6px 8px",color:C.textMuted,fontWeight:500,borderBottom:`1px solid ${C.primaryBorder}`}}>{h}</th>)}</tr></thead>
          <tbody>{myLeave.map(l=><tr key={l.id}>{[l.type,l.from,l.to,l.days,l.reason].map((v,i)=><td key={i} style={{padding:"8px",color:C.text,borderBottom:"1px solid #f5f5f5"}}>{v}</td>)}<td style={{padding:"8px",borderBottom:"1px solid #f5f5f5"}}>{statusBadge(l.status)}</td></tr>)}</tbody>
        </table>}
      </Card>
    </div>
  );
}

// ── Directory ──────────────────────────────────────────────
function DirectoryView({employees,canAdd,onAdd}) {
  const [q,setQ]=useState("");
  const active = employees.filter(e=>e.status==="active"&&(e.name.toLowerCase().includes(q.toLowerCase())||e.dept.toLowerCase().includes(q.toLowerCase())));
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
        <div style={{fontWeight:500,fontSize:20,color:C.text}}>Employee directory</div>
        {canAdd && <PrimaryBtn onClick={onAdd}>+ Add employee</PrimaryBtn>}
      </div>
      <input placeholder="Search name or department..." value={q} onChange={e=>setQ(e.target.value)} style={{...inp,marginBottom:16,width:"100%",boxSizing:"border-box"}} />
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(195px,1fr))",gap:13}}>
        {active.map(e=>(
          <div key={e.id} style={{background:C.white,borderRadius:10,border:`1px solid ${C.primaryBorder}`,borderTop:`3px solid ${C.primary}`,padding:15}}>
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
              <Avatar name={e.name} size={38} />
              <div><div style={{fontWeight:500,fontSize:13,color:C.text}}>{e.name}</div><div style={{fontSize:11,color:C.textMuted,textTransform:"capitalize"}}>{e.role}</div></div>
            </div>
            <div style={{fontSize:12,color:C.textMuted}}>{e.position}</div>
            <div style={{fontSize:12,color:C.primary,margin:"2px 0"}}>{e.dept}</div>
            <div style={{fontSize:12,color:C.textMuted}}>{e.email}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Approvals ──────────────────────────────────────────────
function ApprovalsView({leaveReqs,updateReqs,currentUser,onApproveLeave,onApproveUpdate}) {
  const [tab,setTab]=useState("leave");
  const isHR=currentUser.role==="hr";
  const leavePend=isHR?leaveReqs.filter(l=>l.status==="pending"):leaveReqs.filter(l=>l.status==="pending"&&l.dept===currentUser.dept);
  const updatePend=updateReqs.filter(r=>r.status==="pending");
  return (
    <div>
      <div style={{fontWeight:500,fontSize:20,color:C.text,marginBottom:20}}>Approvals</div>
      <div style={{display:"flex",border:`1px solid ${C.primaryBorder}`,borderRadius:8,overflow:"hidden",width:"fit-content",marginBottom:20}}>
        {[{id:"leave",l:`Leave (${leavePend.length})`},{id:"update",l:`Info updates (${updatePend.length})`}].map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} style={{padding:"8px 18px",background:tab===t.id?C.primary:C.white,color:tab===t.id?C.white:C.text,border:"none",cursor:"pointer",fontSize:13,fontWeight:500}}>{t.l}</button>
        ))}
      </div>
      <Card>
        {tab==="leave"&&(leavePend.length===0?<div style={{color:C.textMuted,fontSize:13}}>No pending leave requests</div>:leavePend.map(l=>(
          <div key={l.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"13px 0",borderBottom:"1px solid #f5f5f5"}}>
            <div style={{display:"flex",alignItems:"center",gap:12}}>
              <Avatar name={l.empName} size={36} />
              <div>
                <div style={{fontWeight:500,fontSize:14,color:C.text}}>{l.empName}</div>
                <div style={{fontSize:12,color:C.textMuted}}>{l.type} · {l.from} → {l.to} ({l.days}d)</div>
                <div style={{fontSize:12,color:C.text}}>{l.reason}</div>
              </div>
            </div>
            <div style={{display:"flex",gap:8,flexShrink:0}}>
              <button onClick={()=>onApproveLeave(l.id,true)} style={{padding:"6px 13px",background:C.successBg,color:C.success,border:`1px solid ${C.success}`,borderRadius:6,cursor:"pointer",fontSize:12,fontWeight:500}}>Approve</button>
              <button onClick={()=>onApproveLeave(l.id,false)} style={{padding:"6px 13px",background:C.dangerBg,color:C.danger,border:`1px solid ${C.danger}`,borderRadius:6,cursor:"pointer",fontSize:12,fontWeight:500}}>Reject</button>
            </div>
          </div>
        )))}
        {tab==="update"&&(updatePend.length===0?<div style={{color:C.textMuted,fontSize:13}}>No pending update requests</div>:updatePend.map(r=>(
          <div key={r.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"13px 0",borderBottom:"1px solid #f5f5f5"}}>
            <div>
              <div style={{fontWeight:500,fontSize:14,color:C.text}}>{r.empName} — {r.field}</div>
              <div style={{fontSize:12,color:C.textMuted}}>Old: {r.oldVal}</div>
              <div style={{fontSize:12,color:C.primary}}>New: {r.newVal}</div>
            </div>
            <div style={{display:"flex",gap:8}}>
              <button onClick={()=>onApproveUpdate(r.id,true)} style={{padding:"6px 13px",background:C.successBg,color:C.success,border:`1px solid ${C.success}`,borderRadius:6,cursor:"pointer",fontSize:12,fontWeight:500}}>Approve</button>
              <button onClick={()=>onApproveUpdate(r.id,false)} style={{padding:"6px 13px",background:C.dangerBg,color:C.danger,border:`1px solid ${C.danger}`,borderRadius:6,cursor:"pointer",fontSize:12,fontWeight:500}}>Reject</button>
            </div>
          </div>
        )))}
      </Card>
    </div>
  );
}

// ── Account Requests (HR only) ─────────────────────────────
function AccountRequestsView({requests,onApprove,onSimLink,employees}) {
  const pending = requests.filter(r=>r.status==="pending");
  const done = requests.filter(r=>r.status!=="pending");
  return (
    <div>
      <div style={{fontWeight:500,fontSize:20,color:C.text,marginBottom:20}}>Account requests</div>
      <Card style={{marginBottom:16}}>
        <div style={{fontWeight:500,fontSize:15,color:C.text,marginBottom:14}}>Pending requests ({pending.length})</div>
        {pending.length===0 && <div style={{color:C.textMuted,fontSize:13}}>No pending account requests</div>}
        {pending.map(r=>(
          <div key={r.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"13px 0",borderBottom:"1px solid #f5f5f5"}}>
            <div>
              <div style={{fontWeight:500,fontSize:14,color:C.text}}>{r.name}</div>
              <div style={{fontSize:12,color:C.primary}}>{r.email}</div>
              <div style={{fontSize:12,color:C.textMuted}}>{r.position} · {r.dept} · Requested {r.requestDate}</div>
            </div>
            <div style={{display:"flex",gap:8,flexShrink:0}}>
              <button onClick={()=>onApprove(r.id,true)} style={{padding:"6px 13px",background:C.successBg,color:C.success,border:`1px solid ${C.success}`,borderRadius:6,cursor:"pointer",fontSize:12,fontWeight:500}}>Approve & send link</button>
              <button onClick={()=>onApprove(r.id,false)} style={{padding:"6px 13px",background:C.dangerBg,color:C.danger,border:`1px solid ${C.danger}`,borderRadius:6,cursor:"pointer",fontSize:12,fontWeight:500}}>Reject</button>
            </div>
          </div>
        ))}
      </Card>
      {done.length>0 && <Card>
        <div style={{fontWeight:500,fontSize:15,color:C.text,marginBottom:14}}>Processed</div>
        {done.map(r=>(
          <div key={r.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",borderBottom:"1px solid #f5f5f5",fontSize:13}}>
            <div><span style={{fontWeight:500,color:C.text}}>{r.name}</span> <span style={{color:C.textMuted}}>· {r.email}</span></div>
            {statusBadge(r.status)}
          </div>
        ))}
      </Card>}

      {/* Activated employees without password set */}
      <Card style={{marginTop:16}}>
        <div style={{fontWeight:500,fontSize:15,color:C.text,marginBottom:4}}>Resend activation links</div>
        <div style={{fontSize:12,color:C.textMuted,marginBottom:12}}>Employees who haven't set their password yet</div>
        {employees.filter(e=>e.password==="").length===0 && <div style={{fontSize:13,color:C.textMuted}}>All employees have set their passwords</div>}
        {employees.filter(e=>e.password==="").map(e=>(
          <div key={e.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 0",borderBottom:"1px solid #f5f5f5",fontSize:13}}>
            <div><span style={{fontWeight:500,color:C.text}}>{e.name}</span><div style={{fontSize:12,color:C.textMuted}}>{e.email}</div></div>
            <button onClick={()=>onSimLink(e.id)} style={{padding:"5px 12px",background:C.primaryLight,color:C.primaryDark,border:`1px solid ${C.primaryBorder}`,borderRadius:6,cursor:"pointer",fontSize:12,fontWeight:500}}>Simulate link</button>
          </div>
        ))}
      </Card>
    </div>
  );
}

// ── Modals ─────────────────────────────────────────────────
function LeaveModal({onClose,onSubmit}) {
  const [f,setF]=useState({type:"Annual Leave",from:"",to:"",reason:""});
  const s=(k,v)=>setF(p=>({...p,[k]:v}));
  return <ModalWrap title="Request leave" onClose={onClose}>
    <label style={lbl}>Leave type</label>
    <select value={f.type} onChange={e=>s("type",e.target.value)} style={inp}>{["Annual Leave","Sick Leave","Personal Leave","Maternity Leave","Paternity Leave"].map(t=><option key={t}>{t}</option>)}</select>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
      <div><label style={lbl}>From</label><input type="date" value={f.from} onChange={e=>s("from",e.target.value)} style={inp}/></div>
      <div><label style={lbl}>To</label><input type="date" value={f.to} onChange={e=>s("to",e.target.value)} style={inp}/></div>
    </div>
    <label style={lbl}>Reason</label>
    <textarea value={f.reason} onChange={e=>s("reason",e.target.value)} rows={3} style={{...inp,resize:"vertical"}} placeholder="Brief reason..." />
    <button disabled={!f.from||!f.to||!f.reason} onClick={()=>onSubmit(f)} style={{...btn,opacity:(!f.from||!f.to||!f.reason)?0.5:1}}>Submit request</button>
  </ModalWrap>;
}

function UpdateModal({onClose,onSubmit}) {
  const fields = [{type:"phone",label:"Phone"},{type:"address",label:"Address"},{type:"emergencyPhone",label:"Emergency phone"},{type:"bankAccount",label:"Bank account"},{type:"bankName",label:"Bank name"}];
  const [f,setF]=useState({type:"phone",label:"Phone",value:""});
  return <ModalWrap title="Request info update" onClose={onClose}>
    <label style={lbl}>Field to update</label>
    <select value={f.type} onChange={e=>{ const found=fields.find(x=>x.type===e.target.value); setF({...found,value:""}); }} style={inp}>
      {fields.map(x=><option key={x.type} value={x.type}>{x.label}</option>)}
    </select>
    <label style={lbl}>New value</label>
    <input value={f.value} onChange={e=>setF(p=>({...p,value:e.target.value}))} style={inp} placeholder={`New ${f.label.toLowerCase()}...`} />
    <div style={{fontSize:12,color:C.textMuted,marginTop:6,marginBottom:4}}>Requires approval from manager or HR before taking effect.</div>
    <button disabled={!f.value} onClick={()=>onSubmit(f)} style={{...btn,opacity:!f.value?0.5:1}}>Submit request</button>
  </ModalWrap>;
}

function AddEmployeeModal({onClose,onSubmit}) {
  const [f,setF]=useState({name:"",email:"",role:"employee",dept:"",position:"",phone:"",address:"",manager:"",joinDate:new Date().toISOString().slice(0,10),idNumber:"",bankName:"",bankAccount:"",emergencyName:"",emergencyRel:"",emergencyPhone:"",salaryGrade:"G1"});
  const s=(k,v)=>setF(p=>({...p,[k]:v}));
  const valid=f.name&&f.email&&f.dept&&f.position;
  const rows=[["name","Full name"],["email","Email"],["dept","Department"],["position","Position"],["phone","Phone"],["address","Address"],["manager","Manager"],["idNumber","ID number"],["bankName","Bank name"],["bankAccount","Bank account"],["emergencyName","Emergency contact"],["emergencyRel","Relationship"],["emergencyPhone","Emergency phone"],["salaryGrade","Salary grade"]];
  return <ModalWrap title="Add new employee" onClose={onClose}>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
      {rows.map(([k,label])=><div key={k}><label style={lbl}>{label}</label><input value={f[k]} onChange={e=>s(k,e.target.value)} style={inp}/></div>)}
      <div><label style={lbl}>Role</label><select value={f.role} onChange={e=>s("role",e.target.value)} style={inp}><option value="employee">Employee</option><option value="manager">Manager</option><option value="hr">HR</option></select></div>
      <div><label style={lbl}>Join date</label><input type="date" value={f.joinDate} onChange={e=>s("joinDate",e.target.value)} style={inp}/></div>
    </div>
    <div style={{fontSize:12,color:C.textMuted,marginTop:8,marginBottom:2}}>An activation link will be sent to the employee's email.</div>
    <button disabled={!valid} onClick={()=>onSubmit(f)} style={{...btn,opacity:!valid?0.5:1,marginTop:6}}>Add & send activation link</button>
  </ModalWrap>;
}

function RequestAccountModal({onClose,onSubmit}) {
  const [f,setF]=useState({name:"",email:"",dept:"",position:"",phone:""});
  const s=(k,v)=>setF(p=>({...p,[k]:v}));
  const valid=f.name&&f.email&&f.dept&&f.position;
  return <ModalWrap title="Request account access" onClose={onClose}>
    <div style={{fontSize:13,color:C.textMuted,marginBottom:14}}>Fill in your details and HR will review your request. Once approved, you'll receive an email with a link to set your password.</div>
    {[["name","Full name"],["email","Work email"],["dept","Department"],["position","Position"],["phone","Phone"]].map(([k,label])=>(
      <div key={k}><label style={lbl}>{label}</label><input value={f[k]} onChange={e=>s(k,e.target.value)} style={inp} placeholder={label}/></div>
    ))}
    <button disabled={!valid} onClick={()=>onSubmit(f)} style={{...btn,opacity:!valid?0.5:1}}>Send request to HR</button>
  </ModalWrap>;
}

function ModalWrap({title,onClose,children}) {
  return <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.4)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1000}}>
    <div style={{background:C.white,borderRadius:12,border:`1px solid ${C.primaryBorder}`,padding:24,width:500,maxHeight:"88vh",overflowY:"auto"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
        <span style={{fontWeight:500,fontSize:16,color:C.text}}>{title}</span>
        <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer",fontSize:22,color:C.textMuted,lineHeight:1}}>×</button>
      </div>
      {children}
    </div>
  </div>;
}

const lbl={display:"block",fontSize:12,color:C.textMuted,marginBottom:4,marginTop:10};
const inp={width:"100%",padding:"8px 10px",borderRadius:7,border:`1px solid ${C.primaryBorder}`,fontSize:13,boxSizing:"border-box",color:C.text,background:C.white};
const btn={width:"100%",padding:"10px",background:C.primary,color:C.white,border:"none",borderRadius:7,cursor:"pointer",fontSize:14,fontWeight:500,marginTop:8};
