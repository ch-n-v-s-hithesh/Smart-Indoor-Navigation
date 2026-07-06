const API_BASE = "http://127.0.0.1:5000";

const translations = {
  "en-IN": {
    "app_title": "Smart Indoor Navigation",
    "app_desc": "Find rooms, departments and facilities at ACEE.",
    "start_placeholder": "Start location (optional)",
    "search_placeholder": "Destination (e.g. 302, canteen)",
    "block_placeholder": "Block filter",
    "search_btn": "Search",
    "lang_label": "Direction language:",
    "voice_label": "Enable voice navigation",
    "speak_btn": "Speak Directions",
    "search_help": "Try: Room 302, Canteen, Lab.",
    "quick_access": "Quick Access",
    "search_results": "Search Results",
    "no_results": "No matches found. Try another query.",
    "directions": "Directions",
    "footer_support": "🔵 ACEE B.TECH COLLEGE | For support call: <strong>+91 1234567890</strong>",
    "footer_address": "📍 ACEE, Andhra Pradesh | Email: B.TECH@ACEE.IN",
    "type": "Type:",
    "type_ROOM": "ROOM",
    "type_FACILITY": "FACILITY",
    "type_DEPARTMENT": "DEPARTMENT",
    "block_prefix": "Block",
    "floor_prefix": "Floor",
    "block_na": "Block N/A",
    "floor_na": "Floor N/A",
    "no_specific_dept": "No specific dept",
    "block_near_playground": "Near Playground",
    "floor_ground": "Ground",
    "dept": "Dept:",
    "msg_quick_failed": "Quick access list could not load from backend; using local defaults.",
    "msg_search_empty": "Please enter a search term.",
    "msg_search_cache": "Backend search is unavailable; showing cached local results.",
    "msg_search_no_match": "No matches found in cache or backend. Try another query.",
    "msg_details_cache": "Backend details API unavailable; showing local cached data.",
    "msg_details_error": "Unable to load location details.",
    "msg_lang_changed": "Language changed to English",
    "msg_voice_enable": "Enable voice navigation with the checkbox first.",
    "msg_voice_select": "Please select a location first to hear directions.",
    "msg_voice_notsupported": "Speech synthesis not supported by this browser.",
    "msg_speaking": "Speaking directions in English...",
    "msg_speaking_te": "Speaking directions in Telugu...",
    "msg_speaking_hi": "Speaking directions in Hindi...",
    "msg_directions_unavailable": "Directions are unavailable.",
    "back_btn": "← Back to Results"
  },
  "te-IN": {
    "app_title": "స్మార్ట్ ఇండోర్ నావిగేషన్",
    "app_desc": "ACEE లో గదులు, విభాగాలు మరియు సౌకర్యాలను కనుగొనండి.",
    "start_placeholder": "ప్రారంభ స్థానం (ఐచ్ఛికం)",
    "search_placeholder": "గమ్యం (ఉదా. 302, క్యాంటీన్)",
    "block_placeholder": "బ్లాక్ ఫిల్టర్",
    "search_btn": "శోధించండి",
    "lang_label": "నావిగేషన్ భాష:",
    "voice_label": "వాయిస్ నావిగేషన్‌ను ప్రారంభించండి",
    "speak_btn": "దిశలను చదవండి",
    "search_help": "ప్రయత్నించండి: గది 302, క్యాంటీన్, ల్యాబ్.",
    "quick_access": "క్విక్ యాక్సెస్",
    "search_results": "శోధన ఫలితాలు",
    "no_results": "సరిపోలేవి కనుగొనబడలేదు. మరొక శోధన చేయండి.",
    "directions": "దిశలు",
    "footer_support": "🔵 ACEE B.TECH COLLEGE | మద్దతు కొరకు కాల్ చేయండి: <strong>+91 1234567890</strong>",
    "footer_address": "📍 ACEE, ఆంధ్రప్రదేశ్ | ఇమెయిల్: B.TECH@ACEE.IN",
    "type": "రకం:",
    "type_ROOM": "గది (ROOM)",
    "type_FACILITY": "సౌకర్యం (FACILITY)",
    "type_DEPARTMENT": "విభాగం (DEPARTMENT)",
    "block_prefix": "బ్లాక్",
    "floor_prefix": "అంతస్తు",
    "block_na": "బ్లాక్ N/A",
    "floor_na": "అంతస్తు N/A",
    "no_specific_dept": "నిర్దిష్ట విభాగం లేదు",
    "block_near_playground": "ప్లేగ్రౌండ్ దగ్గర",
    "floor_ground": "గ్రౌండ్",
    "dept": "విభాగం:",
    "msg_quick_failed": "క్విక్ యాక్సెస్ జాబితా బ్యాకెండ్ నుండి లోడ్ కాలేదు; స్థానిక డిఫాల్ట్‌లను ఉపయోగిస్తోంది.",
    "msg_search_empty": "దయచేసి శోధన పదాన్ని నమోదు చేయండి.",
    "msg_search_cache": "బ్యాకెండ్ శోధన అందుబాటులో లేదు; కాష్ చేసిన ఫలితాలను చూపుతోంది.",
    "msg_search_no_match": "ఫలితాలు కనుగొనబడలేదు. మరొక శోధన ప్రయత్నించండి.",
    "msg_details_cache": "బ్యాకెండ్ వివరాలు అందుబాటులో లేవు; స్థానిక డేటాను చూపుతోంది.",
    "msg_details_error": "స్థాన వివరాలను లోడ్ చేయడం సాధ్యం కాలేదు.",
    "msg_lang_changed": "భాష తెలుగుకి మార్చబడింది",
    "msg_voice_enable": "ముందుగా చెక్‌బాక్స్‌తో వాయిస్ నావిగేషన్‌ను ప్రారంభించండి.",
    "msg_voice_select": "దిశలను వినడానికి ముందుగా ఒక స్థానాన్ని ఎంచుకోండి.",
    "msg_voice_notsupported": "ఈ బ్రౌజర్‌లో వాయిస్ నావిగేషన్ మద్దతు లేదు.",
    "msg_speaking": "ఆంగ్లంలో దిశలను చదువుతోంది...",
    "msg_speaking_te": "తెలుగులో దిశలను చదువుతోంది...",
    "msg_speaking_hi": "हिंदी में दिशा-निर्देश पढ़ रहे हैं...",
    "msg_directions_unavailable": "దిశలు అందుబాటులో లేవు.",
    "back_btn": "← ఫలితాలకు వెనుకకు"
  },
  "hi-IN": {
    "app_title": "स्मार्ट इंडोर नेविगेशन",
    "app_desc": "ACEE में कमरे, विभाग और सुविधाएं खोजें।",
    "start_placeholder": "प्रारंभिक स्थान (वैकल्पिक)",
    "search_placeholder": "गंतव्य (जैसे 302, कैंटीन)",
    "block_placeholder": "ब्लॉक फ़िल्टर",
    "search_btn": "खोजें",
    "lang_label": "नेविगेशन भाषा:",
    "voice_label": "वॉयस नेविगेशन चालू करें",
    "speak_btn": "दिशा-निर्देश सुनें",
    "search_help": "प्रयास करें: कमरा 302, कैंटीन, लैब।",
    "quick_access": "त्वरित पहुंच",
    "search_results": "खोज परिणाम",
    "no_results": "कोई मेल नहीं मिला। कोई अन्य खोजें।",
    "directions": "दिशा-निर्देश",
    "footer_support": "🔵 ACEE B.TECH COLLEGE | सहायता के लिए कॉल करें: <strong>+91 1234567890</strong>",
    "footer_address": "📍 ACEE, आंध्र प्रदेश | ईमेल: B.TECH@ACEE.IN",
    "type": "प्रकार:",
    "type_ROOM": "कमरा (ROOM)",
    "type_FACILITY": "सुविधा (FACILITY)",
    "type_DEPARTMENT": "विभाग (DEPARTMENT)",
    "block_prefix": "ब्लॉक",
    "floor_prefix": "मंज़िल",
    "block_na": "ब्लॉक N/A",
    "floor_na": "मंज़िल N/A",
    "no_specific_dept": "कोई विशिष्ट विभाग नहीं",
    "block_near_playground": "खेल के मैदान के पास",
    "floor_ground": "ग्राउंड",
    "dept": "विभाग:",
    "msg_quick_failed": "क्विक एक्सेस सूची बैकएंड से लोड नहीं हो सकी; स्थानीय डिफ़ॉल्ट का उपयोग कर रहे हैं।",
    "msg_search_empty": "कृपया एक खोज शब्द दर्ज करें।",
    "msg_search_cache": "बैकएंड खोज अनुपलब्ध है; स्थानीय रूप से कैश किए गए परिणाम दिखा रहा है।",
    "msg_search_no_match": "कोई मेल नहीं मिला। कोई अन्य खोजें।",
    "msg_details_cache": "बैकएंड विवरण API अनुपलब्ध है; स्थानीय कैश डेटा दिखा रहा है।",
    "msg_details_error": "स्थान विवरण लोड करने में असमर्थ।",
    "msg_lang_changed": "भाषा हिंदी में बदल दी गई है",
    "msg_voice_enable": "पहले चेकबॉक्स के साथ वॉयस नेविगेशन चालू करें।",
    "msg_voice_select": "दिशा-निर्देश सुनने के लिए पहले एक स्थान चुनें।",
    "msg_voice_notsupported": "इस ब्राउज़र में स्पीच सिंथेसिस समर्थित नहीं है।",
    "msg_speaking": "अंग्रेजी में दिशा-निर्देश पढ़ रहे हैं...",
    "msg_speaking_te": "तेलुगु में दिशा-निर्देश पढ़ रहे हैं...",
    "msg_speaking_hi": "हिंदी में दिशा-निर्देश पढ़ रहे हैं...",
    "msg_directions_unavailable": "दिशा-निर्देश उपलब्ध नहीं हैं।",
    "back_btn": "← परिणामों पर वापस जाएं"
  }
};

