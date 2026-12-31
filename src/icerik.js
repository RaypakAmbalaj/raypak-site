// Sitenin bütün metinleri: TR ve EN. Bir metni değiştirmek için yalnızca bu dosyayı düzenlemek yeterli.
// Dil: kurumsal, üçüncü şahıs ("Raypak Ambalaj ... üretmektedir"). Kapasite, sertifika ya da referans iddiası yoktur.

export const SITE = "https://raypak.com.tr";

export const YOL = {
  tr: { ana: "/", urunler: "/urunler/", uretim: "/uretim/", hakkimizda: "/hakkimizda/", iletisim: "/iletisim/" },
  en: { ana: "/en/", urunler: "/en/products/", uretim: "/en/manufacturing/", hakkimizda: "/en/about/", iletisim: "/en/contact/" },
};

export const FIRMA = {
  unvan: "Raypak Ambalaj A.Ş.",
  tel: "+90 553 854 22 22",
  telHref: "tel:+905538542222",
  eposta: "info@raypak.com.tr",
  adres: ["İkitelli OSB Mah. İpkas 8A Blok Sk.", "İpkas Sitesi 8A Blok No: 8 İç Kapı No: 8", "34490 Başakşehir / İstanbul"],
  harita: "https://www.google.com/maps/search/?api=1&query=%C4%B0pkas+Sitesi+8A+Blok+%C4%B0kitelli+OSB+Ba%C5%9Fak%C5%9Fehir+%C4%B0stanbul",
  mersis: "0733142910900001",
  sicil: "1158527",
  vergi: "İkitelli V.D. 7331429109",
};

export const HACIM = [0.75, 2.5, 3.5, 5, 7.5, 10, 15, 18, 20];

// Görseller: dosya adı (public/assets/img/<ad>-<genişlik>.webp) ve gerçek fotoğraf olup olmadığı.
// gercek:false olanların altında "Temsili görsel" notu çıkar; gerçek fotoğraflar gelince yalnızca burası değişir.
export const GORSEL = {
  giris: { ad: "kovalar", gercek: false, genislik: [800, 1200] },
  tesis: { ad: "uretim-salonu", gercek: false },
  makine: { ad: "enjeksiyon-makineleri", gercek: false },
  hat: { ad: "uretim-hatti", gercek: false },
  kontrol: { ad: "uretim-hatti", gercek: false },
  sevkiyat: { ad: "uretim-salonu", gercek: false },
  kovalar: { ad: "kovalar", gercek: false, genislik: [800, 1200] },
};

const ortak = (dil) => ({
  litre: (v) => (dil === "tr" ? String(v).replace(".", ",") : String(v)) + " L",
});

