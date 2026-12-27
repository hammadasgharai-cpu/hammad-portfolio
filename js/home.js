(function(){
"use strict";
var I18N={
en:{},
ur:{
skip:"Content par jayen",
nav_work:"Kaam",nav_services:"Services",nav_process:"Tareeqa",nav_about:"Mere baare mein",nav_faq:"Sawal Jawab",nav_contact:"Rabta",
hero_eyebrow:"Hammad Asghar Development · Kabirwala, Pakistan",
hero_h1:"Professional websites. Aap ke business ke hisaab se bani hui.",
hero_intro:"Main Hammad Asghar hoon, Kabirwala, Pakistan se web developer. Main business websites, online stores aur practical web apps banata hoon — saaf design aur customer ke liye asaan safar ke saath.",
hero_cta1:"Project shuru karen",hero_cta2:"Mera kaam dekhen",
hero_p1:"Business websites aur online stores",hero_p2:"Dashboards aur management systems",hero_p3:"WhatsApp ordering andar shamil",
work_eyebrow:"Chuna hua kaam",work_h2:"Asli projects — khol kar khud check karen",
work_intro:"Neeche har project ek asli website ya web app hai. Kholen, apne phone par istemal karen, aur quality khud parakh len. Demo projects par saaf Demo likha hai.",
f_all:"Sab",f_websites:"Websites",f_webapps:"Web apps",f_ecommerce:"E-commerce",f_automation:"Automation",f_gaming:"Gaming",
f_empty:"Is category mein abhi koi project nahi. Koi aur filter try karen.",
visit:"Website kholen",details:"Project ki tafseel",
t_whatsapp:"WhatsApp orders",t_admin:"Owner admin",t_urdu:"Urdu + English",t_accounts:"Role accounts",t_attendance:"Hazri",t_exams:"Imtihan aur result",
t_bills:"Bill",t_stock:"Stock",t_udhaar:"Udhaar",t_tournaments:"Tournaments",t_wallet:"Wallet",t_otp:"Email OTP",t_cart:"Cart",
t_prescription:"Prescription upload",t_delivery:"Home delivery",t_booking:"Appointments",t_reminders:"Reminders",
p_shakeel_cat:"Zaraat / Business Website",
p_shakeel_desc:"Multan ke trader ke liye zaraat business website — products, fasal ki rehnumai aur WhatsApp ordering, saath owner admin panel jahan se sab update hota hai.",
p_school_cat:"Web App / Taleem",
p_school_desc:"Mukammal school system — headmaster teacher, student aur parent accounts banata hai; hazri, imtihan, chhutti aur timetable ek hi jagah.",
p_sales_cat:"Web App / Business Management",
p_sales_desc:"Dukan ke liye roz ki sale, stock aur udhaar ki app — multi-item bill se stock aur customer ka udhaar khud update ho jata hai, PDF report ke saath.",
p_charsi_cat:"Gaming / Tournament Platform",
p_charsi_desc:"Pakistani Free Fire players ke liye tournament platform — match registration, wallet deposit aur withdraw, referral system aur email OTP signup.",
p_store_cat:"E-commerce / Demo",p_store_name:"Admin Panel wali Online Store",
p_store_desc:"Demo online store — products ki list, cart aur admin panel jahan owner products aur prices har visitor ke liye update karta hai.",
p_bilal_cat:"Medical Store Website",
p_bilal_desc:"Kabirwala ke liye medical store website — dawaai search, prescription upload aur WhatsApp ordering, home delivery ki maloomat ke saath.",
p_clinic_cat:"Automation / Demo",
p_clinic_desc:"WhatsApp style clinic booking ka demo — mareez doctor, tareekh aur waqt chunta hai; owner ko roz ki appointment report milti hai.",
serv_eyebrow:"Services",serv_h2:"Main aap ke liye kya bana sakta hoon",
serv_intro:"Service chunen, neeche wala form khud bhar jayega. Yahan koi price ka wada nahi — cost aap ke project par hai, aur kaam shuru hone se pehle hum tay kar lete hain.",
serv_cta:"Is ke baare mein poochhen →",
s1_name:"Business websites",s1_for:"Dukanon, traders aur local businesses ke liye.",s1_desc:"Aap ke products ya services, location, timings aur WhatsApp order button — taake customer aap ko dhoondhe aur ek tap mein rabta kare.",
s2_name:"E-commerce stores",s2_for:"Un sellers ke liye jo online orders chahte hain.",s2_desc:"Products ki list, cart aur owner admin panel — products aur prices khud update karen, developer ko call kiye baghair.",
s3_name:"Web apps aur dashboards",s3_for:"Schools, dukanon aur offices ke liye.",s3_desc:"Sale aur stock ka record, school management, customer accounts — practical systems jo register aur copy ki jagah lete hain.",
s4_name:"Search setup aur visibility",s4_for:"Un businesses ke liye jinhen customer Google par dhoondhta hai.",s4_desc:"Page titles, descriptions, sitemap aur Search Console setup — taake Google aap ke pages theek tareeqe se dhoondh aur list kar sake.",
s5_name:"Appointment aur workflow automation",s5_for:"Clinics aur service businesses ke liye.",s5_desc:"Booking ka tareeqa jahan customer waqt chunta hai aur aap ko saaf roz ki list milti hai — kam phone calls, kam missed appointments.",
s6_name:"Gaming aur tournament websites",s6_for:"Tournament organizers aur gaming communities ke liye.",s6_desc:"Match listings, player registration, wallet aur referral systems — mere CHARSI420 project jaisi platform.",
proc_eyebrow:"Tareeqa",proc_h2:"Hum saath kaise kaam karenge",
pr1_name:"Baat cheet",pr1_desc:"Hum aap ke business, customers, content aur un features par baat karte hain jin ki aap ko waqai zaroorat hai.",
pr2_name:"Preview",pr2_desc:"Main aap ke business ke naam mein pehla design ya demo bana kar dikhata hoon.",
pr3_name:"Behtari",pr3_desc:"Aap ki raye par content, layout aur tay shuda features ko behtar karte hain.",
pr4_name:"Launch aur handover",pr4_desc:"Tayyar kaam publish hota hai aur main samjhata hoon ke aap khud kaise istemal aur update kar sakte hain.",
about_eyebrow:"Mere baare mein",about_h2:"Assalam-o-Alaikum, main Hammad Asghar hoon",
about_p1:"Main Kabirwala, Khanewal se web developer hoon. Main asli businesses ke liye practical websites aur web apps banata hoon — zaraat traders, medical stores, schools, clinics aur gaming communities.",
about_p2:"Mera focus saada hai: website professional lage, phone par tez khule, aur customer ke liye WhatsApp par order, booking ya rabta asaan ho. Kuch bhi final hone se pehle main aap ke apne project ka preview dikhata hoon — faisla aap apni aankhon se karte hain, wadon par nahi.",
about_l1:"Business websites, online stores aur dashboards",about_l2:"School management aur appointment systems",about_l3:"Gaming aur tournament platforms",about_l4:"Urdu, Roman Urdu aur English content",
about_github:"Mera GitHub dekhen",
faq_h2:"Aam sawal",
q1:"Project ki cost kis cheez par hoti hai?",a1:"Pages ki tadaad, online ordering ya user accounts jaisi features, aur domain name chahiye ya nahi. Pehle hum aap ki zaroorat par baat karke cost tay kar lete hain — baad mein koi surprise charge nahi.",
q2:"Delivery ka waqt kaise tay hota hai?",a2:"Project par baat ke baad main us ke size ke hisaab se haqeeqi waqt batata hoon, aur kaam ke dauraan aap preview dekhte hain — sirf aakhir mein nahi.",
q3:"Kya main products aur content khud update kar sakta hoon?",a3:"Ji haan. Jahan project ko zaroorat ho, main owner admin panel banata hoon taake aap phone se products, prices aur content badal saken. Handover par main istemal samjha deta hoon.",
q4:"Domain aur accounts ka malik kaun hota hai?",a4:"Aap ke business ka naam aur domain aap ke naam par hi rehna chahiye. Agar paid domain chahiye to pehle khul kar tay karte hain — main aap ki ijazat ke baghair aap ke naam par kuch nahi khareedta.",
q5:"Kya meri website phone par chalegi?",a5:"Ji haan. Pakistan mein zyada tar customer phone par website kholta hai, is liye har project mobile-first banta hai aur launch se pehle chhoti screen par check hota hai.",
q6:"Handover ke baad kya support milegi?",a6:"Handover par main website ka istemal samjha deta hoon, aur kuch samajh na aye to WhatsApp par message kar sakte hain. Koi ongoing maintenance ka bandobast ho to shuru hone se pehle likh kar tay karte hain.",
contact_eyebrow:"Rabta",contact_h2:"Apne project ke baare mein batayen",
contact_intro:"Chhota sa form bharen, WhatsApp khul jayega aap ke message ke saath — aap check karke khud send dabayenge. Ya seedha rabta karen:",
c_whatsapp:"WhatsApp",c_location:"Location",
form_name:"Aap ka naam / business ka naam",form_name_ph:"Maslan: Ahmed Traders",
form_type:"Project ki qisam",form_type_pick:"Project ki qisam chunen",form_type_other:"Kuch aur",
form_details:"Project ki tafseel",form_details_ph:"Aap ka business kya hai, aur website aap ke liye kya kare?",
form_submit:"WhatsApp par aage barhen",
form_note:"Is se WhatsApp khulta hai aap ke likhe hue message ke saath. Jab tak aap WhatsApp mein send nahi dabate, kuch nahi bheja jata.",
footer_note:"Business websites, online stores aur practical web apps.",
err_name:"Baraye meharbani apna ya business ka naam likhen.",
err_type:"Baraye meharbani project ki qisam chunen.",
err_details:"Baraye meharbani project ke baare mein kuch likhen.",
d_purpose:"Ye kis liye hai",d_serves:"Ye kin ke liye hai",d_flows:"Aham istemal",d_role:"Mera kaam",
msg_hello:"Assalam-o-Alaikum Hammad, main {name} hoon.",msg_type:"Project ki qisam: {type}",msg_details:"Tafseel: {details}"
}};
var EN_EXTRA={
err_name:"Please enter your name or business name.",
err_type:"Please select a project type.",
err_details:"Please write a few words about your project.",
d_purpose:"What it is for",d_serves:"Who it serves",d_flows:"Main user flows",d_role:"My contribution",
msg_hello:"Assalam-o-Alaikum Hammad, I am {name}.",msg_type:"Project type: {type}",msg_details:"Details: {details}"
};

var PROJECTS={
shakeel:{name:"Farming With Shakeel Nawaz",url:"https://shakeeltraders.vercel.app/",imgKey:"shakeel",catKey:"p_shakeel_cat",
 en:{purpose:"An agriculture business website for Shakeel Traders in Multan, presenting products and crop guidance with prices shared on WhatsApp.",serves:"Farmers and buyers looking for fertilisers, seeds and crop advice.",flows:["Browse and search products by category","Send an order list on WhatsApp","Owner updates products and content from an admin panel"],role:"Design, development, admin panel and search setup."},
 ur:{purpose:"Multan ke Shakeel Traders ke liye zaraat business website — products aur fasal ki rehnumai, prices WhatsApp par batayi jati hain.",serves:"Kisan aur khareedar jo khaad, beej aur fasal ka mashwara dhoondhte hain.",flows:["Category ke hisaab se products dekhen aur search karen","Order list WhatsApp par bhejen","Owner admin panel se products aur content update kare"],role:"Design, development, admin panel aur search setup."}},
school:{name:"School Management System",url:"https://hammad-school-management.vercel.app/",imgKey:"school",catKey:"p_school_cat",
 en:{purpose:"A complete school management web app with separate headmaster, teacher, student and parent accounts.",serves:"Schools that want attendance, exams and communication in one system instead of registers.",flows:["Headmaster creates accounts and gives login slips","Teachers mark attendance and enter results","Parents and students see their own records"],role:"Design, development, accounts and permissions system."},
 ur:{purpose:"Mukammal school management web app — headmaster, teacher, student aur parent ke alag accounts ke saath.",serves:"Wo schools jo hazri, imtihan aur rabta register ki jagah ek system mein chahte hain.",flows:["Headmaster accounts banata hai aur login slips deta hai","Teachers hazri lagate aur result daalte hain","Parents aur students apna record dekhte hain"],role:"Design, development, accounts aur permissions system."}},
sales:{name:"Sales & Stock Manager",url:"https://hammad-sales-stock.vercel.app/",imgKey:"sales",catKey:"p_sales_cat",
 en:{purpose:"A shop management app for daily sales, stock and customer credit (udhaar).",serves:"Shop owners who want their daily hisaab clear without a notebook.",flows:["Make a multi-item bill; stock and udhaar update automatically","Record payments received","Download a PDF report"],role:"Design and development of the full app."},
 ur:{purpose:"Dukan ke liye roz ki sale, stock aur customer udhaar ki management app.",serves:"Wo dukandaar jo copy ke baghair roz ka hisaab saaf rakhna chahte hain.",flows:["Multi-item bill banayen; stock aur udhaar khud update ho","Mili hui payments record karen","PDF report download karen"],role:"Poori app ka design aur development."}},
charsi:{name:"CHARSI420 — Free Fire Tournaments",url:"https://charsifree.cv/",imgKey:"charsi",catKey:"p_charsi_cat",
 en:{purpose:"A Free Fire tournament platform for players in Pakistan with match registration and a wallet system.",serves:"Players joining solo tournaments and organizers running them.",flows:["Register with email OTP and join a match","Deposit to wallet and withdraw winnings","Invite friends with a referral code"],role:"Design, development, wallet, referral and OTP systems."},
 ur:{purpose:"Pakistan ke players ke liye Free Fire tournament platform — match registration aur wallet system ke saath.",serves:"Solo tournaments mein hissa lene wale players aur unhen chalane wale organizers.",flows:["Email OTP se register karke match join karen","Wallet mein deposit karen aur jeet withdraw karen","Referral code se doston ko bulayen"],role:"Design, development, wallet, referral aur OTP systems."}},
store:{name:"Online Store with Admin Panel",url:"https://hammad-ecommerce-demo.vercel.app/",imgKey:"store",catKey:"p_store_cat",
 en:{purpose:"A demo online store showing how a shop can sell online with its own admin panel. This is a demonstration, not a paying client store.",serves:"Shop owners considering an online store for their products.",flows:["Browse products and add to cart","Owner adds products and changes prices in admin","Changes appear for every visitor"],role:"Design and development of the demo store and admin."},
 ur:{purpose:"Ek demo online store jo dikhati hai ke dukan apne admin panel ke saath online kaise bech sakti hai. Ye demonstration hai, kisi client ki asli store nahi.",serves:"Wo dukandaar jo apne products ke liye online store soch rahe hain.",flows:["Products dekhen aur cart mein daalen","Owner admin mein products add kare aur prices badle","Tabdeeli har visitor ko nazar aye"],role:"Demo store aur admin ka design aur development."}},
bilal:{name:"Bilal Medical Hall",url:"https://bilal-medical-hall-hammddev.vercel.app/",imgKey:"bilal",catKey:"p_bilal_cat",
 en:{purpose:"A medical store website for Bilal Medical Hall, Kabirwala, with medicine ordering on WhatsApp.",serves:"Local customers who need medicines with home delivery.",flows:["Search medicines and categories","Upload a prescription","Order on WhatsApp for home delivery"],role:"Design and development of the website."},
 ur:{purpose:"Bilal Medical Hall, Kabirwala ke liye medical store website — WhatsApp par dawaai ordering ke saath.",serves:"Local customers jinhen home delivery ke saath dawaai chahiye.",flows:["Dawaai aur categories search karen","Prescription upload karen","Home delivery ke liye WhatsApp par order karen"],role:"Website ka design aur development."}},
clinic:{name:"Clinic Appointment Automation",url:"https://clinic-automation-demo.vercel.app/",imgKey:"clinic",catKey:"p_clinic_cat",
 en:{purpose:"A demo of WhatsApp-style clinic appointment booking with an owner daily report. This is a web demonstration; a real clinic number needs WhatsApp Business approval by the clinic owner.",serves:"Clinics that take appointments by phone and want a clearer system.",flows:["Patient chooses doctor, date and time in chat","Reminder and waitlist handling","Owner sees the daily appointment report"],role:"Design and development of the demo system."},
 ur:{purpose:"WhatsApp style clinic appointment booking ka demo, owner ki roz ki report ke saath. Ye web demonstration hai; asli clinic number ke liye clinic owner ko WhatsApp Business approval chahiye hota hai.",serves:"Wo clinics jo phone par appointments lete hain aur saaf system chahte hain.",flows:["Mareez chat mein doctor, tareekh aur waqt chunta hai","Reminder aur waitlist ka bandobast","Owner roz ki appointment report dekhta hai"],role:"Demo system ka design aur development."}}
};

/* Lazy-load embedded project screenshots */
(function(){
  var imgs=document.querySelectorAll("img[data-img]");
  function load(img){
    var src=(window.PROJECT_IMAGES||{})[img.getAttribute("data-img")];
    if(src&&!img.src)img.src=src;
  }
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){if(en.isIntersecting){load(en.target);io.unobserve(en.target);}});
    },{rootMargin:"300px"});
    imgs.forEach(function(img){
      if(img.getAttribute("fetchpriority")==="high")load(img);else io.observe(img);
    });
  }else{imgs.forEach(load);}
})();