let localData = [
  {
    id: "admin",
    name: "Admin Office",
    name_te: "అడ్మిన్ ఆఫీస్",
    name_hi: "एडमिन ऑफिस",
    department: "Administration",
    department_te: "అడ్మినిస్ట్రేషన్",
    department_hi: "प्रशासन",
    block: "Main Block",
    floor: "Ground",
    type: "room",
    map: "admin_block.png",
    steps: [
      "Step 1: Start your journey at the Main College Gate.",
      "Step 2: Walk straight ahead for about 50 meters following the main pathway.",
      "Step 3: Arrive at the Main Block and enter through the central glass doors.",
      "Step 4: Proceed directly into the main lobby area.",
      "Step 5: Look straight ahead to find the Admin Office entrance."
    ],
    steps_te: [
      "ప్రధాన గేటు వద్ద ప్రవేశించండి",
      "మెయిన్ బ్లాక్ వైపు 50 మీటర్లు నేరుగా నడవండి",
      "ప్రధాన లాబీలోకి ప్రవేశించండి",
      "అడ్మిన్ ఆఫీస్ నేరుగా ముందు ఉంది"
    ],
    steps_hi: [
      "मुख्य द्वार से प्रवेश करें",
      "मुख्य ब्लॉक की ओर 50 मीटर सीधे चलें",
      "मुख्य लॉबी में प्रवेश करें",
      "एडमिन ऑफिस सीधा आगे है"
    ]
  },
  {
    id: 1,
    name: "Room 302",
    name_te: "గది 302",
    name_hi: "कमरा 302",
    department: "CSE Lab",
    department_te: "CSE ల్యాబ్",
    department_hi: "CSE लैब",
    block: "A",
    floor: "3",
    type: "room",
    map: "A_block_clean.png",
    steps: [
      "Step 1: Begin at the Main College Entrance.",
      "Step 2: Continue walking straight on the main road for roughly 80 meters.",
      "Step 3: Locate the entrance to Block A and walk inside.",
      "Step 4: Use the nearest staircase or elevator to reach the 3rd floor.",
      "Step 5: Turn left into the corridor; Room 302 will be the second door."
    ],
    steps_te: [
      "ప్రధాన గేటు వద్ద ప్రవేశించండి",
      "80 మీటర్లు నేరుగా నడవండి",
      "బ్లాక్ A లోకి వెళ్లి",
      "మూడవ అంతస్తుకు మెట్లెక్కండి",
      "గది 302 ఎడమవైపున ఉంటుంది"
    ],
    steps_hi: [
      "मुख्य द्वार से प्रवेश करें",
      "80 मीटर सीधे चलें",
      "ब्लॉक A में प्रवेश करें",
      "तीसरी मंजिल की ओर सीढ़ियां लें",
      "कमरा 302 आपके बाईं ओर है"
    ]
  },
  {
    id: 2,
    name: "Canteen",
    name_te: "క్యాంటీన్",
    name_hi: "कैंटीन",
    department: "Food Services",
    department_te: "ఆహార సేవలు",
    department_hi: "खाद्य सेवाएं",
    block: "Near Playground",
    floor: "Ground",
    type: "facility",
    map: "canteen.png",
    steps: [
      "Step 1: Beginning from the Main Gate, take an immediate left turn.",
      "Step 2: Follow the paved walkway past the open playground.",
      "Step 3: Continue straight for another 30 meters.",
      "Step 4: The Canteen building will be prominently visible to your right."
    ],
    steps_te: [
      "ప్రధాన గేటు వద్ద ఎడమకు తిరగండి",
      "ప్లేగ్రౌండ్ వద్ద దిగి వెళ్లండి",
      "క్యాంటీన్ కుడివైపున ఉంటుంది"
    ],
    steps_hi: [
      "मुख्य द्वार से बाएं मुड़ें",
      "खेल के मैदान के पास से चलें",
      "कैंटीन दाईं ओर है"
    ]
  },
  {
    id: 3,
    name: "Library",
    name_te: "గ్రంధాలయం",
    name_hi: "पुस्तकालय",
    department: "Library",
    department_te: "గ్రంధాలయం",
    department_hi: "पुस्तकालय",
    block: "B",
    floor: "2",
    type: "facility",
    map: "library.png",
    steps: [
      "Step 1: Enter through the Main Campus Gate.",
      "Step 2: Walk directly down the central road heading towards  left side Block A.",
      "Step 3: Enter the main double doors of Block A.",
      "Step 4: Go Farward Turn Right.",
      "Step 5: Left side is Library"
    ],
    steps_te: [
      "ప్రధాన క్యాంపస్ గేట్ ద్వారా లోపలికి ప్రవేశించండి।",
      "నేరుగా సెంట్రల్ రోడ్ మీద నడుస్తూ ఎడమ వైపు బ్లాక్ A వైపు వెళ్లండి।",
      "బ్లాక్ A యొక్క ప్రధాన డబుల్ డోర్స్ ద్వారా లోపలికి వెళ్లండి।",
      "ముందుకు వెళ్లి కుడి వైపు తిరగండి।",
      "ఎడమ వైపున లైబ్రరీ ఉంటుంది।"
    ],
    steps_hi: [
      'मुख्य परिसर के गेट से अंदर प्रवेश करें।',
      'सीधे केंद्रीय सड़क पर चलें और बाईं ओर ब्लॉक A की ओर जाएं।',
      'ब्लॉक A के मुख्य डबल दरवाजों से अंदर जाएं।',
      'आगे बढ़ें और दाईं ओर मुड़ें।',
      'बाईं तरफ पुस्तकालय है।'
    ]
  },
  {
    id: 4,
    name: "Computer Science Department",
    name_te: "కంప్యూటర్ సైన్స్ విభాగం",
    name_hi: "कंप्यूटर विज्ञान विभाग",
    department: "CSE Dept",
    department_te: "CSE విభాగం",
    department_hi: "CSE विभाग",
    block: "A",
    floor: "1",
    type: "department",
    map: "A_block_clean.png",
    steps: [
      "Step 1: Make your way inside from the Main Gate.",
      "Step 2: Walk straight down the tree-lined central corridor.",
      "Step 3: Keep an eye out for Block A, which is the second building on your right.",
      "Step 4: Enter Block A and walk up to the 1st floor.",
      "Step 5: The Computer Science Department spans the entire left wing."
    ],
    steps_te: [
      "ప్రధాన గేటు ప్రవేశించి",
      "ప్రధాన కారిడార్ వెంట నడవండి",
      "బ్లాక్ A ప్రవేశద్వారం కుడివైపున రెండవది",
      "CSE శాఖ మొదటి అంతస్తులో ఉంటుంది"
    ],
    steps_hi: [
      "मुख्य द्वार में प्रवेश करें",
      "केंद्रीय गलियारे के साथ चलें",
      "ब्लॉक A का प्रवेश द्वार दाईं ओर दूसरा है",
      "CSE विभाग पहली मंजिल पर है"
    ]
  },
  {
    id: 5,
    name: "Boys Hostel",
    name_te: "బాలుర వసతి గృహం",
    name_hi: "लड़कों का छात्रावास",
    department: "Hostel",
    block: "A",
    floor: "All",
    type: "facility",
    map: "A_block_clean.png",
    steps: ["Enter Main Gate", "Walk left towards the hostel zone", "This building is the Boys Hostel"],
    steps_te: ["ప్రధాన గేటు నుండి ప్రవేశించండి", "హాస్టల్ జోన్ వైపు ఎడమ నడవండి", "ఇది బాలుర వసతి గృహం"],
    steps_hi: ["मुख्य द्वार से प्रवेश करें", "छात्रावास क्षेत्र की ओर बाएं चलें", "यह लड़कों का छात्रावास है"]
  },
  {
    id: 6,
    name: "B BLOCK FOR 1ST YEAR",
    name_te: "బ్లాక్ B",
    name_hi: "ब्लॉक B",
    department: "Academic Building",
    block: "B",
    floor: "All",
    type: "facility",
    map: "B_block_clean.png",
    steps: ["Enter Main Gate", "Walk down the main road", "Block B is straight ahead"],
    steps_te: ["ప్రధాన గేటు నుండి ప్రవేశించండి", "ప్రధాన రహదారి వెంట నడవండి", "బ్లాక్ B నేరుగా ముందు ఉంది"],
    steps_hi: ["मुख्य द्वार से प्रवेश करें", "मुख्य सड़क पर चलें", "ब्लॉक B सीधे आगे है"]
  },
  {
    id: 7,
    name: "C BLOCK FOR 2ND YEAR",
    name_te: "బ్లాక్ C",
    name_hi: "ब्लॉक C",
    department: "Academic Building",
    block: "C",
    floor: "All",
    type: "facility",
    map: "C_block_clean.png",
    steps: ["Enter Main Gate", "Take the first right", "Block C is at the end of the path"],
    steps_te: ["ప్రధాన గేటు నుండి ప్రవేశించండి", "మొదటి కుడివైపు తీసుకోండి", "మార్గం చివరలో బ్లాక్ C ఉంటుంది"],
    steps_hi: ["मुख्य द्वार से प्रवेश करें", "पहला दायां लें", "रास्ते के अंत में ब्लॉक C है"]
  },
  {
    id: 8,
    name: "D BLOCK FOR 3RD YEAR",
    name_te: "బ్లాక్ D",
    name_hi: "ब्लॉक D",
    department: "Academic Building",
    block: "D",
    floor: "All",
    type: "facility",
    map: "D_block_clean.png",
    steps: ["Enter Main Gate", "Take the first left turn", "Block D will be directly ahead"],
    steps_te: ["ప్రధాన గేటు నుండి ప్రవేశించండి", "మొదటి ఎడమవైపు తీసుకోండి", "బ్లాక్ D నేరుగా ముందు ఉంటుంది"],
    steps_hi: ["मुख्य द्वार से प्रवेश करें", "पहला बायां लें", "ब्लॉक D सीधे आगे होगा"]
  },
  {
    id: 9,
    name: "E BLOCK FOR 4TH YEAR",
    name_te: "బ్లాక్ E",
    name_hi: "ब्लॉक E",
    department: "Academic Building",
    block: "E",
    floor: "All",
    type: "facility",
    map: "E_block_clean.png",
    steps: ["Enter Main Gate", "Walk straight and take the second left", "Block E is to your right"],
    steps_te: ["ప్రధాన గేటు నుండి ప్రవేశించండి", "రెండవ ఎడమ తీసుకోండి", "మీ కుడివైపున బ్లాక్ E ఉంటుంది"],
    steps_hi: ["मुख्य द्वार से प्रवेश करें", "दूसरा बायां लें", "ब्लॉक E आपके दाईं ओर है"]
  },
  {
    id: 10,
    name: "Girls Hostel",
    name_te: "బాలికల వసతి గృహం",
    name_hi: "लड़कियों का छात्रावास",
    department: "Hostel",
    block: "F",
    floor: "All",
    type: "facility",
    map: "F_block_clean.png",
    steps: ["Enter Main Gate", "Follow the main road to the back right of the campus", "This building is the Girls Hostel"],
    steps_te: ["ప్రధాన గేటు నుండి ప్రవేశించండి", "క్యాంపస్ వెనుక కుడి వైపుకు ప్రధాన రహదారిని అనుసరించండి", "ఇది బాలికల వసతి గృహం"],
    steps_hi: ["मुख्य द्वार से प्रवेश करें", "कैंपस के पीछे दाईं ओर मुख्य सड़क का पालन करें", "यह लड़कियों का छात्रावास है"]
  },
  {
    id: 11,
    name: "Admin Block",
    name_te: "అడ్మిన్ బ్లాక్",
    name_hi: "एडमिन ब्लॉक",
    department: "Administration",
    block: "Main Unit",
    floor: "All",
    type: "facility",
    map: "admin_block.png",
    steps: ["Enter Main Gate", "Walk directly towards the large Ganesh statue and Library", "The Admin Block is located directly on the back side of the Library"],
    steps_te: ["ప్రధాన గేటు నుండి ప్రవేశించండి", "గ్రంధాలయం వైపు నడవండి", "అడ్మిన్ బ్లాక్ లైబ్రరీ వెనుక భాగంలో ఉంది"],
    steps_hi: ["मुख्य द्वार से प्रवेश करें", "पुस्तकालय की ओर चलें", "एडमिन ब्लॉक सीधे पुस्तकालय के पीछे स्थित है"]
  },
  {
    id: 12, name: "Fee Payment", name_te: "ఫీజు చెల్లింపు", name_hi: "फीस का भुगतान",
    department: "Administration", block: "Main Unit", floor: "Ground", type: "facility", map: "admin_block.png",
    steps: ["Walk towards the Admin Block behind the Library", "Enter the Admin Block", "The Fee Payment counter is located on the Ground Floor"],
    steps_te: ["లైబ్రరీ వెనుక అడ్మిన్ బ్లాక్ వైపు నడవండి", "అడ్మిన్ బ్లాక్ ప్రవేశించండి", "ఫీజు చెల్లింపు గ్రౌండ్ ఫ్లోర్‌లో ఉంది"],
    steps_hi: ["पुस्तकालय के पीछे एडमिन ब्लॉक की ओर चलें", "एडमिन ब्लॉक में प्रवेश करें", "फीस भुगतान ग्राउंड फ्लोर पर स्थित है"]
  },
  {
    id: 13, name: "Principal Room", name_te: "ప్రిన్సిపాల్ గది", name_hi: "प्राचार्य कक्ष",
    department: "Administration", block: "Main Unit", floor: "1st", type: "room", map: "admin_block.png",
    steps: ["Enter Main Gate", "Walk to the Admin Block behind the Library", "Go up to the 1st Floor", "Find Room 1 for the Principal"],
    steps_te: ["ప్రధాన గేటు నుండి ప్రవేశించండి", "లైబ్రరీ వెనుక అడ్మిన్ బ్లాక్ వైపు నడవండి", "1వ అంతస్తుకు వెళ్ళండి", "ప్రిన్సిపాల్ కొరకు రూమ్ 1 ను కనుగొనండి"],
    steps_hi: ["मुख्य द्वार से प्रवेश करें", "पुस्तकालय के पीछे एडमिन ब्लॉक की ओर चलें", "पहली मंजिल पर जाएं", "प्रिंसिपल के लिए कमरा 1 खोजें"]
  },
  {
    id: 14, name: "Dean Academic", name_te: "డీన్ అకడమిక్", name_hi: "डीन एकेडमिक",
    department: "Administration", block: "Main Unit", floor: "1st", type: "room", map: "admin_block.png",
    steps: ["Enter Main Gate", "Walk to the Admin Block behind the Library", "Go up to the 1st Floor", "Find Room 2 for the Dean Academic"],
    steps_te: ["ప్రధాన గేటు నుండి ప్రవేశించండి", "లైబ్రరీ వెనుక అడ్మిన్ బ్లాక్ వైపు నడవండి", "1వ అంతస్తుకు వెళ్ళండి", "డీన్ అకడమిక్ కొరకు రూమ్ 2 ను కనుగొనండి"],
    steps_hi: ["मुख्य द्वार से प्रवेश करें", "पुस्तकालय के पीछे एडमिन ब्लॉक की ओर चलें", "पहली मंजिल पर जाएं", "डीन एकेडमिक के लिए कमरा 2 खोजें"]
  },
  {
    id: 15, name: "Placements Incharge", name_te: "ప్లేస్‌మెంట్స్ ఇన్‌ఛార్జ్", name_hi: "प्लेसमेंट इंचार्ज",
    department: "Administration", block: "Main Unit", floor: "1st", type: "room", map: "admin_block.png",
    steps: ["Enter Main Gate", "Walk to the Admin Block behind the Library", "Go up to the 1st Floor", "Find Room 3 for the Placements Incharge"],
    steps_te: ["ప్రధాన గేటు నుండి ప్రవేశించండి", "లైబ్రరీ వెనుక అడ్మిన్ బ్లాక్ వైపు నడవండి", "1వ అంతస్తుకు వెళ్ళండి", "ప్లేస్‌మెంట్స్ ఇన్‌ఛార్జ్ కొరకు రూమ్ 3 కనుగొనండి"],
    steps_hi: ["मुख्य द्वार से प्रवेश करें", "पुस्तकालय के पीछे एडमिन ब्लॉक की ओर चलें", "पहली मंजिल पर जाएं", "प्लेसमेंट इंचार्ज के लिए कमरा 3 खोजें"]
  },
  {
    id: 16, name: "Meeting Room", name_te: "సమావేశ గది", name_hi: "मीटिंग रूम",
    department: "Administration", block: "Main Unit", floor: "2nd", type: "room", map: "admin_block.png",
    steps: ["Enter Main Gate", "Walk to the Admin Block behind the Library", "Take the stairs to the 2nd Floor", "Locate the Meeting Room on the 2nd Floor"],
    steps_te: ["ప్రధాన గేటు నుండి ప్రవేశించండి", "లైబ్రరీ వెనుక అడ్మిన్ బ్లాక్ వైపు నడవండి", "2వ అంతస్తుకు వెళ్ళండి", "2వ అంతస్తులో మీటింగ్ రూమ్‌ను కనుగొనండి"],
    steps_hi: ["मुख्य द्वार से प्रवेश करें", "पुस्तकालय के पीछे एडमिन ब्लॉक की ओर चलें", "दूसरी मंजिल पर जाएं", "दूसरी मंजिल पर मीटिंग रूम का पता लगाएं"]
  },
  {
    id: 17, name: "MD Cabin", name_te: "MD క్యాబిన్", name_hi: "MD केबिन",
    department: "Administration", block: "Main Unit", floor: "3rd", type: "room", map: "admin_block.png",
    steps: ["Enter Main Gate", "Walk to the Admin Block behind the Library", "Take the stairs to the top 3rd Floor", "Locate the MD Cabin on the 3rd Floor"],
    steps_te: ["ప్రధాన గేటు నుండి ప్రవేశించండి", "లైబ్రరీ వెనుక అడ్మిన్ బ్లాక్ వైపు నడవండి", "3వ అంతస్తుకు వెళ్ళండి", "3వ అంతస్తులో ఎం.డి. క్యాబిన్‌ కనుగొనండి"],
    steps_hi: ["मुख्य द्वार से प्रवेश करें", "पुस्तकालय के पीछे एडमिन ब्लॉक की ओर चलें", "तीसरी मंजिल पर जाएं", "तीसरी मंजिल पर MD केबिन का पता लगाएं"]
  }
];

