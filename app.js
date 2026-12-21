/* Orderii demo app */
(function(){
'use strict';
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const APP=$('#app'), PHONE=$('#phone');
const wait=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------- icons ---------- */
const P={
 back:'<path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
 next:'<path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
 pin:'<path d="M12 21s-7-6.2-7-11.5A7 7 0 0112 2.5a7 7 0 017 7C19 14.8 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="9.5" r="2.6" fill="currentColor"/>',
 search:'<circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M20 20l-3.6-3.6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5V21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
 home:'<path d="M3.5 10.5L12 3.5l8.5 7V20a1 1 0 01-1 1h-5v-6h-5v6h-5a1 1 0 01-1-1z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
 bag:'<path d="M5 8h14l-1.2 12.1a1 1 0 01-1 .9H7.2a1 1 0 01-1-.9z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 10V7a3 3 0 016 0v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
 list:'<path d="M8 6h12M8 12h12M8 18h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="4" cy="6" r="1.4" fill="currentColor"/><circle cx="4" cy="12" r="1.4" fill="currentColor"/><circle cx="4" cy="18" r="1.4" fill="currentColor"/>',
 user:'<circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 21c1.2-4 4.4-6 8-6s6.8 2 8 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
 wallet:'<rect x="3" y="6" width="18" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 10h18" stroke="currentColor" stroke-width="2"/><circle cx="16.5" cy="14.5" r="1.5" fill="currentColor"/>',
 bell:'<path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M10 21h4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
 heart:'<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.3 4.3 4.3 0 0119.5 10c0 5.4-7.5 10-7.5 10z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
 share:'<circle cx="18" cy="5" r="2.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="6" cy="12" r="2.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="18" cy="19" r="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4" stroke="currentColor" stroke-width="2"/>',
 clock:'<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
 star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" fill="currentColor"/>',
 bike:'<circle cx="6" cy="17" r="3" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="18" cy="17" r="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6 17l3.5-7h5l3.5 7M9.5 10L8 7H5.5M14 10l-1.5-3h2.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
 phone:'<path d="M5 4h3.5l1.5 4.2-2 1.5a11 11 0 005.3 5.3l1.5-2 4.2 1.5V18a2 2 0 01-2 2A15.9 15.9 0 013 6a2 2 0 012-2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
 chat:'<path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
 box:'<path d="M3.5 7.5L12 3l8.5 4.5v9L12 21l-8.5-4.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M3.5 7.5L12 12l8.5-4.5M12 12v9" fill="none" stroke="currentColor" stroke-width="2"/>',
 tag:'<path d="M3 12V4h8l10 10-8 8z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="7.5" cy="8.5" r="1.5" fill="currentColor"/>',
 gear:'<circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2.5v3M12 18.5v3M4.2 6.2l2.1 2.1M17.7 15.7l2.1 2.1M2.5 12h3M18.5 12h3M4.2 17.8l2.1-2.1M17.7 8.3l2.1-2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M21 20H3" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
 store:'<path d="M4 9l1.5-5h13L20 9a2.6 2.6 0 01-5.3 0 2.6 2.6 0 01-5.4 0A2.6 2.6 0 014 9zM5 11v9h14v-9" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
 plus:'<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
 x:'<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
 grid:'<rect x="3.5" y="3.5" width="7" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2" fill="none" stroke="currentColor" stroke-width="2"/>',
 nav:'<path d="M12 2.5l7.5 18-7.5-4-7.5 4z" fill="currentColor"/>',
 gift:'<rect x="3.5" y="8" width="17" height="5" rx="1" fill="none" stroke="currentColor" stroke-width="2"/><path d="M5 13v7.5h14V13M12 8v12.5M12 8S10.5 3.5 8 4.5 9 8 12 8zm0 0s1.5-4.5 4-3.5S15 8 12 8z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
 shield:'<path d="M12 3l7.5 3v6c0 4.5-3.2 7.8-7.5 9-4.3-1.2-7.5-4.5-7.5-9V6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
 swap:'<path d="M7 4L3.5 7.5 7 11M3.5 7.5h13M17 13l3.5 3.5L17 20M20.5 16.5h-13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
 cash:'<rect x="2.5" y="6" width="19" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="2.8" fill="none" stroke="currentColor" stroke-width="2"/>',
 globe:'<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3.5 12h17M12 3.5c2.5 2.6 2.5 14.4 0 17M12 3.5c-2.5 2.6-2.5 14.4 0 17" fill="none" stroke="currentColor" stroke-width="2"/>',
 help:'<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M9.6 9.5a2.5 2.5 0 114 2c-1 .7-1.6 1.2-1.6 2.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="17" r="1.2" fill="currentColor"/>',
 bolt:'<path d="M13 2.5L5 13.5h6l-1 8 8-11h-6z" fill="currentColor"/>',
 crown:'<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" fill="currentColor"/>',
 logout:'<path d="M14 4h5v16h-5M10 8l-4 4 4 4M6 12h10" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
 up:'<path d="M5 15l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
 card:'<rect x="2.5" y="5" width="19" height="14" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M2.5 10h19M6 15h4" stroke="currentColor" stroke-width="2"/>'
};
const ic=(n,s)=>`<span class="ic"${s?` style="width:${s}px;height:${s}px"`:''}><svg viewBox="0 0 24 24">${P[n]||''}</svg></span>`;

/* ---------- logo ---------- */
function logo(o={}){
  if(o.word===false) return `<img class="lgimg" src="img/symbol.png" alt="">`;
  return `<img class="lgimg" src="img/${o.light?'logo.png':'logo_color.png'}" alt="Orderii أوردري">`;
}

/* ---------- data ---------- */
const CATS=[
 {id:'food',n:'مطاعم',s:'أكثر من 1,200 مطعم',img:'cat_food',cls:'t-a big',fast:'توصيل 25 د'},
 {id:'grocery',n:'سوبرماركت',s:'أوردري ماركت 24 ساعة',img:'cat_grocery',cls:'t-b'},
 {id:'coffee',n:'قهوة',s:'مختصة وسريعة',img:'cat_coffee',cls:'t-c'},
 {id:'health',n:'صحة وجمال',s:'صيدليات وعطور',img:'cat_health',cls:'t-d'},
 {id:'sweets',n:'حلويات',s:'كيك ومخبوزات',img:'cat_sweets',cls:'t-e'},
 {id:'flowers',n:'ورد',s:'باقات اليوم',img:'cat_flowers',cls:'t-f'},
 {id:'tech',n:'إلكترونيات',s:'جوالات وسماعات',img:'cat_tech',cls:'t-g'},
 {id:'gifts',n:'هدايا',s:'تغليف فاخر',img:'cat_gifts',cls:'t-h'}
];
const ST={};
function store(id,cat,n,img,o){ST[id]=Object.assign({id,cat,n,img,rate:4.7,cnt:'2.1k',time:'25-35',fee:7,min:30,dist:'2.4',lg:n[0],tags:[],menu:cat},o||{});}
store('grill','food','مشويات الديرة','s_grill',{rate:4.9,cnt:'8.4k',time:'20-30',fee:0,tags:['مشويات','عربي'],offer:'خصم 25%',menu:'grill'});
store('burger','food','برجر ستريت','s_burger',{rate:4.8,cnt:'5.2k',time:'15-25',fee:5,tags:['برجر','سريع'],menu:'grill'});
store('sushi','food','ساكورا سوشي','s_sushi',{rate:4.7,cnt:'1.9k',time:'30-40',fee:9,tags:['ياباني'],menu:'sushi'});
store('pasta','food','فيورا بيتزا وباستا','s_pasta',{rate:4.7,cnt:'2.6k',time:'25-35',fee:6,tags:['بيتزا','إيطالي'],menu:'pasta'});
store('steak','food','ذا ستيك روم','s_steak',{rate:4.9,cnt:'3.3k',time:'30-45',fee:0,tags:['ستيك','فاخر'],offer:'توصيل مجاني',menu:'grill'});
store('fish','food','بحري','s_fish',{rate:4.6,cnt:'1.2k',time:'30-40',fee:8,tags:['مأكولات بحرية'],menu:'sushi'});
store('falafel','food','فلافل الحارة','s_falafel',{rate:4.8,cnt:'6.7k',time:'10-20',fee:3,tags:['فطور','شعبي'],menu:'grill'});
store('waffle','food','وافل آند كو','s_waffle',{rate:4.7,cnt:'2.2k',time:'20-30',fee:5,tags:['حلا','فطور'],menu:'sweets'});
store('vmart','grocery','أوردري ماركت','cat_grocery',{rate:4.9,cnt:'12k',time:'15-20',fee:0,tags:['24 ساعة','مقاضي'],offer:'توصيل مجاني',lg:'O'});
store('nokhba','grocery','أسواق النخبة','g_veg',{rate:4.6,cnt:'3.1k',time:'25-35',fee:6,tags:['خضار وفواكه']});
store('nuqta','coffee','نقطة قهوة','s_cafe',{rate:4.8,cnt:'4.5k',time:'15-25',fee:4,tags:['مختصة']});
store('roast','coffee','روست 24','promo_coffee',{rate:4.7,cnt:'2.0k',time:'15-20',fee:5,tags:['قهوة سعودية'],offer:'الثاني مجانًا'});
store('sabah','sweets','مخبز الصباح','s_bakery',{rate:4.8,cnt:'3.9k',time:'20-30',fee:5,tags:['مخبوزات']});
store('hala','sweets','حلا الشرق','s_sweet',{rate:4.7,cnt:'2.8k',time:'25-35',fee:6,tags:['حلويات شرقية']});
store('wardhouse','flowers','بيت الورد','s_flower',{rate:4.9,cnt:'1.6k',time:'40-60',fee:12,tags:['باقات','مناسبات']});
store('roseline','flowers','روز لاين','cat_flowers',{rate:4.8,cnt:'980',time:'45-60',fee:10,tags:['ورد أحمر']});
store('techzone','tech','تك زون','s_tech',{rate:4.7,cnt:'2.4k',time:'45-60',fee:15,tags:['جوالات','لابتوب'],offer:'خصم 10% على الإكسسوارات'});
store('soundplus','tech','صوتيات بلس','promo_tech',{rate:4.6,cnt:'760',time:'40-55',fee:12,tags:['سماعات']});
store('reem','health','عطور الريم','s_perfume',{rate:4.8,cnt:'1.8k',time:'35-50',fee:9,tags:['عطور']});
store('shifa','health','صيدلية الشفاء 24','cat_health',{rate:4.9,cnt:'5.6k',time:'20-30',fee:0,tags:['صيدلية','24 ساعة']});
store('giftbox','gifts','صندوق الهدايا','cat_gifts',{rate:4.8,cnt:'1.1k',time:'40-60',fee:10,tags:['تغليف','بطاقة إهداء']});

const MENUS={
 grill:[{s:'الأكثر طلبًا',it:[
   ['kebab','مشكل مشاوي ملكي','كباب، شيش طاووق، أوصال لحم، مع خبز التنور والصوصات',89,119,'m_mixed'],
   ['kabsa','كبسة لحم','أرز بسمتي بالبهارات مع لحم طري ولوز وزبيب',65,0,'m_kabsa'],
   ['burger','سماش برجر دبل','قطعتين لحم مع جبنة شيدر وبطاطس',39,0,'m_burger'],
   ['kofta','كباب لحم بلدي','٦ أسياخ كباب لحم طازج مع بصل وسماق وطماطم مشوية',54,0,'m_kebab'],
   ['tawook','شيش طاووق','صدر دجاج متبل بالليمون والثوم مع بطاطس وثومية',42,0,'m_kebab2']]},
  {s:'المقبلات',it:[
   ['hummus','حمص بالزيت','حمص ناعم بزيت الزيتون والبابريكا',16,0,'m_hummus'],
   ['falafel','فلافل مقرمشة','٨ حبات مع طحينة وخضار',14,0,'m_falafel'],
   ['salad','سلطة فتوش','خس، طماطم، خيار، خبز محمص ودبس رمان',19,0,'m_salad']]},
  {s:'أطباق رئيسية',it:[
   ['steak','ستيك ريب آي','٣٠٠ جرام مع بطاطس مهروسة وخضار سوتيه',129,0,'m_steak'],
   ['shak','شكشوكة الديرة','بيض بلدي بصلصة الطماطم والفلفل',24,0,'m_shak'],
   ['corn','سيخ ذرة مشوي','ذرة مشوية بالزبدة والبهارات',12,0,'m_corn']]},
  {s:'الحلا',it:[['choc','كيك الشوكولاتة الذائب','مع صوص الشوكولاتة البلجيكية',28,0,'m_choc'],['knafa','كنافة بالجبن','مع فستق حلبي وقطر',32,0,'s_sweet']]}],
 sushi:[{s:'الأكثر طلبًا',it:[
   ['set','بوكس سوشي ٢٤ قطعة','تشكيلة ماكي ونيجيري وكاليفورنيا رول',119,149,'s_sushi'],
   ['roll','دراغون رول','روبيان تمبورا مع أفوكادو وصوص الإيل',48,0,'p_sushi2'],
   ['salmon','سلمون مشوي','فيليه سلمون مع أرز وخضار',74,0,'p_salmon']]},
  {s:'أطباق البحر',it:[['fish','سمك مشوي على الفحم','مع أرز صيادية وسلطة',69,0,'p_fish2'],['salmon2','طبق سلمون نيء','شرائح سلمون طازجة',58,0,'g_salmon']]}],
 pasta:[{s:'الأكثر طلبًا',it:[
   ['pz','بيتزا ببروني','عجينة مخمّرة في فرن الحطب مع موزاريلا',49,59,'m_pizza'],
   ['p1','باستا أرابياتا','صلصة طماطم حارة وريحان',38,0,'s_pasta'],
   ['p2','فيتوتشيني ألفريدو','كريمة وجبن بارميزان وفطر',44,52,'p_pasta2'],
   ['p3','ستيك مع باستا','شرائح ستيك مع بيني بالصوص',72,0,'p_steak2']]}],
 grocery:[{s:'عروض اليوم',it:[
   ['veg','سلة خضار وفواكه','تشكيلة طازجة لأسبوع، تقريبًا ٥ كيلو',59,79,'g_veg'],
   ['tom','طماطم عنقودية','١ كيلو، مزارع القصيم',9.5,0,'g_tomato'],
   ['dates','تمر خلاص فاخر','علبة ١ كيلو',35,0,'g_dates']]},
  {s:'مخزن البيت',it:[['chick','حمص حب','٢ كيلو',18,0,'g_chick'],['coffee2','قهوة تركية','٥٠٠ جرام محمصة طازج',42,0,'g_coffee'],['pist','فستق حلبي','٥٠٠ جرام محمص',49,0,'p_pist'],['choc2','شوكولاتة داكنة','٣ ألواح ٧٠٪',27,0,'g_choc'],['salmon3','سلمون نرويجي','فيليه ٥٠٠ جرام',64,0,'g_salmon']]}],
 coffee:[{s:'المشروبات',it:[
   ['latte','سبانش لاتيه','اسبريسو مع حليب مكثف',19,0,'cat_coffee'],
   ['flat','فلات وايت','دبل شوت مع حليب مخفوق',17,0,'promo_coffee'],
   ['v60','قهوة مقطرة V60','محصول إثيوبي',21,0,'p_latte3'],
   ['tea','شاي كرك','بالهيل والزعفران',9,0,'p_tea']]},
  {s:'مع قهوتك',it:[['cake','كيك الفراولة','قطعة',22,0,'g_cake'],['croiss','خبز طازج','من فرننا',12,0,'p_bread']]}],
 sweets:[{s:'الأكثر طلبًا',it:[
   ['ck1','كيك الشوكولاتة الكامل','يكفي ٨ أشخاص',145,169,'cat_sweets'],
   ['ck2','كيك الفراولة','قطعة كبيرة',24,0,'g_cake'],
   ['ck3','تشيز كيك شوكولاتة','قطعة',26,0,'p_cake2'],
   ['wf','وافل بالتوت','مع عسل وزبدة',29,0,'s_waffle'],
   ['pk','بانكيك بالقيقب','٥ طبقات',27,0,'p_waffle2'],
   ['cup','كب كيك مشكل','٦ حبات',36,0,'p_cup']]}],
 flowers:[{s:'باقات اليوم',it:[
   ['r1','باقة ورد أحمر','٢٥ وردة جوري',189,229,'cat_flowers'],
   ['r2','باقة العروس','ورد أبيض ووردي',249,0,'promo_flowers'],
   ['r3','تنسيق موسمي','ورد مشكل بألوان الربيع',159,0,'p_roses2'],
   ['r4','سلة ورد ومناسبات','مع بطاقة إهداء',299,0,'s_flower']]}],
 tech:[{s:'الأكثر مبيعًا',it:[
   ['ph','جوال ذكي ٢٥٦ جيجا','ضمان سنتين، تقسيط ٤ دفعات',3299,3599,'cat_tech'],
   ['hp','سماعات لاسلكية','عزل ضوضاء، بطارية ٣٠ ساعة',599,749,'promo_tech'],
   ['lp','لابتوب ١٤ إنش','معالج حديث، ١٦ جيجا رام',4899,0,'s_tech'],
   ['wt','ساعة ذكية','تتبع النوم والنبض',899,0,'p_watch'],
   ['hp2','سماعات رياضية','مقاومة للماء',249,0,'p_hp2']]}],
 health:[{s:'الأكثر طلبًا',it:[
   ['pf','عطر زهري ١٠٠ مل','أو دو بارفان',420,499,'s_perfume'],
   ['pf2','مجموعة عطور مصغرة','٣ عطور ٣٠ مل',259,0,'p_perf2'],
   ['pf3','عطر بالورد الأبيض','أو دو تواليت',310,0,'s_perfume'],
   ['vit','فيتامينات يومية','عبوة ٦٠ قرص',59,0,'p_pharm']]}],
 gifts:[{s:'هدايا جاهزة',it:[
   ['g1','بوكس هدية فاخر','عطر وشوكولاتة وورد',349,399,'cat_gifts'],
   ['g2','صندوق مفاجآت','مع تغليف وبطاقة',199,0,'p_gift2'],
   ['g3','شوكولاتة وورد','باقة صغيرة مع علبة شوكولاتة',179,0,'m_choc']]}]
};
function menuOf(st){const m=MENUS[st.menu]||MENUS[st.cat]||MENUS.grill;return m;}
function itemById(st,id){for(const s of menuOf(st))for(const i of s.it)if(i[0]===id)return {id:i[0],n:i[1],d:i[2],p:i[3],o:i[4],img:i[5]};}

/* ---------- state ---------- */
const S={role:null,cart:[],cartStore:null,coupon:null,tip:5,pay:'visa',orders:[
  {id:'VR-48210',store:'nuqta',total:57,date:'أمس 9:42 م',st:'تم التوصيل',items:3},
  {id:'VR-47902',store:'vmart',total:186.5,date:'الخميس 6:10 م',st:'تم التوصيل',items:9},
  {id:'VR-47115',store:'wardhouse',total:241,date:'١٥ ديسمبر',st:'تم التوصيل',items:1}],
  wallet:248.75,cashback:31.2,user:{n:'عبدالله',ph:'+968 9xxx xxxx'},addr:{t:'البيت',d:'الخوير، شارع 18 نوفمبر، مسقط'},
  online:false,earn:386,trips:14,mOpen:true};
const fmt=n=>{const v=Math.round(n*100)/1000;return v.toFixed(3).replace(/\B(?=(\d{3})+(?!\d))/g,',')};
const sar=n=>`<span class="num">${fmt(n)}</span><span class="sar">ر.ع</span>`;
const cartCount=()=>S.cart.reduce((a,c)=>a+c.q,0);
const cartSub=()=>S.cart.reduce((a,c)=>a+c.q*c.p,0);

/* ---------- router ---------- */
const hist=[];let cur=null;
const R={};
function go(name,params={},opt={}){
  if(cur&&!opt.replace&&!opt.back) hist.push(cur);
  cur={name,params};
  render(opt.back);
}
function back(){ if(!hist.length) return; cur=hist.pop(); render(true); }
function reset(name,params){hist.length=0;cur=null;go(name,params);}
let cleanup=[];
function render(isBack){
  cleanup.forEach(f=>{try{f()}catch(e){}});cleanup=[];
  closeSheet(true);
  const r=R[cur.name]; const out=r(cur.params);
  const el=document.createElement('div');
  el.className='screen '+(out.cls||'')+(isBack?' back':'');
  el.innerHTML=out.html+(out.noFab?'':`<button class="rolefab" data-act="roles" aria-label="تغيير الواجهة">${ic('swap',18)}</button>`);
  const old=APP.firstElementChild;
  APP.appendChild(el);
  if(old) setTimeout(()=>old.remove(),20);
  bindCommon(el);
  out.after&&out.after(el);
}
function onCleanup(f){cleanup.push(f);}

/* ---------- helpers ---------- */
let toastT;
function toast(msg,icn='check'){
  const t=$('#toast');t.innerHTML=`<span style="color:var(--cy2)">${ic(icn,18)}</span>${msg}`;t.classList.add('on');
  clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2300);
}
let sheetT;
function sheet(html,o={}){
  clearTimeout(sheetT);closeSheet(true);
  const root=$('#sheet-root');
  root.innerHTML=`<div class="sheet-bg"></div><div class="sheet ${o.dark?'dk':''}"><div class="grab"></div>${html}</div>`;
  $('.sheet-bg',root).onclick=()=>closeSheet();
  bindCommon(root);
  o.after&&o.after($('.sheet',root));
  return $('.sheet',root);
}
function closeSheet(now){
  const root=$('#sheet-root'); if(!root.innerHTML) return;
  if(now){clearTimeout(sheetT);root.innerHTML='';return;}
  const s=$('.sheet',root);
  if(s){s.style.transition='transform .3s';s.style.transform='translateY(100%)';}
  const b=$('.sheet-bg',root); if(b){b.style.transition='opacity .3s';b.style.opacity='0';}
  clearTimeout(sheetT);sheetT=setTimeout(()=>root.innerHTML='',300);
}
function ripple(e){
  const b=e.target.closest('.btn,.chip,.pay,.opt,.rcard,.iconbtn');if(!b)return;
  const r=b.getBoundingClientRect(),d=Math.max(r.width,r.height);
  const s=document.createElement('span');s.className='ripple';
  s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;
  if(getComputedStyle(b).position==='static')b.style.position='relative';
  b.style.overflow='hidden';b.appendChild(s);setTimeout(()=>s.remove(),600);
}
PHONE.addEventListener('pointerdown',ripple);
function tilt(el,deg=10){
  el.addEventListener('pointermove',e=>{
    const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    el.style.transform=`rotateY(${(x-.5)*-deg}deg) rotateX(${(y-.5)*deg}deg) scale(1.02)`;
    el.style.setProperty('--mx',x*100+'%');el.style.setProperty('--my',y*100+'%');el.classList.add('tilt');
  });
  el.addEventListener('pointerleave',()=>{el.style.transform='';el.classList.remove('tilt');});
}
function countUp(el,to,dur=1400,dec=0){
  const st=performance.now();
  const f=t=>{const k=Math.min(1,(t-st)/dur),e=1-Math.pow(1-k,3);el.textContent=(to*e).toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g,',');if(k<1)requestAnimationFrame(f);};
  requestAnimationFrame(f);
}
function flyTo(fromImg,target){
  if(!fromImg||!target)return;
  const pr=PHONE.getBoundingClientRect(),a=fromImg.getBoundingClientRect(),b=target.getBoundingClientRect();
  const f=document.createElement('div');f.className='fly';f.innerHTML=`<img src="${fromImg.src}">`;
  const sx=a.left-pr.left+a.width/2-30,sy=a.top-pr.top+a.height/2-30,ex=b.left-pr.left+b.width/2-30,ey=b.top-pr.top+b.height/2-30;
  f.style.left=sx+'px';f.style.top=sy+'px';PHONE.appendChild(f);
  const anim=f.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${(ex-sx)/2}px,${Math.min(ey,sy)-sy-120}px) scale(.9)`,opacity:1,offset:.5},{transform:`translate(${ex-sx}px,${ey-sy}px) scale(.25)`,opacity:.4}],{duration:850,easing:'cubic-bezier(.5,0,.3,1)'});
  anim.onfinish=()=>{f.remove();const bd=target.querySelector('.badge');if(bd){bd.classList.remove('pop');void bd.offsetWidth;bd.classList.add('pop');}};
}
function confetti(cv){
  const ctx=cv.getContext('2d');const W=cv.width=cv.offsetWidth*2,H=cv.height=cv.offsetHeight*2;
  const cols=['#8ed318','#c8f07e','#ffffff','#8f9094','#5e9a0c','#ffc20a'];
  const ps=Array.from({length:160},()=>({x:W/2,y:H*.38,vx:(Math.random()-.5)*26,vy:-Math.random()*26-6,r:Math.random()*10+6,c:cols[Math.random()*cols.length|0],a:Math.random()*6,va:(Math.random()-.5)*.4}));
  let alive=true;const f=()=>{if(!alive)return;ctx.clearRect(0,0,W,H);let any=false;
    ps.forEach(p=>{p.vy+=.55;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;if(p.y<H+40)any=true;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a);ctx.fillStyle=p.c;ctx.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);ctx.restore();});
    if(any)requestAnimationFrame(f);};f();
  onCleanup(()=>alive=false);
}
function swipe(el,cb){
  const k=$('.knob',el),fill=$('.fill',el);let sx=0,dx=0,drag=false,done=false;
  const max=()=>el.offsetWidth-k.offsetWidth-10;
  k.addEventListener('pointerdown',e=>{if(done)return;drag=true;sx=e.clientX;k.setPointerCapture(e.pointerId);k.style.transition='none';});
  k.addEventListener('pointermove',e=>{if(!drag)return;dx=Math.max(0,Math.min(max(),sx-e.clientX));k.style.transform=`translateX(${-dx}px)`;if(fill)fill.style.width=(dx+40)+'px';});
  const end=()=>{if(!drag)return;drag=false;k.style.transition='transform .3s';
    if(dx>max()*.82){done=true;k.style.transform=`translateX(${-max()}px)`;k.innerHTML=ic('check');setTimeout(cb,250);}else{k.style.transform='';if(fill)fill.style.width='0';}dx=0;};
  k.addEventListener('pointerup',end);k.addEventListener('pointercancel',end);
  k.addEventListener('click',()=>{if(done)return;if(dx===0&&!drag){/* tap fallback */done=true;k.style.transition='transform .5s';k.style.transform=`translateX(${-max()}px)`;k.innerHTML=ic('check');setTimeout(cb,500);}});
}
function stars(el){const s=$('.stars',el);if(!s)return;for(let i=0;i<40;i++){const d=document.createElement('i');d.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;animation-delay:${Math.random()*3}s`;s.appendChild(d);}}

