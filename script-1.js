// ===== Menu déroulant =====
const menuToggle = document.getElementById('menuToggle');
const menuListe = document.getElementById('menuListe');

menuToggle.addEventListener('click', () => {
  const ouvert = menuListe.classList.toggle('ouvert');
  menuToggle.setAttribute('aria-expanded', ouvert);
});

menuListe.querySelectorAll('a').forEach(lien => {
  lien.addEventListener('click', () => {
    menuListe.classList.remove('ouvert');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// ===== Apparition des cartes au défilement (mobile) =====
const cartes = document.querySelectorAll('.carte');
const observateur = new IntersectionObserver((entrees) => {
  entrees.forEach(entree => {
    if (entree.isIntersecting) {
      entree.target.classList.add('visible');
      observateur.unobserve(entree.target);
    }
  });
}, { threshold: 0.2 });
cartes.forEach(carte => observateur.observe(carte));

// ===== Traduction FR / EN / ZH =====
const traductions = {
  en: {
    "nav-services": "Services",
    "nav-actualites": "News",
    "nav-realisations": "Our work",
    "nav-apropos": "About",
    "nav-contact": "Contact",
    "nav-about": "Subscribe",
    "hero-titre": "AUTOMATEIT<br>ENGINEERING",
    "hero-tagline": "Knowledge and Leadership at the service of Technology",
    "services-titre": "Our services",
    "srv1-titre": "Printed circuit boards",
    "srv1-texte": "Expertise and support in producing high-resolution PCBs, single or multi-layer.",
    "srv2-titre": "SMT / THT assembly",
    "srv2-texte": "Our SMT placement line and THT soldering workshops, at the service of your electronic project.",
    "srv3-titre": "Repair &amp; cloning",
    "srv3-texte": "Reproduction and repair of hard-to-find electronic boards, bringing your domestic or industrial systems back to life.",
    "srv4-titre": "Circuit design",
    "srv4-texte": "Creation of automated systems, embedded or installed automation, tailored for companies and individuals.",
    "srv5-titre": "Packaging &amp; casings",
    "srv5-texte": "Design of product containers, packaging and device casings, aesthetic and cost-effective.",
    "srv6-titre": "3D printing",
    "srv6-texte": "Low-cost prototyping to refine your projects before final production.",
    "srv7-titre": "China–Cameroon import/export",
    "srv7-texte": "We open the doors of China to your purchases and secure your orders and deliveries.",
    "srv8-titre": "Public tenders",
    "srv8-texte": "Ten years of experience in public electrification projects, backed by our international partners.",
    "srv9-titre": "Training",
    "srv9-texte": "A well-equipped lab to pass on our knowledge to Cameroonian youth and encourage import substitution.",
    "actu-titre": "News",
    "actu1-tag": "Social",
    "actu1-titre": "\"Get Your Way\" Conference",
    "actu1-texte": "School and career guidance: ICT, electricity, cybersecurity and networking, hosted by Dr ASSALA Pascal Dieu Seul. Booking: 1,000 FCFA (student) / 5,000 FCFA (others).",
    "actu1-lien": "See the full poster",
    "actu2-tag": "Technology",
    "actu2-titre": "IoT — Connected fish farming",
    "actu2-texte": "An electronic system for automating fish farming, monitored via an Android and iOS app. The project is under development; contact us to install the prototype in your pond once complete.",
    "actu3-tag": "Relationship",
    "actu3-titre": "New partnerships",
    "actu3-texte": "This partnership with the Douala Port Authority will allow Automateit Engineering to maintain their machinery.",
    "actu4-tag": "Relationship",
    "actu4-titre": "China–Cameroon partnerships",
    "actu4-texte": "Expanding our network of Chinese partners to diversify our range of products and training.",
    "real-titre": "Our work",
    "real1-texte": "<strong>COFA</strong> — Automatic Drilling Controller. Ensures system stability, continuous water service and pump longevity.",
    "real2-texte": "<strong>GPS Tracker</strong>, wireless, no internet required. Three years of battery life, compatible with Android and iOS.",
    "real3-texte": "<strong>Private intercommunication system boards</strong> — February 2025.",
    "real4-texte": "<strong>Embedded mini-system casing</strong> — May 2025.",
    "real5-texte": "<strong>3D printing for an Android drone project</strong> — June 2025, client Mikronics (Tunisia).",
    "real6-texte": "<strong>Product packaging design and production</strong> — September 2025.",
    "real7-tag": "November 2025",
    "real7-titre": "Motherboards — Polytech Douala Master's project",
    "real7-texte": "Manufacturing of motherboards for a Master's student project at Polytech Douala.",
    "real8-texte": "<strong>Motherboard cloning</strong> for automated systems — November 2025.",
    "apropos-titre": "About",
    "partenaires-titre": "Partners",
    "apropos-texte": "AUTOMATEIT ENGINEERING SARL is a Cameroonian company founded in 2015 by Dr ASSALA PASCAL DIEU SEUL, a pioneer in engineering, Hi-Tech and automation in Cameroon and Central Africa. Starting from the marketing of the COFA (Automatic Drilling Controller), recognized by OAPI and in China, the company has earned a strong reputation in entrepreneurship, systems automation and youth training, notably through its partnership with South China University of Technology, Guangzhou College.",
    "contact-titre": "Contact",
    "contact-tel": "Call us",
    "contact-lieu": "Mfou (Cameroon)",
    "contact-mail": "Send an email",
    "contact-horaires": "Open"
  },
  zh: {
    "nav-services": "服务项目",
    "nav-actualites": "新闻动态",
    "nav-realisations": "实现项目",
    "nav-apropos": "关于我们",
    "nav-contact": "联系我们",

    "hero-titre": "AUTOMATEIT<br>ENGINEERING",
    "hero-tagline": "知识与领导力，服务于科技",
    "services-titre": "我们的服务",
    "srv1-titre": "印刷电路板",
    "srv1-texte": "为高分辨率、单层或多层印刷电路板的生产提供专业支持。",
    "srv2-titre": "SMT / THT 贴装",
    "srv2-texte": "我们的SMT贴片生产线与THT焊接车间，助力您的电子项目。",
    "srv3-titre": "维修与克隆",
    "srv3-texte": "复制并维修难以找到的电路板，让您的家用或工业系统重获新生。",
    "srv4-titre": "电路设计",
    "srv4-texte": "为企业和个人量身定制自动化系统、嵌入式或安装式自动装置。",
    "srv5-titre": "包装与外壳",
    "srv5-texte": "设计产品容器、包装和设备外壳，兼具美观与经济性。",
    "srv6-titre": "3D打印",
    "srv6-texte": "以较低成本进行原型制作，在最终生产前完善您的项目。",
    "srv7-titre": "中喀进出口贸易",
    "srv7-texte": "我们为您打开通往中国采购的大门，并保障订单与物流安全。",
    "srv8-titre": "公共工程项目",
    "srv8-texte": "在公共电气化项目方面拥有十年经验，并有国际合作伙伴的支持。",
    "srv9-titre": "培训",
    "srv9-texte": "设备完善的实验室，致力于向喀麦隆青年传授知识，推动进口替代。",
    "actu-titre": "新闻动态",
    "actu1-tag": "社会",
    "actu1-titre": "\"Get Your Way\" 讲座",
    "actu1-texte": "关于信息技术、电力、网络安全与计算机网络的学业与职业指导讲座，由ASSALA Pascal Dieu Seul博士主讲。费用：学生1000非郎/其他人5000非郎。",
    "actu1-lien": "查看完整海报",
    "actu2-tag": "技术",
    "actu2-titre": "物联网 — 智能水产养殖",
    "actu2-texte": "一套用于水产养殖自动化的电子系统，可通过安卓和iOS应用程序进行监控。项目仍在开发中，完成后欢迎联系我们在您的鱼塘安装原型。",
    "actu3-tag": "合作关系",
    "actu3-titre": "新的合作伙伴",
    "actu3-texte": "与杜阿拉港务局的这一合作，将使Automateit Engineering负责其机械设备的维护工作。",
    "actu4-tag": "合作关系",
    "actu4-titre": "中喀合作伙伴",
    "actu4-texte": "扩大中国合作伙伴网络，丰富我们的产品与培训项目。",
    "real-titre": "我们的实现项目",
    "real1-texte": "<strong>COFA</strong> — 自动钻井控制器。确保系统稳定、供水连续以及水泵的使用寿命。",
    "real2-texte": "<strong>GPS定位器</strong>，无线，无需网络连接。电池续航三年，兼容安卓与iOS系统。",
    "real3-texte": "<strong>私人对讲系统电路板</strong> — 2025年2月。",
    "real4-texte": "<strong>嵌入式微型系统外壳</strong> — 2025年5月。",
    "real5-texte": "<strong>安卓无人机项目3D打印</strong> — 2025年6月，客户：Mikronics（突尼斯）。",
    "real6-texte": "<strong>产品包装设计与制作</strong> — 2025年9月。",
    "real7-tag": "2025年11月",
    "real7-titre": "主板 — 杜阿拉理工学院硕士项目",
    "real7-texte": "为杜阿拉理工学院硕士生项目制造主板。",
    "real8-texte": "<strong>主板克隆</strong>，用于自动化系统 — 2025年11月。",
    "apropos-titre": "关于我们",
    "partenaires-titre": "合作伙伴",
    "apropos-texte": "AUTOMATEIT ENGINEERING SARL 是一家由 ASSALA PASCAL DIEU SEUL 博士于2015年创立的喀麦隆企业，是喀麦隆及中部非洲工程、高科技与自动化领域的先驱。公司源于COFA（自动钻井控制器）的商业化，该产品已获得非洲知识产权组织（OAPI）及中国的认可。凭借与广州华南理工大学的合作伙伴关系，公司在创业、系统自动化和青年培训领域树立了良好口碑。",
    "contact-titre": "联系我们",
    "contact-tel": "联系电话",
    "contact-lieu": "喀麦隆姆福",
    "contact-mail": "发送电子邮件",
    "contact-horaires": "营业时间"
  }
};

// On garde le texte français d'origine pour pouvoir y revenir
const elementsTraduits = document.querySelectorAll('[data-i18n]');
const original = {};
elementsTraduits.forEach(el => {
  original[el.getAttribute('data-i18n')] = el.innerHTML;
});

function setLang(lang) {
  document.getElementById('page').setAttribute('lang', lang === 'zh' ? 'zh-CN' : lang);
  elementsTraduits.forEach(el => {
    const cle = el.getAttribute('data-i18n');
    if (lang === 'fr') {
      el.innerHTML = original[cle];
    } else if (traductions[lang] && traductions[lang][cle]) {
      el.innerHTML = traductions[lang][cle];
    }
  });
}

document.querySelectorAll('.drapeau').forEach(bouton => {
  bouton.addEventListener('click', () => setLang(bouton.getAttribute('data-lang')));
});