// --- DYNAMICALLY ADDED LOCATIONS (Branches, Years, Floors, Rooms) ---
const dynamicData = [];
const mapLookup = { "B": "B_block_clean.png", "C": "C_block_clean.png", "D": "D_block_clean.png", "E": "E_block_clean.png" };
const blockYears = { "B": "1st Year", "C": "2nd Year", "D": "3rd Year", "E": "4th Year" };
let dynId = 1000; // Start high to avoid conflicts

let SYS_CONFIG = {
  studentSuffixStart: "2", studentSuffixEnd: "4",
  labSuffixStart: "5", labSuffixEnd: "6",
  staffSuffixStart: "7", staffSuffixEnd: "8",
  floors: {
    "ECE": { floorName: "1st", prefix: "10" },
    "CSE": { floorName: "2nd", prefix: "20" },
    "CIVIL": { floorName: "3rd", prefix: "30" },
    "EEE": { floorName: "Ground", prefix: "00" },
    "AIML": { floorName: "4th", prefix: "40" }
  }
};

async function loadSystemConfig() {
    try {
        // Add a timestamp to bypass browser caching so it always gets the latest poster
        const res = await fetch(`${API_BASE}/config?_t=${Date.now()}`);
        if (res.ok) {
            const data = await res.json();
            if (data && Object.keys(data).length > 0) Object.assign(SYS_CONFIG, data);
            // Ensure event object exists even if completely wiped from config
            if (!SYS_CONFIG.event) SYS_CONFIG.event = {};
        }
    } catch(e) { 
        console.warn("Executing off base fallbacks."); 
        const offlineCfg = localStorage.getItem("ACEE_CONFIG");
        if(offlineCfg) {
            try { Object.assign(SYS_CONFIG, JSON.parse(offlineCfg)); }catch(err){}
        }
    }

    // Mount Event Poster if Active
    const posterTarget = document.getElementById("eventPosterContainer");
    let showPoster = false;
    if (SYS_CONFIG.event && String(SYS_CONFIG.event.active) === "true") {
        showPoster = true;
        if (SYS_CONFIG.event.expiresAt) {
            const expiryDate = new Date(SYS_CONFIG.event.expiresAt);
            if (new Date() > expiryDate) {
                showPoster = false; // Hide if current time is past expiration
            }
        }
    }

    if (posterTarget && showPoster) {
        posterTarget.classList.remove("hidden");
        document.getElementById("eventPosterTitle").textContent = SYS_CONFIG.event.title || "";
        document.getElementById("eventPosterDesc").textContent = SYS_CONFIG.event.description || "";
        
        const posterImg = document.getElementById("eventPosterImg");
        if (SYS_CONFIG.event.imageUrl) {
            posterImg.src = SYS_CONFIG.event.imageUrl;
            posterImg.style.display = "inline-block";
        } else {
            posterImg.style.display = "none";
        }
    } else if (posterTarget) {
        posterTarget.classList.add("hidden");
    }

    buildDynamicCache();
}