/* ---------- maps ---------- */
const ROUTE=[[23.5800,58.4880],[23.5791,58.4791],[23.5770,58.4689],[23.5752,58.4574],[23.5730,58.4436],[23.5707,58.4301],[23.5683,58.4161],[23.5660,58.4021],[23.5638,58.3874],[23.5620,58.3726],[23.5605,58.3596],[23.5592,58.3485],[23.5581,58.3399]];
const DROUTE=[[23.5986,58.3870],[23.5949,58.3924],[23.5907,58.3984],[23.5865,58.4035],[23.5826,58.4099],[23.5802,58.4211],[23.5781,58.4324],[23.5760,58.4436],[23.5742,58.4543]];
function lerpRoute(rt,t){const n=rt.length-1,x=Math.max(0,Math.min(.9999,t))*n,i=Math.floor(x),f=x-i;return [rt[i][0]+(rt[i+1][0]-rt[i][0])*f,rt[i][1]+(rt[i+1][1]-rt[i][1])*f];}
function mkMap(el,o){
  const rt=o.route;
  if(window.L){
    try{
      const map=L.map(el,{zoomControl:false,attributionControl:true,dragging:!o.static,scrollWheelZoom:false,doubleClickZoom:false,touchZoom:!o.static});
      L.tileLayer(o.dark?'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}':'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',{maxZoom:16,attribution:'© Esri'}).addTo(map);
      map.attributionControl.setPrefix(false);
      if(rt){
        L.polyline(rt,{color:o.dark?'#3d0240':'#ffffff',weight:11,opacity:.9}).addTo(map);
        const pl=L.polyline(rt,{color:'#8ed318',weight:6,opacity:1,dashArray:o.dash?'2 12':null,lineCap:'round'}).addTo(map);
        map.fitBounds(pl.getBounds(),{padding:o.pad||[40,40]});
      }else map.setView(o.center||[23.5764,58.4629],o.zoom||13);
      const api={map,
        pin(ll,html,cls){return L.marker(ll,{icon:L.divIcon({className:'',html,iconSize:[46,46],iconAnchor:[23,o.anchorBottom?46:23]})}).addTo(map);},
        mover(html){const m=L.marker(rt[0],{icon:L.divIcon({className:'',html,iconSize:[46,46],iconAnchor:[23,23]}),zIndexOffset:900}).addTo(map);return {set(t){m.setLatLng(lerpRoute(rt,t));}};},
        invalidate(){map.invalidateSize();}};
      setTimeout(()=>map.invalidateSize(),350);
      onCleanup(()=>map.remove());
      return api;
    }catch(e){console.warn(e);}
  }
  // fallback stylized map
  el.innerHTML=`<div class="mapfb" style="${o.dark?'background:linear-gradient(135deg,#3d0240,#081626)':''}"><svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
   <defs><pattern id="gp" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="${o.dark?'#4a0a4e':'#d9cbe3'}" stroke-width="1"/></pattern></defs>
   <rect width="400" height="400" fill="url(#gp)"/>
   <path d="M-20 300 Q120 260 200 280 T420 240" stroke="${o.dark?'#5a1460':'#fff'}" stroke-width="18" fill="none"/>
   <path d="M60 -20 Q90 160 150 220 T260 420" stroke="${o.dark?'#5a1460':'#fff'}" stroke-width="14" fill="none"/>
   <path d="M-20 120 L420 90" stroke="${o.dark?'#4a0a4e':'#f5f0f8'}" stroke-width="10"/>
   <rect x="250" y="130" width="90" height="60" rx="10" fill="${o.dark?'#58045a':'#dff5d7'}"/>
   ${rt?`<path id="fbr" d="M320 330 C300 250 230 260 200 200 S120 120 90 70" stroke="#8ed318" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="${o.dash?'2 14':'none'}"/>`:''}
  </svg></div>`;
  const svg=$('svg',el),path=$('#fbr',el);
  const addHTML=(x,y,html)=>{const d=document.createElement('div');d.style.cssText=`position:absolute;left:${x}%;top:${y}%;transform:translate(-50%,-50%);transition:left .9s linear,top .9s linear`;d.innerHTML=html;el.firstElementChild.appendChild(d);return d;};
  const ptPct=t=>{const L2=path.getTotalLength(),p=path.getPointAtLength(L2*t),bb=svg.getBoundingClientRect(),m=svg.getScreenCTM();const sp=svg.createSVGPoint();sp.x=p.x;sp.y=p.y;const q=sp.matrixTransform(m);return [(q.x-bb.left)/bb.width*100,(q.y-bb.top)/bb.height*100];};
  return {pin(ll,html){if(!path)return addHTML(50,50,html);const t=ll===rt[0]?0:1;const d=addHTML(50,50,html);requestAnimationFrame(()=>{try{const [x,y]=ptPct(t);d.style.left=x+'%';d.style.top=y+'%';}catch(e){}});return d;},
    mover(html){const d=addHTML(50,50,html);return {set(t){if(!path)return;try{const [x,y]=ptPct(t);d.style.left=x+'%';d.style.top=y+'%';}catch(e){}}};},invalidate(){}};
}
const pinHTML=(c,t)=>`<div class="vpin" style="background:${c}"><span>${t}</span></div>`;
const bikeHTML=()=>`<div class="vmark">${ic('bike',22)}</div>`;

