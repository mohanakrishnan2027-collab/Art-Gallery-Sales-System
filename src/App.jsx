import React, { useEffect, useState } from 'react';
import { Link, Route, Routes, useNavigate, useParams } from 'react-router-dom';
import { Search, Menu, X, ArrowRight, Heart, LayoutDashboard, Palette, Users, CalendarDays, ShoppingBag, Binary, LogOut, Plus } from 'lucide-react';

const API = 'http://localhost:8080/api';
const fallbackArt = [
  { id: 101, title: 'Silent Horizon', artistName: 'Ananya Rao', category: 'Abstract', price: 48000, status: 'Available', imageUrl: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=900&q=85', description: 'A meditative study of light, distance and memory.' },
  { id: 102, title: 'Golden Reverie', artistName: 'Kabir Sen', category: 'Modern', price: 72000, status: 'Reserved', imageUrl: 'https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=900&q=85', description: 'Layered forms in ochre and umber explore the language of dreams.' },
  { id: 103, title: 'Blue Stillness', artistName: 'Meera Iyer', category: 'Painting', price: 56000, status: 'Available', imageUrl: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=900&q=85', description: 'A quiet blue landscape shaped by rhythm and reflection.' },
  { id: 104, title: 'Inherited Form', artistName: 'Dev Malhotra', category: 'Sculpture', price: 92000, status: 'Sold', imageUrl: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=900&q=85', description: 'A contemporary sculpture rooted in traditional craft.' }
];

async function getData(path, fallback = null) {
  try {
    const res = await fetch(API + path);
    if (!res.ok) throw new Error('API unavailable');
    return await res.json();
  } catch {
    return fallback;
  }
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <Link className="brand" to="/" onClick={() => setOpen(false)}>
        <span className="brand-mark">A</span>
        <span><strong>ATELIER</strong><small>Art Gallery</small></span>
      </Link>
      <button className="menu-btn" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      <nav className={open ? 'nav open' : 'nav'}>
        <Link to="/" onClick={() => setOpen(false)}>Home</Link>
        <Link to="/artworks" onClick={() => setOpen(false)}>Artworks</Link>
        <Link to="/artists" onClick={() => setOpen(false)}>Artists</Link>
        <Link to="/exhibitions" onClick={() => setOpen(false)}>Exhibitions</Link>
        <Link to="/about" onClick={() => setOpen(false)}>About</Link>
        <Link to="/artist-portal" onClick={() => setOpen(false)}>Artist Portal</Link>
        <Link className="nav-login" to="/admin" onClick={() => setOpen(false)}>Admin Login</Link>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer>
      <div className="footer-brand"><span className="brand-mark">A</span><div><strong>ATELIER</strong><small>Curating art since 2008</small></div></div>
      <div><h4>Explore</h4><Link to="/artworks">Collection</Link><Link to="/artists">Artists</Link><Link to="/exhibitions">Exhibitions</Link></div>
      <div><h4>Visit</h4><p>18 Gallery Lane, Bengaluru</p><p>Tue–Sun, 10:00–18:00</p><p>+91 98765 43210</p></div>
      <p className="copyright">© 2026 Atelier Art Gallery</p>
    </footer>
  );
}

function ArtCard({ art }) {
  return (
    <Link className="art-card" to={`/artworks/${art.id}`}>
      <div className="art-image"><img src={art.imageUrl} alt={art.title} /><button aria-label="Save artwork" onClick={(e) => e.preventDefault()}><Heart size={16} /></button><span className={`status ${art.status?.toLowerCase()}`}>{art.status}</span></div>
      <div className="art-meta"><div><h3>{art.title}</h3><p>{art.artistName}</p></div><strong>₹{Number(art.price).toLocaleString('en-IN')}</strong></div>
      <p className="category">{art.category}</p>
    </Link>
  );
}

function Home() {
  const [artworks, setArtworks] = useState(fallbackArt);
  useEffect(() => { getData('/artworks', fallbackArt).then(setArtworks); }, []);
  return (
    <>
      <section className="hero">
        <img src="https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=1800&q=90" alt="Gallery interior" />
        <div className="hero-overlay"></div>
        <div className="hero-copy"><p className="eyebrow">Curated Contemporary Collection</p><h1>Where Art<br />Meets Expression.</h1><p>Discover extraordinary artworks, explore talented artists, and experience creativity beyond boundaries.</p><div className="hero-actions"><Link className="btn gold" to="/artworks">Explore Collection <ArrowRight size={17} /></Link><Link className="btn outline" to="/artists">Discover Artists</Link></div></div>
      </section>
      <section className="section"><div className="section-heading"><div><p className="eyebrow">Selected works</p><h2>Featured Artworks</h2></div><Link to="/artworks">View all <ArrowRight size={16} /></Link></div><div className="art-grid">{artworks.slice(0, 4).map(a => <ArtCard key={a.id} art={a} />)}</div></section>
      <section className="categories section"><p className="eyebrow">Browse by style</p><h2>Explore Categories</h2><div className="category-grid">{[
        ['Paintings','https://images.unsplash.com/photo-1541961017774-22349e4a1262?auto=format&fit=crop&w=700&q=85'],
        ['Abstract','https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=700&q=85'],
        ['Modern','https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=700&q=85'],
        ['Sculptures','https://images.unsplash.com/photo-1554188248-986adbb73be4?auto=format&fit=crop&w=700&q=85']
      ].map(([name,image]) => <Link to={`/artworks?category=${name}`} className="category-card" key={name}><img src={image} alt={name}/><span>{name}<ArrowRight size={16}/></span></Link>)}</div></section>
      <section className="exhibition-strip"><img src="https://images.unsplash.com/photo-1554907984-15263bfd63bd?auto=format&fit=crop&w=1400&q=85" alt="Exhibition"/><div><p className="eyebrow">Now exhibiting</p><h2>Forms of Tomorrow</h2><p>12 Jan — 28 Feb 2026 · The Main Gallery</p><Link className="btn outline-dark" to="/exhibitions">Explore Exhibition <ArrowRight size={16}/></Link></div></section>
    </>
  );
}

function Artworks() {
  const [art, setArt] = useState([]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');
  const [maxPrice, setMaxPrice] = useState(120000);
  useEffect(() => { getData('/artworks', fallbackArt).then(setArt); }, []);
  const filtered = art.filter(a =>
    (!query || a.title.toLowerCase().includes(query.toLowerCase()) ||
      a.artistName?.toLowerCase().includes(query.toLowerCase()) ||
      String(a.id).includes(query)) &&
    (category === 'All' || a.category?.toLowerCase().includes(category.toLowerCase())) &&
    (status === 'All' || a.status === status) &&
    Number(a.price) <= maxPrice
  );
  return <main className="page"><div className="page-head"><p className="eyebrow">The collection</p><h1>Discover Artworks</h1></div>
    <div className="toolbar enhanced">
      <label className="search"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search name, artist or artwork ID"/></label>
      <select value={category} onChange={e => setCategory(e.target.value)}><option>All</option><option>Abstract</option><option>Modern</option><option>Traditional</option><option>Landscape</option><option>Portrait</option><option>Digital</option><option>Sculpture</option><option>Contemporary</option></select>
      <select value={status} onChange={e => setStatus(e.target.value)}><option>All</option><option>Available</option><option>Reserved</option><option>Sold</option></select>
      <label className="price-filter">Up to ₹{Number(maxPrice).toLocaleString('en-IN')}<input type="range" min="30000" max="120000" step="5000" value={maxPrice} onChange={e=>setMaxPrice(Number(e.target.value))}/></label>
    </div><div className="art-grid">{filtered.map(a => <ArtCard key={a.id} art={a}/>)}</div></main>;
}

function ArtworkDetail() {
  const { id } = useParams();
  const [art, setArt] = useState(null);
  const [artist,setArtist]=useState(null);
  const [buyOpen,setBuyOpen]=useState(false);
  const [buyer,setBuyer]=useState({name:'',email:'',phone:''});
  const [message,setMessage]=useState('');
  useEffect(() => { getData(`/artworks/${id}`).then(a=>{setArt(a);if(a?.artistId)getData(`/artists/${a.artistId}`).then(setArtist);}); }, [id]);
  if (!art) return <main className="page"><p>Loading artwork...</p></main>;
  const submitOrder=async(e)=>{
    e.preventDefault();
    const res=await fetch(API+'/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({artworkId:art.id,buyerName:buyer.name,buyerEmail:buyer.email,buyerPhone:buyer.phone})});
    if(res.ok){const data=await res.json();setMessage(`Purchase confirmed. Order ${data.orderCode}`);setArt({...art,status:'Sold'});setBuyOpen(false);}
    else {const data=await res.json();setMessage(data.error||'Unable to confirm purchase');}
  };
  return <main className="detail page">
    <div><img className="detail-main" src={art.imageUrl} alt={art.title}/><div className="detail-gallery"><img src={art.imageUrl} alt={`${art.title} detail`}/><img src="https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=700&q=85" alt="Gallery presentation"/></div></div>
    <div><p className="eyebrow">Artwork #{art.id}</p><h1>{art.title}</h1>
      {artist&&<Link className="artist-mini" to={`/artists/${artist.id}`}><img src={artist.profileImage} alt={artist.name}/><span><strong>{artist.name}</strong><small>{artist.location||'Independent Artist'}</small></span></Link>}
      {!artist&&<p className="detail-artist">by {art.artistName}</p>}
      <p>{art.description}</p><dl><div><dt>Category</dt><dd>{art.category}</dd></div><div><dt>Medium</dt><dd>{art.medium||'Mixed media'}</dd></div><div><dt>Dimensions</dt><dd>{art.dimensions||'Not specified'}</dd></div><div><dt>Status</dt><dd className={`status-inline ${art.status?.toLowerCase()}`}>{art.status}</dd></div></dl>
      {artist&&<p className="artist-location">Artist location: {artist.location||'India'}</p>}
      <strong className="detail-price">₹{Number(art.price).toLocaleString('en-IN')}</strong>
      {art.status === 'Available' && <button className="btn gold" onClick={()=>setBuyOpen(true)}>Buy Artwork</button>}
      {message&&<p className="success-message">{message}</p>}
    </div>
    {buyOpen&&<div className="modal-backdrop" onMouseDown={()=>setBuyOpen(false)}><form className="purchase-modal" onSubmit={submitOrder} onMouseDown={e=>e.stopPropagation()}>
      <p className="eyebrow">Confirm purchase</p><h2>{art.title}</h2>
      {artist&&<div className="purchase-artist"><img src={artist.profileImage} alt={artist.name}/><div><strong>{artist.name}</strong><p>{artist.location}</p></div></div>}
      <div className="order-summary"><span>Artwork price</span><strong>₹{Number(art.price).toLocaleString('en-IN')}</strong></div>
      <label>Buyer name<input required value={buyer.name} onChange={e=>setBuyer({...buyer,name:e.target.value})}/></label>
      <label>Email<input type="email" required value={buyer.email} onChange={e=>setBuyer({...buyer,email:e.target.value})}/></label>
      <label>Phone<input required value={buyer.phone} onChange={e=>setBuyer({...buyer,phone:e.target.value})}/></label>
      <button className="btn gold">Confirm Purchase</button><button type="button" className="text-button" onClick={()=>setBuyOpen(false)}>Cancel</button>
    </form></div>}
  </main>;
}

function Artists() {
  const [artists,setArtists]=useState([]);
  useEffect(()=>{getData('/artists',[]).then(setArtists)},[]);
  return <main className="page"><div className="page-head"><p className="eyebrow">Meet the makers</p><h1>Featured Artists</h1></div><div className="artist-grid">{artists.map(a=><article key={a.id}><img src={a.profileImage} alt={a.name}/><p className="eyebrow">{a.specialization}</p><h2>{a.name}</h2><p>{a.location}</p><p>{a.biography}</p><Link to={`/artists/${a.id}`}>View profile <ArrowRight size={15}/></Link></article>)}</div></main>;
}

function ArtistProfile(){
  const {id}=useParams();
  const [artist,setArtist]=useState(null);
  const [artworks,setArtworks]=useState([]);
  useEffect(()=>{getData(`/artists/${id}`).then(setArtist);getData(`/artworks`).then(all=>setArtworks((all||[]).filter(a=>String(a.artistId)==String(id)&&a.approvalStatus!=='Rejected')))},[id]);
  if(!artist)return <main className="page"><p>Loading artist profile...</p></main>;
  return <main className="page artist-profile">
    <section className="artist-profile-head"><img src={artist.profileImage} alt={artist.name}/><div><p className="eyebrow">{artist.specialization}</p><h1>{artist.name}</h1><p>{artist.location}</p><p>{artist.biography}</p><p><strong>{artist.yearsExperience||0} years</strong> · {artist.email}</p><button className="btn outline-dark" onClick={()=>window.location.href=`mailto:${artist.email}`}>Contact Artist</button></div></section>
    <div className="section-heading"><div><p className="eyebrow">Artist collection</p><h2>Published Artworks</h2></div></div><div className="art-grid">{artworks.map(a=><ArtCard key={a.id} art={a}/>)}</div>
  </main>;
}

function ArtistPortal(){
  const navigate=useNavigate();
  const stored=localStorage.getItem('atelier-artist');
  const [mode,setMode]=useState(stored?'dashboard':'login');
  const [session,setSession]=useState(stored?JSON.parse(stored):null);
  const [form,setForm]=useState({name:'',email:'',password:'',phone:'',profileImage:'',biography:'',specialization:'',location:'',yearsExperience:''});
  const [message,setMessage]=useState('');
  const [login,setLogin]=useState({email:'',password:''});
  const [profileArt,setProfileArt]=useState([]);
  const [upload,setUpload]=useState({title:'',description:'',category:'Contemporary',price:'',imageUrl:'',additionalImages:'',dimensions:'',medium:''});

  useEffect(()=>{
    if(session?.artistId)getData(`/artist/${session.artistId}/artworks`,[]).then(setProfileArt);
  },[session,mode]);

  const register=async(e)=>{
    e.preventDefault();
    const res=await fetch(API+'/artist/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)});
    const data=await res.json();
    if(res.ok)setMessage(`Registration submitted. Your account is awaiting approval. Artist ID: ${data.artistId}`);
    else setMessage(data.error||'Registration failed');
  };
  const loginSubmit=async(e)=>{
    e.preventDefault();
    const res=await fetch(API+'/artist/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(login)});
    const data=await res.json();
    if(res.ok){localStorage.setItem('atelier-artist',JSON.stringify(data));setSession(data);setMode('dashboard');setMessage('');}
    else setMessage(data.error||'Login failed');
  };
  const uploadArtwork=async(e)=>{
    e.preventDefault();
    const additional=upload.additionalImages?upload.additionalImages.split(',').map(s=>s.trim()).filter(Boolean):[];
    const res=await fetch(API+`/artist/${session.artistId}/artworks`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...upload,description:upload.description,additionalImages:additional})});
    if(res.ok){setMessage('Artwork submitted for administrator approval.');getData(`/artist/${session.artistId}/artworks`,[]).then(setProfileArt);setUpload({title:'',description:'',category:'Contemporary',price:'',imageUrl:'',additionalImages:'',dimensions:'',medium:''});}
  };
  const logout=()=>{localStorage.removeItem('atelier-artist');setSession(null);setMode('login');};
  if(mode==='dashboard'&&session)return <div className="artist-dashboard"><aside><span className="brand-mark">A</span><h3>{session.name}</h3><button onClick={()=>setMode('dashboard')}>Dashboard</button><button onClick={()=>setMode('profile')}>Edit Profile</button><button onClick={()=>setMode('upload')}>Upload Artwork</button><button onClick={logout}>Logout</button></aside><main>
    {mode==='dashboard'&&<><div className="admin-head"><div><p className="eyebrow">Artist Portal</p><h1>Welcome, {session.name}</h1></div></div><div className="stat-grid artist-stats">{[['Uploaded',profileArt.length],['Available',profileArt.filter(a=>a.status==='Available').length],['Sold',profileArt.filter(a=>a.status==='Sold').length],['Pending',profileArt.filter(a=>a.approvalStatus==='Pending').length]].map(([l,v])=><article key={l}><p>{l}</p><strong>{v}</strong></article>)}</div><div className="table-wrap"><table><thead><tr><th>Artwork</th><th>Category</th><th>Price</th><th>Status</th><th>Approval</th></tr></thead><tbody>{profileArt.map(a=><tr key={a.id}><td>{a.title}</td><td>{a.category}</td><td>₹{Number(a.price).toLocaleString('en-IN')}</td><td>{a.status}</td><td><span className="status-inline">{a.approvalStatus||'Approved'}</span></td></tr>)}</tbody></table></div></>}
    {mode==='profile'&&(
      <>
        <h1>Edit Profile</h1>
        <ArtistProfileEditor artistId={session.artistId} onSaved={()=>setMessage('Profile updated.')}/>
        {message&&<p className="success-message">{message}</p>}
      </>
    )}
    {mode==='upload'&&<><h1>Upload New Artwork</h1><form className="artist-form" onSubmit={uploadArtwork}><div className="form-grid"><label>Artwork name<input required value={upload.title} onChange={e=>setUpload({...upload,title:e.target.value})}/></label><label>Category<select value={upload.category} onChange={e=>setUpload({...upload,category:e.target.value})}><option>Abstract Art</option><option>Modern Paintings</option><option>Traditional Paintings</option><option>Landscape Art</option><option>Portrait Art</option><option>Digital Art</option><option>Sculptures</option><option>Contemporary Art</option></select></label><label>Price<input type="number" required value={upload.price} onChange={e=>setUpload({...upload,price:e.target.value})}/></label><label>Medium / material<input value={upload.medium} onChange={e=>setUpload({...upload,medium:e.target.value})}/></label><label>Dimensions<input value={upload.dimensions} onChange={e=>setUpload({...upload,dimensions:e.target.value})}/></label><label>Main artwork image URL<input required value={upload.imageUrl} onChange={e=>setUpload({...upload,imageUrl:e.target.value})}/></label></div><label>Description<textarea required value={upload.description} onChange={e=>setUpload({...upload,description:e.target.value})}/></label><label>Additional image URLs (comma separated)<textarea value={upload.additionalImages} onChange={e=>setUpload({...upload,additionalImages:e.target.value})}/></label><button className="btn gold">Submit for Approval</button>{message&&<p className="success-message">{message}</p>}</form></>}
  </main></div>;
  return <main className="artist-auth"><div className="artist-auth-copy"><p className="eyebrow">Artist Portal</p><h1>Share your work with the world.</h1><p>Create a profile, upload your collection and submit it for gallery approval.</p></div><div className="artist-auth-card">
    <div className="auth-tabs"><button className={mode==='login'?'active':''} onClick={()=>setMode('login')}>Login</button><button className={mode==='register'?'active':''} onClick={()=>setMode('register')}>Register</button></div>
    {mode==='login'?<form onSubmit={loginSubmit}><h2>Artist login</h2><label>Email<input type="email" required value={login.email} onChange={e=>setLogin({...login,email:e.target.value})}/></label><label>Password<input type="password" required value={login.password} onChange={e=>setLogin({...login,password:e.target.value})}/></label><button className="btn gold">Sign in</button></form>:<form onSubmit={register}><h2>Create artist account</h2><div className="form-grid"><label>Full name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Email<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Password<input type="password" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></label><label>Phone<input value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})}/></label><label>Profile photograph URL<input value={form.profileImage} onChange={e=>setForm({...form,profileImage:e.target.value})}/></label><label>Specialization<input value={form.specialization} onChange={e=>setForm({...form,specialization:e.target.value})}/></label><label>Location<input value={form.location} onChange={e=>setForm({...form,location:e.target.value})}/></label><label>Years of experience<input type="number" value={form.yearsExperience} onChange={e=>setForm({...form,yearsExperience:e.target.value})}/></label></div><label>Biography<textarea value={form.biography} onChange={e=>setForm({...form,biography:e.target.value})}/></label><button className="btn gold">Submit Registration</button></form>}
    {message&&<p className="success-message">{message}</p>}
  </div></main>;
}