function buildDynamicCache() {
  dynamicData.length = 0;
  localData = localData.filter(x => x.id < 1000); // clear cached dynamics
  dynId = 1000;

  // 1. Create exactly one HOD entry per branch (HODs do not belong to a specific year)
  Object.keys(SYS_CONFIG.floors).forEach(bKey => {
    const config = SYS_CONFIG.floors[bKey];
    const hodBlockForDept = config.hodBlock || "B"; 
    const hodRoomForDept = config.hodRoom || (config.prefix + "1"); 
    const hodFloorForDept = config.hodFloor || config.floorName || "Ground"; 

    dynamicData.push({
      id: dynId++, name: `${bKey} HOD`, name_te: `${bKey} HOD`, name_hi: `${bKey} HOD`,
      department: `${bKey} Department`, block: hodBlockForDept, floor: hodFloorForDept, type: "room", map: mapLookup[hodBlockForDept] || mapLookup["B"],
      steps: [`Enter Main Gate`, `Proceed to Block ${hodBlockForDept}`, `Go to ${hodFloorForDept} floor`, `Find Room ${hodRoomForDept} for HOD`]
    });
  });

  // 2. Create student, lab, and staff entries per block (year)
  Object.keys(blockYears).forEach(b => {
    const yearText = blockYears[b];

    Object.keys(SYS_CONFIG.floors).forEach(bKey => {
      const config = SYS_CONFIG.floors[bKey];
      
      const studentStart = config.studentStartSuffix || SYS_CONFIG.studentSuffixStart;
      const studentEnd = config.studentEndSuffix || SYS_CONFIG.studentSuffixEnd;

      dynamicData.push({
        id: dynId++, name: `${bKey} Students (${yearText})`, name_te: `${bKey} విద్యార్థులు`, name_hi: `${bKey} छात्र`,
        department: `${bKey} Department`, block: b, floor: config.floorName, type: "room", map: mapLookup[b],
        steps: [`Enter Main Gate`, `Proceed to Block ${b} for ${yearText} students`, `Go to ${config.floorName} floor`, `Rooms ${config.prefix}${studentStart} to ${config.prefix}${studentEnd} are for Students`]
      });

      dynamicData.push({
        id: dynId++, name: `${bKey} Labs (${yearText})`, name_te: `${bKey} ల్యాబ్స్`, name_hi: `${bKey} लैब्स`,
        department: `${bKey} Department`, block: b, floor: config.floorName, type: "room", map: mapLookup[b],
        steps: [`Enter Main Gate`, `Proceed to Block ${b} for ${yearText} students`, `Go to ${config.floorName} floor`, `Rooms ${config.prefix}${SYS_CONFIG.labSuffixStart} to ${config.prefix}${SYS_CONFIG.labSuffixEnd} are Labs`]
      });

      dynamicData.push({
        id: dynId++, name: `${bKey} Staff (${yearText})`, name_te: `${bKey} సిబ్బంది`, name_hi: `${bKey} स्टाफ`,
        department: `${bKey} Department`, block: b, floor: config.floorName, type: "room", map: mapLookup[b],
        steps: [`Enter Main Gate`, `Proceed to Block ${b} for ${yearText} students`, `Go to ${config.floorName} floor`, `Rooms ${config.prefix}${SYS_CONFIG.staffSuffixStart} to ${config.prefix}${SYS_CONFIG.staffSuffixEnd} are for Staff`]
      });
    });
  });

  localData.push(...dynamicData);
}
// -------------------------------------------------------------