/* ---------- common bindings ---------- */
function bindCommon(root){
  $$('[data-go]',root).forEach(b=>b.addEventListener('click',()=>{const [n,p]=b.dataset.go.split(':');go(n,p?{id:p}:{});}));
  $$('[data-back]',root).forEach(b=>b.addEventListener('click',back));
  $$('[data-act=roles]',root).forEach(b=>b.addEventListener('click',rolesSheet));
  $$('[data-toast]',root).forEach(b=>b.addEventListener('click',()=>toast(b.dataset.toast,'bolt')));
  $$('.tile,.wcard',root).forEach(t=>tilt(t,t.classList.contains('wcard')?14:9));
}
function rolesSheet(){
  sheet(`<div class="h2" style="margin-bottom:4px">اختار الواجهة</div><p class="muted small" style="margin-bottom:14px">النسخة دي فيها كل أجزاء النظام</p>
   ${ROLES.map(r=>`<button class="opt" data-role="${r.id}"><span class="row">${ic(r.ic)}<span><b>${r.n}</b><br><small class="muted">${r.s}</small></span></span>${ic('next',18)}</button>`).join('')}`,
   {after:s=>$$('[data-role]',s).forEach(b=>b.onclick=()=>startRole(b.dataset.role))});
}
const ROLES=[
 {id:'customer',n:'تطبيق العميل',s:'اطلب أكل ومقاضي وأي شي، وتابع المندوب',img:'cat_food',ic:'bag'},
 {id:'merchant',n:'تطبيق التاجر',s:'استقبال الطلبات وتجهيزها وإدارة المنيو',img:'s_cafe',ic:'store'},
 {id:'driver',n:'تطبيق المندوب',s:'استلام الطلبات القريبة والتوصيل والأرباح',img:'ob3',ic:'bike'},
 {id:'admin',n:'لوحة الإدارة',s:'الطلبات والمتاجر والمناديب والعمولات',img:'night',ic:'chart'}];
function startRole(id){
  S.role=id;closeSheet(true);
  if(id==='customer') reset(S.logged?'home':'onb');
  if(id==='merchant') reset('merchant');
  if(id==='driver') reset('driver');
  if(id==='admin') reset('admin');
}

/* ================= SCREENS ================= */
R.splash=()=>({cls:'splash',noFab:true,html:`<div class="sp-glow"></div><div class="speed">${'<i></i>'.repeat(7)}</div>
 <div class="sp-logo"><img class="sp-sym" src="img/symbol.png" alt=""><img class="sp-full" src="img/logo.png" alt="Orderii أوردري"></div>
 <div class="tl">اطلب بسهولة، واستمتع أكثر</div><div class="bar"><i></i></div>`,
 after(el){$$('.speed i',el).forEach((i,k)=>{i.style.top=(14+k*11)+'%';i.style.animationDelay=(k*.17)+'s';i.style.width=(90+Math.random()*120)+'px';});setTimeout(()=>{if(cur.name==='splash')reset('roles');},3600);}});

R.roles=()=>({cls:'roles dark',noFab:true,html:`<div class="stars"></div><div class="lgw">${logo({light:true})}</div>
 <div class="h1" style="margin-bottom:6px">أهلًا بك في نسخة أوردري التجريبية</div>
 <p style="color:#cdb6dd;font-size:13.5px;line-height:1.8;margin-bottom:22px">اختار الجزء اللي تحب تجربه. تقدر تتنقل بينهم في أي وقت من الزر اللي فوق.</p>
 ${ROLES.map((r,i)=>`<button class="rcard" data-role="${r.id}" style="animation-delay:${.1+i*.08}s"><img src="img/${r.img}.jpg" alt=""><div><b>${r.n}</b><span>${r.s}</span></div><i class="arr">${ic('next',18)}</i></button>`).join('')}
 <p style="text-align:center;color:#9a7cae;font-size:11px;margin-top:18px">نسخة تجريبية للعرض فقط</p>`,
 after(el){stars(el);$$('[data-role]',el).forEach(b=>{b.onclick=()=>startRole(b.dataset.role);b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.setProperty('--mx',(e.clientX-r.left)+'px');b.style.setProperty('--my',(e.clientY-r.top)+'px');});});}});

const OB=[['ob1','كل اللي تحتاجه','<em>بطلب واحد</em>','مطاعم، سوبرماركت، صيدليات، ورد وهدايا. أكثر من ٥,٠٠٠ متجر في تطبيق واحد.'],
 ['ob2','من أي محل','<em>في مدينتك</em>','اطلب من المحلات اللي تحبها، وإذا المحل مو موجود اطلب أي شي من أي مكان.'],
 ['ob3','طلبك أقرب','<em>مما تتوقع</em>','تابع مندوبك على الخريطة لحظة بلحظة، وادفع بالفيزا أو أبل باي أو كاش.']];
R.onb=()=>({cls:'onb',noFab:false,html:`<div class="slides">${OB.map(o=>`<div class="sl"><img src="img/${o[0]}.jpg" alt=""><div class="txt"><h2>${o[1]}<br>${o[2]}</h2><p>${o[3]}</p></div></div>`).join('')}</div>
 <button class="skip" id="skip">تخطي</button><div class="ctl"><div class="dots">${OB.map((o,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div><button class="nextc" id="nx">${ic('next',26)}</button></div>`,
 after(el){let i=0;const sl=$('.slides',el),ds=$$('.dots i',el);
  const set=n=>{i=n;sl.style.transform=`translateX(${i*100}%)`;ds.forEach((d,k)=>d.classList.toggle('on',k===i));};
  $('#nx',el).onclick=()=>i<2?set(i+1):go('login');$('#skip',el).onclick=()=>go('login');
  let sx=null;sl.addEventListener('pointerdown',e=>sx=e.clientX);sl.addEventListener('pointerup',e=>{if(sx==null)return;const d=e.clientX-sx;if(d<-40&&i>0)set(i-1);if(d>40&&i<2)set(i+1);sx=null;});
  const t=setInterval(()=>{if(i<2)set(i+1);},4200);onCleanup(()=>clearInterval(t));}});

R.login=()=>({cls:'login dark',html:`<div class="top"><img src="img/login_family.jpg" alt=""><div class="lgw">${logo({light:true})}</div></div>
 <div class="body"><div class="h1">سجّل دخولك</div><p style="color:#cdb6dd;font-size:13.5px;margin-top:6px">بنرسل لك رمز تحقق على جوالك</p>
 <div class="field"><span class="cc"><i class="flag"></i>+968</span><input id="ph" inputmode="numeric" maxlength="8" placeholder="9XXX XXXX" value="9"></div>
 <button class="btn" id="snd">إرسال الرمز</button>
 <div class="row" style="margin:20px 0 4px;color:#9a7cae;font-size:12px"><span style="flex:1;height:1px;background:#4a2a66"></span>أو<span style="flex:1;height:1px;background:#4a2a66"></span></div>
 <div class="soc"><button data-toast="تسجيل الدخول بحساب أبل في النسخة النهائية"> Apple</button><button data-toast="تسجيل الدخول بحساب جوجل في النسخة النهائية">G  Google</button></div>
 <p style="text-align:center;color:#9a7cae;font-size:11px;margin-top:18px;line-height:1.7">بالمتابعة أنت توافق على الشروط وسياسة الخصوصية</p></div>`,
 after(el){const ph=$('#ph',el);$('#snd',el).onclick=()=>{if(ph.value.replace(/\D/g,'').length<8){ph.value='91234567';}S.user.ph='+968 '+ph.value;go('otp');};}});

R.otp=()=>({cls:'login dark',html:`<div style="padding:calc(20px + var(--st)) 24px 30px"><button class="iconbtn glass" data-back>${ic('back')}</button>
 <div class="h1" style="margin-top:30px">أدخل رمز التحقق</div><p style="color:#cdb6dd;font-size:13.5px;margin-top:6px">أرسلنا الرمز إلى <span class="num">${S.user.ph}</span></p>
 <div class="otp">${[0,1,2,3].map(()=>`<input maxlength="1" inputmode="numeric">`).join('')}</div>
 <p style="text-align:center;color:#cdb6dd;font-size:13px">ما وصلك الرمز؟ <b style="color:var(--cy2)">إعادة الإرسال 0:<span id="cd">30</span></b></p>
 <button class="btn" id="ver" style="margin-top:28px">تأكيد</button></div>`,
 after(el){const ins=$$('.otp input',el);const code='2026';let k=0;
  const t=setInterval(()=>{if(k<4){ins[k].value=code[k];ins[k].classList.add('f');k++;}else{clearInterval(t);}},380);onCleanup(()=>clearInterval(t));
  let c=30;const t2=setInterval(()=>{c--;const e=$('#cd',el);if(e)e.textContent=String(Math.max(0,c)).padStart(2,'0');},1000);onCleanup(()=>clearInterval(t2));
  $('#ver',el).onclick=()=>{S.logged=true;reset('home');toast('أهلًا '+S.user.n+'، تم تسجيل الدخول');};}});

/* ---- customer home ---- */
function bnav(on){
  const n=cartCount();
  return `<nav class="bnav"><div class="in">
   <button class="${on==='home'?'on':''}" data-go="home">${ic('home')}الرئيسية</button>
   <button class="${on==='orders'?'on':''}" data-go="orders">${ic('list')}طلباتي</button>
   <button class="cartfab" data-go="cart" id="cartbtn">${ic('bag',26)}${n?`<span class="badge">${n}</span>`:'<span class="badge" style="display:none">0</span>'}</button>
   <button class="${on==='wallet'?'on':''}" data-go="wallet">${ic('wallet')}المحفظة</button>
   <button class="${on==='profile'?'on':''}" data-go="profile">${ic('user')}حسابي</button></div></nav>`;
}
function scard(s){return `<button class="scard" data-go="store:${s.id}"><div class="cv"><img src="img/${s.img}.jpg" alt="" loading="lazy">${s.offer?`<span class="of">${s.offer}</span>`:''}<span class="tm">${ic('clock',12)} ${s.time} د</span></div>
 <div class="in"><b>${s.n}</b><div class="mt"><span><span class="star">★</span> ${s.rate}</span><span>${s.tags[0]||''}</span><span>${s.fee?'توصيل '+fmt(s.fee)+' ر.ع':'توصيل مجاني'}</span></div></div></button>`;}
R.home=()=>{
  const near=['grill','vmart','nuqta','steak','shifa','sabah'].map(i=>ST[i]);
  const pops=[['grill','kebab'],['nuqta','latte'],['vmart','veg'],['sabah','ck1']];
  return {cls:'',html:`<header class="hhead"><div class="aur"><i></i><i></i><i></i></div><div class="stripes"></div>
   <div class="row between" style="margin-bottom:14px"><img src="img/logo.png" alt="Orderii" style="width:104px;height:auto"><button class="iconbtn glass" data-toast="ما عندك إشعارات جديدة">${ic('bell',20)}<span class="badge" style="border-color:var(--navy)">2</span></button></div>
   <div class="row between"><div class="loc"><span class="pin">${ic('pin',20)}</span><div><small>التوصيل إلى</small><b id="addr">${S.addr.t} · الخوير ${ic('up',14)}</b></div></div>
   <button class="chip" style="height:34px;background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.18);color:#fff" data-go="plus">${ic('crown',14)} بلس</button></div>
   <div class="hello">مساء الخير يا ${S.user.n} 👋<br>وش <em>تشتهي</em> اليوم؟</div>
   <button class="search" data-go="search" style="width:100%;text-align:right">${ic('search',20)}<span style="flex:1;color:#9a8aa6;font-size:14px">ابحث عن مطعم، منتج أو متجر</span><span class="mic">${ic('mic',18)}</span></button></header>
   <div class="carousel" id="car">
    <div class="promo" data-go="store:grill"><img src="img/promo_food.jpg" alt=""><div class="pt"><small>عرض نهاية الأسبوع</small><b>خصم 25% على<br>مطاعمك المفضلة</b><span>اطلب الحين</span></div></div>
    <div class="promo" data-go="store:roast"><img src="img/promo_coffee.jpg" alt=""><div class="pt"><small>صباحك قهوة</small><b>القهوة الثانية<br>علينا ☕</b><span>من 6 إلى 11 ص</span></div></div>
    <div class="promo" data-go="store:wardhouse"><img src="img/promo_flowers.jpg" alt=""><div class="pt"><small>مناسباتك</small><b>باقات ورد تصل<br>خلال ساعة</b><span>اكتشف</span></div></div>
    <div class="promo" data-go="store:techzone"><img src="img/promo_tech.jpg" alt=""><div class="pt"><small>إلكترونيات</small><b>عروض الجوالات<br>بأسعار مميزة</b><span>تسوّق</span></div></div>
   </div>
   <div class="pad"><div class="sec"><div class="h2">وش تبي اليوم؟<small>كل الخدمات في مكان واحد</small></div></div></div>
   <div class="bento">${CATS.map((c,i)=>`<button class="tile ${c.cls}" data-go="cat:${c.id}" style="animation-delay:${i*.05}s"><img src="img/${c.img}.jpg" alt="" loading="lazy">${c.fast?`<span class="fast">${c.fast}</span>`:''}<div class="tl"><b>${c.n}</b><small>${c.s}</small></div></button>`).join('')}</div>
   <button class="courier-banner" data-go="courier" style="width:calc(100% - 36px);text-align:right"><img src="img/cat_courier.jpg" alt=""><div class="ct"><b>أوردري توصيل 📦</b><span>أرسل أي غرض لأي مكان في المدينة، والمندوب يستلمه من بابك.</span></div></button>
   <div class="pad"><div class="sec"><div class="h2">مطاعم قريبة منك<small>اختيارات قريبة من موقعك</small></div><a data-go="cat:food">الكل</a></div></div>
   <div class="hscroll">${near.map(scard).join('')}</div>
   <div class="plus"><b>${ic('crown',20)} <span class="gold">أوردري بلس</span></b><p>توصيل مجاني بلا حدود، وكاش باك 5% على كل طلب، وعروض حصرية للأعضاء.</p><button class="btn sm" data-go="plus">جرّب شهر مجانًا</button></div>
   <div class="pad"><div class="sec"><div class="h2">الأكثر طلبًا في مسقط</div></div></div>
   <div class="items2">${pops.map(([sid,iid])=>{const s=ST[sid],it=itemById(s,iid);return `<div class="icard"><div class="ph"><img src="img/${it.img}.jpg" alt="" loading="lazy"></div><div class="in"><b>${it.n}</b><small>${s.n}</small><div class="pr">${sar(it.p)}<button class="add" data-add="${sid}|${iid}">+</button></div></div></div>`;}).join('')}</div>
   <div class="spacer"></div>${bnav('home')}`,
  after(el){
   const car=$('#car',el);
   const par=()=>$$('.promo',car).forEach(p=>{const r=p.getBoundingClientRect(),c=car.getBoundingClientRect();const off=(r.left+r.width/2-(c.left+c.width/2))/c.width;p.firstElementChild.style.transform=`translateX(${Math.max(-50,Math.min(50,off*-50))}px)`;});
   car.addEventListener('scroll',par,{passive:true});par();
   let pi=0;const t=setInterval(()=>{const ps=$$('.promo',car);pi=(pi+1)%ps.length;car.scrollTo({left:ps[pi].offsetLeft-18-(car.scrollWidth-car.clientWidth)*0,behavior:'smooth'});const p=ps[pi];p.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'});},3800);onCleanup(()=>clearInterval(t));
   $('#addr',el).parentElement.parentElement.onclick=addrSheet;
   bindAdd(el);
  }};
};
function bindAdd(el){
  $$('[data-add]',el).forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();const [sid,iid]=b.dataset.add.split('|');const s=ST[sid],it=itemById(s,iid);
    if(addToCart(s,it,1,[])){const img=b.closest('.icard,.mitem')?.querySelector('img');flyTo(img,$('#cartbtn')||$('.cartbar .q'));refreshCartUI();}}));
}
function addToCart(s,it,q,opts,extra=0){
  if(S.cartStore&&S.cartStore!==s.id&&S.cart.length){
    sheet(`<div class="h2">تبدأ سلة جديدة؟</div><p class="muted" style="margin:8px 0 16px;font-size:13.5px;line-height:1.8">سلتك فيها منتجات من ${ST[S.cartStore].n}. إذا أضفت من ${s.n} بنفضي السلة الحالية.</p><button class="btn" id="ok">سلة جديدة</button><button class="btn ghost" style="margin-top:8px" id="no">إلغاء</button>`,
    {after:sh=>{$('#ok',sh).onclick=()=>{S.cart=[];S.cartStore=null;closeSheet();addToCart(s,it,q,opts,extra);refreshCartUI();toast('تمت الإضافة للسلة');};$('#no',sh).onclick=()=>closeSheet();}});
    return false;
  }
  S.cartStore=s.id;
  const key=it.id+'|'+opts.join(',');const ex=S.cart.find(c=>c.key===key);
  if(ex) ex.q+=q; else S.cart.push({key,id:it.id,sid:s.id,n:it.n,p:it.p+extra,img:it.img,q,opts});
  return true;
}
function refreshCartUI(){
  const n=cartCount();
  $$('#cartbtn .badge').forEach(b=>{b.style.display=n?'grid':'none';b.textContent=n;});
  const cb=$('.cartbar');if(cb){if(n){cb.style.display='flex';$('.q',cb).textContent=n;$('.p',cb).innerHTML=sar(cartSub());}else cb.style.display='none';}
}
function addrSheet(){
  const A=[['البيت','الخوير، شارع 18 نوفمبر، مسقط'],['الدوام','شارع السلطان قابوس، القرم'],['بيت الأهل','العذيبة، سكة 4521']];
  sheet(`<div class="h2" style="margin-bottom:12px">وين نوصّل؟</div>${A.map(a=>`<button class="opt ${a[0]===S.addr.t?'on':''}" data-a="${a[0]}|${a[1]}"><span class="row">${ic('pin')}<span><b>${a[0]}</b><br><small class="muted">${a[1]}</small></span></span><i class="rd"></i></button>`).join('')}
   <button class="btn ghost" style="margin-top:6px" data-toast="تحديد موقع جديد على الخريطة">${ic('plus',18)} إضافة عنوان جديد</button>`,
   {after:s=>$$('[data-a]',s).forEach(b=>b.onclick=()=>{const [t,d]=b.dataset.a.split('|');S.addr={t,d};closeSheet();render();toast('العنوان: '+t,'pin');})});
}