var lang="en";
var originals={};
document.querySelectorAll("[data-i18n]").forEach(function(el){originals[el.getAttribute("data-i18n")]=el.textContent;});
var phOriginals={};
document.querySelectorAll("[data-i18n-ph]").forEach(function(el){phOriginals[el.getAttribute("data-i18n-ph")]=el.getAttribute("placeholder");});

function t(key){
  if(lang==="ur"&&I18N.ur[key])return I18N.ur[key];
  if(originals[key])return originals[key];
  if(EN_EXTRA[key])return EN_EXTRA[key];
  return key;
}
function applyLang(next){
  lang=next;
  document.documentElement.lang=(next==="ur"?"ur":"en");
  document.querySelectorAll("[data-i18n]").forEach(function(el){
    var k=el.getAttribute("data-i18n");
    el.textContent=(next==="ur"&&I18N.ur[k])?I18N.ur[k]:(originals[k]||el.textContent);
  });
  document.querySelectorAll("[data-i18n-ph]").forEach(function(el){
    var k=el.getAttribute("data-i18n-ph");
    el.setAttribute("placeholder",(next==="ur"&&I18N.ur[k])?I18N.ur[k]:phOriginals[k]);
  });
  document.getElementById("langEn").setAttribute("aria-pressed",next==="en"?"true":"false");
  document.getElementById("langUr").setAttribute("aria-pressed",next==="ur"?"true":"false");
  try{localStorage.setItem("hammad-portfolio-lang",next);}catch(e){}
}
document.getElementById("langEn").addEventListener("click",function(){applyLang("en");});
document.getElementById("langUr").addEventListener("click",function(){applyLang("ur");});
try{
  var saved=localStorage.getItem("hammad-portfolio-lang");
  if(saved==="ur")applyLang("ur");
}catch(e){}

