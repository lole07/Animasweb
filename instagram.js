// Publicaciones de @camino_animas (vía Behold). Se actualizan solas.
(function(){
var URL_FEED="https://feeds.behold.so/PVXndQ3NPPZRvXxJpk2Q";
var PERFIL="https://www.instagram.com/camino_animas/";
var box=document.getElementById("ig");if(!box)return;
var max=+box.dataset.max||6,posts=null,fallo=false;
var st=document.createElement("style");
st.textContent=".ig-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:1.2rem;margin:1.5rem 0}.ig-card{display:flex;flex-direction:column;border:1px solid var(--line);background:#12080f;color:inherit;text-decoration:none;transition:transform .2s,border-color .2s}.ig-card:hover,.ig-card:focus{transform:translateY(-4px);border-color:var(--red)}.ig-card img{display:block;width:100%;aspect-ratio:1;object-fit:cover}.ig-card div{padding:1rem}.ig-card time{font:1.1rem 'VT323',monospace;color:var(--amber)}.ig-card p{display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden;line-height:1.6;margin:.4rem 0;white-space:pre-line}.ig-card span{color:var(--amber);font:1.15rem 'VT323',monospace}";
document.head.appendChild(st);
function ingles(){if(/^\/en\//.test(location.pathname)||location.pathname.indexOf("/en/")>-1)return true;
  if(document.getElementById("lg")){try{return localStorage.getItem("lang-animas")==="en"}catch(e){}}return false}
function el(t,p,x){var e=document.createElement(t);if(x)e.textContent=x;p.appendChild(e);return e}
function pintar(){var en=ingles();box.textContent="";
  if(fallo||(posts&&!posts.length)){var a=el("a",box,en?"See our posts on Instagram":"Mira nuestras publicaciones en Instagram");a.href=PERFIL;a.target="_blank";a.rel="noopener";a.className="btn alt";return}
  if(!posts){el("p",box,en?"Loading posts…":"Cargando publicaciones…");return}
  var g=el("div",box);g.className="ig-grid";
  posts.slice(0,max).forEach(function(p){
    var a=el("a",g);a.className="ig-card";a.href=p.permalink;a.target="_blank";a.rel="noopener";
    var texto=(p.prunedCaption||p.caption||"").trim();
    var i=el("img",a);i.loading="lazy";i.src=(p.sizes&&p.sizes.medium&&p.sizes.medium.mediaUrl)||p.thumbnailUrl||p.mediaUrl;i.alt=texto.slice(0,90)||"Publicación de El Camino de las Ánimas";
    var d=el("div",a);
    el("time",d,new Date(p.timestamp.replace("+0000","Z")).toLocaleDateString(en?"en":"es",{day:"numeric",month:"long",year:"numeric"}));
    if(texto)el("p",d,texto);
    el("span",d,en?"View on Instagram ↗":"Ver en Instagram ↗")})}
function cargar(){pintar();fetch(URL_FEED).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){posts=d.posts||[];pintar()}).catch(function(){fallo=true;pintar()})}
// Solo se pide el feed cuando la sección está por verse (cuida las vistas del plan gratis)
if("IntersectionObserver" in window){var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){o.disconnect();cargar()}},{rootMargin:"300px"});o.observe(box)}else cargar();
var b=document.getElementById("lg");if(b)b.addEventListener("click",function(){setTimeout(function(){if(posts||fallo)pintar()},60)});
})();
