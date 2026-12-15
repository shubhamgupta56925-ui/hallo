export interface WeddingEvent {
  id: string;
  time: string;
  ritual: string;
  subtitle: string;
  hall: string;
  dressCode: string;
  dressIcon: 'sun' | 'flower' | 'music' | 'crown' | 'flame' | 'sparkles';
}

export interface DaySchedule {
  id: 'day1' | 'day2' | 'wedding';
  tabLabel: string;
  dateLabel: string;
  dayName: string;
  events: WeddingEvent[];
}

export interface MenuCourse {
  id: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    note: string;
  }[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  answer: 'bride' | 'groom';
  funFact: string;
}

export interface GuestPhoto {
  id: string;
  url: string;
  guestName: string;
  caption: string;
  uploadedAt: string;
  likes: number;
  aspect: 'portrait' | 'landscape';
}

export const WEDDING_INFO = {
  groomHi: 'आर्यन',
  groomEn: 'Aryan',
  brideHi: 'काव्या',
  brideEn: 'Kavya',
  initialsHi: 'आ · क',
  initialsEn: 'A & K',
  dateDisplayHi: '१४ फ़रवरी २०२७',
  dateNumeric: '14 · 02 · 2027',
  tithi: 'माघ शुक्ल अष्टमी, संवत २०८३ · रविवार',
  muhurat: 'शुभ विवाह मुहूर्त · सायं ७:३० बजे',
  targetDateIso: '2027-02-14T19:30:00+05:30',
  venueSearchQuery: 'Rambagh Palace, Jaipur, Rajasthan, India',
  hostWhatsappNumber: '919829012345',
  groomFamily: {
    heading: 'वर पक्ष',
    relation: 'सुपुत्र',
    parents: 'श्री राजेंद्र प्रताप सिंह एवं श्रीमती मीनाक्षी देवी',
    grandparents: 'पौत्र — स्व. ठाकुर महेंद्र सिंह राठौड़',
    city: 'उदयपुर, राजस्थान',
  },
  brideFamily: {
    heading: 'वधू पक्ष',
    relation: 'सुपुत्री',
    parents: 'श्री विक्रम आदित्य शर्मा एवं श्रीमती वसुंधरा शर्मा',
    grandparents: 'पौत्री — श्री हरिनारायण शर्मा एवं श्रीमती गायत्री देवी',
    city: 'जयपुर, राजस्थान',
  },
};

export const WEDDING_ASSETS = {
  heroBg: '/src/assets/images/royal_palace_hero_bg_1797339425250.jpg',
  couplePortrait: '/src/assets/images/couple_portrait_royal_1797339437383.jpg',
  mehendiPhoto: '/src/assets/images/guest_photo_mehendi_1797339433715.jpg',
  sangeetPhoto: '/src/assets/images/guest_photo_sangeet_1797339433627.jpg',
  mandapPhoto: '/src/assets/images/guest_photo_mandap_1797339429924.jpg',
};