export const T = {
  tr: {
    ...ortak("tr"),
    dilAdi: "Türkçe",
    temsili: "Temsili görsel",
    menu: { urunler: "Ürünler", uretim: "Üretim", hakkimizda: "Kurumsal", iletisim: "İletişim", teklif: "Teklif Talebi", ac: "Menüyü aç", kapat: "Menüyü kapat", anaSayfa: "Ana sayfa", icerigeGec: "İçeriğe geç" },
    meta: {
      ana: ["Raypak Ambalaj | Plastik Kova Üreticisi, İstanbul", "Raypak Ambalaj, İstanbul İkitelli OSB'deki tesisinde enjeksiyon kalıplama yöntemiyle 0,75–20 litre polipropilen plastik kova üretmektedir."],
      urunler: ["Plastik Kova Ürünleri, 0,75–20 L | Raypak Ambalaj", "0,75 litreden 20 litreye kapaklı ve kapaksız polipropilen plastik kovalar. Boya, kimya ve yapı kimyasalları sektörleri için toptan üretim."],
      uretim: ["Üretim Tesisi ve Enjeksiyon Kalıplama | Raypak Ambalaj", "Raypak Ambalaj'ın İkitelli OSB'deki üretim tesisi: enjeksiyon kalıplama süreci, kalite kontrol, paketleme ve sevkiyat."],
      hakkimizda: ["Kurumsal | Raypak Ambalaj", "Raypak Ambalaj A.Ş., İstanbul İkitelli OSB'de enjeksiyon kalıplama yöntemiyle polipropilen kova üreten bir plastik ambalaj üreticisidir."],
      iletisim: ["İletişim ve Teklif Talebi | Raypak Ambalaj", "Plastik kova fiyat teklifi, numune ve ihracat talepleri için Raypak Ambalaj iletişim bilgileri, adres ve teklif talep formu."],
      bulunamadi: ["Sayfa bulunamadı | Raypak Ambalaj", "Aranan sayfa bulunamadı."],
    },
    giris: {
      ust: "Plastik ambalaj üreticisi, İkitelli OSB, İstanbul",
      baslik: "Endüstriyel plastik kova üretimi.",
      metin: "Raypak Ambalaj, İstanbul İkitelli Organize Sanayi Bölgesi'ndeki tesisinde enjeksiyon kalıplama yöntemiyle 0,75 ile 20 litre arasında polipropilen kova üretmektedir.",
      b1: "Teklif Talep Edin", b2: "Ürün Yelpazesi",
    },
    kimlik: [
      ["Üretim tesisi", "İkitelli OSB, İstanbul"],
      ["Üretim yöntemi", "Enjeksiyon kalıplama"],
      ["Ürün yelpazesi", "0,75–20 L, 9 standart hacim"],
      ["Pazarlar", "Yurt içi ve ihracat"],
    ],
    akis: { satir2: ["Kapaklı", "Kapaksız", "Polipropilen", "Toptan üretim"], baslik: "0,75 litreden 20 litreye plastik kova.", metin: "Boya, kimya, yapı kimyasalları ve endüstriyel kullanım için kapaklı ve kapaksız kovalar üretilmektedir. Üretim, talep edilen hacim ve adede göre planlanır.", bag: "Ürünleri inceleyin" },
    tesis: {
      baslik: "Üretim, firmanın kendi tesisinde yapılmaktadır.",
      metin: "Kovalar, Raypak Ambalaj'a ait üretim tesisinde ve firmanın kendi enjeksiyon makinelerinde üretilir. Üretimin tek çatı altında yürütülmesi; termin, kalite ve maliyet konusunda net taahhüt verilmesini sağlar.",
      maddeler: [["Enjeksiyon kalıplama", "Polipropilen, kalıba yüksek basınçla enjekte edilerek kova biçimini alır."], ["Parti bazında kontrol", "Her üretim partisinde ölçü, ağırlık ve görünüm kontrol edilir."], ["Paketleme ve sevkiyat", "Kovalar iç içe istiflenir, paletlenir ve yurt içine ya da yurt dışına sevk edilir."]],
      bag: "Üretim sürecini inceleyin",
    },
    sektor: { baslik: "Hizmet verilen sektörler", liste: [
      ["Boya", "Su bazlı boya, astar ve dolgu", "kovalar"],
      ["Kimya", "Endüstriyel kimyasallar ve temizlik ürünleri", "uretim-hatti"],
      ["Yapı kimyasalları", "Macun, sıva, yapıştırıcı ve izolasyon", "uretim-salonu"],
      ["Endüstriyel", "Parça, sarf ve genel depolama", "enjeksiyon-makineleri"],
    ] },
    surec: { baslik: "Üretim süreci", metin: "Hammaddenin hazırlanmasından paletin yüklenmesine kadar bütün aşamalar Raypak Ambalaj tesisinde yürütülmektedir.", adim: [
      ["Hammadde hazırlığı", "Kullanım alanına uygun polipropilen seçilir, kurutulur ve gerekirse renk katkısıyla birlikte makineye beslenir.", "hat"],
      ["Enjeksiyon kalıplama", "Eriyen polimer kalıba enjekte edilir; kova birkaç saniye içinde biçimini alır ve soğutularak kalıptan çıkarılır.", "makine"],
      ["Kalite kontrol", "Her partide ölçü, ağırlık ve görünüm kontrol edilir; standart dışı ürünler ayrılır.", "kontrol"],
      ["Paketleme ve sevkiyat", "Kovalar iç içe istiflenir, paletlenir ve yurt içine ya da yurt dışına sevk edilir.", "sevkiyat"],
    ] },
    cagri: { baslik: "Fiyat teklifi talep edin.", metin: "Hacim, adet ve teslim yeri bilgisinin iletilmesi halinde en kısa sürede fiyat teklifi sunulmaktadır. Yurt dışı alıcılar için İngilizce proforma fatura ve Incoterms® teslim şartları ile çalışılmaktadır.", form: "Teklif talep formu" },
    urunler: {
      baslik: "Ürünler", giris: "0,75 litreden 20 litreye, kapaklı ve kapaksız polipropilen plastik kovalar.",
      hacimBaslik: "Standart hacimler", hacimMetin: "Aşağıdaki hacimlerde üretim yapılmaktadır. Çizimler birbirine göre gerçek oranlarını göstermektedir. Listede yer almayan hacimler için talepte bulunulabilir.",
      kapak: "Kapaklı ya da kapaksız",
      secenekBaslik: "Ürün seçenekleri",
      secenek: [["Kapak", "Kapaklı veya kapaksız"], ["Kulp", "Plastik veya metal kulp"], ["Renk", "Doğal (natürel) ya da renk katkısı ile talep edilen renk"], ["Marka", "Markasız üretim; etiket veya baskı müşteri tarafından uygulanır"], ["Paketleme", "İç içe istifli, kolili ya da streçli palet"]],
      alanBaslik: "Kullanım alanları",
    },
    uretimSayfa: {
      baslik: "Üretim", giris: "Raypak Ambalaj, kovalarını İkitelli OSB'deki kendi tesisinde enjeksiyon kalıplama yöntemiyle üretmektedir.",
      tesisBaslik: "Üretim tesisi",
      tesis: ["Raypak Ambalaj'ın üretim tesisi, İstanbul'un başlıca sanayi bölgelerinden İkitelli Organize Sanayi Bölgesi'nde yer almaktadır.", "Üretim, firmaya ait enjeksiyon makinelerinde yapılmaktadır. Hammadde hazırlığı, kalıplama, kontrol ve paketleme aşamalarının aynı tesiste yürütülmesi, üretim sürecinin baştan sona izlenebilmesini sağlar."],
      kaliteBaslik: "Kalite kontrol",
      kaliteMetin: "Her üretim partisinde aşağıdaki kontroller yapılmaktadır.",
      kalite: [["Ölçü", "Kova ağız çapı, yükseklik ve et kalınlığı ölçülür."], ["Ağırlık", "Her hacim için belirlenen ağırlık değerinden sapma kontrol edilir."], ["Görünüm", "Yüzey, renk ve kalıp izleri gözle kontrol edilir."], ["Kapak ve kulp uyumu", "Kapaklı ve kulplu ürünlerde parçaların uyumu kontrol edilir."]],
      hamBaslik: "Hammadde",
      ham: "Üretimde ağırlıklı olarak PP kopolimer ve PP random polipropilen kullanılmaktadır. Darbeye ve düşük sıcaklığa dayanıklılık gerektiren ürünlerde PP kopolimer, daha parlak ve berrak yüzey istenen ürünlerde PP random tercih edilir. Hammadde, farklı üreticilerden tedarik edilerek üretimin sürekliliği güvence altına alınır.",
      sevkBaslik: "Paketleme ve sevkiyat",
      sevk: [["İstifleme", "Kovalar iç içe istiflenerek taşıma hacmi azaltılır."], ["Paletleme", "Ürünler kolili ya da streçli palet olarak hazırlanır."], ["İhracat", "Yurt dışı sevkiyatlarda İngilizce proforma fatura, Incoterms® teslim şartları ve ihracat belgeleri hazırlanır."]],
    },
    hakkimizda: {
      baslik: "Kurumsal", giris: "Raypak Ambalaj A.Ş., İstanbul İkitelli Organize Sanayi Bölgesi'nde faaliyet gösteren bir plastik ambalaj üreticisidir.",
      kimBaslik: "Raypak Ambalaj",
      kim: ["Raypak Ambalaj A.Ş., plastik ambalaj üretimi amacıyla kurulmuş bir sanayi kuruluşudur. Firmanın temel faaliyet alanı, polipropilen hammaddeden enjeksiyon kalıplama yöntemiyle endüstriyel kova üretimidir.", "Ürünler markasız olarak üretilmekte ve toptan satılmaktadır. Müşteriler kovaları kendi markalarıyla etiketleyerek ya da doğrudan kullanarak değerlendirmektedir."],
      nasilBaslik: "Üretim anlayışı",
      nasil: ["Üretim, firmanın İkitelli OSB'deki tesisinde ve kendi ekipmanlarıyla yapılmaktadır. Bu yapı; termin, kalite ve maliyet konusunda net taahhüt verilmesine olanak tanır.", "Her ürün için kullanım alanına uygun hammadde seçilmekte, üretim parti bazında kontrol edilmektedir."],
      ilkeBaslik: "İlkeler",
      ilke: [["Netlik", "Teklif, teslim süresi ve ürün özelliklerinde açık ve ölçülebilir bilgi verilir."], ["Tutarlılık", "Her partide aynı ölçü, aynı ağırlık ve aynı görünüm hedeflenir."], ["Süreklilik", "Müşterilerle tek seferlik satış yerine uzun vadeli tedarik ilişkisi kurulur."]],
      bilgiBaslik: "Firma bilgileri",
      bilgi: (F) => [["Unvan", F.unvan], ["Faaliyet alanı", "Plastik kova üretimi (enjeksiyon kalıplama)"], ["Adres", F.adres.join(", ")], ["Vergi dairesi ve no", F.vergi], ["MERSİS no", F.mersis], ["Ticaret sicil no", F.sicil]],
    },
    iletisim: {
      baslik: "İletişim", giris: "Fiyat teklifi, numune ve diğer talepler için Raypak Ambalaj ile iletişime geçilebilir.",
      tel: "Telefon", eposta: "E-posta", adres: "Adres", harita: "Haritada göster",
      formBaslik: "Teklif talep formu",
      alan: { ad: "Ad soyad", firma: "Firma", eposta: "E-posta", tel: "Telefon", hacim: "Hacim", sec: "Seçiniz", diger: "Diğer / birden fazla", adet: "Adet ya da tonaj", yer: "Teslim yeri (şehir ya da ülke)", mesaj: "Mesaj" },
      gonder: "E-postayı hazırla",
      not: "Düğmeye basıldığında e-posta uygulaması formdaki bilgilerle açılır; e-postanın gönderilmesi yeterlidir.",
      eksik: "Lütfen ad soyad ve e-posta alanlarını doldurunuz.",
      konu: "Teklif talebi",
    },
    alt: { tanim: "İstanbul İkitelli OSB'de enjeksiyon kalıplama yöntemiyle polipropilen kova üreten plastik ambalaj üreticisi.", sayfalar: "Sayfalar", iletisim: "İletişim", hak: "Tüm hakları saklıdır." },
    bulunamadi: { baslik: "Sayfa bulunamadı.", metin: "Adres değişmiş ya da hatalı yazılmış olabilir.", don: "Ana sayfaya dön" },
  },

  en: {
    ...ortak("en"),
    dilAdi: "English",
    temsili: "Illustrative image",
    menu: { urunler: "Products", uretim: "Manufacturing", hakkimizda: "Company", iletisim: "Contact", teklif: "Request a Quote", ac: "Open menu", kapat: "Close menu", anaSayfa: "Home", icerigeGec: "Skip to content" },
    meta: {
      ana: ["Raypak Ambalaj | Plastic Pail Manufacturer, Istanbul", "Raypak Ambalaj manufactures polypropylene plastic pails from 0.75 to 20 litres by injection moulding at its facility in İkitelli OSB, Istanbul."],
      urunler: ["Plastic Pails, 0.75–20 L | Raypak Ambalaj", "Polypropylene plastic pails from 0.75 to 20 litres, with or without lids. Wholesale manufacturing for the paint, chemical and construction chemical sectors."],
      uretim: ["Manufacturing Facility and Injection Moulding | Raypak Ambalaj", "Raypak Ambalaj's manufacturing facility in İkitelli OSB, Istanbul: injection moulding process, quality control, packing and shipping."],
      hakkimizda: ["Company | Raypak Ambalaj", "Raypak Ambalaj A.Ş. is a plastic packaging manufacturer producing polypropylene pails by injection moulding in İkitelli OSB, Istanbul."],
      iletisim: ["Contact and Quote Requests | Raypak Ambalaj", "Contact details, address and quote request form for plastic pail price quotes, samples and export enquiries to Raypak Ambalaj."],
      bulunamadi: ["Page not found | Raypak Ambalaj", "The requested page could not be found."],
    },
    giris: {
      ust: "Plastic packaging manufacturer, İkitelli OSB, Istanbul",
      baslik: "Industrial plastic pail manufacturing.",
      metin: "Raypak Ambalaj manufactures polypropylene pails from 0.75 to 20 litres by injection moulding at its facility in İkitelli Organised Industrial Zone, Istanbul.",
      b1: "Request a Quote", b2: "Product Range",
    },
    kimlik: [
      ["Manufacturing facility", "İkitelli OSB, Istanbul"],
      ["Process", "Injection moulding"],
      ["Product range", "0.75–20 L, 9 standard sizes"],
      ["Markets", "Domestic and export"],
    ],
    akis: { satir2: ["With lid", "Without lid", "Polypropylene", "Wholesale"], baslik: "Plastic pails from 0.75 to 20 litres.", metin: "Pails with or without lids are manufactured for paint, chemicals, construction chemicals and industrial use. Production is planned according to the requested size and quantity.", bag: "View the products" },
    tesis: {
      baslik: "Manufacturing takes place at the company's own facility.",
      metin: "The pails are manufactured at Raypak Ambalaj's own facility, on the company's own injection moulding machines. Keeping production under one roof allows clear commitments on lead time, quality and cost.",
      maddeler: [["Injection moulding", "Polypropylene is injected into the mould under high pressure and takes the shape of the pail."], ["Batch inspection", "Dimensions, weight and appearance are checked in every production batch."], ["Packing and shipping", "Pails are nested, palletised and shipped to domestic and international customers."]],
      bag: "View the manufacturing process",
    },
    sektor: { baslik: "Sectors served", liste: [
      ["Paint", "Water-based paints, primers and fillers", "kovalar"],
      ["Chemicals", "Industrial chemicals and cleaning products", "uretim-hatti"],
      ["Construction chemicals", "Putties, plasters, adhesives, insulation", "uretim-salonu"],
      ["Industrial", "Parts, consumables and general storage", "enjeksiyon-makineleri"],
    ] },
    surec: { baslik: "Manufacturing process", metin: "Every stage, from preparing the raw material to loading the pallet, is carried out at the Raypak Ambalaj facility.", adim: [
      ["Material preparation", "Polypropylene suited to the application is selected, dried and fed to the machine, with colour additive where required.", "hat"],
      ["Injection moulding", "The molten polymer is injected into the mould; the pail takes shape within seconds and is cooled and ejected.", "makine"],
      ["Quality control", "Dimensions, weight and appearance are checked in every batch; non-conforming parts are separated.", "kontrol"],
      ["Packing and shipping", "Pails are nested, palletised and shipped to domestic and international customers.", "sevkiyat"],
    ] },
    cagri: { baslik: "Request a price quote.", metin: "Once the size, quantity and delivery location are provided, a price quote is issued as soon as possible. International buyers are served with English proforma invoices and Incoterms® delivery terms.", form: "Quote request form" },
    urunler: {
      baslik: "Products", giris: "Polypropylene plastic pails from 0.75 to 20 litres, with or without lids.",
      hacimBaslik: "Standard sizes", hacimMetin: "Pails are manufactured in the sizes below. The drawings are to scale relative to each other. Sizes not listed can be requested.",
      kapak: "With or without lid",
      secenekBaslik: "Product options",
      secenek: [["Lid", "With or without lid"], ["Handle", "Plastic or metal handle"], ["Colour", "Natural, or the requested colour with colour additive"], ["Branding", "Unbranded; labels or print are applied by the customer"], ["Packing", "Nested, in cartons or on stretch-wrapped pallets"]],
      alanBaslik: "Applications",
    },
    uretimSayfa: {
      baslik: "Manufacturing", giris: "Raypak Ambalaj manufactures its pails by injection moulding at its own facility in İkitelli OSB, Istanbul.",
      tesisBaslik: "Manufacturing facility",
      tesis: ["Raypak Ambalaj's manufacturing facility is located in İkitelli Organised Industrial Zone, one of Istanbul's main industrial areas.", "Production is carried out on the company's own injection moulding machines. Material preparation, moulding, inspection and packing take place at the same facility, so the process can be followed from start to finish."],
      kaliteBaslik: "Quality control",
      kaliteMetin: "The following checks are carried out in every production batch.",
      kalite: [["Dimensions", "Rim diameter, height and wall thickness are measured."], ["Weight", "Deviation from the target weight of each size is checked."], ["Appearance", "Surface, colour and mould marks are inspected visually."], ["Lid and handle fit", "The fit of lids and handles is checked on products supplied with them."]],
      hamBaslik: "Raw material",
      ham: "Production mainly uses PP copolymer and PP random polypropylene. PP copolymer is used for products that need impact resistance and low-temperature performance; PP random is preferred where a glossier, clearer surface is required. Material is sourced from several producers to secure continuity of production.",
      sevkBaslik: "Packing and shipping",
      sevk: [["Nesting", "Pails are nested to reduce transport volume."], ["Palletising", "Products are supplied in cartons or on stretch-wrapped pallets."], ["Export", "English proforma invoices, Incoterms® delivery terms and export documents are prepared for international shipments."]],
    },
    hakkimizda: {
      baslik: "Company", giris: "Raypak Ambalaj A.Ş. is a plastic packaging manufacturer operating in İkitelli Organised Industrial Zone, Istanbul.",
      kimBaslik: "Raypak Ambalaj",
      kim: ["Raypak Ambalaj A.Ş. is an industrial company established to manufacture plastic packaging. Its core activity is the production of industrial pails from polypropylene by injection moulding.", "Products are manufactured unbranded and sold wholesale. Customers label the pails with their own brand or use them as they are."],
      nasilBaslik: "Approach to manufacturing",
      nasil: ["Production takes place at the company's facility in İkitelli OSB, with its own equipment. This allows clear commitments on lead time, quality and cost.", "Raw material suited to each product's application is selected, and production is inspected batch by batch."],
      ilkeBaslik: "Principles",
      ilke: [["Clarity", "Clear, measurable information on quotes, lead times and product specifications."], ["Consistency", "The same dimensions, weight and appearance in every batch."], ["Continuity", "Long-term supply relationships rather than one-off sales."]],
      bilgiBaslik: "Company details",
      bilgi: (F) => [["Company", F.unvan], ["Activity", "Plastic pail manufacturing (injection moulding)"], ["Address", F.adres.join(", ")], ["Tax office and no.", F.vergi], ["MERSİS no.", F.mersis], ["Trade registry no.", F.sicil]],
    },
    iletisim: {
      baslik: "Contact", giris: "Raypak Ambalaj can be contacted for price quotes, samples and other enquiries.",
      tel: "Phone", eposta: "Email", adres: "Address", harita: "Show on map",
      formBaslik: "Quote request form",
      alan: { ad: "Full name", firma: "Company", eposta: "Email", tel: "Phone", hacim: "Size", sec: "Select", diger: "Other / several", adet: "Quantity or tonnage", yer: "Delivery location (city or country)", mesaj: "Message" },
      gonder: "Prepare the email",
      not: "When the button is pressed, the email application opens with the details from the form; the email then only needs to be sent.",
      eksik: "Please fill in the full name and email fields.",
      konu: "Quote request",
    },
    alt: { tanim: "Plastic packaging manufacturer producing polypropylene pails by injection moulding in İkitelli OSB, Istanbul.", sayfalar: "Pages", iletisim: "Contact", hak: "All rights reserved." },
    bulunamadi: { baslik: "Page not found.", metin: "The address may have changed or been mistyped.", don: "Back to the home page" },
  },
};
