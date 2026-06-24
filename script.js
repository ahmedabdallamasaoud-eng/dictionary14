const data = {

 hairVocabsUnit: {
  title: "Hair Vocabs",
  ar: "مفردات الشعر",
  words: [
    { en: "hair", ar: "شعر" },
    { en: "long hair", ar: "شعر طويل" },
    { en: "short hair", ar: "شعر قصير" },
    { en: "curly hair", ar: "شعر مجعد" },
    { en: "straight hair", ar: "شعر مستقيم" },
    { en: "wavy hair", ar: "شعر مموج" },
    { en: "thick hair", ar: "شعر كثيف" },
    { en: "thin hair", ar: "شعر خفيف" },
    { en: "bald", ar: "أصلع" },
    { en: "soft hair", ar: "شعر ناعم" },
    { en: "rough hair", ar: "شعر خشن" },
    { en: "blond hair", ar: "شعر أشقر" },
    { en: "dyed hair", ar: "شعر مصبوغ" },
    { en: "shiny hair", ar: "شعر لامع" },
    { en: "beard", ar: "لحية" },
    { en: "mustache", ar: "شارب" },
    { en: "sideburns", ar: "سوالف" }
  ]
},

barberUnit: {
  title: "Haircut & Barber",
  ar: "الحلاق وقص الشعر",
  words: [
    { en: "barber", ar: "حلاق" },
    { en: "hairdresser", ar: "مصفف شعر" },
    { en: "hairstyle", ar: "تسريحة شعر" }
  ]
},

hairCareUnit: {
  title: "Hair Care",
  ar: "العناية بالشعر",
  words: [
    { en: "shampoo", ar: "شامبو" },
    { en: "conditioner", ar: "بلسم" },
    { en: "hair gel", ar: "جل الشعر" },
    { en: "hair spray", ar: "مثبت شعر" },
    { en: "hair oil", ar: "زيت شعر" },
    { en: "wash hair", ar: "يغسل الشعر" },
    { en: "dry hair", ar: "يجفف الشعر" }
  ]
},

hairStylesUnit: {
  title: "Hair Styles",
  ar: "تسريحات الشعر",
  words: [
    { en: "ponytail", ar: "ذيل حصان" },
    { en: "braid", ar: "ضفيرة" },
    { en: "plaits", ar: "ضفائر" },
    { en: "messy hair", ar: "شعر منكوش" },
    { en: "neat hair", ar: "شعر مرتب" },
    { en: "bun", ar: "كعكة الشعر" }
  ]
},

hairVerbsUnit: {
  title: "Hair Verbs",
  ar: "أفعال الشعر",
  words: [
    { en: "cut", ar: "يقص" },
    { en: "trim", ar: "يقص قليلاً" },
    { en: "dry", ar: "يجفف" },
    { en: "comb", ar: "يمشط" },
    { en: "style", ar: "يصفف" },
    { en: "shave", ar: "يحلق" }
  ]
},

hairToolsUnit: {
  title: "Hair Tools",
  ar: "أدوات الشعر",
  words: [
    { en: "scissors", ar: "مقص" },
    { en: "comb", ar: "مشط" },
    { en: "brush", ar: "فرشاة" },
    { en: "razor", ar: "شفرة حلاقة" },
    { en: "mirror", ar: "مرآة" },
    { en: "hair clip", ar: "مشبك شعر" },
    { en: "hair band", ar: "رباط شعر" },
    { en: "hair dryer", ar: "مجفف شعر (سيشوار)" }
  ]
},
};

/* ===================== APP ===================== */

let current = "hairVocabsUnit";

const container = document.getElementById("words-container");
const tabs = document.querySelector(".tabs");

/* 🔥 build tabs */
function buildTabs() {
  tabs.innerHTML = "";

  Object.keys(data).forEach((key, i) => {
    const btn = document.createElement("button");
    btn.className = "tab-btn" + (i === 0 ? " active" : "");

    btn.innerHTML = `
      <div>${data[key].title}</div>
      <div style="font-size:11px;opacity:0.8">${data[key].ar}</div>
    `;

    btn.onclick = () => switchTab(key, btn);

    tabs.appendChild(btn);
  });
}

/* 🔥 render words */
function render() {
  container.innerHTML = "";

  data[current].words.forEach(w => {
    const div = document.createElement("div");
    div.className = "word";

    div.innerHTML = `
      <div class="en">${w.en}</div>
      <div class="ar">${w.ar}</div>

      🔊
      <span class="voice-btn us" onclick="speak('${w.en}','us')">US</span>
      <span class="voice-btn uk" onclick="speak('${w.en}','uk')">UK</span>
    `;

    container.appendChild(div);
  });
}

/* 🔥 switch tab */
function switchTab(key, btn) {
  current = key;

  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");

  render();
}

/* 🔊 speak */
function speak(text, type) {
  speechSynthesis.cancel();

  const msg = new SpeechSynthesisUtterance(text);
  msg.lang = type === "us" ? "en-US" : "en-GB";
  msg.rate = 0.85;

  speechSynthesis.speak(msg);
}

/* 🔥 init */
window.onload = () => {
  buildTabs();
  render();

  setTimeout(() => {
    document.getElementById("splash")?.remove();
  }, 3000);
};