/* ---- category ---- */
R.cat=p=>{const c=CATS.find(x=>x.id===p.id)||CATS[0];const list=Object.values(ST).filter(s=>s.cat===c.id);
 const all=c.id==='food'?list:list;
 return {html:`<div class="tbar"><button class="iconbtn" data-back>${ic('back')}</button><div class="h2">${c.n}</div><button class="iconbtn" data-go="search">${ic('search',20)}</button></div>
  <div class="chips" id="chips">${['الكل','الأقرب وقتًا','توصيل مجاني','الأعلى تقييمًا','عروض'].map((x,i)=>`<button class="chip ${i?'':'on'}">${x}</button>`).join('')}</div>
  <div class="slist" id="sl"></div><div class="spacer"></div>${bnav('')}`,
 after(el){const sl=$('#sl',el);const draw=f=>{let L2=[...all];if(f===1)L2.sort((a,b)=>parseInt(a.time)-parseInt(b.time));if(f===2)L2=L2.filter(s=>!s.fee);if(f===3)L2.sort((a,b)=>b.rate-a.rate);if(f===4)L2=L2.filter(s=>s.offer);
   sl.innerHTML=L2.map((s,i)=>`<button class="sbig" data-go="store:${s.id}" style="animation-delay:${i*.06}s"><div class="cv"><img src="img/${s.img}.jpg" alt="" loading="lazy">${s.offer?`<span class="tag bad" style="position:absolute;top:12px;right:12px;background:var(--bad);color:#fff">${s.offer}</span>`:''}<span class="lgo">${s.lg}</span></div>
    <div class="in"><div class="row between"><b class="h3">${s.n}</b><span class="tag">${ic('clock',12)} ${s.time} د</span></div><div class="mt"><span><span class="star">★</span> ${s.rate} (${s.cnt})</span><span>${s.tags.join(' · ')}</span><span>${s.dist} كم</span><span>${s.fee?'توصيل '+fmt(s.fee)+' ر.ع':'توصيل مجاني'}</span></div></div></button>`).join('')||'<p class="muted" style="text-align:center;padding:30px">ما فيه نتائج لهالفلتر</p>';bindCommon(sl);};
  draw(0);$$('#chips .chip',el).forEach((b,i)=>b.onclick=()=>{$$('#chips .chip',el).forEach(x=>x.classList.remove('on'));b.classList.add('on');draw(i);});}};};

/* ---- store ---- */
R.store=p=>{const s=ST[p.id]||ST.grill;const m=menuOf(s);const n=cartCount();
 return {html:`<div class="shero"><img src="img/${s.img}.jpg" alt="" id="hv"><div class="tb"><button class="iconbtn glass" data-back>${ic('back')}</button><div class="row" style="gap:8px"><button class="iconbtn glass" id="fav">${ic('heart',20)}</button><button class="iconbtn glass" data-toast="تم نسخ رابط المتجر">${ic('share',20)}</button></div></div>
  <div class="st"><h1>${s.n}</h1><p>${s.tags.join(' · ')} · الحد الأدنى ${fmt(s.min)} ر.ع</p></div></div>
  <div class="sinfo"><div><b><span class="star">★</span> ${s.rate}</b><small>${s.cnt} تقييم</small></div><div><b class="num">${s.time}</b><small>دقيقة</small></div><div><b>${s.fee?fmt(s.fee)+' ر.ع':'مجاني'}</b><small>التوصيل</small></div><div><b class="num">${s.dist}</b><small>كم</small></div></div>
  ${s.offer?`<div class="pad" style="margin-top:14px"><div class="box row" style="margin:0;background:linear-gradient(120deg,#f1fae2,#fff);border:1.5px dashed #bce57c"><span style="color:var(--cy3)">${ic('tag')}</span><div style="flex:1"><b class="h3">${s.offer}</b><br><small class="muted">على الطلبات فوق 5 ر.ع. استخدم الكود ORDER25</small></div></div></div>`:''}
  <div class="mtabs"><div class="chips" id="mt">${m.map((x,i)=>`<button class="chip ${i?'':'on'}" data-sec="${i}">${x.s}</button>`).join('')}</div></div>
  <div class="pad">${m.map((sec,si)=>`<div id="sec${si}"><div class="h2" style="margin:14px 0 10px">${sec.s}</div><div class="col" style="gap:10px">${sec.it.map((i,k)=>`<div class="mitem" data-item="${i[0]}" style="animation-delay:${k*.05}s"><div class="ph"><img src="img/${i[5]}.jpg" alt="" loading="lazy"></div><div class="tx"><b>${i[1]}</b><p>${i[2]}</p><div class="pr"><span>${sar(i[3])}${i[4]?`<s class="num">${fmt(i[4])}</s>`:''}</span><button class="add" data-add="${s.id}|${i[0]}">+</button></div></div></div>`).join('')}</div></div>`).join('')}</div>
  <div style="height:120px"></div>
  <button class="cartbar" data-go="cart" style="${n?'':'display:none'}"><span class="q num">${n}</span><span class="t">عرض السلة</span><span class="p">${sar(cartSub())}</span></button>`,
 after(el){
  const hv=$('#hv',el);el.addEventListener('scroll',()=>{const y=el.scrollTop;hv.style.transform=`translateY(${y*.45}px) scale(${1+y/900})`;},{passive:true});
  $('#fav',el).onclick=e=>{const b=e.currentTarget;b.style.color=b.style.color?'':'#ff5a6a';toast(b.style.color?'أضفناه للمفضلة':'شلناه من المفضلة','heart');};
  $$('[data-sec]',el).forEach(b=>b.onclick=()=>{$$('#mt .chip',el).forEach(x=>x.classList.remove('on'));b.classList.add('on');const t=$('#sec'+b.dataset.sec,el);el.scrollTo({top:t.offsetTop-70,behavior:'smooth'});});
  $$('[data-item]',el).forEach(c=>c.addEventListener('click',e=>{if(e.target.closest('.add'))return;itemSheet(s,itemById(s,c.dataset.item),c);}));
  $$('[data-add]',el).forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();const [sid,iid]=b.dataset.add.split('|');const it=itemById(ST[sid],iid);if(addToCart(ST[sid],it,1,[])){flyTo(b.closest('.mitem').querySelector('img'),$('.cartbar',el).style.display==='none'?(()=>{refreshCartUI();return $('.cartbar .q',el);})():$('.cartbar .q',el));refreshCartUI();}}));
 }};};
function itemSheet(s,it,card){
  const big=it.p>500;
  const sizes=big?[]:[['عادي',0],['كبير',8],['عائلي',22]];
  const ext=big?[['تغليف هدية',15],['ضمان إضافي سنة',149]]:[['صوص إضافي',3],['خبز إضافي',2],['مشروب غازي',5]];
  let q=1,sz=0,ex=new Set();
  const total=()=>(it.p+(sizes[sz]?sizes[sz][1]:0)+[...ex].reduce((a,i)=>a+ext[i][1],0))*q;
  const sh=sheet(`<div class="ihero"><img src="img/${it.img}.jpg" alt=""></div><div class="h1">${it.n}</div><p class="muted" style="font-size:13px;margin:6px 0 14px;line-height:1.7">${it.d}</p>
   ${sizes.length?`<div class="h3" style="margin-bottom:8px">الحجم</div>${sizes.map((z,i)=>`<button class="opt ${i?'':'on'}" data-sz="${i}"><span>${z[0]}</span><span class="row"><small class="muted">${z[1]?'+'+fmt(z[1])+' ر.ع':''}</small><i class="rd"></i></span></button>`).join('')}`:''}
   <div class="h3" style="margin:12px 0 8px">إضافات</div>${ext.map((z,i)=>`<button class="opt" data-ex="${i}"><span>${z[0]}</span><span class="row"><small class="muted">+${fmt(z[1])} ر.ع</small><i class="rd ck"></i></span></button>`).join('')}
   <textarea class="inp" style="height:70px;padding:12px;margin-top:6px" placeholder="ملاحظة للمتجر (اختياري)"></textarea>
   <div class="row" style="margin-top:14px;gap:12px"><div class="qty"><button id="qm">−</button><b class="num" id="qv">1</b><button id="qp">+</button></div><button class="btn" id="addb" style="flex:1">أضف · <span id="tt">${sar(total())}</span></button></div>`,
   {after(sh){const up=()=>{$('#qv',sh).textContent=q;$('#tt',sh).innerHTML=sar(total());};
    $$('[data-sz]',sh).forEach(b=>b.onclick=()=>{sz=+b.dataset.sz;$$('[data-sz]',sh).forEach(x=>x.classList.toggle('on',x===b));up();});
    $$('[data-ex]',sh).forEach(b=>b.onclick=()=>{const i=+b.dataset.ex;ex.has(i)?ex.delete(i):ex.add(i);b.classList.toggle('on');up();});
    $('#qm',sh).onclick=()=>{q=Math.max(1,q-1);up();};$('#qp',sh).onclick=()=>{q++;up();};
    $('#addb',sh).onclick=()=>{const extra=(sizes[sz]?sizes[sz][1]:0)+[...ex].reduce((a,i)=>a+ext[i][1],0);const opts=[sizes[sz]?sizes[sz][0]:'',...[...ex].map(i=>ext[i][0])].filter(Boolean);
      if(addToCart(s,it,q,opts,extra)){closeSheet();refreshCartUI();setTimeout(()=>{flyTo(card.querySelector('img'),$('.cartbar .q'));},120);toast('تمت الإضافة للسلة');}};}});
}

/* ---- search ---- */
R.search=()=>({html:`<div class="tbar"><button class="iconbtn" data-back>${ic('back')}</button><div class="search" style="flex:1;height:48px;box-shadow:var(--sh)">${ic('search',18)}<input id="q" placeholder="ابحث في أوردري"></div></div>
 <div class="pad"><div class="h3" style="margin:6px 0 10px">عمليات بحث شائعة</div><div class="row" style="flex-wrap:wrap;gap:8px" id="pop">${['مشاوي','سبانش لاتيه','ورد أحمر','صيدلية','سوشي','كيك','سماعات','تمر'].map(x=>`<button class="chip">${x}</button>`).join('')}</div><div id="res" style="margin-top:16px"></div></div>`,
 after(el){const q=$('#q',el),res=$('#res',el);setTimeout(()=>q.focus(),400);
  const run=v=>{v=v.trim();if(!v){res.innerHTML='';return;}const out=[];
   Object.values(ST).forEach(s=>{if((s.n+s.tags.join()).includes(v))out.push(`<button class="ord" data-go="store:${s.id}"><img src="img/${s.img}.jpg" alt=""><div><b>${s.n}</b><small>متجر · ${s.time} د</small></div></button>`);
    menuOf(s).forEach(sec=>sec.it.forEach(i=>{if(i[1].includes(v)||i[2].includes(v))out.push(`<button class="ord" data-go="store:${s.id}"><img src="img/${i[5]}.jpg" alt=""><div><b>${i[1]}</b><small>${s.n} · ${fmt(i[3])} ر.ع</small></div></button>`);}));});
   res.innerHTML=out.slice(0,14).join('')||'<p class="muted" style="text-align:center;padding:20px">ما لقينا شي، جرّب كلمة ثانية</p>';bindCommon(res);};
  q.oninput=()=>run(q.value);$$('#pop .chip',el).forEach(b=>b.onclick=()=>{q.value=b.textContent;run(b.textContent.replace('صيدلية','صيدلية'));});}});