/* Mobile menu */
var menuBtn=document.getElementById("menuBtn"),nav=document.getElementById("mainNav");
function setMenu(open){
  nav.classList.toggle("open",open);
  menuBtn.setAttribute("aria-expanded",open?"true":"false");
  menuBtn.setAttribute("aria-label",open?"Close menu":"Open menu");
}
menuBtn.addEventListener("click",function(){setMenu(!nav.classList.contains("open"));});
nav.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(){setMenu(false);});});
document.addEventListener("keydown",function(e){if(e.key==="Escape")setMenu(false);});

/* Active section */
var navLinks=nav.querySelectorAll("a[href^='#']");
var sections=[];
navLinks.forEach(function(a){
  var s=document.querySelector(a.getAttribute("href"));
  if(s)sections.push({link:a,el:s});
});
if("IntersectionObserver" in window){
  var obs=new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){
        sections.forEach(function(s){s.link.classList.toggle("active",s.el===en.target);});
      }
    });
  },{rootMargin:"-40% 0px -55% 0px"});
  sections.forEach(function(s){obs.observe(s.el);});
}

/* Filters */
var filterBtns=document.querySelectorAll(".filter-btn");
var cards=document.querySelectorAll(".project");
var emptyMsg=document.getElementById("filterEmpty");
filterBtns.forEach(function(btn){
  btn.addEventListener("click",function(){
    filterBtns.forEach(function(b){b.classList.remove("is-active");b.setAttribute("aria-pressed","false");});
    btn.classList.add("is-active");btn.setAttribute("aria-pressed","true");
    var f=btn.getAttribute("data-filter"),visible=0;
    cards.forEach(function(card){
      var show=(f==="all"||card.getAttribute("data-cat")===f);
      card.hidden=!show;
      if(show)visible++;
    });
    emptyMsg.hidden=visible>0;
  });
});