export const EVENT_SCHEDULE: DaySchedule[] = [
  {
    id: 'day1',
    tabLabel: 'प्रथम दिवस',
    dateLabel: '१२ फ़रवरी २०२७',
    dayName: 'शुक्रवार · मंगल आरंभ',
    events: [
      {
        id: 'ganesh-poojan',
        time: 'प्रातः १०:३० बजे',
        ritual: 'गणेश पूजन एवं मंडप स्थापना',
        subtitle: 'वैदिक मंत्रोच्चार के साथ विवाह उत्सव का पावन शुभारंभ',
        hall: 'सूर्यवंश आँगन, पूर्वी प्रांगण',
        dressCode: 'पारंपरिक आइवरी एवं सुनहरा परिधान',
        dressIcon: 'sparkles',
      },
      {
        id: 'mehendi',
        time: 'दोपहर ०३:३० बजे',
        ritual: 'रॉयल मेहंदी एवं लोक संगीत',
        subtitle: 'हिना की सुगंध, कालबेलिया नृत्य और राजस्थानी आवभगत',
        hall: 'नखलिस्तान बाग़, लॉन १',
        dressCode: 'मेहंदी हरा, पिस्ता एवं फ्लोरल एथनिक',
        dressIcon: 'flower',
      },
      {
        id: 'welcome-dinner',
        time: 'रात्रि ०८:०० बजे',
        ritual: 'शाही स्वागत रात्रिभोज',
        subtitle: 'सितार वादन और मोमबत्तियों की रोशनी में पारिवारिक मिलन',
        hall: 'शीश महल टेरेस',
        dressCode: 'इंडो-वेस्टर्न एवं हल्का रॉयल एलिगेंस',
        dressIcon: 'crown',
      },
    ],
  },
  {
    id: 'day2',
    tabLabel: 'द्वितीय दिवस',
    dateLabel: '१३ फ़रवरी २०२७',
    dayName: 'शनिवार · उमंग और संगीत',
    events: [
      {
        id: 'haldi',
        time: 'प्रातः ११:०० बजे',
        ritual: 'फूलों की हल्दी उत्सव',
        subtitle: 'गेंदे और गुलाब की पंखुड़ियों की वर्षा के संग मंगल हल्दी',
        hall: 'चमेली चौक, फाउंटेन कोर्टयार्ड',
        dressCode: 'पीला, केसरिया एवं सरसों पीला परिधान',
        dressIcon: 'sun',
      },
      {
        id: 'sangeet',
        time: 'सायं ०७:३० बजे',
        ritual: 'शाही संगीत एवं नृत्य संध्या',
        subtitle: 'दोनों परिवारों की रंगारंग प्रस्तुतियाँ और सूफ़ी लाइव बैंड',
        hall: 'स्वर्ण दरबार बॉलरूम',
        dressCode: 'मिडनाइट नेवी, ब्लैक एवं एंटीक गोल्ड ग्लैमर',
        dressIcon: 'music',
      },
    ],
  },
  {
    id: 'wedding',
    tabLabel: 'शुभ विवाह',
    dateLabel: '१४ फ़रवरी २०२७',
    dayName: 'रविवार · पाणिग्रहण संस्कार',
    events: [
      {
        id: 'baraat',
        time: 'सायं ०५:३० बजे',
        ritual: 'शाही बारात एवं द्वारचार स्वागत',
        subtitle: 'शहनाई, नगाड़ों और विंटेज बग्घी के साथ वर-पक्ष का भव्य आगमन',
        hall: 'राजमहल मुख्य द्वार (रॉयल पोर्च)',
        dressCode: 'शाही पारंपरिक शेरवानी, साफ़ा एवं लहंगा',
        dressIcon: 'crown',
      },
      {
        id: 'varmala-phere',
        time: 'सायं ०७:३० बजे',
        ritual: 'वरमाला एवं सप्तपदी फेरे',
        subtitle: 'अग्नि के सात वचनों के संग आर्यन और काव्या का पावन मिलन',
        hall: 'स्वर्ण मंडप, झील-दृश्य प्रांगण',
        dressCode: 'भारतीय राजसी परिधान एवं पारंपरिक आभूषण',
        dressIcon: 'flame',
      },
      {
        id: 'reception',
        time: 'रात्रि ०९:०० बजे',
        ritual: 'शाही प्रीतिभोज एवं आशीर्वाद समारोह',
        subtitle: 'नवदंपति को शुभाशीष एवं भव्य राजस्थानी दावत',
        hall: 'महारानी बैंक्वेट एवं उद्यान',
        dressCode: 'रॉयल इंडियन फ़ॉर्मल',
        dressIcon: 'sparkles',
      },
    ],
  },
];

