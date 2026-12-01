
// ===== CONTENT =====
const U=(src,w=800)=>{
  // If it's already a full URL (http/https or starts with // or /), use it as-is
  if(/^(https?:)?\/\//.test(src) || src.startsWith('/')) return src;
  // Otherwise treat it as an Unsplash photo ID
  return `https://images.unsplash.com/photo-${src}?w=${w}&q=80&auto=format&fit=crop`;
};
const gallery=[
 ['https://trial-phase.vercel.app/_next/image?url=%2Fimages%2Fhome%2Fgirls-school-outreach.jpeg&w=640&q=75','Distributing Sanitary Towels To Female Students','rl'],
 ['https://trial-phase.vercel.app/_next/image?url=%2Fimages%2Fhome%2Fyouth-mentorship-session.jpeg&w=1200&q=75','Sharing Moments with students','ru'],
  ['https://res.cloudinary.com/dvob5n3ls/image/upload/v1795517363/WhatsApp_Image_2026-11-24_at_04.45.49_1_hydxqj.jpg','Tree Planting Sessions','ru'],
  ['https://res.cloudinary.com/dvob5n3ls/image/upload/v1795517350/WhatsApp_Image_2026-11-24_at_04.45.50_mjnhdz.jpg','Engaging students in tree planting activities','ru'],
  ['https://res.cloudinary.com/dvob5n3ls/image/upload/v1795517316/WhatsApp_Image_2026-11-24_at_04.45.50_2_qnfhmp.jpg','Chake Family Participating in planting trees','ru'],
  ['https://res.cloudinary.com/dvob5n3ls/image/upload/v1795517290/WhatsApp_Image_2026-11-24_at_04.45.51_1_zcs0wf.jpg','Chake distributing happiness amongst children','ru'],
  ['https://res.cloudinary.com/dvob5n3ls/image/upload/v1795517304/WhatsApp_Image_2026-11-24_at_04.45.51_gbhtub.jpg','','ru'],
 ['https://trial-phase.vercel.app/_next/image?url=%2Fimages%2Fhome%2Fskills-development-overview.jpeg&w=1200&q=75','','rr']];


const projects=[
    ['https://th.bing.com/th/id/OIP.CQtZ-dz99xTidHe6cRxUtgAAAA?w=239&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3','Green Future Initiative','Climate','Tree planting, climate education and sustainable agriculture for a greener tomorrow.'],
 ['https://th.bing.com/th/id/OIP.BwaE9HYLRri8wSk3rBNuqQHaD4?w=292&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3','Smart Mushroom Cultivation','Livelihoods','Teaching youth and women mushroom farming for nutrition and income.'],
 ['https://th.bing.com/th/id/OIP.Rl-NoMedhzvXyAGiqzzKYAHaFj?w=221&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3','Lake Circular Green Project','Environment','Protecting Lake Victoria through waste management, recycling and circular economy practices.'],
 ['https://th.bing.com/th/id/OIP.xFxhs1dRlIizbM__rWBCxwHaEK?w=300&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3','Teenage Pregnancy Awareness','Health','Community campaigns and safe spaces to prevent teenage pregnancy and early marriage.'],
 ['https://th.bing.com/th/id/OIP.zpD3oM6WKHDWKC_htjGWWgHaGS?w=193&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3','Waste to Wealth Project','Enterprise','Turning waste into products and income for young people and women.']];
const tests=[
 ['"Am a climate action advocate,Botanist and IP and Technology transfer officer at Rongo University.Chake helps me champion climate-smart agriculture,gender equality,STEM,Innovation ant technology transfer with a strong commitment to empowering women and youths and driving sustainable community development"','Dr. Caren Adhiambo Otieno.','Sponsor, Homabay','https://res.cloudinary.com/dvob5n3ls/image/upload/v1795516621/WhatsApp_Image_2026-11-24_at_00.55.59_2_tdykhq.jpg'],
   ['"Welcome to Change Ambassadors Kenya.Karibu. We started in 2018 in Homa Bay County, a small group of young people who were tired of watching our peers and sisters lose their futures too early. Teenage pregnancy, early marriage, and a lack of real opportunities were not just statistics to us. They were the stories of girls we knew and young people we grew up alongside.So we began with what we had: honest conversations about reproductive health, a willingness to mentor, and the belief that young people and women can define and go beyond their own limits when someone makes space for them.
Since then, our work has grown. As a planner by training, I have seen how closely a community's health, its livelihoods and its environment are linked. That is why we now plant trees, clean our town, teach waste management and promote climate-smart livelihoods alongside our health and advocacy work.CHAKE belongs to all of us. Whether you are a young person looking for guidance, a school, a partner, a volunteer, or simply curious, you are welcome here. Come and walk with us."','Elizabeth Achieng Odero.','Founding Director, CHAKE','https://res.cloudinary.com/dvob5n3ls/image/upload/v1795516579/WhatsApp_Image_2026-11-24_at_00.56.00_2_puhttx.jpg'],
 ['"The CHAKE sessions opened conversations in our school that nobody dared to start."','Dr. Karen Otieno','Sponsor','https://res.cloudinary.com/dvob5n3ls/image/upload/v1795516594/WhatsApp_Image_2026-11-24_at_00.56.00_1_jaqfqf.jpg']];
 
const team=[
 ['Founding Director','Elizabeth Achieng Odero','https://res.cloudinary.com/dvob5n3ls/image/upload/v1795516579/WhatsApp_Image_2026-11-24_at_00.56.00_2_puhttx.jpg'],
 ['Project Manager','Dr. Henric Ibsen','https://res.cloudinary.com/dvob5n3ls/image/upload/v1795516607/WhatsApp_Image_2026-11-24_at_00.56.00_znh2pi.jpg'],
 ['Secretary','Paskalia Akinyi','https://res.cloudinary.com/dvob5n3ls/image/upload/v1795516648/WhatsApp_Image_2026-11-24_at_00.55.59_isvvwr.jpg'],
 ['Medical Doctor','Dr. Noel Curt Odero','https://res.cloudinary.com/dvob5n3ls/image/upload/v1795516663/WhatsApp_Image_2026-11-24_at_00.55.58_2_hcmxf3.jpg'],
 ['Assistant Secretary','Solet Amondi Saoke','https://res.cloudinary.com/dvob5n3ls/image/upload/v1795516634/WhatsApp_Image_2026-11-24_at_00.55.59_1_a9jrox.jpg'],
 ['Assistant Youth Coordinator','Maryann Otieno','https://res.cloudinary.com/dvob5n3ls/image/upload/v1795516676/WhatsApp_Image_2026-11-24_at_00.55.58_1_euaawy.jpg'],

 ['Youth Coordinator','Isaac Owuor','https://res.cloudinary.com/dvob5n3ls/image/upload/v1795516689/WhatsApp_Image_2026-11-24_at_00.55.58_vpwyxo.jpg']];
 ['Sponsor','Dr. Frida Adhiambo Okeyo Phd','https://res.cloudinary.com/dvob5n3ls/image/upload/v1795516548/WhatsApp_Image_2026-11-24_at_02.23.02_2_f9abk0.jpg'],
 ['Sponsor','Dr. Karen Otieno Phd','https://res.cloudinary.com/dvob5n3ls/image/upload/v1795516594/WhatsApp_Image_2026-11-24_at_00.56.00_1_jaqfqf.jpg'],
 ['Sponsor','Dr. Caren Adhiambo Otieno Phd','https://res.cloudinary.com/dvob5n3ls/image/upload/v1795516621/WhatsApp_Image_2026-11-24_at_00.55.59_2_tdykhq.jpg'],



// ===== PARTNERS: Add your partner names and image links here =====
// Each entry: [Partner Name, Image URL]
const partners=[
 ['Rongo University','data:image/webp;base64,UklGRqYEAABXRUJQVlA4IJoEAAAQFQCdASpkAGQAPp1MoUulpCMhppgI0LATiWUA1iizx4D+xRnH22L7mF88ye6N/DvvP+DKa0tivRtQJUd8Y6BXO49Kewb0kvRpWw/UxMb6LvXmsn1DGVwJXFoWFHGb1jVNa46ADxVHrBN8ASBXf+gCeSEnRMuAOZOsEk2ZbMZPz4ApIxMaWNOZdcZiRWlK5L6JAQAOxjf14g5bIPb/l7PLjBaVuj+1Dt3tZvvgeq8jTGAA/vxKAAAQzHnbRcPsS6pQCb7dnsiUUhhsADzQaHdY/eLoHjrOLBiIj8ACURVEVNtFdhp5cx1f/Z391vYmIp+0mZQ6DwP0i9cZZvG6qFwE1+Ek4bmNaGrnCafPYgDwNC+9nTKrtJ49+stKrWsLCrwv5s84ifyEDuRQ+wV3oHf94l8N7VPp/WBIo7jwuyLxNJEq5GQbLaZcUlI7BFeGK3orEIKjxPGPi97NM9bxjoHpa+9SRdNML2UVr1MpsmkIdsT+EeQpsjXto5zFGDEXYHLJlrnkWMAR1D3zuR3fisphz+MFh4n9YXJWqO08/nT6RfJoN+QaQdtcqIo+7QFzrC1d9aXNuWpwPC+IHpTFs1B1kHGzLac08YShxfx8yST8PkI9Ln5Eqd1dWn/btGE7gwXb7ZdRo4CdZaXYvcnO+N61BbYMSsSNGxDpm3Gat17/7mR9cd7cUI1hXAuuKQ+b/rwTRnfNLiCNdL0PGW9GtvwHn5rxELJ60CKVo45XL2cLgyIbtjncdj5p4HsnXq8yUWMCDOivGtwMyllWgBImrMKwdFD24OdTTdU/Kt0ok/krTeFJ4dlhlKzdT9zojnNw4Eomt5bZ85HJibWOf8TRXEb4H+WfuTo9oN5PG7JUb1srBXC1saXfEb70n/XVXR+8Fh3SDlaDIUBA16nJ5CK4hzduk162ko/5en7rGedCb6zoHTcBZtYhjorBAiLb+QHlps3uEFjuOLH8b+LQbSilM3Mq6vMLDbxE8NKW7te303jXchXo8xij/2BR8reJEKa6CqQdk/ZNkn0WuNx2dWisVv7g/34DRgN2kkA7JFPTHaVH1ABGD4Xibh4VovbDXtJR13+y75uEQVp5LlDF6jNE7AFU3r4JD8kAmqwMhv/FNTbVcmrvNPwzzu9ACyI36VIPKSe7RVySdhKOYXjjp/etQ34VpfCCi9vyXp0wlci/E/zl3xX92Uoc3aYs+ZU/e5cY/CORCWKHcJ7z1QmUHN3+8td/ZkJs2d37s6kAAc2urjwj7NDG8ACEseh+wq0NhJ4phGSbaAe1lJSQF9Cghau6sVGXbU2drpsn2Wi3Ex59ZGcBLmkmG62U/rSeDIjUbdPtoXJTLesMVq/qDBpYvVBWtRpr8+LQqBH2s/GCdBY1ffGb604YhkRHImKzBamIABNKEWxRgbo98+Ht3cb2cSFbdVKlR9qMv8zc1YJYROG1t99gT5RRQLXKD/WPZVakEBofhxMsxnhCEkAGrwAsca1cQwtDnLCtU7CE9xNbcPF/HH85YocVLC57zvirFpqRKIE+b36XdtV+QpLNaFyRtJQMEHSce58jmmoAAAAAAA=='],
 ['Homa Bay County','https://www.bing.com/th/id/OIP.rV-1ifKjbGtQ58zFT4lmdAHaHa?w=193&h=193&c=8&rs=1&qlt=90&o=6&dpr=1.5&pid=ImgAns&rm=2'],
  ['Angaza Hope Initiative','https://res.cloudinary.com/dvob5n3ls/image/upload/v1796151935/WhatsApp_Image_2026-12-01_at_13.01.57_ck7pbt.jpg'],
  ['Kilimo Bila Stress','https://res.cloudinary.com/dvob5n3ls/image/upload/v1795516967/WhatsApp_Image_2026-11-23_at_10.48.12_kt3deu.jpg']
];

const $=s=>document.querySelector(s);
$('#gal').innerHTML=gallery.map((g,i)=>`<div class="card ${g[2]} d${i+1}"><div class="gi"><img loading="lazy" src="${U(g[0])}" alt="${g[1]}"></div><div class="cap">${g[1]}</div></div>`).join('');
$('#proj').innerHTML=projects.map((p,i)=>`<div class="card rl d${i+1}"><div class="pi"><img loading="lazy" src="${U(p[0],600)}" alt="${p[1]}"></div><div class="pf"><span class="tag">${p[2]}</span><h4>${p[1]}</h4><p>${p[3]}</p></div></div>`).join('');
$('#tst').innerHTML=tests.map((t,i)=>`<div class="card tc ${['rl','ru','rr'][i]} d${i+2}"><div class="stars">★★★★★</div><q class="testimonial">${t[0]}</q><div class="au"><div class="av"><img loading="lazy" src="${U(t[3],200)}" alt="${t[1]}"></div><div><strong>${t[1]}</strong><span>${t[2]}</span></div></div></div>`).join('');
$('#tm').innerHTML=team.map((t,i)=>`<div class="card tm ${i%2?'rr':'rl'} d${i+1}"><div class="tp"><img loading="lazy" src="${U(t[2],300)}" alt="${t[0]}"></div><h4>${t[1]}</h4><p>${t[0]}</p></div>`).join('');
$('#pt').innerHTML=partners.map((p,i)=>`<div class="card lg ${i%2?'rr':'rl'} d${(i%3)+1}"><div class="p-avatar"><img loading="lazy" src="${p[1]}" alt="${p[0]}"></div><div class="p-name">${p[0]}</div></div>`).join('');

// scroll reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('v');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rl,.rr,.ru').forEach(el=>io.observe(el));

// count-up stats
const so=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;so.unobserve(e.target);
 const n=+e.target.dataset.n,s=e.target.dataset.s||'',t0=performance.now();
 const f=t=>{const k=Math.min((t-t0)/1400,1);e.target.textContent=Math.round(n*(1-Math.pow(1-k,3)))+(k===1?s:'');if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}),{threshold:.6});
