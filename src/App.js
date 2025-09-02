import React, { useEffect, useState, useMemo } from "react";
import "./style.css"; // mevcut animasyon/stiller – dokunulmadı

//////////////////// GLOBAL FONT: MANROPE (dokunulmadı) ////////////////////
const GlobalFont = () => {
  const href =
    "https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&display=swap";
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link rel="stylesheet" href={href} />
      <style>
        {[
          "*{",
          "  font-family: 'Manrope', system-ui, -apple-system, 'Segoe UI',",
          "               Roboto, 'Helvetica Neue', Arial, 'Noto Sans',",
          "               'Apple Color Emoji','Segoe UI Emoji','Segoe UI Symbol';",
          "}",
        ].join("\n")}
      </style>
    </>
  );
};

//////////////////// YÜZEN GERİ BUTONU (dokunulmadı) ////////////////////
const BackFab = ({ onClick, to = "home" }) => {
  const DIAMETER = 56;
  const ICON = 34;
  const iconOffsetX = -0.5;
  return (
    <button
      className="fab-pulse"
      onClick={onClick}
      aria-label={"Geri (" + to + ")"}
      title="Geri"
      style={{
        position: "fixed",
        top: "calc(12px + env(safe-area-inset-top, 0px))",
        left: 14,
        zIndex: 1000,
        width: DIAMETER,
        height: DIAMETER,
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #10b981, #065f46)",
        color: "#fff",
        border: "none",
        boxShadow: "0 12px 28px rgba(0,0,0,.24)",
        cursor: "pointer",
        transition: "transform .16s ease, box-shadow .16s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-1px)";
        e.currentTarget.style.boxShadow = "0 16px 36px rgba(0,0,0,.28)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 12px 28px rgba(0,0,0,.24)";
      }}
    >
      <svg
        width={ICON}
        height={ICON}
        viewBox="0 0 24 24"
        style={{ display: "block", transform: "translateX(" + iconOffsetX + "px)" }}
      >
        <path
          d="M15.75 4.5l-7.5 7.5 7.5 7.5"
          fill="none"
          stroke="white"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
};

//////////////////// DİL METİNLERİ (dokunulmadı) ////////////////////////
const I18N = {
  tr: {
    welcome: (t) => (t ? "Hoşgeldiniz (Masa " + t + ")" : "Hoşgeldiniz"),
    goMenu: "Menüye Git",
    callWaiter: "Garson Çağır",
    enterTable: "Masa Numaranızı Giriniz",
    tableNo: "Masa No",
    cancel: "İptal",
    confirmTitle: "Masa Onaylandı",
    waiterComing:
      "Garson birazdan masanıza gelecek. Keyifli zaman geçirmenizi dileriz.",
    ok: "Tamam",
    addToCart: "Sepete Ekle",
    added: "sepete eklendi",
  },
  en: {
    welcome: (t) => (t ? "Welcome (Table " + t + ")" : "Welcome"),
    goMenu: "Go to Menu",
    callWaiter: "Call Waiter",
    enterTable: "Enter Your Table Number",
    tableNo: "Table No",
    cancel: "Cancel",
    confirmTitle: "Table Confirmed",
    waiterComing: "A waiter will be with you shortly. Enjoy your time!",
    ok: "OK",
    addToCart: "Add to Cart",
    added: "added to cart",
  },
};

//////////////////// VERİ: KATEGORİ & ÜRÜN //////////////////
const CATEGORIES = [
  { key: "waffle", image: "/waffle.jpg", label: { tr: "Waffle", en: "Waffle" } },
  { key: "pancake", image: "/pankek.jpg", label: { tr: "Pankek", en: "Pancake" } },
  { key: "muhallebi", image: "/muhallebi.jpg", label: { tr: "Muhallebi", en: "Milk Pudding" } },
  { key: "ekstra", image: "/ekstra.jpg", label: { tr: "Ekstra", en: "Extras" } },
  { key: "worldcoffee", image: "/kahve.jpg", label: { tr: "Dünya Kahveleri", en: "World Coffees" } },
  { key: "hotdrinks", image: "/sicak.jpg", label: { tr: "Sıcak İçecekler", en: "Hot Drinks" } },
  { key: "colddrinks", image: "/soguk.jpg", label: { tr: "Soğuk İçecekler", en: "Cold Drinks" } },
  { key: "new", image: "/yeni.jpg", label: { tr: "Yeni Ürünler", en: "New Items" } },
  { key: "icecream", image: "/dondurma.jpg", label: { tr: "Dondurma", en: "Ice Cream" } },
  { key: "madlen", image: "/cikolata.jpg", label: { tr: "Madlen Çikolata", en: "Madlen Chocolate" } },
];

const PRODUCTS = {
  waffle: [
    {
      id: "w_classic",
      price: 250,
      image: "/waffle.jpg",
      tr: {
        name: "Klasik Waffle",
        desc:
          "Sütlü Çikolata Sos, Muz, Çilek, Toz Fındık, Yer Fıstığı, Portakal Kabuğu, Beyaz Çikolata Sos (Ürün görseldeki ile farklılık gösterebilir.)",
      },
      en: { name: "Classic Waffle", desc: "Milk chocolate, banana, strawberry, nuts (illustrative image)." },
    },
    {
      id: "w_build",
      price: 250,
      image: "/waffle.jpg",
      tr: { name: "Kendi Waffle'ını Kendi Yap", desc: "Seçtiğin malzemelerle." },
      en: { name: "Build Your Own Waffle", desc: "With your chosen toppings." },
    },
    { id: "w_snack", price: 250, image: "/waffle.jpg",
      tr: { name: "Atıştırmalık Waffle", desc: "" },
      en: { name: "Snack Waffle", desc: "" },
    },
    {
      id: "w_birthday",
      price: 480,
      image: "/waffle.jpg",
      tr: {
        name: "Doğum Günü Waffle",
        desc:
          "Sütlü & bitter çikolata, muz, kivi, çilek, ananas, bonibon, toz Antep fıstığı, renkli pasta süsü, beyaz & frambuaz çikolata.",
      },
      en: { name: "Birthday Waffle", desc: "Rich mixed fruits & chocolates." },
    },
    {
      id: "w_beydagi",
      price: 250,
      image: "/waffle.jpg",
      tr: {
        name: "Beydağı Waffle",
        desc: "Beyaz çikolata, muz, ananas, çilek, toz rulokat, toz bisküvi, sütlü çikolata.",
      },
      en: { name: "Beydagi Waffle", desc: "White & milk chocolate, fruits." },
    },
    {
      id: "w_child",
      price: 250,
      image: "/waffle.jpg",
      tr: {
        name: "Çocuk Waffle",
        desc: "Sütlü çikolata, muz, kivi, çilek, toz fındık, toz Antep fıstığı, bonibon, bitter pasta süsü, beyaz çikolata.",
      },
      en: { name: "Kids Waffle", desc: "Milk chocolate and colorful toppings." },
    },
    {
      id: "w_karadeniz",
      price: 250,
      image: "/waffle.jpg",
      tr: { name: "Karadeniz Waffle", desc: "Sütlü çikolata, muz, çilek, toz fındık." },
      en: { name: "Black Sea Waffle", desc: "Milk chocolate, banana, strawberry, hazelnut." },
    },
    {
      id: "w_oreo",
      price: 250,
      image: "/waffle.jpg",
      tr: { name: "Oreolu Waffle", desc: "Sütlü çikolata, muz, toz oreo, toz Antep fıstığı, beyaz çikolata." },
      en: { name: "Oreo Waffle", desc: "Oreo crumbs, chocolates, banana." },
    },
    {
      id: "w_tropical",
      price: 250,
      image: "/waffle.jpg",
      tr: {
        name: "Tropikal Waffle",
        desc:
          "Muz, kivi, çilek, sarı & yeşil kiraz, hindistan cevizi, bitter & beyaz çikolata, toz fındık.",
      },
      en: { name: "Tropical Waffle", desc: "Banana, kiwi, strawberry, coconut, chocolates." },
    },
    {
      id: "w_cikolata",
      price: 250,
      image: "/waffle.jpg",
      tr: {
        name: "Çikolata Waffle",
        desc:
          "Sütlü & bitter çikolata, muz, kivi, çilek, toz Antep fıstığı, toz fındık, pirinç patlağı.",
      },
      en: { name: "Chocolate Waffle", desc: "Milk & dark chocolate, fruits, crispies." },
    },
    {
      id: "w_rose",
      price: 250,
      image: "/waffle.jpg",
      tr: {
        name: "Gül Pembe Waffle",
        desc: "Frambuaz çikolata, çilek, kırmızı kiraz, frambuaz pirinç patlağı, toz fındık.",
      },
      en: { name: "Rose Pink Waffle", desc: "Raspberry chocolate, strawberry, pink vibes." },
    },
    {
      id: "w_caramel",
      price: 250,
      image: "/waffle.jpg",
      tr: {
        name: "Karamel Waffle",
        desc: "Karamel & sütlü çikolata, muz, çilek, toz Antep fıstığı, toz fındık, tutti frutti.",
      },
      en: { name: "Caramel Waffle", desc: "Caramel & milk chocolate with fruits." },
    },
    {
      id: "w_karbeyaz",
      price: 250,
      image: "/waffle.jpg",
      tr: {
        name: "Karbeyaz Waffle",
        desc: "Hindistan cevizli çikolata, çilek, muz, beyaz pirinç patlağı, yer fıstığı.",
      },
      en: { name: "Snow-White Waffle", desc: "Coconut chocolate, fruits, peanuts." },
    },
  ],

  // PANKEK (dokunulmadı)
  pancake: [
    {
      id: "p_dag",
      price: 180,
      image: "/pankek.jpg",
      tr: { name: "Dağ Pankek", desc: "Beyaz çikolata, çilek, muz, toz rulokat, toz bisküvi, sütlü çikolata sos." },
      en: { name: "Mountain Pancake", desc: "White chocolate, strawberry, banana, wafer-roll crumbs, biscuit crumbs, milk chocolate sauce." },
    },
    {
      id: "p_build",
      price: 180,
      image: "/pankek.jpg",
      tr: { name: "Kendi Pankekini Kendin Yap", desc: "" },
      en: { name: "Build Your Own Pancake", desc: "" },
    },
    {
      id: "p_oreo",
      price: 180,
      image: "/pankek.jpg",
      tr: { name: "Oreolu Pankek", desc: "Sütlü çikolata sos, muz, toz oreo, toz Antep fıstığı, beyaz çikolata sos." },
      en: { name: "Oreo Pancake", desc: "Milk chocolate sauce, banana, Oreo crumbs, pistachio crumbs, white chocolate sauce." },
    },
    {
      id: "p_karadeniz",
      price: 180,
      image: "/pankek.jpg",
      tr: { name: "Karadeniz Pankek", desc: "Sütlü çikolata sos, muz, çilek, toz fındık, sütlü çikolata sos." },
      en: { name: "Black Sea Pancake", desc: "Milk chocolate sauce, banana, strawberry, hazelnut crumbs, milk chocolate sauce." },
    },
    {
      id: "p_tropikal",
      price: 180,
      image: "/pankek.jpg",
      tr: { name: "Tropikal Pankek", desc: "Beyaz çikolata sos, muz, kivi, toz fındık, bitter pasta süsü, hindistan cevizi tozu, bitter çikolata sos." },
      en: { name: "Tropical Pancake", desc: "White chocolate sauce, banana, kiwi, hazelnut crumbs, dark sprinkles, coconut flakes, dark chocolate sauce." },
    },
    {
      id: "p_cikolata",
      price: 180,
      image: "/pankek.jpg",
      tr: { name: "Çikolata Pankek", desc: "Sütlü çikolata sos, muz, kivi, çilek, toz fındık, bitter pasta süsü, sütlü & bitter pirinç patlağı, bitter çikolata sos." },
      en: { name: "Chocolate Pancake", desc: "Milk chocolate sauce, banana, kiwi, strawberry, hazelnut crumbs, dark sprinkles, milk & dark crisped rice, dark chocolate sauce." },
    },
    {
      id: "p_karamel",
      price: 180,
      image: "/pankek.jpg",
      tr: { name: "Karamel Pankek", desc: "Karamel çikolata, sütlü çikolata, banana, strawberry, hazelnut crumbs, pistachio crumbs, caramel chocolate sauce." },
      en: { name: "Caramel Pancake", desc: "Caramel chocolate, milk chocolate, banana, strawberry, hazelnut crumbs, pistachio crumbs, caramel chocolate sauce." },
    },
    {
      id: "p_gul_pembe",
      price: 180,
      image: "/pankek.jpg",
      tr: { name: "Gül Pembe Pankek", desc: "Frambuaz çikolata sos, çilek, frambuaz pirinç patlağı, toz fındık, frambuaz çikolata sos." },
      en: { name: "Rose Pink Pancake", desc: "Raspberry chocolate sauce, strawberry, raspberry crisped rice, hazelnut crumbs, raspberry chocolate sauce." },
    },
    {
      id: "p_klasik",
      price: 180,
      image: "/pankek.jpg",
      tr: { name: "Klasik Pankek", desc: "Beyaz çikolata sos, muz, kivi, çilek, toz fındık, yer fıstığı, sütlü çikolata sos." },
      en: { name: "Classic Pancake", desc: "White chocolate sauce, banana, kiwi, strawberry, hazelnut crumbs, peanuts, milk chocolate sauce." },
    },
    {
      id: "p_beyaz",
      price: 180,
      image: "/pankek.jpg",
      tr: { name: "Beyaz Pankek", desc: "Beyaz çikolata sos, muz, çilek, beyaz pirinç patlağı, yer fıstığı, hindistan cevizi tozu, beyaz çikolata sos." },
      en: { name: "White Pancake", desc: "White chocolate sauce, banana, strawberry, white crisped rice, peanuts, coconut flakes, white chocolate sauce." },
    },
  ],

  // MUHALLEBİ (dokunulmadı)
  muhallebi: [
    { id: "mu_mualla", price: 160, image: "/muhallebi.jpg",
      tr: { name: "Mualla", desc: "Taze çilek, muz, bisküvi ve soğuk muhallebi ile servis edilir." },
      en: { name: "Mualla", desc: "Served with fresh strawberry, banana, biscuit and cold milk pudding." },
    },
    { id: "mu_makbule", price: 180, image: "/muhallebi.jpg",
      tr: { name: "Makbule", desc: "Damla sakızlı muhallebi, üzerinde toz Antep fıstığı ile servis edilir." },
      en: { name: "Makbule", desc: "Mastic-flavored pudding topped with ground pistachio." },
    },
    { id: "mu_mebrure", price: 190, image: "/muhallebi.jpg",
      tr: { name: "Mebrure", desc: "Muhallebi, Belçika çikolatası ve Fransız bisküvisiyle. Sütlü/Bitter/Beyaz seçenekleri." },
      en: { name: "Mebrure", desc: "Pudding with Belgian chocolate and French biscuit. Milk/Dark/White options." },
    },
    { id: "mu_saksi", price: 210, image: "/muhallebi.jpg",
      tr: { name: "Saksı", desc: "Muhallebi; muz, çilek, çikolata, bebe bisküvisi, oreo ve jelibon ile. Sütlü/Beyaz/Bitter seçenekleri." },
      en: { name: "Saksı", desc: "Pudding with banana, strawberry, chocolate, baby biscuit, Oreo and gummies. Milk/White/Dark options." },
    },
    { id: "mu_muzeyyen", price: 200, image: "/muhallebi.jpg",
      tr: { name: "Müzeyyen", desc: "Yağ/şeker içermeyen krep üzerinde seçtiğiniz çikolata, muz ve çilek. Sütlü/Beyaz/Bitter." },
      en: { name: "Müzeyyen", desc: "Light crepe topped with your chocolate choice, banana and strawberry." },
    },
    { id: "mu_nebahat", price: 150, image: "/muhallebi.jpg",
      tr: { name: "Nebahat", desc: "Kedi dili üzerinde özel kahvesiyle, özel kreması ve kakao ile servis." },
      en: { name: "Nebahat", desc: "Ladyfinger soaked with special coffee, served with house cream and cocoa." },
    },
    { id: "mu_munevver", price: 210, image: "/muhallebi.jpg",
      tr: { name: "Münevver", desc: "Waffle hamuru üstüne muz, çikolata, Fransız bisküvisi ve beyaz çikolata & Antep fıstığı süslemesi." },
      en: { name: "Münevver", desc: "On waffle dough with banana, chocolate, biscuit; decorated with white chocolate & pistachio." },
    },
    { id: "mu_mehpare", price: 280, image: "/muhallebi.jpg",
      tr: { name: "Mehpare", desc: "Taze çilek, eritilmiş çikolata, Fransız bisküvisi; istekle krem şanti. Sütlü/Beyaz/Bitter." },
      en: { name: "Mehpare", desc: "Fresh strawberry, melted chocolate, biscuit; optional whipped cream." },
    },
    { id: "mu_meftun", price: 200, image: "/muhallebi.jpg",
      tr: { name: "Meftun", desc: "Light krep üstüne muhallebi, çikolata, muz; süslemede Antep fıstığı, yer fıstığı ve çikolata." },
      en: { name: "Meftun", desc: "Light crepe topped with pudding, chocolate, banana; pistachio & peanut decoration." },
    },
    { id: "mu_oreolu_mualla", price: 160, image: "/muhallebi.jpg",
      tr: { name: "Oreolu Mualla", desc: "" },
      en: { name: "Oreo Mualla", desc: "" },
    },
    { id: "mu_mibriban", price: 240, image: "/muhallebi.jpg",
      tr: { name: "Mibriban", desc: "Kırık fıstık ve fıstıklı çikolata ile zenginleştirilmiş muhallebi." },
      en: { name: "Mibriban", desc: "Pudding enriched with crushed pistachio and pistachio chocolate." },
    },
    { id: "mu_melahat", price: 240, image: "/muhallebi.jpg",
      tr: { name: "Melahat", desc: "Lotus bisküvi ve enfes karamel çikolata, muhallebiyle birleşiyor." },
      en: { name: "Melahat", desc: "Lotus biscuit and delicious caramel chocolate with pudding." },
    },
    { id: "mu_mukaddes", price: 240, image: "/muhallebi.jpg",
      tr: { name: "Mukaddes", desc: "Red velvet kek, frambuaz çikolata ve muhallebi ile özel tatlı." },
      en: { name: "Mukaddes", desc: "Red velvet cake with raspberry chocolate and pudding." },
    },
    { id: "mu_mucella", price: 200, image: "/muhallebi.jpg",
      tr: { name: "Mücella", desc: "Muhallebi, tel kadayıf ve çikolatanın mükemmel uyumu." },
      en: { name: "Mücella", desc: "Perfect harmony of pudding, shredded kadayif and chocolate." },
    },
    { id: "mu_kavanoz", price: 290, image: "/muhallebi.jpg",
      tr: { name: "Kendi Kavanozu Kendin Yap", desc: "Kendi Kavanozu Kendin Yap." },
      en: { name: "Build Your Own Jar", desc: "Build your own pudding jar." },
    },
    { id: "mu_dubai_mualla", price: 300, image: "/muhallebi.jpg",
      tr: { name: "Dubai Mualla", desc: "Muhallebi, Antep fıstığı çikolata sosu, tel kadayıf, kırık Antep fıstığı, sütlü çikolata sosu." },
      en: { name: "Dubai Mualla", desc: "Pudding with pistachio chocolate sauce, kadayif, crushed pistachio and milk chocolate sauce." },
    },
  ],

  // EKSTRA (dokunulmadı)
  ekstra: [
    {
      id: "ex_firinda_sutlac",
      price: 160,
      image: "/ekstra.jpg",
      tr: { name: "Fırında Sütlaç", desc: "" },
      en: { name: "Baked Rice Pudding", desc: "" },
    },
    {
      id: "ex_fondu",
      price: 206,
      image: "/ekstra.jpg",
      tr: {
        name: "Fondü",
        desc: "Belçika çikolatası, mevsim meyvesi ile gerçek çikolata tadını yakalayın..",
      },
      en: {
        name: "Fondue",
        desc: "Belgian chocolate with seasonal fruits.",
      },
    },
  ],

  // DÜNYA KAHVELERİ (dokunulmadı)
  worldcoffee: [
    { id: "wc_macchiato", price: 90, image: "/kahve.jpg",
      tr: { name: "Macchiato", desc: "" },
      en: { name: "Macchiato", desc: "" },
    },
    { id: "wc_latte", price: 100, image: "/kahve.jpg",
      tr: { name: "Latte", desc: "" },
      en: { name: "Latte", desc: "" },
    },
    { id: "wc_mocha", price: 90, image: "/kahve.jpg",
      tr: { name: "Mocha", desc: "" },
      en: { name: "Mocha", desc: "" },
    },
    { id: "wc_americano", price: 85, image: "/kahve.jpg",
      tr: { name: "Americano", desc: "" },
      en: { name: "Americano", desc: "" },
    },
    { id: "wc_double_espresso", price: 82, image: "/kahve.jpg",
      tr: { name: "Double Espresso", desc: "" },
      en: { name: "Double Espresso", desc: "" },
    },
    { id: "wc_espresso", price: 70, image: "/kahve.jpg",
      tr: { name: "Espresso", desc: "" },
      en: { name: "Espresso", desc: "" },
    },
    { id: "wc_filter", price: 80, image: "/kahve.jpg",
      tr: { name: "Filtre Kahve", desc: "" },
      en: { name: "Filter Coffee", desc: "" },
    },
  ],

  // SICAK İÇECEKLER (dokunulmadı)
  hotdrinks: [
    { id: "hd_cay", price: 25, image: "/sicak.jpg",
      tr: { name: "Çay", desc: "" },
      en: { name: "Tea", desc: "" },
    },
    { id: "hd_yasemin", price: 75, image: "/sicak.jpg",
      tr: { name: "Yasemin", desc: "" },
      en: { name: "Jasmine Tea", desc: "" },
    },
    { id: "hd_yesilcay", price: 75, image: "/sicak.jpg",
      tr: { name: "Yeşilçay", desc: "" },
      en: { name: "Green Tea", desc: "" },
    },
    { id: "hd_nane_limon", price: 55, image: "/sicak.jpg",
      tr: { name: "Nane & Limon", desc: "" },
      en: { name: "Mint & Lemon", desc: "" },
    },
    { id: "hd_kusburnu", price: 55, image: "/sicak.jpg",
      tr: { name: "Kuşburnu", desc: "" },
      en: { name: "Rosehip Tea", desc: "" },
    },
    { id: "hd_ihlamur", price: 55, image: "/sicak.jpg",
      tr: { name: "Ihlamur", desc: "" },
      en: { name: "Linden Tea", desc: "" },
    },
    { id: "hd_cikolatali_turk_kahvesi", price: 80, image: "/sicak.jpg",
      tr: { name: "Çikolatalı Türk Kahvesi", desc: "Yoğun aroması ve tatlı çikolata lezzetiyle sizi kendine hayran bırakacak." },
      en: { name: "Chocolate Turkish Coffee", desc: "Rich aroma with a sweet chocolate delight." },
    },
    { id: "hd_adacayi", price: 75, image: "/sicak.jpg",
      tr: { name: "Adaçayı", desc: "" },
      en: { name: "Sage Tea", desc: "" },
    },
    { id: "hd_rezene", price: 75, image: "/sicak.jpg",
      tr: { name: "Rezene Çayı", desc: "" },
      en: { name: "Fennel Tea", desc: "" },
    },
    { id: "hd_zencefil_limon", price: 55, image: "/sicak.jpg",
      tr: { name: "Zencefil & Limon", desc: "" },
      en: { name: "Ginger & Lemon", desc: "" },
    },
    { id: "hd_papatya", price: 75, image: "/sicak.jpg",
      tr: { name: "Papatya Çayı", desc: "" },
      en: { name: "Chamomile Tea", desc: "" },
    },
    { id: "hd_menengic", price: 75, image: "/sicak.jpg",
      tr: { name: "Menengiç Kahve", desc: "" },
      en: { name: "Menengic Coffee", desc: "" },
    },
    { id: "hd_dibek", price: 75, image: "/sicak.jpg",
      tr: { name: "Dibek Kahve", desc: "" },
      en: { name: "Dibek Coffee", desc: "" },
    },
    { id: "hd_turk", price: 70, image: "/sicak.jpg",
      tr: { name: "Türk Kahve", desc: "" },
      en: { name: "Turkish Coffee", desc: "" },
    },
    { id: "hd_sutlu_turk", price: 90, image: "/sicak.jpg",
      tr: { name: "Sütlü Türk Kahve", desc: "" },
      en: { name: "Turkish Coffee with Milk", desc: "" },
    },
    { id: "hd_salep", price: 105, image: "/sicak.jpg",
      tr: { name: "Salep", desc: "" },
      en: { name: "Salep", desc: "" },
    },
    { id: "hd_sicak_cikolata", price: 120, image: "/sicak.jpg",
      tr: { name: "Sıcak Çikolata", desc: "" },
      en: { name: "Hot Chocolate", desc: "" },
    },
    { id: "hd_balli_sut", price: 80, image: "/sicak.jpg",
      tr: { name: "Ballı Süt", desc: "" },
      en: { name: "Honey Milk", desc: "" },
    },
    { id: "hd_sicak_sut", price: 55, image: "/sicak.jpg",
      tr: { name: "Sıcak Süt", desc: "" },
      en: { name: "Hot Milk", desc: "" },
    },
    { id: "hd_damla_sakizli", price: 90, image: "/sicak.jpg",
      tr: { name: "Damla Sakızlı Türk Kahvesi", desc: "Geleneksel Türk kahvesine eşsiz bir dokunuş: Damla Sakızlı Türk Kahvesi." },
      en: { name: "Mastic Turkish Coffee", desc: "A unique twist on Turkish coffee with mastic." },
    },
    { id: "hd_tarcinli", price: 80, image: "/sicak.jpg",
      tr: { name: "Tarçınlı Türk Kahvesi", desc: "İncecik öğütülmüş kahve çekirdeklerinin, tarçınla buluştuğu bu eşsiz lezzet, her yudumda sizi sarmalayan bir keyif sunar." },
      en: { name: "Cinnamon Turkish Coffee", desc: "Finely ground coffee with cinnamon—comfort in every sip." },
    },
    { id: "hd_portakalli", price: 80, image: "/sicak.jpg",
      tr: { name: "Portakallı Türk Kahvesi", desc: "Taze portakalın canlandırıcı aromasıyla zenginleştirilmiş bu özel kahve, içtiğinizde sizi taze bir esintiyle karşılar." },
      en: { name: "Orange Turkish Coffee", desc: "Enriched with the refreshing aroma of fresh orange." },
    },
  ],

  // SOĞUK İÇECEKLER (dokunulmadı)
  colddrinks: [
    { id: "so_meyveli_soda", price: 60, image: "/soguk.jpg",
      tr: { name: "Meyveli Soda", desc: "" },
      en: { name: "Fruit Soda", desc: "" },
    },
    { id: "so_su", price: 20, image: "/soguk.jpg",
      tr: { name: "Su", desc: "" },
      en: { name: "Water", desc: "" },
    },
    { id: "so_fanta", price: 60, image: "/soguk.jpg",
      tr: { name: "Fanta", desc: "" },
      en: { name: "Fanta", desc: "" },
    },
    { id: "so_cola", price: 60, image: "/soguk.jpg",
      tr: { name: "Coca Cola", desc: "" },
      en: { name: "Coca-Cola", desc: "" },
    },
    { id: "so_fuse_tea", price: 50, image: "/soguk.jpg",
      tr: { name: "Fuse Tea", desc: "" },
      en: { name: "Fuse Tea", desc: "" },
    },
    { id: "so_redbull", price: 60, image: "/soguk.jpg",
      tr: { name: "Redbull", desc: "" },
      en: { name: "Red Bull", desc: "" },
    },
    { id: "so_cappy", price: 50, image: "/soguk.jpg",
      tr: { name: "Cappy", desc: "" },
      en: { name: "Cappy", desc: "" },
    },
    { id: "so_soda", price: 50, image: "/soguk.jpg",
      tr: { name: "Soda", desc: "" },
      en: { name: "Soda", desc: "" },
    },
    { id: "so_churchill", price: 80, image: "/soguk.jpg",
      tr: { name: "Churchill", desc: "Limon, tuz ve soda karışımı." },
      en: { name: "Churchill", desc: "Soda with lemon and salt." },
    },
    { id: "so_frozen", price: 95, image: "/soguk.jpg",
      tr: { name: "Frozen", desc: "Antep fıstığı, vanilya, karadut, limon, çikolata, kavun ve vişne seçenekleriyle." },
      en: { name: "Frozen", desc: "Available in pistachio, vanilla, blackberry, lemon, chocolate, melon and sour cherry." },
    },
    { id: "so_naneli_limonata", price: 90, image: "/soguk.jpg",
      tr: { name: "Naneli Limonata", desc: "" },
      en: { name: "Mint Lemonade", desc: "" },
    },
    { id: "so_limonata", price: 90, image: "/soguk.jpg",
      tr: { name: "Limonata", desc: "" },
      en: { name: "Lemonade", desc: "" },
    },
    { id: "so_milkshake", price: 110, image: "/soguk.jpg",
      tr: { name: "Milkshake", desc: "Antep fıstığı, vanilya, karadut, limon, çikolata, kavun ve vişne seçenekleriyle." },
      en: { name: "Milkshake", desc: "Pistachio, vanilla, blackberry, lemon, chocolate, melon and sour cherry options." },
    },
    { id: "so_ice_latte", price: 100, image: "/soguk.jpg",
      tr: { name: "Ice Latte", desc: "" },
      en: { name: "Iced Latte", desc: "" },
    },
    { id: "so_frappe_oreo", price: 100, image: "/soguk.jpg",
      tr: { name: "Frappe Oreo", desc: "" },
      en: { name: "Oreo Frappe", desc: "" },
    },
    { id: "so_ice_mocha", price: 90, image: "/soguk.jpg",
      tr: { name: "Ice Mocha", desc: "" },
      en: { name: "Iced Mocha", desc: "" },
    },
    { id: "so_smoothie", price: 90, image: "/soguk.jpg",
      tr: { name: "Smoothie", desc: "Antep fıstığı, vanilya, karadut, limon, çikolata, kavun ve vişne seçenekleriyle." },
      en: { name: "Smoothie", desc: "Pistachio, vanilla, blackberry, lemon, chocolate, melon and sour cherry options." },
    },
    { id: "so_portakal_suyu", price: 90, image: "/soguk.jpg",
      tr: { name: "Portakal Suyu", desc: "" },
      en: { name: "Orange Juice", desc: "" },
    },
    { id: "so_yaban_mersini", price: 100, image: "/soguk.jpg",
      tr: { name: "Yaban Mersini Suyu", desc: "" },
      en: { name: "Blueberry Juice", desc: "" },
    },
    { id: "so_karadut_suyu", price: 100, image: "/soguk.jpg",
      tr: { name: "Karadut Suyu", desc: "" },
      en: { name: "Mulberry Juice", desc: "" },
    },
  ],

  // YENİ ÜRÜNLER (dokunulmadı)
  new: [
    {
      id: "n_maksude",
      price: 140,
      image: "/yeni.jpg",
      tr: {
        name: "Maksude",
        desc:
          "Yağ ve şeker içermeyen krep hamuru içerisine muz, süsleme olarak da lubeca ile servis edilir.",
      },
      en: {
        name: "Maksude",
        desc: "Oil- and sugar-free crepe with banana; served with Lubeca.",
      },
    },
    {
      id: "n_muzlu_susi",
      price: 110,
      image: "/yeni.jpg",
      tr: {
        name: "Muzlu Suşi",
        desc:
          "Krep hamuruna muz sarılarak, süsleme olarak pudra şekeri ve lubeca ile servis edilir. Beyaz, bitter ve sütlü seçeneği ile.",
      },
      en: {
        name: "Banana Sushi",
        desc: "Banana rolled in crepe; powdered sugar & Lubeca. Milk/White/Dark options.",
      },
    },
    {
      id: "n_bohca",
      price: 200,
      image: "/yeni.jpg",
      tr: {
        name: "Bohça",
        desc:
          "Krep hamuru içerisine muhallebi, çikolata, taze çilek ve muz; tarçın ile servis edilir. Sütlü/Bitter/Beyaz seçenekleri.",
      },
      en: {
        name: "Bohça",
        desc: "Crepe with pudding, chocolate, fresh strawberry & banana; cinnamon. Milk/Dark/White options.",
      },
    },
    {
      id: "n_macide",
      price: 230,
      image: "/yeni.jpg",
      tr: {
        name: "Macide",
        desc:
          "Krep hamurunun içerisinde muhallebi, taze çilek ve muz ile servis edilir. Süslemede Antep fıstığı kullanılır. Sütlü/Bitter/Beyaz seçenekleri.",
      },
      en: {
        name: "Macide",
        desc: "Crepe with pudding, strawberry & banana; topped with pistachio. Milk/Dark/White.",
      },
    },
    {
      id: "n_mualla_pizza",
      price: 300,
      image: "/yeni.jpg",
      tr: {
        name: "Mualla Pizza",
        desc:
          "Yağ ve şeker içermeyen hamurun üzerine lubeca sürülür; çilek, muz, fındık, Antep fıstığı, Oreo, bebe bisküvisi, Lotus bisküvi ve yer fıstığı ile servis edilir.",
      },
      en: {
        name: "Mualla Pizza",
        desc: "Light base with Lubeca; strawberry, banana, hazelnut, pistachio, Oreo, baby biscuit, Lotus biscuit, peanuts.",
      },
    },
    {
      id: "n_nebiha",
      price: 300,
      image: "/yeni.jpg",
      tr: {
        name: "Nebiha",
        desc:
          "Yağ ve şeker içermeyen krep içine muz, çilek, muhallebi ve browni; üzerine lubeca, beyaz çikolata, bitter/beyaz pirinç patlağı ve beyaz zambo.",
      },
      en: {
        name: "Nebiha",
        desc: "Light crepe with banana, strawberry, pudding & brownie; topped with Lubeca, white chocolate, dark/white crisped rice, white zambo.",
      },
    },
    { id: "n_nazike", price: 200, image: "/yeni.jpg", tr: { name: "Nazike", desc: "" }, en: { name: "Nazike", desc: "" } },
    { id: "n_kendi_nazike", price: 225, image: "/yeni.jpg", tr: { name: "Kendi Nazikeni Kendin Yap", desc: "" }, en: { name: "Build Your Own Nazike", desc: "" } },
    {
      id: "n_pankek_burger",
      price: 300,
      image: "/yeni.jpg",
      tr: { name: "Pankek Burger", desc: "Krep hamura muhallebi, çilek, muz; sütlü çikolata eşliğiyle kırık Antep fıstığı." },
      en: { name: "Pancake Burger", desc: "Crepe/pancake with pudding, strawberry, banana, milk chocolate and crushed pistachio." },
    },
    {
      id: "n_brownie_necmiye",
      price: 550,
      image: "/yeni.jpg",
      tr: { name: "Brownie Necmiye", desc: "Browni kek, çilek, muz, sütlü çikolata, Fransız bisküvi, toz Antep fıstığı." },
      en: { name: "Brownie Necmiye", desc: "Brownie cake, strawberry, banana, milk chocolate, French biscuit, ground pistachio." },
    },
    {
      id: "n_mukadder",
      price: 230,
      image: "/yeni.jpg",
      tr: { name: "Mukadder", desc: "Taze çilek, muz ve ananas, kivi; sütlü çikolata ve Antep fıstığı, Fransız bisküvi." },
      en: { name: "Mukadder", desc: "Fresh strawberry, banana, pineapple, kiwi; milk chocolate, pistachio and French biscuit." },
    },
    { id: "n_dubai_milk", price: 400, image: "/yeni.jpg", tr: { name: "Dubai Çikolatası (Sütlü Çikolatalı)", desc: "" }, en: { name: "Dubai Chocolate (Milk)", desc: "" } },
    { id: "n_dubai_dark", price: 400, image: "/yeni.jpg", tr: { name: "Dubai Çikolatası (Bitter Çikolatalı)", desc: "" }, en: { name: "Dubai Chocolate (Dark)", desc: "" } },
    { id: "n_madlen_250", price: 600, image: "/yeni.jpg", tr: { name: "Madlen 250 G", desc: "" }, en: { name: "Madlen 250 g", desc: "" } },
    { id: "n_madlen_500", price: 1000, image: "/yeni.jpg", tr: { name: "Madlen 500 G", desc: "" }, en: { name: "Madlen 500 g", desc: "" } },
    { id: "n_madlen_750", price: 1400, image: "/yeni.jpg", tr: { name: "Madlen 750 G", desc: "" }, en: { name: "Madlen 750 g", desc: "" } },
  ],

  // DONDURMA (dokunulmadı)
  icecream: [
    { id: "ic_cup", price: 100, image: "/dondurma.jpg", tr: { name: "Cup Dondurma", desc: "" }, en: { name: "Cup Ice Cream", desc: "" } },
    { id: "ic_top", price: 40, image: "/dondurma.jpg", tr: { name: "Top Dondurma", desc: "" }, en: { name: "Scoop Ice Cream", desc: "" } },
    { id: "ic_kesme", price: 150, image: "/dondurma.jpg", tr: { name: "Kesme Dondurma", desc: "" }, en: { name: "Block Ice Cream", desc: "" } },
  ],

  // MADLEN ÇİKOLATA (dokunulmadı)
  madlen: [
    { id: "madlen_250", price: 600, image: "/cikolata.jpg", tr: { name: "Madlen 250 G", desc: "" }, en: { name: "Madlen 250 g", desc: "" } },
    { id: "madlen_500", price: 1000, image: "/cikolata.jpg", tr: { name: "Madlen 500 G", desc: "" }, en: { name: "Madlen 500 g", desc: "" } },
    { id: "madlen_750", price: 1400, image: "/cikolata.jpg", tr: { name: "Madlen 750 G", desc: "" }, en: { name: "Madlen 750 g", desc: "" } },
  ],
};

//////////////////// Yardımcılar ////////////////////
const fmtTRY = (n) =>
  new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY" }).format(
    Number(n || 0)
  );