const startInput = document.getElementById("startInput");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const resultsEl = document.getElementById("results");
const noResultEl = document.getElementById("noResult");
const detailsSection = document.getElementById("detailsSection");
const detailsName = document.getElementById("detailsName");
const detailsMeta = document.getElementById("detailsMeta");
const stepsList = document.getElementById("stepsList");
const mapImage = document.getElementById("mapImage");
const langSelect = document.getElementById("langSelect");
const voiceToggle = document.getElementById("voiceToggle");
const speakBtn = document.getElementById("speakBtn");
let currentLocationData = null;
let currentAudio = null; // Global reference for audio playback cancellation
const loadingEl = document.getElementById("loading");
const errorEl = document.getElementById("error");
const multiWarning = document.getElementById("multiWarning");
const quickList = document.getElementById("quickList");
const quickSection = document.getElementById("quickSection");
const resultsSection = document.getElementById("resultsSection");
const backBtn = document.getElementById("backBtn");

function getProp(obj, propBase, lang) {
  if (lang === 'te-IN' && obj[`${propBase}_te`]) return obj[`${propBase}_te`];
  if (lang === 'hi-IN' && obj[`${propBase}_hi`]) return obj[`${propBase}_hi`];
  return obj[propBase];
}

function t(key, lang = langSelect ? langSelect.value : 'en-IN') {
  return (translations[lang] && translations[lang][key]) ? translations[lang][key] : key;
}

function updateLanguage(lang) {
  const dict = translations[lang] || translations["en-IN"];

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) el.setAttribute("placeholder", dict[key]);
  });

  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key]) el.innerHTML = dict[key];
  });
}

function renderCard(item) {
  const card = document.createElement("article");
  card.className = "card";
  const typeStr = item.type ? item.type.toUpperCase() : "FACILITY";
  const typeText = t('type_' + typeStr) || typeStr;

  const blockVal = item.block === 'Near Playground' ? t('block_near_playground') : item.block;
  const blockText = item.block ? `${t('block_prefix')} ${blockVal || item.block}` : t('block_na');

  const floorVal = item.floor === 'Ground' ? t('floor_ground') : item.floor;
  const floorText = item.floor ? `${t('floor_prefix')} ${floorVal || item.floor}` : t('floor_na');

  const itemName = getProp(item, 'name', langSelect.value) || "Unknown";
  const deptText = getProp(item, 'department', langSelect.value) || t('no_specific_dept');

  card.innerHTML = `
    <h3>${itemName}</h3>
    <div class="card-meta">
      <span>${typeText}</span>
      <span>${blockText}</span>
      <span>${floorText}</span>
    </div>
    <p>${deptText}</p>
  `;
  card.addEventListener("click", () => {
    if (item.route_start && startInput) {
      startInput.value = item.route_start;
    } else if (startInput) {
      startInput.value = "";
    }

    if (quickSection) quickSection.classList.add("hidden");
    if (resultsSection) resultsSection.classList.add("hidden");
    if (noResultEl) noResultEl.classList.add("hidden");

    fetchLocation(item.id);
  });
  return card;
}

function showLoading(show) {
  loadingEl.classList.toggle("hidden", !show);
}

function showNeutral(message) {
  const neutralEl = document.getElementById("neutralMessage");
  neutralEl.textContent = message || "";
  neutralEl.classList.toggle("hidden", !message);
}

function showError(message) {
  showNeutral("");
  errorEl.textContent = message;
  errorEl.classList.toggle("hidden", !message);
}

function clearDetails() {
  detailsSection.classList.add("hidden");
}

function renderStepsFromData(location) {
  if (!location) return;
  const lang = langSelect.value;
  let steps = location.steps;
  if (lang === 'te-IN' && location.steps_te && location.steps_te.length) steps = location.steps_te;
  if (lang === 'hi-IN' && location.steps_hi && location.steps_hi.length) steps = location.steps_hi;

  stepsList.innerHTML = '';
  if (steps && steps.length) {
    steps.forEach((step) => {
      const li = document.createElement('li');
      li.textContent = step;
      stepsList.appendChild(li);
    });
    return true;
  }
  const li = document.createElement('li');
  li.textContent = t('msg_directions_unavailable');
  stepsList.appendChild(li);
  return false;
}

function renderQuickCard(item) {
  const card = document.createElement("article");

  const itemName = getProp(item, 'name', langSelect.value) || "Route";

  let icon = "📍";
  let themeClass = "";
  if (itemName.toLowerCase().includes('canteen')) icon = "☕";
  else if (itemName.toLowerCase().includes('library')) {
    icon = "📚";
    themeClass = "theme-library";
  }
  else if (itemName.toLowerCase().includes('gate')) icon = "🏫";
  else if (item.type === 'facility') icon = "🏢";
  else if (item.type === 'room') icon = "🚪";

  card.className = `quick-card ${themeClass}`.trim();

  card.innerHTML = `
    <div class="icon">${icon}</div>
    <h3>${itemName}</h3>
  `;

  card.addEventListener("click", () => {
    if (item.route_start && startInput) {
      startInput.value = item.route_start;
    } else if (startInput) {
      startInput.value = "";
    }

    if (quickSection) quickSection.classList.add("hidden");
    if (resultsSection) resultsSection.classList.add("hidden");
    if (noResultEl) noResultEl.classList.add("hidden");

    fetchLocation(item.id);
  });
  return card;
}

