// ===== State =====
let selectedRole = {
  name: "Sarah Jenkins",
  title: "Administrator",
  initials: "SJ",
  username: "admin",
};

const demoBars = [
  { savings: 60, loans: 40 },
  { savings: 75, loans: 55 },
  { savings: 95, loans: 80 },
  { savings: 70, loans: 65 },
  { savings: 100, loans: 60 },
  { savings: 110, loans: 95 },
];

// ===== Elements =====
const loginView = document.getElementById("view-login");
const appShell = document.getElementById("app-shell");
const roleCards = document.querySelectorAll(".role-card");
const usernameInput = document.getElementById("username");
const validateBtn = document.getElementById("validateBtn");
const navItems = document.querySelectorAll(".nav-item");
const logoutBtn = document.getElementById("logoutBtn");
const demoRolesBtn = document.getElementById("demoRolesBtn");
const toggleGroups = document.querySelectorAll(".toggle-btn");
const regForm = document.getElementById("regForm");
const toast = document.getElementById("toast");
const loanForm = document.getElementById("loanForm");
const loanAmountInput = document.getElementById("loanAmount");
const loanPurposeSelect = document.getElementById("loanPurpose");
const loanPeriodSelect = document.getElementById("loanPeriod");
const loanDisbursement = document.getElementById("loanDisbursement");
const loanRateLabel = document.getElementById("loanRate");
const loanMonthlyLabel = document.getElementById("loanMonthly");
const loanTotalLabel = document.getElementById("loanTotal");
const loanMemberName = document.getElementById("loanMemberName");
const loanMemberId = document.getElementById("loanMemberId");
const loanSavings = document.getElementById("loanSavings");
const loanMemberSince = document.getElementById("loanMemberSince");
const loanGuarantorName = document.getElementById("loanGuarantorName");
const loanGuarantorId = document.getElementById("loanGuarantorId");
const loanGuarantorPhone = document.getElementById("loanGuarantorPhone");
const loanGuarantorRelationship = document.getElementById("loanGuarantorRelationship");
const loanGuarantorConsent = document.getElementById("loanGuarantorConsent");
const loanGovId = document.getElementById("loanGovId");
const loanProofIncome = document.getElementById("loanProofIncome");
const loanCollateral = document.getElementById("loanCollateral");
const loanCollateralField = document.getElementById("loanCollateralField");
const loanDeclaration = document.getElementById("loanDeclaration");
const loanSubmit = document.getElementById("loanSubmit");
const underwritingCountEl = document.getElementById("underwritingCount");

// Fixed flat rate for this demo
const LOAN_RATE = 0.08;

// Sample member data (would come from backend in a real app)
const memberData = {
  "admin": { id: "M-1001", savings: 2985.5, memberSince: 2022 },
  "d.kojo": { id: "M-1002", savings: 420.0, memberSince: 2023 },
  "g.omowunmi": { id: "M-1003", savings: 1250.75, memberSince: 2024 },
};

// ===== Role selection on login screen =====
roleCards.forEach((card) => {
  card.addEventListener("click", () => {
    roleCards.forEach((c) => c.classList.remove("selected"));
    card.classList.add("selected");
    selectedRole = {
      name: card.dataset.name,
      title: card.dataset.title,
      initials: card.dataset.initials,
      username: card.dataset.username,
    };
    usernameInput.value = selectedRole.username;
  });
});
roleCards[0].classList.add("selected"); // default selection

// ===== Validate / sign in =====
validateBtn.addEventListener("click", () => {
  enterApp();
});

function enterApp() {
  loginView.classList.remove("active");
  appShell.classList.add("active");
  updateSidebarProfile();
  showView("view-dashboard");
  renderBars();
}

function updateSidebarProfile() {
  document.getElementById("sidebarInitials").textContent = selectedRole.initials;
  document.getElementById("sidebarName").textContent = selectedRole.name;
  document.getElementById("sidebarRole").textContent = selectedRole.title;
  document.getElementById("welcomeName").textContent = `Welcome back, ${selectedRole.name}!`;
}

// ===== Sidebar navigation =====
navItems.forEach((item) => {
  item.addEventListener("click", () => {
    const target = item.dataset.target;
    if (target === "toast") {
      showToast("This screen is part of the planned prototype scope.");
      return;
    }
    navItems.forEach((n) => n.classList.remove("active"));
    item.classList.add("active");
    showView(target);
  });
});

