// src/components/ui/Press.tsx
import { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import press1 from "../press-images/guad1.png";
import press2 from "../press-images/guad8.png";
import press3 from "../press-images/guad3.png";
import press4 from "../press-images/guad4.png";
import press5 from "../press-images/guad5.png";
import press6 from "../press-images/guad6.png";
import press7 from "../press-images/guad7.png";
import press8 from "../press-images/guad8.png";
import press9 from "../press-images/guad9.png";
import press10 from "../press-images/guad10.png";
import press11 from "../press-images/guad11.png";
import press12 from "../press-images/guad12.png";
import press13 from "../press-images/guad13.png";
import press14 from "../press-images/guad14.png";
import camera from "../press-images/camera.jpg";


export default function Press() {
  useEffect(() => {
    // load ionicons once (for the nav arrows)
    const already = document.querySelector('script[src*="ionicons"]');
    let s1: HTMLScriptElement | null = null;
    let s2: HTMLScriptElement | null = null;
    if (!already) {
      s1 = document.createElement("script");
      s1.type = "module";
      s1.src =
        "https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.esm.js";
      document.head.appendChild(s1);

      s2 = document.createElement("script");
      s2.noModule = true;
      s2.src = "https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.js";
      document.head.appendChild(s2);
    }

    // ===== tilt / glow effect for .box (same behavior as your JS)
    const boxes = Array.from(document.querySelectorAll<HTMLElement>(".box"));
    const activeMoves = new Map<HTMLElement, (e: MouseEvent) => void>();

    const makeHandler =
      (el: HTMLElement, b: DOMRect) => (e: MouseEvent) => {
        const cx = e.clientX - b.x - b.width / 2;
        const cy = e.clientY - b.y - b.height / 2;
        const d = Math.hypot(cx, cy);
        el.style.transform = `scale3d(1.07,1.07,1.07) rotate3d(${cy / 100}, ${-cx / 100}, 0, ${
          Math.log(d) * 2
        }deg)`;
        const glow = el.querySelector<HTMLElement>(".glow");
        if (glow) {
          glow.style.backgroundImage = `radial-gradient(circle at ${
            cx * 2 + b.width / 2
          }px ${cy * 2 + b.height / 2}px, #6d6c6c02, #0000000f)`;
        }
      };

    const onEnter = (el: HTMLElement) => () => {
      const b = el.getBoundingClientRect();
      const handler = makeHandler(el, b);
      activeMoves.set(el, handler);
      document.addEventListener("mousemove", handler);
    };
    const onLeave = (el: HTMLElement) => () => {
      const h = activeMoves.get(el);
      if (h) document.removeEventListener("mousemove", h);
      activeMoves.delete(el);
      el.style.transform = "";
      (el.style as any).background = "";
    };

    boxes.forEach((el) => {
      el.addEventListener("mouseenter", onEnter(el));
      el.addEventListener("mouseleave", onLeave(el));
      (el as any).__enter = onEnter(el);
      (el as any).__leave = onLeave(el);
    });

    // (carousel handlers are no-ops here unless you add the sliders)
    const activate = (e: MouseEvent) => {
      const slider = document.querySelector(".slider");
      if (!slider) return;
      const items = slider.querySelectorAll(".item");
      const t = e.target as Element;
      if (t.matches(".next") && items.length) slider.append(items[0]);
      if (t.matches(".prev") && items.length)
        slider.prepend(items[items.length - 1]);
    };
    const activatetwo = (e: MouseEvent) => {
      const slidertwo = document.querySelector(".slidertwo");
      if (!slidertwo) return;
      const items = slidertwo.querySelectorAll(".itemtwo");
      const t = e.target as Element;
      if (t.matches(".nexttwo") && items.length) slidertwo.append(items[0]);
      if (t.matches(".prevtwo") && items.length)
        slidertwo.prepend(items[items.length - 1]);
    };
    document.addEventListener("click", activate);
    document.addEventListener("click", activatetwo);

    return () => {
      boxes.forEach((el) => {
        el.removeEventListener("mouseenter", (el as any).__enter);
        el.removeEventListener("mouseleave", (el as any).__leave);
      });
      activeMoves.forEach((h) => document.removeEventListener("mousemove", h));
      document.removeEventListener("click", activate);
      document.removeEventListener("click", activatetwo);
      if (s1) document.head.removeChild(s1);
      if (s2) document.head.removeChild(s2);
    };
  }, []);

  return (
    <>
      

      {/* HERO */}
      <div className="relative bg-black min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background image with overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
          style={{
            backgroundImage: `url(${camera})`
          }}
        />
        <div className="absolute inset-0 bg-black/80" />
        
        {/* Content */}
        <div className="relative z-10 text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-white font-heading font-header">
            Press &amp; Events
          </h1>
        </div>
      </div>

      {/* Content section with black background */}
      <div className="bg-black">
        {/* PRESS GRID */}
        <div className="site__wrapper">
        {cards.map((c, i) => (
          <div className="grid" key={i}>
            <div className="card">
              <div className="card__image">
                <img src={c.img} alt="" />
                <div className="card__overlay">
                  <div className="card__overlay-content">
                    <a href={c.href} className="card__title">
                      {c.title}
                    </a>
                    <ul className="card__meta card__meta--last">
                      <li>
                        <a href="#0">{c.source}</a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
        </div>
      </div>

      {/* NAV (season two stub) */}
      {/* <nav className="navtwo" aria-label="carousel-controls">
        <i className="btn prevtwo" data-icon="arrow-back-outline"></i>
        <i className="btn nexttwo" data-icon="arrow-forward-outline"></i>
      </nav> */}

      {/* INLINE CSS (flattened so it’s valid in plain CSS) */}
      <style>{css}</style>
    </>
  );
}

const cards = [
  {
    img: press1,
    href: "https://www.bizjournals.com/austin/news/2017/09/18/in-craze-surrounding-hyperloop-austin-team-stands.html",
    title:
      '"In craze surrounding hyperloop, Austin team stands out for cutting-edge tech"',
    source: "Austin Business Journal",
  },
  {
    img: press11,
    href: "https://thedailytexan.com/2017/09/01/ut-engineering-team-earns-hyperloop-innovation-award/",
    title: '"UT Engineering Team earns Hyperloop Innovation Award"',
    source: "The Daily Texan",
  },
  {
    img: press7,
    href: "https://www.siliconhillsnews.com/2017/08/25/texas-guadaloop-and-512-hyperloop-compete-this-weekend-at-spacex-hyperloop-competition-ii/",
    title:
      '"Texas Guadaloop and 512 Hyperloop Compete this Weekend at SpaceX Hyperloop Competition II"',
    source: "Silicon Hill News",
  },
  {
    img: press4,
    href: "https://www.austinchronicle.com/daily/screens/2017-08-03/2015912/",
    title: '"STUDENT RESEARCHERS TEST NEW "AIR" TRANSPORTATION"',
    source: "The Austin Chronicle",
  },
  {
    img: press6,
    href: "https://www.bizjournals.com/austin/news/2017/04/06/nasa-to-austin-entrepreneurs-take-our-technology.html",
    title: '"NASA TO AUSTIN ENTREPRENEURS: TAKE OUR TECHNOLOGY, PLEASE!"',
    source: "Austin Business Journal 2017",
  },
  {
    img: press5,
    href: "https://www.kxan.com/news/texas-considered-for-hyperloop-route-as-austin-team-wins-spacex-innovation-award/",
    title:
      '"Texas considered for Hyperloop route as Austin team wins SpaceX innovation award"',
    source: "CBS News",
  },
  {
    img: press3,
    href: "https://www.kut.org/texas/2017-08-23/could-hyperloop-end-traffic-gridlock-two-texas-teams-are-competing-to-find-out",
    title:
      '"Could Hyperloop End Traffic Gridlock? Two Texas Teams Are Competing To Find Out"',
    source: "KUT 90.5",
  },
  {
    img: press8,
    href: "https://www.youtube.com/watch?v=BL4aeNDxDTM",
    title: '"HYPERLOOP | ALCALDE | TEXAS EXES"',
    source: "ALCALDE",
  },
  {
    img: press1,
    href: "https://www.kxan.com/news/texas-considered-for-hyperloop-route-as-austin-team-wins-spacex-innovation-award/",
    title: '"TEXAS HYPERLOOP ROUTE REVEALED"',
    source: "KXAN",
  },
  {
    img: press10,
    href: "https://thedailytexan.com/2016/05/06/student-entrepreneurs-pitch-startups-to-austin-investors/",
    title: '"STUDENT ENTREPRENEURS PITCH STARTUPS TO AUSTIN INVESTORS"',
    source: "The Daily Texan",
  },
  {
    img: press9,
    href: "https://www.fox7austin.com/news/hyperloop-transportation-is-fast-approaching",
    title: '"Hyperloop transportation is fast approaching"',
    source: "Fox News",
  },
  {
    img: press8,
    href: "https://www.khou.com/article/news/local/texas/will-texas-see-a-hyperloop/285-458451123",
    title: '"WILL TEXAS SEE A HYPERLOOP?"',
    source: "KHOU Austin",
  },
  {
    img: press14,
    href: "https://www.youtube.com/watch?v=O4B9kwhAMec",
    title:
      '"UT ENTREPRENEURS OF TODAY SHOWCASE IDEAS OF TOMORROW AT SXSW"',
    source: "TWCNews",
  },
  {
    img: press12,
    href: "https://www.statesman.com/story/news/2016/10/10/wear-ut-students-get-loopy-in-answer-to-musks-tubular-idea/9981101007/",
    title:
      '"WEAR: UT STUDENTS GET LOOPY IN ANSWER TO MUSK\'S TUBULAR IDEA"',
    source: "The Statesman",
  },
];

const css = `
@keyframes fadeInAnimation { 0% {opacity:0;} 100% {opacity:1;} }
.nav-link{ color:white !important; }
.customgradient { background: linear-gradient(90deg, rgba(128,66,0,1) 0%, rgba(176,92,14,1) 100%); }

@keyframes slideDown { from { transform: translateY(-10px); opacity:0; } to { transform: translateY(0); opacity:1; } }
.dropdown-menu { background-color:#e6883b; animation: slideDown 0.3s ease; }
li .dropdown-item { color:white; display:flex; flex-direction:row; align-items:center; transition: background-color .3s ease, color .3s ease, transform .6s cubic-bezier(0.12,0,0.39,0); }
li .dropdown-item:hover { background-color:#cf7429; }

.imagesection { width:100%; height:94vh; position:relative; overflow:hidden; background-color:#161B22; font-size:1rem; }
.imagesection::after { position:absolute; bottom:0; right:0; width:100%; height:100%; background:linear-gradient(90deg, rgba(98,44,0,1) 0%, rgba(222,107,0,1) 100%); clip-path:polygon(100% 68%, 0% 100%, 100% 100%); content:""; z-index:0; }
.imagesection img { width:100%; height:100%; display:block; clip-path:polygon(0 0, 100% 0, 100% 68%, 0 100%); object-fit:cover; opacity:.6; filter:brightness(30%); }

.image-text-content { position:absolute; top:50%; left:50%; transform:translate(-50%, -50%); z-index:1; color:white; font-size:3em; text-align:center; display:flex; flex-direction:column; animation: fadeInAnimation ease 3s 1 forwards; }
.image-text-content h1 { font-size:1.5em; }
.image-text-content p, .image-text-content span { font-size:.5em; }
.spancontainer { display:flex; flex-direction:row; justify-content:space-around; width:7em; flex-wrap:wrap; }

.info { width:100%; display:flex; align-items:center; justify-content:center; padding:2.5em; font-size:1.5em; perspective:1500px; background-color:#0D1117; }
.info.two { background-color:#D6D2C4; background-image:url(https://res.cloudinary.com/scalefunder/image/fetch/s--T-bX0TmQ--/f_auto,fl_lossy,q_auto/https://res.cloudinary.com/scalefunder/image/upload/v1552072002/HornRaiser/pzpw69atyywwxizxkpla.jpg); background-size:cover; background-attachment:fixed; position:relative; }
.loop-overlay { position:absolute; bottom:0; right:0; width:100%; height:100%; background-color:#a54b01; opacity:.5; z-index:-1; box-shadow: inset 0 0 100px 25px rgba(0,0,0,0.5); }

.hoverbox, .box { display:flex; align-items:center; justify-content:center; padding:2.5em; margin:2.5em; flex-wrap:wrap; border-radius:10px; border:1px solid #2E343B; position:relative; background-color:#161B22; color:white; }
.hoverbox:hover { box-shadow:0 5px 20px 5px #00000044; transition-duration:150ms; }
.hoverbox .glow, .box .glow { position:absolute; width:100%; height:100%; left:0; top:0; background-image: radial-gradient(circle at 50% -20%, #6d6c6c02, #0000000f); }
.box { padding:2em; }
.box button { width:fit-content; background-color:rgba(255,255,255,0.9); color:rgba(0,0,0,0.9); border:0; border-radius:.25rem; padding:.75rem; cursor:pointer; transition: background var(--speed), color var(--speed); }
.box button:hover { background-color:#161B22; color:rgba(255,255,255,0.9); }

*,*:after,*:before { box-sizing:border-box; margin:0; padding:0; }
html { font-size:100%; }
body { font-size:1em; background-color:#161B22; font-weight:400; line-height:1.5; word-wrap:break-word; -webkit-hyphens:auto; -moz-hyphens:auto; hyphens:auto; }
img { height:auto; max-width:100%; }
a { color:#a54b01; text-decoration:none; }
a:hover { text-decoration:underline; }

.site__wrapper { max-width:1000px; margin:0 auto; overflow:hidden; padding-top:1.5em; background-color: black; }
.site__info { clear:both; display:block; font-variant:small-caps; letter-spacing:2px; padding:1.5em 0; text-align:center; }

.grid { float:none; background-color:#161B22; width:100%; padding-left:.2em; padding-right:.2em; padding-bottom:.4em; }
@media screen and (min-width: 40.063em) { .grid { float:left; width:33.333%; } }

.card__image { border-radius:3px; display:block; min-height:240px; overflow:hidden; position:relative; }
.card__image > img { display:block; margin-bottom:0; transition: all .25s ease-in-out; }
.card__image:hover > img { transform: scale(1.2); }

.card__title { color:white; display:inline-block; font-size:1.5em; font-weight:700; line-height:1.2; margin-bottom:.75em; text-decoration:none; transition: all .3s ease-out; }
.card__title:hover { color: rgba(255,255,255,0.7); text-decoration:none; }

.card__overlay { content:""; bottom:0; display:block; height:100%; left:0; position:absolute; right:0; top:0; width:100%; z-index:1; }
.card__overlay--indigo { background-image: linear-gradient(to bottom, rgba(75,0,130,0.1), rgba(75,0,130,0.8)); z-index:2; }
.card__overlay--blue { background-image: linear-gradient(to bottom, rgba(0,0,255,0.1), rgba(0,0,255,0.8)); z-index:2; }
.card__overlay-content { position:absolute; bottom:0; padding:1.5em; z-index:3; }

.card__meta { margin:0; margin-right:-1em; margin-bottom:.75em; }
.card__meta.card__meta--last { margin-bottom:0; }
.card__meta li { color:#f8f8f8; display:inline; list-style-type:none; margin-bottom:0; padding-right:1em; font-size:.85em; letter-spacing:1px; }
.card__meta li:not(:last-child):after { content:"\\25cf"; position:relative; color: rgba(255,255,255,0.25); right:-0.6em; }
.card__meta li > a { color:#f8f8f8; }

.headingcarousel { width:100%; display:flex; flex-direction:column; height:20vh; align-items:center; justify-content:center; background-color:#0D1117; border-bottom:.5rem solid #A54B01; }
.headingcarousel h1 { color:white; padding:1vh; }
.h1container { background-color:#161B22; border:1px solid #2E343B; border-radius:10px; }

/* carousel styles (kept for parity) */
.carousel-wrapper { --width:220px; --gap:1rem; --speed:500ms; }
.carousel-main { height:80vh; overflow:hidden; position:relative; }
.carousel-main * { margin:0; padding:0; box-sizing:border-box; outline:1px solid rgba(255,255,255,0.25); }
.slider { position:relative; width:100%; height:100%; display:flex; align-items:center; }
.item { display:flex; align-items:center; width:var(--width); height:calc(var(--width) * 1.5); position:absolute; z-index:1; border-radius:.25rem; box-shadow:0 12px 24px -6px rgba(0,0,0,1); transition:left var(--speed), width var(--speed), height var(--speed), border-radius var(--speed), opacity var(--speed); transition-timing-function:ease-out; transform-origin:center; overflow:hidden; will-change: transform, opacity; }
.item::after { content:""; display:block; position:absolute; inset:0; z-index:0; box-shadow:0px 0px 50px 25px rgba(0,0,0,0.25) inset; transition: box-shadow var(--speed); will-change: transform, opacity; }
.item img { position:relative; width:100%; height:100%; object-fit:cover; }
.item:nth-child(1), .item:nth-child(2) { left:0; width:100%; height:100%; border-radius:0; box-shadow:none; opacity:1; filter:blur(0); }
.item:nth-child(1)::after, .item:nth-child(2)::after { box-shadow:0px -50px 150px 50px rgba(0,0,0,0.75) inset; }
.item:nth-child(3) { left:50%; }
.item:nth-child(4) { left: calc(50% + var(--width) + var(--gap)); transition-delay: calc(var(--speed) * .2); }
.item:nth-child(5) { left: calc(50% + calc(var(--width) * 2) + calc(var(--gap) * 2)); transition-delay: calc(var(--speed) * .4); }
.item:nth-child(6) { left: calc(50% + calc(var(--width) * 3) + calc(var(--gap) * 3)); opacity:0; transition-delay: calc(var(--speed) * .6); }
.item:nth-child(7), .item:nth-child(8), .item:nth-child(9), .item:nth-child(10), .item:nth-child(11) { left: calc(50% + calc(var(--width) * 3) + calc(var(--gap) * 3)); opacity:0; transition-delay: calc(var(--speed) * .6); }

.content { width:min(30vw, 400px); position:absolute; left:3rem; z-index:1; transform: translateY(25%); color:white; text-shadow:0 2px 4px rgba(0,0,0,0.75); opacity:0; display:none; flex-direction:column; gap:1rem; outline:0; }
.content .title { font-weight:600; text-transform:uppercase; }
.content .description { line-height:1.7; }
.content button { width:fit-content; background-color:rgba(255,255,255,0.9); color:rgba(0,0,0,0.9); border:0; border-radius:.25rem; padding:.75rem; cursor:pointer; transition: background var(--speed), color var(--speed); }
.content button:hover { background-color:#161B22; color:rgba(255,255,255,0.9); }
.item:nth-of-type(2) .content { display:flex; animation: show var(--speed) ease-in-out calc(var(--speed) / 2) forwards; }
@keyframes show { 0% { filter:blur(10px); } 100% { opacity:1; filter:blur(0); transform:translateY(0); } }

.nav { display:flex; gap:.5rem; position:absolute; bottom:2rem; left:50%; transform:translateX(-50%); z-index:5; user-select:none; border-radius:100vw; padding:.25rem; }
.nav .btn { background-color:rgba(255,255,255,0.9); color:rgba(0,0,0,0.9); padding:.75rem; border-radius:50%; cursor:pointer; transition: background var(--speed), color var(--speed); }
.nav .btn:hover { background-color:#161B22; color:rgba(255,255,255,0.9); }

@media (width > 650px) and (width < 900px) {
  .content .title { font-size:1rem; }
  .content .description { font-size:.7rem; }
  .content button { font-size:.7rem; }
  .item { width:160px; height:270px; }
  .item:nth-child(3) { left:50%; }
  .item:nth-child(4) { left: calc(50% + 170px); }
  .item:nth-child(5) { left: calc(50% + 340px); }
  .item:nth-child(6) { left: calc(50% + 510px); opacity:0; }
}

@media (width < 650px) {
  .content .title { font-size:.9rem; }
  .content .description { font-size:.65rem; }
  .content button { font-size:.7rem; }
  .item { width:130px; height:220px; }
  .item:nth-child(3) { left:50%; }
  .item:nth-child(4) { left: calc(50% + 140px); }
  .item:nth-child(5) { left: calc(50% + 280px); }
  .item:nth-child(6) { left: calc(50% + 420px); opacity:0; }
}

/* season two */
.carousel-wrappertwo { --width:220px; --gap:1rem; --speed:500ms; }
.carousel-maintwo { height:80vh; overflow:hidden; position:relative; }
.carousel-maintwo * { margin:0; padding:0; box-sizing:border-box; outline:1px solid rgba(255,255,255,0.25); }
.slidertwo { position:relative; width:100%; height:100%; display:flex; align-items:center; }
.itemtwo { display:flex; align-items:center; width:var(--width); height:calc(var(--width) * 1.5); position:absolute; z-index:1; border-radius:.25rem; box-shadow:0 12px 24px -6px rgba(0,0,0,1); transition:left var(--speed), width var(--speed), height var(--speed), border-radius var(--speed), opacity var(--speed); transition-timing-function:ease-out; transform-origin:center; overflow:hidden; will-change: transform, opacity; }
.itemtwo::after { content:""; display:block; position:absolute; inset:0; z-index:0; box-shadow:0px 0px 50px 25px rgba(0,0,0,0.25) inset; transition: box-shadow var(--speed); will-change: transform, opacity; }
.itemtwo img { position:relative; width:100%; height:100%; object-fit:cover; }
.itemtwo:nth-child(1), .itemtwo:nth-child(2) { left:0; width:100%; height:100%; border-radius:0; box-shadow:none; opacity:1; filter:blur(0); transition-delay: calc(var(--speed) * 0.2); }
.itemtwo:nth-child(1)::after, .itemtwo:nth-child(2)::after { box-shadow:0px -50px 150px 50px rgba(0,0,0,0.75) inset; }
.itemtwo:nth-child(3) { left: calc(50% + var(--width) + var(--gap)); transition-delay: calc(var(--speed) * 0.2); }
.contenttwo { width:min(30vw, 400px); position:absolute; left:3rem; z-index:1; transform: translateY(25%); color:white; text-shadow:0 2px 4px rgba(0,0,0,0.75); opacity:0; display:none; flex-direction:column; gap:1rem; outline:0; }
.contenttwo .titletwo { font-weight:600; text-transform:uppercase; }
.contenttwo .descriptiontwo { line-height:1.7; }
.contenttwo button { width:fit-content; background-color:rgba(255,255,255,0.9); color:rgba(0,0,0,0.9); border:0; border-radius:.25rem; padding:.75rem; cursor:pointer; transition: background var(--speed), color var(--speed); }
.contenttwo button:hover { background-color:#161B22; color:rgba(255,255,255,0.9); }
.itemtwo:nth-of-type(2) .contenttwo { display:flex; animation: show var(--speed) ease-in-out calc(var(--speed) / 2) forwards; }

.navtwo { display:flex; gap:.5rem; position:absolute; bottom:2rem; left:50%; transform:translateX(-50%); z-index:5; user-select:none; border-radius:100vw; padding:.25rem; }
.navtwo .btn { background-color:rgba(255,255,255,0.9); color:rgba(0,0,0,0.9); padding:.75rem; border-radius:50%; cursor:pointer; transition: background var(--speed), color var(--speed); }
.navtwo .btn:hover { background-color:#161B22; color:rgba(255,255,255,0.9); }

@media (width > 650px) and (width < 900px) {
  .contenttwo .titletwo { font-size:1rem; }
  .contenttwo .descriptiontwo { font-size:.7rem; }
  .contenttwo button { font-size:.7rem; }
  .itemtwo { width:160px; height:270px; }
  .itemtwo:nth-child(3) { left:50%; }
  .itemtwo:nth-child(4) { left: calc(50% + 170px); }
  .itemtwo:nth-child(5) { left: calc(50% + 340px); }
  .itemtwo:nth-child(6) { left: calc(50% + 510px); opacity:0; }
}

@media (width < 650px) {
  .contenttwo .titletwo { font-size:.9rem; }
  .contenttwo .descriptiontwo { font-size:.65rem; }
  .contenttwo button { font-size:.7rem; }
  .itemtwo { width:130px; height:220px; }
  .itemtwo:nth-child(3) { left:50%; }
  .itemtwo:nth-child(4) { left: calc(50% + 140px); }
  .itemtwo:nth-child(5) { left: calc(50% + 280px); }
  .itemtwo:nth-child(6) { left: calc(50% + 420px); opacity:0; }
}
`;