async function fetchQuickLocations() {
  if (resultsSection) resultsSection.classList.add("hidden");
  if (quickSection) quickSection.classList.remove("hidden");

  const fallback = [
    { id: 2, name: "Canteen", name_te: "క్యాంటీన్", name_hi: "कैंटीन", type: "facility" },
    { id: 3, name: "Library", name_te: "గ్రంధాలయం", name_hi: "पुस्तकालय", type: "facility" },
    { id: 5, name: "Block A", name_te: "బ్లాక్ A", name_hi: "ब्लॉक A", type: "facility" },
    { id: 6, name: "Block B", name_te: "బ్లాక్ B", name_hi: "ब्लॉक B", type: "facility" },
    { id: 7, name: "Block C", name_te: "బ్లాక్ C", name_hi: "ब्लॉक C", type: "facility" },
    { id: 8, name: "Block D", name_te: "బ్లాక్ D", name_hi: "ब्लॉक D", type: "facility" },
    { id: 9, name: "Block E", name_te: "బ్లాక్ E", name_hi: "ब्लॉक E", type: "facility" },
    { id: 10, name: "Block F", name_te: "బ్లాక్ F", name_hi: "ब्लॉक F", type: "facility" },
    { id: 11, name: "Admin Block", name_te: "అడ్మిన్ బ్లాక్", name_hi: "एडमिन ब्लॉक", type: "facility" }
  ];

  try {
    showLoading(true);
    const res = await fetch(`${API_BASE}/quick`);
    if (!res.ok) throw new Error("Quick API returned error");
    const data = await res.json();
    quickList.innerHTML = "";

    (data.length ? data : fallback).forEach((entry) => {
      quickList.appendChild(renderQuickCard(entry));
    });
  } catch (err) {
    quickList.innerHTML = "";
    fallback.forEach((entry) => quickList.appendChild(renderQuickCard(entry)));
    showNeutral(t('msg_quick_failed'));
  } finally {
    showLoading(false);
  }
}


async function fetchSearch(query) {
  const qStr = query.trim().toLowerCase();

  if (!qStr) {
    showError(t('msg_search_empty'));
    return;
  }

  const branches = Object.keys(SYS_CONFIG.floors).map(b => b.toLowerCase());

  if (branches.includes(qStr)) {
    const year = prompt("Enter your year (1, 2, 3, or 4):");
    if (quickSection) quickSection.classList.add("hidden");
    if (resultsSection) resultsSection.classList.add("hidden");

    let yearText = "1st Year";
    if (year === "2") yearText = "2nd Year";
    if (year === "3") yearText = "3rd Year";
    if (year === "4") yearText = "4th Year";

    if (year) {
      let typePrompt = prompt("Who are you looking for? (Enter: HOD, Students, Labs, or Staff)", "Students");
      let searchType = typePrompt ? typePrompt.trim() : "Students";
      searchInput.value = `${qStr.toUpperCase()} ${searchType} (${yearText})`;
      fetchSearch(searchInput.value);
    }
    return;
  } else if (["1", "2", "3", "4"].includes(qStr)) {
   const block = prompt("Enter the block (e.g. A, B, C):");
    if (!block) return;

    let roomType = "Student Room";
    if (qStr >= SYS_CONFIG.labSuffixStart && qStr <= SYS_CONFIG.labSuffixEnd) {
        roomType = "Lab";
    } else if (qStr >= SYS_CONFIG.staffSuffixStart && qStr <= SYS_CONFIG.staffSuffixEnd) {
        roomType = "Staff Room";
    }

    if (quickSection) quickSection.classList.add("hidden");
    if (resultsSection) resultsSection.classList.add("hidden");

    searchInput.value = `Block ${block.toUpperCase()} - ${roomType} ${qStr}`;
    fetchSearch(searchInput.value);
    return;
  }






  else if (["1", "2", "3", "4"].includes(qStr)) {
    const branchList = Object.keys(SYS_CONFIG.floors).join(", ");
    const branch = prompt(`Enter your branch (${branchList}):`);
    if (quickSection) quickSection.classList.add("hidden");
    if (resultsSection) resultsSection.classList.add("hidden");

    let yearText = "1st Year";
    if (qStr === "2") yearText = "2nd Year";
    if (qStr === "3") yearText = "3rd Year";
    if (qStr === "4") yearText = "4th Year";

    if (branch) {
      let typePrompt = prompt("Who are you looking for? (Enter: HOD, Students, Labs, or Staff)", "Students");
      let searchType = typePrompt ? typePrompt.trim() : "Students";

      searchInput.value = `${branch.toUpperCase()} ${searchType} (${yearText})`;
      fetchSearch(searchInput.value);
    }
    return;
  } else if (["admin", "admin block", "administration", "main building", "office"].includes(qStr)) {
    const adminDest = prompt("Do you have work with a specific person or a meeting? (Enter: Principal, Dean, Placements, MD, Meeting, Fee Payment, or leave blank to just route to the Admin Block)", "");
    if (quickSection) quickSection.classList.add("hidden");
    if (resultsSection) resultsSection.classList.add("hidden");
    if (adminDest && adminDest.trim() !== "") {
      searchInput.value = adminDest.trim();
      fetchSearch(searchInput.value);
    } else {
      fetchLocation(11); // Fallback to general Admin Block
    }
    return;
  } else if (qStr === "hod" || qStr === "hod room") {
    const branchList = Object.keys(SYS_CONFIG.floors).join(", ");
    const targetBranch = prompt(`Which branch's HOD are you looking for? (Enter: ${branchList})`);
    if (!targetBranch) return;
    
    if (quickSection) quickSection.classList.add("hidden");
    if (resultsSection) resultsSection.classList.add("hidden");
    
    searchInput.value = `${targetBranch.toUpperCase()} HOD`;
    fetchSearch(searchInput.value);
    return;
  } else if (qStr === "library") {
    if (quickSection) quickSection.classList.add("hidden");
    if (resultsSection) resultsSection.classList.add("hidden");
    fetchLocation(3);
    return;
  } else if (qStr === "canteen") {
    if (quickSection) quickSection.classList.add("hidden");
    if (resultsSection) resultsSection.classList.add("hidden");
    fetchLocation(2);
    return;
  } else if (["block a", "a block", "a", "block b", "b block", "b", "block c", "c block", "c", "block d", "d block", "d", "block e", "e block", "e", "block f", "f block", "f"].includes(qStr)) {
    const blockMap = { "block a": 5, "a block": 5, "a": 5, "block b": 6, "b block": 6, "b": 6, "block c": 7, "c block": 7, "c": 7, "block d": 8, "d block": 8, "d": 8, "block e": 9, "e block": 9, "e": 9, "block f": 10, "f block": 10, "f": 10 };
    const fromLoc = prompt(`You are navigating to ${qStr.toUpperCase()}. Where are you starting from? (e.g. Block B, Main Gate, Canteen)`, document.getElementById("startInput").value || "Main Gate");
    if (fromLoc) document.getElementById("startInput").value = fromLoc.trim();
    if (quickSection) quickSection.classList.add("hidden");
    if (resultsSection) resultsSection.classList.add("hidden");
    fetchLocation(blockMap[qStr]);
    return;
  }

  showError("");
  showLoading(true);
  resultsEl.innerHTML = "";
  noResultEl.classList.add("hidden");
  clearDetails();

  if (quickSection) quickSection.classList.add("hidden");
  if (resultsSection) resultsSection.classList.remove("hidden");

  try {
    const params = new URLSearchParams({ q: query });
    const res = await fetch(`${API_BASE}/search?${params.toString()}`);
    if (!res.ok) throw new Error("Search failed");
    const results = await res.json();
    if (!Array.isArray(results) || !results.length) {
      throw new Error("Backend returned empty, falling back to local dataset");
    }

    // Skip the search results list, directly load the first best match
    fetchLocation(results[0].id);
  } catch (err) {
    const q = query.trim();
    const matched = localData.filter((item) => {
      const text = [item.name, item.department, item.block, item.type].join(' ').toLowerCase();
      return text.includes(q.toLowerCase());
    });
    if (matched.length) {
      // Jump straight to the top match without showing a clickable list
      resultsSection.classList.add("hidden");
      fetchLocation(matched[0].id);
    } else {
      noResultEl.classList.remove("hidden");
      showNeutral(t('msg_search_no_match'));
    }
  } finally {
    showLoading(false);
  }
}