document.querySelectorAll('[data-n]').forEach(el=>so.observe(el));

// ===== PROJECT AUTO-SCROLL EVERY 5 SECONDS =====
(function projectAutoScroll(){
  const el = document.getElementById('proj');
  if(!el) return;
  const cards = el.querySelectorAll('.card');
  if(!cards.length) return;
  let currentIndex = 0;
  let paused = false;
  let timer = null;

  function scrollToCard(index){
    if(index >= cards.length) index = 0;
    if(index < 0) index = cards.length - 1;
    currentIndex = index;
    const card = cards[index];
    if(card){
      el.scrollTo({ left: card.offsetLeft - 4, behavior: 'smooth' });
    }
  }

  function nextCard(){
    if(!paused){
      scrollToCard(currentIndex + 1);
    }
  }

  timer = setInterval(nextCard, 5000);

  el.addEventListener('mouseenter', ()=> paused = true);
  el.addEventListener('mouseleave', ()=> paused = false);

  el.addEventListener('touchstart', ()=> paused = true, {passive:true});
  el.addEventListener('touchend', ()=>{
    setTimeout(()=> paused = false, 8000);
  }, {passive:true});

  el.addEventListener('wheel', ()=>{
    paused = true;
    clearTimeout(el._resumeT);
    el._resumeT = setTimeout(()=> paused = false, 8000);
  }, {passive:true});

  el.addEventListener('scroll', ()=>{
    if(paused){
      const scrollLeft = el.scrollLeft;
      cards.forEach((card, i)=>{
        if(Math.abs(card.offsetLeft - 4 - scrollLeft) < 40) currentIndex = i;
      });
    }
  }, {passive:true});
})();