function showView(id) {
  document.querySelectorAll(".content-view").forEach((v) => v.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  if (id === "view-loan") populateLoanView();
  if (id === "view-savings") populateSavingsView();
  if (id === "view-members") renderMemberList();
}

// ===== Logout =====
logoutBtn.addEventListener("click", () => {
  appShell.classList.remove("active");
  loginView.classList.add("active");
  usernameInput.value = "";
  document.getElementById("password").value = "";
});

// ===== Demonstrate Roles button cycles through roles for quick preview =====
const allRoles = [
  { name: "Sarah Jenkins", title: "Administrator", initials: "SJ" },
  { name: "David Kojo", title: "Loan Officer", initials: "DK" },
  { name: "Grace Omowunmi", title: "Co-op Member", initials: "GO" },
];
let roleCycleIndex = 0;
demoRolesBtn.addEventListener("click", () => {
  roleCycleIndex = (roleCycleIndex + 1) % allRoles.length;
  selectedRole = { ...selectedRole, ...allRoles[roleCycleIndex] };
  updateSidebarProfile();
  showToast(`Viewing as ${selectedRole.name} (${selectedRole.title})`);
});

// ===== Gender toggle buttons on registration form =====
toggleGroups.forEach((btn) => {
  btn.addEventListener("click", () => {
    const group = btn.dataset.group;
    document.querySelectorAll(`.toggle-btn[data-group="${group}"]`).forEach((b) => b.classList.remove("selected"));
    btn.classList.add("selected");
  });
});

// ===== Registration form submit (demo only, no backend) =====
regForm.addEventListener("submit", (e) => {
  e.preventDefault();
  showToast("Member registered successfully (demo only).");
  regForm.reset();
});

// ===== Loan form (demo) =====
if (loanForm) {
  function populateLoanView() {
    const md = memberData[selectedRole.username] || { id: selectedRole.username, savings: 0, memberSince: new Date().getFullYear() };
    loanMemberName.textContent = selectedRole.name;
    loanMemberId.textContent = md.id;
    loanSavings.textContent = `$${md.savings.toFixed(2)}`;
    loanMemberSince.textContent = `Member since ${md.memberSince}`;
    // set rate label
    loanRateLabel.textContent = `${(LOAN_RATE * 100).toFixed(0)}%`;
    recalcLoan();
  }

  function recalcLoan() {
    const amount = parseFloat(loanAmountInput.value) || 0;
    const months = parseInt(loanPeriodSelect.value, 10) || 0;
    const rate = LOAN_RATE;
    const total = amount + amount * rate;
    const monthly = months > 0 ? total / months : 0;
    loanTotalLabel.textContent = `$${total.toFixed(2)}`;
    loanMonthlyLabel.textContent = `$${monthly.toFixed(2)}`;
    // Show collateral input only if amount > 5000
    if (loanCollateralField) loanCollateralField.style.display = amount > 5000 ? "block" : "none";
  }

  [loanAmountInput, loanPeriodSelect].forEach((el) => {
    if (!el) return;
    el.addEventListener("input", recalcLoan);
    el.addEventListener("change", recalcLoan);
  });

  // Enable submit only when declaration checked
  if (loanDeclaration && loanSubmit) {
    loanDeclaration.addEventListener("change", () => {
      loanSubmit.disabled = !loanDeclaration.checked;
    });
  }

  loanForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const amount = parseFloat(loanAmountInput.value) || 0;
    const purpose = loanPurposeSelect.value;
    const period = parseInt(loanPeriodSelect.value, 10) || 0;
    const disburse = loanDisbursement.value;
    // guarantor
    const gName = loanGuarantorName.value.trim();
    const gId = loanGuarantorId.value.trim();
    const gPhone = loanGuarantorPhone.value.trim();
    const gRel = loanGuarantorRelationship.value.trim();
    const gConsent = loanGuarantorConsent.checked;

    if (amount <= 0 || !purpose || !period || !disburse) {
      showToast("Please complete loan request details.");
      return;
    }
    if (!gName || !gId || !gPhone || !gRel || !gConsent) {
      showToast("Please provide complete guarantor information and consent.");
      return;
    }
    // if collateral required, ensure file present
    if (amount > 5000 && loanCollateral && loanCollateral.files.length === 0) {
      showToast("Please upload collateral document for loans over $5,000.");
      return;
    }

    // Passed validation: demo submission
    showToast("Application submitted for review");

    // increment underwriting queue
    if (underwritingCountEl) {
      const current = parseInt(underwritingCountEl.textContent, 10) || 0;
      underwritingCountEl.textContent = String(current + 1);
    }

    // clear form inputs (but keep applicant summary)
    loanForm.reset();
    recalcLoan();
    if (loanGovId) loanGovId.value = "";
    if (loanProofIncome) loanProofIncome.value = "";
    if (loanCollateral) loanCollateral.value = "";
    loanSubmit.disabled = true;
  });
}