function promptVoiceAndLanguage() {
  setTimeout(() => {
    if (window._isLangChangeRefetch) {
      window._isLangChangeRefetch = false;
      speakBtn.click();
      return;
    }

    if (!voiceToggle.checked) {
      if (confirm("Do you want to enable voice navigation?")) {
        const langChoice = prompt("Select language:\n1. English\n2. Telugu\n3. Hindi", "1");
        let newLang = "en-IN";
        if (langChoice === "2") newLang = "te-IN";
        else if (langChoice === "3") newLang = "hi-IN";

        voiceToggle.checked = true;

        if (langSelect.value !== newLang) {
          langSelect.value = newLang;
          window._isLangChangeRefetch = true;
          langSelect.dispatchEvent(new Event('change'));
        } else {
          speakBtn.click();
        }
      }
    } else {
      speakBtn.click();
    }
  }, 400);
}

async function fetchLocation(id) {
  if (!id) return;

  showError("");
  showLoading(true);

  try {
    const res = await fetch(`${API_BASE}/location/${id}`);
    if (!res.ok) throw new Error("Location not found");
    const info = await res.json();

    // Custom Route Overrides (Point-to-Point)
    const customRoutes = {
      "canteen_to_library": {
        steps: [
          "Step 1: Exit the Canteen through the main doors and turn left.",
          "Step 2: Walk directly past the outdoor playground area.",
          "Step 3: Merge onto the service road heading towards Block B.",
          "Step 4: Enter Block B via the main front doors.",
          "Step 5: Use the main stairwell or elevator to go to the 2nd floor.",
          "Step 6: Turn right from the landing and walk 15 meters to the Library."
        ],
        steps_te: [
          "క్యాంటీన్ నుండి బయటికి వచ్చి ఆటస్థలాన్ని దాటి ఎడమవైపున నడవండి.",
          "బ్లాక్ B వైపు వెళ్లే సర్వీస్ రోడ్డు తీసుకోండి.",
          "బ్లాక్ B ప్రధాన ద్వారం గుండా లోపలికి వెళ్ళండి.",
          "2వ అంతస్తుకు చేరుకోవడానికి మెట్లు లేదా ఎలివేటర్ ఉపయోగించండి.",
          "కుడివైపు తిరిగి లైబ్రరీ ప్రవేశ ద్వారం వరకు 15 మీటర్లు నడవండి."
        ],
        steps_hi: [
          "कैंटीन से बाहर निकलें और खेल के मैदान को पार करते हुए बाईं ओर चलें।",
          "ब्लॉक B की ओर जाने वाली सर्विस रोड लें।",
          "ब्लॉक B के मुख्य दरवाजे से अंदर जाएं।",
          "दूसरी मंजिल तक पहुंचने के लिए सीढ़ियों या लिफ्ट का उपयोग करें।",
          "दाएं मुड़ें और पुस्तकालय के प्रवेश द्वार तक 15 मीटर चलें।"
        ]
      },
      "canteen_to_room_302": {
        steps: [
          "Step 1: Standing outside the Canteen, turn to face Block A on your left.",
          "Step 2: Walk approximately 50 meters directly across the courtyard.",
          "Step 3: Go through the main entrance of Block A.",
          "Step 4: Proceed to the main staircase and climb to the 3rd floor.",
          "Step 5: Enter the hallway and Room 302 is the second door on your right."
        ],
        steps_te: [
          "క్యాంటీన్ నుండి, పచ్చికబయలు గుండా ఎడమ వైపున బ్లాక్ A వైపు చూడండి.",
          "పచ్చికబయలు గుండా 50 మీటర్లు నేరుగా నడవండి.",
          "బ్లాక్ A లోకి ప్రవేశించి 3వ అంతస్తుకు మెట్లు ఎక్కండి.",
          "కుడివైపు తిరిగి, రెండవ గది 302."
        ],
        steps_hi: [
          "कैंटीन से, अपने बाईं ओर ब्लॉक A की ओर मुंह करें।",
          "आँगन के पार 50 मीटर सीधा चलें।",
          "ब्लॉक A में प्रवेश करें और तीसरी मंजिल की सीढ़ियां लें।",
          "कमरा 302 आपके दाईं ओर दूसरा दरवाजा है।"
        ]
      }
    };

    const startVal = startInput ? startInput.value.trim().toLowerCase() : "";
    if (startVal) {
      if (startVal === "canteen" && info.id === 3) {
        info.steps = customRoutes.canteen_to_library.steps;
        info.steps_te = customRoutes.canteen_to_library.steps_te;
        info.steps_hi = customRoutes.canteen_to_library.steps_hi;
      } else if (startVal === "canteen" && info.id === 1) {
        info.steps = customRoutes.canteen_to_room_302.steps;
        info.steps_te = customRoutes.canteen_to_room_302.steps_te;
        info.steps_hi = customRoutes.canteen_to_room_302.steps_hi;
      } else if ((startVal === "b" || startVal === "block b" || startVal === "b block" || startVal === "b-block") && info.id === 8) {
        info.steps = ["Exit Block B and head East", "Walk straight for 200 meters past Block C", "Block D will be straight ahead"];
        info.steps_te = ["బ్లాక్ B నుండి బయలుదేరి తూర్పు వైపుగా వెళ్ళండి", "బ్లాక్ C దాటిన తర్వాత 200 మీటర్లు తిన్నగా నడవండి", "బ్లాక్ D నేరుగా ముందు ఉంటుంది"];
        info.steps_hi = ["ब्लॉक B से बाहर निकलें और पूर्व की ओर बढ़ें", "ब्लॉक C के पिछले 200 मीटर सीधे आगे चलें", "ब्लॉक D सीधे आगे होगा"];
      } else {
        const cStart = startInput.value.trim();
        const cDest = info.name || "Destination";
        info.steps = [`Route from ${cStart} to ${cDest}`];
        info.steps_te = [`${cStart} నుండి ${cDest} కు మార్గం`];
        info.steps_hi = [`${cStart} से ${cDest} का मार्ग`];
      }
    }

    currentLocationData = info;
    const itemName = getProp(info, 'name', langSelect.value) || "Location Details";
    detailsName.textContent = itemName;

    const labels = [];
    const blockVal = info.block === 'Near Playground' ? t('block_near_playground') : info.block;
    if (info.block) labels.push(`<span>${t('block_prefix')}: ${blockVal || info.block}</span>`);

    const floorVal = info.floor === 'Ground' ? t('floor_ground') : info.floor;
    if (info.floor) labels.push(`<span>${t('floor_prefix')}: ${floorVal || info.floor}</span>`);

    if (info.type) {
      const tType = t('type_' + info.type.toUpperCase()) || info.type.toUpperCase();
      labels.push(`<span>${t('type')} ${tType}</span>`);
    }
    const deptInfo = getProp(info, 'department', langSelect.value);
    if (deptInfo) labels.push(`<span>${t('dept')} ${deptInfo}</span>`);
    detailsMeta.innerHTML = labels.join("");

    renderStepsFromData(info);

    document.getElementById("mapWrapper").classList.toggle("hidden", !!info.onlyDirections);
    detailsMeta.classList.toggle("hidden", !!info.onlyDirections);

    mapImage.src = info.map ? `maps/${info.map}` : "https://via.placeholder.com/740x350?text=Map+not+available";
    mapImage.alt = `${info.name || 'Location'} map`;

    if (typeof info.multi === "string") {
      multiWarning.textContent = info.multi;
      multiWarning.classList.remove("hidden");
    } else {
      multiWarning.classList.add("hidden");
    }

    detailsSection.classList.remove("hidden");
    promptVoiceAndLanguage();

  } catch (err) {
    const baseItem = localData.find((x) => x.id === id);
    if (baseItem) {
      const item = JSON.parse(JSON.stringify(baseItem)); // Create isolated copy to prevent logic mutation
      const startVal = startInput ? startInput.value.trim().toLowerCase() : "";
      if (startVal) {
        if (startVal === "canteen" && item.id === 3) {
          item.steps = customRoutes.canteen_to_library.steps;
          item.steps_te = customRoutes.canteen_to_library.steps_te;
          item.steps_hi = customRoutes.canteen_to_library.steps_hi;
        } else if (startVal === "canteen" && item.id === 1) {
          item.steps = customRoutes.canteen_to_room_302.steps;
          item.steps_te = customRoutes.canteen_to_room_302.steps_te;
          item.steps_hi = customRoutes.canteen_to_room_302.steps_hi;
        } else {
          const cStart = startInput.value.trim();
          const cDest = item.name || "Destination";
          item.steps = [`Route from ${cStart} to ${cDest}`];
          item.steps_te = [`${cStart} నుండి ${cDest} కు మార్గం`];
          item.steps_hi = [`${cStart} से ${cDest} का मार्ग`];
        }
      }
      currentLocationData = item;
      const cachedName = getProp(item, 'name', langSelect.value) || "Location Details";
      detailsName.textContent = cachedName;

      const labels = [];
      const blockValCached = item.block === 'Near Playground' ? t('block_near_playground') : item.block;
      if (item.block) labels.push(`<span>${t('block_prefix')}: ${blockValCached || item.block}</span>`);

      const floorValCached = item.floor === 'Ground' ? t('floor_ground') : item.floor;
      if (item.floor) labels.push(`<span>${t('floor_prefix')}: ${floorValCached || item.floor}</span>`);

      if (item.type) {
        const tTypeCached = t('type_' + item.type.toUpperCase()) || item.type.toUpperCase();
        labels.push(`<span>${t('type')} ${tTypeCached}</span>`);
      }
      const deptInfoCached = getProp(item, 'department', langSelect.value);
      if (deptInfoCached) labels.push(`<span>${t('dept')} ${deptInfoCached}</span>`);
      detailsMeta.innerHTML = labels.join("");

      renderStepsFromData(item);

      document.getElementById("mapWrapper").classList.toggle("hidden", !!item.onlyDirections);
      detailsMeta.classList.toggle("hidden", !!item.onlyDirections);

      mapImage.src = item.map ? `maps/${item.map}` : "https://via.placeholder.com/740x350?text=Map+not+available";
      mapImage.alt = `${item.name} map`;
      multiWarning.classList.add("hidden");
      detailsSection.classList.remove("hidden");
      promptVoiceAndLanguage();
      showNeutral(t('msg_details_cache'));
    } else {
      showError(t('msg_details_error'));
    }
  } finally {
    showLoading(false);
  }
}