// scroller arrows
document.querySelectorAll('[data-sc]').forEach(b=>b.onclick=()=>$('#proj').scrollBy({left:b.dataset.sc*340,behavior:'smooth'}));

// ===== MOBILE SIDEBAR (only for small screens) =====
const hamburger = document.getElementById('hamburgerBtn');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('sidebarOverlay');
const closeSidebar = document.getElementById('closeSidebar');

function openSidebar(){
  sidebar.classList.add('open');
  overlay.classList.add('on');
  document.body.style.overflow = 'hidden';
}
function closeSidebarFn(){
  sidebar.classList.remove('open');
  overlay.classList.remove('on');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', openSidebar);
closeSidebar.addEventListener('click', closeSidebarFn);
overlay.addEventListener('click', closeSidebarFn);
document.addEventListener('keydown', e=>{
  if(e.key === 'Escape' && sidebar.classList.contains('open')) closeSidebarFn();
});

// ===== DONATE MODAL =====
const ov=$('#ov'),open=e=>{e.preventDefault();ov.classList.add('on')},close=()=>ov.classList.remove('on');
document.querySelectorAll('[data-donate]').forEach(b=>b.addEventListener('click',open));
$('#cl').onclick=close;ov.onclick=e=>{if(e.target===ov)close()};document.onkeydown=e=>{if(e.key==='Escape')close()};
document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=()=>{
 (navigator.clipboard?navigator.clipboard.writeText(b.dataset.copy):Promise.reject()).catch(()=>{}).finally(()=>{const t=$('#ts');t.textContent='Number copied: '+b.dataset.copy;t.classList.add('s');setTimeout(()=>t.classList.remove('s'),2000)})});