/* Project dialog */
var dialog=document.getElementById("projectDialog");
var lastTrigger=null;
function openProject(key,trigger){
  var p=PROJECTS[key];if(!p)return;
  var d=p[lang]||p.en;
  lastTrigger=trigger;
  document.getElementById("dialogImg").src=(window.PROJECT_IMAGES||{})[p.imgKey]||"";
  document.getElementById("dialogImg").alt=p.name;
  document.getElementById("dialogCat").textContent=t(p.catKey);
  document.getElementById("dialogTitle").textContent=(key==="store"&&lang==="ur")?t("p_store_name"):p.name;
  var flows=d.flows.map(function(f){return "<li>"+f+"</li>";}).join("");
  document.getElementById("dialogText").innerHTML=
    "<h4>"+t("d_purpose")+"</h4><p>"+d.purpose+"</p>"+
    "<h4>"+t("d_serves")+"</h4><p>"+d.serves+"</p>"+
    "<h4>"+t("d_flows")+"</h4><ul>"+flows+"</ul>"+
    "<h4>"+t("d_role")+"</h4><p>"+d.role+"</p>";
  document.getElementById("dialogVisit").href=p.url;
  if(typeof dialog.showModal==="function"){dialog.showModal();}
  else{dialog.setAttribute("open","");}
  document.getElementById("dialogClose").focus();
}
document.querySelectorAll(".details-btn").forEach(function(btn){
  btn.addEventListener("click",function(){openProject(btn.getAttribute("data-details"),btn);});
});
document.getElementById("dialogClose").addEventListener("click",function(){dialog.close();});
dialog.addEventListener("click",function(e){if(e.target===dialog)dialog.close();});
dialog.addEventListener("close",function(){if(lastTrigger)lastTrigger.focus();});