// Klasik Waffle ücretli eklentileri (yalnız bunlar toplamı etkiler)
const CW_PAID = {
  waffleKabi: { name: "Waffle Kabı", price: 20 },
  dondurma: [
    { key: "Vanilya", price: 20 },
    { key: "Limon", price: 20 },
    { key: "Antep", price: 20 },
    { key: "Kavun", price: 20 },
    { key: "Vişne", price: 20 },
    { key: "Karadut", price: 20 },
    { key: "Çikolata", price: 20 },
  ],
};

// Klasik Waffle ücretsiz bilgi etiketleri (tıklanmaz)
const CW_INFO = {
  meyve: ["Muz", "Çilek"],
  dipSos: ["DİP SOS SÜTLÜ", "DİP SOS BEYAZ"],
  ustSos: ["ÜST SOS SÜTLÜ"],
  extralarFree: ["Yer Fıstığı", "Portakal Kabuğu", "Toz Fındık"],
  paketFree: ["Poşet", "Islak Mendil", "Peçete", "Plastik Çatal", "Plastik Bıçak"],
};

// Alerjen içeriği (metin)
const CW_ALLERGEN_TEXT =
  "Bu ürün sağlığınıza zarar verebilecek alerjenler içerebilir.\nYumurta İçerir\nGluten İçerir\nSüt İçerir\nFıstık İçerir\nFındık İçerir";