/* ---- cart ---- */
function totals(){const sub=cartSub();const st=ST[S.cartStore]||{fee:0};const fee=st.fee;const disc=S.coupon?Math.min(sub*.2,40):0;const svc=sub?2:0;const vat=(sub-disc+fee+svc)*0;return {sub,fee,disc,svc,tip:sub?S.tip:0,total:sub-disc+fee+svc+(sub?S.tip:0)};}
R.cart=()=>{const s=ST[S.cartStore];
 if(!S.cart.length) return {html:`<div class="tbar"><button class="iconbtn" data-back>${ic('back')}</button><div class="h2">السلة</div></div>
  <div style="text-align:center;padding:60px 30px"><div style="width:140px;height:140px;border-radius:50%;margin:0 auto 20px;background:#efe7f6;display:grid;place-items:center;color:var(--cy3)">${ic('bag',64)}</div><div class="h2">سلتك فاضية</div><p class="muted" style="margin:8px 0 22px;font-size:13.5px">ابدأ واطلب من أكثر من 5,000 متجر</p><button class="btn" data-go="home">تسوّق الحين</button></div>${bnav('')}`};
 return {html:`<div class="tbar"><button class="iconbtn" data-back>${ic('back')}</button><div class="h2">السلة</div><button class="iconbtn" id="clr" style="color:var(--bad)">${ic('x',18)}</button></div>
  <div class="pad"><div class="box row" style="padding:12px"><img src="img/${s.img}.jpg" style="width:46px;height:46px;border-radius:14px;object-fit:cover" alt=""><div style="flex:1"><b>${s.n}</b><br><small class="muted">${ic('clock',12)} التوصيل خلال ${s.time} دقيقة</small></div><button class="chip" data-go="store:${s.id}">أضف المزيد</button></div>
  <div id="ci"></div>
  <div class="h3" style="margin:16px 0 8px">كود الخصم</div><div class="coupon">${ic('tag',18)}<input id="cp" placeholder="اكتب الكود" value="${S.coupon||''}"><button class="btn sm" id="ap">${S.coupon?'مفعّل ✓':'تطبيق'}</button></div><small class="muted" style="display:block;margin-top:6px">جرّب الكود ORDER20 لخصم 20%</small>
  <div class="h3" style="margin:18px 0 8px">إكرامية للمندوب 💙</div><div class="tips">${[0,5,10,15].map(t=>`<button class="${S.tip===t?'on':''}" data-tip="${t}">${t?fmt(t)+' ر.ع':'لا'}</button>`).join('')}</div>
  <div class="box sum" style="margin-top:16px" id="sum"></div></div><div style="height:110px"></div>
  <div class="cartbar" style="background:transparent;box-shadow:none;padding:0;height:auto"><button class="btn" data-go="checkout" style="height:60px">متابعة الدفع · <span id="gt"></span></button></div>`,
 after(el){
  const draw=()=>{if(!S.cart.length){render();return;}
   $('#ci',el).innerHTML=S.cart.map((c,i)=>`<div class="citem"><img src="img/${c.img}.jpg" alt=""><div class="tx"><b>${c.n}</b><small>${c.opts.join('، ')||'بدون إضافات'}</small><div style="font-weight:800;margin-top:4px">${sar(c.p*c.q)}</div></div><div class="qty sm"><button data-m="${i}">−</button><b class="num">${c.q}</b><button data-p="${i}">+</button></div></div>`).join('');
   $$('[data-m]',el).forEach(b=>b.onclick=()=>{const c=S.cart[+b.dataset.m];if(!c)return;c.q--;if(!c.q)S.cart.splice(+b.dataset.m,1);if(!S.cart.length)S.cartStore=null;draw();});
   $$('[data-p]',el).forEach(b=>b.onclick=()=>{const c=S.cart[+b.dataset.p];if(!c)return;c.q++;draw();});
   const t=totals();$('#sum',el).innerHTML=`<div><span>المجموع</span><b>${sar(t.sub)}</b></div><div><span>رسوم التوصيل</span><b>${t.fee?sar(t.fee):'<span style="color:var(--ok)">مجاني</span>'}</b></div><div><span>رسوم الخدمة</span><b>${sar(t.svc)}</b></div>${t.disc?`<div style="color:var(--ok)"><span>خصم ORDER20</span><b>-${sar(t.disc)}</b></div>`:''}${t.tip?`<div><span>إكرامية المندوب</span><b>${sar(t.tip)}</b></div>`:''}<div class="tot"><span>الإجمالي <small class="muted" style="font-weight:400;font-size:11px">شامل الضريبة</small></span><b>${sar(t.total)}</b></div>`;
   $('#gt',el).innerHTML=sar(t.total);};
  draw();
  $('#clr',el).onclick=()=>{S.cart=[];S.cartStore=null;render();toast('فضّينا السلة','x');};
  $('#ap',el).onclick=()=>{const v=$('#cp',el).value.trim().toUpperCase();if(v==='ORDER20'||v==='ORDER25'){S.coupon='ORDER20';$('#ap',el).textContent='مفعّل ✓';toast('تم تطبيق الخصم 🎉','tag');draw();}else{toast('الكود غير صحيح، جرّب ORDER20','x');}};
  $$('[data-tip]',el).forEach(b=>b.onclick=()=>{S.tip=+b.dataset.tip;$$('[data-tip]',el).forEach(x=>x.classList.toggle('on',x===b));draw();});
 }};};

/* ---- checkout ---- */
const PAYS=[['visa','فيزا / ماستركارد','بطاقة محفوظة •••• 4821','#1a1f71','#fff','VISA'],['newcard','إضافة بطاقة جديدة','دفع آمن بالبطاقة عبر PayMob','#f1eaf5','#3d0240','＋'],['apple','Apple Pay','الدفع بلمسة','#000','#fff',' Pay'],['bank','تحويل بنكي','حوّل المبلغ وارفع صورة الإيصال','#eefadc','#3d0240','🏦'],['cash','كاش عند الاستلام','ادفع للمندوب نقداً','#f1eaf5','#3d0240','💵']];
R.checkout=()=>{const t=totals();
 return {html:`<div class="tbar"><button class="iconbtn" data-back>${ic('back')}</button><div class="h2">إتمام الطلب</div></div>
 <div class="pad"><div class="box"><div class="row between"><b class="h3">${ic('pin',18)} ${S.addr.t}</b><button class="chip" id="chg" style="height:32px">تغيير</button></div><small class="muted" style="display:block;margin-top:6px">${S.addr.d}</small><div class="minimap" id="mm"></div></div>
 <div class="box"><b class="h3">وقت التوصيل</b><div class="row" style="margin-top:10px;gap:8px"><button class="chip on" data-when="0" style="flex:1;justify-content:center">${ic('bolt',16)} الحين · ${ST[S.cartStore]?.time||'25-35'} د</button><button class="chip" data-when="1" style="flex:1;justify-content:center">${ic('clock',16)} جدولة الطلب</button></div></div>
 <div class="h3" style="margin:6px 0 10px">طريقة الدفع</div>
 ${PAYS.map(p=>`<button class="pay ${S.pay===p[0]?'on':''}" data-pay="${p[0]}"><span class="lg" style="background:${p[3]};color:${p[4]};border:1px solid #ebe2f1">${p[5]}</span><span class="tx"><b>${p[1]}</b><small>${p[2]}</small></span><i class="rd" style="width:22px;height:22px;border-radius:50%;border:2px solid #d3c3dd"></i></button>`).join('')}
 <div class="box sum" style="margin-top:8px"><div><span>المجموع</span><b>${sar(t.sub)}</b></div><div><span>التوصيل والخدمة</span><b>${sar(t.fee+t.svc)}</b></div>${t.disc?`<div style="color:var(--ok)"><span>الخصم</span><b>-${sar(t.disc)}</b></div>`:''}<div class="tot"><span>الإجمالي</span><b>${sar(t.total)}</b></div></div>
 <div class="row" style="gap:8px;margin:4px 0 14px;color:var(--muted);font-size:11.5px">${ic('shield',16)} الدفع آمن ومشفّر. تكسب ${fmt(t.total*.05)} ر.ع كاش باك مع أوردري بلس</div>
 <div class="slide2pay" id="s2p"><div class="fill"></div><div class="lbl">اسحب لتأكيد الطلب · ${fmt(t.total)} ر.ع</div><div class="knob">${ic('next',24)}</div></div></div><div style="height:40px"></div>`,
 after(el){
  const mp=mkMap($('#mm',el),{static:true,center:[23.5581,58.3399],zoom:15});mp.pin&&mp.pin([23.5581,58.3399],pinHTML('#3d0240','⌂'));
  $('#chg',el).onclick=addrSheet;
  $$('[data-when]',el).forEach(b=>b.onclick=()=>{$$('[data-when]',el).forEach(x=>x.classList.toggle('on',x===b));if(b.dataset.when==='1')toast('اختار الوقت المناسب: اليوم 8:00 - 8:30 م','clock');});
  const mark=()=>$$('[data-pay]',el).forEach(b=>{const on=b.dataset.pay===S.pay;b.classList.toggle('on',on);b.querySelector('.rd').style.cssText=`width:22px;height:22px;border-radius:50%;border:${on?'7px solid #5e9a0c':'2px solid #d3c3dd'}`;});
  $$('[data-pay]',el).forEach(b=>b.onclick=()=>{S.pay=b.dataset.pay;mark();});mark();
  swipe($('#s2p',el),placeOrder);
 }};};
function placeOrder(){
  const t=totals();const id='VR-'+(48300+Math.floor(Math.random()*600));
  const o={id,store:S.cartStore,total:t.total,date:'الحين',st:'قيد التوصيل',items:cartCount(),live:true,pay:S.pay};
  S.orders.unshift(o);S.active=o;S.cart=[];S.cartStore=null;S.coupon=null;
  if(S.pay==='wallet')S.wallet=Math.max(0,S.wallet-t.total);
  S.cashback+=t.total*.05;
  reset('success',{id});
}
R.success=p=>({cls:'success',noFab:true,html:`<canvas id="confetti"></canvas><div class="chk"><svg viewBox="0 0 24 24" width="64" height="64"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#3d0240" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
 <div class="h1" style="margin-top:30px">تم استلام طلبك! 🎉</div><p style="color:#cdb6dd;margin:10px 0 4px;font-size:14px">رقم الطلب <b class="num" style="color:#fff">#${p.id}</b></p><p style="color:#cdb6dd;font-size:13px">المتجر يجهّز طلبك الحين، وبنعلمك أول ما يستلمه المندوب</p>
 <div style="width:100%;margin-top:34px"><button class="btn" id="trk">تتبّع الطلب</button><button class="btn navy" style="margin-top:10px;background:rgba(255,255,255,.08)" data-go="home">الرئيسية</button></div>`,
 after(el){setTimeout(()=>confetti($('#confetti',el)),300);$('#trk',el).onclick=()=>reset('track',{id:p.id});}});

/* ---- tracking ---- */
const TSTEPS=[['تم استلام الطلب','قبلنا طلبك وأرسلناه للمتجر'],['المتجر يجهّز طلبك','الوقت المتوقع للتجهيز 8 دقائق'],['المندوب استلم الطلب','فهد في طريقه لك'],['في الطريق إليك','المندوب يبعد عنك دقائق'],['تم التوصيل','بالعافية! 💙']];
R.track=p=>{const o=S.orders.find(x=>x.id===p.id)||S.active||S.orders[0];const s=ST[o.store]||ST.grill;
 return {cls:'trk',html:`<div class="mapwrap"><div class="map" id="map"></div></div>
 <div class="tb"><button class="iconbtn" data-go="home">${ic('back')}</button><div class="eta">الوصول المتوقع<b class="num" id="eta">18 د</b></div><button class="iconbtn" data-toast="الدعم متاح 24 ساعة">${ic('help',20)}</button></div>
 <div class="tpanel"><div class="grab" style="width:44px;height:5px;border-radius:5px;background:#e0d3e8;margin:0 auto 12px"></div>
  <div class="row between"><div><div class="h2" id="stt">${TSTEPS[0][0]}</div><small class="muted">طلب <span class="num">#${o.id}</span> من ${s.n}</small></div><span class="tag" id="ptag">جديد</span></div>
  <div class="steps" id="steps"><div class="prog" id="prog" style="height:0"></div>${TSTEPS.map((x,i)=>`<div class="step" data-s="${i}">${x[0]}<small>${x[1]}</small></div>`).join('')}</div>
  <div class="drv" id="drv" style="opacity:.4;transition:.5s"><img src="img/driver.jpg" alt=""><div class="tx"><b>فهد الحارثي</b><small><span class="star">★</span> 4.9 · دراجة · <span class="num">4821 أ ب</span></small></div><button class="iconbtn" id="chatb">${ic('chat',20)}</button><button class="iconbtn" data-toast="الاتصال بالمندوب عبر رقم مخفي">${ic('phone',20)}</button></div>
  <button class="btn ghost" style="margin-top:12px" data-toast="تقدر تلغي الطلب قبل ما يبدأ المتجر بالتجهيز">إلغاء الطلب</button></div>`,
 after(el){
  const mp=mkMap($('#map',el),{route:ROUTE,pad:[40,120]});
  mp.pin(ROUTE[0],pinHTML('#8ed318','🍽'));mp.pin(ROUTE[ROUTE.length-1],pinHTML('#3d0240','⌂'));
  const mv=mp.mover(bikeHTML());mv.set(0);
  let st=0,t=0;const prog=$('#prog',el),steps=$$('.step',el);
  const setStep=n=>{st=n;steps.forEach((x,i)=>{x.classList.toggle('done',i<n||(n===4&&i===4));x.classList.toggle('cur',i===n&&n<4);});prog.style.height=(n/4*100)+'%';$('#stt',el).textContent=TSTEPS[n][0];
   $('#ptag',el).textContent=['جديد','قيد التجهيز','تم الاستلام','في الطريق','تم التوصيل'][n];$('#ptag',el).className='tag '+(n===4?'ok':n>=2?'':'warn');if(n>=2)$('#drv',el).style.opacity=1;
   if(n===2)toast('فهد استلم طلبك وهو في الطريق 🛵','bike');if(n===4){o.st='تم التوصيل';o.live=false;setTimeout(()=>rateSheet(o),900);}};
  setStep(0);
  const timers=[setTimeout(()=>setStep(1),2500),setTimeout(()=>setStep(2),6000)];
  let eta=18;const run=setInterval(()=>{if(st<2)return;if(st===2)setStep(3);t+=.012;mv.set(t);eta=Math.max(1,Math.round(18*(1-t)));$('#eta',el).textContent=eta+' د';if(t>=1){clearInterval(run);setStep(4);$('#eta',el).textContent='وصل';}},180);
  onCleanup(()=>{timers.forEach(clearTimeout);clearInterval(run);});
  $('#chatb',el).onclick=chatSheet;
 }};};
function chatSheet(){
  sheet(`<div class="row" style="margin-bottom:14px"><img src="img/driver.jpg" style="width:44px;height:44px;border-radius:14px;object-fit:cover" alt=""><div><b>فهد الحارثي</b><br><small class="muted">مندوب أوردري</small></div></div>
   <div class="chat" id="cl"><div class="msg them">السلام عليكم، استلمت طلبك وأنا في الطريق 🛵</div><div class="msg me">وعليكم السلام، تمام الله يعطيك العافية</div></div>
   <div class="row" style="gap:6px;flex-wrap:wrap;margin:10px 0">${['أنا عند الباب','اتصل لما توصل','الدور الثالث'].map(x=>`<button class="chip" style="height:32px;font-size:12px">${x}</button>`).join('')}</div>
   <div class="row"><input class="inp" id="mi" placeholder="اكتب رسالة"><button class="iconbtn" id="sendm" style="background:var(--cg)">${ic('next',20)}</button></div>`,
  {after(sh){const cl=$('#cl',sh),mi=$('#mi',sh);const send=v=>{if(!v)return;cl.insertAdjacentHTML('beforeend',`<div class="msg me">${v.replace(/</g,'&lt;')}</div>`);mi.value='';setTimeout(()=>cl.insertAdjacentHTML('beforeend','<div class="msg them">أبشر 👍</div>'),900);};
   $('#sendm',sh).onclick=()=>send(mi.value.trim());$$('.chip',sh).forEach(b=>b.onclick=()=>send(b.textContent));}});
}
function rateSheet(o){
  sheet(`<div style="text-align:center"><img src="img/driver.jpg" style="width:80px;height:80px;border-radius:26px;object-fit:cover;margin:0 auto;border:3px solid var(--cy)" alt=""><div class="h2" style="margin-top:12px">وصلك الطلب! كيف كانت التجربة؟</div><p class="muted small" style="margin-top:4px">قيّم المندوب فهد والمتجر</p>
   <div class="stars5">${[1,2,3,4,5].map(i=>`<button data-r="${i}">★</button>`).join('')}</div>
   <div class="row" style="flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:14px">${['سريع','لبق','الأكل حار','تغليف ممتاز'].map(x=>`<button class="chip" style="height:32px;font-size:12px">${x}</button>`).join('')}</div>
   <button class="btn" id="sv">إرسال التقييم</button></div>`,
  {after(sh){$$('[data-r]',sh).forEach(b=>b.onclick=()=>$$('[data-r]',sh).forEach(x=>x.classList.toggle('on',+x.dataset.r<=+b.dataset.r)));$$('.chip',sh).forEach(b=>b.onclick=()=>b.classList.toggle('on'));
   $('#sv',sh).onclick=()=>{closeSheet();toast('شكرًا لتقييمك 💙','star');setTimeout(()=>reset('home'),900);};}});
}

