import Link from 'next/link';
import { Compass, Heart, House } from 'lucide-react';
export default function Navbar({active}:{active:'home'|'discover'|'matches'}) {
 const links=[{href:'/',label:'Home',key:'home',Icon:House},{href:'/discover',label:'Discover',key:'discover',Icon:Compass},{href:'/matches',label:'Matches',key:'matches',Icon:Heart}] as const;
 return <><header className="topbar"><Link href="/" className="brand" style={{textDecoration:'none',color:'inherit'}}>coy<span>.</span></Link><nav className="navlinks">{links.map(({href,label,key})=><Link key={key} href={href} className={`navlink ${active===key?'active':''}`}>{label}</Link>)}</nav><div style={{fontSize:12,color:'#928893'}}>A little more connection <span style={{color:'#ec5b83'}}>♥</span></div></header><nav className="bottom-nav">{links.map(({href,label,key,Icon})=><Link key={key} href={href} className={active===key?'active':''}><Icon size={21}/><span>{label}</span></Link>)}</nav></>;
}