/* FAQ */
document.querySelectorAll(".faq-btn").forEach(function(btn){
  btn.addEventListener("click",function(){
    var panel=btn.closest(".faq-item").querySelector(".faq-panel");
    var open=btn.getAttribute("aria-expanded")==="true";
    btn.setAttribute("aria-expanded",open?"false":"true");
    panel.hidden=open;
  });
});

/* Service -> form preselect */
var typeSelect=document.getElementById("fType");
document.querySelectorAll(".service-link").forEach(function(btn){
  btn.addEventListener("click",function(){
    typeSelect.value=btn.getAttribute("data-service");
    document.getElementById("contact").scrollIntoView({behavior:"smooth"});
    setTimeout(function(){document.getElementById("fName").focus({preventScroll:true});},600);
  });
});

/* Enquiry form -> WhatsApp */
var form=document.getElementById("enquiryForm");
function setError(input,errEl,msg){
  if(msg){errEl.textContent=msg;errEl.hidden=false;input.setAttribute("aria-invalid","true");}
  else{errEl.hidden=true;input.removeAttribute("aria-invalid");}
  return !msg;
}
form.addEventListener("submit",function(e){
  e.preventDefault();
  var name=document.getElementById("fName");
  var details=document.getElementById("fDetails");
  var ok=true,firstBad=null;
  if(!setError(name,document.getElementById("errName"),name.value.trim()?"":t("err_name"))){ok=false;firstBad=firstBad||name;}
  if(!setError(typeSelect,document.getElementById("errType"),typeSelect.value?"":t("err_type"))){ok=false;firstBad=firstBad||typeSelect;}
  if(!setError(details,document.getElementById("errDetails"),details.value.trim()?"":t("err_details"))){ok=false;firstBad=firstBad||details;}
  if(!ok){firstBad.focus();return;}
  var typeLabel=typeSelect.options[typeSelect.selectedIndex].textContent;
  var msg=t("msg_hello").replace("{name}",name.value.trim())+"\n"+
          t("msg_type").replace("{type}",typeLabel)+"\n"+
          t("msg_details").replace("{details}",details.value.trim());
  window.open("https://wa.me/923267347982?text="+encodeURIComponent(msg),"_blank","noopener");
});
["fName","fType","fDetails"].forEach(function(id){
  var el=document.getElementById(id);
  el.addEventListener("input",function(){el.removeAttribute("aria-invalid");});
  el.addEventListener("change",function(){el.removeAttribute("aria-invalid");});
});
})();