/* ---- courier ---- */
R.courier=()=>{let sz=1,tp=0;
 return {html:`<div class="tbar"><button class="iconbtn" data-back>${ic('back')}</button><div class="h2">أوردري توصيل</div></div>
 <div class="pad"><div class="box" style="padding:0;overflow:hidden;position:relative;height:170px;margin-bottom:14px"><div class="map" id="cm"></div></div>
 <div class="route"><span class="ln"></span><div class="pt"><i style="background:var(--cy);box-shadow:0 0 0 5px rgba(142,211,24,.2)"></i><div><small>الاستلام من</small><b>${S.addr.t} · الخوير</b></div>${ic('pin',18)}</div><div style="height:1px;background:var(--line);margin-inline-start:26px"></div>
  <div class="pt"><i style="background:var(--navy)"></i><div><small>التوصيل إلى</small><input class="inp" id="to" style="height:38px;border:0;padding:0;font-weight:700" value="القرم، شارع السلطان قابوس"></div>${ic('search',18)}</div></div>
 <div class="h3" style="margin:18px 0 10px">وش نوع الغرض؟</div><div class="pkg" id="tp">${[['📄','أوراق ومستندات'],['🎁','هدية'],['👕','ملابس'],['🔑','مفاتيح'],['🍱','أكل'],['📦','أخرى']].map((x,i)=>`<button class="${i===tp?'on':''}" data-t="${i}"><span class="e">${x[0]}</span>${x[1]}</button>`).join('')}</div>
 <div class="h3" style="margin:18px 0 10px">حجم الغرض</div><div class="pkg" id="sz">${[['صغير','يناسب الظرف'],['وسط','حتى 10 كجم'],['كبير','يحتاج سيارة']].map((x,i)=>`<button class="${i===sz?'on':''}" data-z="${i}"><b>${x[0]}</b><small class="muted">${x[1]}</small></button>`).join('')}</div>
 <div class="box sum" style="margin-top:16px"><div><span>المسافة</span><b class="num">8.6 كم</b></div><div><span>الوقت المتوقع</span><b>25 دقيقة</b></div><div class="tot"><span>التكلفة</span><b id="cp">${sar(19)}</b></div></div>
 <button class="btn" id="go">اطلب مندوب الحين</button></div><div style="height:40px"></div>`,
 after(el){const mp=mkMap($('#cm',el),{route:DROUTE,dash:true,pad:[20,20]});mp.pin(DROUTE[0],pinHTML('#8ed318','A'));mp.pin(DROUTE[DROUTE.length-1],pinHTML('#3d0240','B'));
  const price=()=>$('#cp',el).innerHTML=sar([15,19,35][sz]);
  $$('[data-t]',el).forEach(b=>b.onclick=()=>{tp=+b.dataset.t;$$('[data-t]',el).forEach(x=>x.classList.toggle('on',x===b));});
  $$('[data-z]',el).forEach(b=>b.onclick=()=>{sz=+b.dataset.z;$$('[data-z]',el).forEach(x=>x.classList.toggle('on',x===b));price();});
  $('#go',el).onclick=()=>{const o={id:'VR-'+(49000+Math.floor(Math.random()*500)),store:'vmart',total:[15,19,35][sz],date:'الحين',st:'قيد التوصيل',items:1,live:true};S.orders.unshift(o);S.active=o;
   sheet(`<div style="text-align:center;padding:10px 0"><div style="position:relative;width:120px;height:120px;margin:0 auto"><div class="radar" style="width:120px;height:120px;margin:-60px"><i></i><i></i><i></i><b style="inset:42px"></b></div></div><div class="h2" style="margin-top:16px">ندوّر لك على أقرب مندوب…</div><p class="muted small" style="margin-top:6px">عادةً ياخذ أقل من دقيقة</p></div>`);
   setTimeout(()=>{closeSheet(true);toast('فهد قبل طلبك وهو في الطريق لك','bike');reset('track',{id:o.id});},2600);};
 }};};