// ===== Bars chart render =====
function renderBars() {
  const container = document.getElementById("barsChart");
  container.innerHTML = "";
  demoBars.forEach((pair) => {
    const group = document.createElement("div");
    group.className = "bar-group";
    group.innerHTML = `
      <div class="bar green" style="height:${pair.savings}px"></div>
      <div class="bar amber" style="height:${pair.loans}px"></div>
    `;
    container.appendChild(group);
  });
}

// ===== Toast helper =====
let toastTimer;
function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("show");
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

// ===== Members and Savings Ledger (demo) =====
const members = [
  { username: 'admin', name: 'Sarah Jenkins', id: 'M-1001', nid: 'NID-1001', email: 'sarah@example.com', phone: '+234 800 000 1001', dob: '1986-03-12', gender: 'Female', address: 'Suite 4, 12 Market St', savings: 2985.5, memberSince: 2022, status: 'Active', loans: [] },
  { username: 'd.kojo', name: 'David Kojo', id: 'M-1002', nid: 'NID-1002', email: 'david@example.com', phone: '+234 800 000 1002', dob: '1982-09-03', gender: 'Male', address: 'Plot 22, Accra Rd', savings: 420.0, memberSince: 2023, status: 'Active', loans: [{id:'L-2001', amount:1000, status:'Repaid'}] },
  { username: 'g.omowunmi', name: 'Grace Omowunmi', id: 'M-1003', nid: 'NID-1003', email: 'grace@example.com', phone: '+234 800 000 1003', dob: '1992-11-20', gender: 'Female', address: 'Hse 41, Broad Street', savings: 1250.75, memberSince: 2024, status: 'Active', loans: [{id:'L-2002', amount:500, status:'Active'}] },
];

let ledger = [
  { date: (new Date()).toISOString().slice(0,10), memberName: 'Grace Omowunmi', memberId: 'M-1003', amount: 200.00, method: 'Cash', recordedBy: 'Sarah Jenkins', balanceAfter: 1450.75 }
];

const depositForm = document.getElementById('depositForm');
const depositMember = document.getElementById('depositMember');
const depositAmount = document.getElementById('depositAmount');
const depositDate = document.getElementById('depositDate');
const depositMethod = document.getElementById('depositMethod');
const depositNotes = document.getElementById('depositNotes');
const ledgerTable = document.getElementById('ledgerTable');
const ledgerSearch = document.getElementById('ledgerSearch');
const ledgerFrom = document.getElementById('ledgerFrom');
const ledgerTo = document.getElementById('ledgerTo');
const savingsTotalPool = document.getElementById('savingsTotalPool');
const savingsThisMonth = document.getElementById('savingsThisMonth');
const savingsAvgBalance = document.getElementById('savingsAvgBalance');
const membersZeroEl = document.getElementById('membersZero');

const memberSearch = document.getElementById('memberSearch');
const memberStatusFilter = document.getElementById('memberStatusFilter');
const memberLoanFilter = document.getElementById('memberLoanFilter');
const memberList = document.getElementById('memberList');
const addMemberBtn = document.getElementById('addMemberBtn');
const memberPanel = document.getElementById('memberPanel');
const panelName = document.getElementById('panelName');
const panelDetails = document.getElementById('panelDetails');
const closeMemberPanel = document.getElementById('closeMemberPanel');

function formatMoney(v){return `$${Number(v).toFixed(2)}`}

