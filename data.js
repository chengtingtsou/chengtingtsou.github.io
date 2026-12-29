/* 研究室網站資料：修改內容只需改這個檔案 */
const pubs=[
 {y:2026,a:"Tsou, C.-T.",t:"Rethinking transitions through dual-regime dynamics: The emergence of the flying car sector in China",j:"Technological Forecasting and Social Change",i:"SSCI",d:"10.1016/j.techfore.2025.124435"},
 {y:2026,a:"Tsou, C.-T., & Hung, Y.-T.",u:"https://www.if.itri.org.tw/ArticleView.aspx?v=357",t:"Reconfiguring governance mechanisms of green energy transition in peripheral regions: The case of Kinmen",j:"Industry and Management Forum（產業與管理論壇）, 28(3)",i:"TSSCI"},
 {y:2025,a:"Hung, Y.-T., & Tsou, C.-T.",t:"From carrying capacity to destination resilience: An indicator framework for island tourism",j:"Tourism Geographies",i:"SSCI",d:"10.1080/14616688.2025.2588628"},
 {y:2025,a:"Tsou, C.-T., & Bao, Z.",t:"Understanding external drivers of technology transfer and diffusion through an extended multi-level perspective framework: The case of automotive electrification in China",j:"Asian Journal of Technology Innovation",i:"SSCI",d:"10.1080/19761597.2025.2543787"},
 {y:2025,a:"Tsou, C.-T., & Kim, D.-H.",t:"Deciphering the accelerated expansion of China's NEV sector post-2020: A cross-system analysis using multi-level perspective",j:"Science and Public Policy",i:"SSCI",d:"10.1093/scipol/scae063"},
 {y:2025,a:"Tsou, C.-T., & Kim, D.-H.",t:"Unravelling firm performance in evolving markets: A capabilities approach to China’s automotive sector",j:"Asian Journal of Technology Innovation",i:"SSCI",d:"10.1080/19761597.2024.2432560"}
];
const confs=[
 {y:2026,a:"Tsou, C.-T., & Kim, D.-H.",t:"Adapting capabilities across institutional contexts: Chinese automakers from a technologically dynamic home market to institutionally mature Europe",j:"2026 Annual Conference of the Chinese Society for Management of Technology（中華民國科技管理學會年會）, Tainan, Taiwan",i:""},
 {y:2026,a:"Tsou, C.-T., & Hung, Y.-T.",t:"Rethinking the multi-level perspective from the periphery: Comparing Kinmen and Northern Ireland",j:"International Conference on Innovation and Management (IAM2026S), Kanazawa, Japan",i:"Best Paper"},
 {y:2026,a:"Tsou, C.-T., & Hung, Y.-T.",t:"Innovation under asymmetry: An adaptive framework for peripheral transitions",j:"R&D Management Conference, Manchester, UK",i:""},
 {y:2024,a:"Tsou, C.-T., & Kim, D.-H.",t:"Unpacking the influence of unwritten standards: Analysing the ‘Tesla effect’ on accelerating the path to automotive electrification in China",j:"28th EURAS Annual Standardisation Conference, Delft, the Netherlands",i:""}
];
const grants=[
 {p:"2026.08–2028.07",zh:"多層次觀點下的制度與地緣政治構面：台灣汽車電動化轉型的跨國比較研究",en:"Extending the multi-level perspective with institutional and geopolitical dimensions: A cross-national study of Taiwan’s automotive electrification",n:"NSTC 115-2410-H-008-032-MY2"},
 {p:"2025.10–2026.09",zh:"建構具空間敏感性的永續轉型治理架構：以台南與金門為例的多層次視角延伸研究",en:"Developing a spatially sensitive governance framework for sustainability transitions: A horizontally extended multi-level perspective with evidence from Tainan and Kinmen",n:"NSTC 114-2410-H-008-069"}
];
const cohorts=[
 {zh:"115 學年度入學",en:"Cohort 2026",g:[
  {zh:"企業管理學系碩士班（MBA）",en:"MBA",n:["莊蜜兒","陳書媛"]},
  {zh:"企業管理學系碩士在職專班",en:"Part-time MBA",n:["魏華德"]},
  {zh:"國際企業管理碩士學位學程（IMBA）",en:"International MBA (IMBA)",n:["陳泯亨"]},
  {zh:"永續領導力碩士學位學程",en:"MBA in Sustainability Leadership",n:["藍心儀","薛珮旻"]}]},
 {zh:"114 學年度入學",en:"Cohort 2025",g:[
  {zh:"企業管理學系碩士班（MBA）",en:"MBA",n:["稅正祺","廖茄琁","蔡乙瑄","盖建舟"]},
  {zh:"國際企業管理碩士學位學程（IMBA）",en:"International MBA (IMBA)",n:["楊詠倫"]}]}
];
const enName={"稅正祺":"Cheng-Chi Shui","廖茄琁":"Chia-Hsuan Liao","蔡乙瑄":"Yi-Hsuan Tsai","盖建舟":"Jian Zhou Ge","楊詠倫":"Yong-Lun Yang","莊蜜兒":"Mi-Erh Chuang","陳書媛":"Shu-Yuan Chen","陳泯亨":"Min-Heng Chen","藍心儀":"Hsin-Yi Lan","薛珮旻":"Peimin Hsueh","魏華德":"Walter Wei"};
const acts=[
 {src:"acts/2026-12-26-dinner.jpg",w:1477,h:1108,zh:"2026.12.26 研究室聚餐・雲南人家",en:"Lab dinner, December 26, 2026"}
];
const ra={"蔡乙瑄":["國科會計畫研究助理","NSTC research assistant"],"陳泯亨":["國科會計畫研究助理","NSTC research assistant"],"莊蜜兒":["國科會計畫研究助理","NSTC research assistant"],"陳書媛":["系所研究助理","Department research assistant"]};
const wps=[
 {a:"Tsou, C.-T., & Bao, Z.",t:"Public opinion and strategic responses under institutional pressure: The internationalization of China’s new energy vehicle sector",sz:"Asia Pacific Journal of Management",se:"Asia Pacific Journal of Management"},
 {a:"Tsou, C.-T., & Kim, D.-H.",t:"Policy-induced herding and capability filtering in state-led technological transitions: Evidence from China’s new energy vehicle sector",sz:"R&D Management",se:"R&D Management"},
 {a:"Tsou, C.-T.",t:"How firms build managerial resilience under technological disruption: Evidence from China’s automotive intelligentization and electrification",sz:"《科技管理學刊》",se:"Journal of Technology Management"},
 {a:"Hung, Y.-T., & Tsou, C.-T.",t:"Designing competency-based tourism learning: Integrating reciprocal teaching and action learning in an introductory course",sz:"《教育學刊》",se:"Educational Review (National Kaohsiung Normal University)"},
 {a:"Tsou, C.-T., & Kim, D.-H.",t:"Cross-context capability reconfiguration: Evidence from Chinese automakers in Europe"},
 {a:"Tsou, C.-T., Hung, Y.-T., & Kim, D.-H.",t:"Governing sustainability transitions under institutional asymmetry: Governance linkages across non-core contexts"},
 {a:"Tsou, C.-T., & Kim, D.-H.",t:"Selective absence in socio-technical transitions: Taiwan’s automotive electrification under geopolitical constraints"},
 {a:"Tsou, C.-T., & Kim, D.-H.",t:"Benchmarking as an interpretive process: Understanding patterned divergence under a dominant design"}
];
const edu=[
 {lg:"glasgow",w:"2021–2025",zh:"策略與科技管理 博士",en:"PhD in Management, Strategy & Technology Management",o:"Adam Smith Business School, University of Glasgow"},
 {lg:"gatech",w:"2018–2021",zh:"分析學 碩士",en:"MS, Analytics",o:"Georgia Institute of Technology"},
 {lg:"escp",w:"2014–2016",zh:"管理碩士",en:"Master in Management",o:"ESCP Europe"},
 {lg:"nccu",w:"2014–2016",zh:"企業管理碩士（MBA）",en:"MBA",o:"National Chengchi University"},
 {lg:"uw",w:"2009–2011",zh:"工業工程 碩士",en:"MS, Industrial Engineering",o:"University of Washington"},
 {lg:"ncku",w:"",zh:"土木工程 學士",en:"BS, Civil Engineering",o:"National Cheng Kung University"}
];
const teach=[
 {zh:"管理學（大一）",en:"Introduction to Management (freshman)",o:"Dept. of Business Administration"},
 {zh:"管理實務（研究所）",en:"Management Practice (graduate)",o:"Dept. of Business Administration"},
 {zh:"組織理論（MBA 一年級／在職專班二年級）",en:"Organizational Theory (1st-year MBA / 2nd-year part-time MBA)",o:"MBA programs"},
 {zh:"策略管理（MBA 二年級）",en:"Strategy Management (2nd-year MBA)",o:"MBA programs"}
];
const certs=[
 ["Project Management Professional (PMP)","PMP 專案管理師"],
 ["Certified Six Sigma Black Belt (CSSBB)","六標準差黑帶 CSSBB"],
 ["Professional Scrum Master I (PSM I)","Professional Scrum Master I"]
];
const awards=[
 {w:"2027",zh:"國鼎青年學者",en:"Kuo-Ting Young Scholar",o:"National Central University",now:1},
 {w:"2026",zh:"國鼎青年學者",en:"Kuo-Ting Young Scholar",o:"National Central University",now:1},
 {w:"2026",zh:"最佳論文獎（IAM2026S）",en:"Best Paper Award, IAM2026S",o:"International Conference on Innovation and Management, Japan",now:1},
 {w:"2021",zh:"傑出管理培訓生導師",en:"Outstanding Management Trainee Mentor",o:"XPeng Motors, China"},
 {w:"2019",zh:"Outstanding Employee Award",en:"Outstanding Employee Award",o:"Fiat Chrysler Automobiles (now part of Stellantis)"},
 {w:"2015",zh:"Eiffel Excellence Scholarship（法國艾菲爾卓越獎學金）",en:"Eiffel Excellence Scholarship",o:"Campus France"},
 {w:"2015",zh:"Ford Asia Pacific Recognition Award",en:"Ford Asia Pacific Recognition Award",o:"Ford Motor Company"},
 {w:"2015",zh:"Ford of Asia Pacific Exceptional Regional Performance Award",en:"Ford of Asia Pacific Exceptional Regional Performance Award",o:"Ford Motor Company"},
 {w:"2011",zh:"Achievement Award",en:"Achievement Award",o:"The Boeing Company"}
];
const acad=[
 {w:"2026.08–",zh:"IMBA 副主任",en:"Deputy Program Director, International MBA",o:"National Central University",now:1},
 {w:"2026.09–",zh:"永續與綠能科技研究學院 合聘助理教授",en:"Assistant Professor (joint), Graduate College of Sustainability and Green Energy",o:"National Central University",now:1},
 {w:"2025.08–",zh:"企業管理學系 助理教授",en:"Assistant Professor, Dept. of Business Administration",o:"National Central University",now:1}
];
const ind=[
 {lg:"aridge",w:"2022.04–2023.05",zh:"資深產品規劃經理，飛行汽車與 eVTOL",en:"Senior Product Planning Manager, Flying Car & eVTOL",o:"ARIDGE（小鵬匯天）· China",dz:"制定 eVTOL 與飛行汽車產品策略及中長期產品規劃，建立市場預測模型與產品規劃團隊流程。",de:"Product strategy and mid- to long-term plans for eVTOL and flying cars; market-forecast models; built the planning team's processes."},
 {lg:"xpeng",w:"2021.01–2022.04",zh:"歐洲市場車型需求管理負責人",en:"Head of Carline Requirement Management, EU Market",o:"XPENG · China",dz:"從零組建橫跨歐洲與中國的 6 人團隊，依市場進入策略規劃海外產品組合。",de:"Built a six-person team across Europe and China from scratch; shaped the overseas portfolio around the market-entry strategy."},
 {lg:"fca",w:"2019.03–2021.01",zh:"車聯網與資訊娛樂產品規劃經理（亞太）；兼進階品牌功能創新經理",en:"Product Planning Manager, Connectivity & Infotainment, APAC; also Innovation Manager, Advanced Brand Features",o:"FCA Fiat Chrysler Automobiles · China",dz:"制定亞太車聯網長期規劃與資訊娛樂功能路線圖，以設計思考為 Jeep 中國開發品牌專屬功能。",de:"Long-range connectivity plan and infotainment roadmap for APAC; design-thinking innovation projects, including brand-specific features for Jeep China."},
 {lg:"alfaromeo",w:"2018.01–2019.04",zh:"車型規劃經理（亞太）／資深產品經理（中國銷售公司）",en:"Vehicle Line Planning Manager, APAC / Sr. Product Manager, China sales company",o:"Alfa Romeo · China",dz:"負責亞太產品策略、定位與長期產品組合規劃。",de:"Product strategy, positioning and long-range portfolio for Asia Pacific and China."},
 {lg:"ford",w:"2016.08–2018.01",zh:"資深產品規劃分析師",en:"Sr. Product Planning Analyst",o:"Ford Motor Company · China",dz:"規劃特殊車型（SVP）與車載娛樂系統，主導 C/CD 平台全車系專案。",de:"Planned Special Vehicle Programs and in-car entertainment across all C/CD platform carlines."},
 {lg:"ford",w:"2013.07–2015.06",zh:"專案經理",en:"Program Manager",o:"Ford Motor Company · Taiwan",dz:"管理亞太車輛個人化與客製配件計畫，帶領跨部門團隊推動 B/C 車系區域專案。",de:"Ran the vehicle personalization and accessory programs and B/C carline regional programs across Asia Pacific."},
 {lg:"ase",w:"2012.02–2013.06",zh:"策略規劃工程師",en:"Strategy Planning Engineer",o:"ASE Group · Taiwan"},
 {lg:"boeing",w:"2011.01–2011.06",zh:"華盛頓大學學生研究員，787 夢想客機專案",en:"UW Student Researcher, 787 Dreamliner project",o:"Boeing · USA",dz:"為次世代客機概念中心設計組裝產線並以實際資料進行模擬。",de:"Designed and simulated an assembly line for the next-generation airplane concept center."},
 {lg:"ncku",w:"2008.09–2009.09",zh:"助理分析師，嘉義市綜合發展計畫",en:"Assistant Analyst, Chiayi City Comprehensive Development Project",o:"National Land Development Center · Taiwan"}
];