/* ---- orders / wallet / profile / plus ---- */
R.orders=()=>({html:`<div class="tbar"><div class="h2">طلباتي</div></div><div class="chips"><button class="chip on">الكل</button><button class="chip">الحالية</button><button class="chip">السابقة</button></div>
 <div class="pad">${S.orders.map(o=>{const s=ST[o.store];return `<button class="ord" ${o.live?`data-go="track:${o.id}"`:`data-re="${o.store}"`}><img src="img/${s.img}.jpg" alt=""><div><b>${s.n}</b><small><span class="num">#${o.id}</span> · ${o.date} · ${o.items} منتجات</small><small style="margin-top:6px"><span class="tag ${o.live?'warn':'ok'}">${o.st}</span></small></div><div style="text-align:left"><b>${sar(o.total)}</b><br><small class="muted">${o.live?'تتبّع':'إعادة الطلب'}</small></div></button>`;}).join('')}</div>
 <div class="spacer"></div>${bnav('orders')}`,after(el){$$('[data-re]',el).forEach(b=>b.onclick=()=>go('store',{id:b.dataset.re}));}});

R.wallet=()=>({html:`<div class="tbar"><div class="h2">المحفظة</div></div>
 <div class="wcard"><div class="wm">${logo({word:false,mono:true})}</div><div class="row between"><small>رصيد محفظة أوردري</small><span class="tag dk">${ic('crown',12)} بلس</span></div><div class="bal"><span class="num" id="wb">0</span> <span style="font-size:16px">ر.ع</span></div><small>كاش باك هذا الشهر: <b style="color:var(--cy2)" class="num">${fmt(S.cashback)} ر.ع</b></small>
  <div style="position:absolute;bottom:22px;right:22px;left:22px;display:flex;justify-content:space-between;align-items:flex-end"><span class="num" style="letter-spacing:3px;font-size:14px;color:#eadbf3">•••• •••• 2026</span><span style="font-size:12px;color:#d3bde2">${S.user.n}</span></div></div>
 <div class="wact"><button data-toast="شحن المحفظة بالفيزا أو أبل باي"><i>${ic('plus')}</i>شحن</button><button data-toast="تحويل رصيد لصديق"><i>${ic('swap')}</i>تحويل</button><button data-go="plus"><i>${ic('crown')}</i>أوردري بلس</button><button data-toast="بطاقات هدايا أوردري"><i>${ic('gift')}</i>هدايا</button></div>
 <div class="pad"><div class="box" style="margin-top:18px"><div class="h3" style="margin-bottom:4px">آخر العمليات</div>
  ${[['كاش باك طلب نقطة قهوة','+0.285','أمس','var(--ok)','#e3f8f0','star'],['دفع طلب أوردري ماركت','-18.650','الخميس','var(--bad)','#ffe9ec','bag'],['شحن المحفظة بالفيزا','+30.000','الأربعاء','var(--cy3)','#eefadc','card'],['استرجاع طلب ملغي','+4.200','١٤ ديسمبر','var(--ok)','#e3f8f0','swap']].map(x=>`<div class="tx-row"><i style="background:${x[4]};color:${x[3]}">${ic(x[5],18)}</i><div><b style="font-size:13.5px">${x[0]}</b><small>${x[2]}</small></div><b class="num" style="color:${x[3]}">${x[1]}</b></div>`).join('')}</div></div>
 <div class="spacer"></div>${bnav('wallet')}`,after(el){countUp($('#wb',el),S.wallet/10,1500,3);}});

R.profile=()=>({html:`<div class="prof"><div class="aur"><i></i><i></i><i></i></div><img src="img/user.jpg" alt=""><div style="flex:1"><div class="h2">${S.user.n} البلوشي</div><small class="num" style="color:#d3bde2">${S.user.ph}</small><br><span class="tag dk" style="margin-top:6px">${ic('crown',12)} عضو أوردري بلس</span></div></div>
 <div class="pad"><div class="row" style="gap:10px;margin:16px 0"><div class="box" style="flex:1;text-align:center;margin:0"><b class="num h2">${S.orders.length+21}</b><br><small class="muted">طلب</small></div><div class="box" style="flex:1;text-align:center;margin:0"><b class="num h2">${fmt(S.cashback)}</b><br><small class="muted">ر.ع وفّرتها</small></div><div class="box" style="flex:1;text-align:center;margin:0"><b class="num h2">7</b><br><small class="muted">مفضلة</small></div></div>
 <div class="box">${[['pin','عناويني','a'],['card','طرق الدفع','p'],['heart','المفضلة','f'],['gift','ادعُ صديق واكسب 2 ر.ع','i'],['globe','اللغة: العربية','l'],['bell','الإشعارات','n'],['help','المساعدة والدعم','h'],['shield','الخصوصية والأمان','s']].map(x=>`<button class="mrow" data-m="${x[2]}"><i>${ic(x[0],20)}</i><span>${x[1]}</span>${ic('next',16)}</button>`).join('')}</div>
 <button class="btn ghost" style="color:var(--bad)" id="lo">${ic('logout',18)} تسجيل الخروج</button></div><div class="spacer"></div>${bnav('profile')}`,
 after(el){$$('[data-m]',el).forEach(b=>b.onclick=()=>{if(b.dataset.m==='a')addrSheet();else if(b.dataset.m==='l')toast('التطبيق يدعم العربي والإنجليزي','globe');else toast(b.querySelector('span').textContent,'bolt');});$('#lo',el).onclick=()=>{S.logged=false;reset('roles');};}});

R.plus=()=>({cls:'dark',html:`<div class="tbar"><button class="iconbtn glass" data-back>${ic('back')}</button><div class="h2">أوردري بلس</div></div>
 <div class="pad" style="text-align:center;padding-top:10px"><div style="width:110px;height:110px;margin:0 auto;border-radius:34px;background:var(--cg);display:grid;place-items:center;color:#3d0240;box-shadow:0 0 60px rgba(142,211,24,.6)">${ic('crown',56)}</div>
 <div class="h1" style="margin-top:20px"><span class="gold">وفّر في كل طلب</span></div><p style="color:#cdb6dd;font-size:13.5px;margin:8px 0 20px">الأعضاء يوفّرون بالمتوسط 12 ر.ع شهريًا</p>
 ${[['bike','توصيل مجاني بلا حدود','على الطلبات فوق 4 ر.ع'],['star','كاش باك 5%','يرجع لمحفظتك على كل طلب'],['tag','عروض حصرية','خصومات أسبوعية للأعضاء'],['bolt','أولوية في الطلبات','طلباتك لها أولوية وقت الزحمة']].map(x=>`<div class="row" style="text-align:right;padding:14px;border-radius:20px;background:rgba(255,255,255,.05);margin-bottom:10px;gap:14px"><i style="width:44px;height:44px;border-radius:14px;background:rgba(142,211,24,.15);color:var(--cy2);display:grid;place-items:center">${ic(x[0])}</i><div><b>${x[1]}</b><br><small style="color:#cdb6dd">${x[2]}</small></div></div>`).join('')}
 <div class="row" style="gap:10px;margin:16px 0"><button class="pay on" style="flex:1;flex-direction:column;background:rgba(142,211,24,.12);color:#fff;border-color:var(--cy)"><b>شهري</b><b class="num" style="font-size:20px">2.900 ر.ع</b></button><button class="pay" style="flex:1;flex-direction:column;color:#fff;border-color:rgba(255,255,255,.15)"><b>سنوي</b><b class="num" style="font-size:20px">24.900 ر.ع</b><small style="color:var(--cy2)">وفّر 28%</small></button></div>
 <button class="btn" data-toast="تم تفعيل الشهر المجاني 🎉">ابدأ شهرك المجاني</button></div><div style="height:40px"></div>`});

/* ================= MERCHANT ================= */
const MORD=[
 {id:'VR-48411',c:'سارة',it:['مشكل مشاوي ملكي ×1','حمص بالزيت ×2','سلطة فتوش ×1'],t:140,mins:2,st:'new'},
 {id:'VR-48405',c:'محمد',it:['شيش طاووق ×2','فلافل مقرمشة ×1'],t:98,mins:7,st:'prep',p:.55},
 {id:'VR-48398',c:'نورة',it:['ستيك ريب آي ×1','كيك الشوكولاتة ×1'],t:157,mins:12,st:'ready'}];
R.merchant=()=>{let tab=0;
 return {html:`<div class="mhead"><div class="aur" style="opacity:.5"><i></i><i></i><i></i></div><div class="row between"><div class="row"><img src="img/s_grill.jpg" style="width:50px;height:50px;border-radius:16px;object-fit:cover;border:2px solid var(--cy)" alt=""><div><b class="h2">مشويات الديرة</b><br><small style="color:#cdb6dd">فرع الخوير · تطبيق التاجر</small></div></div>
  <button class="row" id="op" style="gap:8px;color:#fff;font-size:12px"><span id="opl">${S.mOpen?'مفتوح':'مغلق'}</span><i class="tgl ${S.mOpen?'on':''}" id="opt"></i></button></div>
  <div class="kpis"><div class="kpi"><small>مبيعات اليوم</small><b><span class="num" id="k1">0</span> <span style="font-size:12px">ر.ع</span></b><span class="up">▲ 18% عن أمس</span></div><div class="kpi"><small>طلبات اليوم</small><b class="num" id="k2">0</b><span class="up">▲ 9 طلبات</span></div><div class="kpi"><small>متوسط التجهيز</small><b>11 د</b><span class="up">أسرع من 82% من المتاجر</span></div><div class="kpi"><small>التقييم</small><b><span class="star">★</span> 4.9</b><span class="up">8.4k تقييم</span></div></div>
  <div class="atabs" id="mt"><button class="on" data-t="0">الطلبات</button><button data-t="1">المنيو</button><button data-t="2">التقارير</button><button data-t="3">العروض</button></div></div>
  <div class="pad" id="mb" style="padding-top:16px"></div><div style="height:30px"></div>`,
 after(el){
  countUp($('#k1',el),684);countUp($('#k2',el),47);
  $('#op',el).onclick=()=>{S.mOpen=!S.mOpen;$('#opt',el).classList.toggle('on',S.mOpen);$('#opl',el).textContent=S.mOpen?'مفتوح':'مغلق';toast(S.mOpen?'المتجر يستقبل الطلبات':'أوقفنا استقبال الطلبات مؤقتًا','store');};
  const mb=$('#mb',el);let timers=[];
  const draw=()=>{timers.forEach(clearInterval);timers=[];
   if(tab===0){mb.innerHTML=MORD.map((o,i)=>`<div class="mord ${o.st==='new'?'new':''}" style="animation-delay:${i*.08}s"><div class="hd"><div><b>طلب <span class="num">#${o.id}</span></b><br><small class="muted">${o.c} · قبل ${o.mins} دقائق</small></div><span class="tag ${o.st==='new'?'':o.st==='prep'?'warn':'ok'}">${o.st==='new'?'طلب جديد':o.st==='prep'?'قيد التجهيز':'جاهز للاستلام'}</span></div>
     <ul>${o.it.map(x=>`<li>• ${x}</li>`).join('')}</ul>${o.st==='prep'?`<div class="prep"><i style="width:${o.p*100}%" data-p="${i}"></i></div><small class="muted">باقي تقريبًا <span data-l="${i}">4</span> دقائق</small>`:''}
     <div class="row between" style="margin-top:10px"><b>${sar(o.t)}</b><div class="row" style="gap:6px">${o.st==='new'?`<button class="btn sm red" data-rej="${i}">رفض</button><button class="btn sm" data-acc="${i}">قبول وتجهيز</button>`:o.st==='prep'?`<button class="btn sm" data-rdy="${i}">جاهز</button>`:`<span class="tag">${ic('bike',12)} المندوب فهد على بعد 2 د</span>`}</div></div></div>`).join('');
    $$('[data-acc]',mb).forEach(b=>b.onclick=()=>{const o=MORD[+b.dataset.acc];o.st='prep';o.p=.05;toast('قبلت الطلب، وبلغنا العميل','check');draw();});
    $$('[data-rej]',mb).forEach(b=>b.onclick=()=>{MORD.splice(+b.dataset.rej,1);toast('رفضت الطلب، وبنرجع المبلغ للعميل','x');draw();});
    $$('[data-rdy]',mb).forEach(b=>b.onclick=()=>{MORD[+b.dataset.rdy].st='ready';toast('أرسلنا تنبيه للمندوب','bike');draw();});
    $$('[data-p]',mb).forEach(bar=>{const o=MORD[+bar.dataset.p];timers.push(setInterval(()=>{o.p=Math.min(1,o.p+.04);bar.style.width=o.p*100+'%';const l=$(`[data-l="${bar.dataset.p}"]`,mb);if(l)l.textContent=Math.max(1,Math.round((1-o.p)*9));},1000));});
   }else if(tab===1){const m=MENUS.grill;mb.innerHTML=`<div class="row between" style="margin-bottom:12px"><b class="h3">المنتجات (${m.reduce((a,s)=>a+s.it.length,0)})</b><button class="btn sm" data-toast="إضافة منتج جديد بالصور والسعر">${ic('plus',16)} منتج</button></div>`+m.flatMap(s=>s.it).map((i,k)=>`<div class="prow" id="pr${k}"><img src="img/${i[5]}.jpg" alt=""><div><b style="font-size:13.5px">${i[1]}</b><br><small class="muted">${sar(i[3])}</small></div><i class="tgl on" data-av="${k}"></i></div>`).join('');
    $$('[data-av]',mb).forEach(t=>t.onclick=()=>{t.classList.toggle('on');$('#pr'+t.dataset.av,mb).classList.toggle('off');toast(t.classList.contains('on')?'المنتج متاح':'المنتج غير متاح مؤقتًا','store');});
   }else if(tab===2){const d=[42,58,51,66,73,88,94];mb.innerHTML=`<div class="box"><div class="row between"><b class="h3">مبيعات الأسبوع</b><span class="tag ok">▲ 23%</span></div><div class="bars" style="height:140px">${d.map((v,i)=>`<div><i style="background:linear-gradient(180deg,#c8f07e,#5e9a0c)" data-h="${v}"></i><small class="muted">${['سبت','أحد','إثنين','ثلاثاء','أربعاء','خميس','جمعة'][i]}</small></div>`).join('')}</div></div>
     <div class="box"><b class="h3">الأكثر مبيعًا</b>${[['مشكل مشاوي ملكي',184,'m_mixed'],['شيش طاووق',151,'m_kebab2'],['حمص بالزيت',133,'m_hummus']].map(x=>`<div class="tx-row"><img src="img/${x[2]}.jpg" style="width:44px;height:44px;border-radius:12px;object-fit:cover" alt=""><div><b style="font-size:13px">${x[0]}</b><small>${x[1]} طلب هذا الأسبوع</small></div></div>`).join('')}</div>
     <div class="box sum"><div><span>المبيعات</span><b>${sar(42870)}</b></div><div><span>عمولة أوردري 15%</span><b>-${sar(6430.5)}</b></div><div class="tot"><span>صافي المستحق</span><b>${sar(36439.5)}</b></div><small class="muted">التحويل البنكي كل يوم أحد</small></div>`;
    setTimeout(()=>$$('[data-h]',mb).forEach(b=>b.style.height=b.dataset.h+'%'),50);
   }else{mb.innerHTML=`<div class="box"><b class="h3">عروض فعّالة</b><div class="tx-row"><i style="background:#ffe9ec;color:var(--bad)">${ic('tag',18)}</i><div><b style="font-size:13px">خصم 25% نهاية الأسبوع</b><small>استخدمه 312 عميل</small></div><i class="tgl on"></i></div><div class="tx-row"><i style="background:#eefadc;color:var(--cy3)">${ic('bike',18)}</i><div><b style="font-size:13px">توصيل مجاني فوق 8 ر.ع</b><small>استخدمه 198 عميل</small></div><i class="tgl on"></i></div></div><button class="btn" data-toast="إنشاء عرض جديد بالنسبة والمدة">${ic('plus',18)} عرض جديد</button>`;
    $$('.tgl',mb).forEach(t=>t.onclick=()=>t.classList.toggle('on'));}
   bindCommon(mb);};
  draw();onCleanup(()=>timers.forEach(clearInterval));
  $$('#mt button',el).forEach(b=>b.onclick=()=>{tab=+b.dataset.t;$$('#mt button',el).forEach(x=>x.classList.toggle('on',x===b));draw();});
  const nt=setTimeout(()=>{if(tab===0){MORD.unshift({id:'VR-48420',c:'خالد',it:['كباب لحم بلدي ×2','سيخ ذرة مشوي ×2'],t:132,mins:0,st:'new'});draw();toast('🔔 طلب جديد وصلك!','bell');}},7000);onCleanup(()=>clearTimeout(nt));
 }};};

/* ================= DRIVER ================= */
R.driver=()=>({cls:'drvapp dark',html:`<div class="mapwrap"><div class="map" id="dm"></div></div><div class="radar" id="rd" style="display:none"><i></i><i></i><i></i><b></b></div>
 <div class="dtop"><div class="row between"><div class="row"><img src="img/driver.jpg" style="width:46px;height:46px;border-radius:15px;object-fit:cover;border:2px solid var(--cy)" alt=""><div><b>فهد الحارثي</b><br><small style="color:#cdb6dd"><span class="star">★</span> 4.9 · مندوب أوردري</small></div></div><button class="iconbtn glass" data-toast="ما فيه إشعارات جديدة">${ic('bell',20)}</button></div>
 <div class="dstat"><div><b class="num">${fmt(S.earn)}</b><small>أرباح اليوم ر.ع</small></div><div><b class="num">${S.trips}</b><small>رحلة</small></div><div><b class="num">6:40</b><small>ساعات أونلاين</small></div></div></div>
 <div class="dbottom" id="db"><div id="hint" style="text-align:center;color:#cdb6dd;font-size:12.5px;margin-bottom:12px">${S.online?'ندوّر لك على طلبات قريبة…':'شغّل الاستقبال عشان تبدأ تستقبل الطلبات'}</div>
  <button class="online ${S.online?'on':''}" id="on"><i class="sw"></i><div style="flex:1"><b id="ont">${S.online?'أنت متصل':'أنت غير متصل'}</b><br><small style="color:#cdb6dd">منطقة: الخوير والقرم · الطلب عالي الحين 🔥</small></div></button>
  <div class="row" style="gap:8px;margin-top:10px"><button class="btn navy" style="background:rgba(255,255,255,.08);height:48px;font-size:13px" id="earn">${ic('chart',18)} الأرباح</button><button class="btn navy" style="background:rgba(255,255,255,.08);height:48px;font-size:13px" data-toast="سجل 214 رحلة مكتملة">${ic('list',18)} الرحلات</button></div></div>`,
 after(el){const mp=mkMap($('#dm',el),{dark:true,center:[23.5816,58.4049],zoom:13});
  let reqT;const setOn=v=>{S.online=v;$('#on',el).classList.toggle('on',v);$('#ont',el).textContent=v?'أنت متصل':'أنت غير متصل';$('#hint',el).textContent=v?'ندوّر لك على طلبات قريبة…':'شغّل الاستقبال عشان تبدأ تستقبل الطلبات';$('#rd',el).style.display=v?'block':'none';
   clearTimeout(reqT);if(v)reqT=setTimeout(()=>request(el),3200);};
  $('#on',el).onclick=()=>setOn(!S.online);setOn(S.online);onCleanup(()=>clearTimeout(reqT));
  $('#earn',el).onclick=()=>go('dearn');}});
function request(el){
  if(cur.name!=='driver')return;
  const box=document.createElement('div');box.className='req';
  box.innerHTML=`<div class="row" style="gap:14px"><div class="cd"><svg width="64" height="64"><circle cx="32" cy="32" r="28" stroke="rgba(255,255,255,.1)" stroke-width="5" fill="none"/><circle id="cdc" cx="32" cy="32" r="28" stroke="#8ed318" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="176" stroke-dashoffset="0" style="transition:stroke-dashoffset 1s linear"/></svg><b class="num" id="cdn">15</b></div>
   <div style="flex:1"><small style="color:var(--cy2)">طلب جديد · مطعم</small><div class="h2">مشويات الديرة</div><small style="color:#cdb6dd">2 منتجات · مدفوع أونلاين</small></div><div style="text-align:left"><b style="font-size:22px;color:#b6ec55" class="num">1.850</b><br><small style="color:#cdb6dd">ر.ع</small></div></div>
   <div class="jstep" style="margin-top:14px"><i style="background:rgba(142,211,24,.15);color:var(--cy2)">${ic('store',18)}</i><div><b style="font-size:13px">الاستلام · القرم</b><small>1.2 كم منك</small></div></div>
   <div class="jstep"><i style="background:rgba(255,255,255,.08);color:#fff">${ic('pin',18)}</i><div><b style="font-size:13px">التوصيل · الخوير</b><small>8.4 كم · 22 دقيقة</small></div></div>
   <div class="row" style="gap:10px"><button class="btn navy" style="background:rgba(255,255,255,.08);flex:0 0 90px" id="rj">رفض</button><button class="btn" id="ac" style="flex:1">قبول الطلب</button></div>`;
  $('#app .screen').appendChild(box);
  let n=15;const t=setInterval(()=>{n--;const c=$('#cdn',box),cc=$('#cdc',box);if(!c){clearInterval(t);return;}c.textContent=n;cc.style.strokeDashoffset=176*(1-n/15);if(n<=0){clearInterval(t);box.remove();toast('فاتك الطلب، بيجيك غيره قريب','clock');}},1000);
  onCleanup(()=>clearInterval(t));
  $('#rj',box).onclick=()=>{clearInterval(t);box.remove();toast('رفضت الطلب','x');};
  $('#ac',box).onclick=()=>{clearInterval(t);go('djob');};
}
R.djob=()=>({cls:'drvapp dark',html:`<div class="mapwrap" style="bottom:40%"><div class="map" id="jm"></div></div>
 <div class="dtop"><div class="row between"><button class="iconbtn glass" data-back>${ic('back')}</button><div class="eta" style="background:rgba(38,1,42,.85)">باقي<b class="num" id="je">1.2 كم</b></div><button class="iconbtn glass" data-toast="فتح الملاحة في خرائط جوجل">${ic('nav',20)}</button></div></div>
 <div class="job"><div class="grab" style="width:44px;height:5px;border-radius:5px;background:#4a2a66;margin:0 auto 12px"></div>
  <div class="row between"><div><small style="color:var(--cy2)" id="jph">المرحلة 1 من 2</small><div class="h2" id="jt">روح للمطعم واستلم الطلب</div></div><span class="tag dk num">#VR-48411</span></div>
  <div class="jstep" style="margin-top:12px" id="js1"><i style="background:rgba(142,211,24,.15);color:var(--cy2)">${ic('store',18)}</i><div><b style="font-size:13.5px">مشويات الديرة</b><small>شارع السلطان قابوس، القرم · كود الاستلام <b class="num" style="color:#fff">4821</b></small></div><button class="iconbtn glass" data-toast="الاتصال بالمطعم">${ic('phone',18)}</button></div>
  <div class="jstep" id="js2" style="opacity:.45"><i style="background:rgba(255,255,255,.08)">${ic('user',18)}</i><div><b style="font-size:13.5px">سارة · الخوير</b><small>شارع أنس بن مالك، فيلا 12 · مدفوع ✓</small></div><button class="iconbtn glass" data-toast="الاتصال بالعميل برقم مخفي">${ic('phone',18)}</button></div>
  <div class="swipe" id="sw"><div class="lbl" id="swl">اسحب لتأكيد الاستلام من المطعم</div><div class="knob">${ic('next',24)}</div></div></div>`,
 after(el){
  const mp=mkMap($('#jm',el),{route:ROUTE,dark:true,pad:[30,30]});mp.pin(ROUTE[0],pinHTML('#8ed318','🍽'));mp.pin(ROUTE[ROUTE.length-1],pinHTML('#18c48f','⌂'));const mv=mp.mover(bikeHTML());mv.set(0);
  let phase=1,t=0;
  const anim=setInterval(()=>{if(phase!==2)return;t=Math.min(1,t+.01);mv.set(t);$('#je',el).textContent=(8.4*(1-t)).toFixed(1)+' كم';},150);onCleanup(()=>clearInterval(anim));
  const s1=()=>{phase=2;$('#jph',el).textContent='المرحلة 2 من 2';$('#jt',el).textContent='وصّل الطلب للعميل';$('#js1',el).style.opacity=.45;$('#js2',el).style.opacity=1;$('#je',el).textContent='8.4 كم';toast('تم الاستلام، بلغنا العميل إنك في الطريق','check');
   const sw=$('#sw',el);sw.outerHTML=`<div class="swipe green" id="sw"><div class="lbl">اسحب لتأكيد التسليم</div><div class="knob">${ic('next',24)}</div></div>`;swipe($('#sw',el),s2);};
  const s2=()=>{clearInterval(anim);S.earn+=18.5;S.trips++;
   sheet(`<div style="text-align:center;padding:10px 0"><div class="chk" style="width:96px;height:96px;margin:0 auto"><svg viewBox="0 0 24 24" width="48" height="48"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#3d0240" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div class="h2" style="margin-top:20px">تم التوصيل بنجاح 🎉</div><p style="color:#cdb6dd;margin:6px 0 16px">أضفنا لأرباحك</p><div style="font-size:40px;font-weight:800;color:#b6ec55" class="num">+1.850 <span style="font-size:16px">ر.ع</span></div><button class="btn" id="dn" style="margin-top:22px">طلب جديد</button></div>`,{dark:true,after:sh=>$('#dn',sh).onclick=()=>{closeSheet(true);reset('driver');}});};
  swipe($('#sw',el),s1);
 }});
R.dearn=()=>({cls:'dark',html:`<div class="tbar"><button class="iconbtn glass" data-back>${ic('back')}</button><div class="h2">أرباحي</div></div>
 <div class="pad"><div class="dcard" style="background:linear-gradient(130deg,#3d0240,#58045a 60%,#7a1a7e);border:0"><small style="color:#d3bde2">أرباح هذا الأسبوع</small><div style="font-size:36px;font-weight:800;margin:4px 0"><span class="num" id="we">0</span> <span style="font-size:15px">ر.ع</span></div><span class="tag dk">▲ 14% عن الأسبوع الماضي</span>
  <div class="bars">${[220,310,280,390,350,460,386].map((v,i)=>`<div><i data-h="${v/4.6}"></i><small>${['سبت','أحد','إثن','ثلا','أرب','خميس','جمعة'][i]}</small></div>`).join('')}</div></div>
 <div class="row" style="gap:10px"><div class="dcard" style="flex:1;text-align:center"><b class="h2 num">96</b><br><small style="color:#cdb6dd">رحلة</small></div><div class="dcard" style="flex:1;text-align:center"><b class="h2 num">41h</b><br><small style="color:#cdb6dd">أونلاين</small></div><div class="dcard" style="flex:1;text-align:center"><b class="h2 num">98%</b><br><small style="color:#cdb6dd">نسبة القبول</small></div></div>
 <div class="dcard">${[['إكراميات العملاء','+164.00'],['حوافز ساعات الذروة','+120.00'],['رسوم المنصة','-48.00']].map(x=>`<div class="row between" style="padding:9px 0;border-bottom:1px solid rgba(255,255,255,.06)"><span style="font-size:13.5px">${x[0]}</span><b class="num" style="color:${x[1][0]==='+'?'#b6ec55':'#ff8794'}">${x[1]}</b></div>`).join('')}</div>
 <button class="btn" data-toast="سحب الأرباح لحسابك البنكي خلال 24 ساعة">${ic('cash',18)} سحب الأرباح</button></div><div style="height:40px"></div>`,
 after(el){countUp($('#we',el),239.6,1400,3);setTimeout(()=>$$('[data-h]',el).forEach(b=>b.style.height=b.dataset.h+'%'),80);}});