function populateDepositMemberSelect(){
  if (!depositMember) return;
  depositMember.innerHTML = '';
  members.forEach(m=>{
    const opt = document.createElement('option');
    opt.value = m.username; opt.textContent = `${m.name} (${m.id})`;
    depositMember.appendChild(opt);
  });
}

function getTotalSavings(){ return members.reduce((s,m)=>s+(Number(m.savings)||0),0); }

function updateSavingsKPIs(){
  const total = getTotalSavings();
  if (savingsTotalPool) savingsTotalPool.textContent = formatMoney(total);
  if (document.getElementById('dashboardSavingsPool')) document.getElementById('dashboardSavingsPool').textContent = formatMoney(total);
  // deposits this month
  const now = new Date();
  const depositsThisMonthVal = ledger.filter(l=>{const d=new Date(l.date);return d.getMonth()===now.getMonth()&&d.getFullYear()===now.getFullYear()}).reduce((s,l)=>s+l.amount,0);
  if (savingsThisMonth) savingsThisMonth.textContent = formatMoney(depositsThisMonthVal);
  if (savingsAvgBalance) savingsAvgBalance.textContent = formatMoney(members.length? total/members.length:0);
  if (membersZeroEl) membersZeroEl.textContent = members.filter(m=> (Number(m.savings)||0) <= 0).length;
}

function renderLedger(filterText){
  if (!ledgerTable) return;
  const txt = (filterText||'').toLowerCase();
  const from = ledgerFrom && ledgerFrom.value ? new Date(ledgerFrom.value) : null;
  const to = ledgerTo && ledgerTo.value ? new Date(ledgerTo.value) : null;
  ledgerTable.innerHTML = '';
  const header = document.createElement('div'); header.className='ledger-header';
  header.innerHTML = '<div style="width:110px">Date</div><div class="col">Member</div><div style="width:110px;text-align:right">Amount</div><div style="width:130px;text-align:right">Method</div><div style="width:140px;text-align:right">Recorded By</div><div style="width:140px;text-align:right">Balance After</div>';
  ledgerTable.appendChild(header);
  ledger.filter(l=>{
    if (txt){ if (!(l.memberName.toLowerCase().includes(txt) || l.memberId.toLowerCase().includes(txt))) return false; }
    const d = new Date(l.date);
    if (from && d < from) return false;
    if (to && d > to) return false;
    return true;
  }).slice().reverse().forEach(l=>{ // most recent first
    const r = document.createElement('div'); r.className='ledger-row';
    r.innerHTML = `<div style="width:110px">${l.date}</div><div class="col">${l.memberName} <div style="color:var(--text-faint);font-size:12px">${l.memberId}</div></div><div style="width:110px;text-align:right">${formatMoney(l.amount)}</div><div style="width:130px;text-align:right">${l.method}</div><div style="width:140px;text-align:right">${l.recordedBy}</div><div style="width:140px;text-align:right">${formatMoney(l.balanceAfter)}</div>`;
    ledgerTable.appendChild(r);
  });
}

if (depositForm){
  // default deposit date = today
  if (depositDate) depositDate.value = (new Date()).toISOString().slice(0,10);
  populateDepositMemberSelect();
  updateSavingsKPIs();
  renderLedger();

  depositForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const username = depositMember.value;
    const member = members.find(m=>m.username===username);
    const amount = parseFloat(depositAmount.value) || 0;
    const dateVal = depositDate.value || (new Date()).toISOString().slice(0,10);
    const method = depositMethod.value;
    if (!member || amount<=0 || !method){ showToast('Please complete required deposit fields.'); return; }
    member.savings = Number(member.savings||0) + amount;
    const entry = { date: dateVal, memberName: member.name, memberId: member.id, amount, method, recordedBy: selectedRole.name, balanceAfter: Number(member.savings) };
    ledger.push(entry);
    updateSavingsKPIs();
    renderLedger(ledgerSearch && ledgerSearch.value);
    showToast('Deposit recorded');
    depositForm.reset();
    if (depositDate) depositDate.value = (new Date()).toISOString().slice(0,10);
    populateDepositMemberSelect();
  });
}

if (ledgerSearch) ledgerSearch.addEventListener('input', ()=>renderLedger(ledgerSearch.value));
if (ledgerFrom) ledgerFrom.addEventListener('change', ()=>renderLedger(ledgerSearch && ledgerSearch.value));
if (ledgerTo) ledgerTo.addEventListener('change', ()=>renderLedger(ledgerSearch && ledgerSearch.value));