/* 公告：最新的放最上面。l:"zh" 或 "en" 代表只在該語言顯示 */
const news=[
 {d:"2026.11.30",cz:"獲獎",ce:"Award",tz:"鄒承廷老師獲選國立中央大學 2027 年國鼎青年學者",te:"Dr. Cheng-Ting Tsou named a 2027 Kuo-Ting Young Scholar by National Central University",bz:"鄒老師繼 2026 年後，再度獲選國立中央大學國鼎青年學者。",be:"Dr. Tsou has been selected as an NCU Kuo-Ting Young Scholar for a second year, following the 2026 award."},
 {d:"2026.10.05",cz:"媒體報導",ce:"In the media",tz:"英國格拉斯哥大學亞當斯密商學院校友專訪：鄒承廷（2025 年管理學博士）",te:"Alumni profile: Cheng-ting (Steven) Tsou, PhD in Management, 2025",bz:"格拉斯哥大學亞當斯密商學院（Adam Smith Business School）・英文報導",be:"Adam Smith Business School, University of Glasgow",u:"https://www.gla.ac.uk/schools/business/alumni/alumniprofiles/headline_1295665_en.html"},
 {d:"2026.09.25",cz:"論文刊登",ce:"Publication",tz:"〈綠能轉型治理機制在邊陲地區的重構：以金門為例〉刊登於《產業與管理論壇》第 28 卷第 3 期",te:"“Reconfiguring governance mechanisms of green energy transition in peripheral regions: The case of Kinmen” published in Industry and Management Forum, 28(3)",bz:"鄒承廷、洪于婷合著，以金門為例，探討綠能轉型治理機制在邊陲地區如何重構。",be:"Co-authored with Yu-Ting Hung, the article examines how green energy transition governance is reconfigured in peripheral regions, using Kinmen as the case.",u:"https://www.if.itri.org.tw/ArticleView.aspx?v=357"},
 {d:"2026.07.17",cz:["研討會發表","獲獎"],ce:["Conference","Award"],tz:"〈Rethinking the multi-level perspective from the periphery: Comparing Kinmen and Northern Ireland〉於 IAM2026S 發表並獲最佳論文獎",te:"“Rethinking the multi-level perspective from the periphery: Comparing Kinmen and Northern Ireland” wins the Best Paper Award at IAM2026S",bz:"鄒承廷、洪于婷合著，於日本金澤舉行的創新與管理國際研討會（IAM2026 Summer）發表。",be:"Co-authored with Yu-Ting Hung and presented at the International Conference on Innovation and Management (IAM2026 Summer), Kanazawa, Japan."},
 {d:"2026.06.22",cz:"研討會發表",ce:"Conference",tz:"〈Innovation under asymmetry: An adaptive framework for peripheral transitions〉於 R&D Management Conference 2026 發表",te:"“Innovation under asymmetry: An adaptive framework for peripheral transitions” presented at the R&D Management Conference 2026",bz:"鄒承廷、洪于婷合著，於英國曼徹斯特大學舉行的 R&D Management Conference 2026 發表。",be:"Co-authored with Yu-Ting Hung and presented at the R&D Management Conference 2026, University of Manchester, UK."},
 {d:"2026.05.26",l:"zh",cz:"媒體報導",ce:"In the media",tz:"飛行汽車不只是「會飛的車」 中大鄒承廷解析低空經濟下的新產業形成",te:"",bz:"經濟日報・產學研訓",be:"",u:"https://money.udn.com/money/story/5723/9525009"},
 {d:"2026.05.25",l:"en",cz:"媒體報導",ce:"In the media",tz:"",te:"The rise of the low-altitude economy: NCU Assistant Professor Cheng-Ting Tsou analyzes the emergence of the flying car industry",bz:"",be:"NCU News, Academic News",u:"https://ncusec.ncu.edu.tw/news/en/headlines_content.php?H_ID=4688"},
 {d:"2025.11.18",cz:"論文刊登",ce:"Publication",tz:"〈From carrying capacity to destination resilience: An indicator framework for island tourism〉刊登於 Tourism Geographies",te:"“From carrying capacity to destination resilience: An indicator framework for island tourism” published in Tourism Geographies",bz:"洪于婷、鄒承廷合著，提出島嶼觀光從承載量走向目的地韌性的指標架構。",be:"Co-authored with Yu-Ting Hung, the article proposes an indicator framework for island tourism that moves from carrying capacity to destination resilience.",u:"https://doi.org/10.1080/14616688.2025.2588628"},
 {d:"2025.11.17",cz:"論文刊登",ce:"Publication",tz:"〈Rethinking transitions through dual-regime dynamics: The emergence of the flying car sector in China〉刊登於 Technological Forecasting and Social Change",te:"“Rethinking transitions through dual-regime dynamics: The emergence of the flying car sector in China” published in Technological Forecasting and Social Change",bz:"鄒承廷單一作者，以中國飛行汽車產業的形成為例，探討雙體制動態下的產業轉型。",be:"Sole-authored by Dr. Tsou, the article examines transitions through dual-regime dynamics, using the emergence of China’s flying car sector.",u:"https://doi.org/10.1016/j.techfore.2025.124435"},
 {d:"2025.08.10",cz:"論文刊登",ce:"Publication",tz:"〈Understanding external drivers of technology transfer and diffusion through an extended multi-level perspective framework: The case of automotive electrification in China〉刊登於 Asian Journal of Technology Innovation",te:"“Understanding external drivers of technology transfer and diffusion through an extended multi-level perspective framework: The case of automotive electrification in China” published in Asian Journal of Technology Innovation",bz:"鄒承廷與 Zhuolin Bao 合著，以中國汽車電動化為例，透過延伸的多層次觀點架構探討技術移轉與擴散的外部驅動因素。",be:"Co-authored with Zhuolin Bao, the article uses an extended multi-level perspective framework to examine external drivers of technology transfer and diffusion in China’s automotive electrification.",u:"https://doi.org/10.1080/19761597.2025.2543787"}
];