/* ================= ADMIN ================= */
R.admin=()=>{let tab=0;
 return {cls:'adm',html:`<div class="ahead"><div class="aur" style="opacity:.45"><i></i><i></i><i></i></div><div class="row between"><div style="width:110px">${logo({light:true})}</div><div class="row"><span class="tag dk">● مباشر</span><img src="img/admin.jpg" style="width:38px;height:38px;border-radius:12px;object-fit:cover" alt=""></div></div>
  <div class="h1" style="margin-top:14px">لوحة التحكم</div><small style="color:#cdb6dd">مسقط · اليوم</small>
  <div class="atabs" id="at">${['نظرة عامة','الطلبات','المتاجر','المناديب','العروض','الإعدادات'].map((x,i)=>`<button class="${i?'':'on'}" data-t="${i}">${x}</button>`).join('')}</div></div>
  <div id="ab"></div><div style="height:30px"></div>`,
 after(el){const ab=$('#ab',el);let tmr=[];
  const draw=()=>{tmr.forEach(clearInterval);tmr=[];ab.innerHTML=ADM[tab]();bindCommon(ab);ADMA[tab]&&ADMA[tab](ab,tmr);};
  draw();onCleanup(()=>tmr.forEach(clearInterval));
  $$('#at button',el).forEach(b=>b.onclick=()=>{tab=+b.dataset.t;$$('#at button',el).forEach(x=>x.classList.toggle('on',x===b));draw();});}};};
const LORD=[['VR-48411','مشويات الديرة','سارة','14.000','قيد التجهيز','warn'],['VR-48409','أوردري ماركت','عبدالعزيز','21.250','في الطريق',''],['VR-48407','نقطة قهوة','ريم','3.800','تم التوصيل','ok'],['VR-48405','صيدلية الشفاء 24','ماجد','6.400','في الطريق',''],['VR-48402','بيت الورد','لمى','24.900','تم التوصيل','ok'],['VR-48399','تك زون','فيصل','329.900','بانتظار المندوب','warn']];
const ADM=[
 ()=>`<div class="akpi"><div style="--c:#8ed318"><small>طلبات اليوم</small><b class="num" id="a1">0</b><em>▲ 12.4%</em></div><div style="--c:#18c48f"><small>المبيعات</small><b><span class="num" id="a2">0</span> <span style="font-size:12px">ر.ع</span></b><em>▲ 8.1%</em></div><div style="--c:#ffc20a"><small>مناديب أونلاين</small><b class="num" id="a3">0</b><em>من 540 مندوب</em></div><div style="--c:#8f9094"><small>متاجر نشطة</small><b class="num" id="a4">0</b><em>▲ 23 متجر جديد</em></div></div>
  <div class="pad" style="margin-top:14px"><div class="box"><div class="row between"><b class="h3">الطلبات بالساعة</b><span class="tag">اليوم</span></div>
   <svg class="chart" viewBox="0 0 340 170" preserveAspectRatio="none"><defs><linearGradient id="ag" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#8ed318" stop-opacity=".45"/><stop offset="1" stop-color="#8ed318" stop-opacity="0"/></linearGradient></defs>
   ${[40,80,120].map(y=>`<line x1="0" x2="340" y1="${y}" y2="${y}" stroke="#ebe2f1"/>`).join('')}
   <path class="ar" d="M0 150 C30 140 45 120 70 118 S110 70 140 80 S180 40 210 50 S250 20 280 30 S320 15 340 12 L340 170 L0 170Z" fill="url(#ag)"/>
   <path class="ln" d="M0 150 C30 140 45 120 70 118 S110 70 140 80 S180 40 210 50 S250 20 280 30 S320 15 340 12" fill="none" stroke="#5e9a0c" stroke-width="3.5" stroke-linecap="round"/>
   <circle cx="340" cy="12" r="6" fill="#8ed318"><animate attributeName="r" values="5;9;5" dur="1.6s" repeatCount="indefinite"/></circle></svg>
   <div class="row between small muted"><span>12 ص</span><span>6 ص</span><span>12 م</span><span>6 م</span><span>الحين</span></div></div>
  <div class="box"><b class="h3">الطلبات حسب القسم</b><div class="donut" style="margin-top:10px"><svg width="130" height="130" viewBox="0 0 42 42" style="transform:rotate(-90deg)" id="dn"></svg><div class="leg">${[['مطاعم',46,'#5e9a0c'],['سوبرماركت',22,'#8ed318'],['قهوة',12,'#c8f07e'],['صحة وجمال',9,'#3d0240'],['أخرى',11,'#8f9094']].map(x=>`<div><i style="background:${x[2]}"></i>${x[0]} <b class="num" style="margin-inline-start:auto">${x[1]}%</b></div>`).join('')}</div></div></div>
  <div class="box"><div class="row between"><b class="h3">نشاط مباشر</b><span class="tag ok">● مباشر</span></div><div class="feed" id="feed"></div></div></div>`,
 ()=>`<div class="pad" style="margin-top:14px"><div class="row" style="gap:8px;margin-bottom:12px"><input class="inp" placeholder="ابحث برقم الطلب أو العميل" style="flex:1"><button class="iconbtn">${ic('search',18)}</button></div>
  <div class="box" style="padding:8px 10px;overflow-x:auto"><table class="tbl"><tr><th>الطلب</th><th>المتجر</th><th>العميل</th><th>المبلغ</th><th>الحالة</th></tr>${LORD.map(o=>`<tr><td class="num">${o[0]}</td><td>${o[1]}</td><td>${o[2]}</td><td class="num">${o[3]}</td><td><span class="tag ${o[5]}">${o[4]}</span></td></tr>`).join('')}</table></div>
  <div class="box"><b class="h3">إسناد يدوي</b><p class="muted small" style="margin:6px 0 10px">الطلب <span class="num">#VR-48399</span> ينتظر مندوب من 4 دقائق</p><button class="btn sm" data-toast="أسندنا الطلب لأقرب مندوب: سلطان (0.8 كم)">${ic('bike',16)} إسناد لأقرب مندوب</button></div></div>`,
 ()=>`<div class="pad" style="margin-top:14px"><div class="box" style="border:1.5px dashed #bce57c"><div class="row between"><b class="h3">طلبات انضمام جديدة</b><span class="tag warn">3</span></div>
   ${[['كافيه الضباب','قهوة · الغبرة','s_cafe'],['حلويات السلطان','حلويات · بوشر','s_sweet']].map((x,i)=>`<div class="tx-row" id="jr${i}"><img src="img/${x[2]}.jpg" style="width:44px;height:44px;border-radius:12px;object-fit:cover" alt=""><div><b style="font-size:13px">${x[0]}</b><small>${x[1]} · السجل التجاري مرفق</small></div><button class="btn sm" data-ok="${i}" style="height:34px">قبول</button></div>`).join('')}</div>
  ${Object.values(ST).slice(0,8).map(s=>`<div class="prow"><img src="img/${s.img}.jpg" alt=""><div><b style="font-size:13.5px">${s.n}</b><br><small class="muted"><span class="star">★</span> ${s.rate} · عمولة 15% · ${s.cnt} طلب</small></div><i class="tgl on"></i></div>`).join('')}</div>`,
 ()=>`<div class="pad" style="margin-top:14px"><div class="box" style="padding:0;overflow:hidden;height:230px"><div class="map" id="adm-map"></div></div>
  <div class="row" style="gap:10px"><div class="box" style="flex:1;text-align:center"><b class="h2 num" style="color:var(--ok)">312</b><br><small class="muted">متاح</small></div><div class="box" style="flex:1;text-align:center"><b class="h2 num" style="color:var(--cy3)">88</b><br><small class="muted">في رحلة</small></div><div class="box" style="flex:1;text-align:center"><b class="h2 num" style="color:var(--warn)">27</b><br><small class="muted">بانتظار التوثيق</small></div></div>
  ${[['فهد الحارثي','دراجة · 214 رحلة','4.9','driver'],['سلطان الكندي','سيارة · 188 رحلة','4.8','user'],['ماجد الرواحي','دراجة · 97 رحلة','4.7','admin']].map(x=>`<div class="prow"><img src="img/${x[3]}.jpg" alt=""><div><b style="font-size:13.5px">${x[0]}</b><br><small class="muted">${x[1]} · <span class="star">★</span> ${x[2]}</small></div><span class="tag ok">أونلاين</span></div>`).join('')}</div>`,
 ()=>`<div class="pad" style="margin-top:14px">${[['ORDER20','خصم 20% لكل العملاء','1,284 استخدام','ok'],['FREEDEL','توصيل مجاني للطلب الأول','3,902 استخدام','ok'],['RAMADAN','عروض رمضان','مجدول','warn']].map(x=>`<div class="box row"><i style="width:44px;height:44px;border-radius:14px;background:#eefadc;color:var(--cy3);display:grid;place-items:center">${ic('tag',20)}</i><div style="flex:1"><b class="num">${x[0]}</b><br><small class="muted">${x[1]} · ${x[2]}</small></div><span class="tag ${x[3]}">${x[3]==='ok'?'فعّال':'مجدول'}</span></div>`).join('')}
  <div class="box"><b class="h3">إشعار جماعي</b><input class="inp" style="margin:10px 0" value="🔥 خصم 25% على المطاعم الليلة فقط"><div class="row" style="gap:8px"><button class="chip on">كل العملاء</button><button class="chip">مسقط</button><button class="chip">أعضاء بلس</button></div><button class="btn sm" style="margin-top:12px" data-toast="أرسلنا الإشعار لـ 48,210 عميل">إرسال الإشعار</button></div></div>`,
 ()=>`<div class="pad" style="margin-top:14px"><div class="box rangebox"><b class="h3">العمولات والرسوم</b>
   <label class="lbl2">عمولة المتاجر: <b class="num" id="cv">15</b>%</label><input type="range" min="5" max="30" value="15" id="cr">
   <label class="lbl2">رسوم التوصيل لكل كم: <b class="num" id="fv">0.150</b> ر.ع</label><input type="range" min="0.05" max="0.5" step="0.05" value="0.15" id="fr">
   <label class="lbl2">الحد الأدنى للطلب: <b class="num" id="mv">3.000</b> ر.ع</label><input type="range" min="0" max="10" step="0.5" value="3" id="mr"></div>
  <div class="box"><b class="h3">المدن ومناطق التغطية</b>${[['مسقط','58 منطقة',1],['صحار','21 منطقة',1],['صلالة','19 منطقة',1],['نزوى','قريبًا',0]].map(x=>`<div class="tx-row"><i style="background:#eefadc;color:var(--cy3)">${ic('pin',18)}</i><div><b style="font-size:13px">${x[0]}</b><small>${x[1]}</small></div><i class="tgl ${x[2]?'on':''}"></i></div>`).join('')}</div>
  <div class="box"><b class="h3">بوابات الدفع</b><div class="row" style="flex-wrap:wrap;gap:8px;margin-top:10px">${['Visa / Mastercard','Apple Pay','تحويل بنكي','كاش','PayMob'].map(x=>`<span class="tag ok">✓ ${x}</span>`).join('')}</div></div>
  <button class="btn" data-toast="حفظنا الإعدادات">حفظ الإعدادات</button></div>`];
const ADMA=[
 (ab,tmr)=>{countUp($('#a1',ab),3842);countUp($('#a2',ab),28645);countUp($('#a3',ab),400);countUp($('#a4',ab),1268);
  const dn=$('#dn',ab);const segs=[[46,'#5e9a0c'],[22,'#8ed318'],[12,'#c8f07e'],[9,'#3d0240'],[11,'#8f9094']];let off=0;
  dn.innerHTML=`<circle cx="21" cy="21" r="15.9" fill="none" stroke="#f3edf7" stroke-width="6"/>`+segs.map(s=>{const c=`<circle cx="21" cy="21" r="15.9" fill="none" stroke="${s[1]}" stroke-width="6" stroke-dasharray="0 100" stroke-dashoffset="${-off}" data-v="${s[0]}"/>`;off+=s[0];return c;}).join('');
  setTimeout(()=>$$('circle[data-v]',dn).forEach(c=>c.setAttribute('stroke-dasharray',`${c.dataset.v} ${100-c.dataset.v}`)),100);
  const F=[['طلب جديد من أوردري ماركت','21.250 ر.ع'],['فهد سلّم طلب #VR-48402','العذيبة'],['متجر جديد انضم: كافيه الضباب','الغبرة'],['طلب جديد من مشويات الديرة','14.000 ر.ع'],['تقييم 5 نجوم لنقطة قهوة','“قهوة رهيبة”'],['اشتراك أوردري بلس جديد','2.900 ر.ع'],['طلب توصيل طرد','8.6 كم']];
  const feed=$('#feed',ab);let k=0;const add=()=>{const x=F[k++%F.length];feed.insertAdjacentHTML('afterbegin',`<div class="fi"><i></i><span style="flex:1">${x[0]}</span><small class="muted">${x[1]}</small></div>`);while(feed.children.length>6)feed.lastChild.remove();const a=$('#a1',ab);if(a&&k>3)a.textContent=(3842+k-3).toLocaleString('en');};
  for(let i=0;i<4;i++)add();tmr.push(setInterval(add,2200));},
 null,
 ab=>{$$('[data-ok]',ab).forEach(b=>b.onclick=()=>{$('#jr'+b.dataset.ok,ab).style.opacity=.4;b.textContent='تم ✓';toast('قبلنا المتجر وأرسلنا له بيانات الدخول','store');});$$('.tgl',ab).forEach(t=>t.onclick=()=>t.classList.toggle('on'));},
 (ab,tmr)=>{const mp=mkMap($('#adm-map',ab),{center:[23.5746,58.4299],zoom:12});const pts=[[23.5746,58.4674],[23.5641,58.4424],[23.5851,58.4049],[23.5606,58.3799],[23.5921,58.4799],[23.5711,58.4174],[23.5816,58.3549],[23.5641,58.4924],[23.6026,58.3924],[23.5501,58.4549]];
  if(mp.map)pts.forEach((p,i)=>mp.pin(p,`<div style="width:16px;height:16px;border-radius:50%;background:${i%3?'#18c48f':'#8ed318'};border:3px solid #fff;box-shadow:0 0 0 6px ${i%3?'rgba(24,196,143,.25)':'rgba(142,211,24,.25)'}"></div>`));},
 null,
 ab=>{[['cr','cv'],['fr','fv'],['mr','mv']].forEach(([r,v])=>$('#'+r,ab).oninput=e=>$('#'+v,ab).textContent=r==='cr'?e.target.value:(+e.target.value).toFixed(3));$$('.tgl',ab).forEach(t=>t.onclick=()=>t.classList.toggle('on'));}
];

/* ---------- boot ---------- */
const sn=$('#side-note');
if(sn){$('.sn-logo',sn).innerHTML=logo({light:true});$('.sn-roles',sn).innerHTML=ROLES.map(r=>`<button data-r="${r.id}">${r.n}</button>`).join('');$$('[data-r]',sn).forEach(b=>b.onclick=()=>startRole(b.dataset.r));}
const hashRole=(location.hash||'').slice(1);
if(['customer','merchant','driver','admin'].includes(hashRole)){S.logged=hashRole==='customer';startRole(hashRole);}else go('splash');
window.__vero={go,S,R};
window.__appBack=()=>{const r=$('#sheet-root');if(r&&r.innerHTML){closeSheet();return true;}if(hist.length){back();return true;}return false;};
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