function renderMemberList(){
  if (!memberList) return;
  const txt = memberSearch && memberSearch.value ? memberSearch.value.toLowerCase() : '';
  const status = memberStatusFilter && memberStatusFilter.value ? memberStatusFilter.value : 'All';
  const loanF = memberLoanFilter && memberLoanFilter.value ? memberLoanFilter.value : 'All';
  memberList.innerHTML = '';
  members.forEach(m=>{
    if (txt && !(m.name.toLowerCase().includes(txt) || m.id.toLowerCase().includes(txt))) return;
    if (status!=='All' && m.status!==status) return;
    if (loanF==='Has Active Loan' && !m.loans.some(l=>l.status==='Active')) return;
    if (loanF==='No Active Loan' && m.loans.some(l=>l.status==='Active')) return;
    const row = document.createElement('div'); row.className='member-row';
    const avatar = document.createElement('div'); avatar.className='avatar'; avatar.textContent = (m.name.split(' ').map(s=>s[0]).slice(0,2).join(''));
    const name = document.createElement('div'); name.className='member-name'; name.textContent = m.name;
    const colId = document.createElement('div'); colId.className='member-col'; colId.textContent = m.id;
    const colPhone = document.createElement('div'); colPhone.className='member-col'; colPhone.textContent = m.phone;
    const colBal = document.createElement('div'); colBal.className='member-col'; colBal.textContent = formatMoney(m.savings);
    const loanBadge = document.createElement('div'); loanBadge.className='member-col'; loanBadge.textContent = m.loans.some(l=>l.status==='Active') ? 'Active Loan' : 'No Loan'; loanBadge.style.color = m.loans.some(l=>l.status==='Active') ? 'var(--amber)' : 'var(--text-faint)';
    const dateJoined = document.createElement('div'); dateJoined.className='member-col'; dateJoined.textContent = m.memberSince;
    const viewBtn = document.createElement('button'); viewBtn.className='primary-btn'; viewBtn.style.width='90px'; viewBtn.textContent='View'; viewBtn.addEventListener('click', ()=>openMemberPanel(m.username));
    row.appendChild(avatar); row.appendChild(name); row.appendChild(colId); row.appendChild(colPhone); row.appendChild(colBal); row.appendChild(loanBadge); row.appendChild(dateJoined); row.appendChild(viewBtn);
    memberList.appendChild(row);
  });
}

function openMemberPanel(username){
  const m = members.find(x=>x.username===username); if(!m) return;
  panelName.textContent = m.name;
  panelDetails.innerHTML = `
    <p><strong>Member ID:</strong> ${m.id}</p>
    <p><strong>NID:</strong> ${m.nid}</p>
    <p><strong>Email:</strong> ${m.email}</p>
    <p><strong>Phone:</strong> ${m.phone}</p>
    <p><strong>DOB:</strong> ${m.dob}</p>
    <p><strong>Gender:</strong> ${m.gender}</p>
    <p><strong>Address:</strong> ${m.address}</p>
    <hr>
    <p><strong>Savings Balance:</strong> ${formatMoney(m.savings)}</p>
    <p><strong>Last Deposit:</strong> ${ledger.filter(l=>l.memberId===m.id).slice(-1)[0]?.date || '—'}</p>
    <hr>
    <h4>Loan History</h4>
    <ul>${m.loans.map(l=>`<li>${l.id} — ${formatMoney(l.amount)} — ${l.status}</li>`).join('')}</ul>
  `;
  if (memberPanel) memberPanel.style.display='block';
}
if (closeMemberPanel) closeMemberPanel.addEventListener('click', ()=>{ if (memberPanel) memberPanel.style.display='none'; });
if (memberSearch) memberSearch.addEventListener('input', renderMemberList);
if (memberStatusFilter) memberStatusFilter.addEventListener('change', renderMemberList);
if (memberLoanFilter) memberLoanFilter.addEventListener('change', renderMemberList);
if (addMemberBtn) addMemberBtn.addEventListener('click', ()=> showView('view-register'));

// initialize KPIs and lists when app loads
updateSavingsKPIs();
renderLedger();
renderMemberList();

