import { useEffect, useRef, useState } from "react";
import VariableProximity from "./rb/VariableProximity";
import AkanYazi from "./rb/AkanYazi";
import FlowingMenu from "./rb/FlowingMenu";
import Magnet from "./rb/Magnet";
import logoAcik from "../public/assets/logo/raypak-logo.svg?raw";
import logoKoyu from "../public/assets/logo/raypak-logo-koyu.svg?raw";
import { T, YOL, FIRMA, HACIM, GORSEL } from "./icerik.js";

const IMG = (n, w = 1200) => `/assets/img/${n}-${w}.webp`;

/* logo, sayfaya gömülü SVG: ayrı dosya yüklemesine bağlı değil, her tarayıcıda görünür */
const Logo = ({ koyu, etiket }) => (
  <span className="logo-svg" role="img" aria-label={etiket} dangerouslySetInnerHTML={{ __html: koyu ? logoKoyu : logoAcik }} />
);

/* ---------- kova çizimi: hacmin küp köküyle ölçeklenir, böylece boylar gerçek orandadır ---------- */
function Kova({ v, vurgu }) {
  const h = 150 * Math.cbrt(v / 20), wt = h * 0.8, wb = wt * 0.8, cx = 90, y0 = 176;
  const sol = cx - wt / 2, sag = cx + wt / 2;
  return (
    <svg viewBox="0 0 180 184" aria-hidden="true" className="kova">
      <path className={vurgu ? "kv vurgu" : "kv"} d={`M${sol} ${y0 - h} L${sag} ${y0 - h} L${cx + wb / 2} ${y0} L${cx - wb / 2} ${y0} Z`} />
      <path d={`M${sol - 3} ${y0 - h} h${wt + 6}`} stroke="currentColor" strokeWidth="5" />
      <path d={`M${sol + 4} ${y0 - h + 2} Q ${cx} ${y0 - h - wt * 0.6} ${sag - 4} ${y0 - h + 2}`} fill="none" stroke="currentColor" strokeWidth="2" />
      <line x1="0" y1={y0} x2="180" y2={y0} stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

/* ---------- üst menü ---------- */
function Ust({ sayfa, dil }) {
  const t = T[dil], y = YOL[dil], obur = dil === "tr" ? "en" : "tr";
  const [acik, setAcik] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle("menu-acik", acik);
    if (!acik) return;
    const k = (e) => e.key === "Escape" && setAcik(false);
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [acik]);
  const linkler = [["urunler", t.menu.urunler], ["uretim", t.menu.uretim], ["hakkimizda", t.menu.hakkimizda], ["iletisim", t.menu.iletisim]];
  const dilYolu = YOL[obur][sayfa] || YOL[obur].ana;
  return (
    <>
      <a className="atla" href="#icerik">{t.menu.icerigeGec}</a>
      <header className={acik ? "ust acik" : "ust"}>
        <a href={y.ana} className="ust-logo" aria-label={`Raypak Ambalaj, ${t.menu.anaSayfa}`}><Logo etiket="Raypak Ambalaj" /></a>
        <nav id="anamenu" className="menu" aria-label={dil === "tr" ? "Ana menü" : "Main menu"}>
          {linkler.map(([k, ad]) => (
            <a key={k} href={y[k]} aria-current={sayfa === k ? "page" : undefined} onClick={() => setAcik(false)}>{ad}</a>
          ))}
          <a className="btn kucuk menu-teklif" href={y.iletisim} onClick={() => setAcik(false)}>{t.menu.teklif}</a>
        </nav>
        <div className="dil">
          <span aria-current="true">{dil.toUpperCase()}</span>
          <a href={dilYolu} hrefLang={obur} lang={obur} title={T[obur].dilAdi}>{obur.toUpperCase()}<span className="gizli"> {T[obur].dilAdi}</span></a>
        </div>
        <a className="btn kucuk ust-teklif" href={y.iletisim}>{t.menu.teklif}</a>
        <button className="menudugme" aria-expanded={acik} aria-controls="anamenu" onClick={() => setAcik(!acik)}>
          <span className="cizgi" aria-hidden="true"><i /><i /></span>
          <span className="gizli">{acik ? t.menu.kapat : t.menu.ac}</span>
        </button>
      </header>
    </>
  );
}

function Alt({ dil }) {
  const t = T[dil], y = YOL[dil];
  return (
    <footer className="alt">
      <div className="alt-ust">
        <div>
          <a href={y.ana} aria-label={`Raypak Ambalaj, ${t.menu.anaSayfa}`} className="alt-logo"><Logo koyu etiket="Raypak Ambalaj" /></a>
          <p>{t.alt.tanim}</p>
        </div>
        <div>
          <h2>{t.alt.sayfalar}</h2>
          <ul>
            <li><a href={y.urunler}>{t.menu.urunler}</a></li>
            <li><a href={y.uretim}>{t.menu.uretim}</a></li>
            <li><a href={y.hakkimizda}>{t.menu.hakkimizda}</a></li>
            <li><a href={y.iletisim}>{t.menu.iletisim}</a></li>
          </ul>
        </div>
        <div>
          <h2>{t.alt.iletisim}</h2>
          <ul>
            <li><a href={FIRMA.telHref}>{FIRMA.tel}</a></li>
            <li><a href={`mailto:${FIRMA.eposta}`}>{FIRMA.eposta}</a></li>
            <li><address>{FIRMA.adres.map((s) => <span key={s}>{s}<br /></span>)}</address></li>
          </ul>
        </div>
      </div>
      <p className="yasal">© {new Date().getFullYear()} {FIRMA.unvan} {t.alt.hak} MERSİS {FIRMA.mersis}. {dil === "tr" ? "Ticaret Sicil No" : "Trade Registry No."} {FIRMA.sicil}.</p>
    </footer>
  );
}

function Cagri({ dil }) {
  const t = T[dil];
  return (
    <section className="cagri">
      <h2>{t.cagri.baslik}</h2>
      <p>{t.cagri.metin}</p>
      <div className="iletisim">
        <Magnet padding={40} magnetStrength={4}><a className="buyuk" href={FIRMA.telHref}>{FIRMA.tel}</a></Magnet>
        <Magnet padding={40} magnetStrength={4}><a className="buyuk" href={`mailto:${FIRMA.eposta}`}>{FIRMA.eposta}</a></Magnet>
      </div>
      <a className="btn acik-btn" href={YOL[dil].iletisim}>{t.cagri.form}</a>
    </section>
  );
}

function SayfaBas({ baslik, giris }) {
  return (
    <section className="sayfabas">
      <h1>{baslik}</h1>
      <p>{giris}</p>
    </section>
  );
}

/* fotoğraf: tarayıcı ekran boyutuna uygun çözünürlüğü seçer; gerçek değilse altında "Temsili görsel" notu */
function Foto({ g, dil, alt = "", className = "foto", eager, boyut = "(max-width: 1000px) 100vw, 50vw" }) {
  const gor = GORSEL[g];
  const gen = gor.genislik || [800, 1600];
  return (
    <figure className={className}>
      <img src={IMG(gor.ad, gen[gen.length - 1] >= 1200 ? (gen.includes(1200) ? 1200 : gen[gen.length - 1]) : gen[0])}
        srcSet={gen.map((w) => `${IMG(gor.ad, w)} ${w}w`).join(", ")} sizes={boyut}
        alt={alt} loading={eager ? "eager" : "lazy"} fetchpriority={eager ? "high" : undefined} decoding="async"
        width={gor.en || 1200} height={gor.boy || 900} />
      {!gor.gercek && <figcaption>{T[dil].temsili}</figcaption>}
    </figure>
  );
}

function Sektorler({ dil }) {
  const items = T[dil].sektor.liste.map(([text, meta, img]) => ({ link: YOL[dil].iletisim, text, meta, image: IMG(img, 800) }));
  return (
    <div className="sektor-menu">
      <FlowingMenu items={items} textColor="#25211F" bgColor="#FAF6EC" marqueeBgColor="#A8153A" marqueeTextColor="#FAF6EC" borderColor="rgba(37,33,31,.18)" ariaLabel={T[dil].sektor.baslik} />
    </div>
  );
}

function Surec({ dil }) {
  const t = T[dil].surec;
  const renk = ["kart-krem", "kart-kum", "kart-visne", "kart-komur"];
  return (
    <section className="uretim">
      <div className="bas"><h2>{t.baslik}</h2><p>{t.metin}</p></div>
      {/* Kartlar tarayıcının kendi "sticky" özelliğiyle üst üste biner: JavaScript hesabı yok, her zoom ve ekranda aynı çalışır */}
      <ol className="yigin">
        {t.adim.map(([b, m, g], i) => (
          <li key={b} className={`adim ${renk[i]}`} style={{ "--i": i }}>
            <div className="adim-yazi"><span className="no" aria-hidden="true">{i + 1}</span><div><h3>{b}</h3><p>{m}</p></div></div>
            <Foto g={g} dil={dil} className="adim-foto" boyut="(max-width: 640px) 100vw, 45vw" />
          </li>
        ))}
      </ol>
    </section>
  );
}

function Kimlik({ dil }) {
  return (
    <dl className="kimlik">
      {T[dil].kimlik.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}
    </dl>
  );
}

/* ================= sayfalar ================= */

function Ana({ dil }) {
  const t = T[dil], y = YOL[dil];
  const girisRef = useRef(null);
  const bosluk = "\u2003\u2003";
  return (
    <>
      <section className="giris" ref={girisRef}>
        <div className="giris-yazi">
          <p className="ust-not">{t.giris.ust}</p>
          <h1 aria-label={t.giris.baslik}>
            <VariableProximity label={t.giris.baslik}
              fromFontVariationSettings="'wght' 700, 'wdth' 100" toFontVariationSettings="'wght' 900, 'wdth' 125"
              containerRef={girisRef} radius={160} falloff="gaussian" smoothing={0.25} />
          </h1>
          <p className="giris-p">{t.giris.metin}</p>
          <div className="eylem">
            <Magnet padding={60} magnetStrength={3}><a className="btn" href={y.iletisim}>{t.giris.b1}</a></Magnet>
            <a className="btn hayalet" href={y.urunler}>{t.giris.b2}</a>
          </div>
        </div>
        <Foto g="giris" dil={dil} alt={dil === "tr" ? "Raypak polipropilen plastik kovalar" : "Raypak polypropylene plastic pails"} className="giris-foto" eager />
        <Kimlik dil={dil} />
      </section>

      <section className="akis">
        <AkanYazi metinler={[HACIM.map(t.litre).join(bosluk) + bosluk, t.akis.satir2.join(bosluk) + bosluk]} hiz={110} className="akis-yazi" kopya={4} />
        <div className="akis-alt">
          <h2>{t.akis.baslik}</h2>
          <div><p>{t.akis.metin}</p><a className="bag" href={y.urunler}>{t.akis.bag}</a></div>
        </div>
      </section>

      <section className="tesis">
        <Foto g="tesis" dil={dil} className="tesis-foto" />
        <div className="tesis-yazi">
          <h2>{t.tesis.baslik}</h2>
          <p>{t.tesis.metin}</p>
          <dl className="maddeler">
            {t.tesis.maddeler.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}
          </dl>
          <a className="bag" href={y.uretim}>{t.tesis.bag}</a>
        </div>
      </section>

      <Surec dil={dil} />

      <section className="sektor">
        <div className="bas"><h2>{t.sektor.baslik}</h2></div>
        <Sektorler dil={dil} />
      </section>

      <Cagri dil={dil} />
    </>
  );
}

function Urunler({ dil }) {
  const t = T[dil], u = t.urunler;
  return (
    <>
      <SayfaBas baslik={u.baslik} giris={u.giris} />
      <section className="bolum">
        <div className="bas"><h2>{u.hacimBaslik}</h2><p>{u.hacimMetin}</p></div>
        <ul className="hacimler">
          {HACIM.map((v) => (
            <li key={v}><Kova v={v} vurgu={v === 18} /><b>{t.litre(v)}</b><span>{u.kapak}</span></li>
          ))}
        </ul>
      </section>
      <section className="bolum koyu-bant">
        <div className="bas"><h2>{u.secenekBaslik}</h2></div>
        <dl className="tablo">
          {u.secenek.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}
        </dl>
      </section>
      <section className="sektor">
        <div className="bas"><h2>{u.alanBaslik}</h2></div>
        <Sektorler dil={dil} />
      </section>
      <Cagri dil={dil} />
    </>
  );
}

function UretimSayfa({ dil }) {
  const u = T[dil].uretimSayfa;
  return (
    <>
      <SayfaBas baslik={u.baslik} giris={u.giris} />
      <section className="bolum ikili">
        <div>
          <h2>{u.tesisBaslik}</h2>
          {u.tesis.map((p) => <p key={p}>{p}</p>)}
        </div>
        <Foto g="tesis" dil={dil} />
      </section>
      <Surec dil={dil} />
      <section className="bolum koyu-bant">
        <div className="bas"><h2>{u.kaliteBaslik}</h2><p>{u.kaliteMetin}</p></div>
        <div className="ilkeler dortlu">
          {u.kalite.map(([b, m]) => <div key={b}><h3>{b}</h3><p>{m}</p></div>)}
        </div>
      </section>
      <section className="bolum ikili">
        <Foto g="sevkiyat" dil={dil} />
        <div>
          <h2>{u.sevkBaslik}</h2>
          <dl className="maddeler acik">
            {u.sevk.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}
          </dl>
          <h2 className="ara">{u.hamBaslik}</h2>
          <p>{u.ham}</p>
        </div>
      </section>
      <Cagri dil={dil} />
    </>
  );
}

function Hakkimizda({ dil }) {
  const h = T[dil].hakkimizda;
  return (
    <>
      <SayfaBas baslik={h.baslik} giris={h.giris} />
      <section className="bolum ikili">
        <div>
          <h2>{h.kimBaslik}</h2>
          {h.kim.map((p) => <p key={p}>{p}</p>)}
          <h2 className="ara">{h.nasilBaslik}</h2>
          {h.nasil.map((p) => <p key={p}>{p}</p>)}
        </div>
        <Foto g="makine" dil={dil} />
      </section>
      <section className="bolum koyu-bant">
        <div className="bas"><h2>{h.ilkeBaslik}</h2></div>
        <div className="ilkeler">
          {h.ilke.map(([b, m]) => <div key={b}><h3>{b}</h3><p>{m}</p></div>)}
        </div>
      </section>
      <section className="bolum">
        <div className="bas"><h2>{h.bilgiBaslik}</h2></div>
        <dl className="tablo">
          {h.bilgi(FIRMA).map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}
        </dl>
      </section>
      <Cagri dil={dil} />
    </>
  );
}

function Iletisim({ dil }) {
  const t = T[dil], i = t.iletisim, a = i.alan;
  const [hata, setHata] = useState("");
  const gonder = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (!f.get("ad")?.trim() || !f.get("eposta")?.trim()) { setHata(i.eksik); return; }
    setHata("");
    const govde = [["ad", a.ad], ["firma", a.firma], ["eposta", a.eposta], ["tel", a.tel], ["hacim", a.hacim], ["adet", a.adet], ["yer", a.yer], ["mesaj", a.mesaj]]
      .map(([k, l]) => `${l}: ${f.get(k) || "-"}`).join("\n");
    location.href = `mailto:${FIRMA.eposta}?subject=${encodeURIComponent(i.konu)}&body=${encodeURIComponent(govde)}`;
  };
  return (
    <>
      <SayfaBas baslik={i.baslik} giris={i.giris} />
      <section className="bolum iletisim-sayfa">
        <div className="kanallar">
          <div><h2>{i.tel}</h2><a className="buyuk koyu" href={FIRMA.telHref}>{FIRMA.tel}</a></div>
          <div><h2>{i.eposta}</h2><a className="buyuk koyu" href={`mailto:${FIRMA.eposta}`}>{FIRMA.eposta}</a></div>
          <div><h2>{i.adres}</h2><address>{FIRMA.unvan}<br />{FIRMA.adres.map((s) => <span key={s}>{s}<br /></span>)}</address>
            <a className="bag" href={FIRMA.harita} target="_blank" rel="noopener">{i.harita}</a></div>
        </div>
        <form className="form" onSubmit={gonder} noValidate>
          <h2>{i.formBaslik}</h2>
          <div className="alanlar">
            <label>{a.ad}<input name="ad" autoComplete="name" required /></label>
            <label>{a.firma}<input name="firma" autoComplete="organization" /></label>
            <label>{a.eposta}<input name="eposta" type="email" autoComplete="email" required /></label>
            <label>{a.tel}<input name="tel" type="tel" autoComplete="tel" /></label>
            <label>{a.hacim}<select name="hacim" defaultValue=""><option value="">{a.sec}</option>{HACIM.map((v) => <option key={v}>{t.litre(v)}</option>)}<option>{a.diger}</option></select></label>
            <label>{a.adet}<input name="adet" /></label>
            <label className="tam">{a.yer}<input name="yer" /></label>
            <label className="tam">{a.mesaj}<textarea name="mesaj" rows="4" /></label>
          </div>
          {hata && <p className="hata" role="alert">{hata}</p>}
          <button className="btn" type="submit">{i.gonder}</button>
          <p className="not">{i.not}</p>
        </form>
      </section>
    </>
  );
}

function Bulunamadi({ dil }) {
  const b = T[dil].bulunamadi;
  return (
    <section className="sayfabas bulunamadi">
      <h1>{b.baslik}</h1>
      <p>{b.metin}</p>
      <a className="btn" href={YOL[dil].ana}>{b.don}</a>
    </section>
  );
}

const SAYFA = { ana: Ana, urunler: Urunler, uretim: UretimSayfa, hakkimizda: Hakkimizda, iletisim: Iletisim, bulunamadi: Bulunamadi };

export default function Site({ sayfa, dil }) {
  const Govde = SAYFA[sayfa] || Bulunamadi;
  return (
    <>
      <Ust sayfa={sayfa} dil={dil} />
      <main id="icerik" className={`s-${sayfa}`}><Govde dil={dil} /></main>
      <Alt dil={dil} />
    </>
  );
}
