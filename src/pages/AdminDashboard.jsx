import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, CarFront, Users, CalendarDays, Bell, Settings, CreditCard, RefreshCw, FileText, LogOut, Search, SlidersHorizontal, ChevronDown, Clock3, CalendarCheck, TrendingUp, TrendingDown, Menu, X } from 'lucide-react';

const initialCars = [
  { no:'01', car:'6465', driver:'Alex Noman', initials:'AN', status:'Completed', earning:'$ 35.44', color:'green' },
  { no:'02', car:'5665', driver:'Razib Rahman', initials:'RR', status:'Pending', earning:'$ 0.00', color:'blue' },
  { no:'03', car:'1755', driver:'Luke Norton', initials:'LN', status:'In route', earning:'$ 23.50', color:'red' },
  { no:'04', car:'8821', driver:'Maya Smith', initials:'MS', status:'Completed', earning:'$ 48.20', color:'green' },
];
const navItems = [
  ['Dashboard', LayoutDashboard], ['Drivers', Users], ['Bookings', CalendarDays], ['Notifications', Bell], ['Settings', Settings],
  ['Report', FileText], ['Payment Details', CreditCard], ['Transactions', RefreshCw], ['Car Report', FileText]
];
export default function AdminDashboard(){
  const navigate=useNavigate(); const [active,setActive]=useState('Dashboard'); const [query,setQuery]=useState(''); const [filter,setFilter]=useState(false); const [mobileOpen,setMobileOpen]=useState(false);
  const cars=useMemo(()=>initialCars.filter(c=>`${c.driver} ${c.car} ${c.status}`.toLowerCase().includes(query.toLowerCase())),[query]);
  function logout(){localStorage.removeItem('car-rent-user');navigate('/');}
  return <div className="admin-app">
    <aside className={`admin-sidebar ${mobileOpen?'open':''}`}>
      <div className="admin-brand"><span className="brand-v">V</span> CAR RENT</div>
      <button className="mobile-close" onClick={()=>setMobileOpen(false)}><X/></button>
      <nav>{navItems.map(([label,Icon],i)=><button key={label} onClick={()=>{setActive(label);setMobileOpen(false)}} className={`admin-nav ${active===label?'selected':''} ${i===5?'nav-spaced':''}`}><Icon size={20}/><span>{label}</span></button>)}</nav>
      <button className="admin-logout" onClick={logout}><LogOut size={19}/> Logout</button>
    </aside>
    <main className="admin-main">
      <header className="admin-topbar"><button className="mobile-menu" onClick={()=>setMobileOpen(true)}><Menu/></button><div className="admin-heading"><h1>{active==='Dashboard'?'Todays Statistics':active}</h1><p>Tue, 14 Nov, 2022, 11:30 AM</p></div><button className="notification-button"><Bell size={20}/><i/></button><div className="admin-search"><input placeholder="Search here" value={query} onChange={e=>setQuery(e.target.value)}/><Search size={20}/></div></header>
      <div className="admin-content">
        <section className="stats-column">
          <article className="stat-card"><div className="stat-card-top"><span>Income</span><small>Today</small></div><strong>$ 9460.00</strong><em className="down"><TrendingDown size={16}/> 1.5%</em><p>Compared to $9940 yesterday</p><footer>Last week Income <b>$25658.00</b></footer></article>
          <article className="stat-card"><div className="stat-card-top"><span>Expenses</span><small>Today</small></div><strong>$ 5660.00</strong><em className="up"><TrendingUp size={16}/> 2.5%</em><p>Compared to $5240 yesterday</p><footer>Last week expenses <b>$22658.00</b></footer></article>
          <article className="stat-card hire-card"><div className="stat-card-top"><span>Hire vs Cancel</span><small>Today</small></div><div className="donut"/><div className="legend"><span><i className="blue-dot"/>Total Hired <b>54% ↑</b></span><span><i className="green-dot"/>Total Canceled <b>20% ↑</b></span><span><i className="red-dot"/>Total Pending <b>26% ↓</b></span></div></article>
        </section>
        <section className="admin-right-column">
          <article className="availability-card"><h3>Car Availability</h3><div className="availability-controls"><label><CarFront/><select defaultValue=""><option value="" disabled>Car number</option><option>6465</option><option>5665</option><option>1755</option></select><ChevronDown/></label><label><CalendarCheck/><input type="date" defaultValue="2026-12-23"/></label><label><Clock3/><select defaultValue="10 AM"><option>10 AM</option><option>12 PM</option><option>2 PM</option></select><ChevronDown/></label><button onClick={()=>alert('Availability checked!')}>Check</button></div></article>
          <article className="live-card"><div className="card-title-row"><h3>Live Car Status</h3><button className="filter-button" onClick={()=>setFilter(v=>!v)}><SlidersHorizontal size={16}/> Filter</button></div>{filter&&<div className="filter-note">Showing all available car statuses</div>}<div className="car-table-wrap"><table className="car-table"><thead><tr><th>No.</th><th>Car no.</th><th>Driver</th><th>Status</th><th>Earning</th><th/></tr></thead><tbody>{cars.map(c=><tr key={c.no}><td>{c.no}</td><td><span className="car-number">{c.car}</span></td><td><span className="avatar">{c.initials}</span>{c.driver}</td><td><span className={`status-dot ${c.color}`}/><span className="status-text">{c.status}</span></td><td>{c.earning}</td><td><button className="details-button" onClick={()=>alert(`${c.driver} · Car ${c.car}`)}>Details</button></td></tr>)}</tbody></table>{cars.length===0&&<p className="empty-result">No matching cars found.</p>}</div></article>
          <article className="earning-card"><div className="earning-title"><h3>Earning Summary</h3><button>Mar 2022 - Oct 2022 <ChevronDown size={15}/></button><div className="chart-legend"><span><i/>Last 6 months</span><span><i/>Same period last year</span></div></div><div className="chart-area"><div className="chart-labels"><span>$300k</span><span>$200k</span><span>$100k</span><span>$0.00</span></div><svg viewBox="0 0 760 190" preserveAspectRatio="none" className="earn-chart"><defs><linearGradient id="fillBlue" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#4388ed" stopOpacity=".42"/><stop offset="1" stopColor="#4388ed" stopOpacity=".02"/></linearGradient></defs>{[25,70,115,160].map(y=><line key={y} x1="0" x2="760" y1={y} y2={y} stroke="#edf0f4"/>)}<path d="M0 48 C25 95 35 115 70 105 S115 25 155 45 S200 110 240 88 S285 60 320 91 S370 110 405 78 S450 80 485 60 S525 100 560 70 S620 45 655 65 S715 100 760 50 L760 180 L0 180Z" fill="url(#fillBlue)"/><path d="M0 48 C25 95 35 115 70 105 S115 25 155 45 S200 110 240 88 S285 60 320 91 S370 110 405 78 S450 80 485 60 S525 100 560 70 S620 45 655 65 S715 100 760 50" fill="none" stroke="#4388ed" strokeWidth="3"/><path d="M0 100 C45 80 75 110 110 90 S165 78 205 100 S260 70 300 88 S360 60 405 105 S465 90 500 110 S560 80 600 90 S690 70 760 105" fill="none" stroke="#b8bbc2" strokeWidth="2" strokeDasharray="5 5"/></svg></div><div className="chart-months"><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span></div></article>
        </section>
      </div>
    </main>
  </div>
}