export const ROYAL_MENU: Record<'veg' | 'nonveg', MenuCourse[]> = {
  veg: [
    {
      id: 'veg-starters',
      title: 'शुरुआती व्यंजन',
      subtitle: 'तंदूर और राजसी रसोई से गरमा-गरम व्यंजन',
      items: [
        { name: 'केसरिया पनीर टिक्का', note: 'कश्मीरी केसर, दही और भुने मसालों में धीमी आंच पर सेंका गया' },
        { name: 'जोधपुरी मिर्ची वड़ा बाइट्स', note: 'खट्टी-मीठी इमली और पुदीने की चटनी के साथ' },
        { name: 'शाही मटर-मेवा गलौटी कबाब', note: 'केसर पराठे के टुकड़ों पर परोसे गए कोमल कबाब' },
        { name: 'दही के शोले एवं क्रिस्पी कमल ककड़ी', note: 'शहद-चिली ग्लेज़ और भुने तिल के साथ' },
      ],
    },
    {
      id: 'veg-main',
      title: 'मुख्य शाही भोज',
      subtitle: 'पारंपरिक रजवाड़ी और उत्तर भारतीय स्वाद',
      items: [
        { name: 'दाल बाटी चूरमा एवं पंचमेल दाल', note: 'शुद्ध देसी घी, लहसुन चटनी और केसरिया चूरमा सहित' },
        { name: 'शाही पनीर लबाबदार', note: 'काजू-मगज की मखमली ग्रेवी और कसूरी मेथी की सुगंध' },
        { name: 'केर सांगरी एवं गट्टे की शाही सब्ज़ी', note: 'मारवाड़ी पारंपरिक मसालों में धीमी आँच पर पकी' },
        { name: 'दाल बुख़ारा', note: '२४ घंटे धीमी आँच पर पकी काली उड़द दाल और सफेद मक्खन' },
      ],
    },
    {
      id: 'veg-breads',
      title: 'शाही रोटियाँ एवं पुलाव',
      subtitle: 'मिट्टी के तंदूर और दम हांडी से',
      items: [
        { name: 'केसरिया काजू-किशमिश कबूली पुलाव', note: 'देसी घी और गुलाब जल की सौंधी खुशबू के साथ' },
        { name: 'ख़मीरी रोटी एवं चूर-चूर नान', note: 'मक्खन और भुने लहसुन के स्पर्श सहित' },
        { name: 'राजस्थानी मिस्सी एवं बाजरा रोटी', note: 'ताज़ा मक्खन और गुड़ के साथ परोसी गई' },
      ],
    },
    {
      id: 'veg-desserts',
      title: 'मिष्ठान एवं डेज़र्ट',
      subtitle: 'शुभ अवसर की शाही मिठास',
      items: [
        { name: 'जयपुरी मलाई घेवर', note: 'गाढ़ी केसर रबड़ी और बारीक कटे पिस्ते से सजा' },
        { name: 'गरमा-गरम केसर जलेबी एवं रबड़ी', note: 'देसी घी में तली कुरकुरी जलेबी और ठंडी कुल्हड़ रबड़ी' },
        { name: 'मूंग दाल का शाही हलवा', note: 'बादाम, इलायची और खोये से भरपूर पारंपरिक स्वाद' },
        { name: 'बनारसी शाही मीठा पान', note: 'गुलकंद और चाँदी के वर्क के साथ' },
      ],
    },
  ],
  nonveg: [
    {
      id: 'nv-starters',
      title: 'शुरुआती व्यंजन',
      subtitle: 'कोयले की सिगड़ी और शाही दस्तरख़्वान से',
      items: [
        { name: 'शाही अवधी गलौटी कबाब', note: 'केवड़ा और विशेष मसालों के साथ उल्टे तवे के पराठे पर' },
        { name: 'मुर्ग़ ज़ाफ़रानी मलाई टिक्का', note: 'क्रीम, इलायची और केसर में मैरीनेट कर तंदूर में भुना' },
        { name: 'राजपूताना मटन शूला', note: 'संधा नमक, लौंग और धुएँ की सौंधी महक के साथ' },
        { name: 'अमृतसरी तवा फिश टिक्का', note: 'अजवाइन, नींबू और पुदीने की ताज़ा चटनी सहित' },
      ],
    },
    {
      id: 'nv-main',
      title: 'मुख्य शाही भोज',
      subtitle: 'राजवाड़ी और मुगलई दस्तरख़्वान के अनमोल व्यंजन',
      items: [
        { name: 'मेवाड़ी शाही लाल मास', note: 'मथानिया लाल मिर्च और देसी घी में धीमी आँच पर पका' },
        { name: 'मुर्ग़ मख़नी (बटर चिकन)', note: 'चारकोल-रोस्टेड टिक्का और मखमली टमाटर-मक्खन ग्रेवी' },
        { name: 'निज़ामी मटन रोगन जोश', note: 'कश्मीरी रतनजोत, सौंफ और केसर की सुगंध से भरपूर' },
        { name: 'सफ़ेद मास (रॉयल वाइट करी)', note: 'बादाम, काजू और काली मिर्च की मुलायम शाही ग्रेवी' },
      ],
    },
    {
      id: 'nv-breads',
      title: 'शाही रोटियाँ एवं बिरयानी',
      subtitle: 'दम पर पकी बिरयानी और लज़ीज़ रोटियाँ',
      items: [
        { name: 'अवधी कच्चे गोश्त की दम बिरयानी', note: 'बुर्हानी रायता और केसरिया बासमती चावल के साथ' },
        { name: 'शिरमाल एवं वारक़ी पराठा', note: 'केसर के दूध में सिकी मुलायम शाही रोटी' },
        { name: 'लहसुनी बटर नान एवं रूमाली रोटी', note: 'गरमा-गरम तंदूर से सीधे परोसी गई' },
      ],
    },
    {
      id: 'nv-desserts',
      title: 'मिष्ठान एवं डेज़र्ट',
      subtitle: 'दावत का मधुर और सुगंधित समापन',
      items: [
        { name: 'शाही टुकड़ा एवं केसर रबड़ी', note: 'देसी घी, गुलाब पंखुड़ियों और मेवों से सजा हुआ' },
        { name: 'बादाम फिरनी (मिट्टी के सकोरे में)', note: 'इलायची और चाँदी के वर्क के साथ ठंडी परोसी गई' },
        { name: 'अंजीर-अखरोट का गरम हलवा', note: 'वनीला बीन आइसक्रीम के स्कूप के साथ' },
        { name: 'कश्मीरी कहवा एवं शाही पान', note: 'दालचीनी, केसर और बादाम की कतरन सहित' },
      ],
    },
  ],
};