function ArtistProfileEditor({artistId,onSaved}){
  const [form,setForm]=useState({name:'',profileImage:'',biography:'',specialization:'',location:'',yearsExperience:''});
  useEffect(()=>{getData(`/artists/${artistId}`).then(a=>a&&setForm({name:a.name||'',profileImage:a.profileImage||'',biography:a.biography||'',specialization:a.specialization||'',location:a.location||'',yearsExperience:a.yearsExperience||''}))},[artistId]);
  const save=async(e)=>{e.preventDefault();await fetch(API+`/artist/${artistId}/profile`,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)});onSaved();};
  return <form className="artist-form" onSubmit={save}><div className="form-grid"><label>Name<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label><label>Profile photo URL<input value={form.profileImage} onChange={e=>setForm({...form,profileImage:e.target.value})}/></label><label>Specialization<input value={form.specialization} onChange={e=>setForm({...form,specialization:e.target.value})}/></label><label>Location<input value={form.location} onChange={e=>setForm({...form,location:e.target.value})}/></label><label>Years of experience<input type="number" value={form.yearsExperience} onChange={e=>setForm({...form,yearsExperience:e.target.value})}/></label></div><label>Biography<textarea value={form.biography} onChange={e=>setForm({...form,biography:e.target.value})}/></label><button className="btn gold">Save Profile</button></form>;
}

