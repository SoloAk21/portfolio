// Amharic UI strings. Brand and tool names (React, Node.js, MongoDB, Chapa,
// Telegram…) stay in English on purpose. Rewritten from scratch in 2026:
// the old file had machine-translated lines with the wrong meaning
// (e.g. "Contact" as "እንኳን", "Insomnia" as "እንቁላል").
const am = {
  meta: {
    title: "ሰሎሞን አሰፋ፣ በአዲስ አበባ የሚገኝ ፉል ስታክ ዴቨሎፐር",
    description:
      "ሰሎሞን አሰፋ በአዲስ አበባ የሚገኝ ፉል ስታክ ዴቨሎፐር እና ግራፊክ ዲዛይነር ነው። በReact፣ Node.js፣ Express እና MongoDB የድር መተግበሪያዎችን ይገነባል።",
  },
  a11y: {
    skip: "ወደ ዋናው ይዘት ይለፉ",
    menuOpen: "ማውጫውን ክፈት",
    menuClose: "ማውጫውን ዝጋ",
    switchLang: "ወደ እንግሊዝኛ ቀይር",
    themeToLight: "ወደ ብሩህ ገጽታ ቀይር",
    themeToDark: "ወደ ጨለማ ገጽታ ቀይር",
    newTab: "በአዲስ ትር ይከፈታል",
    heroArt: "የኢትዮጵያ መስቀል ቅርጽ በነጥቦች የተሳለ",
  },
  nav: {
    home: "መነሻ",
    about: "ስለ እኔ",
    stack: "መሣሪያዎች",
    work: "ሥራዎች",
    contact: "ያግኙኝ",
  },
  hero: {
    name: "ሰሎሞን አሰፋ",
    role: "ፉል ስታክ ዴቨሎፐር",
    location: "አዲስ አበባ፣ ኢትዮጵያ",
    intro: "የድር መተግበሪያዎችን ከዳታቤዙ መዋቅር እስከ ስክሪኑ የመጨረሻ ፒክሰል ድረስ ዲዛይን አደርጋለሁ፤ እገነባለሁም።",
    hire: "ቅጠሩኝ",
    resume: "ሲቪዬን ያውርዱ",
    scroll: "ወደ ታች",
    socials: "በእነዚህ ያገኙኛል",
  },
  about: {
    mark: "ስለ እኔ",
    lead:
      "ሰሎሞን እባላለሁ፤ በአዲስ አበባ የምኖር ፉል ስታክ ዴቨሎፐር እና ግራፊክ ዲዛይነር ነኝ። ምርቶችን ከመጀመሪያው ሐሳብ እስከ ሥራ ላይ የሚውል ስሪት ድረስ አደርሳለሁ፤ ከፊት በReact የተሠሩ ገጽታዎችን፣ ከጀርባ Node.js፣ Express እና MongoDBን፣ በመካከላቸውም የዲዛይን ሥራውን እሠራለሁ።",
    body:
      "ፕሮጀክትዎ የት እንደደረሰ ሁልጊዜ እንዲያውቁ ግንኙነታችንን ግልጽና ቀላል አደርጋለሁ። ሥራ ላይ ሳልሆን በሚቀጥለው ፕሮጀክት ምን እንደሚጠቅም ለማየት አዳዲስ መሣሪያዎችንና ፍሬምወርኮችን እሞክራለሁ።",
    photoAlt: "ሰማያዊ ሱፍ የለበሰው የሰሎሞን አሰፋ ፎቶ",
    stats: {
      years: "የዓመታት ልምድ",
      projects: "የተጠናቀቁ ፕሮጀክቶች",
      clients: "ደስተኛ ደንበኞች",
    },
  },
  stack: {
    mark: "መሣሪያዎች",
    title: "የምሠራባቸው መሣሪያዎች",
    pause: "እንቅስቃሴውን አቁም",
    play: "እንቅስቃሴውን ቀጥል",
    groups: {
      frontend: "ፍሮንትኤንድ",
      backend: "ባክኤንድ",
      database: "ዳታቤዝ",
      tools: "መሣሪያዎች",
    },
  },
  work: {
    mark: "የተመረጡ ሥራዎች",
    title: "የሠራኋቸው ሥራዎች",
    hint: "ማሸብለልዎን ይቀጥሉ",
    live: "ድረ-ገጹን ይጎብኙ",
    code: "ኮዱን ይመልከቱ",
    bot: "የቴሌግራም ቦት",
    soon: "ሊንኩ በቅርቡ ይገባል",
    privateCode: "የግል ሪፖዚተሪ",
  },
  contact: {
    mark: "ያግኙኝ",
    title: "አብረን እንሥራ",
    intro: "ምን እየገነቡ እንደሆነ ይንገሩኝ፤ መልስ እሰጥዎታለሁ።",
    name: "ስም",
    email: "ኢሜይል",
    phone: "ስልክ (አማራጭ)",
    message: "መልእክት",
    namePh: "ስምዎ…",
    emailPh: "you@example.com",
    phonePh: "+251 9…",
    messagePh: "ስለ ፕሮጀክትዎ ጥቂት መስመሮች…",
    send: "መልእክቱን ላክ",
    sending: "በመላክ ላይ…",
    sent: "መልእክትዎ ተልኳል። በቅርቡ እመልስልዎታለሁ።",
    failed: "መልእክቱ አልተላከም። ግንኙነትዎን አረጋግጠው እንደገና ይሞክሩ፤ ወይም በቀጥታ ኢሜይል ይላኩልኝ።",
    notConfigured: "ቅጹ ገና አልተገናኘም። እባክዎ በቀጥታ ኢሜይል ይላኩልኝ።",
    errors: {
      name: "ስምዎን ያስገቡ",
      email: "የኢሜይል አድራሻዎን ያስገቡ",
      emailInvalid: "ትክክለኛ የኢሜይል አድራሻ ያስገቡ፤ ለምሳሌ you@example.com",
      message: "አጭር መልእክት ይጻፉ",
    },
    direct: "ወይም በቀጥታ ያግኙኝ",
  },
  footer: {
    top: "ወደ ላይ ተመለስ",
    time: "የአዲስ አበባ ሰዓት",
    rights: "መብቱ በሕግ የተጠበቀ ነው።",
    copyright: "© {{year}} ሰሎሞን አሰፋ።",
  },
};

export default am;
