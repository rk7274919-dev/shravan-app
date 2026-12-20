/* Shravan — sample data for the prototype.
   Every screen reads its data from this one file. A later milestone swaps
   these fixtures for API calls backed by Netlify Database (see PLAN.md).
   Text fields are {en, hi, ...}; missing languages fall back to English. */
var DATA={
user:{name:"Kamala",age:72,lang:"hi",city:"Pune"},

/* Today's medicines. slot / food are i18n keys. */
meds:[
 {id:"m1",name:"Amlodipine 5 mg",ico:"💊",time:"08:00",slot:"morning",food:"afterFood",for:{en:"Blood pressure",hi:"रक्तचाप",ta:"இரத்த அழுத்தம்",bn:"রক্তচাপ",mr:"रक्तदाब"},left:18,total:30},
 {id:"m2",name:"Metformin 500 mg",ico:"💊",time:"08:30",slot:"morning",food:"afterFood",for:{en:"Sugar",hi:"शुगर",ta:"சர்க்கரை",bn:"সুগার",mr:"साखर"},left:4,total:60},
 {id:"m3",name:"Vitamin D3",ico:"🌞",time:"13:30",slot:"noon",food:"afterFood",for:{en:"Bones",hi:"हड्डियाँ",ta:"எலும்புகள்",bn:"হাড়",mr:"हाडे"},left:22,total:30},
 {id:"m4",name:"Atorvastatin 10 mg",ico:"💊",time:"21:00",slot:"night",food:"afterFood",for:{en:"Heart",hi:"दिल",ta:"இதயம்",bn:"হৃদয়",mr:"हृदय"},left:6,total:30}
],

/* Health log, oldest first. sys/dia mmHg, sugar mg/dL fasting, weight kg. */
health:[
 {d:"2026-12-07",sys:148,dia:92,sugar:142,weight:64.8},
 {d:"2026-12-09",sys:145,dia:90,sugar:138,weight:64.6},
 {d:"2026-12-11",sys:142,dia:88,sugar:131,weight:64.5},
 {d:"2026-12-13",sys:140,dia:88,sugar:135,weight:64.3},
 {d:"2026-12-15",sys:137,dia:86,sugar:126,weight:64.1},
 {d:"2026-12-17",sys:135,dia:85,sugar:122,weight:64.0},
 {d:"2026-12-19",sys:132,dia:84,sugar:118,weight:63.8}
],

volunteers:[
 {id:"v1",name:"Priya Sharma",langs:["hi","en","mr"],rating:4.9,visits:42,km:1.2,color:"#bfe8c8"},
 {id:"v2",name:"Arun Kumar",langs:["ta","en"],rating:4.7,visits:31,km:2.5,color:"#bcd6fa"},
 {id:"v3",name:"Sudipta Das",langs:["bn","hi","en"],rating:4.8,visits:27,km:3.1,color:"#ffc4bf"},
 {id:"v4",name:"Snehal Patil",langs:["mr","hi"],rating:4.6,visits:19,km:0.9,color:"#ffdf9a"},
 {id:"v5",name:"Rahul Verma",langs:["hi"],rating:4.5,visits:12,km:1.8,color:"#e6d6ff"}
],
lastVisit:{vol:"v1",date:"18 Dec"},

/* type = index into reqTypes, when = index into whenOpts */
myRequests:[{id:"q1",type:1,when:1,vol:"v1",status:"acc"}],

/* What the volunteer view shows */
incoming:[
 {id:"r1",senior:"Ramesh Iyer",age:78,lang:"ta",type:0,when:0,km:0.8,note:{en:"Would love someone to read the newspaper with me.",hi:"कोई मेरे साथ अख़बार पढ़ दे तो अच्छा लगेगा।"}},
 {id:"r2",senior:"Lakshmi Bai",age:81,lang:"mr",type:3,when:0,km:1.4,note:{en:"Need help collecting medicines from the chemist.",hi:"दवा की दुकान से दवाइयाँ लाने में मदद चाहिए।"}},
 {id:"r3",senior:"Abdul Rahman",age:74,lang:"hi",type:1,when:1,km:2.2,note:{en:"Help me fill the Ayushman card form.",hi:"आयुष्मान कार्ड का फ़ॉर्म भरने में मदद करें।"}},
 {id:"r4",senior:"Gita Sen",age:69,lang:"bn",type:2,when:2,km:3.0,note:{en:"An evening walk by the lake.",hi:"झील के किनारे शाम की सैर।"}}
],

events:[
 {id:"e1",ico:"🧘",when:"Mon 22 Dec · 7:00 am",title:{en:"Gentle morning yoga",hi:"सुबह का हल्का योग",ta:"மென்மையான காலை யோகா",bn:"হালকা সকালের যোগ",mr:"सकाळचा हलका योग"},place:{en:"Nehru Park",hi:"नेहरू पार्क"},going:18},
 {id:"e2",ico:"🩺",when:"Wed 24 Dec · 10:00 am",title:{en:"Free BP, sugar & eye check-up camp",hi:"मुफ़्त बीपी, शुगर और आँख जाँच शिविर",ta:"இலவச BP, சர்க்கரை & கண் பரிசோதனை முகாம்",bn:"বিনামূল্যে BP, সুগার ও চোখ পরীক্ষা শিবির",mr:"मोफत बीपी, साखर व डोळे तपासणी शिबिर"},place:{en:"Community Hall, Sector 4",hi:"सामुदायिक भवन, सेक्टर 4"},going:42},
 {id:"e3",ico:"🎶",when:"Fri 26 Dec · 5:30 pm",title:{en:"Bhajan & tea evening",hi:"भजन और चाय की शाम",ta:"பஜனை & தேநீர் மாலை",bn:"ভজন ও চায়ের সন্ধ্যা",mr:"भजन आणि चहाची संध्याकाळ"},place:{en:"Shiv Mandir hall",hi:"शिव मंदिर हॉल"},going:25},
 {id:"e4",ico:"📱",when:"Sat 27 Dec · 11:00 am",title:{en:"Learn safe UPI & spotting phone scams",hi:"सुरक्षित UPI और फ़ोन ठगी पहचानना सीखें",ta:"பாதுகாப்பான UPI & மோசடி அழைப்புகளை அறிதல்",bn:"নিরাপদ UPI ও ফোন প্রতারণা চেনা শিখুন",mr:"सुरक्षित UPI आणि फोन फसवणूक ओळखायला शिका"},place:{en:"Public Library",hi:"सार्वजनिक पुस्तकालय"},going:14}
],

tips:[
 {ico:"🚶",en:"A 20-minute walk after breakfast helps blood sugar and keeps knees strong.",hi:"नाश्ते के बाद 20 मिनट की सैर शुगर को ठीक रखती है और घुटनों को मज़बूत।"},
 {ico:"💧",en:"Drink a glass of water every two hours, even if you are not thirsty.",hi:"प्यास न लगे तब भी हर दो घंटे में एक गिलास पानी पिएँ।"},
 {ico:"🧂",en:"Use less salt and pickles — it helps keep blood pressure down.",hi:"नमक और अचार कम खाएँ — इससे रक्तचाप नियंत्रित रहता है।"},
 {ico:"🌙",en:"Keep a night light on the way to the bathroom to prevent falls.",hi:"गिरने से बचने के लिए बाथरूम के रास्ते में रात की बत्ती जलाकर रखें।"},
 {ico:"📞",en:"Call one friend or relative every day. Talking keeps the mind active.",hi:"हर दिन किसी एक दोस्त या रिश्तेदार को फ़ोन करें। बातचीत से मन सक्रिय रहता है।"},
 {ico:"🥗",en:"Fill half your plate with vegetables and add dal for protein.",hi:"आधी थाली सब्ज़ियों से भरें और प्रोटीन के लिए दाल लें।"}
],

helplines:[
 {n:"112",t:{en:"National emergency",hi:"राष्ट्रीय आपातकाल",ta:"தேசிய அவசரம்",bn:"জাতীয় জরুরি",mr:"राष्ट्रीय आपत्काल"}},
 {n:"108",t:{en:"Ambulance",hi:"एम्बुलेंस",ta:"ஆம்புலன்ஸ்",bn:"অ্যাম্বুলেন্স",mr:"रुग्णवाहिका"}},
 {n:"14567",t:{en:"Elderline – senior citizens helpline",hi:"एल्डरलाइन – वरिष्ठ नागरिक हेल्पलाइन",ta:"எல்டர்லைன் – மூத்த குடிமக்கள் உதவி",bn:"এল্ডারলাইন – প্রবীণ নাগরিক হেল্পলাইন",mr:"एल्डरलाइन – ज्येष्ठ नागरिक हेल्पलाइन"}},
 {n:"100",t:{en:"Police",hi:"पुलिस",ta:"காவல்துறை",bn:"পুলিশ",mr:"पोलीस"}},
 {n:"1930",t:{en:"Cyber fraud helpline",hi:"साइबर ठगी हेल्पलाइन",ta:"சைபர் மோசடி உதவி",bn:"সাইবার প্রতারণা হেল্পলাইন",mr:"सायबर फसवणूक हेल्पलाइन"}}
],
contacts:[
 {name:"Vikram (son)",ico:"👨"},
 {name:"Meera (daughter)",ico:"👩"},
 {name:"Dr. Kulkarni",ico:"🩺"}
],

pension:{
 monthly:3500,bank:"SBI ••4821",ppo:"••••7316",creditDay:1,
 history:[
  {d:"2026-12-01",amt:3500},{d:"2026-11-01",amt:3500},{d:"2026-10-01",amt:3500},
  {d:"2026-09-01",amt:3500},{d:"2026-08-01",amt:3500},{d:"2026-07-01",amt:3200}
 ],
 docs:[
  {ico:"🧾",t:{en:"Life certificate (Jeevan Pramaan)",hi:"जीवन प्रमाण पत्र (जीवन प्रमाण)"},d:{en:"Submit every November at your bank, or online with an Aadhaar face or fingerprint scan.",hi:"हर नवंबर में बैंक में, या आधार से चेहरा/उँगली स्कैन करके ऑनलाइन जमा करें।"}},
  {ico:"🪪",t:{en:"Aadhaar linked to your bank account",hi:"बैंक खाते से जुड़ा आधार"},d:{en:"Needed for direct transfer of the pension.",hi:"पेंशन सीधे खाते में आने के लिए ज़रूरी।"}},
  {ico:"📄",t:{en:"Pension Payment Order (PPO)",hi:"पेंशन भुगतान आदेश (PPO)"},d:{en:"Keep the PPO number safe — it is asked for in every pension request.",hi:"PPO नंबर सँभालकर रखें — हर पेंशन अनुरोध में यह पूछा जाता है।"}},
  {ico:"🏦",t:{en:"Bank passbook",hi:"बैंक पासबुक"},d:{en:"Update it monthly to check that the pension has arrived.",hi:"हर महीने अपडेट कराएँ ताकि पता रहे कि पेंशन आई या नहीं।"}},
  {ico:"📱",t:{en:"Mobile number linked to bank & Aadhaar",hi:"बैंक और आधार से जुड़ा मोबाइल नंबर"},d:{en:"For OTPs and credit SMS alerts. Never share an OTP on a phone call.",hi:"OTP और जमा SMS के लिए। फ़ोन पर कभी OTP न बताएँ।"}},
  {ico:"🧮",t:{en:"PAN and Form 15H (if interest income)",hi:"PAN और फ़ॉर्म 15H (ब्याज आय हो तो)"},d:{en:"Submit Form 15H each April to avoid tax being cut from bank interest.",hi:"बैंक ब्याज से टैक्स न कटे, इसके लिए हर अप्रैल फ़ॉर्म 15H दें।"}}
 ]
},

/* Scheme list: [id, category, official site] — names and summaries live in i18n.js */
schemes:[["s1","health","https://pmjay.gov.in"],["s2","health","https://pmjay.gov.in"],["s3","pension","https://licindia.in"],["s8","pension","https://nsap.nic.in"],["s4","other","https://socialjustice.gov.in"],["s5","other","https://socialjustice.gov.in"],["s6","other","https://socialjustice.gov.in"],["s7","other","https://socialjustice.gov.in"]],
/* Simple eligibility rule per scheme: minimum age, BPL required. null = informational only */
rules:{s1:{age:70},s2:{age:60},s3:{age:60},s8:{age:60,bpl:true},s6:{age:60},s4:null,s5:null,s7:null},
icons:{s1:"🏥",s2:"🦯",s3:"🛡️",s8:"💰",s4:"🏅",s5:"🚀",s6:"🎟️",s7:"📜"},

schemeDetails:{
 s1:{en:{elig:["Every senior citizen aged 70 or above","Any income — no means test"],ben:["Free cashless treatment up to ₹5 lakh a year","Covers hospital stay, surgery and medicines at listed hospitals","Families already in PM-JAY get an extra ₹5 lakh top-up for the senior"],how:["Open the Ayushman app or beneficiary.nha.gov.in","Complete Aadhaar e-KYC","Download your Ayushman Vay Vandana card, or ask at a listed hospital"],docs:["Aadhaar card","Mobile number linked to Aadhaar"]},
     hi:{elig:["70 वर्ष या उससे अधिक आयु के सभी वरिष्ठ नागरिक","आय की कोई शर्त नहीं"],ben:["हर साल ₹5 लाख तक मुफ़्त कैशलेस इलाज","सूचीबद्ध अस्पतालों में भर्ती, ऑपरेशन और दवाइयाँ शामिल","जो परिवार पहले से PM-JAY में हैं, उन्हें वरिष्ठ के लिए ₹5 लाख अतिरिक्त"],how:["आयुष्मान ऐप या beneficiary.nha.gov.in खोलें","आधार e-KYC पूरा करें","आयुष्मान वय वंदना कार्ड डाउनलोड करें या सूचीबद्ध अस्पताल में पूछें"],docs:["आधार कार्ड","आधार से जुड़ा मोबाइल नंबर"]}},
 s2:{en:{elig:["Seniors aged 60 or above","BPL card holders, or low monthly income","Age-related difficulty such as poor hearing, sight or walking"],ben:["Free aids: walking sticks, walkers, wheelchairs, hearing aids, spectacles, dentures","Ayushman Bharat health cover for eligible seniors"],how:["Visit an assessment camp run by the district social welfare office or ALIMCO","A doctor checks which aid you need","The aid is given at a distribution camp"],docs:["Aadhaar card","BPL card or income certificate","Age proof","Passport-size photo"]},
     hi:{elig:["60 वर्ष या अधिक आयु के वरिष्ठ","BPL कार्ड धारक या कम मासिक आय","उम्र से जुड़ी परेशानी जैसे कम सुनना, कम दिखना या चलने में दिक़्क़त"],ben:["मुफ़्त उपकरण: छड़ी, वॉकर, व्हीलचेयर, श्रवण यंत्र, चश्मा, नकली दाँत","पात्र वरिष्ठों के लिए आयुष्मान भारत स्वास्थ्य कवर"],how:["ज़िला समाज कल्याण कार्यालय या ALIMCO के जाँच शिविर में जाएँ","डॉक्टर जाँच करके ज़रूरी उपकरण तय करते हैं","वितरण शिविर में उपकरण दिया जाता है"],docs:["आधार कार्ड","BPL कार्ड या आय प्रमाण पत्र","आयु प्रमाण","पासपोर्ट साइज़ फ़ोटो"]}},
 s3:{en:{elig:["Seniors aged 60 or above","Check with LIC whether the plan is open for new applications"],ben:["Assured monthly, quarterly or yearly pension for a one-time payment","Amount returned on maturity"],how:["Visit an LIC branch or licindia.in","Ask about current senior pension plans and terms","Fill the proposal form with your documents"],docs:["Aadhaar card","PAN card","Age proof","Bank account details"]},
     hi:{elig:["60 वर्ष या अधिक आयु के वरिष्ठ","LIC से पूछें कि योजना नए आवेदन के लिए खुली है या नहीं"],ben:["एकमुश्त राशि पर तय मासिक, तिमाही या वार्षिक पेंशन","अवधि पूरी होने पर राशि वापस"],how:["LIC शाखा या licindia.in पर जाएँ","वरिष्ठ पेंशन योजनाओं और शर्तों के बारे में पूछें","दस्तावेज़ों के साथ प्रस्ताव फ़ॉर्म भरें"],docs:["आधार कार्ड","PAN कार्ड","आयु प्रमाण","बैंक खाते का विवरण"]}},
 s8:{en:{elig:["Aged 60 or above","Household listed below the poverty line (BPL)"],ben:["₹200 a month from the central government for ages 60–79","₹500 a month from age 80","Most states add their own amount on top"],how:["Apply at your gram panchayat, municipal office or district social welfare office","Many states also accept online applications","The pension is paid into your bank or post office account"],docs:["Aadhaar card","BPL card","Age proof","Bank or post office passbook","Passport-size photo"]},
     hi:{elig:["60 वर्ष या अधिक आयु","गरीबी रेखा से नीचे (BPL) सूची में परिवार"],ben:["60–79 वर्ष के लिए केंद्र सरकार से ₹200 प्रति माह","80 वर्ष से ₹500 प्रति माह","ज़्यादातर राज्य इसमें अपनी राशि जोड़ते हैं"],how:["ग्राम पंचायत, नगर कार्यालय या ज़िला समाज कल्याण कार्यालय में आवेदन करें","कई राज्यों में ऑनलाइन आवेदन भी होता है","पेंशन बैंक या डाकघर खाते में आती है"],docs:["आधार कार्ड","BPL कार्ड","आयु प्रमाण","बैंक या डाकघर पासबुक","पासपोर्ट साइज़ फ़ोटो"]}},
 s4:{en:{elig:["Senior citizens with outstanding service to society","Institutions working for senior citizens"],ben:["National recognition with a certificate, medal and cash award","Presented on the International Day of Older Persons (1 October)"],how:["Nominations open each year on the Ministry of Social Justice website","Nominations can come through state governments"],docs:["Nomination form","Short profile of the work done"]},
     hi:{elig:["समाज के लिए उत्कृष्ट सेवा करने वाले वरिष्ठ नागरिक","वरिष्ठ नागरिकों के लिए काम करने वाली संस्थाएँ"],ben:["प्रमाण पत्र, पदक और नकद पुरस्कार के साथ राष्ट्रीय सम्मान","अंतरराष्ट्रीय वृद्धजन दिवस (1 अक्टूबर) पर दिया जाता है"],how:["हर साल सामाजिक न्याय मंत्रालय की वेबसाइट पर नामांकन खुलते हैं","राज्य सरकारों के माध्यम से भी नामांकन"],docs:["नामांकन फ़ॉर्म","किए गए काम का संक्षिप्त विवरण"]}},
 s5:{en:{elig:["Startups building products or services for seniors","Registered company with an innovative idea"],ben:["Government funding support","Guidance and visibility through a government portal"],how:["Apply on the SAGE portal of the Ministry of Social Justice","Selected startups are reviewed by an expert committee"],docs:["Company registration","Startup recognition certificate","Business plan"]},
     hi:{elig:["वरिष्ठों के लिए उत्पाद या सेवाएँ बनाने वाले स्टार्टअप","नए विचार वाली पंजीकृत कंपनी"],ben:["सरकारी वित्तीय सहायता","सरकारी पोर्टल से मार्गदर्शन और पहचान"],how:["सामाजिक न्याय मंत्रालय के SAGE पोर्टल पर आवेदन करें","विशेषज्ञ समिति चुने गए स्टार्टअप की समीक्षा करती है"],docs:["कंपनी पंजीकरण","स्टार्टअप मान्यता प्रमाण पत्र","व्यवसाय योजना"]}},
 s6:{en:{elig:["Citizens aged 60 or above (some benefits from 80)"],ben:["Higher interest on bank fixed deposits","Senior Citizens Savings Scheme at post offices and banks","Higher income tax exemption and up to ₹50,000 deduction on interest","Lower berth preference and priority counters in railways and offices"],how:["Show your age proof at the bank, post office or counter","Ask for the senior citizen rate or queue"],docs:["Aadhaar card or senior citizen ID","PAN card for bank and tax benefits"]},
     hi:{elig:["60 वर्ष या अधिक आयु के नागरिक (कुछ लाभ 80 वर्ष से)"],ben:["बैंक FD पर अधिक ब्याज","डाकघर और बैंकों में वरिष्ठ नागरिक बचत योजना","अधिक आयकर छूट और ब्याज पर ₹50,000 तक की कटौती","रेलवे में नीचे की बर्थ की प्राथमिकता और अलग काउंटर"],how:["बैंक, डाकघर या काउंटर पर आयु प्रमाण दिखाएँ","वरिष्ठ नागरिक दर या लाइन के लिए कहें"],docs:["आधार कार्ड या वरिष्ठ नागरिक पहचान पत्र","बैंक और कर लाभ के लिए PAN कार्ड"]}},
 s7:{en:{elig:["All citizens aged 60 or above"],ben:["Sets the government’s goals for income security, health care, safety and housing for seniors","Supports the right to maintenance under the Maintenance and Welfare of Parents and Senior Citizens Act, 2007"],how:["No application — this is a policy","For maintenance or safety issues, contact the district Maintenance Tribunal or Elderline 14567"],docs:["None needed"]},
     hi:{elig:["60 वर्ष या अधिक आयु के सभी नागरिक"],ben:["वरिष्ठों की आय सुरक्षा, स्वास्थ्य, सुरक्षा और आवास के लिए सरकार के लक्ष्य तय करती है","माता-पिता एवं वरिष्ठ नागरिक भरण-पोषण अधिनियम, 2007 के तहत भरण-पोषण के अधिकार का समर्थन"],how:["कोई आवेदन नहीं — यह एक नीति है","भरण-पोषण या सुरक्षा की समस्या के लिए ज़िला न्यायाधिकरण या एल्डरलाइन 14567 से संपर्क करें"],docs:["कोई ज़रूरत नहीं"]}}
}
};