searchBtn.addEventListener("click", () => fetchSearch(searchInput.value));
searchInput.addEventListener("keyup", (event) => {
  if (event.key === "Enter") fetchSearch(searchInput.value);
});

langSelect.addEventListener("change", () => {
  const lang = langSelect.value;
  updateLanguage(lang);

  if (!detailsSection.classList.contains("hidden") && currentLocationData) {
    window._isLangChangeRefetch = true;
    fetchLocation(currentLocationData.id);
  } else {
    if (searchInput.value.trim()) {
      fetchSearch(searchInput.value);
    } else {
      fetchQuickLocations();
    }
  }

  showNeutral(t('msg_lang_changed'));
});

speakBtn.addEventListener("click", () => {
  if (!voiceToggle.checked) {
    showNeutral(t('msg_voice_enable'));
    return;
  }

  if (!currentLocationData) {
    showError(t('msg_voice_select'));
    return;
  }

  const language = langSelect.value;
  let steps = currentLocationData.steps || [];
  if (language === 'te-IN' && currentLocationData.steps_te && currentLocationData.steps_te.length) steps = currentLocationData.steps_te;
  if (language === 'hi-IN' && currentLocationData.steps_hi && currentLocationData.steps_hi.length) steps = currentLocationData.steps_hi;

  if (!steps.length) {
    showError(t('msg_directions_unavailable'));
    return;
  }

  if (!('speechSynthesis' in window)) {
    showError(t('msg_voice_notsupported'));
    return;
  }

  // Cancel any existing TTS or active Audio fallback
  speechSynthesis.cancel();
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }

  const targetLangCode = language.split('-')[0];
  const voices = window.speechSynthesis.getVoices();
  const bestVoice = voices.find(v => v.lang.replace('_', '-').toLowerCase() === language.toLowerCase() && v.localService) ||
    voices.find(v => v.lang.toLowerCase().startsWith(targetLangCode) && v.localService) ||
    voices.find(v => v.lang.toLowerCase().startsWith(targetLangCode));

  // Determine if we need to use the reliable Google online audio fallback
  // Force fallback for regional languages because native Windows/Mac TTS often lacks them or fails silently
  const useAudioFallback = language !== 'en-IN';

  let index = 0;
  function speakNextChunk() {
    if (index >= steps.length) return;
    const chunk = steps[index].trim();
    if (!chunk) {
      index++;
      speakNextChunk();
      return;
    }

    // --- AUDIO FALLBACK ENGINE for missing native voices ---
    if (useAudioFallback) {
      const url = `https://translate.googleapis.com/translate_tts?client=gtx&ie=UTF-8&tl=${targetLangCode}&q=${encodeURIComponent(chunk)}`;
      currentAudio = new Audio(url);

      currentAudio.onended = () => {
        currentAudio = null;
        index++;
        setTimeout(speakNextChunk, 300);
      };

      currentAudio.onerror = () => {
        console.warn("Audio fallback failed to play");
        currentAudio = null;
        index++;
        speakNextChunk();
      };

      currentAudio.play().catch(e => {
        console.warn("Browser blocked audio playback", e);
        currentAudio = null;
        index++;
        speakNextChunk();
      });
      return;
    }

    // --- NATIVE BROWSER TTS ENGINE ---
    const utter = new SpeechSynthesisUtterance(chunk);
    utter.lang = language;
    utter.rate = 0.95;

    if (bestVoice) {
      utter.voice = bestVoice;
    }

    let fallbackTimeout;

    utter.onend = () => {
      clearTimeout(fallbackTimeout);
      index++;
      setTimeout(speakNextChunk, 200);
    };

    utter.onerror = (e) => {
      clearTimeout(fallbackTimeout);
      console.warn("TTS Error on chunk", e);
      index++;
      setTimeout(speakNextChunk, 200);
    };

    speechSynthesis.speak(utter);

    fallbackTimeout = setTimeout(() => {
      speechSynthesis.cancel();
      index++;
      speakNextChunk();
    }, 15000);
  }

  // Start reading
  speakNextChunk();

  let msg = t('msg_speaking');
  if (language === 'te-IN') msg = t('msg_speaking_te');
  if (language === 'hi-IN') msg = t('msg_speaking_hi');

  if (useAudioFallback || (bestVoice && !bestVoice.localService)) {
    msg += " (Using online audio engine)";
  }

  showNeutral(msg);
});

// Initial translation
updateLanguage(langSelect.value);

if (backBtn) {
  backBtn.addEventListener("click", () => {
    clearDetails();
    if (searchInput.value.trim() !== "") {
      fetchSearch(searchInput.value);
    } else {
      fetchQuickLocations();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Warm up speech synthesis voices on load to reduce latency
if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
  window.speechSynthesis.getVoices();
}

// initial load
loadSystemConfig().then(() => {
   fetchQuickLocations();



});