function Exhibitions() {
  return <main className="page"><div className="page-head"><p className="eyebrow">On view</p><h1>Exhibitions</h1></div><article className="exhibition-list"><img src="https://images.unsplash.com/photo-1554907984-15263bfd63bd?auto=format&fit=crop&w=1000&q=85" alt="Forms of Tomorrow"/><div><p className="eyebrow">Upcoming · 12 Jan — 28 Feb</p><h2>Forms of Tomorrow</h2><p>The Main Gallery · Bengaluru</p><p>An immersive presentation of five artists redefining material, scale and visual language.</p></div></article></main>;
}

function About() {
  return <main className="page about"><p className="eyebrow">Our purpose</p><h1>Art opens conversations.</h1><p>Atelier is an independent gallery devoted to discovering meaningful contemporary work and creating lasting connections between artists and collectors.</p><img src="https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=1400&q=85" alt="Art gallery"/></main>;
}

function Admin() {
  const navigate = useNavigate();
  const [user,setUser] = useState('');
  const [password,setPassword] = useState('');
  const [error,setError] = useState('');
  const loginFix = async e => {
    e.preventDefault();
    try {
      const res = await fetch(API + '/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:user,password})});
      if (!res.ok) throw new Error('Invalid credentials');
      localStorage.setItem('atelier-admin','true');
      navigate('/admin/dashboard');
    } catch { setError('Invalid demo credentials'); }
  };
  return <main className="login-page"><form onSubmit={loginFix}><span className="brand-mark">A</span><p className="eyebrow">Administration</p><h1>Welcome back</h1><label>Username<input value={user} onChange={e=>setUser(e.target.value)} required/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></label>{error && <p className="form-error">{error}</p>}<button className="btn gold">Sign in</button><small>Demo: admin / admin123</small></form></main>;
}

function AdminLayout({children}) {
  const navigate=useNavigate();
  const logout=()=>{localStorage.removeItem('atelier-admin');navigate('/admin');};
  const items=[[LayoutDashboard,'Dashboard','/admin/dashboard'],[Palette,'Artworks','/admin/artworks'],[Users,'Artists','/admin/artists'],[CalendarDays,'Exhibitions','/admin/exhibitions'],[ShoppingBag,'Purchase Requests','/admin/sales'],[Binary,'BST Search','/admin/bst']];
  return <div className="admin-shell"><aside><Link className="admin-brand" to="/"><span className="brand-mark">A</span><strong>ATELIER</strong></Link><nav>{items.map(([Icon,label,path])=><Link key={path} to={path}><Icon size={18}/>{label}</Link>)}</nav><button onClick={logout}><LogOut size={18}/>Logout</button></aside><main className="admin-main">{children}</main></div>;
}

function Dashboard() {
  const [stats,setStats]=useState({artworks:4,artists:3,exhibitions:2,available:2,reserved:1,sold:1,revenue:0});
  useEffect(()=>{getData('/dashboard',stats).then(setStats)},[]);
  return <AdminLayout><div className="admin-head"><div><p className="eyebrow">Overview</p><h1>Dashboard</h1></div><button className="btn gold"><Plus size={16}/>Add Artwork</button></div><div className="stat-grid">{[['Total artworks',stats.artworks],['Available',stats.available],['Reserved',stats.reserved],['Sold',stats.sold],['Revenue','₹'+Number(stats.revenue||0).toLocaleString('en-IN')]].map(([l,v])=><article key={l}><p>{l}</p><strong>{v}</strong></article>)}</div><div className="dashboard-grid"><article><h2>Sales Overview</h2><div className="bar-chart">{[42,68,54,82,72,96].map((h,i)=><span style={{height:h+'%'}} key={i}/>)}</div></article><article><h2>Artwork Categories</h2><div className="donut"></div></article></div></AdminLayout>;
}

function AdminArtworks() {
  const [art,setArt]=useState(fallbackArt);
  useEffect(()=>{getData('/artworks',fallbackArt).then(setArt)},[]);
  return <AdminLayout><div className="admin-head"><div><p className="eyebrow">Collection</p><h1>Artwork Management</h1></div></div><div className="table-wrap"><table><thead><tr><th>ID</th><th>Artwork</th><th>Artist</th><th>Price</th><th>Status</th></tr></thead><tbody>{art.map(a=><tr key={a.id}><td>#{a.id}</td><td><strong>{a.title}</strong></td><td>{a.artistName}</td><td>₹{Number(a.price).toLocaleString('en-IN')}</td><td><span className={`status-inline ${a.status?.toLowerCase()}`}>{a.status}</span></td></tr>)}</tbody></table></div></AdminLayout>;
}

function AdminPlaceholder({title}) {
  return <AdminLayout><div className="admin-head"><div><p className="eyebrow">Management</p><h1>{title}</h1></div></div><div className="empty-state"><p>Manage {title.toLowerCase()} through the Java REST API.</p></div></AdminLayout>;
}

function AdminApprovals(){
  const [artists,setArtists]=useState([]);
  const [artworks,setArtworks]=useState([]);
  useEffect(()=>{
    getData('/admin/artists',[]).then(setArtists);
    getData('/admin/artworks',[]).then(setArtworks);
  },[]);
  const act=async(url)=>{await fetch(API+url,{method:'POST',headers:{'Content-Type':'application/json'}});getData('/admin/artists',[]).then(setArtists);getData('/admin/artworks',[]).then(setArtworks);};
  return <AdminLayout><div className="admin-head"><div><p className="eyebrow">Approvals</p><h1>Artist & Artwork Review</h1></div></div>
    <div className="approval-section"><h2>Artist Registrations</h2><div className="approval-grid">{artists.map(a=><article key={a.id}><img src={a.profileImage} alt={a.name}/><h3>{a.name}</h3><p>{a.specialization}</p><p>{a.location}</p><span className="status-inline">{a.accountStatus}</span><div className="approval-actions"><button onClick={()=>act(`/admin/artists/${a.id}/approve`)}>Approve</button><button onClick={()=>act(`/admin/artists/${a.id}/suspend`)}>Suspend</button></div></article>)}</div></div>
    <div className="approval-section"><h2>Artwork Approval</h2><div className="approval-grid">{artworks.filter(a=>a.approvalStatus==='Pending'||a.approvalStatus==='Rejected').map(a=><article key={a.id}><img src={a.imageUrl} alt={a.title}/><h3>{a.title}</h3><p>{a.artistName}</p><p>₹{Number(a.price).toLocaleString('en-IN')}</p><span className="status-inline">{a.approvalStatus}</span><div className="approval-actions"><button onClick={()=>act(`/admin/artworks/${a.id}/approve`)}>Approve</button><button onClick={()=>act(`/admin/artworks/${a.id}/reject`)}>Reject</button></div></article>)}</div></div>
  </AdminLayout>;
}

function AdminOrders(){
  const [orders,setOrders]=useState([]);
  useEffect(()=>{getData('/admin/orders',[]).then(setOrders)},[]);
  return <AdminLayout><div className="admin-head"><div><p className="eyebrow">Commerce</p><h1>Purchase Requests & Sales</h1></div></div><div className="table-wrap"><table><thead><tr><th>Order</th><th>Artwork</th><th>Customer</th><th>Contact</th><th>Amount</th><th>Status</th></tr></thead><tbody>{orders.map(o=><tr key={o.id}><td>{o.orderCode}</td><td>{o.artworkTitle}</td><td>{o.buyerName}</td><td>{o.buyerEmail}<br/>{o.buyerPhone}</td><td>₹{Number(o.totalAmount).toLocaleString('en-IN')}</td><td>{o.orderStatus}</td></tr>)}</tbody></table></div></AdminLayout>;
}

function BSTPage() {
  const [id,setId]=useState('');
  const [result,setResult]=useState(null);
  const [traversal,setTraversal]=useState([]);
  const search=async()=>{const data=await getData(`/bst/search/${id}`);setResult(data);};
  const loadTraversal=async type=>{const data=await getData(`/bst/traversal/${type}`,[]);setTraversal(Array.isArray(data)?data:[])};
  return <AdminLayout><div className="admin-head"><div><p className="eyebrow">Data Structures</p><h1>Binary Search Tree</h1></div></div><div className="bst-tools"><label>Artwork ID<input value={id} onChange={e=>setId(e.target.value)} placeholder="101"/></label><button className="btn gold" onClick={search}>Search BST</button><button onClick={()=>loadTraversal('inorder')}>Inorder</button><button onClick={()=>loadTraversal('preorder')}>Preorder</button><button onClick={()=>loadTraversal('postorder')}>Postorder</button></div>{result&&<div className="result-card"><h2>{result.found?result.artwork.title:'Artwork not found'}</h2>{result.found&&<p>#{result.artwork.id} · {result.artwork.artistName} · {result.artwork.status}</p>}<p>Search path: {result.path?.join(' → ')||'No path'}</p></div>}{traversal.length>0&&<p className="traversal">Traversal: {traversal.join(', ')}</p>}<div className="bst-note"><strong>How it works</strong><p>The manually implemented Java BST uses Artwork ID as the key for insertion, deletion and efficient search.</p></div></AdminLayout>;
}

export default function App() {
  return <><Routes>
    <Route path="/" element={<><Header/><Home/><Footer/></>}/>
    <Route path="/artworks" element={<><Header/><Artworks/><Footer/></>}/>
    <Route path="/artworks/:id" element={<><Header/><ArtworkDetail/><Footer/></>}/>
    <Route path="/artists" element={<><Header/><Artists/><Footer/></>}/>
    <Route path="/artists/:id" element={<><Header/><ArtistProfile/><Footer/></>}/>
    <Route path="/artist-portal" element={<><Header/><ArtistPortal/><Footer/></>}/>
    <Route path="/exhibitions" element={<><Header/><Exhibitions/><Footer/></>}/>
    <Route path="/about" element={<><Header/><About/><Footer/></>}/>
    <Route path="/admin" element={<Admin/>}/>
    <Route path="/admin/dashboard" element={<Dashboard/>}/>
    <Route path="/admin/artworks" element={<AdminArtworks/>}/>
    <Route path="/admin/artists" element={<AdminApprovals/>}/>
    <Route path="/admin/exhibitions" element={<AdminPlaceholder title="Exhibition Management"/>}/>
    <Route path="/admin/sales" element={<AdminOrders/>}/>
    <Route path="/admin/bst" element={<BSTPage/>}/>
  </Routes></>;
}