export const COUPLE_QUIZ: QuizQuestion[] = [
  {
    id: 1,
    question: 'सबसे पहले "आई लव यू" किसने कहा था?',
    answer: 'groom',
    funFact: 'आर्यन ने उदयपुर की फतेहसागर झील के किनारे पहली बार अपने दिल की बात कही थी!',
  },
  {
    id: 2,
    question: 'तैयार होने में सबसे ज़्यादा समय कौन लेता है?',
    answer: 'bride',
    funFact: 'काव्या हमेशा परफ़ेक्ट लुक चुनती हैं — और आर्यन मुस्कुराकर इंतज़ार करते हैं!',
  },
  {
    id: 3,
    question: 'रसोई में ज़्यादा स्वादिष्ट खाना कौन बनाता है?',
    answer: 'groom',
    funFact: 'आर्यन का हाथ से बना मसाला चाय और पास्ता पूरे परिवार का पसंदीदा है।',
  },
  {
    id: 4,
    question: 'शादी की तैयारियों और सजावट की सबसे ज़्यादा प्लानिंग किसने की?',
    answer: 'bride',
    funFact: 'काव्या ने फूलों के रंग से लेकर मंडप की रोशनी तक हर बारीकी ख़ुद चुनी है!',
  },
  {
    id: 5,
    question: 'छोटी-सी नोकझोंक के बाद पहले कौन मनाता है?',
    answer: 'groom',
    funFact: 'आर्यन पाँच मिनट से ज़्यादा नाराज़ नहीं रह पाते और तुरंत आइसक्रीम ले आते हैं।',
  },
  {
    id: 6,
    question: 'संगीत की रात डांस फ़्लोर पर सबसे ज़्यादा धमाल कौन मचाएगा?',
    answer: 'bride',
    funFact: 'काव्या की सहेलियों के साथ सरप्राइज़ परफ़ॉर्मेंस के लिए तैयार रहिए!',
  },
  {
    id: 7,
    question: 'घूमने-फिरने और हनीमून की पूरी यात्रा किसने तय की है?',
    answer: 'bride',
    funFact: 'काव्या की ट्रैवल बकेट-लिस्ट के आगे आर्यन ने ख़ुशी-ख़ुशी हामी भर दी!',
  },
];

export const INITIAL_GUEST_PHOTOS: GuestPhoto[] = [
  {
    id: 'seed-mehendi',
    url: WEDDING_ASSETS.mehendiPhoto,
    guestName: 'अदिति शर्मा (बहन)',
    caption: 'काव्या के हाथों में सजी प्यारी-सी मेहंदी और सुनहरी चूड़ियाँ।',
    uploadedAt: 'अभी-अभी',
    likes: 28,
    aspect: 'portrait',
  },
  {
    id: 'seed-sangeet',
    url: WEDDING_ASSETS.sangeetPhoto,
    guestName: 'रोहित राठौड़ (मित्र)',
    caption: 'संगीत रिहर्सल की जगमगाती शाम — हर तरफ़ खुशियाँ ही खुशियाँ!',
    uploadedAt: '२ घंटे पहले',
    likes: 34,
    aspect: 'landscape',
  },
  {
    id: 'seed-mandap',
    url: WEDDING_ASSETS.mandapPhoto,
    guestName: 'मीनाक्षी देवी (वर पक्ष)',
    caption: 'स्वर्ण मंडप की तैयारियाँ — झील के किनारे दिव्य दृश्य।',
    uploadedAt: '४ घंटे पहले',
    likes: 41,
    aspect: 'landscape',
  },
  {
    id: 'seed-couple',
    url: WEDDING_ASSETS.couplePortrait,
    guestName: 'विक्रम शर्मा (वधू पक्ष)',
    caption: 'हमारे प्यारे आर्यन और काव्या — सदा सुखी रहो!',
    uploadedAt: 'कल',
    likes: 52,
    aspect: 'portrait',
  },
];
