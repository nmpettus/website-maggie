import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
const oldSections: Record<string,string> = { games:'/games', activities:'/free-downloads', maggie:'/characters#maggie', contact:'/contact', write:'/contact', projects:'/parents-teachers', kids:'/parents-teachers', videos:'/videos' };
export default function RouteScroll() {
 const location=useLocation(); const navigate=useNavigate();
 useEffect(()=>{
   const id=location.hash.slice(1);
   if(location.pathname==='/' && oldSections[id]) { navigate(oldSections[id],{replace:true}); return; }
   window.scrollTo({top:0,left:0,behavior:'instant'});
   if(id) { const timer=setTimeout(()=>document.getElementById(id)?.scrollIntoView({behavior:'instant',block:'start'}),100); return ()=>clearTimeout(timer); }
 },[location.pathname,location.hash,navigate]);
 return null;
}