//////////////////// Klasik Waffle Modal (KIRMIZI ALERT + EMOJİ) ////////////////////
function ClassicWaffleModal({ open, onClose, product }) {
  const basePrice = product?.price ?? 0;

  const [waffleKabi, setWaffleKabi] = useState(false);
  const [dondurmaQty, setDondurmaQty] = useState(() =>
    Object.fromEntries(CW_PAID.dondurma.map((d) => [d.key, 0]))
  );
  const [showAllergenPopup, setShowAllergenPopup] = useState(false);
  const [closingAllergen, setClosingAllergen] = useState(false);

  // Animasyon CSS
  const animCSS = [
    "@keyframes overlayFade{ from{opacity:0} to{opacity:1} }",
    "@keyframes growFromCorner{ 0%{ transform: scale(.9); opacity:0 } 100%{ transform: scale(1); opacity:1 } }",
    "@keyframes shrinkToCorner{ 0%{ transform: scale(1); opacity:1 } 100%{ transform: scale(.9); opacity:0 } }",
    "@keyframes wiggle{ 0%,100%{ transform: rotate(0) } 15%{ transform: rotate(-2deg) } 30%{ transform: rotate(2deg) } 45%{ transform: rotate(-1deg) } 60%{ transform: rotate(1deg) } }",
    "@keyframes btnRing{ 0%{ transform: scale(1); opacity:.45 } 80%{ transform: scale(1.75); opacity:0 } 100%{ opacity:0 } }",
  ].join("\n");

  // Body scroll-lock
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  // Açılışta reset
  useEffect(() => {
    if (open) {
      setWaffleKabi(false);
      setDondurmaQty(Object.fromEntries(CW_PAID.dondurma.map((d) => [d.key, 0])));
      setShowAllergenPopup(false);
      setClosingAllergen(false);
    }
  }, [open]);

  // ESC
  useEffect(() => {
    const onEsc = (e) => {
      if (e.key === "Escape") {
        if (showAllergenPopup) closeAllergen();
        else onClose?.();
      }
    };
    if (open) window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [open, showAllergenPopup, onClose]);

  const closeAllergen = () => {
    setClosingAllergen(true);
    setTimeout(() => {
      setShowAllergenPopup(false);
      setClosingAllergen(false);
    }, 180);
  };

  const extrasTotal = useMemo(() => {
    const ice = CW_PAID.dondurma.reduce(
      (sum, d) => sum + d.price * (dondurmaQty[d.key] || 0),
      0
    );
    const kab = waffleKabi ? CW_PAID.waffleKabi.price : 0;
    return ice + kab;
  }, [dondurmaQty, waffleKabi]);

  const grandTotal = basePrice + extrasTotal;

  // 🔴 EMOJİLİ ALERJEN LİSTESİ — HOOK’u erken return’den ÖNCE çağır
  const ALLERGEN_ICON = { Yumurta: "🥚", Gluten: "🌾", Süt: "🥛", Fıstık: "🥜", Fındık: "🌰" };
  const allergenParsed = useMemo(() => {
    const lines = CW_ALLERGEN_TEXT.split("\n").map((s) => s.trim()).filter(Boolean);
    const lead = lines[0];
    const items = lines.slice(1).map((txt) => {
      const key = Object.keys(ALLERGEN_ICON).find((k) => txt.toLowerCase().includes(k.toLowerCase()));
      return { txt, emoji: key ? ALLERGEN_ICON[key] : "⚠️" };
    });
    return { lead, items };
  }, []);

  // ❗️Erken return: artık tüm hook’lar yukarıda çağrıldı
  if (!open) return null;

  const styles = {
    overlay: {
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,.55)",
      zIndex: 10000,
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "center",
    },
    sheet: {
      position: "relative",
      width: "100%",
      maxWidth: 560,
      background: "#fff",
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
      padding: "16px 16px 84px 16px",
      maxHeight: "88vh",
      overflowY: "auto",
      boxShadow: "0 -12px 28px rgba(0,0,0,.25)",
    },
    heroWrap: {
      position: "relative",
      margin: "-16px -16px 12px -16px",
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
      overflow: "hidden",
      background: "#064e3b",
    },
    heroImg: {
      width: "100%",
      height: "clamp(220px, 42vh, 360px)",
      objectFit: "cover",
      display: "block",
      transform: "scale(1)",
      transition: "transform .6s cubic-bezier(.22,1,.36,1)",
      filter: "brightness(.78) saturate(.95)",
    },
    heroGradient: {
      position: "absolute",
      inset: 0,
      background:
        "linear-gradient(180deg, rgba(6,95,70,.65) 0%, rgba(6,78,59,.55) 40%, rgba(0,0,0,.35) 100%)",
      pointerEvents: "none",
    },
    heroTitle: {
      position: "absolute",
      left: 12,
      bottom: 12,
      color: "#fff",
      fontWeight: 900,
      fontSize: 18,
      textShadow: "0 2px 6px rgba(0,0,0,.45)",
      padding: "8px 12px",
      borderRadius: 12,
      background: "rgba(0,0,0,.25)",
      backdropFilter: "blur(2px)",
      border: "1px solid rgba(255,255,255,.25)",
    },
    heroActionBtn: {
      position: "absolute",
      right: 12,
      bottom: 12,
      padding: "10px 16px",
      borderRadius: 12,
      border: "1px solid rgba(255,255,255,.55)",
      background: "linear-gradient(135deg, #ef4444, #b91c1c)",
      color: "#fff",
      fontWeight: 900,
      fontSize: 13,
      letterSpacing: 0.3,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: 8,
      boxShadow: "0 10px 24px rgba(185,28,28,.45)",
      backdropFilter: "blur(6px) saturate(120%)",
      transition: "transform .15s ease, box-shadow .15s ease",
      animation: "wiggle 3.6s ease-in-out infinite 1.2s",
      overflow: "hidden",
    },
    heroActionRing: {
      position: "absolute",
      inset: -4,
      borderRadius: 14,
      border: "2px solid rgba(239,68,68,.6)",
      animation: "btnRing 2.4s ease-out infinite",
      pointerEvents: "none",
    },
    sectionTitle: { marginTop: 8, marginBottom: 8, fontWeight: 900, color: "#064e3b", fontSize: 14 },
    chipsRow: { display: "flex", flexWrap: "wrap", gap: 8 },
    chip: {
      padding: "8px 10px",
      borderRadius: 999,
      background: "#f3f4f6",
      color: "#111827",
      fontSize: 12,
      fontWeight: 700,
      border: "1px solid #e5e7eb",
    },
    chipMuted: {
      padding: "8px 10px",
      borderRadius: 999,
      background: "#f9fafb",
      color: "#6b7280",
      fontSize: 12,
      fontWeight: 700,
      border: "1px dashed #e5e7eb",
    },
    card: {
      border: "1px solid #e5e7eb",
      borderRadius: 12,
      padding: 12,
      background: "#fff",
      boxShadow: "0 4px 12px rgba(0,0,0,.06)",
    },
    qtyRow: {
      display: "grid",
      gridTemplateColumns: "1fr auto",
      gap: 10,
      alignItems: "center",
      marginTop: 8,
    },
    qtyControls: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      background: "#f3f4f6",
      border: "1px solid #e5e7eb",
      borderRadius: 999,
      padding: "6px 10px",
    },
    qtyBtn: {
      width: 28,
      height: 28,
      borderRadius: 999,
      border: "none",
      fontSize: 18,
      fontWeight: 900,
      cursor: "pointer",
      background: "#fff",
      boxShadow: "0 1px 2px rgba(0,0,0,.06)",
    },
    toggle: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: 12,
      borderRadius: 12,
      border: "1px solid #e5e7eb",
      background: waffleKabi ? "rgba(16,185,129,.08)" : "#fff",
      cursor: "pointer",
    },
    bottomBar: {
      position: "fixed",
      left: 0,
      right: 0,
      bottom: 0,
      background: "#fff",
      borderTop: "1px solid #e5e7eb",
      padding: 12,
      display: "flex",
      gap: 10,
      alignItems: "center",
      justifyContent: "center",
      zIndex: 10001,
    },
    total: { fontWeight: 900, color: "#064e3b", fontSize: 18 },
    closeBtn: {
      marginLeft: "auto",
      padding: "10px 16px",
      borderRadius: 10,
      border: "none",
      fontWeight: 800,
      background: "linear-gradient(135deg, #10b981, #065f46)",
      color: "#fff",
      cursor: "pointer",
      minWidth: 120,
    },
    allergenOverlay: {
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,.6)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 10002,
      padding: 16,
      animation: "overlayFade .18s ease-out both",
    },
    allergenCard: {
      width: "100%",
      maxWidth: 480,
      background: "#fff",
      borderRadius: 16,
      boxShadow: "0 16px 40px rgba(0,0,0,.3)",
      padding: 16,
      transformOrigin: "right bottom",
      animation: "growFromCorner .26s cubic-bezier(.22,1,.36,1) both",
      border: "1px solid #fecaca",
    },
    allergenCardClosing: {
      transformOrigin: "right bottom",
      animation: "shrinkToCorner .18s cubic-bezier(.22,1,.36,1) both",
    },
    allergenHeader: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      marginBottom: 8,
    },
    allergenTitle: { fontWeight: 900, color: "#991b1b", fontSize: 18, margin: 0 },
    allergenBody: {
      marginTop: 6,
      background: "#fef2f2",
      color: "#7f1d1d",
      border: "1px solid #fecaca",
      borderRadius: 10,
      padding: 12,
      fontSize: 13,
      lineHeight: 1.45,
    },
    allergenList: { listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 8 },
    allergenItem: {
      background: "#fff",
      borderRadius: 10,
      padding: "10px 12px",
      borderLeft: "4px solid #ef4444",
      display: "flex",
      alignItems: "center",
      gap: 10,
      boxShadow: "0 2px 6px rgba(0,0,0,.06)",
      fontWeight: 700,
    },
    allergenEmoji: { fontSize: 18, lineHeight: 1 },
    allergenClose: {
      marginLeft: "auto",
      padding: "8px 12px",
      borderRadius: 10,
      border: "none",
      background: "#7f1d1d",
      color: "#fff",
      fontWeight: 800,
      cursor: "pointer",
    },
  };

  const L = product?.tr || { name: "Klasik Waffle", desc: "" };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <style>{animCSS}</style>
      <div style={styles.sheet} onClick={(e) => e.stopPropagation()}>
        {/* HERO */}
        <div
          style={styles.heroWrap}
          onMouseEnter={(e) => {
            const img = e.currentTarget.querySelector("img");
            if (img) img.style.transform = "scale(1.04)";
          }}
          onMouseLeave={(e) => {
            const img = e.currentTarget.querySelector("img");
            if (img) img.style.transform = "scale(1)";
          }}
        >
          <img src={product?.image || "/waffle.jpg"} alt={L.name} style={styles.heroImg} />
          <div style={styles.heroGradient} />
          <div style={styles.heroTitle}>{L.name}</div>

          {/* Alerjenler */}
          <button
            style={styles.heroActionBtn}
            aria-haspopup="dialog"
            aria-controls="allergen-dialog"
            aria-label="Alerjenler"
            title="Alerjenler"
            onClick={() => setShowAllergenPopup(true)}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-1px) scale(1.02)";
              e.currentTarget.style.boxShadow = "0 16px 36px rgba(185,28,28,.55)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0) scale(1)";
              e.currentTarget.style.boxShadow = "0 10px 24px rgba(185,28,28,.45)";
            }}
          >
            <span style={styles.heroActionRing}></span>
            <span style={{ fontSize: 16, lineHeight: 1 }}>🚨</span>
            Alerjenler
          </button>
        </div>

        {/* ÜCRETSİZ BİLGİLER, ÜCRETLİ EKLEMELER … (değişmedi) */}
        <div style={styles.sectionTitle}>Meyve Seçeneği</div>
        <div style={styles.chipsRow}>
          {CW_INFO.meyve.map((x) => (
            <span key={x} style={styles.chip}>{x}</span>
          ))}
        </div>

        <div style={styles.sectionTitle}>DİP SOS SEÇENEKLERİ</div>
        <div style={styles.chipsRow}>
          {CW_INFO.dipSos.map((x) => (
            <span key={x} style={styles.chip}>{x}</span>
          ))}
        </div>

        <div style={styles.sectionTitle}>ÜST SOSLAR</div>
        <div style={styles.chipsRow}>
          {CW_INFO.ustSos.map((x) => (
            <span key={x} style={styles.chip}>{x}</span>
          ))}
        </div>

        <div style={styles.sectionTitle}>Extralar (Ücretsiz Bilgi)</div>
        <div style={styles.chipsRow}>
          {CW_INFO.extralarFree.map((x) => (
            <span key={x} style={styles.chipMuted}>{x}</span>
          ))}
        </div>

        <div style={styles.sectionTitle}>Paket (Ücretsiz Bilgi)</div>
        <div style={styles.chipsRow}>
          {CW_INFO.paketFree.map((x) => (
            <span key={x} style={styles.chipMuted}>{x}</span>
          ))}
        </div>

        {/* Waffle Kabı */}
        <div style={styles.card}>
          <div
            style={styles.toggle}
            onClick={() => setWaffleKabi((v) => !v)}
            role="button"
            aria-label="Waffle Kabı"
          >
            <div
              style={{
                width: 22, height: 22, borderRadius: 6,
                border: "2px solid #10b981",
                background: waffleKabi ? "#10b981" : "#fff",
                boxShadow: "inset 0 1px 2px rgba(0,0,0,.12)",
              }}
            />
            <div style={{ fontWeight: 800, color: "#111827" }}>Waffle Kabı</div>
            <div style={{ marginLeft: "auto", fontWeight: 900, color: "#065f46" }}>
              +{fmtTRY(CW_PAID.waffleKabi.price)}
            </div>
          </div>
        </div>

        {/* Dondurma adet kontrolleri */}
        <div style={{ ...styles.card, marginTop: 12 }}>
          <div style={{ fontWeight: 900, color: "#0b3b2e", marginBottom: 6 }}>Dondurma (adet)</div>
          {CW_PAID.dondurma.map((d) => (
            <div key={d.key} style={styles.qtyRow}>
              <div style={{ fontWeight: 800, color: "#111827" }}>
                {d.key} <span style={{ color: "#065f46" }}>+{fmtTRY(d.price)}</span>
              </div>
              <div style={styles.qtyControls}>
                <button
                  style={styles.qtyBtn}
                  onClick={() => setDondurmaQty((m) => ({ ...m, [d.key]: Math.max(0, (m[d.key] || 0) - 1) }))}
                  aria-label={`${d.key} azalt`}
                >–</button>
                <div style={{ minWidth: 20, textAlign: "center", fontWeight: 900 }}>
                  {dondurmaQty[d.key] || 0}
                </div>
                <button
                  style={styles.qtyBtn}
                  onClick={() => setDondurmaQty((m) => ({ ...m, [d.key]: (m[d.key] || 0) + 1 }))}
                  aria-label={`${d.key} arttır`}
                >+</button>
              </div>
            </div>
          ))}
        </div>

        {/* Alerjen Popup */}
        {showAllergenPopup && (
          <div
            style={styles.allergenOverlay}
            role="dialog"
            aria-modal="true"
            id="allergen-dialog"
            onClick={closeAllergen}
          >
            <div
              style={closingAllergen ? { ...styles.allergenCard, ...styles.allergenCardClosing } : styles.allergenCard}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={styles.allergenHeader}>
                <h4 style={styles.allergenTitle}>Alerjenler</h4>
                <button style={styles.allergenClose} onClick={closeAllergen}>Kapat</button>
              </div>

              <div style={styles.allergenBody}>
                <div style={{ fontWeight: 800, display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                  <span>🚨</span>
                  <span>{allergenParsed.lead}</span>
                </div>
                <ul style={styles.allergenList}>
                  {allergenParsed.items.map((it, i) => (
                    <li key={i} style={styles.allergenItem}>
                      <span style={styles.allergenEmoji}>{it.emoji}</span>
                      <span style={{ color: "#991b1b" }}>{it.txt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Alt bar */}
        <div style={styles.bottomBar}>
          <div style={styles.total}>Toplam: {fmtTRY(grandTotal)}</div>
          <button style={styles.closeBtn} onClick={onClose}>Tamam</button>
        </div>
      </div>
    </div>
  );
}
//////////////////// DİL SEÇİCİ (dokunulmadı) //////////////////
const LangSwitch = ({ lang, onChange }) => {
  const btn = (active) => ({
    padding: "8px 10px",
    borderRadius: 14,
    border: active ? "2px solid #065f46" : "1px solid rgba(0,0,0,.12)",
    background: active ? "linear-gradient(135deg,#10b981,#065f46)" : "#fff",
    color: active ? "#fff" : "#065f46",
    fontWeight: 800,
    fontSize: 12,
    cursor: "pointer",
    minWidth: 60,
    display: "flex",
    alignItems: "center",
    gap: 6,
    justifyContent: "center",
  });
  const flag = { fontSize: 16, lineHeight: 1 };
  return (
    <div
      style={{
        position: "fixed",
        top: "calc(12px + env(safe-area-inset-top,0px))",
        right: 12,
        zIndex: 1100,
        display: "flex",
        gap: 8,
        background: "rgba(255,255,255,.6)",
        backdropFilter: "blur(6px)",
        padding: 6,
        borderRadius: 16,
        boxShadow: "0 6px 16px rgba(0,0,0,.15)",
      }}
      aria-label="Language"
    >
      <button style={btn(lang === "tr")} onClick={() => onChange("tr")} title="Türkçe">
        <span style={flag}>🇹🇷</span> TR
      </button>
      <button style={btn(lang === "en")} onClick={() => onChange("en")} title="English">
        <span style={flag}>🇬🇧</span> EN
      </button>
    </div>
  );
};

//////////////////// ANA UYGULAMA //////////////////
export default function App() {
  const [lang, setLang] = useState("tr");
  const [tableNo, setTableNo] = useState(null);
  const [view, setView] = useState("home"); // home | menu | products
  const [showModal, setShowModal] = useState(false);
  const [inputTable, setInputTable] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Klasik Waffle modal durumu
  const [cwOpen, setCwOpen] = useState(false);
  const [cwProduct, setCwProduct] = useState(null);

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("table");
    if (t) setTableNo(t);
    const saved = localStorage.getItem("lang");
    if (saved === "tr" || saved === "en") setLang(saved);
  }, []);

  const changeLang = (l) => {
    setLang(l);
    localStorage.setItem("lang", l);
  };
  const t = I18N[lang];

  const handleCallWaiter = () => {
    if (tableNo) setShowConfirm(true);
    else setShowModal(true);
  };
  const handleSubmit = () => {
    if (inputTable.trim() !== "") {
      setTableNo(inputTable);
      setShowModal(false);
      setShowConfirm(true);
      setInputTable("");
    } else {
      alert(lang === "tr" ? "Lütfen masa numarası giriniz!" : "Please enter a table number!");
    }
  };
  const catLabel = (key) => {
    const c = CATEGORIES.find((x) => x.key === key);
    return (c && c.label && (c.label[lang] || c.label.tr)) || key;
  };

  // =============== GİRİŞ (dokunulmadı) ===============
  if (view === "home") {
    const homeAnim = [
      "@keyframes homeEnter {",
      "  0%   { opacity: 0; transform: translateY(12px) scale(0.985); }",
      "  60%  { opacity: 1; }",
      "  100% { opacity: 1; transform: translateY(0) scale(1); }",
      "}",
      ".home-enter {",
      "  animation: homeEnter 0.75s cubic-bezier(.22,1,.36,1) both;",
      "  will-change: transform, opacity;",
      "}",
    ].join("\n");

    return (
      <div
        className="home-enter"
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(180deg, #f5faf7 0%, #edf5f1 100%)",
          padding: 20,
        }}
      >
        <GlobalFont />
        <style>{homeAnim}</style>
        <LangSwitch lang={lang} onChange={changeLang} />

        {/* Logo */}
        <div
          style={{
            width: 160,
            height: 160,
            borderRadius: "50%",
            background: "#fff",
            boxShadow: "0 10px 24px rgba(0,0,0,.15)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 24,
          }}
        >
          <img
            src="/mualla-logo.jpg"
            alt="Mualla Tatlı Krallığı"
            style={{ width: "85%", height: "85%", objectFit: "contain" }}
          />
        </div>

        {/* Başlık */}
        <h1
          style={{
            color: "#064e3b",
            fontSize: "clamp(20px, 5vw, 26px)",
            margin: 0,
            textAlign: "center",
            fontWeight: 800,
            letterSpacing: 0.2,
          }}
        >
          MUALLA TATLI KRALLIĞI YÜKSEKOVA
        </h1>

        {/* Hoşgeldiniz */}
        <p
          style={{
            background: "linear-gradient(90deg, #7B3F00, #4E342E)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            fontSize: "clamp(20px, 6vw, 28px)",
            fontWeight: 800,
            textAlign: "center",
            marginTop: 12,
            marginBottom: 30,
            textShadow: "0 2px 6px rgba(0,0,0,0.25)",
            letterSpacing: 0.2,
          }}
        >
          {t.welcome(tableNo)}
        </p>

        {/* Butonlar */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            width: "100%",
            maxWidth: 320,
          }}
        >
          <button
            onClick={() => setView("menu")}
            style={{
              padding: "16px 20px",
              borderRadius: 50,
              background: "linear-gradient(135deg, #10b981, #065f46)",
              color: "#fff",
              border: "none",
              fontWeight: 800,
              fontSize: 18,
              cursor: "pointer",
              minHeight: 52,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              boxShadow: "0 6px 16px rgba(0,0,0,0.18)",
              transition: "transform .18s ease, box-shadow .18s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 10px 24px rgba(0,0,0,0.22)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.18)";
            }}
          >
            🍴 {t.goMenu}
          </button>

          <button
            onClick={handleCallWaiter}
            style={{
              padding: "16px 20px",
              borderRadius: 50,
              background: "#fff",
              color: "#065f46",
              border: "2px solid #065f46",
              fontWeight: 800,
              fontSize: 18,
              cursor: "pointer",
              minHeight: 52,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              boxShadow: "0 6px 16px rgba(0,0,0,0.12)",
              transition:
                "transform .18s ease, box-shadow .18s ease, border-color .18s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 10px 24px rgba(0,0,0,0.2)";
              e.currentTarget.style.borderColor = "#0f766e";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.12)";
              e.currentTarget.style.borderColor = "#065f46";
            }}
          >
            🛎️ {t.callWaiter}
          </button>
        </div>

        {/* Masa No Popup */}
        {showModal && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 9999,
              padding: 10,
            }}
          >
            <div
              style={{
                background: "#fff",
                borderRadius: 24,
                padding: 25,
                width: "90%",
                maxWidth: 340,
                textAlign: "center",
                boxShadow: "0 12px 30px rgba(0,0,0,0.25)",
                animation: "fadeInScale 0.9s ease-out",
              }}
            >
              <img
                src="/table-icon.jpg"
                alt="Table"
                style={{
                  width: 90,
                  height: 90,
                  marginBottom: 15,
                  filter: "drop-shadow(0 6px 12px rgba(0,0,0,.2))",
                }}
              />
              <h2
                style={{
                  margin: "10px 0",
                  color: "#064e3b",
                  fontSize: 20,
                  fontWeight: 800,
                }}
              >
                {t.enterTable}
              </h2>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  background: "#f9fafb",
                  borderRadius: 16,
                  border: "2px solid #10b981",
                  padding: "12px 18px",
                  margin: "15px 0 25px 0",
                  boxShadow: "inset 0 2px 6px rgba(0,0,0,0.05)",
                }}
              >
                <span style={{ fontSize: 24, marginRight: 12, color: "#10b981" }}>
                  🪑
                </span>
                <input
                  type="number"
                  value={inputTable}
                  onChange={(e) => setInputTable(e.target.value)}
                  placeholder={t.tableNo}
                  onFocus={(e) => (e.target.placeholder = "")}
                  onBlur={(e) => (e.target.placeholder = t.tableNo)}
                  style={{
                    flex: 1,
                    border: "none",
                    outline: "none",
                    fontSize: 22,
                    fontWeight: 700,
                    background: "transparent",
                    textAlign: "center",
                    letterSpacing: "2px",
                  }}
                />
              </div>

              <div style={{ display: "flex", gap: 12 }}>
                <button
                  onClick={handleSubmit}
                  style={{
                    flex: 1,
                    padding: "14px 0",
                    background: "linear-gradient(135deg, #10b981, #065f46)",
                    color: "#fff",
                    border: "none",
                    borderRadius: 12,
                    fontSize: 16,
                    fontWeight: 800,
                    cursor: "pointer",
                    boxShadow: "0 6px 16px rgba(0,0,0,0.18)",
                  }}
                >
                  {t.callWaiter}
                </button>
                <button
                  onClick={() => setShowModal(false)}
                  style={{
                    flex: 1,
                    padding: "14px 0",
                    background: "#f3f4f6",
                    border: "none",
                    borderRadius: 12,
                    fontSize: 16,
                    cursor: "pointer",
                    fontWeight: 800,
                  }}
                >
                  {t.cancel}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Onay Popup */}
        {showConfirm && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 10000,
              padding: 10,
            }}
          >
            <div
              style={{
                background: "#fff",
                borderRadius: 20,
                padding: 20,
                width: "90%",
                maxWidth: 320,
                textAlign: "center",
                boxShadow: "0 8px 30px rgba(0,0,0,0.25)",
                animation: "fadeInScale 0.9s ease-out",
              }}
            >
              <img
                src="/waiter.jpg"
                alt="Waiter"
                style={{ width: 100, height: 100, marginBottom: 15 }}
              />
              <h2 style={{ margin: "10px 0", color: "#064e3b", fontWeight: 800 }}>
                {t.confirmTitle}
              </h2>
              <p style={{ color: "#333", marginBottom: 20 }}>{t.waiterComing}</p>
              <button
                onClick={() => setShowConfirm(false)}
                style={{
                  padding: "12px 0",
                  width: "100%",
                  background: "#065f46",
                  color: "#fff",
                  border: "none",
                  borderRadius: 10,
                  fontSize: 16,
                  fontWeight: 800,
                  cursor: "pointer",
                  minHeight: 44,
                }}
              >
                {t.ok}
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }
  // =============== /GİRİŞ ===============

  // =============== MENÜ (dokunulmadı) ===============
  if (view === "menu") {
    const catGridCSS = [
      ".screen-pad{",
      "  padding: 28px 22px 30px;",
      "}",
      ".cat-grid {",
      "  display: grid;",
      "  grid-template-columns: repeat(2, minmax(0, 1fr));",
      "  gap: 16px;",
      "  padding: 6px;",
      "  margin-top: 6px;",
      "}",
      ".cat-card {",
      "  position: relative;",
      "  border-radius: 18px;",
      "  overflow: hidden;",
      "  background: #fff;",
      "  box-shadow: 0 8px 18px rgba(0,0,0,.08);",
      "  transition: transform .18s ease, box-shadow .18s ease, filter .18s ease;",
      "  cursor: pointer;",
      "  aspect-ratio: 3 / 4;",
      "}",
      ".cat-card:hover {",
      "  transform: translateY(-2px);",
      "  box-shadow: 0 14px 28px rgba(0,0,0,.12);",
      "  filter: saturate(1.05);",
      "}",
      ".cat-card img {",
      "  width: 100%;",
      "  height: 100%;",
      "  object-fit: cover;",
      "  display: block;",
      "}",
      "@keyframes softGlow {",
      "  0%,100% { box-shadow: inset 0 1px 0 rgba(255,255,255,.12), 0 6px 14px rgba(0,0,0,.25); }",
      "  50%     { box-shadow: inset 0 1px 0 rgba(255,255,255,.16), 0 8px 18px rgba(0,0,0,.28); }",
      "}",
      "@keyframes sheenSweep {",
      "  from { left: -35%; }",
      "  to   { left: 135%; }",
      "}",
      ".cat-card__label {",
      "  position: absolute;",
      "  left: 50%;",
      "  bottom: 12px;",
      "  transform: translateX(-50%);",
      "  width: 86%;",
      "  height: 44px;",
      "  display: flex;",
      "  align-items: center;",
      "  justify-content: center;",
      "  padding: 0 14px;",
      "  border-radius: 999px;",
      "  overflow: hidden;",
      "  background: linear-gradient(135deg, rgba(16,185,129,0.86), rgba(6,95,70,0.86));",
      "  color: #ffffff;",
      "  font-weight: 800;",
      "  font-size: 14px;",
      "  letter-spacing: .6px;",
      "  text-align: center;",
      "  text-transform: uppercase;",
      "  border: 1px solid rgba(255,255,255,.25);",
      "  backdrop-filter: saturate(115%) blur(2px);",
      "  white-space: nowrap;",
      "  text-overflow: ellipsis;",
      "  animation: softGlow 2.2s ease-in-out infinite;",
      "}",
      ".cat-card__label::after {",
      "  content: '';",
      "  position: absolute;",
      "  top: -20%;",
      "  bottom: -20%;",
      "  width: 28%;",
      "  left: -35%;",
      "  background: linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.60) 50%, rgba(255,255,255,0) 100%);",
      "  transform: skewX(-18deg);",
      "  filter: blur(0.5px);",
      "  opacity: .9;",
      "  animation: sheenSweep 2.2s linear infinite;",
      "  z-index: 0;",
      "  pointer-events: none;",
      "}",
      ".cat-card__label > span {",
      "  position: relative;",
      "  z-index: 1;",
      "  text-shadow: 0 1px 2px rgba(0,0,0,.35);",
      "}",
      "@media (min-width: 800px) {",
      "  .cat-grid { grid-template-columns: repeat(3, minmax(0,1fr)); }",
      "}",
    ].join("\n");

    return (
      <div className="screen-pad" style={{ minHeight: "100vh" }}>
        <GlobalFont />
        <style>{catGridCSS}</style>
        <BackFab onClick={() => setView("home")} to="home" />

        <div className="cat-grid">
          {CATEGORIES.map((cat, i) => (
            <div
              key={cat.key}
              className="cat-card animated"
              style={{ animationDelay: i * 0.08 + "s" }}
              role="button"
              aria-label={(cat.label && (cat.label[lang] || cat.label.tr)) || cat.key}
              onClick={() => {
                setSelectedCategory(cat.key);
                setView("products");
              }}
            >
              <img
                src={cat.image}
                alt={(cat.label && (cat.label[lang] || cat.label.tr)) || cat.key}
                onError={(e) => (e.currentTarget.src = "/placeholder.jpg")}
              />
              <div className="cat-card__label">
                <span>{(cat.label && (cat.label[lang] || cat.label.tr)) || cat.key}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  // =============== /MENÜ ===============

  // =============== ÜRÜNLER ===============
  const list = PRODUCTS[selectedCategory] || [];

  const rowCSS = [
    ".screen-pad{",
    "  padding: 14px 10px 20px;",
    "}",
    "@media (min-width: 480px){",
    "  .screen-pad{ padding: 18px 14px 24px; }",
    "}",
    ".product-card {",
    "  position: relative;",
    "  display: grid;",
    "  grid-template-columns: 108px 1fr;",
    "  gap: 12px;",
    "  width: 100%;",
    "  padding: 14px;",
    "  border-radius: 16px;",
    "  background: #fff;",
    "  box-shadow: 0 8px 18px rgba(0,0,0,.10);",
    "  transition: transform .15s ease, box-shadow .15s ease;",
    "}",
    ".product-card + .product-card { margin-top: 12px; }",
    ".product-card.interactive { cursor: pointer; }",
    ".product-card:hover { transform: translateY(-2px); box-shadow: 0 12px 28px rgba(0,0,0,.14); }",
    "@media (min-width: 520px){",
    "  .product-card { grid-template-columns: 116px 1fr; padding: 16px; }",
    "}",
    "@media (min-width: 768px){",
    "  .product-card { grid-template-columns: 126px 1fr; max-width: 860px; margin-left: auto; margin-right: auto; }",
    "}",
    ".product-img {",
    "  width: 108px;",
    "  height: 108px;",
    "  border-radius: 14px;",
    "  object-fit: cover;",
    "  background:#f4f4f5;",
    "}",
    "@media (min-width: 520px){ .product-img { width: 116px; height: 116px; } }",
    "@media (min-width: 768px){ .product-img { width: 126px; height: 126px; } }",
    ".product-body { min-width: 0; }",
    ".product-title {",
    "  font-weight: 800;",
    "  color: #0b3b2e;",
    "  font-size: 17px;",
    "  line-height: 1.25;",
    "  margin-bottom: 6px;",
    "  padding-right: 120px;",
    "  word-break: break-word;",
    "  min-height: 44px;",
    "}",
    "@media (min-width: 520px){ .product-title { font-size: 18px; padding-right: 140px; min-height: 48px; } }",
    ".product-desc {",
    "  color: #4b5563;",
    "  font-size: 14px;",
    "  line-height: 1.35;",
    "  white-space: normal;",
    "  overflow: visible;",
    "  padding-right: 8px;",
    "  margin-top: 2px;",
    "}",
    "@media (min-width: 520px){ .product-desc { font-size: 15px; } }",
    ".price-badge {",
    "  position: absolute;",
    "  top: 10px;",
    "  right: 10px;",
    "  min-width: 84px;",
    "  height: 40px;",
    "  padding: 0 10px;",
    "  border-radius: 999px;",
    "  background: linear-gradient(135deg, #10b981, #065f46);",
    "  color: #fff;",
    "  font-weight: 900;",
    "  font-size: 18px;",
    "  display: flex;",
    "  align-items: center;",
    "  justifyContent: center;",
    "  text-align: center;",
    "  line-height: 1;",
    "  box-shadow: 0 6px 16px rgba(0,0,0,.14);",
    "  pointer-events: none;",
    "  z-index: 1;",
    "}",
    "@media (min-width: 520px){ .price-badge { min-width: 92px; height: 44px; font-size: 19px; } }",
  ].join("\n");

  return (
    <div className="screen-pad" style={{ minHeight: "100vh" }}>
      <GlobalFont />
      <style>{rowCSS}</style>
      <BackFab onClick={() => setView("menu")} to="menu" />

      <h2 style={{ textAlign: "center", marginTop: 8, marginBottom: 14, color: "#064e3b", fontWeight: 800 }}>
        {catLabel(selectedCategory)}
      </h2>

      <div>
        {list.map((p, i) => {
          const L = p[lang] || p.tr;
          const isClassic = p.id === "w_classic";
          return (
            <div
              key={p.id}
              className={`product-card animated ${isClassic ? "interactive" : ""}`}
              style={{ animationDelay: i * 0.06 + "s" }}
              onClick={() => {
                if (isClassic) {
                  setCwProduct(p);
                  setCwOpen(true);
                }
              }}
            >
              <img
                className="product-img"
                src={p.image}
                alt={L.name}
                onError={(e) => (e.currentTarget.src = "/placeholder.jpg")}
              />
              <div className="product-body">
                <div className="product-title">{L.name}</div>
                <div className="product-desc">{L.desc}</div>
              </div>
              <div className="price-badge">{p.price} ₺</div>
            </div>
          );
        })}
        {list.length === 0 && (
          <p style={{ textAlign: "center", color: "#6b7280", marginTop: 20 }}>
            {lang === "tr" ? "Bu kategoride ürün yok." : "No products in this category."}
          </p>
        )}
      </div>

      {/* Yalnız Klasik Waffle için ücretli-ekstra modalı */}
      <ClassicWaffleModal
        open={cwOpen}
        onClose={() => setCwOpen(false)}
        product={cwProduct}
      />
    </div>
  );
  // =============== /ÜRÜNLER ===============
}