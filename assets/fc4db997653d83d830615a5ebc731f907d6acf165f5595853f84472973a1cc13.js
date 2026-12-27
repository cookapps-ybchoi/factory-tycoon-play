(function(){var e={title:`Soft Current`,source:`User-supplied Cozy Factory Groove.mp3`,sourceStartSeconds:24.165079365079364,sourceEndSeconds:133.03764172335602,durationSeconds:108.87256235827664,crossfadeSeconds:2.47437641723356,method:`One-bar raised-cosine crossfade from continuation at sourceEnd into opening; same-sample continuity at wrap. Cut selected by two-bar spectral/onset similarity.`,review:`Signal analysis only; listening review required.`,rights:`User-supplied Suno track; no commercial license verification performed.`},t={title:`Amber Hours`,source:`User-supplied Afternoon Shift.mp3`,sourceStartSeconds:.24,sourceEndSeconds:105.6,durationSeconds:105.36,method:`Trim lead silence and tail, +0.4 dB to match Cozy Factory Groove at -15.9 LUFS, 25 ms fade-in and 800 ms fade-out. Retain decay after the last full phrase for the in-game crossfade.`},n={title:`In Motion`,source:`User-supplied Sunlit Assembly.mp3`,sourceStartSeconds:0,sourceEndSeconds:102.4,durationSeconds:102.4,method:`Retain the piano decay, trim the final 280 ms, +0.7 dB to match -15.9 LUFS. Fade in for 12 ms and out for 650 ms.`},r={title:`Still Water`,source:`https://suno.com/song/92b0746d-5f5a-47c5-8147-155e7cfba649`,durationSeconds:112,method:`Take A. Original 48 kHz stereo MP3 at -16.0 LUFS. Removed embedded artwork without re-encoding. Retained the full final guitar chord.`},i={title:`Quiet Shift`,source:`Original Suno instrumental for Factory Tycoon (Quiet Shift take 1)`,durationSeconds:103.2,fadeOut:1.45,overlap:3.1,method:`Stereo 44.1 kHz MP3, 128 kbps. Natural ending with in-game crossfade. Decoded MP3 measures -16.45 LUFS and -5.06 dBTP.`},a={title:`Window Light`,source:`Original Suno instrumental for Factory Tycoon (Quiet Shift take 2)`,durationSeconds:96.8,fadeOut:1.3,overlap:2.65,method:`Stereo 44.1 kHz MP3, 128 kbps. Natural ending with in-game crossfade. Decoded MP3 measures -16.44 LUFS and -4.78 dBTP.`},o=[`bot:oak`,`bot:bay`,`bot:evelyn`],s={tree:{n:1,level:1,name:`city_tree`,limit:8,every:5,add:2},flowers:{n:1,level:5,name:`city_flowers`,limit:6,every:5,add:2,previousLevel:3},lamp:{n:1,level:6,name:`city_lamp`,limit:6,every:5,add:2,previousLevel:4},bench:{n:1,level:8,name:`city_bench`,limit:4,every:5,add:2,previousLevel:6},tulipBox:{n:1,level:10,name:`city_tulipBox`,limit:4,every:5,add:2},birdHome:{n:1,level:12,name:`city_birdHome`,limit:3,every:5,add:1},fountain:{n:2,level:14,name:`city_fountain`,limit:2,every:10,add:1,previousLevel:5},teaPavilion:{n:2,level:17,name:`city_teaPavilion`,limit:1,every:10,add:1},park0:{n:3,level:19,name:`fountainPark`,limit:1,every:10,add:1,previousLevel:7,model:18},park1:{n:4,level:21,name:`grovePark`,limit:1,every:10,add:1,previousLevel:11,model:19},park2:{n:5,level:23,name:`sunPark`,limit:1,every:10,add:1,previousLevel:13,model:20}},c={wingMail:{n:1,name:`city_wingMail`,pass:!0},skyPost:{n:2,name:`city_skyPost`,pass:!0}},l={...s,...c},u={default:[`wingMail`,`skyPost`]};function d(e,t){let n=ae[e],r=m[e];return r&&t?.land?.landmarkLegacyLevel>=r.level?Math.min(n.level,r.level):n.previousLevel&&t?.land?.gardenLegacyLevel>=n.previousLevel?n.previousLevel:n.level}var f=3600,ee=[[16,2400,1],[18,5e3,1.5],[20,12500,2],[22,22e3,2.5],[24,24500,2.75],[26,27e3,3],[26,27e3,3],[30,32e3,4],[32,4e4,6],[33,43500,6.5],[34,47e3,7],[36,55e3,8],[38,65e3,9],[41,85e3,11],[42,95e3,11.5],[43,105e3,12],[47,175e3,15],[51,315e3,24],[53,46e4,27],[55,64e4,31],[58,95e4,34],[60,125e4,36]],p=Object.fromEntries(Object.entries({wheel:{n:7,d:4,legacySide:5,waitReduction:20},hotel:{n:5,buyerSlots:1},akarenga:{n:8,d:6,storageSlots:10},windmills:{n:8,d:6,vipChance:10},applePark:{n:6,researchPercent:10},empire:{n:6,applicants:1},pisa:{n:6,stayExtension:5,retired:!0},rushmore:{n:9,d:6,stayExtension:10,retired:!0},resort:{n:6,stayExtension:10},lattice:{n:6,railPercent:10},tradeCenter:{n:6,buyerSlots:1},giza:{n:9,d:7,storageSlots:5,retired:!0},liberty:{n:6,portTimePercent:15},petronas:{n:6,researchPercent:15},skytree:{n:6,railPercent:15},sydney:{n:8,d:6,portCostPercent:15},palace:{n:9,d:7,stayExtension:15},sphere:{n:6,salePercent:10},tajMahal:{n:8,waitReduction:15},skyBay:{n:10,d:5,legacySide:6,airPercent:10},burj:{n:8,airPercent:15},sagrada:{n:7,d:9,incomePercent:10}}).map(([e,t],n)=>{let[r,i,a]=ee[n];return[e,{...t,name:`city_`+e,level:r,cost:i,duration:a*f}]})),m={windmills:{level:20,duration:2*f},akarenga:{level:22,duration:2.5*f},pisa:{level:24,duration:2.75*f},rushmore:{level:26,duration:3*f},resort:{level:30,duration:4*f},tradeCenter:{level:32,duration:6*f},giza:{level:34,duration:7*f},liberty:{level:36,duration:8*f},applePark:{level:38,duration:9*f}};function te(e,t){let n=0;if(e?.landmarks)for(let r of e.landmarks)n+=p[r]?.[t]??0;return n}var ne={pavilion:{n:6,level:26,cost:16e3,name:`city_pavilion`},arena:{n:6,level:36,cost:55e3,name:`city_arena`},clock:{n:6,level:40,cost:85e3,name:`city_clock`},tower:{n:6,level:45,cost:12e4,name:`city_tower`},skyGarden:{n:6,level:46,cost:15e4,name:`city_skyGarden`},opera:{n:6,level:48,cost:18e4,name:`city_opera`},sail:{n:6,level:52,cost:38e4,name:`city_sail`},bamboo:{n:6,level:54,cost:55e4,name:`city_bamboo`},twins:{n:6,level:57,cost:8e5,name:`city_twins`},silver:{n:6,level:58,cost:98e4,name:`city_silver`,applicants:1},crown:{n:6,level:59,cost:12e5,name:`city_crown`},castle:{n:6,level:60,cost:18e5,name:`city_castle`}},re={...p,...ne},ie={...l,...re},ae={...l,...p},oe=2.1,se=.878,ce=-1.9,le=[-.5,.5,-1.5,1.5,-2.5].map(e=>ce+e*oe),ue=le;le.map(e=>e*se),ue.map(e=>e*se);var de=3.64,fe=e=>Math.min(4,Math.floor(e/2)),pe=e=>({outbound:Math.min(5,1+Math.floor(e/2)),inbound:Math.min(5,1+Math.ceil(e/2))}),me=[[0,`A1 A2 B1`,`111`,`부품 공장|Parts factory|部品工場|零件厂`],[1,`A3 B2 B3 B6`,`1122`,`전기용품 공장|Electrical goods|電気用品工場|电器用品厂`],[2,`C1 C2 C3 C6`,`1122`,`소형 가전 공장|Small appliances|小型家電工場|小家电厂`],[3,`D1 D2 D3`,`112`,`기판 공장|Circuit boards|基板工場|电路板厂`],[4,`E1 E6 E2 E3`,`1122`,`센서 공장|Sensors|センサー工場|传感器工厂`],[5,`F1 F6 F2 F3`,`1122`,`스마트 가전 공장|Smart home|スマート家電工場|智能家电厂`],[6,`G1 G6 G2 G3`,`1122`,`구동 장치 공장|Motors|駆動装置工場|驱动工厂`],[7,`H1 H6 H2`,`112`,`로봇 공장|Robotics|ロボット工場|机器人工厂`],[8,`I1 I2 I6 I3`,`1122`,`웨이퍼 소재 공장|Wafer materials|ウェハー素材工場|晶圆材料厂`],[9,`J1 J2 J6 J3`,`1122`,`회로 제조 공장|Chip fabrication|回路製造工場|芯片制造厂`],[10,`K1 K2 K6 K3`,`1122`,`칩 조립·검사 공장|Chip assembly & test|チップ組立検査工場|芯片封测厂`],[11,`L1 L6 L7`,`112`,`첨단 장비 공장|Advanced equipment|先端装置工場|尖端设备厂`],[12,`M1 M2 M3`,`112`,`패널 공장|Display panels|パネル工場|面板工厂`],[13,`N1 N2 N3`,`112`,`핵심 부품 공장|Core modules|基幹部品工場|核心部件厂`],[14,`O1 O2 O3`,`112`,`백색가전 공장|Major appliances|大型家電工場|大家电厂`],[15,`P1 P2 P3`,`112`,`전자기기 공장|Electronics|電子機器工場|电子设备厂`],[0,`A6 A9 A4`,`123`,`전자부품 공장|Electronic parts|電子部品工場|电子零件厂`],[0,`A7 A8 A5`,`123`,`정밀부품 공장|Precision parts|精密部品工場|精密零件厂`],[1,`B4 B7 B5 B8`,`1123`,`전력기기 공장|Power systems|電源機器工場|电源设备厂`],[2,`C4 C7 C5 C8`,`1123`,`생활가전 공장|Home appliances|生活家電工場|生活电器厂`],[3,`D6 D4 D7`,`123`,`연결기판 공장|Interface boards|接続基板工場|接口板厂`],[3,`D5 D8 D9`,`123`,`산업제어 공장|Industrial controls|産業制御工場|工业控制厂`],[4,`E9 E8 E10 E7`,`1123`,`복합센서 공장|Multi-sensors|複合センサー工場|复合传感器厂`],[4,`E4 E11 E12 E5`,`1123`,`정밀계측 공장|Metrology|精密計測工場|精密仪器厂`],[5,`F7 F11 F4 F8`,`1123`,`주거자동화 공장|Home automation|住宅自動化工場|家居自动化厂`],[5,`F9 F10 F5 F12`,`1123`,`홈로봇 공장|Home robotics|家庭ロボット工場|家用机器人厂`],[6,`G8 G4 G7 G5`,`1123`,`로봇구동 공장|Robot drives|ロボット駆動工場|机器人驱动厂`],[7,`H3 H7 H4`,`123`,`물류로봇 공장|Logistics robots|物流ロボット工場|物流机器人厂`],[7,`H8 H5 H9`,`123`,`조립로봇 공장|Assembly robots|組立ロボット工場|装配机器人厂`],[8,`I7 I4 I8 I5`,`1123`,`특수웨이퍼 공장|Specialty wafers|特殊ウェハー工場|特种晶圆厂`],[9,`J7 J4 J8 J5`,`1123`,`미세회로 공장|Microcircuits|微細回路工場|微电路厂`],[10,`K7 K4 K8 K5`,`1123`,`지능형 칩 공장|Smart chips|先端チップ工場|智能芯片厂`],[11,`L2 L8 L9`,`123`,`정밀장비 공장|Precision tools|精密装置工場|精密设备厂`],[11,`L3 L4 L10 L5`,`1123`,`무인설비 공장|Automated cells|無人設備工場|无人设备厂`],[12,`M4 M5 M6`,`123`,`고화질 패널 공장|HD panels|高精細パネル工場|高清面板厂`],[12,`M7 M8 M9`,`123`,`차세대 패널 공장|Advanced panels|次世代パネル工場|新型面板厂`],[13,`N4 N5 N6`,`123`,`시스템부품 공장|System modules|システム部品工場|系统部件厂`],[13,`N7 N8 N9`,`123`,`컴퓨터부품 공장|PC components|PC部品工場|电脑部件厂`],[14,`O4 O5 O6`,`123`,`환경가전 공장|Climate & care|環境家電工場|环境电器厂`],[14,`O7 O8 O9`,`123`,`대형가전 공장|Large appliances|大画面・冷蔵家電|大型电器厂`],[15,`P4 P5 P6`,`123`,`정보기기 공장|Computing|情報機器工場|信息设备厂`],[15,`P7 P8 P9`,`123`,`고성능 기기 공장|Pro electronics|高性能機器工場|高端电子厂`]].map(([e,t,n,r])=>({base:e,ids:t.split(` `),tiers:[...n].map(Number),names:r.split(`|`)})),he=[{key:`sectorParts`,icon:`A6`,families:[0,1,16,3,4,18,17,20,22,23,21]},{key:`sectorHome`,icon:`C2`,families:[2,19,5,24,14,38,39]},{key:`sectorRobots`,icon:`H1`,families:[6,7,25,26,27,28,11,32,33]},{key:`sectorChips`,icon:`K1`,families:[8,9,10,29,30,31]},{key:`sectorDevices`,icon:`P7`,families:[12,13,36,15,34,35,37,40,41]}],ge=[[[0,16],[1,18],[17]],[[3,20],[4,22],[21,23]],[[2,19],[5,24],[25]],[[14,38],[39],[12,34]],[[6,26],[7,27],[28]],[[13,36],[37,35],[15,40]],[[8,29],[9,30],[10,31]],[[11,32],[41],[33]]],_e=1e3,ve=4e3,ye=16e3,be=ge.flatMap(e=>[...e.map(e=>({kind:`industry`,families:e})),{kind:`capacity`},{kind:`tourXP`}]),xe=[[`A1`,`전선`,1,10,4,10,3,2,[]],[`A2`,`USB 단자`,2,25,7,19,6,4,[]],[`A3`,`멀티탭`,4,36,12,54,12,7,[`B1`]],[`A4`,`충전 코일`,11,85,22,96,23,14,[]],[`A5`,`검사용 조명`,22,240,48,449,60,36,[`D2`,`D3`]],[`A6`,`LED 모듈`,5,32,9,24,6,4,[]],[`A7`,`모터 권선`,16,120,36,185,39,23,[]],[`A8`,`도어 스위치`,21,180,18,379,53,32,[`E9`,`D1`]],[`A9`,`기본 기판`,7,50,6,16,4,2,[]],[`B1`,`AC 전원선`,3,30,5,13,5,3,[]],[`B2`,`유선 충전기`,4,50,9,50,8,5,[`A1`,`A2`]],[`B3`,`배터리 팩`,6,60,16,58,16,10,[`A1`]],[`B4`,`고속 충전기`,15,120,30,257,35,21,[`A2`,`D3`]],[`B5`,`산업용 전원`,26,270,72,653,81,49,[`D3`,`D2`,`A1`]],[`B6`,`보조배터리`,12,105,23,161,25,15,[`A2`,`D1`]],[`B7`,`무선 충전 패드`,20,195,40,437,50,30,[`A4`,`D3`]],[`B8`,`비상 전원 장치`,36,465,180,1859,159,95,[`D3`,`D2`,`A1`]],[`C1`,`LED 탁상등`,8,80,14,67,12,7,[`A1`,`A6`]],[`C2`,`미니 가습기`,9,85,11,100,16,10,[`A2`,`A6`]],[`C3`,`휴대 선풍기`,10,90,29,167,20,12,[`B3`]],[`C4`,`공기청정기`,16,125,44,358,40,24,[`B1`,`D2`]],[`C5`,`무선 청소기`,24,315,80,640,80,48,[`B3`,`D3`]],[`C6`,`환기 팬`,13,105,24,191,26,16,[`B1`,`D1`]],[`C7`,`서큘레이터`,18,210,44,541,46,28,[`B1`,`D6`]],[`C8`,`무선 물걸레`,27,360,110,933,87,52,[`B3`,`G1`]],[`D1`,`스위치 보드`,9,40,16,68,13,10,[`A9`]],[`D2`,`제어 보드`,12,70,29,112,23,16,[`A9`]],[`D3`,`전력 보드`,14,100,41,177,31,21,[`A9`]],[`D4`,`통신 보드`,21,175,58,416,56,36,[`A9`]],[`D5`,`로봇 제어 보드`,32,295,105,1273,122,76,[`E8`,`A1`,`A9`]],[`D6`,`모터 구동 보드`,16,145,47,265,37,25,[`A9`]],[`D7`,`센서 연결 보드`,26,220,78,506,72,46,[`A2`,`A9`]],[`D8`,`자체 제어 보드`,45,355,181,3855,170,104,[`K1`,`A9`]],[`D9`,`산업 통신 보드`,52,430,288,8477,227,139,[`K3`,`A9`]],[`E1`,`온습도 센서`,13,90,28,104,26,16,[]],[`E2`,`거리 센서`,17,165,45,192,41,25,[]],[`E3`,`미세먼지 센서`,19,180,65,256,50,30,[]],[`E4`,`회전각 센서`,27,270,105,503,91,55,[]],[`E5`,`입체 카메라`,34,390,180,1357,150,90,[`D4`]],[`E6`,`조도 센서`,15,120,32,130,33,20,[]],[`E7`,`자이로 센서`,26,255,104,427,81,49,[]],[`E8`,`가속도 센서`,22,210,78,351,62,37,[]],[`E9`,`문 열림 센서`,20,195,72,279,53,32,[]],[`E10`,`냄새 센서`,24,225,96,398,71,43,[]],[`E11`,`이산화탄소 센서`,28,285,128,582,97,58,[]],[`E12`,`힘 센서`,32,330,150,792,125,75,[]],[`F1`,`자동 가습기`,18,240,55,414,48,29,[`C2`,`E1`]],[`F2`,`자동 공기청정기`,20,300,75,923,59,35,[`C4`,`E3`]],[`F3`,`자동 조명`,23,330,94,964,68,41,[`C1`,`E6`,`D4`]],[`F4`,`청소 로봇`,29,420,120,2184,105,63,[`G6`,`E2`,`E7`,`D4`]],[`F5`,`가정용 돌봄 로봇`,37,660,245,4641,183,110,[`E5`,`G2`,`D5`]],[`F6`,`자동 선풍기`,19,270,62,501,52,31,[`C3`,`E1`,`D2`]],[`F7`,`스마트 환풍기`,25,360,88,1375,78,47,[`C6`,`E10`,`D4`]],[`F8`,`자동 환기 장치`,30,450,159,2512,113,68,[`C6`,`E11`,`D7`,`D4`]],[`F9`,`스마트 커튼`,31,480,157,2708,123,74,[`E6`,`G2`,`G2`,`D4`]],[`F10`,`자동 물걸레 로봇`,33,540,245,3240,144,86,[`C8`,`E2`,`E7`,`D4`]],[`F11`,`식물 재배기`,27,390,170,1500,94,56,[`A6`,`E1`,`E6`,`D7`]],[`F12`,`실내 순찰 로봇`,38,720,262,6440,200,120,[`G4`,`E5`,`E7`,`D4`]],[`G1`,`소형 모터`,25,210,80,283,68,41,[`A7`]],[`G2`,`감속 모터`,28,270,102,709,94,56,[`A7`,`D6`]],[`G3`,`정밀 구동기`,30,315,130,1738,114,68,[`A7`,`D6`,`E4`]],[`G4`,`이동 받침대`,33,360,162,2803,136,82,[`D6`,`D6`,`B3`]],[`G5`,`로봇 관절`,39,495,245,4528,209,125,[`E4`,`D5`,`E12`]],[`G6`,`흡입 팬 모듈`,26,240,90,585,77,46,[`D6`,`A7`]],[`G7`,`전동 집게`,34,390,158,3384,147,88,[`D6`,`E12`]],[`G8`,`진동 감시 모터`,32,345,265,2423,130,78,[`A7`,`D6`,`E8`,`D7`]],[`H1`,`분류 장치`,31,480,125,1586,120,72,[`G2`,`E2`,`D3`]],[`H2`,`운반 로봇`,35,600,180,5018,159,95,[`G4`,`E2`,`D5`]],[`H3`,`검사 로봇`,36,630,235,6294,170,102,[`G4`,`E5`,`D5`]],[`H4`,`창고 로봇`,38,690,280,8411,197,118,[`G4`,`G3`,`E5`,`D5`]],[`H5`,`조립 로봇`,40,780,410,12970,227,136,[`G5`,`G5`,`E5`,`B5`]],[`H6`,`무게 선별기`,34,570,160,3384,149,89,[`E12`,`G2`,`D5`]],[`H7`,`포장 로봇`,37,660,251,7657,188,113,[`G7`,`G3`,`E2`,`D5`]],[`H8`,`정밀 이송 로봇`,39,720,520,10009,208,125,[`G4`,`G7`,`E7`,`D5`]],[`H9`,`토크 제어 조립기`,47,900,900,13245,297,178,[`G5`,`E12`,`D8`]],[`I1`,`200 mm 절단 원판`,41,240,140,410,78,47,[]],[`I2`,`200 mm 연마 원판`,42,360,160,955,106,64,[]],[`I3`,`300 mm 절단 원판`,45,480,340,1142,139,83,[]],[`I4`,`300 mm 연마 원판`,48,720,335,2562,175,105,[]],[`I5`,`고평탄 원판`,52,1050,450,4915,224,134,[]],[`I6`,`시험용 원판`,44,420,155,1037,122,73,[]],[`I7`,`전력용 원판`,46,600,285,2195,151,91,[]],[`I8`,`영상용 원판`,51,990,380,4337,196,118,[]],[`J1`,`제어 회로 원판`,43,420,325,2080,189,113,[`I2`]],[`J2`,`전력 회로 원판`,46,480,450,2455,226,136,[`I2`]],[`J3`,`통신 회로 원판`,49,555,640,5004,276,166,[`I4`]],[`J4`,`영상 처리 원판`,53,660,920,8784,349,209,[`I5`]],[`J5`,`연산 회로 원판`,56,820,1400,12019,445,267,[`I5`]],[`J6`,`구동 회로 원판`,47,510,510,4054,235,141,[`I7`]],[`J7`,`센서 회로 원판`,50,600,685,5482,293,176,[`I4`]],[`J8`,`빛 감지 회로 원판`,54,720,1040,9070,370,222,[`I8`]],[`K1`,`제어 칩`,44,240,180,2770,110,66,[`J1`]],[`K2`,`전력 칩`,47,285,220,3385,141,85,[`J2`]],[`K3`,`통신 칩`,50,345,300,6516,175,105,[`J3`]],[`K4`,`영상 처리 칩`,54,405,420,11165,217,130,[`J4`]],[`K5`,`AI 연산 칩`,57,540,740,16962,292,175,[`J5`]],[`K6`,`모터 구동 칩`,48,315,245,5236,151,91,[`J6`]],[`K7`,`센서 처리 칩`,51,375,323,7309,185,111,[`J7`]],[`K8`,`이미지 센서 칩`,55,450,510,12157,233,140,[`J8`]],[`L1`,`자율 운반차`,51,720,550,16654,243,146,[`H2`,`K1`,`K3`]],[`L2`,`광학 검사 장비`,55,900,920,21895,321,193,[`H3`,`K4`,`A5`]],[`L3`,`AI 비전 서버`,58,1080,1420,36015,401,241,[`K5`,`K4`,`B5`]],[`L4`,`자율 조립 장비`,59,1260,1970,43612,482,289,[`H5`,`K5`,`K2`]],[`L5`,`무인 생산 셀`,60,1560,3400,91633,600,360,[`H5`,`H3`,`K5`,`K3`]],[`L6`,`모터 시험 장비`,52,780,640,17618,262,157,[`G8`,`K6`,`K7`]],[`L7`,`원판 이송 장비`,53,840,528,21341,296,178,[`H8`,`D9`,`E2`]],[`L8`,`고속 검사 카메라`,56,960,1030,28830,342,205,[`K8`,`K4`,`A5`]],[`L9`,`정밀 체결 장비`,57,1020,1020,32005,369,221,[`H9`,`K6`,`D9`]],[`L10`,`무인 포장 셀`,60,1440,2460,68989,551,331,[`H7`,`K8`,`K5`,`D9`]],[`M1`,`소형 LCD`,17,150,52,324,42,25,[`D2`,`A1`]],[`M2`,`LED 백라이트`,21,195,72,532,56,34,[`A6`,`D3`]],[`M3`,`터치 LCD`,30,285,125,1150,94,56,[`D2`,`A2`,`E6`]],[`M4`,`노트북 IPS 패널`,37,375,207,2180,133,80,[`D2`,`A6`,`A1`]],[`M5`,`대형 LCD`,40,450,295,3010,166,100,[`D2`,`D3`,`A1`]],[`M6`,`모바일 OLED`,42,510,388,3650,198,119,[`D4`,`E6`]],[`M7`,`미니 LED 백라이트`,46,615,460,6350,222,133,[`A6`,`A6`,`K1`]],[`M8`,`대형 OLED`,55,825,910,19200,305,183,[`K4`,`D3`,`D2`]],[`M9`,`폴더블 OLED`,58,990,1250,28500,371,223,[`K4`,`K7`,`E4`]],[`N1`,`스피커 유닛`,23,165,55,362,45,27,[`A1`]],[`N2`,`냉매 압축기`,24,210,85,935,62,37,[`A7`,`D6`]],[`N3`,`드럼 모터`,28,270,116,1620,84,50,[`A7`,`D6`,`E4`]],[`N4`,`순환 펌프`,31,315,155,1890,104,62,[`G1`,`D6`]],[`N5`,`열교환기`,35,360,210,2060,128,77,[`E1`,`A1`]],[`N6`,`PC 메인보드`,45,480,385,6160,182,109,[`D4`,`D3`,`K1`]],[`N7`,`SSD`,49,570,490,7580,218,131,[`K1`,`D2`]],[`N8`,`모바일 메인보드`,53,690,720,17100,260,156,[`K3`,`K2`,`K1`]],[`N9`,`그래픽 카드`,58,900,1170,36800,352,211,[`K5`,`K4`,`D3`]],[`O1`,`전자레인지`,29,300,141,1970,99,59,[`A8`,`D3`,`M1`,`B1`]],[`O2`,`세탁기`,33,390,218,3910,134,80,[`N3`,`A8`,`D2`]],[`O3`,`냉장고`,36,465,284,6090,164,98,[`N2`,`N5`,`E1`,`M1`]],[`O4`,`식기세척기`,38,540,325,6470,184,110,[`N4`,`A8`,`D2`,`M1`]],[`O5`,`에어컨`,39,630,391,8430,214,128,[`N2`,`N5`,`G6`,`E1`]],[`O6`,`의류 건조기`,41,720,470,11150,250,150,[`N3`,`N5`,`N2`,`E1`]],[`O7`,`LED TV`,43,810,560,10750,271,163,[`M5`,`M2`,`N1`,`D4`]],[`O8`,`김치냉장고`,48,930,785,15780,313,188,[`N2`,`N5`,`M3`,`K1`]],[`O9`,`OLED TV`,56,1200,1430,42e3,461,277,[`M8`,`K3`,`N1`,`B5`]],[`P1`,`블루투스 스피커`,35,345,182,2620,121,73,[`N1`,`B3`,`D4`]],[`P2`,`LCD 모니터`,41,420,246,6550,155,93,[`M5`,`M2`,`D2`]],[`P3`,`태블릿`,42,510,310,6810,194,116,[`M3`,`B3`,`D4`]],[`P4`,`데스크톱 PC`,49,600,610,13300,251,151,[`N6`,`B5`,`G6`]],[`P5`,`노트북`,50,705,795,23850,294,176,[`N6`,`N7`,`M4`,`B3`]],[`P6`,`스마트폰`,54,810,1040,33e3,340,204,[`N8`,`M6`,`B3`,`E5`]],[`P7`,`미니 LED 모니터`,57,915,1260,33800,391,235,[`M7`,`M5`,`K4`]],[`P8`,`게이밍 PC`,59,1110,1700,67400,483,290,[`N9`,`N6`,`N7`,`B5`]],[`P9`,`폴더블폰`,60,1260,2120,76600,540,324,[`M9`,`N8`,`B3`,`K8`]]],h=[0,10,34,75,126,204,318,480,708,1020,1420,1960,2660,3520,4520,5800,7550,9650,12300,15300,18700,22500,27e3,32700,39e3,43218,47562,50920,55498,65938,75073,82383,87891,99349,105235,121125,140011,155051,177918,193102,219282,221782,226742,235004,244337,248777,258059,268235,275358,285942,299862,321278,329342,341398,354972,378636,392386,408336,433560,467447],Se=h.length,Ce=[{space:0,tourXP:_e}],we=[],Te=e=>be[e-Se-1],Ee=e=>Ce[Math.max(0,e-Se)]??Ce.at(-1);for(let[e,t]of be.entries()){h.push(h.at(-1)+35e3+e*1e3);let n={...Ce.at(-1)};t.kind===`capacity`&&(n.space+=10),t.kind===`tourXP`&&(n.tourXP+=n.tourXP===1e3?ye:ve);for(let e of t.families??[])we[e]=h.length;Ce.push(n)}var De=new Map;for(let[e,t]of me.entries())t.ids.forEach((n,r)=>{if(De.has(n))throw Error(`Duplicate workshop for `+n);De.set(n,{family:e,tier:t.tiers[r],industry:t.base})});var g=Object.fromEntries(xe.map(([e,t,n,r,i,a,o,s,c])=>[e,{id:e,ko:t,level:n,...De.get(e),seconds:r,fee:i,price:a,pick:o,sale:s,inputs:c,materials:Object.fromEntries([...new Set(c)].map(e=>[e,c.filter(t=>t===e).length]))}]));for(let e of Object.values(g))for(let t of e.inputs){let n=g[t];if(!n||n.family===e.family||n.level>=e.level)throw Error(`Invalid component `+t+` for `+e.id)}var _=Object.values(g).sort((e,t)=>e.level-t.level||e.family-t.family||e.seconds-t.seconds),Oe={A4:[`B3`],A5:[`B3`,`D1`],A6:[`B1`],A7:[`B3`,`D1`],A8:[`B1`,`E9`],B2:[`A1`],B3:[],B4:[`D3`],B5:[`D3`,`E1`],B6:[`A1`,`D1`],B7:[`D3`,`E1`],B8:[`D3`,`D2`,`E1`],C1:[`A1`,`B1`],C2:[`B2`],C4:[`B2`,`D2`],C7:[`B2`,`D6`],D5:[`E1`,`E8`],D7:[`E1`],F3:[`A3`,`E6`,`D4`],F6:[`C1`,`E1`,`D2`],G1:[],G2:[`D6`],G3:[`D6`,`E4`],G4:[`D6`,`D6`,`B5`],G6:[`D6`],G8:[`D6`,`E8`,`D7`]},ke={I2:[`I1`],I4:[`I3`],I5:[`I4`],I6:[`I1`],I7:[`I2`],I8:[`I4`],A8:[`A1`,`E9`],B2:[`B1`],B4:[`B2`,`D1`],B5:[`B3`,`D3`],B6:[`B3`],B7:[`B2`,`D3`],B8:[`B5`,`B3`,`D2`],C1:[`B1`],D4:[`D2`],D5:[`D3`,`D4`],D6:[`D1`],D7:[`D2`],G2:[`G1`],G3:[`G2`,`E4`],G4:[`G2`,`G2`,`B5`],G5:[`G3`,`D5`],G6:[`G1`],G7:[`G3`,`E12`],G8:[`G1`,`E8`,`D7`],L5:[`L2`,`L4`,`K3`],L10:[`H7`,`L8`,`K5`]},Ae={C2:[16,[`A2`,`A1`]],D1:[23,[]],D2:[36,[]],D3:[48,[]],D4:[65,[]],D5:[112,[`E8`,`A1`]],D6:[54,[]],D7:[85,[`A2`]],D8:[188,[`K1`]],D9:[295,[`K3`]]};function je(e){let t=Ae[e.id];if(!t||!Array.isArray(e.inputs))return 0;let n=e.qty===2?2:1,r=t=>e.inputs.length===t.length*n&&e.inputs.every((e,n)=>e===t[n%t.length]);if(e.id===`C2`&&(r([`A2`])||r(Oe.C2)))return 20*n;let[i,a]=t;return r(a)?i*n:0}var Me={A1:20,A2:35,A3:65,A4:105,A6:92,A7:150,B1:30,B2:70,B3:80,B4:140,B6:108,C1:65,C2:85,C3:95,C4:160,C6:120,C7:240,D1:80,D2:120,D3:145,E1:110,E6:130,A5:270,A8:182,B7:240,C5:360,D4:205,D5:340,D6:195,D7:240,D8:375,D9:450,E2:180,E3:210,E12:336,G2:275,G3:320,G8:350,I2:420,I6:445,I7:720,J3:560,J4:670,K2:295,K3:350,K4:410},Ne=Object.fromEntries(h.slice(2).map((e,t)=>[t+3,150+t*25])),Pe=[1,5,7],Fe={5:`boost`,10:`mixed`,11:`priority`},Ie=e=>_.filter(t=>t.family===e),Le=new Map;for(let e of new Set(_.map(e=>e.family))){let t={level:1,tier:1};for(let n of Ie(e))Le.set(n.id,t),t=n}var v=[...new Set(_.map(e=>e.family))],Re=[100,95,260,630,1420,3600,7400,18900,37e3,55500,6e4,11e4],ze=[500,500,820,2050,5200,8500,15500,23e3,39e3,44e3,47e3,65e3,7500,12500,19500,28e3,550,4800,4e3,4e3,4500,23e3,8500,15500,13500,25e3,24e3,32e3,37500,51e3,62e3,65e3,8e4,94e3,32e3,51e3,23e3,57500,32e3,44500,56500,9e4],Be=(e,t)=>Math.ceil(ze[e]*(4+t)/4),Ve={[g.C1.family]:600,[g.D1.family]:1300,[g.E1.family]:3500},He=(e,t)=>t===0&&Ve[e]!=null?Ve[e]:Be(e,t),Ue=[16,16,24,90,120,180,240,300,360,420,480,600,150,210,270,330,45,150,120,120,150,240,150,180,180,240,240,270,300,420,480,480,540,600,270,420,240,480,270,360,450,600],We=[[45,240,1200,4800],[240,840,2400,7200],[840,2400,4800,9600]],Ge=(e,t)=>We[e<4?0:e<8||e===12||e===13?1:2][t-1],Ke=(e,t)=>e===0&&t===1?5:e<16?Ge(e,t):We[Ue[e]<150?0:Ue[e]<360?1:2][t-1],qe=Object.freeze({A:1500,B:3200,C:6500,D:15e3,E:28e3,F:35e3,G:49e3}),y={levels:[9,14,20,28,34,42,49,58,68,80],durations:[30,120,240,660,1620,3600,5400,9600,14400,21600],capacities:[36,53,73,97,155,226,311,359,464,554,650],costs:[100,300,825,3300,9150,21e3,55500,9e4,135e3,18e4]},Je=[2,3,4,5,5].map(e=>[1,e,e]),Ye=e=>e>=5?2:1,Xe=[20,38,62,90],Ze=new Map;for(let{base:e}of me.filter((e,t)=>e.base===t))_.filter(t=>me[t.family].base===e).slice(0,3).forEach((e,t)=>Ze.set(e.id,t+3));var Qe=(e,t)=>t===2?{...e,inputs:[...e.inputs,...e.inputs],materials:Object.fromEntries(Object.entries(e.materials).map(([e,t])=>[e,t*2]))}:e,$e=[12,12];[[13,550,0,0,14,15],[14,1200,14,0,0,13],[18,1550,0,14,0,14],[31,5400,24,0,0,13],[41,9e3,0,26,0,14],[43,18e3,0,12,12,14],[44,14e3,0,0,26,15],[48,23500,0,32,0,14],[46,32e3,40,0,0,13],[53,48e3,0,0,40,15],[56,91e3,58,0,0,13]].map(([e,t,n,r,i,a],o)=>({id:o,level:e,cost:t,supply:[n,r],model:a}));var et={5:[`C`,`E`],7:[`G2`,`D2`],9:[`I2`,5],10:[`J1`],11:[`H2`,`K1`,`K3`]},tt=[null,null,null,null,[$e[0],0],[3,2],[4,2],[4,3],[5,7],[9,10],[6,4],[7,4],[3,3],[4,2],[4,3],[5,2]],nt=[null,[2,1],[3,2],[2,1]];function rt(e,t=1){if(e>=16&&e<Ue.length){let n=Ue[e],r=t-1;return n<150?[1+r,0]:n<360?[2+r,1+r]:[4+r,3+r]}if(!tt[e])return[0,0];let n=nt[Math.floor(e/4)];return tt[e].map((e,r)=>e+n[r]*(t-1))}var b=Object.freeze({...Object.fromEntries(me.map(({ids:e},t)=>[`plant`+t,g[e[0]].level])),plant0:1,plant1:3,plant2:8,plant3:9,plant4:13,plant5:18,plant6:24,plant7:29,plant8:40,plant9:42,plant10:44,plant11:50,plant12:17,plant13:23,plant14:29,plant15:35,plant18:14,plant17:15,plant22:19,plant29:45,plant37:48,hq:6,lab1:12,grid1:13,grid2:17,terminal0:15,terminal1:30,terminal2:60}),it={first:1,plant:4,site:2,grid:6,hq:8,hire:4,assign:3,move:1,factoryUpgrade:5,warehouseUpgrade:6},at={0:33,1:35,3:37,4:46,6:52,8:58,9:59,12:51,13:57},ot=[20];for(let e=24;e<=Se;e++)ot.push(e),[40,44,53,54].includes(e)&&ot.push(e);var x=[];v.forEach((e,t)=>{let n=ot[t]??Se;x[e]=at[e]?[n,at[e]]:[n]});var st={2:8},ct=1800,lt=3600,ut=typeof __FACTORY_QA__<`u`&&__FACTORY_QA__,dt=[1,...Object.keys(st).map(Number)];ut&&dt.push(8);var ft=b.hq,pt={sale:60,expired:180,skip:300},mt=(e,t)=>Math.round(pt[e]*(100-t)/100),ht={first:900,minimum:300,variation:45,buffer:180},gt=e=>Math.round(e*110/100),S={level:8,regular:[70,74],premium:[74,75],mixed:[75,75.5],rail:[76,77],air:78},_t={get level(){return this.sizes[0][0]},chance:25,sizes:[[Pe[2],4],[10,6],[20,8]],seconds:900,maxSeconds:90,bonus:25},vt=101,yt=Array.from({length:35},(e,t)=>vt+t),bt=Array.from({length:49},(e,t)=>t).filter(e=>e!==23).concat(yt),xt=[-4,2],St=e=>{let t=e>=vt?49+e-vt:e;return[t%7-3,Math.floor(t/7)-3]},Ct=(e,t=!1)=>e===30&&!t?xt:St(e),wt=new Map([[23,22],[24,23],[25,24],[22,25],[29,30]]),Tt=e=>e===50?Et:e===49?[-4,3]:e===30?xt:St(wt.get(e)??e),Et=[Tt(23)[0],Tt(23)[1]+1],Dt=new Map([...bt,23].map(e=>[Tt(e).join(`,`),e]));Dt.set(Et.join(`,`),`yard`);function Ot(e,t){return Dt.get(e+`,`+t)}var kt=e=>{let[t,n]=Ct(e);return t*t+n*n};bt.filter(e=>e<vt).sort((e,t)=>kt(e)-kt(t)||e-t);var At={start:{left:-3,right:1,top:-1,bottom:1},A:{left:-3,right:1,top:-3,bottom:-2},B:{left:2,right:3,top:-3,bottom:1},C:{left:-3,right:1,top:2,bottom:3},D:{left:-3,right:1,top:4,bottom:6},E:{left:2,right:3,top:2,bottom:6},F:{left:-3,right:3,top:7,bottom:7},G:{left:-3,right:3,top:8,bottom:8}};function jt({left:e,right:t,top:n,bottom:r}){let i=[];for(let a=n;a<=r;a++)for(let n=e;n<=t;n++){let e=Ot(n,a);e!==23&&e!==`yard`&&i.push(e)}return i}var Mt=[...new Set([24,25,Ot(-1,1),Ot(0,1),...jt(At.start)])],Nt=Object.keys(qe),Pt=Object.fromEntries(Nt.map(e=>[e,jt(At[e])])),Ft=new Map(Nt.flatMap(e=>Pt[e].map(t=>[t,e])));bt.filter(e=>!Ft.has(e)&&!Mt.includes(e));var It=16/6,Lt=Math.round(136/It);Math.round(104/It),Object.fromEntries(Object.entries(ie).map(([e,t])=>[e,t.n]));var Rt=Object.freeze({n:6,d:5}),zt=e=>[14,7,15].includes(e)?Rt:e>=8&&e<=11?6:5;function Bt(e,t=0){if(typeof e==`number`)return[e,e];let{n,d:r=n}=e;return t%2?[r,n]:[n,r]}var Vt=(e,t)=>t===9&&e>=-27&&e<=21||e===9&&t>=-21&&t<=Lt||e===-21&&t>=-5&&t<=18||t===18&&e>=-24&&e<=-21||t===-21&&e>=9&&e<=15,Ht=(e,t)=>Vt(e,t)||e===-21&&t>=-21&&t<=Lt||t===-21&&e>=-21&&e<9,Ut=(e,t)=>t===3&&e>=-21&&e<=3||t===-3&&e>=-9&&e<=3||[-15,-9,-3,3].includes(e)&&t>=(e===-15?3:-3)&&t<=(e===-3?3:9),Wt=Object.freeze({x:-17.5,z:-.5,n:6}),Gt=Wt.x+(Wt.n+1)/2;Object.freeze({x:Gt+3,z:0,n:5}),Object.freeze({x:Wt.x,z:6,...Rt});var Kt=[];for(let e=-3;e<=9;e++)for(let t=-21;t<=3;t++)Ut(t,e)&&!Ht(t,e)&&Kt.push([t,e]);var qt=[`boltpart`,`timber`,`nails`,`bricks`,`cement`],Jt=[`alloyPlate`,`toughGlass`,`precisionGear`],Yt=[...qt,...Jt],Xt=()=>Yt.map(()=>0),Zt=()=>qt.map(()=>0),Qt=e=>e<qt.length?1:5,$t=qt.length*5+Jt.length;function en(e,t){let n=Jt.map(()=>0);return t===4&&(n[0]=1),t===5&&(n[1]=n[2]=1),t>5&&(n[(t-6)%n.length]=2),[...e,...n]}var tn=[[1,1,0],[2,2,2],en([4,4,3,0,0],4),en([7,6,5,0,0],5)],nn=[[2,2,0],[4,4,2],[6,6,4],[10,10,8],[15,17,12],[21,24,17],[28,32,24],[32,36,28],[36,42,32],[42,48,36]];function rn(e){let[t,n,r]=nn[e];return en([t,n,0,r,0],e+2)}var an={hq:[[2,2,2],[6,7,5],[12,14,10],[22,24,20]],lab:[[6,3,3],[12,6,6],[21,12,12],[35,20,20]],utility:[[3,3,3],[8,9,7],[16,18,14],[28,32,24]]},on=e=>sn(`utility`,e);function sn(e,t){if(t===1)return Xt();let[n,r,i]=an[e][t-2];return en([e===`lab`?n:0,e===`lab`?0:n,0,r,i],t)}var cn=[{key:`siteStructure`,items:{part0:6,part3:5,part4:4}},{key:`siteSystems`,items:{A1:18,A6:12,D2:6}},{key:`siteFixtures`,items:{A3:6,C1:4,C6:2}}],ln=[{key:`portQuay`,items:{part0:24,part3:20,part4:16}},{key:`portEquipment`,items:{B5:8,E2:12,D4:6}},{key:`portHandling`,items:{G2:8,G3:4,H1:4}}],un=[{key:`airportRunway`,items:{part0:36,part3:30,part4:24}},{key:`airportTerminal`,items:{A5:16,D4:12}},{key:`airportArrival`,items:{B8:8,H1:6}}],dn=e=>/^part[0-4]$/.test(e)?Number(e.slice(4)):-1;function fn(e,t,n,r=0){let i=Zt(),a={};for(let t of e)for(let[e,n]of Object.entries(t.items)){let t=dn(e);t>=0?i[t]=n:a[e]=n}return{cost:r,duration:0,xp:t,parts:i,goods:a,phases:e,legacy:n}}var pn=[fn(cn,120,{duration:600,value:2500,goods:cn[1].items,parts:[12,0,0,10,8]}),fn(ln,400,{duration:1800,value:18500,goods:{B5:8,E2:12,G2:8,D4:6}}),fn(un,1e3,{duration:3600},68e3)],mn=[fn([{key:`siteStructure`,items:{part0:3,part3:2,part4:2}},{key:`siteSystems`,items:{A1:8,A6:4,D2:2}},{key:`siteFixtures`,items:{A3:3,C1:2,C6:1}}],120,pn[0].legacy),fn([{key:`portQuay`,items:{part0:3,part3:3,part4:2}},{key:`portEquipment`,items:{B3:3,E1:2,D3:2}},{key:`portHandling`,items:{B1:4,D2:2,A3:3}}],150,pn[1].legacy),fn([{key:`airportRunway`,items:{part0:4,part3:3,part4:3}},{key:`airportTerminal`,items:{A6:8,E6:2}},{key:`airportArrival`,items:{B3:4,D3:3}}],180,{...pn[2].legacy,goods:pn[2].goods},1200)],hn=[fn([...mn[0].phases.slice(0,2),{key:`siteFixtures`,items:{A3:6,C1:5,C6:4}}],120,pn[0].legacy),fn([{key:`portQuay`,items:{part0:12,part3:10,part4:8}},{key:`portEquipment`,items:{B5:6,E2:8,D4:6}},{key:`portHandling`,items:{G2:4,G3:2,F8:2}}],400,pn[1].legacy),fn([{key:`airportRunway`,items:{part0:36,part3:30,part4:24}},{key:`airportTerminal`,items:{D9:6,K4:4,B8:6}},{key:`airportArrival`,items:{L10:1,L8:2,K5:3}}],1e3,mn[2].legacy,68e3)],gn=e=>Math.max(1,e/2-1),_n={level:22,cost:3500,duration:60},vn=[[1,0],[1,0],[7,750],[17,1500],[_n.level,0],[25,9e3],[28,26e3],[36,8e4],[45,15e4],[55,24e4]].map(([e,t])=>({level:e,cost:t})),yn=vn.length-4,bn=e=>e<4?e:e-4,xn=5.28,Sn=[{level:1,cost:0,capacity:6,limit:8,service:12,speed:100,color:0xff6935},{level:3,cost:600,capacity:10,limit:12,service:10,speed:112,color:2529517},{level:14,cost:4500,capacity:16,limit:18,service:8,speed:124,color:1554323},{level:27,cost:32e3,capacity:24,limit:24,service:6,speed:136,color:9854437}],Cn=[4.5,6,7.5,9],wn=[9,12,15,18],Tn=[0,1,2,4],En=[{level:_n.level,cost:0,capacity:3,limit:4,service:30,speed:100,color:2275517},{level:25,cost:4500,capacity:5,limit:5,service:27,speed:116,color:2529517},{level:29,cost:16e3,capacity:7,limit:6,service:24,speed:132,color:1554323},{level:38,cost:42e3,capacity:9,limit:8,service:20,speed:148,color:9854437}],Dn=(e,t,n=!1)=>(n?wn:Cn)[t]*En[e].speed/100;function On(e,t){let n=En[e];if(!n)return;let r=e=>t?.droneLevel?.(e)??t?.droneLevels?.[e]??0;return{...n,speed:Math.round(100*Dn(e,r(`speed`))/Cn.at(-1)),capacity:n.capacity+r(`capacity`),limit:n.limit+Tn[r(`limit`)]}}var kn={x:Et[0]*16,z:Et[1]*16,height:6.4,span:33};kn.z+1.76;var An=(e=1)=>[90,420,1200,3600,7200][e-1],jn=[{key:`powerPlant`,model:13,at:[-68.14,133],steps:[[1,14,1200,14,0,0],[1,15,2500,72,0,0],[3,31,5400,150,0,0],[8,46,32e3,380,0,0],[10,56,91e3,1800,0,0]]},{key:`waterPlant`,model:14,at:[-60,154],steps:[[2,18,1550,0,14,0],[2,19,3100,0,48,0],[4,41,9e3,0,150,0],[5,43,18e3,0,340,12],[7,48,23500,0,1200,12]]}].map(({steps:e,...t},n)=>({...t,hub:n+1,steps:e.map(([e,t,n,...r],i)=>({id:e,level:t,cost:n,supply:r.slice(0,2),rank:i+1,duration:An(i+1)}))})),Mn=new Map(jn.flatMap(e=>e.steps.map(t=>[t.id,e]))),Nn=e=>Mn.get(e),Pn={second:450,annex:[0,2100,3600]},Fn=[`fountainPark`,`grovePark`,`sunPark`],In={model:17,level:b.lab1,price:1200,duration:35,id:-1},Ln=[In,{level:19,price:1400,duration:90,parts:sn(`lab`,2)},{level:29,price:4700,duration:420,parts:sn(`lab`,3)},{level:37,price:14e3,duration:1200,parts:sn(`lab`,4)},{level:47,price:32e3,duration:3600,parts:sn(`lab`,5)}],Rn=[{key:`process`,icon:`chart`,levels:[12,20,32,45],costs:[240,1500,6500,2e4]},{key:`powerTech`,icon:`B7`,levels:[12,17,20,24],costs:[180,520,1100,2100]},{key:`sensing`,icon:`E2`,levels:[12,18,23,30],costs:[200,680,1800,4200]},{key:`motionTech`,icon:`G1`,levels:[14,21,27,33],costs:[320,1200,3400,7400]},{key:`chipTech`,icon:`K1`,levels:[36,40,45,50],costs:[8e3,14e3,22e3,34e3]}],zn=[15,90,540,2160],Bn=[45,270,1080,4320],Vn=[{pace:2,discount:0},{pace:2,discount:2},{pace:4,discount:2},{pace:4,discount:4}],Hn=[null,[[0,1,2],[16,20,24,26]],[[3,4],[16,21,26,32]],[[5,6,7],[18,25,31,36]],[[8,9,10,11],[41,45,50,55]]],Un={4:`N1`,5:`N2 N5`,6:`O1 O2 O3 O4`,7:`O5 O6 O7 O8 O9`,8:`M1`,9:`M2 M3`,10:`M4 M5 M6 P1`,11:`M7 P2 P3`,13:`N3`,14:`N4`,16:`N6`,17:`N7 P4 P5`,18:`N8 M8 P6 P7`,19:`N9 M9 P8 P9`},Wn=Rn.flatMap(({levels:e,costs:t},n)=>e.map((e,r)=>{let i=Hn[n],a=Un[n*4+r]?.split(` `)??[],o=n?_.filter(e=>a.includes(e.id)||i[0].includes(e.industry)&&e.level>=i[1][r]&&e.level<(i[1][r+1]??1/0)):[];return{id:n*4+r,field:n,tier:r,level:e,cost:t[r],seconds:(n===4?Bn:zn)[r]*60,recipes:o,...n?{pace:0,discount:0}:Vn[r]}})),Gn=[[16,180,15],[20,520,60],[25,1100,150],[30,2100,300],[36,4200,540],[41,6500,720],[45,1e4,960],[50,15e3,1440],[55,21e3,2160],[60,3e4,2880]],Kn=new Map;for(let e of Wn)for(let t of e.recipes){let[,n,r]=Gn.findLast(([e])=>e<=t.level);Kn.set(t.id,{...e,family:t.family,recipe:t.id,recipes:[t],level:Math.max(e.level,t.level-4),cost:n,seconds:r*60})}var qn=e=>Kn.get(e),Jn=ze.map((e,t)=>{let n=Math.max(In.level,{5:17,7:31,10:43,22:20}[t]??b[`plant`+t]),r={id:Wn.length+t,family:t,specialty:!0,field:1,tier:0,level:n,cost:Math.max(200,Math.ceil(e/200)*20),seconds:(n<20?15:n<30?45:n<40?90:n<50?180:360)*60,pace:2,recipes:[]};return[...Ie(t).map(e=>qn(e.id)).filter(Boolean),r]}),Yn=e=>Jn[e],Xn={id:1e3,field:0,tier:0,level:_n.level,stage:2,cost:1200,seconds:900,recipes:[]},Zn=[5,20,60,120],Qn=jn.flatMap(({hub:e,steps:t})=>t.slice(1).map(({rank:t,cost:n,level:r},i)=>({id:1001+(e-1)*4+i,utility:e,rank:t,field:0,tier:i,stage:1,level:Math.max(In.level,t===3?Math.min(30,r-2):r-2),cost:Math.round(n/10),seconds:Zn[i]*60,recipes:[]}))),$n=[`speed`,`capacity`,`limit`],er=[{level:22,stage:2,cost:1e3,seconds:600},{level:29,stage:2,cost:4e3,seconds:1500},{level:38,stage:3,cost:12e3,seconds:2700}],tr=$n.flatMap((e,t)=>er.map((n,r)=>({...n,id:1009+t*3+r,droneStat:e,rank:r+1,field:0,tier:r,recipes:[]}))),nr=e=>e.xp>=100,rr=new Set(_.filter(e=>e.inputs.length).map(e=>e.id)),ir=new Set(_.filter(e=>qn(e.id)).map(e=>e.id)),ar=(e,t)=>{let n=0;for(let r in e.produced)(!t||t.has(r))&&(n+=e.produced[r]);return n},or=[13,19,25,30,40],sr=[25,44,63,65,80],C=(e,t,n,r,i,a,o=or)=>({key:e,icon:t,title:n.split(`|`),description:r.split(`|`),read:i,targets:a,cash:o}),cr=[C(`make`,`factory`,`풀가동|Full Steam|フル稼働|全速生产`,`제품 생산 수|Items produced|製品の生産数|生产件数`,e=>ar(e),[10,30,60,100,150,160,165,170,175,180]),C(`assembly`,`A2`,`조립의 달인|Assembly Pro|組立の達人|组装大师`,`재료를 쓰는 제품 생산|Items made with inputs|材料を使う製品の生産数|使用材料的产品件数`,e=>ar(e,rr),[5,10,25,50,75,80,85,90]),C(`pickup`,`box`,`창고 전문가|Stock Master|倉庫の達人|仓储专家`,`창고 입고 횟수|Warehouse drop-offs|倉庫への入庫回数|仓库入库次数`,e=>e.missions.pickups,[10,25,50,100,150,155,160,170]),C(`orders`,`truck`,`단골 확보|Order Pro|受注の達人|订单达人`,`납품 완료 건수|Orders fulfilled|納品完了件数|完成订单数`,e=>e.missions.deliveries,[3,8,15,25,30]),C(`volume`,`truckBlue`,`물류의 달인|Haul Hero|物流の達人|物流大师`,`납품한 제품 수|Items delivered|納品した製品の数|已交付产品件数`,e=>e.market.volume,[5,20,40,70,100,105,110]),C(`sales`,`coin`,`매출 신기록|Big Seller|売上記録|销售新高`,`매출 ($)|Sales ($)|売上 ($)|销售额 ($)`,e=>e.revenue,[500,5e3,25e3,6e4,1e5]),C(`xp`,`star`,`성장의 발자취|Milestones|成長の軌跡|成长足迹`,`경험치 획득|XP earned|獲得経験値|获得经验值`,e=>e.xp,[100,500,2e3,6e3,1e4,10500,11e3]),C(`tech`,`labFlask`,`기술 혁신|Innovator|技術革新|技术创新`,`연구로 열린 제품 생산|Research items made|研究で解放した製品の生産数|生产研究解锁的产品`,e=>ar(e,ir),[3,8,15,25,40],sr),C(`rail`,`railPhase3`,`대륙 횡단|Rail Express|大陸横断|横贯大陆`,`철도 주문 납품|Rail orders fulfilled|鉄道の納品件数|完成铁路订单数`,e=>e.market.exports[0],[1,2,3,4,5],sr),C(`port`,`portPhase3`,`바닷길 개척|Sea Trader|航路開拓|开拓航线`,`항만 주문 납품|Port orders fulfilled|港の納品件数|完成港口订单数`,e=>e.market.exports[1],[1,2,3,4,5],sr),C(`air`,`airportPhase3`,`하늘길 개척|Sky Trader|空路開拓|开拓空路`,`공항 주문 납품|Air orders fulfilled|空港の納品件数|完成空运订单数`,e=>e.market.exports[2],[1,2,3,4,5],sr),C(`premium`,`medal`,`특급 계약|Top Contracts|特別契約|特级合同`,`VIP·대형 계약 납품|VIP or large contracts|VIP・大型契約の納品|VIP或大型合同交付`,e=>e.market.vipPaid,[1,3,6,10,15],sr)],lr=new Map(cr.map(e=>[e.key,e]));function ur(e,t,n=e.targets.length-1){let r=e.read(t)+(t.achievementCarry[e.key]??0),i=0;for(;i<n&&r>=e.targets[i];)r-=e.targets[i++];let a=e.targets[i];return{level:i+Math.floor(r/a),value:r%a,target:a}}function dr(e,t,n=1){nr(e)&&n>0&&ur(lr.get(t),e).value<n&&e.routines.record(e,`achievement`)}function fr(e,t){dr(e,`make`),rr.has(t)&&dr(e,`assembly`),ir.has(t)&&dr(e,`tech`)}function pr(e,t,n,r,i,a){return{id:e,title:t,opening:n,ending:r,bit:i,gems:a,open:t=>!!t.land?.unlocked&&t.level>=d(e,t),started:t=>!!t.landmarkWork?.[e],achieved:t=>t.landmarks?.includes(e)}}var mr=[pr(`wheel`,`firstLandmark`,`SW.1`,`SW.5`,1,2),pr(`hotel`,`hotelLandmark`,`SH.1`,`SH.4`,2,3),pr(`akarenga`,`akarengaLandmark`,`SA.1`,`SA.4`,4,4),pr(`resort`,`resortLandmark`,`SL.1`,`SL.4`,8,5),pr(`tradeCenter`,`tradeCenterLandmark`,`ST.1`,`ST.4`,16,6)];mr.reduce((e,t)=>e|t.bit,0);function hr(e,t,n,r=!1){let i=n?mr.findIndex(e=>e.id===n):-1,a,o,s;for(let n=0;n<mr.length;n++){let c=mr[n];if(t!==void 0&&t!==c.id)continue;let l=e.sideMissions?.[c.id];if(l===`done`||!c.open(e))continue;let u=c.id===`akarenga`?e.narrative?.seen.includes(c.opening):c.started(e.land),d=c.achieved(e.land)?`complete`:l===`active`||u?`active`:`intro`;if(r&&d!==`active`)continue;let{id:f,title:ee,opening:p,ending:m,gems:te}=c,ne={id:f,title:ee,stage:d,opening:p,ending:m,gems:te};if(d===`complete`)return ne;d===`intro`?a??=ne:n>i?s??=ne:o??=ne}return a??s??o??null}var gr=[[`xp`,`star`,200],[`make`,`A2`,100],[`play`,`clock`,30],[`orders`,`truck`,20],[`vip`,`truckBlue`,3],[`sales`,`coin`,5e3],[`post`,`cap`,1],[`rail`,`TrainFront`,1],[`achievement`,`medal`,1],[`boost`,`truckBlue`,3]].map(([e,t,n])=>({key:e,icon:t,target:n})),_r={regular:10,boost:20,mixed:30,vip:40,rail:50,air:100,final:100,port:50},vr=Object.freeze(`KR US JP CN GB CA AU NZ SG DE FR IT ES BR IN ID VN TH TW HK PH MY MX NL SE CH PL TR SA AE ZA AR AD AF AG AI AL AM AO AQ AS AT AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BS BT BV BW BY BZ CC CD CF CG CI CK CL CM CO CR CU CV CW CX CY CZ DJ DK DM DO DZ EC EE EG EH ER ET FI FJ FK FM FO GA GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HM HN HR HT HU IE IL IM IO IQ IR IS JE JM JO KE KG KH KI KM KN KP KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MZ NA NC NE NF NG NI NO NP NR NU OM PA PE PF PG PK PM PN PR PS PT PW PY QA RE RO RS RU RW SB SC SD SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TJ TK TL TM TN TO TT TV TZ UA UG UM UY UZ VA VC VE VG VI VU WF WS XK YE YT ZM ZW`.split(` `));new Set(vr);var yr=Object.freeze({hair:4,eyes:5,skin:6,tint:6,glasses:3,face:4,sex:2}),br=Object.values(yr).reduce((e,t)=>e*t,1),xr=Object.freeze({...yr,face:9,glasses:6}),Sr=br*4,Cr={hair:yr.hair,eyes:yr.eyes,skin:yr.skin,tint:yr.tint,glasses:xr.glasses};Sr+Object.values(Cr).reduce((e,t)=>e*t,1),[...{face:[0,1,2,3,4,5,6,7],hair:[0,1,2,3],skin:[1,0,3,4,5],tint:[0,1,2,3,4],eyes:[0,1,2,3,4]}.face.slice(0,-1)];var wr=e=>Number.isSafeInteger(e)&&e>=0;function Tr(e,t,n){let r=e.store.parts;if(!t||!Array.isArray(r)||r.length!==Yt.length||!Yt.every((e,t)=>wr(r[t]))||![e.money,e.gems,e.spent,e.spent+t.cost].every(wr))return null;let i=t.parts.reduce((e,t,n)=>e+Math.max(0,t-r[n])*Qt(n),0);return i?{gems:i,cost:t.cost,eligible:!e.protectingBuild&&n,affordable:e.canSpend(t.cost)&&e.gems>=i}:null}function Er(e,t,n,r,i){let a=t.upgradeGemQuote(e);if(n!==t.stage||!a?.eligible||!a.affordable||r!==a.gems)return!1;let o=t===e.store,s=o?t.expansion:t.upgrade,{money:c,spent:l,gems:u}=e,d=e.store.parts,f=!1;try{return e.store.parts=d.map((e,t)=>Math.max(e,s.parts[t]??0)),(o?t.expand(e):t.improve(e))?(e.gems-=r,f=i===void 0||i()===!0):!1}finally{f||(e.money=c,e.spent=l,e.gems=u,e.store.parts=d,o?t.building=0:(t.construction=0,t.improving=!1))}}var w=Object.freeze({applicants:3,level:ft,price:500,duration:20,model:16,posting:5,postInterval:3600,makeover:5}),Dr=[[ft,5,w.price,w.duration],[11,10,950,180],[21,18,3500,900],[30,30,14e3,3600],[49,50,52e3,9e3]].map(([e,t,n,r],i)=>({stage:i+1,level:e,seats:t,cost:n,duration:r,parts:sn(`hq`,i+1)})),Or=[`pace`,`thrift`,`sales`,`mentor`,`thrift`];function kr(e){let t=e%Or.length,n=Or[t],r=[19,13,10,23,20][t]+e*7%6;return e>=60?{skill:n,value:r}:{skill:n,family:Math.floor(e/5),value:Math.round(r*.6),special:[43,29,17,52,41][t]+e*3%5}}var Ar=[{skill:`pace`,value:25},{skill:`thrift`,value:20},{skill:`sales`,value:15},{skill:`mentor`,value:35},{skill:`pace`,value:12,family:0,special:50},{skill:`thrift`,value:10,family:1,special:35},{skill:`mentor`,value:20,family:2,special:65},{skill:`thrift`,value:40},{skill:`pace`,value:30},...Array.from({length:92},(e,t)=>kr(t))];function jr(e,t){let n=Ar[e],r=e=>Math.round(e*Vr[t].power/100);return{value:r(n.value),family:n.family,special:n.special?r(n.special):void 0}}var Mr=4,Nr=[2,5,9,14,20],Pr=(e,t)=>t===`pace`?Nr[e]:2*(e+1),Fr=Nr[Mr]+2+4,Ir=[4,5,6,27,33,34,40,46,52,58,59,65];function Lr(e,t,n,r=2){let i=t>=3?Ir.indexOf(e):-1;return i<0?{value:n}:{value:n,family:i,special:n+(t===3?r:4)}}function Rr(e,t){let n=Br[e].skill;return Lr(e,t,(n===`pace`||n===`mentor`?[3,4,5,6,8]:[2,3,4,5,6])[t],3)}function zr(e,t){let n=Br[e].skill;return Lr(e,t,(n===`pace`||n===`mentor`?[5,6,7,9,11]:[4,5,6,8,9])[t],3)}var Br=[...Ar.map(({skill:e},t)=>({role:`manager`,skill:e,value:t===8?Fr:Pr(0,e)}))],Vr=[{name:`B`,weight:600,cost:100,power:100},{name:`A`,weight:300,cost:200,power:120},{name:`S`,weight:83,cost:400,power:140},{name:`SS`,weight:15,cost:700,power:165},{name:`SSS`,weight:2,cost:1e3,power:200}],Hr=Vr.reduce((e,t)=>e+t.weight,0),Ur=e=>100*e.weight/Hr+`%`,Wr=e=>Math.ceil(Vr[e].cost/4);function T(e,t=0,n=0){let r=Br[e];return e===8?r:{...r,...Lr(e,t,Pr(t,r.skill)+(e===0&&t===4?2:n)),cost:Vr[t].cost}}var Gr=[1,3,5],Kr=[10,20,40,60,80];gr.findIndex(e=>e.key===`achievement`);var qr=[{box:0,count:1},{ticket:0},{ticket:1},{ticket:2},{box:1,count:1}],Jr=1800,Yr=[{cash:300},{box:0},{ticket:0},{ticket:1},{box:1},{ticket:2},{box:2}],Xr=e=>Math.round(e)*10,Zr=(e,t,n=0)=>({id:e,tab:`cashTab`,price:t,bonusPercent:n,cash:t*500*(100+n)/100}),Qr=(e,t,n)=>t.map((t,r)=>({id:r?e+(r+1):e,family:e,tier:r,tab:`bundles`,once:!0,usd:t,...n(2*Xr(t))})),$r=[...Qr(`builderPack`,[1.99,3.99,5.99,9.99],e=>{let t=Zt();return{parts:t.fill(e/+t.length)}}),...Qr(`growthPack`,[3.99,5.99,7.99,9.99],e=>{let t=e*3/8*500;return{gems:e-t/500,cash:t}})],ei=72e5,ti={id:`levelDeal`,tab:`timeDeals`,once:!0,usd:1.99,staff:`manager`,skill:`pace`,grade:4,cash:5e3},ni=h,ri=[{id:`pouch`,tab:`gems`,usd:.99,gems:10},{id:`chest`,tab:`gems`,usd:4.99,gems:60,bonusPercent:20},{id:`vault`,tab:`gems`,usd:9.99,gems:150,bonusPercent:50},Zr(`coins`,2),Zr(`funds`,10,20),Zr(`capitalPack`,20,50),...$r,{id:`starPack`,tab:`bundles`,once:!0,usd:9.99,staff:`manager`,grade:4,talent:2,gems:200},ti],ii={id:`levelPass`,usd:8.99,once:!0},ai={id:`monthlyPass`,usd:8.99};[...ri];var oi=[10,25,60,150,350,700,1200,1600,2e3,2400],si=[25,40,75,125,250,450,700,1250,2e3,2960];function ci(e,t){let n=Zt(),r=[1,0,2,3,4],i=1+Math.floor((e-1)/20);n[r[(e-1+(t?2:0))%5]]=i;let a=t?si:oi;return{cash:a[Math.floor((e-1)/10)]??a.at(-1),parts:n}}var li=(e,t)=>[{cash:e},{cash:t}],ui=(e,t)=>[{gems:e},{gems:t}],di=(e,t)=>[{parts:Zt().fill(e)},{parts:Zt().fill(t)}],fi=(e,t)=>[{speedTickets:e},{speedTickets:t}],pi=(e,t,n)=>[{ticket:e,count:t},{ticket:e,count:n}],mi=[li(300,2500),pi(0,1,2),di(1,6),fi(1,2),ui(2,10),li(500,5e3),pi(1,1,2),di(1,6),fi(1,2),ui(3,15),li(750,8750),pi(2,1,2),di(2,6),fi(1,3),ui(4,20),li(1e3,17500),pi(0,1,3),di(2,6),pi(1,1,3),ui(5,25),li(1500,3e4),pi(2,1,3),di(3,6),fi(1,3),ui(6,30)],hi=Array.from({length:mi.length*2},()=>[]),gi=mi.map(()=>[[],[]]);mi.forEach(([e,t],n)=>{let r=(n+1)*2,i=(e,t,r)=>{hi[t-1][e]=r,gi[n][e].push(t)},a=(e,t)=>{let n=e=>{if(t.parts)return{parts:t.parts.map(t=>e(t/2))};if(t.ticket!=null)return{ticket:t.ticket,count:e(t.count/2)};let[n]=Object.keys(t);return{[n]:e(t[n]/2)}};i(e,r-1,n(Math.floor)),i(e,r,n(Math.ceil))};if(a(1,t),e.parts)for(let[t,n]of[[3,[0,1]],[1,[2,3]],[0,[4]]])i(0,r-t,{parts:e.parts.map((e,t)=>n.includes(t)?e:0)});else e.gems?(e.gems>2&&i(0,r-3,{gems:1}),a(0,{gems:e.gems>2?e.gems-1:e.gems})):e.cash?(r===12&&i(0,7,{cash:100}),a(0,{cash:e.cash-(r===12?100:0)})):i(0,r,e)});function _i(e,t,n=1){if(t!==0&&t!==1)return;let r=hi[e-1]?.[t];if(r)return e===hi.length?{...r,decor:(u[n]??u.default)[t]}:r.parts?{parts:[...r.parts]}:{...r}}function vi(e,t,n,r=0,i=0,a=[]){let o=n.reduce((e,t)=>e+t,0),s=Math.max(...ri.filter(e=>e.tab===`cashTab`&&!e.once).map(e=>e.cash/e.price)),c=Math.max(...ri.filter(e=>e.tab===`gems`&&!e.once).map(e=>e.gems/e.usd)),l=a.reduce((e,t)=>e+t,0),u=r+o*1+t/s+i*5*ct/lt+l*Jr/600,d=u/c;return{count:o,gemValue:u,usdValue:d,percent:Math.floor(d*100/(e*50))*50}}function yi(){let e=Zt(),t=0;for(let n=1;n<=ni.length;n++){let r=ci(n,1);t+=r.cash,r.parts.forEach((t,n)=>e[n]+=t)}return{cash:t,parts:e,...vi(ii.usd,t,e)}}function bi(){let e=Zt(),t=[0,0,0],n=0,r=0,i=0;for(let a=1;a<=hi.length;a++){let o=_i(a,1);n+=o.cash??0,r+=o.gems??0,i+=o.speedTickets??0,o.parts?.forEach((t,n)=>e[n]+=t),o.ticket!=null&&(t[o.ticket]+=o.count)}return{cash:n,parts:e,gems:r,speedTickets:i,tickets:t,...vi(ai.usd,n,e,r,i,t)}}function xi({id:e,cash:t=0,parts:n=[],gems:r=0,usd:i}){let a=n.reduce((e,t)=>e+t,0),o=(e===ti.id?ri.find(e=>e.id===`starPack`).gems-ri.find(e=>e.id===`vault`).gems:0)+r+n.reduce((e,t,n)=>e+t*Qt(n),0)+t/500,s=Math.floor(o*100/Xr(i));return{count:a,gemValue:o,usdValue:o/10,percent:s}}var Si=[[`구리선 릴`,`톱날 지붕의 배선 작업장`,`구리색 수직 기둥과 계단식 상부`,0xe96930,0xffac4a,`pier`,`saw`,[0,1,3,6,10]],[`번개`,`배터리 조립동과 태양광 지붕`,`전력 코어를 따라 올라가는 두 높이의 건물`,1611877,8510050,`split`,`solar`,[0,1,3,7,11]],[`송풍 날개`,`둥근 채광 지붕의 가전 조립동`,`곡면 유리와 흰색 수평 띠`,1086644,4380633,`curve`,`vault`,[0,1,3,5,9]],[`기판 회로`,`금빛 회로 지붕과 유리 채광실을 갖춘 기판 공장`,`녹색 기판을 겹친 듯한 층과 금색 수직 이음부`,34668,0xffc44e,`laminate`,`circuit`,[0,1,4,7,11]],[`렌즈`,`광학 검사실과 둥근 측정실`,`모서리를 깎은 팔각형 연구동`,3561389,7519487,`lens`,`lab`,[0,2,4,7,12]],[`집`,`지붕에 정원을 둔 실증동`,`정원이 교차하는 테라스`,1480585,6871212,`garden`,`garden`,[0,1,3,6,10]],[`회전자`,`수평 원통 시험실이 붙은 구동 장치 조립동`,`계단형 중량 조립동과 시험실 세 개, 황금색 천장 크레인`,0xbd5035,0xff8751,`drive`,`gantry`,[0,1,3,5,9]],[`집게`,`로봇 팔 시험장을 감싼 두 시험동`,`시험장 위로 두 시험동을 잇는 트러스 연결교`,2516668,4636159,`robot`,`truss`,[0,2,4,7,12]],[`원판`,`원통 공정탑이 있는 웨이퍼 소재 공장`,`높이가 다른 공정탑 세 개와 배관 연결교`,2592431,7722991,`wafer`,`reactors`,[0,1,3,6,10]],[`회로 패턴`,`공조 능선이 있는 밀폐형 클린룸`,`세 줄의 공조 설비와 독립 유틸리티 타워`,4085412,7774207,`clean`,`ducts`,[0,1,4,7,11]],[`칩`,`깊은 검사실과 흰 차광판이 있는 조립동`,`엇갈려 쌓인 검사 모듈과 세 단의 검사 베이`,32390,4511687,`chip`,`canopy`,[0,2,4,7,12]],[`입체 조립 셀`,`낮고 넓은 첨단 장비 조립홀`,`경사 지지대 위의 엔지니어링동과 대형 인양 장치`,2246525,4377087,`equipment`,`cantilever`,[0,2,5,9,14]],[`상자`,`남쪽 출하구와 동쪽 입고구를 분리한 창고`,`입고구와 출하구 각 5개, 옥상에 드론 입구 4개를 갖춘 고층 물류센터`,0xe39922,0xffc143,`depot`,`solar`,Array.from({length:11},(e,t)=>t)],[`다층 디스플레이`,`청록색 유리 적층실과 세 줄의 채광창`,`청색과 민트색 유리 층을 포갠 디스플레이 타워`,1139860,5039333,`display`,`prism`,[0,2,4,7,11]],[`회전 압축기`,`황동 배관과 두 개의 압축기 시험대`,`기계실과 방열 리브를 갖춘 주황색 조립동`,9910581,0xffac38,`machinery`,`compressors`,[0,1,3,6,9]],[`드럼 세탁기`,`하얀 조립동과 원형 세척 시험실`,`원형 드럼과 청색 띠가 있는 가전 시험동`,2847162,9756671,`laundry`,`drum`,[0,2,4,6,10]],[`노트북`,`보랏빛 유리로 둘러싼 정전기 방지 조립실`,`금빛 접점이 옥상 운송층을 감싸는 전자기기 조립동`,5392044,0xc1a0ff,`digital`,`processor`,[0,2,5,8,12]]],Ci=e=>e>=12?e+9:e,wi=e=>e>=21?e-9:e,Ti=Si.map(([e,t,n,r,i,a,o,s],c)=>({family:c>12?Ci(c-1):c,symbol:e,start:t,sky:n,color:r,edge:i,form:a,roof:o,levels:s}));for(let[e,[t,n,r,i,a]]of[[`monitor`,3562138,8188646,8.8,6.6],[`spool`,9325613,0xffb354,9.1,7.1],[`battery`,2520400,0xc8e957,9.5,7.3],[`air`,1670296,9365227,8.9,7.3],[`circuit`,2323040,0xffcf63,8.4,7],[`rack`,2770816,8117503,9.2,6.8],[`sensor`,4937122,0xb6a5ff,8.2,7.6],[`optic`,2641785,7528695,8.9,7.2],[`garden`,3966038,0xbee678,9.6,7.5],[`home`,0xb25a44,0xffc29c,8.6,6.6],[`motor`,9127738,0xff9960,8.9,7.5],[`loading`,9859886,0xffd05a,9.8,7.4],[`gantry`,4086132,0xffbe58,9.6,7.5],[`wafer`,3630985,0xa3d8ef,9.2,7.7],[`wafer`,6444691,0xcdaaff,8.5,7.3],[`rack`,3167345,5828023,8.8,7.1],[`optic`,5203616,0xc4e7ff,9.4,7.6],[`gantry`,3299446,7990751,9.5,7],[`monitor`,3365279,8571903,9.7,7],[`fold`,6965402,0xe4a7f3,9.2,7.3],[`motor`,5469520,0xdce978,9.5,7.2],[`circuit`,3426396,9754344,9.3,6.8],[`air`,8279174,0xeed0ab,9.4,7.6],[`display`,4547457,0xeaa172,8.8,7.3],[`rack`,5526164,0xbab1ff,9.1,7.4],[`fold`,4275577,0xff7bc2,9.3,7.3]].entries()){let o=me[e+16],s=Ci(e+16),c=o.names[0],l=[[0,1,2,3,5],[0,2,3,5,7],[0,1,3,4,6],[0,1,2,4,5],[0,2,4,5,7],[0,1,3,4,5]][e%6];Ti.push({family:s,symbol:c,start:c,sky:c,color:n,edge:r,roof:t,form:`specialist`,specialist:e+16,width:i,depth:a,levels:l})}var Ei=Object.fromEntries(Ti.map(e=>[e.family,e])),Di=(e,t=1)=>e===13&&t===0?`b13-0`:`b`+e+(t>1&&(e<=17||e>=21)?`-`+t:``),E=[{key:`portOre0`,island:`portIsland0`,art:`neodymium`,level:30,cost:180,qty:6,duration:1800,uses:[`H1`,`G8`,`G7`,`G5`]},{key:`portOre1`,island:`portIsland1`,art:`cobalt`,level:34,cost:240,qty:6,duration:2700,uses:[`H2`,`B8`,`H4`]},{key:`portOre2`,island:`portIsland2`,art:`quartz`,level:40,cost:360,qty:12,duration:3600,uses:[`I1`,`I2`,`I3`,`I4`,`I5`,`I6`,`I7`,`I8`]},{key:`portOre3`,island:`portIsland3`,art:`cerium`,level:43,cost:480,qty:12,duration:4500,uses:[`J1`,`J2`,`J3`,`J4`,`J5`,`J6`,`J7`,`J8`]}],Oi={cost:60,qty:6,duration:60},ki=[{level:34,cost:6e3},{level:40,cost:15e3}],Ai=new Map(E.flatMap((e,t)=>e.uses.map(e=>[e,t]))),ji=e=>Ai.get(e)??-1;En.map(({color:e})=>Mi(`#`+e.toString(16).padStart(6,`0`)));function Mi(e){return`data:image/svg+xml,`+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <defs>
    <linearGradient id="shell" x2=".25" y2="1">
      <stop stop-color="#fff"/><stop offset=".52" stop-color="#e5f6ff"/><stop offset="1" stop-color="#84a4c0"/>
    </linearGradient>
    <linearGradient id="paint" x2="0" y2="1">
      <stop stop-color="#fff" stop-opacity=".6"/><stop offset=".32" stop-color="#fff" stop-opacity="0"/>
      <stop offset="1" stop-color="#051c41" stop-opacity=".5"/>
    </linearGradient>
    <g id="rotor">
      <rect x="-8" y="-2" width="16" height="17" rx="6" fill="#253b51"/>
      <rect x="-7" y="1" width="14" height="9" rx="4" fill="${e}"/>
      <ellipse rx="20" ry="6" fill="#c0ecfc" fill-opacity=".65" stroke="#214463" stroke-width="2"/>
      <path fill="#1a3349" d="M-20 0Q-12-5 0-2 22-5 20 0 9 5 0 2-15 5-20 0Z"/>
      <ellipse cy="-2" rx="5" ry="4" fill="${e}" stroke="white"/>
    </g>
  </defs>
  <path d="M37 54 30 89H19M83 54 90 89H101M39 89H30M81 89H90M33 32 45 50H75L87 32" fill="none" stroke="#233c55" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
  <use href="#rotor" x="31" y="22"/><use href="#rotor" x="89" y="22"/>
  <path d="M38 69H82V96L60 105 38 96Z" fill="#c86b16" stroke="#764114" stroke-width="3" stroke-linejoin="round"/>
  <path d="M39 70 60 77V103L39 95Z" fill="#ffa627"/><path d="m46 73 7 2v25l-7-3z" fill="#ffe3a3"/>
  <path d="M32 45Q34 31 60 31T88 45L83 70Q60 81 37 70Z" fill="url(#shell)" stroke="#234368" stroke-width="3"/>
  <path d="M19 54 45 64H75L101 54" stroke="#214764" stroke-width="12" stroke-linejoin="round" fill="none"/>
  <path d="M19 52 45 62H75L101 52" stroke="url(#shell)" stroke-width="8" stroke-linejoin="round" fill="none"/>
  <defs><path id="body" d="M30 44Q33 30 60 30T90 44L85 63Q60 76 35 63Z"/></defs>
  <use href="#body" fill="${e}" stroke="#192f4c" stroke-width="2"/>
  <use href="#body" fill="url(#paint)"/>
  <path d="M43 38Q60 32 77 38" stroke="#fff" stroke-width="3" fill="none" opacity=".86"/>
  <rect x="44" y="50" width="32" height="16" rx="7" fill="#173450" stroke="#a4e6ff" stroke-width="2"/>
  <circle cx="60" cy="58" r="6" fill="#04759f"/><circle cx="59" cy="56" r="3" fill="#90ffff"/>
  <use href="#rotor" x="21" y="43"/><use href="#rotor" x="99" y="43"/>
</svg>`)}var Ni=`<svg class="stepTriangle" aria-hidden="true" viewBox="0 0 16 20" fill="currentColor"><path d="M2 2L14 10L2 18Z"/></svg>`,Pi=`*{box-sizing:border-box}body{color:#19344a;word-break:keep-all;background:#f5f7f6;grid-template-columns:248px minmax(0,1fr);margin:0;font:16px/1.65 Malgun Gothic,system-ui,sans-serif;display:grid}a{color:#067576;font-weight:700;text-decoration:none}img{object-fit:contain;vertical-align:middle;max-width:100%}aside{background:#122e44;height:100vh;padding:24px 14px 36px;position:sticky;top:0;overflow:auto}aside a{color:#dae8f0;border-radius:12px;align-items:center;gap:10px;padding:9px 12px;display:flex}aside>a{color:#fff;letter-spacing:-.6px;padding:0 4px;font-size:20px}aside input{color:#fff;background:#22445c;border:1px solid #436075;width:100%;margin:22px 0 12px;padding:12px}input{font:inherit;border:1px solid #bbd1cf;border-radius:10px;width:90px;padding:6px 10px}input::placeholder{color:#ccdde8}nav{gap:3px;display:grid}.active{color:#fff;background:#116b6c}main{width:min(100%,1080px);margin:0 auto auto;padding:44px clamp(18px,4vw,58px) 90px}header{color:#087877;letter-spacing:1.2px;font-size:12px;font-weight:700}h1,h2,strong{letter-spacing:-.05em;line-height:1.3}h1{margin:6px 0 23px;font-size:34px}h2{margin:0 0 15px;font-size:22px}section{margin-top:34px}p,li{color:#455e70;margin:10px 0;line-height:1.8}li{margin:14px 0}.hero{color:#fff;background:linear-gradient(122deg,#123c51,#086968);border-radius:24px;justify-content:space-between;align-items:center;gap:12px;padding:26px clamp(20px,3vw,42px);display:flex}.hero>img{filter:drop-shadow(0 10px 6px #06282c55);max-width:38%;height:auto}.hero p{color:#e1f8f2}.hero a{color:#83f1d6}.missionLinks{border-top:1px solid #dce4e5;flex-wrap:wrap;justify-content:space-between;gap:12px;margin-top:28px;padding-top:15px;display:flex}.hero .pill a{color:inherit}.hero strong{margin:6px 0;font-size:clamp(23px,3vw,36px);display:block}.pill{color:#ffdf99;background:#082c3a66;border:1px solid #ffffff45;border-radius:22px;margin:4px 2px 0 0;padding:4px 11px;font-size:14px;font-weight:700;display:inline-block}.grid{grid-template-columns:repeat(auto-fit,minmax(min(100%,255px),1fr));gap:12px;display:grid}.grid a,.road,.table{background:#fff;border:1px solid #dce4e5;border-radius:16px;box-shadow:0 3px #243b5007}.grid a{color:#163b52;align-items:center;gap:14px;padding:16px;display:flex}.grid b{font-size:17px;display:block}.dialogue{background:#fff;border:1px solid #dce4e5;border-radius:16px;margin-bottom:20px;padding:6px clamp(14px,3vw,24px)}.dialogue p{color:#19344a;overflow-wrap:anywhere;grid-template-columns:4em 1fr;gap:12px;display:grid}.dialogue b{color:#116b6c}small{color:#547081;font-size:14px;font-weight:500}.road{justify-content:space-evenly;align-items:center;gap:2px;margin:12px 0;padding:14px 4px;display:flex}.road a{text-align:center;flex:1;justify-items:center;display:grid}.road i{color:#e1a044;font-size:22px}.stepTriangle{vertical-align:-.13em;width:.72em;height:.9em}.table{margin:15px 0;overflow:auto}table{border-collapse:collapse;text-align:left;width:100%;font-size:15px}th,td{white-space:nowrap;border-bottom:1px solid #e8eeee;padding:12px 17px}th{color:#3b6364;background:#e4eeed}td:last-child{white-space:normal;min-width:115px}tr:last-child td{border:none}.note{color:#115651;background:#def1e9;border-radius:14px;padding:15px 20px}a:focus-visible,input:focus-visible{outline:3px solid #e6ab52}a:active{opacity:.72}@media (max-width:840px){body{display:block}aside{grid-template-columns:1fr 1fr;align-items:center;gap:10px;height:auto;padding:12px;display:grid;position:static}aside>a{gap:6px;font-size:16px}aside>a img{width:31px;height:31px}aside input{min-width:0;margin:0;padding:8px;font-size:16px}nav{grid-column:1/-1;display:flex;overflow:auto}nav a{flex:none;padding:7px;font-size:14px}main{padding-top:23px}.hero{gap:3px;padding:18px}.hero p{font-size:14px}.hero>img{max-width:29%}h1{font-size:28px}h2{font-size:20px}.road a{font-size:13px}.road img{width:44px;height:44px}.road i{font-size:14px}.pill{padding:4px 8px;font-size:12px}th,td{padding:10px;font-size:14px}.grid a{padding:12px}section{margin-top:28px}}.panorama,.evolution figure{margin:0}.panorama img{border-radius:18px;width:100%;height:auto;display:block}figcaption{text-align:center;color:#557184;margin:8px 0;font-size:14px;font-weight:600}.sightGallery{grid-template-columns:repeat(auto-fit,minmax(min(100%,136px),1fr));gap:10px;display:grid}.sightGallery figure{background:linear-gradient(#e2f5fc,#f7fcfd 62%,#fff8e6);border:1px solid #c8ded7;border-radius:16px;margin:0;padding:10px 4px 0}.sightGallery img{width:100%;max-width:160px;height:auto;margin:auto;display:block}.sightGallery figcaption{color:#1b4b56;line-height:1.5}.evolution{background:linear-gradient(#e2f5fc,#f7fcfd 73%,#e1efdb);border:1px solid #c8ded7;border-radius:18px;align-items:flex-end;padding:20px 8px 4px;display:flex;overflow-x:auto}.evolution figure{text-align:center;flex:1 0 105px}.evolution img{width:calc(var(--scale) * 100%);height:auto}details{margin:8px 0}summary{cursor:pointer;color:#195e60;background:#eaf5ef;border-radius:9px;padding:11px 15px;font-weight:700}details[open] summary{margin-bottom:8px}.evolution figcaption{color:#1b4b56}.dialogue .actingNote{overflow-wrap:anywhere;margin:-.4em 0 .9em;padding-left:calc(4em + 12px)}.actingNote summary{width:-moz-fit-content;width:fit-content;padding:5px 10px;font-size:.87em;display:list-item}.actingNote[open]{background:#f4f9f7;border-radius:12px;padding:10px 14px}.actingNote[open] p{margin:.5em 0;font-size:.94em}@media (max-width:580px){.dialogue .actingNote[open]{padding:8px}.actingNote[open] p{grid-template-columns:1fr;gap:2px}}`,Fi={panel:`패널 소재|Panel kit|パネル素材|面板材料`,speaker:`음향 부품|Audio kit|音響部品|音响组件`,thermal:`배관·핀|Tubes & fins|配管とフィン|管路与翅片`,appliance:`가전 부품|Fittings|家電部品|家电配件`,device:`기기 부품|Device kit|機器部品|设备配件`,wire:`구리·피복|Copper & PVC|銅・被覆材|铜与绝缘料`,usb:`접점·외피|Contacts|端子・外装|触点和外壳`,strip:`콘센트 부품|Outlets|差込口部品|插座组件`,coil:`절연 구리선|Magnet wire|巻線材|漆包线`,led:`LED·기판|LEDs & PCB|LED・基板|LED与基板`,socket:`스위치 부품|Switch kit|接点部品|开关组件`,cord:`전력용 케이블|Mains cable|電源ケーブル|电力电缆`,charger:`충전 회로|Charge board|充電回路|充电电路`,cell:`배터리 셀|Cells|電池セル|电芯`,shell:`방열 부품|Heat sink|放熱部品|散热件`,lamp:`등기구 부품|Lamp kit|照明部材|灯具配件`,mist:`분무 부품|Mist unit|霧化部品|雾化组件`,fan:`팬·모터|Fan motor|ファン部品|风扇电机`,filter:`필터·팬|Filter & fan|フィルター|滤芯与风机`,body:`본체 부품|Body kit|筐体部品|机身组件`,pcb:`동박·절연판|Copper laminate|銅張積層板|覆铜板`,electronics:`전자 소자|Components|電子部品|电子元件`,board:`기판·소자|PCB kit|基板・素子|基板与元件`,sensor:`감지 소자|Sensing die|検出素子|感应元件`,optics:`광학 부품|Optics|光学部品|光学组件`,smart:`제어 부품|Controls|制御部品|控制元件`,motor:`자석·철심|Rotor kit|磁石・鉄心|磁铁和铁芯`,drive:`구동 부품|Drive kit|駆動部品|驱动组件`,robot:`기구 부품|Frame kit|機構部品|机械组件`,silicon:`실리콘 봉|Silicon ingot|シリコン棒|硅锭`,fab:`공정 소재|Fab supplies|工程材料|工艺材料`,chip:`포장 기판|Substrate|実装基板|封装基板`,machine:`장비 부품|Machine kit|装置部品|设备组件`},Ii={M1:[`panel`,`유리 기판, 액정과 편광판. 제어 보드와 배선을 붙여 가전용 표시창으로 만든다.`],M2:[`panel`,`도광판과 확산 필름, 반사판. LED 모듈과 전력 보드로 LCD 뒤를 고르게 비춘다.`],M3:[`panel`,`터치 유리, LCD 셀과 백라이트. USB 입력 회로와 밝기 자동 조절 기능을 결합한다.`],M4:[`panel`,`IPS 액정 셀, 박형 도광판과 영상 인터페이스. LED 모듈을 얇은 테두리에 넣는다.`],M5:[`panel`,`대형 액정 유리와 편광 필름, 타이밍 제어 칩. 백라이트는 완제품 조립 때 결합한다.`],M6:[`panel`,`유기 발광 소자와 터치 필름, 영상 수신 회로. 자체 발광 방식이라 백라이트가 필요 없다.`],M7:[`panel`,`소형 LED 배열과 확산 렌즈. 제어 칩으로 구역마다 광량을 바꾼다.`],M8:[`panel`,`대형 유기 발광 기판과 봉지재, 방열 시트. 영상 처리 칩으로 화소별 밝기를 보정한다.`],M9:[`panel`,`유연 기판과 초박막 유리, 터치 필름. 접힘 각도를 읽는 센서와 표시 회로를 통합한다.`],N1:[`speaker`,`진동판과 영구 자석, 보이스 코일. 전선을 단자에 연결한 뒤 진동을 검사한다.`],N2:[`motor`,`밀폐 용기와 압축 기구, 윤활유. 모터 권선과 구동 보드로 회전수를 조절한다.`],N3:[`motor`,`회전자와 고정자, 베어링. 회전각 센서와 구동 보드로 드럼 회전을 제어한다.`],N4:[`motor`,`임펠러와 방수 케이스, 축 씰. 소형 모터로 세척수를 순환시킨다.`],N5:[`thermal`,`구리관과 알루미늄 핀, 온도 감시 배선. 냉매와 공기 사이에서 열을 전달한다.`],N6:[`board`,`다층 기판과 프로세서 소켓, 메모리 슬롯. 제품에 맞춰 기판 크기와 전원을 조정한다.`],N7:[`board`,`낸드 플래시와 고속 인터페이스, 저장장치 컨트롤러. 기록 오류를 검사한다.`],N8:[`board`,`모바일 프로세서와 메모리, 고밀도 기판. 통신 칩과 전력 칩을 실장한다.`],N9:[`board`,`그래픽 코어, 영상 메모리, 냉각 장치. AI 가속과 영상 출력 회로를 결합한다.`],O1:[`appliance`,`마그네트론, 차폐함과 회전판. 문이 열리면 가열이 정지하도록 스위치를 연결한다.`],O2:[`appliance`,`세탁조와 급배수 장치, 문 잠금장치. 모터와 제어 보드를 연결해 탈수 동작을 검사한다.`],O3:[`appliance`,`단열 캐비닛, 팽창 장치와 냉매. 냉각 회로를 연결하고 내부 온도를 표시한다.`],O4:[`appliance`,`세척조와 분사 노즐, 가열기. 펌프로 물을 순환시키고 문 열림을 감지한다.`],O5:[`appliance`,`실내기와 실외기 외장, 팽창 밸브, 냉매 배관. 송풍과 온도 제어를 시험한다.`],O6:[`appliance`,`건조 드럼과 필터, 응축수 통. 히트펌프로 습기를 제거하고 옷감 상태를 감지한다.`],O7:[`appliance`,`튜너와 TV 프로세서, 외장 프레임. LCD에 LED 백라이트를 장착하고 영상과 음향을 시험한다.`],O8:[`appliance`,`밀폐 용기와 독립 온도 센서, 단열 칸막이. 저장실마다 별도 숙성 온도를 설정한다.`],O9:[`appliance`,`TV 튜너, 전력 변환 모듈과 벽걸이 프레임. 자체 발광 패널에 영상과 음향 회로를 연결한다.`],P1:[`speaker`,`블루투스 안테나, 증폭기와 방진 인클로저. 충전과 무선 재생을 시험한다.`],P2:[`device`,`영상 입력 포트와 받침대. 대형 액정과 LED 백라이트를 결합해 화면을 보정한다.`],P3:[`device`,`태블릿 프로세서와 메모리, 얇은 외장. 터치 입력과 무선 연결을 검사한다.`],P4:[`device`,`CPU와 메모리, 저장장치, 규격 전원 어댑터와 케이스. 메인보드에 연결하고 냉각을 시험한다.`],P5:[`device`,`저전력 CPU와 메모리, 키보드와 힌지. 노트북 규격 메인보드에 SSD와 화면을 연결한다.`],P6:[`device`,`안테나와 진동 모듈, 보호 유리. 카메라와 OLED, 배터리를 연결해 통화와 촬영을 검사한다.`],P7:[`device`,`고속 영상 입력부와 방열 프레임. LCD와 구역별 밝기 조절 백라이트를 결합한다.`],P8:[`device`,`고성능 CPU와 메모리, 냉각기와 전원 어댑터. 그래픽 카드와 SSD를 장착해 부하를 시험한다.`],P9:[`device`,`정밀 힌지, 렌즈와 카메라 모듈, 분할 배터리 외장. 접고 펼 때 화면과 카메라가 정상인지 검사한다.`],A1:[`wire`,`구리 가닥과 절연 피복재. 기기 내부에 연결할 가는 전선을 뽑고 감는다.`],A2:[`usb`,`도금 접점, 절연체, 금속 덮개. 기판에 장착할 USB 소켓을 조립한다.`],A3:[`strip`,`콘센트 접점, 연결 금속판, 과부하 차단기, 외함. 플러그가 달린 AC 전원선을 연결한다.`],A4:[`coil`,`절연 구리선과 자성 시트. 평평하게 감아 충전 패드의 송신 코일을 만든다.`],A5:[`optics`,`고출력 LED 배열, 렌즈, 방열판. 검사 카메라와 동기화해 짧게 빛을 낸다.`],A6:[`led`,`LED 소자와 방열 기판. 탁상등과 가습기의 무드등, 식물 재배기의 조명에 쓰인다.`],A7:[`coil`,`절연 구리선, 권선 틀, 절연지. 모터의 고정자에 넣을 코일을 감는다.`],A9:[`pcb`,`절연판에 동박 회로를 새긴다. 기판 공장에서 전자 소자를 붙이기 전의 기본 기판이다.`],A8:[`socket`,`출력 접점과 케이스. 문 열림 신호에 맞춰 기기를 켜거나 끈다.`],B1:[`cord`,`AC 전력용 다심 케이블과 플러그 핀, 몰딩 수지. 내부 배선용 가는 전선과 규격이 다르다.`],B2:[`charger`,`저전압 직류로 바꾸는 충전 회로, 플러그와 외함. 내부 전선과 USB 출력 단자를 연결한다.`],B3:[`cell`,`충전지 셀, 보호 회로, 연결 금속판, 외함. 내부 전선으로 보호 회로와 출력부를 잇는다.`],B4:[`charger`,`충전 규격을 협상하는 제어 칩과 외함. 전력 변환은 자체 전력 보드가 맡는다.`],B5:[`shell`,`절연 케이스, 방열판, 단자대. 전력 보드와 제어 보드를 결선한다.`],B6:[`cell`,`충전지 셀과 충방전 보호 회로, 케이스. 스위치 보드로 잔량 표시를 켠다.`],B7:[`charger`,`무선 전력 제어 칩과 외함. 전력 보드가 송신 코일을 구동한다.`],B8:[`cell`,`축전지, 전환 스위치, 인버터 부품. 정전 시 전원 경로를 바꾼다.`],C1:[`lamp`,`정전류 구동 회로, 받침대, 관절과 갓. 전선으로 LED 모듈을 구동 회로에 잇는다.`],C2:[`mist`,`초음파 진동자, 구동 회로, 물통. USB 단자로 전원을 공급하고 LED 모듈로 무드등을 켠다.`],C3:[`fan`,`소형 팬 모터, 날개, 보호망. 배터리 팩으로 선풍기를 돌린다.`],C4:[`filter`,`필터, 송풍기, 공기 통로. 제어 보드로 풍량을 바꾼다.`],C5:[`body`,`흡입 모터, 집진통, 필터. 전력 보드가 배터리 전력을 조절한다.`],C6:[`fan`,`팬 모터와 날개, 덕트 프레임. 스위치 보드로 작동을 제어한다.`],C7:[`fan`,`모터, 날개, 회전 기구. 모터 구동 보드로 회전 속도를 바꾼다.`],C8:[`body`,`회전 패드, 감속 기어와 손잡이. 자체 소형 모터가 패드를 돌린다.`]},Li={D:[`버튼과 표시등`,`제어 칩과 메모리`,`전력 스위치와 변압기`,`무선 칩과 안테나`,`제어 칩, 모터 인터페이스와 충격 감지 배선`,`전력 스위치와 구동 칩`,`신호 변환 칩과 입력 단자`,`메모리와 전원 부품`,`절연 소자와 통신 포트`],E:[`습도막과 온도 소자`,`발광부와 수광부`,`레이저와 광 검출기, 소형 팬`,`자석과 자기장 검출 칩`,`렌즈 두 개와 영상 센서 두 개`,`빛을 감지하는 소자`,`각속도를 읽는 미세 진동 소자`,`가속도를 읽는 미세 기계 소자`,`자석과 자기 스위치`,`휘발성 가스 감지 소자`,`적외선 광원과 수광부`,`변형 게이지와 증폭기`],F:[`습도 제어기`,`자동 풍량 제어기`,`밝기 제어기`,`바퀴 구동부, 배터리와 청소 브러시`,`몸체와 음성 장치`,`온도별 속도 조절기`,`환기 제어기`,`열교환기와 제어기`,`좌우 레일과 양쪽 구동 벨트`,`주행 베이스와 물통`,`재배 선반, 물 공급부와 전원`,`배터리와 로봇 제어기`],G:[`회전자, 고정자 철심과 베어링`,`모터 철심과 감속 기어`,`모터 철심과 정밀 감속기`,`바퀴, 좌우 모터와 차대`,`관절 모터와 감속기`,`고속 모터 철심과 임펠러`,`모터, 나사축과 집게 턱`,`회전자와 철심, 진동 절연재`],H:[`컨베이어와 분기 날개`,`적재함과 보호 프레임`,`검사 지그와 광원`,`리프트와 포크`,`로봇 팔 프레임과 조립 공구`,`계량대와 배출 장치`,`포장 필름 공급기와 밀봉기`,`이송 레일과 위치 보정 장치`,`전동 체결축과 토크 측정기`],I:[`200 mm 단결정 봉과 절단선`,`200 mm 단결정 봉과 연마재`,`300 mm 단결정 봉과 절단선`,`300 mm 단결정 봉과 연마재`,`고순도 단결정 봉과 정밀 연마재`,`시험 등급 단결정 봉`,`전력 소자용 단결정 봉과 성장용 가스`,`영상 소자용 단결정 봉과 저결함 표면층 재료`],J:[`제어`,`전력`,`통신`,`영상 처리`,`연산`,`모터 구동`,`센서 처리`,`빛 감지`],K:[`제어`,`전력`,`통신`,`영상 처리`,`AI 연산`,`모터 구동`,`센서 처리`,`이미지 센서`],L:[`주행 제어 보드와 통신 안테나`,`카메라 광학계와 검사 프레임`,`서버 보드, 메모리와 냉각 장치`,`연산 보드와 전력 제어부`,`공정 연결 컨베이어와 통합 제어반`,`시험대와 부하 장치`,`원판 전용 그리퍼와 정렬 스테이지`,`렌즈, 초점 제어기와 영상 보드`,`정밀 축과 구동 회로`,`영상 보드와 포장 검사 스테이션`]},Ri={D:`electronics`,E:`sensor`,F:`smart`,G:`drive`,H:`robot`,I:`silicon`,J:`fab`,K:`chip`,L:`machine`};for(let[e,t]of Object.entries(Li))t.forEach((t,n)=>{let r=e+(n+1);Ii[r]=[r===`E5`?`optics`:[`G1`,`G2`,`G3`,`G6`,`G8`].includes(r)?`motor`:Ri[e],{D:`전자부품 공장에서 만든 기본 기판에 `+t+` 등을 실장하고 납땜 상태를 검사한다.`,E:t+` 등을 조립하고 기준값에 맞춰 보정한다.`,I:t+`. 절단 원판은 절단까지, 가공 등급은 절단부터 표면 처리까지 한 번에 진행한다.`,J:t+` 회로용 마스크, 감광액, 가스, 금속막 재료. 회로 패턴을 여러 층 쌓고 원판 상태에서 검사한다.`,K:t+` 칩용 기판, 접합재와 보호재. 원판을 잘라 양품을 골라 연결하고 포장 후 검사한다.`}[e]??t+` 등 전용 조립 부품과 배선.`]});var zi=Object.fromEntries(Object.entries(Ii).map(([e,[t,n]])=>[e,{label:Fi[t].split(`|`),detail:n}])),Bi=[{key:`freight`,icon:`TrainFront`,level:16,loads:[{D3:2,E6:2},{B3:4,B4:3},{D2:4,D3:4},{C3:3,B6:3},{C1:4,A3:3},{E1:3,C6:2,D1:2},{B4:3,B2:3},{D3:3,B1:3,A3:2},{C2:3,E1:3},{C6:3,E6:3,D1:2}]},{key:`southPort`,icon:`Anchor`,level:32,loads:[{H1:1,G2:1},{G3:2,D6:2},{F4:2,E2:2},{H1:1,G2:2,D5:1},{F9:2,F3:2},{F8:2,E11:2},{G2:2,D5:2,B5:2},{F2:2,F1:2},{H1:1,G3:2},{G6:3,C5:2}]},{key:`airport`,icon:`Plane`,level:48,loads:[{K1:1,K2:1},{K6:2},{K2:1,D8:1},{K1:2,K6:1},{K2:2},{D8:1,K6:1},{K1:3},{K6:1,K2:1},{D8:2},{K1:1,K2:2}]}],Vi=3600,Hi={approach:20,departure:26,interval:2*Vi},Ui=[{key:`railBed`,items:{part0:24,part3:20,part4:16}},{key:`railSignal`,items:{A1:30,A6:20,D2:12}},{key:`railDrive`,items:{D6:8,E6:8,B4:10}}],D=[{key:`freight`,icon:`TrainFront`,level:b.terminal0,utilities:[1],demand:[3,0],window:Vi,retry:Hi.interval-Vi,cooldown:Hi.interval,bonus:0,parts:0,loads:[{C4:10,B6:12,C3:10},{B4:11,C3:10,D6:11,C4:8},{C4:12,C6:12,B6:8,B2:8},{C3:12,B6:8,D6:12,C4:8},{C4:10,B4:12,C3:10,B2:8},{B4:9,D6:12,C6:11,D2:8},{C4:12,C3:12,D6:8,A3:8},{C3:15,B4:9,B6:8,C6:8},{C4:10,D6:11,B6:11,C1:8},{C6:8,B4:12,C3:12,D2:8}],edition7:[{C4:10,B6:14,A3:8},{C3:10,B6:10,C6:12,A3:8},{C3:14,C1:10,B4:8,B2:8},{C3:12,A3:12,C4:8,B4:8},{C3:12,B4:10,C2:10,A3:8},{C3:10,B2:12,C4:10,B6:8},{C4:12,A3:12,C1:8,B2:8},{C3:12,B6:12,C4:8,A3:8},{C4:10,A3:14,C6:8,B2:8},{C3:12,B4:10,C6:10,A3:8}],edition5:[{C4:10,B6:14},{B4:8,C6:16,A3:8,B2:8},{C3:16,B6:8,B2:8,A3:8},{C4:12,A3:12,B2:8,B4:8},{C3:12,B6:12,C2:8,C6:8},{C3:16,C6:8,B4:8,A3:8},{B4:8,C1:16,C3:8,A3:8},{C2:10,C4:14,A3:8,B2:8},{C3:16,B4:8,A3:8,B2:8},{C3:14,C1:10,B4:8,B6:8}],edition2:[{C3:9,B6:9},{C1:10,B6:8,C3:6,B2:6},{C6:8,C2:10,B2:6,A3:6},{B4:6,C3:12,C2:6,A3:6},{C2:10,B6:8,C1:6,B2:6},{C3:10,C6:8,B6:6,A3:6},{B4:6,C1:12,C6:6,A3:6},{C2:12,C4:6,B2:6,A3:6},{C4:5,B2:13,C1:6,B6:6},{C3:9,C2:9,B2:6,B6:6}],splitLoads:[{D3:9,E6:9,D1:6,A3:6},{B3:12,B4:6,B2:6,A4:6},{D2:9,D3:9,E6:6,D1:6},{C3:9,B6:9,C1:6,A3:6},{C1:10,A3:8,B2:6,C2:6},{E1:9,C6:9,D1:6,A4:6},{B4:6,B2:12,B3:6,A3:6},{D3:9,B1:9,A3:6,E1:6},{C2:9,E1:9,D2:6,C1:6},{C6:9,E6:9,D1:6,B3:6}],previousLoads:[{D3:9,E6:9},{B3:12,B4:6},{D2:9,D3:9},{C3:9,B6:9},{C1:10,A3:8},{E1:6,C6:6,D1:6},{B4:6,B2:12},{D3:6,B1:6,A3:6},{C2:9,E1:9},{C6:6,E6:6,D1:6}]},{key:`southPort`,icon:`Anchor`,level:b.terminal1,utilities:[1],demand:[6,3],window:4*Vi,retry:4*Vi,cooldown:16*Vi,bonus:80,parts:2,loads:[{H1:4,C5:16},{F1:8,C4:12,B7:6,F7:6},{F4:4,B4:16,C5:6,B6:6},{H1:5,C6:15,B5:6,F1:6},{F9:3,C2:17,F3:6,B7:6},{F8:4,C4:16,B5:6,C2:6},{G3:6,B5:14,B4:6,A5:6},{F2:6,C7:14,B7:6,C6:6},{H1:4,B4:16,G3:6,C6:6},{F6:8,C5:12,F1:6,B7:6}],splitLoads:[{H1:4,D2:16,G2:6,E2:6},{G3:8,D6:12,F1:6,B4:6},{F4:4,E2:16,B3:6,D4:6},{H1:4,D1:16,G2:6,C5:6},{F9:3,E6:17,F3:6,G1:6},{F8:4,C6:16,E11:6,B7:6},{D5:6,B1:14,G2:6,E8:6},{F2:6,E1:14,F1:6,D4:6},{H1:3,D3:17,G3:6,B4:6},{G6:8,B3:12,C5:6,E2:6}],previousLoads:[{H1:4,G2:8,D2:12},{G3:8,D6:16},{F4:4,E2:12,B3:8},{H1:4,G2:6,D1:14},{F9:3,F3:6,E6:15},{F8:4,E11:8,C6:12},{G2:6,D5:6,B1:12},{F2:6,F1:6,E1:12},{H1:3,G3:6,D3:15},{G6:8,C5:6,B3:10}]},{key:`airport`,icon:`Plane`,level:b.terminal2,utilities:[10,7],demand:[20,10],window:6*Vi,retry:6*Vi,cooldown:24*Vi,bonus:0,parts:3,loads:[{P4:2,P7:2},{P4:2,P5:2,P7:1,B7:1},{P7:2,O8:1,P5:1,F2:1},{P6:1,O8:2,P5:1,P1:1},{O9:1,P4:1,P7:1,F7:1},{P8:1,P4:1,O8:1,P2:1},{P9:1,O8:1,P4:1,F10:1},{P7:1,P6:1,P5:1,O1:1},{O8:2,P4:2,P7:1,O3:1},{P5:1,O9:1,O8:1,P3:1}],campaignLoads:[{P4:2,P7:2},{L1:1,P7:1,P4:2,B7:1},{P7:1,L6:1,P4:1,C7:1},{L2:1,P7:1,P4:1,F7:1},{P4:1,L3:1,P7:1,B7:1},{P7:1,L1:1,P4:1,C7:1},{L6:1,P7:1,P4:2,B7:1},{P7:1,L2:1,P4:1,P1:1},{P7:1,L6:1,P4:2,F7:1},{L1:1,P7:1,P4:2,P1:1}],domesticLoads:[{B6:6,B4:6},{B4:6,B2:4,A3:4,B6:4},{B6:6,A3:4,B4:4,B2:4}],edition17:[{K1:5,J5:5},{K2:5,J4:5,G7:3,B7:3},{K3:5,J8:5,H2:3,C7:3},{K4:5,J6:5,B8:3,F1:3},{K5:5,J1:5,H1:3,C4:3},{K6:5,J7:5,G8:3,B7:3},{K7:5,J2:5,G5:3,C7:3},{K8:5,J3:5,H2:3,F1:3},{J6:5,J5:5,G7:3,C4:3},{K3:5,K7:5,H1:3,C7:3}],edition7:[{K1:6,B7:16},{K6:5,B5:17,B4:6,G3:6},{K2:6,B7:16,A5:6,E5:6},{K1:6,D5:16,B6:6,B7:6},{K2:8,B4:14,B7:6,D5:6},{D8:4,B5:18,E5:6,B8:6},{K1:6,E5:16,A5:6,B4:6},{K6:5,B7:17,G3:6,B4:6},{D8:5,B4:17,E5:6,D5:6},{K2:6,B8:16,A5:6,B7:6}],splitLoads:[{K1:4,D3:18,K2:6,I2:6},{K6:6,D6:16,E2:6,J1:6},{K2:4,D2:18,D8:6,I3:6},{K1:6,D1:16,K6:6,G2:6},{K2:8,D3:14,B4:6,J2:6},{D8:4,D6:18,K6:6,I2:6},{K1:8,E6:14,E1:6,J1:6},{K6:4,D3:18,K2:6,I3:6},{D8:6,E2:16,D2:6,J2:6},{K1:4,B3:18,K2:6,G3:6}],previousLoads:[{K1:4,K2:4,D3:22},{K6:6,D6:12,E2:12},{K2:4,D8:4,D2:22},{K1:6,K6:3,D1:21},{K2:8,B4:10,D3:12},{D8:4,K6:4,D6:22},{K1:8,E6:12,E1:10},{K6:4,K2:4,D3:22},{D8:6,D2:12,E2:12},{K1:4,K2:6,B3:20}]}],Wi=[0,30,80],Gi=[...Wi,500];function Ki(e,t){let n=e*10,r=t===0?Gi:Wi,i=r.filter(e=>n>=e).length;return{xp:n,level:i,slots:Math.min(4,i+(t===0?2:1)),next:r[i]}}function qi(e,t,n){if(e===0)return{materials:[0,0,0,0,0],boxes:2,gems:2};let r=D[e].parts+n-2;return{materials:[0,1,2,3,4].map(n=>!t||n===(e+t)%5||n===(e+t+2)%5?r:0),gems:e+n-1}}var Ji=[...D[0].edition5];Ji[3]={C4:16,B4:8,A3:8,B2:8},Ji[4]={C2:12,B6:12,C3:8,C6:8},Ji[6]={C1:16,B4:8,C3:8,A3:8},Ji[7]={C4:14,C2:10,A3:8,B2:8},Ji[9]={B6:10,C6:14,B4:8,C1:8};var Yi=[...Ji];Yi[3]={C4:14,B4:10,A3:8,B2:8},Yi[6]={C1:16,B4:8,A3:8,C3:8},Yi[8]={B4:8,C3:16,A3:8,B2:8};var Xi=[[{C1:3,B2:4},{C2:5,A3:6,B3:3,C1:3},{C3:4,B2:7,A3:4,C6:3}],[{C6:3,B6:3},{C3:6,C1:6,B2:4,B6:3},{B6:5,C2:7,C6:3,A3:4}],[{D2:4,B4:3},{B4:5,D2:6,C2:4,C6:3},{B6:6,D2:6,B4:4,C3:3}]],Zi=[[{C1:6,B6:6,C3:6},{C2:6,C6:6,B6:6,C3:6},{C3:6,B6:6,C6:6,D2:6}],[{C5:8,F1:6},{B7:8,C7:6,F2:4,F3:4},{F6:6,B4:8,C5:4,F7:4}],D[2].loads],Qi=[{C1:6,B2:6,C3:6},{C2:6,A3:6,B6:6,C1:6},{C3:6,B2:6,C6:6,A3:6}],$i=[{C7:8,B7:10,C3:14},{N2:8,C4:13,C2:11,D3:8},{F1:8,A8:10,C3:14,B4:8},{F2:5,D6:13,C2:14,D3:8},{N2:7,B4:12,C3:13,D2:8},{F1:7,M1:12,C3:13,D6:8},{F6:7,D6:11,A3:14,C4:8},{N2:5,C3:12,C4:15,C6:8},{F1:7,C3:13,C4:12,D6:8},{F2:6,C3:13,B6:13,D3:8}],ea={18:21,19:22,20:23};function ta(e){return ea[e]??e}var na=[9,10,12,14,16];function ra(e,t,n,r=1/0){let i=t<Sa[e];if(e===0){let e=i||r<17?11:t>=Ca&&r>=25?15:13;return n*10>=Gi[2]?e+1:e}return e===2?i||r<D[2].level?22:21:i?8:7}function ia(e,t,n=Ki(t,e).slots,r=typeof n==`number`?e===0?13:e===2?21:7:7){e===2&&(r=ta(r));let i=r===11||r===12?Zi[0]:r===13||r===14?D[0].loads:r===15||r===16?$i:r===21?D[2].loads:r===23?D[2].campaignLoads:r===22?D[2].domesticLoads:r===17?D[2].edition17:r===8||r===10?e===0?Qi:e===2?D[2].edition7:Zi[1]:r===6?Xi[e]:n===!0?Bi[e].loads:n===`previous`?D[e].previousLoads:r===1?D[e].splitLoads:r===2&&e===0?D[0].edition2:r===3&&e===0?Yi:r===4&&e===0?Ji:r===5&&e===0?D[0].edition5:D[e].edition7??D[e].loads,a=i[t?1+(t-1)%(i.length-1):0];if(typeof n!=`number`)return a;let o=Object.entries(a).slice(0,n);if(e===0&&na.includes(r))for(let e of o)e[1]+=2;return Object.fromEntries(o)}var aa=[[`A1`,1,2,1],[`deliveries`,1,3],[`A2`,1,4],[`wireOrder`,4,4],[`pickups`,2,4,0],[`level`,3,5],[`powerPlant`,1,6],[`A3`,2,6],[`deliveries`,4,6,1],[`partsUpgrade`,1,7],[`B2`,1,8],[`deliveries`,6,8],[`revenue`,200,9,2,100],[`factory`,1,5,void 0,void 0,16,5],[`hq`,1,10],[`manager`,2,10],[`level`,6,7,3],[`pickups`,18,12],[`deliveries`,14,14,4],[`revenue`,500,16],[`level`,8,20]].map(([e,t,n,r,i,a,o],s)=>({key:e,target:t,xp:n,part:r,cash:i,index:s,chapter:0,...a==null?{}:{id:a,level:o}})),oa=[[`첫 공장`,`First factory`,`最初の工場`,`首座工厂`],[`휴대용 가전`,`Portable goods`,`携帯電器`,`便携电器`],[`철도 개통`,`Railway`,`鉄道開通`,`铁路开通`],[`스마트 가전`,`Smart home`,`スマート家電`,`智能家电`],[`모터와 센서`,`Motion`,`動力とセンサー`,`动力与传感`],[`정밀 제어`,`Precision`,`精密制御`,`精密控制`],[`해상 수입`,`Sea imports`,`海上輸入`,`海运进口`],[`로봇 산업`,`Robotics`,`ロボット`,`机器人`],[`첫 반도체`,`First chip`,`初の半導体`,`首枚芯片`],[`제어 칩`,`Control chips`,`制御チップ`,`控制芯片`],[`자체 설계`,`In-house tech`,`自社設計`,`自主设计`],[`첨단 검사`,`Inspection`,`先端検査`,`高端检测`],[`무인 생산`,`Smart plant`,`無人生産`,`无人生产`]],O=(e,t=1,n)=>({key:e,target:t,id:n}),k=e=>O(`factory`,1,e),A=(e,t,n)=>({...O(e),part:t,units:n,trial:!0}),sa=e=>O(`utility`,1,e),j=(e,t=1)=>O(`route`,t,e),ca=e=>O(`depot`,e),la=e=>O(`vip`,e),M=(e,t,n=1)=>({...typeof e==`string`?O(e):e,part:t,units:n}),N=e=>M(e,0),P=e=>M(e,1),F=e=>M(e,2),ua=e=>M(e,3),da=e=>M(e,4),fa=[[[8,k(2),N(O(`C1`,2)),ua(`B3`),P(la(2))],[9,`C2`,k(3),F(O(`D1`,3)),N(ca(1))],[10,O(`C3`,2),{...N(O(`deliveries`,20)),units:3}]],[[11,{...ua(O(`A1`,18)),units:2},{...da(`A4`),units:2}],[12,{...N(O(`D2`,2)),units:2,cash:200},F(`B6`)],[13,O(`lab`,1),P(sa(1)),k(4)],[14,ua(O(`E1`,3))],[15,j(0),N(la(10)),O(`D3`,2),k(18),P(O(`B4`,2)),{...O(`A6`,12),cash:150}],[16,k(17),N(`A7`),k(19),F(`C4`),k(20),da(`D6`)]],[[17,O(`C4`,3),O(`E2`,2),P(j(0,2)),k(12),A(`M1`,0,3)],[18,O(`C2`,3),k(5),N(`F1`),F(`C7`)],[19,ua(`E3`),`F6`,P(la(18))],[20,`B7`,k(22),`E9`,N(`F2`)]],[[21,`A8`,O(`D4`,2),P(j(0,4))],[22,`E8`,ca(3)],[23,N(`F3`),O(`deliveries`,90),k(13),A(`N1`,3,4)],[24,da(`C5`),`E10`,P(la(25))],[25,`B4`,k(6),N(O(`G1`,2)),k(24),`F7`]],[[26,ua(`B5`),F(`D7`),`E7`,P(`G6`)],[27,k(23),`E4`,`F11`,N(j(0,6))],[28,`E11`,O(`G2`,2),ca(4)],[29,P(`F4`),la(32),k(14),A(`O1`,1,5)],[30,`G3`,N(j(1))]],[[31,sa(3),k(25),F(`F9`),k(7),P(`H1`),k(36),A(`N4`,3,5)],[32,k(21),`D5`,N(j(1,2)),k(26),`G8`],[33,da(`G4`),P(j(0,8))],[34,`E12`,`E5`,`G7`,N(`H6`)]],[[35,F(`H2`),P(j(1,3)),k(15),A(`P1`,1,6)],[36,`B8`,k(27),`H3`,ca(5)],[37,`F5`,N(`H7`),k(34),A(`M4`,3,6)],[38,ua(`F12`),`H4`,P(la(52)),k(38),A(`O4`,1,6)],[39,`G5`,k(28),`H8`,j(1,4)],[40,N(`H5`),O(`revenue`,75e4)]],[[41,sa(4),k(8),P(O(`I1`,3))],[42,O(`I2`,3),ca(6)],[43,sa(5),k(9),N(O(`J1`,2)),k(39),A(`O7`,3,8)],[44,O(`lab`,3),k(10),P(O(`K1`,2)),F(`I6`)]],[[45,`D8`,`I3`,N(j(1,5))],[46,sa(8),k(29),`I7`,la(68),k(35),A(`M7`,1,8)],[47,P(da(`K2`)),`J6`,F(`H9`)],[48,sa(7),`I4`,`K6`,N(O(`K1`,4))]],[[49,k(37),A(`N7`,0,10),ua(`J3`),P(O(`D8`,2)),k(40)],[50,`K3`,k(30),`J7`,A(`P4`,3,10),ca(7)],[51,`J2`,k(31),`K7`,`I8`,k(11),M(`L1`,0,16)],[52,`D9`,F(`I5`),M(`L6`,3,10),P(j(0,10))]],[[53,O(`lab`,5),`J4`,`L7`],[54,M(`J8`,3,15),N(`K4`),O(`K4`,3)],[55,F(`K8`),da(`A5`),k(32),M(`L2`,1,15)],[56,sa(10),`J5`,`L8`,N(j(1,6))]],[[57,`K5`,F(`L9`),P(O(`K5`,2)),k(41),A(`P7`,3,12)],[58,k(33),M(`L3`,1,18),ca(8)],[59,M(`L4`,0,18),M(O(`deliveries`,420),3,15)],[60,j(2),`L5`,O(`contract`),O(`contract`,2)]]],I=[...aa];for(let[e,t]of fa.entries())for(let[n,...r]of t){let t=h[Math.min(n,59)]-h[Math.min(n,59)-1],i=Math.max(1,Math.round(t*.075/r.length));for(let t of r)I.push({...typeof t==`string`?O(t):t,chapter:e+1,index:I.length,level:n,xp:i})}var pa=I.filter(e=>!e.trial&&(e.key!==`factory`||e.id<12)).map(e=>e.index);pa.push(I.length);var ma=e=>pa[e],ha=I.find(e=>e.key===`utility`&&e.id===1).index,ga=I.findIndex(e=>e.key===`B3`),_a=I.findIndex(e=>e.key===`C2`);function va(e,t){let n=I[e];if(!t||e<ga||e>_a)return n;let r=e===ga?`C2`:e===_a?`B3`:n.key;return{...n,key:r,level:8,xp:3}}var ya=I.find(e=>e.key===`depot`&&e.target===1).index,ba=D.map((e,t)=>I.find(e=>e.key===`route`&&e.id===t).index),xa=[44,92,139].map(ma),Sa=[I.find(e=>e.chapter===3).index,xa[1],ba[2]],Ca=I.find(e=>e.level===25).index;D.map((e,t)=>({...e,level:[14,15,16][t],utilities:[1],demand:[t===2?4:3,0]})),[38,41,44].map(ma);function wa(e){let t=new Map,n=new Map,r=(e,n)=>t.set(e,Math.min(n,t.get(e)??1/0)),i=I.map((t,n)=>va(n,e));for(let{key:e,target:t,id:n,index:a}of i)e===`powerPlant`&&r(`plant1`,a),e===`factory`&&r(`plant`+n,a),e===`depot`&&r(`store`+t,a),e===`lab`&&r(`lab`+t,a),e===`utility`&&r(`grid`+n,a),e===`route`&&r(`route`+n,a),[`hq`,`vip`,`manager`,`partsUpgrade`,`contract`].includes(e)&&r(e,a);let a=(e,i)=>{let o=g[e];if(o&&!(n.has(e)&&n.get(e)<=i)){n.set(e,i),t.has(`plant`+o.family)&&r(`plant`+o.family,i);for(let e of o.inputs)a(e,i)}};for(let e of i)g[e.key]&&a(e.key,e.index);return a(`A3`,t.get(`plant1`)),D.forEach((e,n)=>{let r=t.get(`route`+n);for(let e of Object.keys(hn[n].goods))a(e,r);if(n!==1){for(let e of Zi[n])for(let t of Object.keys(e))a(t,r);for(let t of e.loads)for(let e of Object.keys(t))a(e,Sa[n])}}),{gates:t,uses:n}}var Ta=[wa(!1),wa(!0)];function L(e,t=!1){return Ta[Number(!!t)].gates.get(e)}function Ea(e,t=!1){return Ta[Number(!!t)].uses.get(e)}function R(e){let t=I[e].chapter;return t+1+`-`+(e-I.find(e=>e.chapter===t).index+1)}function Da({kind:e,id:t,rank:n}){switch(e){case`product`:return t;case`plant`:return`plant`+t;case`warehouse`:return`store`+(t+1);case`terminal`:return`route`+D.findIndex(e=>e.key===t);case`utility`:return n===2?null:`grid`+t;case`feature`:return t===`lab`?`lab1`:t;case`labUpgrade`:return`lab`+t;case`contract`:return`contract`}}var Oa=(e,t)=>e.recipeOpen(g[t])&&(!e.missionMode||e.missions.cursor>=Ea(t,e.earlyAppliances));function z(e,t,n,r,i){let[a,o]=e.split(`.`);return{id:e,episode:a,lines:t.map((e,t)=>[a+`.`+(+o+t),e]),location:n,ready:r,past:i}}function ka(e){let t=e.store;return e.access(`store1`)&&e.warehouseReady&&!t.stage&&!t.building&&!t.awaiting&&(e.missions.cursor===ya||e.missions.cursor<ya&&(t.used+e.pickups.reserved)*4>=t.cap*3)}function Aa(e){let t=e.store;return ka(e)&&t.meetsUpgrade(e)&&e.canSpend(t.expansion.cost)}var ja=e=>e.hq.plot===null&&e.land.unlocked&&e.access(`hq`,w.level)&&e.constructionQuote(`hq`).affordable,Ma=z(`06.1`,[`Evelyn`,`Me`,`Evelyn`],`market`,e=>e.market.lesson===`power`&&!e.logistics&&e.missionAccess(`plant1`),e=>!!e.of(1)||!e.market.lesson&&!e.market.warehouseOrder&&e.level>=g.B1.level);Ma.lines.push([`06P.1`,`Me`],[`06P.2`,`Evelyn`],[`06P.3`,`Me`],[`06P.4`,`Me`]);var Na=z(`12.1`,[`Evelyn`,`Me`,`Evelyn`],`freight`,e=>e.terminals.railStoryReady(e),e=>e.terminals.open(e,0));Na.lines.push([`12.5`,`Me`],[`12.6`,`Ben`]);var Pa=z(`15J.1`,[`Professor`,`Me`,`Professor`,`Me`,`Professor`,`Jun`,`Me`,`Sam`,`Jun`],`lab`,e=>e.lab.active&&e.lab.stage>=2&&e.hq.jun!==`done`,e=>e.hq.jun===`done`),Fa=[Ma,z(`06A.1`,[`Me`,`Ben`,`Me`,`Ben`,`Me`],`workbench`,e=>{let t=e.find(e.missions.wheels?.plant);return!!t&&t.meetsUpgrade(e)&&t.canPayUpgrade(e)},e=>e.missions.cursor>9||e.missions.wheelsStarted||e.plants.some(e=>!e.family&&(e.improving||e.stage>1))),z(`08.1`,[`Rosie`,`Me`,`Rosie`,`Me`,`Rosie`],`market`,e=>e.missions.cursor===L(`hq`)&&ja(e),e=>e.hq.plot!=null||e.missions.cursor>L(`hq`)),z(`09.1`,[`Sam`,`Me`,`Sam`,`Me`,`Sam`],`office`,()=>!1,e=>e.hq.sam===`paid`||!e.hq.sam&&(e.hq.team.length||e.hq.candidates.length)),z(`07.1`,[`Ben`,`Me`,`Ben`],`storage`,Aa,e=>e.missions.cursor>ya||e.store.stage>0||e.store.building||e.store.awaiting),z(`11.1`,[`Me`,`Professor`,`Me`,`Professor`,`Me`,`Professor`],`lab`,e=>e.lab.plot==null&&e.missionAccess(`lab1`,In.level)&&e.canSpend(In.price),e=>e.lab.plot!=null),z(`10.1`,[`Ben`,`Me`,`Ben`,`Me`],`power`,e=>e.missions.cursor===ha&&!e.grid.records(1).length&&e.grid.canBuild(e,1),e=>e.missions.cursor>ha||!!e.grid.records(1).length),Na,z(`12.7`,[`Rosie`,`Me`],`freight`,e=>e.terminals.open(e,0)),z(`12.9`,[`Evelyn`],`freight`,e=>e.market.exports[0]),z(`14.1`,[`Sam`,`Me`,`Marco`,`Marco`,`Me`],`southPort`,e=>e.constructionOpen(`terminal1`)&&e.access(`route1`,D[1].level),e=>e.terminals.open(e,1)),z(`14.6`,[`Marco`,`Me`,`Marco`],`southPort`,e=>e.terminals.open(e,1)),z(`14.9`,[`Marco`,`Me`,`Sam`,`Marco`],`southPort`,e=>e.port?.received>0),Pa,z(`16.1`,[`Jun`,`Sam`,`Me`,`Jun`,`Me`],8,e=>Oa(e,`I1`),e=>e.missionMode?e.produced.I1:e.produced.K1),z(`17.1`,[`Evelyn`,`Me`,`Evelyn`,`Sam`],`airport`,e=>e.constructionOpen(`terminal2`)&&e.access(`route2`,D[2].level),e=>e.terminals.open(e,2)),z(`17.5`,[`Ben`,`Me`],`airport`,e=>e.terminals.open(e,2)),z(`18.1`,[`Jun`,`Sam`,`Me`],11,e=>e.missionMode?Oa(e,`L8`):e.level>=g.L2.level,e=>e.produced.L8),z(`19.1`,[`Evelyn`,`Sam`,`Jun`,`Rosie`,`Me`,`Rosie`,`Me`],`office`,e=>e.market.stage>=2)];function Ia(e,t){let n=hr(e,t);if(n?.stage===`intro`)return n.opening;if(n?.stage===`complete`)return n.ending}var La=[z(`SW.1`,[`Rosie`,`Me`,`Rosie`,`Me`],`market`,e=>Ia(e,`wheel`)===`SW.1`),z(`SW.5`,[`Rosie`,`Me`,`Rosie`],`wheel`,e=>Ia(e,`wheel`)===`SW.5`),z(`SH.1`,[`Rosie`,`Me`,`Rosie`],`market`,e=>Ia(e,`hotel`)===`SH.1`),z(`SH.4`,[`Me`,`Rosie`],`hotel`,e=>Ia(e,`hotel`)===`SH.4`),z(`SA.1`,[`Ben`,`Me`,`Ben`],`warehouse`,e=>Ia(e,`akarenga`)===`SA.1`),z(`SA.4`,[`Me`,`Ben`],`akarenga`,e=>Ia(e,`akarenga`)===`SA.4`),z(`SL.1`,[`Rosie`,`Me`,`Rosie`],`market`,e=>Ia(e,`resort`)===`SL.1`),z(`SL.4`,[`Me`,`Rosie`],`resort`,e=>Ia(e,`resort`)===`SL.4`),z(`ST.1`,[`Evelyn`,`Me`,`Evelyn`],`market`,e=>Ia(e,`tradeCenter`)===`ST.1`),z(`ST.4`,[`Me`,`Evelyn`],`tradeCenter`,e=>Ia(e,`tradeCenter`)===`ST.4`)],Ra=[...Fa,...La],za=[...new Set(Ra.map(e=>e.episode))],Ba=e=>e===`10`?`story10Title`:`story`+e,Va=Object.fromEntries(Ra.map(e=>[e.id,e]));[...Va[`SA.1`].lines,...Va[`SA.4`].lines];var Ha=`Wire|電線|电线
USB port|USB端子|USB接口
Power strip|電源タップ|插线板
Charging coil|充電コイル|充电线圈
Strobe light|検査用照明|检测光源
LED module|LEDモジュール|LED模组
Motor winding|モーター巻線|电机绕组
Door switch|ドアスイッチ|门控开关
Bare PCB|プリント基板|空白电路板
AC cord|電源コード|交流电源线
USB charger|USB充電器|有线充电器
Battery pack|電池パック|电池组
Fast charger|急速充電器|快充充电器
Industrial PSU|産業用電源|工业电源
Power bank|モバイル電池|充电宝
Charging pad|無線充電器|无线充电板
Backup power|非常用電源|应急电源
Desk lamp|卓上ライト|LED台灯
Humidifier|小型加湿器|迷你加湿器
Handheld fan|携帯扇風機|手持风扇
Air purifier|空気清浄機|空气净化器
Stick vacuum|コードレス掃除機|无线吸尘器
Exhaust fan|換気扇|排风扇
Air circulator|サーキュレーター|循环扇
Power mop|電動モップ|电动拖把
Switch board|スイッチ基板|开关板
Control board|制御基板|控制板
Power board|電源基板|电源板
Radio board|通信基板|通信板
Robot board|ロボット基板|机器人控制板
Motor board|モーター基板|电机驱动板
Sensor board|センサー基板|传感器接口板
In-house board|自社製制御基板|自研控制板
Fieldbus board|産業通信基板|工业通信板
Climate sensor|温湿度センサー|温湿度传感器
Range sensor|距離センサー|距离传感器
Dust sensor|粉じんセンサー|粉尘传感器
Angle sensor|角度センサー|角度传感器
Stereo camera|立体カメラ|双目相机
Light sensor|照度センサー|光照传感器
Gyroscope|ジャイロセンサー|陀螺仪
Accelerometer|加速度センサー|加速度传感器
Door sensor|開閉センサー|门磁传感器
Odor sensor|においセンサー|气味传感器
CO₂ sensor|CO₂センサー|二氧化碳传感器
Force sensor|力センサー|力传感器
Smart humidifier|自動加湿器|智能加湿器
Smart purifier|自動清浄機|智能净化器
Smart light|自動照明|智能灯
Robot vacuum|掃除ロボット|扫地机器人
Care robot|介護ロボット|护理机器人
Smart fan|自動扇風機|智能风扇
Smart extractor|スマート換気扇|智能换气扇
Air exchanger|自動換気装置|自动换气机
Smart curtain|自動カーテン|智能窗帘
Robot mop|床拭きロボット|拖地机器人
Indoor garden|植物栽培器|植物种植机
Patrol robot|巡回ロボット|巡逻机器人
Mini motor|小型モーター|小型电机
Gear motor|減速モーター|减速电机
Servo drive|精密駆動機|精密驱动器
Mobile base|移動台車|移动底盘
Robot joint|ロボット関節|机器人关节
Intake fan|吸引ファン|吸风模块
Gripper|電動グリッパー|电动夹爪
Monitored motor|振動監視モーター|振动监测电机
Sorter|仕分け装置|分拣机
Cargo robot|搬送ロボット|搬运机器人
Inspection bot|検査ロボット|检测机器人
Warehouse bot|倉庫ロボット|仓储机器人
Assembly bot|組立ロボット|装配机器人
Weight sorter|重量選別機|称重分选机
Packing bot|包装ロボット|包装机器人
Transfer bot|精密搬送機|精密搬运机器人
Torque station|トルク組立機|扭矩装配机
200 mm slice|200 mm 切断板|200毫米切片
200 mm wafer|200 mm 研磨板|200毫米抛光片
300 mm slice|300 mm 切断板|300毫米切片
300 mm wafer|300 mm 研磨板|300毫米抛光片
Ultra-flat wafer|高平坦原板|高平整度晶圆
Test wafer|試験用原板|测试晶圆
Power wafer|電力用原板|功率晶圆
Imaging wafer|画像用原板|图像晶圆
Control wafer|制御回路原板|控制电路晶圆
Power circuits|電力回路原板|功率电路晶圆
Radio wafer|通信回路原板|通信电路晶圆
Vision wafer|画像回路原板|图像电路晶圆
Compute wafer|演算回路原板|计算电路晶圆
Drive wafer|駆動回路原板|驱动电路晶圆
Sensor wafer|検出回路原板|传感器电路晶圆
Optical wafer|受光回路原板|感光电路晶圆
Control chip|制御チップ|控制芯片
Power chip|電力チップ|功率芯片
Radio chip|通信チップ|通信芯片
Vision chip|画像処理チップ|图像处理芯片
AI processor|AI演算チップ|AI计算芯片
Motor chip|駆動チップ|电机驱动芯片
Sensor chip|検出チップ|传感处理芯片
Image sensor|撮像チップ|图像传感芯片
Auto carrier|自律搬送車|自主搬运车
Optical tester|光学検査装置|光学检测设备
AI vision server|AI画像サーバー|AI视觉服务器
Auto assembler|自律組立装置|自动装配设备
Robotic cell|無人製造セル|无人生产单元
Motor tester|モーター試験機|电机试验台
Wafer handler|原板搬送機|晶圆搬运机
High-speed camera|高速検査カメラ|高速检测相机
Precision driver|精密締付機|精密紧固机
Auto packer|無人包装セル|无人包装单元
Small LCD|小型液晶|小型液晶屏
LED backlight|LEDバックライト|LED背光模组
Touch LCD|タッチ液晶|触控液晶屏
Laptop IPS|ノート用IPS|笔记本IPS屏
Large LCD|大型液晶|大型液晶屏
Mobile OLED|有機ELパネル|手机OLED屏
Mini LED array|ミニLED光源|迷你LED背光
Large OLED|大型有機EL|大尺寸OLED屏
Foldable OLED|折り畳み有機EL|折叠OLED屏
Speaker driver|スピーカー部品|扬声器单元
Compressor|冷媒圧縮機|制冷压缩机
Drum motor|ドラムモーター|滚筒电机
Water pump|循環ポンプ|循环水泵
Heat exchanger|熱交換器|换热器
PC motherboard|PC基板|电脑主板
SSD|SSD|固态硬盘
Phone board|スマホ基板|手机主板
Graphics card|グラフィックボード|显卡
Microwave|電子レンジ|微波炉
Washer|洗濯機|洗衣机
Refrigerator|冷蔵庫|冰箱
Dishwasher|食洗機|洗碗机
Air conditioner|エアコン|空调
Heat pump dryer|衣類乾燥機|热泵干衣机
LED TV|液晶テレビ|LED电视
Kimchi fridge|キムチ冷蔵庫|泡菜冰箱
OLED TV|有機ELテレビ|OLED电视
BT speaker|無線スピーカー|蓝牙音箱
LCD monitor|液晶モニター|液晶显示器
Tablet|タブレット|平板电脑
Desktop PC|デスクトップPC|台式电脑
Laptop|ノートPC|笔记本电脑
Smartphone|スマートフォン|智能手机
Mini LED monitor|ミニLEDモニター|迷你LED显示器
Gaming PC|ゲーミングPC|游戏电脑
Foldable phone|折り畳みスマホ|折叠手机`.split(`
`);if(Ha.length!==xe.length)throw Error(`product name count`);var Ua=Object.fromEntries(xe.map(([e,t],n)=>[e,[t,...Ha[n].split(`|`)]])),Wa=me.map(e=>e.names),Ga=`연구소|Research lab|研究所|研究所
발전 시설|Power station|発電施設|发电设施
공업용수|Waterworks|工業用水|工业供水
배전망|Power grid|配電網|配电网
정제수|Pure water|純水設備|纯水厂
공기 정화|Air filters|空気清浄|空气净化
연구소|Research lab|研究所|研究所
물 재사용|Water recycling|水再利用|水回收
예비 전력|Reserve power|予備電源|备用电力
정밀 검사실|Metrology lab|精密検査室|精密检测室
전용 변전소|Dedicated grid|専用変電所|专用变电站`.split(`
`).map(e=>e.split(`|`)),Ka=[{id:`SV`,kind:`liberty`,speakers:[`Me`,`Marco`,`Me`,`Marco`,`Me`,`Marco`]},{id:`SP`,kind:`applePark`,speakers:[`Jun`,`Me`,`Jun`,`Me`,`Jun`,`Sam`]},{id:`SO`,kind:`sydney`,speakers:[`Me`,`Marco`,`Me`,`Marco`,`Me`,`Marco`]},{id:`SE`,kind:`empire`,speakers:[`Sam`,`Me`,`Sam`,`Sam`,`Me`,`Sam`]},{id:`SF`,kind:`lattice`,speakers:[`Sam`,`Me`,`Sam`,`Sam`,`Me`,`Sam`]},{id:`SC`,kind:`sphere`,speakers:[`Me`,`Rosie`,`Me`,`Ben`,`Me`,`Rosie`]},{id:`SB`,kind:`skyBay`,speakers:[`Evelyn`,`Me`,`Evelyn`,`Me`,`Rosie`,`Me`]},{id:`SK`,kind:`burj`,speakers:[`Evelyn`,`Me`,`Evelyn`,`Evelyn`,`Me`,`Evelyn`]}],qa=Object.fromEntries(`guestResume|게스트로 계속|Resume as guest|ゲストで再開|游客继续游戏
guestRestart|처음부터 다시 시작|Start over|最初からやり直す|重新开始
guestRestartAsk|처음부터 다시 시작할까요? 첫 공장을 짓기 시작하면 이 기기의 기존 게스트 회사와 진행 기록이 새 게임으로 교체돼요.|Start over? Starting construction of your first factory replaces your guest company and progress on this device.|最初からやり直しますか？最初の工場を着工すると、この端末のゲスト会社と進行状況が新しいゲームに置き換わります。|要重新开始吗？第一座工厂开工后，新游戏将覆盖此设备上的游客公司和进度。
guestStart|게스트로 시작|Play as guest|ゲストで開始|游客模式
startAge|연령대|Age group|年齢層|年龄段
startGender|성별 (선택)|Gender (optional)|性別（任意）|性别（选填）
noGender|선택 안 함|Skip|未選択|不选
firstStart|게임 시작|Start game|ゲーム開始|开始游戏
safePurchase|구매 내역 보호|Protect purchases|購入履歴を保護|保护购买记录
guestRisk|게스트는 앱을 삭제하거나 기기를 바꾸면 구매 내역을 잃을 수 있어요. Google 계정 연결을 권장해요.|Guest purchases may be lost if you delete the app or switch devices. Link Google to keep them safe.|ゲストのままアプリを削除したり機種を変更したりすると、購入履歴が失われることがあります。Google との連携をおすすめします。|游客更换设备或删除应用后可能丢失购买记录，建议关联 Google 账号。
ranking|랭킹|Ranking|ランキング|排行榜
myRank|내 순위|My rank|自分の順位|我的排名
joinRank|랭킹 참여|Join ranking|参加する|参与排名
rankRival|가상 회사|Simulated company|仮想企業|虚拟公司
chooseFlag|국기 선택|Choose a flag|国旗を選択|选择国旗
rankError|순위를 불러오지 못했어요|Rankings unavailable|ランキングを取得できません|暂时无法加载排名
rankRetry|다시 시도|Retry|再試行|重试
rankPublic|회사 이름, 국기, 아바타, 레벨, 회사 가치가 공개돼요.|Your company name, flag, avatar, level and value will be public.|会社名、国旗、アバター、レベル、会社の価値が公開されます。|公司名称、旗帜、头像、等级和公司价值将公开。
myInfo|내 정보|Profile|マイ情報|我的信息
myStaff|직원|Staff|社員|员工
inventory|인벤토리|Inventory|持ち物|背包
pickJob|단축할 작업을 선택하세요|Choose a task to speed up|短縮する作業を選んでください|选择要加速的任务
noTicketJob|지금 단축권을 쓸 수 있는 작업이 없어요.|No eligible tasks right now.|今は短縮券を使える作業がありません。|当前没有可用加速券的任务。
noTickets|보유한 단축권이 없어요.|You have no tickets of this type.|この短縮券を持っていません。|暂无此类加速券。
gameInfo|게임 정보|Game info|ゲーム情報|游戏信息
gameplay|게임 진행|Gameplay|ゲーム進行|游戏进度
guestUid|게스트 UID|Guest UID|ゲストUID|游客 UID
copyUid|UID 복사|Copy UID|UIDをコピー|复制 UID
uidCopied|UID를 복사했어요.|UID copied.|UIDをコピーしました。|已复制 UID。
uidCopyFailed|UID를 복사할 수 없어요.|Couldn’t copy UID.|UIDをコピーできませんでした。|无法复制 UID。
editAvatar|내 아바타|My avatar|アバター|我的头像
avatarSave|저장|Save|保存|保存
avatarMale|남성|Male|男性|男性
avatarFemale|여성|Female|女性|女性
avatarhair|머리|Hair|髪型|发型
avatarface|얼굴|Face|顔|脸型
avatareyes|눈동자|Eyes|瞳の色|瞳色
avatarskin|피부색|Skin|肌の色|肤色
avatartint|머리색|Hair color|髪色|发色
avatarDice|무작위|Randomize|ランダム|随机
cloudTitle|클라우드 저장|Cloud save|クラウドセーブ|云存档
cloudSignIn|Google 계정으로 로그인|Sign in with Google|Google でログイン|使用 Google 登录
cloudLink|Google 계정 연결|Link Google account|Google アカウント連携|关联 Google 账号
cloudGuest|게스트 · 이 기기에 저장|Guest · Saved on this device|ゲスト・端末に保存|游客 · 保存在本机
cloudLocal|이 기기|This device|この端末|本机
cloudRemote|클라우드|Cloud|クラウド|云端
cloudSync|지금 저장|Sync now|今すぐ同期|立即同步
cloudLogout|로그아웃|Sign out|ログアウト|退出登录
cloudLogoutAsk|아직 서버에 저장되지 않은 진행도는 이 기기에만 남아요. 로그아웃할까요?|Unsynced progress will stay on this device. Sign out?|未同期の進行はこの端末にのみ残ります。ログアウトしますか？|未同步的进度仅保留在本机。退出登录吗？
cloudPick|이어갈 회사를 선택하세요|Choose a save to continue|続けるデータを選択|选择要继续的存档
cloudConfirm|선택한 진행도로 두 저장을 맞출까요?|Use this save on both devices?|選んだデータで両方を同期しますか？|将两端同步为所选存档吗？
cloudLater|나중에 선택|Choose later|後で選ぶ|稍后选择
cloudRetry|다시 시도|Retry|再試行|重试
cloud_guest|이 기기에만 저장돼요|Saved only on this device|端末のみに保存|仅保存在本机
cloud_connecting|연결 중|Connecting|接続中|连接中
cloud_synced|동기화 완료|Synced|同期済み|已同步
cloud_ready|계정 연결 완료|Account linked|連携済み|账号已关联
cloud_waiting|동기화 대기 중|Sync pending|同期待ち|等待同步
cloudGuestSwitch|로그아웃 후 게스트 이용|Sign out to play as guest|ログアウトしゲストで遊ぶ|退出账号，游客模式
onlineRequired|인터넷 연결 후 이용할 수 있어요.|Connect to the internet to continue.|インターネットに接続してください。|请连接网络后再试。
cloud_offline|기기에 저장됨 · 연결되면 재시도|Saved locally · Will retry online|端末に保存・接続後に再試行|已保存在本机 · 联网后重试
cloud_reconnect|Google에 다시 로그인해 주세요|Sign in to Google again|Google に再ログインしてください|请重新登录 Google
cloud_setup|이 버전은 Google 연결 준비 중이에요|Google sign-in is not configured|Google 連携を準備中です|尚未配置 Google 登录
cloud_loginFailed|로그인하지 못했어요. 연결과 팝업 허용을 확인하세요.|Check your connection and allow pop-ups.|接続とポップアップの許可を確認してください|请检查网络并允许弹窗
cloud_conflict|저장 선택 필요|Choose a save|データを選択|请选择存档
cloud_anotherTab|다른 탭에서 저장했어요. 이 탭을 다시 열어 주세요.|Another tab saved. Reopen this tab.|別のタブで保存済みです。開き直してください|其他标签页已保存。请重新打开
cloud_wrongUser|기존 계정으로 로그인하거나 먼저 로그아웃하세요|Use the linked account or sign out first|連携したアカウントでログインしてください|请使用已关联的账号或先退出
cloud_badSave|저장을 확인할 수 없어 동기화를 멈췄어요|Save validation failed. Sync paused.|データを確認できず同期を停止しました|存档无效，已暂停同步
cloud_tooLarge|저장 용량을 초과해 동기화가 중단됐어요.|Save too large to sync.|容量を超えたため同期を停止しました。|存档过大，已暂停同步。
screenMode|화면 방향|Orientation|画面の向き|屏幕方向
autoRotate|자동|Auto|自動|自动
portrait|세로|Portrait|縦向き|竖屏
landscape|가로|Landscape|横向き|横屏
rotateDevice|기기를 직접 돌려 주세요|Rotate your device to change the view|端末を回転してください|请旋转设备
resume|계속하기|Continue|つづきから|继续游戏
saleSign|매물|FOR SALE|売物件|出售
friendRosie|로지상회|Rosie’s Goods|ロージー商店|罗茜商行
friendBen|벤기계|Ben Machinery|ベン機械|本机械
friendEvelyn|에블린무역|Evelyn Trading|エブリン貿易|伊芙琳贸易
storyRosie|로지|Rosie|ロージー|罗茜
signRepair|간판 수리용 전선|Sign repair|看板の修理|修理招牌
marketLit|마켓 간판에 불이 켜지고 흰 밴이 들어옵니다.|The market sign lights up and a white van pulls in.|マーケットの看板が点灯し、白いバンが入ってきます。|市场招牌亮起，一辆白色厢式车驶入。
storyBen|벤|Ben|ベン|本
storyMe|나|Me|私|我
storySkip|건너뛰기|Skip|スキップ|跳过
storyRead|계속 읽기|Keep reading|読み続ける|继续阅读
storySkipGroup|이번 대화 건너뛰기|Skip this scene|この会話をスキップ|跳过本段对话
storyTitle|타이틀로|Back to title|タイトルへ|返回标题
storyQuote|견적 보기|See estimate|見積もりを見る|查看报价
storyRebuild|부품 공장 리모델링|Factory renovation|部品工場の改装|零件厂翻新
storyLot|내 첫 부품 공장|My first parts factory|初めての部品工場|我的第一座零件厂
storyPlan|낡은 작업장을 고치고 전선 기계를 다시 돌립니다.|Renovate the workshop and get the wire machine running again.|古い作業場を改装し、電線の機械をもう一度動かします。|翻新旧车间，让拉线机重新运转。
story00.0|문을 닫은 건 부모님이 남긴 공장뿐인 줄 알았다.|I thought the factory my parents left me was the only place that had closed.|閉まったのは、両親が遺した工場だけだと思っていた。|我以为关了门的，只有父母留给我的那家工厂。
story00.1|맡기신 공장 열쇠요. 저분이 공장 사러 오셨어요?|Here’s your factory key. Is he here to buy the place?|お預かりしてた工場の鍵です。あの方、工場を買いに？|这是您托我保管的工厂钥匙。那位是来买厂的吗？
story00.2|아뇨. 기계라도 따로 팔까 해서 벤 씨를 불렀어요.|No, I called Ben. I might sell the machines separately.|いえ、機械だけでも売れないかと思って、ベンさんを呼んだんです。|不是，我找本过来，想看看机器能不能单卖。
story00.3|어쩐지. 창고 지붕이 샌다니까 기계부터 걱정하시더라고요.|I mentioned the leaky roof. He asked about the machines.|道理で。倉庫が雨漏りするって言ったら、真っ先に機械の心配をしてましたよ。|难怪。我一说仓库屋顶漏雨，他就先担心起机器来了。
story00.4|참, 저 간판 좀 고치려는데 공장에 전선이 있는지 한번 봐 주실래요?|Could you check for spare wire? I need to fix that sign.|そうだ、電線が残ってないか見てもらえます？ あの看板を直したくて。|对了，能帮我看看还有电线吗？我想修修那块招牌。
story00.5|네. 있으면 열쇠 돌려드릴 때 같이 가져올게요.|Sure. If there’s any, I’ll bring it when I return the key.|はい。あれば鍵を返すときに持ってきますね。|好。有的话，还钥匙时我一起带来。
story01.0|벤 씨, 그쪽엔 전선 좀 있어요?|Ben, any wire over there?|ベンさん、そっちに電線はあります？|本，你那边有电线吗？
story01.1|전선은 한 뼘도 없어요. 전선 뽑는 기계만 남았네요.|Not an inch. Just the machine that makes it.|一本もありませんね。残ってるのは電線を作る機械だけです。|一寸都没了。就剩这台拉线机了。
story01.2|저거 팔면 얼마나… 잠깐만요. 아직도 돌아가요?|How much could I get for… Wait. Does it still run?|あれ、売ったらいくらに……待って、まだ動くんですか？|那台卖了能值……等等，它还能转？
story01.3|조금만 손보면 돼요. 작업장까지 해서 이 정도요.|Just needs a tune-up. With shop repairs, about this much.|ちょっと手を入れればね。作業場も一緒に直すと、ざっとこれくらいです。|稍微修修就行。连车间一起翻新，大概得这个数。
story01.4|공장 살 사람보다 전선 살 사람을 먼저 찾았네.|Found a buyer for the wire before I found one for the factory.|工場の買い手より先に、電線の買い手が見つかっちゃった。|工厂还没卖出去，倒先找到了买电线的人。
story02.3|어머, 전선 좀 찾아 달랬더니 공장을 다시 여셨어요?|I asked for some wire and you reopened the whole factory?|電線を探してって頼んだら……工場ごと再開したんですか？|我就请您找点电线……您把整个厂都开起来了？
story02.4|기계 팔려면 한 번은 돌려 봐야죠. 몇 롤 드릴까요?|I need to run it before I sell it. How many rolls?|機械を売るなら一度は動かさないと。電線、何巻いります？|机器要卖，总得先试试。您要几卷电线？
story02.5|그럼 한 롤이요! 한 롤도 팔아 주실 거죠?|One roll! You do sell them one at a time, right?|じゃあ、一巻ください。…一巻だけでもいいですよね？|那给我来一卷吧。……只买一卷也行吧？
story03.1|고속도로에서도 저 글씨가 읽힐까요?|Think they can read that from the highway?|高速道路からでも、あの字が読めますかね？|从高速上能看清那几个字吗？
story03.2|저 흰 차 좀 봐요. 읽었나 본데요?|See that white van? I’d say they can.|あの白い車、見て。読めたみたいね。|看那辆白车。看来是看清了。
story04.1|매주 지나다니는데, 여기 불 켜진 건 처음 봐요. 부품도 팔아요?|I drive by every week. First time it’s lit! Got any parts?|毎週通るけど、ここに明かりがついてるのは初めて。部品も売ってます？|我每周都路过，头一次见这儿亮灯。你们也卖零件吗？
story04.2|어떤 부품 찾으세요?|What parts do you need?|どんな部品をお探しですか？|您要找什么零件？
story04.3|이거랑 같은 USB 단자요. 우선 한 묶음만 써 볼게요.|USB connectors like this one. I’ll try one pack to start.|これと同じUSB端子です。まずは一組だけ試してみます。|和这个一样的USB接口。先拿一包试试。
story04.4|사장님, 왜 저를 봐요? 주문 받으셔야죠.|Why are you looking at me, boss? Take the order!|社長、私の顔見てどうするの。注文を受けなきゃ。|老板，看我做什么？快接单呀。
story05.1|아, 딱 이거예요! 목요일에 또 올게요. 몇 시에 여세요?|Perfect! I’ll be back Thursday. What time do you open?|あ、これです！ 木曜にまた来ますね。何時に開きます？|对，就是这个！我周四再来。你们几点开门？
story05.2|아침 여덟 시요.|Eight in the morning.|朝八時です。|早上八点。
story05.3|공장 열쇠는 다시 맡아 드려요?|Want me to hang on to the factory key again?|工場の鍵、またお預かりしましょうか？|工厂的钥匙还交给我保管吗？
story05.4|아뇨. 내일부턴 제가 열어야죠.|No. Starting tomorrow, I’ll be the one opening up.|いいえ。明日からは私が開けますから。|不用了。从明天起，该我来开门了。
storyEvelyn|에블린|Evelyn|エブリン|伊芙琳
storyProduce|생산하러 가기|Start production|生産へ|去生产
storyOrder|주문 보기|View order|注文を見る|查看订单
oldDepot|낡은 창고|Old warehouse|古い倉庫|旧仓库
oldGarage|낡은 차고|Old garage|古い車庫|旧车库
fixDepot|창고 수리|Repair warehouse|倉庫を修理|修理仓库
fixGarage|차고 리모델링|Restore garage|車庫を改装|翻新车库
checkOrder|주문 확인|Check order|注文を確認|查看订单
storyWarehouse|꽉 찬 공장|A Full Factory|満杯の工場|满满的工厂
story05A.1|벤 씨, 전선 네 롤은 문 앞에 쌓아 두죠. 거기만 비었네요.|Ben, let’s stack all four rolls by the door. No room left.|ベンさん、電線四巻は入口に積みましょう。そこしか空いてませんし。|本，四卷电线就堆在门口吧。只剩那儿有空了。
story05A.1early|벤 씨, 이 상자들은 문 앞에 쌓아 두죠. 거기만 비었네요.|Ben, let’s stack these boxes by the door. No room left.|ベンさん、この箱は入口に積みましょう。そこしか空いてませんし。|本，这些箱子就堆在门口吧。只剩那儿有空了。
story05A.2|그럼 우린 어디로 나가요?|How do we get out?|じゃあ、僕らはどこから出ます？|那咱俩怎么出去？
story05A.3|…옆 창고 지붕부터 고치죠.|…Let’s fix the warehouse roof next door first.|……先に隣の倉庫の屋根を直しましょう。|……还是先把隔壁仓库的屋顶修好吧。
wireRequest|전선 주문|Wire order|電線の注文|电线订单
rackSpace|공장 보관 칸|Factory slots|工場の保管枠|工厂存放位
factoryFull|완성품을 모아 둘 창고가 필요해요.|We need room for finished goods.|完成品を保管する倉庫が必要です。|需要一座仓库存放成品。
storyGarage|멈춘 트럭|The Stalled Truck|動かないトラック|熄火的卡车
story05C.1|벤 씨, 우리 트럭이요. 방금까지 잘 달리더니 시동이 안 걸려요.|Ben, our truck was running fine a minute ago. Now it won’t start.|ベンさん、うちのトラック、さっきまで走ってたのにエンジンがかからないんです。|本，我们的卡车刚才还跑得好好的，现在打不着火了。
story05C.2|키 돌리면 무슨 소리 나요? 한번 흉내 내 봐요.|What do you hear when you turn the key? Do an impression.|鍵を回すとどんな音がします？ ちょっと真似してみて。|拧钥匙时什么声音？学给我听听。
story05C.3|……|……|……|……
story05C.4|사장님?|Boss?|社長？|老板？
story05C.5|지금 흉내 낸 건데요.|That was me doing it.|今、まねしたんですけど。|我刚才就在学啊。
story05C.6|…제가 갈게요. 길 건너 차고에 리프트 있죠?|…I’ll be right over. There’s a lift in the garage across the street, right?|……今行きます。向かいの車庫にリフトありましたよね？|……我这就来。街对面车库里有举升机吧？
story05C.7|네. 근데 그 위에 낡은 트럭이 한 대 있어요. 차고 문도 반밖에 안 열리고요.|Yes, but there’s an old truck on it. And the door only opens halfway.|ええ。でも上に古いトラックが一台。車庫の扉も半分しか開きません。|有，可上面还停着一辆旧卡车。车库门也只能开一半。
story05C.8|그럼 차고 문부터 고쳐야겠네요. 위에 있는 녀석도 좀 보고요.|Then we’ll start with the door. I’ll look at that other truck too.|じゃあ扉から直しましょう。上のやつも見ておきますよ。|那先修车库门吧。上面那辆我也顺便看看。
story05D.1|시동 잘 걸려요. 리프트에 있던 차도 배터리 갈아 주니까 살아났고요.|She starts right up. The one on the lift came back to life with a new battery, too.|エンジン、一発でかかりますよ。リフトの上のもバッテリーを替えたら復活しました。|现在一打就着。举升机上那辆换了电瓶也活过来了。
story05D.2|잠깐, 그럼 우리 트럭이 두 대예요?|Wait, so we’ve got two trucks now?|えっ、じゃあうちのトラック、二台になったんですか？|等等，那我们有两辆卡车了？
story05D.3|네. 그러니까 다음에 트럭이 안 움직인다고 전화하실 땐…|Right. So next time you call to say the truck won’t move…|ええ。だから今度、トラックが動かないって電話するときは……|对。所以下次打电话说卡车不动时……
story05D.4|네?|Yeah?|はい？|嗯？
story05D.5|몇 호차인지도 좀 알려 주세요.|Tell me which truck.|何号車かも教えてくださいね。|记得告诉我是几号车。
truckFault|차고를 고치면 안에 있던 트럭까지 두 대를 쓸 수 있어요.|Fix the garage to use both trucks, including the one inside.|車庫を直せば、中のトラックも含めて2台使えます。|修好车库，算上里面那辆，就有两辆卡车可用了。
restoreFree|무료 수리|Repair for free|無料で修理|免费修理
clipOrder|로지의 첫 주문|Rosie’s first order|ロージーの初注文|罗茜的第一单
clipLights|불이 켜진 마켓|Lights at the market|灯りのともるマーケット|亮起灯的市场
clipKeys|열쇠 두 개|Two keys|二つの鍵|两把钥匙
clipTrucks|트럭 두 대|Two trucks|トラックが二台|两辆卡车
clipOther|다른 주문|A different order|別の注文|其他订单
clipBuyer|다른 바이어|A different buyer|別のバイヤー|其他买家
clipEarly|주문 전 창고 수리|Early warehouse repairs|注文前の倉庫修理|接单前修理仓库
storySam|샘|Sam|サム|萨姆
storyJun|준|Jun|ジュン|俊
stories|이야기|Stories|物語|故事
story06|두 번째 방문|Back for More|二度目の来店|再次光顾
story06A|바퀴|Wheels|キャスター|轮子
story06A.1|벤 씨, 여기 작업대 하나 더 놓을 수 있을까요?|Ben, could we fit another workbench in here?|ベンさん、ここにもう一台、作業台を置けますか？|本，这儿还能再放一张工作台吗？
story06A.2|그럼요. 바퀴도 달아 드릴게요.|Sure. I'll put wheels on it, too.|もちろん。キャスターも付けておきますよ。|当然。我再给您装上轮子。
story06A.3|바퀴는 왜요?|What for?|どうしてキャスターを？|装轮子干吗？
story06A.4|공장 팔리면 옮기셔야 하잖아요.|You'll have to move it when you sell the factory.|工場が売れたら、運び出すでしょう？|厂子卖了，您得把它搬走啊。
story06A.5|…그냥 바닥에 단단히 박아 주세요.|…Just bolt it to the floor.|……床にしっかり固定してください。|……还是用螺栓把它固定在地上吧。
buildAid|공사 지원|Build aid|工事支援|施工补助
powerFirst|전기용품 공장 완공 후 이용 가능|Finish the electrical factory first|電気用品工場の完成後に利用可能|电器厂竣工后可用
buildReserve|전기용품 공장 건설비를 남겨두세요|Save funds for the electrical factory|電気用品工場の建設費を確保しましょう|请预留电器厂建设费
story07|트럭 두 대|Two Trucks|トラック二台|两辆卡车
story08|회사 이름|A name for the company|会社の名前|公司名称
story09|첫 출근|First day|初出勤|第一天上班
story10Title|다음 공장|The Next Factory|次の工場|下一座工厂
storyMarco|마르코 선장|Captain Marco|マルコ船長|马尔科船长
storyProfessor|웰러 교수|Prof. Weller|ウェラー教授|韦勒教授
story11|창문 없는 건물|The Windowless Building|窓のない建物|没有窗户的楼
story12|트럭 몇 대로는|More than trucks|トラックだけでは|光靠卡车不够
story14|바다 건너에서도|Across the sea|海の向こうへ|漂洋过海
story15J|로봇을 만드는 이유|Why We Build Robots|ロボットを作る理由|为什么造机器人
story16|핵심 부품도 우리 손으로|A chip of our own|チップも自分たちで|自己的芯片
story17|기다릴 수 없는 물건|Too urgent to wait|待てない荷物|等不及的货物
story18|처음부터 다시 확인하는 일|One more check|もう一度、確認を|从头再检查
story19|다른 공장의 시작|Another factory opens|次の工場の始まり|另一座工厂的起点
story06.1|사장님, 저 또 왔어요. 오늘은 주문이 좀 늘었는데요.|Back again! My list is a little longer this time.|また来ました！ 今日はちょっと注文が増えたんです。|老板，我又来啦！今天要买的东西多了点。
story06.2|USB 단자, 이번엔 몇 개 드릴까요?|How many USB ports do you need this time?|USB端子、今回はいくつご用意しましょうか？|这次您要几个USB接口？
story06.3|단자는 하나면 돼요. 멀티탭 두 개도 같이 부탁해요.|Just one USB port, and two power strips, please.|端子は一つで。電源タップも二つ、一緒にお願いします。|接口一个就够了。麻烦再加两个插线板。
story06P.1|전원선은 부품 공장에서 만드는데, 멀티탭 조립 설비가 없어서요.|We make AC cords, but can’t assemble power strips here.|電源コードは部品工場で作れますが、電源タップの組立設備がなくて。|电源线能在零件厂做，可我们没有组装插线板的设备。
story06P.2|아쉽네요. 매주 여기서 둘 다 사 가려고 했거든요.|Oh, I was hoping to pick up both here every week.|残念。毎週ここで両方買えたらと思ってたんです。|真可惜。我还想每周来这儿把两样都买齐呢。
story06P.3|…매주요? 잠깐만요. 전화 한 통만 할게요.|…Every week? Just a second. Let me make a call.|……毎週ですか？ ちょっと電話してもいいですか？|……每周？稍等，我打个电话。
story06P.4|벤 씨, 전기용품 공장 지을 자리 좀 같이 봐 주실래요?|Ben, help me find a site for an electrical goods factory?|ベンさん、電気用品工場を建てる場所、一緒に探してくれませんか？|本，能陪我看看哪儿适合建电器用品厂吗？
story07.1|2호차가 창고 앞에 한참 서 있던데, 또 고장 났어요?|Truck 2 sat outside for ages. Did it break down again?|２号車、ずっと倉庫の前にいましたけど、また故障ですか？|二号车在仓库门口停了好久，又坏了？
story07.2|아뇨. 1호차가 짐을 다 내려야 2호차가 들어가거든요.|No, Truck 2 has to wait for Truck 1 to finish unloading.|いえ、１号車が荷物を下ろし終わるまで、２号車は入れないんです。|没坏。得等一号车卸完货，二号车才能进去。
story07.3|창고 넓히는 김에 문도 하나 더 내죠. 두 대가 같이 짐 내리게요.|Let’s add another door so both trucks can unload at once.|倉庫を広げるついでに、入口も一つ増やしましょう。２台同時に荷下ろしできるように。|扩建仓库时再开扇门吧。这样两辆车就能一起卸货了。
story08.1|사장님, 우리 마켓이 언제부터 본사였어요?|Since when is the market your headquarters?|社長、うちの店、いつから本社になったんですか？|老板，咱们这市场什么时候成您公司总部了？
story08.2|본사요? 무슨 말씀이세요?|Headquarters? What do you mean?|本社って、どういうことですか？|总部？怎么回事？
story08.3|처음엔 열쇠 하나만 맡았는데, 이젠 사장님 찾는 전화며 손님이며 다 저한테 와요.|It was just a key. Now I get all your calls and visitors.|最初は鍵を預かっただけなのに、今じゃ社長宛ての電話もお客さんも、みんなうちに来るんですよ。|起初我就帮您保管一把钥匙。现在找您的电话和客人全到我这儿来了。
story08.4|…제가 너무 많이 맡겼네요. 이제 본사 자리 좀 알아볼게요.|…I've put a lot on you. I'll find a spot for our HQ.|……すっかりお任せしちゃいましたね。そろそろ本社を建てる場所を探します。|……真是太麻烦您了。我这就去找块地建总部。
story08.5|그럼 딱 하나만 더 맡겨요. 간판에 회사 이름은 뭐라고 쓸까요?|Leave one more thing to me. What name goes on the sign?|じゃあ、もう一つだけ任せてください。看板に書く会社の名前は？|那就再交给我一件事吧。招牌上写什么公司名？
story09.1|면접 보러 온 샘이에요. 다른 분들은 아직 출근 전이세요?|I'm Sam, here for the interview. Am I the first one in?|面接に来たサムです。皆さんはまだ出勤前ですか？|您好，我是来面试的萨姆。其他人还没来上班吗？
story09.2|아뇨. 전 직원이 다 출근했어요.|No, the whole team's here.|いえ、もう全員出勤してますよ。|没有啊，全公司的人都到齐了。
story09.3|…사장님밖에 안 보이는데요?|…But I only see you.|……社長しか見当たりませんけど？|……可我只看见您一个人啊？
story09.4|네. 샘 씨가 오시면 둘이죠.|Right. Join me and there'll be two of us.|ええ。サムさんが来てくれたら、二人です。|对啊。你来了，咱们就有两个人了。
story09.5|그럼 제가 한 군데 맡을게요. 어느 공장으로 갈까요?|I'll take one of the factories. Which one should I go to?|じゃあ、一つは私が担当します。どの工場に行けばいいですか？|那我来管一家吧。您看我去哪家工厂？
hireSam|샘 채용 · 무료|Hire Sam · Free|サムを採用（無料）|免费聘用萨姆
story10.1|센서 공장 몫까지 빼고 보니… 이제 남는 전기는 없네요.|Counting the sensor factory, too? No power to spare now.|センサー工場の分も引くと…もう余裕はありませんね。|算上传感器工厂的用电量……就没有多余的电了。
story10.2|그럼 공장 하나는 멈춰야 해요?|Do we have to shut one of the factories down?|じゃあ、どこか一つ止めないといけませんか？|那得停掉一家工厂吗？
story10.3|아뇨, 다 돌리세요. 다음 공장만 안 지으시면 돼요.|Keep them all running. Just don’t build another one.|いえ、全部動かせますよ。次の工場さえ建てなければね。|不用，都能照常开工。只要您不再建新厂就行。
story10.4|그건 곤란한데요. 우리 발전 시설에 투자해서 전기를 더 만들죠.|No deal. Let’s invest in our power station to boost output.|それは困りますね。うちの発電施設に投資して、発電量を増やしましょう。|那可不行。咱们给现有的发电设施投点钱，多发点电吧。
story11.1|교수님, 공기청정기를 만들어 보려고요. 시험실 좀 빌릴 수 있을까요?|Professor, could I use your lab to test an air purifier?|先生、空気清浄機を作りたくて。試験室をお借りできますか？|教授，我想做台空气净化器。能借用一下试验室吗？
story11.2|그런데 왜 여기까지 오셨어요? 그 동네에 연구소가 있잖아요.|You came all this way? There’s a lab in your town.|わざわざここまで？ そちらの町にも研究所がありますよ。|怎么跑这么远来了？你们镇上就有研究所啊。
story11.3|저희 동네에 연구소가 있다고요?|Wait, we have a lab?|うちの町に研究所が？|我们镇上有研究所？
story11.4|마켓 뒤에 창문 하나 없는 건물, 아시죠? 거기서 제가 첫 실험을 했어요.|Behind the market. No windows. I did my first test there.|市場の裏の、窓のない建物ですよ。私が初めて実験した場所です。|市场后面那栋没窗户的楼，记得吗？我第一次做实验就在那儿。
story11.5|거긴 창고인 줄 알았는데요. 문 닫은 지 꽤 됐을 텐데…|I thought that was a warehouse. It’s been shut for years…|倉庫かと思ってました。ずいぶん前から閉まったままで…|我还以为那是仓库呢。都关门好多年了……
story11.6|거기 먼지 농도를 재던 시험실이 있어요. 그 방부터 고쳐 쓰면 어떨까요?|We tested dust levels there. Why not fix up that room first?|あそこに粉じん濃度を測る試験室があるんです。まずはそこを直してみては？|那儿有间测粉尘浓度的试验室。先把那间修好，怎么样？
story12.1|이번엔 저희 전국 지점에 다 넣고 싶어요. 한꺼번에 보내실 수 있어요?|We’d like to stock every branch nationwide. Can you ship it all at once?|今度は全国の支店に置きたいんです。一度に送れます？|这次想给全国的分店都铺货。能一次发过来吗？
story12.2|한꺼번에요? 그럼 트럭이 몇 대나 필요할까요?|All at once? How many trucks would we need for that?|一度にですか？ それならトラックは何台必要でしょう？|一次运完？那得用多少辆卡车呢？
story12.3|저도 세다가 말았어요. 혹시 거기 화물열차 서요?|I lost count too. Do freight trains stop there?|私も途中で数えるのをやめました。そちら、貨物列車は停まります？|我也数到一半就放弃了。你们那儿停货运列车吗？
story12.5|벤 씨, 옛날에 역 있던 자리는 아직 비어 있죠?|Ben, is the old station site still vacant?|ベンさん、昔の駅の跡地、まだ空いてますよね？|本，老车站那块地还空着吧？
story12.6|네. 딱 자리만요. 선로도 새로 깔고 터미널도 지어야 해요.|Just the site, yes. We’ll need new tracks and a terminal.|土地だけはね。線路も敷き直して、ターミナルも建てないと。|就剩地了。得重新铺轨，还得建货运站。
story12.7|큰 공장 문 닫던 날, 마지막 기차에 기계까지 다 싣고 갔어요.|The day the big factory closed, they loaded the machines onto the last train.|大きな工場が閉まった日、最後の列車に機械を積んでいったのよ。|大工厂关门那天，他们把机器装上了最后一趟列车。
story12.8|오늘은 저희가 만든 걸 싣고 가네요.|Today we’re loading the things we made.|今日は私たちの作ったものを積んで送り出すんですね。|今天装上车的，是我们自己造的东西。
story12.9|첫 화물 받았어요. 지점마다 다음 기차는 언제 오냐고 난리예요.|The first shipment’s here. Every branch wants to know when the next train’s coming.|初荷、届きました。各支店から次の列車はいつかって、電話が鳴りっぱなしです。|第一批货收到了。各分店都在追问下一趟车什么时候来。
story14.1|분류 장치에 쓸 자석, 이 도시엔 재료가 없어요.|We can't get the metal for our sorter magnets here.|選別機の磁石に使う金属が、この街にはありません。|分拣机的磁铁需要一种金属，这座城里找不到。
story14.2|그럼 어디까지 가야 하죠?|How far do we have to go?|じゃあ、どこまで行けば？|那得去多远？
story14.3|저 등대 너머요. 육지에선 안 보이는 섬이 있거든요.|Past that lighthouse. There's an island out of sight.|あの灯台の向こう。陸からは見えない島があるんです。|过了那座灯塔。有座岛，在陆地上看不见。
story14.4|마르코 선장이에요. 배는 제가 댈게요.|Captain Marco. I'll bring the ship.|船長のマルコです。船は私が出します。|我是马尔科船长。船就交给我吧。
story14.5|그럼 우린 여기 부두를 짓죠.|Then we'll build a dock right here.|じゃあ、ここに船着き場を造りましょう。|那我们就在这儿建个码头。
story14.6|자수정섬에서 네오디뮴을 구해 올게요.|I'll get us neodymium from Amethyst Isle.|紫水晶島でネオジムを仕入れてきます。|我去紫晶岛把钕带回来。
story14.7|선장님, 지도 끝에 저 점들도 다 섬이에요?|Captain, are those dots at the edge all islands?|船長、地図の端にある点も全部、島ですか？|船长，地图边上那些点也都是岛吗？
story14.8|그럼요. 일단 첫 항로부터 그어 볼까요?|Every one. Shall we chart our first course?|ええ。まずは最初の航路を引いてみましょうか。|可不是嘛。先来画出第一条航线吧？
story14.9|첫 화물 도착! 자, 하나 들어 봐요.|First cargo's in! Here, pick one up.|最初の荷が着きましたよ！ さあ、一つ持ってみて。|第一批货到了！来，拿一块试试。
story14.10|이 작은 게 왜 이렇게 무거워요?|How can something so small weigh so much?|こんなに小さいのに、どうしてこんなに重いんです？|这么小一块，怎么这么重？
story14.11|이거면 분류 장치에 들어갈 자석을 만들 수 있어요!|Now we can make the magnets for our sorter!|これで選別機の磁石が作れます！|有了这个，就能做分拣机的磁铁了！
story14.12|다음엔 지도에 점 하나 더 찍어 봐요.|Next time, let's put another dot on that map.|次は地図にもう一つ、印をつけましょう。|下次，我们再在地图上标个点。
story15J.1|전에 말씀드린 연구소, 잘 쓰고 계시죠?|How’s that lab working out for you?|前にお話しした研究所、役に立ってますか？|上次跟您说的那间研究所，用得还顺手吧？
story15J.2|네. 벌써 좀 좁은데요.|It’s great. Getting a little crowded already.|ええ。もうちょっと狭くなってきましたけど。|挺好，就是已经有点挤了。
story15J.3|마침 제 제자 하나가 거기서 일하고 싶다네요.|One of my students would love to work there.|ちょうど教え子が一人、そちらで働きたいそうです。|正好，我有个学生想去您那儿工作。
story15J.4|저희 회사요?|At our company?|うちの会社で？|来我们公司？
story15J.5|네. 자기가 만든 로봇이 실제로 일하는 걸 보고 싶다면서요.|Yes. He wants to see his robots at work on a real line.|ええ。自分のロボットが現場で働く姿を見たいそうで。|对，他想亲眼看看自己做的机器人在工厂里干活。
story15J.6|여기선 제가 만든 로봇을 직접 써 볼 수 있다고 들었어요.|I hear I could put my robots to work here.|ここなら自分のロボットを実際に使ってみられると聞きました。|听说在这儿，我能让自己做的机器人派上用场。
story15J.7|마침 사람 손이 좀 부족하긴 해요.|We could use a few extra hands.|ちょうど人手が足りなくて。|我们正好有点缺人手。
story15J.8|저기 빈 상자 들고 뛰어가는 친구부터 좀 도와주세요.|See that guy running with empty boxes? Help him first.|空き箱を抱えて走ってる彼、まず助けてあげてください。|看见那个抱着空箱子跑的小伙子了吗？先帮帮他吧。
story15J.9|…저거 매일 하는 일이에요?|…Does he do that every day?|…あれ、毎日やってるんですか？|……他每天都得这么跑吗？
story16.1|이 작은 칩 하나 때문에 보드를 통째로 다시 그리고 있어요.|I’m redesigning the whole board because of this tiny chip.|この小さなチップ一つのために、基板を丸ごと描き直してます。|就为了这颗小芯片，我得把整块板子重画一遍。
story16.2|또요? 지난번에 맞춰 둔 칩은요?|Again? What about the one we picked last time?|また？ この前合わせたチップは？|又要改？上次配好的芯片呢？
story16.3|그거 올해까진 계속 나온다면서요?|Weren’t they making it through the end of the year?|年内は作るって言ってましたよね？|不是说要生产到年底吗？
story16.4|어제가 마지막 출하였대요. 이럴 땐 제가 직접 만들어 버리고 싶어요.|Last shipment went out yesterday. Times like this I’d love to make it myself.|昨日が最終出荷だったそうです。こうなると自分で作りたくなりますね。|昨天就发完最后一批了。这种时候真想自己做。
story16.5|그럼 이번엔 칩을 그려 봐요. 직접 만들려면 뭐부터 갖춰야 할지도요.|Then draw up the chip this time. And a list of what we’ll need to make it.|じゃあ今度はチップを描きましょう。自分で作るのに必要なものも書き出して。|那这次就画芯片吧。也列一列自己做得先准备些什么。
story17.1|PC랑 미니 LED 모니터, 제일 빠른 배로 보내면 언제 도착하죠?|When can the fastest ship get the PCs and monitors there?|PCとミニLEDモニター、最速の船ならいつ届きます？|电脑和迷你 LED 显示器，走最快的船什么时候到？
story17.2|다음 주요. 저쪽에서 언제까지 달래요?|Next week. When do they need them?|来週です。先方の希望は？|下周。对方什么时候要？
story17.3|어제요. 새 사무실에 책상만 있고 일을 못 한대요.|Yesterday. The new office has desks and no way to work.|昨日です。新しいオフィスには机しかなくて、仕事ができないそうです。|昨天。新办公室只有桌子，没法开工。
story17.4|벌써 세 군데서 비행기로 보내 달래요. 공항 부지, 같이 보러 가시죠.|Three customers have asked for air freight already. Let’s check out the airport site.|もう三社から空輸の依頼が来てます。空港の用地を見に行きましょう。|已经有三家要求空运了。一起去看看机场用地吧。
story17.5|활주로 끝까지 다 켰어요. 멀리서도 잘 보일까요?|The runway’s lit all the way to the end. Can they see it from out there?|滑走路の端まで点けました。遠くからでもよく見えますかね？|跑道尽头的灯也亮了。离得远能看清吗？
story17.6|저기 한 대 들어오네요. 이번엔 하늘에서요.|There’s one coming in. From the sky this time.|一機、来ましたよ。今度は空から。|有一架过来了。这回是从天上。
story18.1|이 시험용 기판 좀 봐요. 여기, 머리카락보다 가는 금 보이세요?|Look at this test board. See that crack? Thinner than a hair.|この試験用基板を見て。ここ、髪の毛より細いひびが見えます？|看看这块测试板。这儿有条比头发还细的裂纹，看得见吗？
story18.2|세워 놓으니까 보이죠. 저쪽 공장에선 눈 깜빡할 새에 지나가요.|When it’s still, yes. On their line it goes by in a blink.|止めておけばね。先方の工場じゃ、まばたきの間に通り過ぎますよ。|停下来当然看得见。可在他们厂里，一眨眼就过去了。
story18.3|우리 카메라가 잡아내는지 그 속도로 한번 돌려 보죠.|Let’s try it at that speed and see if our camera catches it.|うちのカメラで見つけられるか、その速さで流してみましょう。|咱们就按那个速度跑一遍，看看我们的相机能不能拍到。
story19.1|보내 주신 설비로 첫 제품이 나왔대요. 사진 한 장 보냈는데, 보셨어요?|They just made their first product with your equipment. Did you see the photo they sent?|納めた設備で最初の製品ができたそうです。送ってくれた写真、見ました？|他们用你们的设备做出了第一件产品。发来的照片看了吗？
story19.2|제품은 조그만데 상자가 왜 이렇게 큰가 했더니… 다들 서명을 했네요.|I wondered why such a tiny thing needed such a big box… Everyone signed it.|小さな製品なのにずいぶん大きな箱だと思ったら……みんなのサイン入りですね。|我还想这么小的东西怎么装这么大的箱子……原来大家都签了名。
story19.3|로비에 전선 한 롤짜리 주문서 있죠? 이 사진, 그 옆에 걸면 어때요?|Remember that order for one roll of wire in the lobby? How about hanging this photo next to it?|ロビーに電線一巻の注文書がありますよね？ この写真、その隣に飾りませんか？|大厅里不是挂着那张只订了一卷电线的订单吗？把这张照片挂在旁边怎么样？
story19.4|사장님, 방금 한 분이 마켓에 공장 열쇠를 맡기고 가셨어요.|Boss, someone just left a factory key with me at the market.|社長、さっきマートで工場の鍵をお預かりしたんです。|老板，刚才有人来市场，把工厂钥匙托我保管了。
story19.5|그분도 공장 팔러 오셨대요?|Are they here to sell their factory too?|その人も工場を売りに来たんですか？|那位也是来卖厂的吗？
story19.6|아뇨. 내일 아침 여덟 시에 기계가 먼저 온대요. 문 좀 열어 달라고요.|No, the machines get here first, at eight tomorrow morning. They need someone to open up.|いいえ。明日の朝八時に機械が先に届くんですって。誰かに開けてほしいって。|不是。明早八点机器先到，想找人帮忙开个门。
story19.7|그럼 열쇠 저 주세요. 내일은 제가 열게요.|Then give me the key. I’ll open up tomorrow.|じゃあ鍵をください。明日は私が開けます。|那把钥匙给我吧。明天我来开门。
storyArrival|창고 앞에 도착했다.|I arrive at the warehouse.|倉庫の前に着いた。|我来到了仓库门前。
storyOther|여기 적어 왔어요. 일단 이만큼만 부탁해요.|I wrote it down here. Just this much for now, please.|ここに書いてきました。まずはこれだけお願いします。|我都写在这里了。先按这个量来吧。
storyReturn|잘 받았어요. 다음엔 아침에 들를까 하는데, 몇 시에 여세요?|Got it, thanks. I’d like to stop by in the morning next time. What time do you open?|受け取りました。次は朝に寄りたいんですが、何時から開いてますか？|收到了，谢谢。下次想早上过来，你们几点开门？
firstBuild|리모델링|Renovate|改装する|翻新
firstOrder|로지의 첫 주문|Rosie’s first order|ロージーの初注文|罗茜的第一单
firstThanks|“첫 주문서예요. 잘 뒀다가 나중에 액자에 걸어 두세요!”|“Your first order slip! Keep it safe. You’ll want to frame it someday!”|「最初の注文書ですよ。大事に取っておいて、いつか額に入れてくださいね！」|“这是您的第一张订单。收好啦，以后记得裱起来！”
producePause|가동 중지|Pause line|一時停止|暂停生产
flow|재료 투입 → 조립 → 검사 → 포장|Supply → Assembly → Test → Pack|材料 → 組立 → 検査 → 梱包|投料 → 组装 → 检验 → 包装
productInfo|제품 정보|Product info|製品情報|产品信息
orderProgress|주문 준비|Order progress|注文の準備|订单进度
itemStock|보유 수량|In stock|所持数|持有数量
continuous|연속 생산|Batch production|連続生産|连续生产
holdFill|길게 눌러 빈칸 채우기|Hold to fill slots|長押しで空き枠に追加|长按填满空位
pickupLesson|완성품 칸이 꽉 차거나 제작이 모두 끝나면 트럭이 자동으로 수거하러 와요. 창고에 자리가 없으면 빈자리가 날 때까지 기다려요.|When the output slots fill up or production ends, a truck collects the goods. If storage is full, pickup waits for space.|完成品の置き場が満杯になるか、生産がすべて終わるとトラックが回収に来ます。倉庫が満杯なら空きができるまで待ちます。|成品栏满了或全部生产完成时，卡车会自动来收取。仓库满了就等有空位再收取。
lessonManager|관리자 배치|Manager assigned|管理者を配置|派驻管理员
lessonOn|자동 수거 켜짐|Auto pickup on|自動回収オン|已开启自动收取
lessonStore|창고로 운반|To storage|倉庫へ運搬|运往仓库
restockUnlocked|5성 공장에 관리자 2명을 배치하면 자동 재고를 켤 수 있어요.|Assign 2 managers to a 5★ factory to use auto restock.|★5の工場に管理者を2人配置すると自動補充が使えます。|在五星工厂安排两名经理即可开启自动补货。
stockTargets|자동 재고 유지|Auto restock|在庫の自動補充|自动补货
stockManage|자동 재고|Restock|自動補充|自动补货
stockProduct|제품|Product|製品|产品
stockTotal|현재|Now|現在|当前
stockSetting|설정|Set|設定|设置
stockGoal|목표 재고|Target|目標在庫|目标库存
stockStop|끄기|Off|オフ|关闭
stockApply|목표 저장|Save targets|目標を保存|保存目标
stockSaved|목표 재고를 저장했어요.|Stock targets saved.|目標在庫を保存しました。|已保存目标库存。
queueFull|생산 칸이 가득 찼어요|All slots are full|生産枠がいっぱいです|生产位已满
schedule|생산 순서|Production queue|生産順|生产队列
parallel|동시 생산|At once|同時生産|同时生产
finishedSlots|완성품 보관|Finished goods|完成品置き場|成品暂存
slotHelp|왼쪽 제품을 눌러 칸을 채워요|Tap a product on the left to fill a slot|左の製品をタップして追加|点击左侧产品填入空位
outputHelp|완성품을 수거하면 생산이 이어져요|Collect finished goods to resume|完成品を回収すると再開します|收取成品后继续生产
wiki|기획 위키|Wiki (KO)|企画Wiki (韓)|策划维基 (韩)
vip|VIP 바이어|VIP buyer|VIPバイヤー|VIP买家
tradeOpen|첫 계약|First contract|初契約|首单
tradeLive|개통|Open|開通|已开通
factorySend|직송|Direct|直送|直送
factoryFreight|공장 직송|Direct shipment|工場直送|工厂直送
cargoPutOne|1개 넣기|Load 1|1個積む|装1个
cargoPutAll|전부 넣기|Load all|全て積む|全部装入
cargoAll|보유분 보내기|Send available|在庫を送る|发送库存
cargoFinal|보내면 회수할 수 없어요|Sent goods cannot be returned|発送後は戻せません|发出后无法撤回
railMaterialsReady|철도 자재 납품 가능|Rail supplies ready|鉄道資材を納品可能|铁路建材可交付
railBuild|복선 증설|2nd track|複線化|增建复线
railFirst|1호 열차|Train 1|列車1|1号列车
railSecond|2호 열차|Train 2|列車2|2号列车
railBed|선로 기초|Track bed|線路基礎|轨道地基
railSignal|신호 설비|Signals|信号設備|信号设备
railDrive|구동 장치|Drives|駆動装置|驱动装置
railLack|자재 부족|Need more|資材不足|材料不足
railRush|다음 열차 단축|Call train early|到着を早める|提前到站
nextTrain|다음 열차까지|Next train in|次の列車まで|距下一班列车
railWaitOrder|도착 #분 전부터 주문 상품이 보여요.|Products appear # minutes before arrival.|到着#分前に注文商品が表示されます。|列车到站前#分钟公布所需商品。
railNextGoods|다음 열차 주문 상품|Next train’s products|次の列車の注文商品|下一班列车所需商品
railQuantity|주문 수량은 열차가 도착하면 공개돼요.|Quantities appear when the train arrives.|注文数は列車の到着時に分かります。|列车到站后公布所需数量。
nextShip|다음 선박까지|Next ship in|次の船まで|距下一班船
nextFlight|다음 항공편까지|Next flight in|次の便まで|距下一航班
cargoReward|완납 보상|Full order|完納報酬|交齐奖励
trainArriving|열차 진입 중|Arriving|列車進入中|列车进站中
trainArrived|화물열차 도착|Freight train arrived|貨物列車が到着|货运列车已到站
trainDeparted|화물열차 출발|Train departed|貨物列車が出発|货运列车已发车
watchTrain|열차 보기|View train|列車を見る|查看列车
freightCloses|접수 마감|Closes in|受付終了まで|接单截止
freightDirect|직송|Direct|直送|直送
tradeCargo|화물 계약|Freight contracts|貨物契約|货运合同
tourReward|완주 보상|Tour reward|周回報酬|环游奖励
tradeTour|세계 일주|World tour|世界一周|环球之旅
guideStore|창고 업그레이드|Upgrade storage|倉庫を強化|升级仓库
guideVIP|VIP 납품|VIP deliveries|VIP納品|VIP 交货
guideGrid|시설 완공|Utility ready|施設完成|设施完工
guideFactory|공장 완공|Open factory|工場完成|工厂竣工
routines|미션|Tasks|ミッション|任务
routinesTitle|일일 미션|Daily Missions|デイリーミッション|每日任务
achievements|업적|Achievements|実績|成就
achievementComplete|달성 완료|Completed|達成済み|已达成
achievementNext|다음 Lv.{0}|Next Lv.{0}|次のLv.{0}|下一级 Lv.{0}
achievementUnclaimed|미수령 {0}개|{0} unclaimed|未受取 {0}件|待领 {0} 份
routineRewardCount|수령 가능 {0}개|{0} rewards ready|受取可能 {0}件|有 {0} 份奖励可领取
routineDay|일일|Daily|デイリー|每日
routineBoxes|자재 상자|Boxes|資材箱|材料箱
routineTitle|건설 재료 상자|Supply boxes|建設資材箱|建造材料箱
routineReset|초기화까지|Resets in|更新まで|距离重置
dailySaved|이전 보상 포함|Incl. past rewards|前日分含む|含往日奖励
routinePoints|포인트|Points|ポイント|积分
routine_xp|경험치 획득|Earn XP|経験値を獲得|获得经验值
routine_make|제품 생산|Make products|製品を生産|生产产品
routine_play|플레이 시간(분)|Play time (min)|プレイ時間（分）|游戏时间（分钟）
routine_orders|일반 바이어 주문 완료|Regular orders|通常注文を完納|完成普通买家订单
routine_vip|VIP 바이어 주문 완료|VIP orders|VIP注文を完納|完成VIP买家订单
routine_boost|할증 바이어 주문 완료|Premium orders|割増注文を完納|完成高价买家订单
routine_sales|매출|Sales|売上|销售额
routine_post|채용공고 진행|Post a job|求人を掲載|发布招聘
routine_rail|철도 주문 완료|Rail orders|鉄道注文を完納|完成铁路订单
routine_achievement|업적 1회 달성|Earn 1 achievement level|実績を1段階達成|达成1级成就
routineBasic|기본 상자|Basic|基本箱|基础箱
routinePlus|고급 상자|Deluxe|上級箱|高级箱
routinePro|특급 상자|Premium|特級箱|特级箱
routineRoll|무작위 자재|Materials|ランダム資材|随机材料
routineOdds|일반 각 {0}% · 고급 각 {1}%|Common {0}% each · Rare {1}% each|通常 各{0}%・高級 各{1}%|普通每种 {0}% · 高级每种 {1}%
routineStored|게임 정보 → 내 정보에서 상자를 열 수 있어요.|Open boxes in Game info → Profile.|ゲーム情報 → マイ情報で資材箱を開こう|在游戏信息 → 我的信息中开启材料箱。
routineOpenAll|모두 열기|Open all|すべて開ける|全部开启
routineOpen|하나 열기|Open one|1個開ける|开启一个
missionOpen|해금|Unlocked|開放|已解锁
mission|성장 미션|Missions|ミッション|成长任务
claim|보상 받기|Claim|受け取る|领取
missionPick|생산품 수거|Pickup trips|製品を回収|收取产品
missionSale|주문 납품|Deliver orders|注文を納品|完成订单
missionWire|전선 납품|Deliver wire|電線を納品|交付电线
missionWireTrip|전선 배송 중|Wire in transit|電線を配送中|电线配送中
missionRevenue|누적 매출|Total sales|累計売上|累计销售额
missionLevel|회사 레벨|Company level|会社レベル|公司等级
missionPlant|전기용품 공장 완공|Build electrical goods factory|電気用品工場を建設|建造电器用品厂
missionPartsUpgrade|부품 공장 ★★|Parts factory ★★|部品工場を★2に|零件厂升至2星
missionHQ|본사 설립|Found HQ|本社を設立|成立总部
autoPickup|자동 수거|Auto pickup|自動回収|自动收取
missionPickup|자동 수거 켜기|Enable auto pickup|自動回収をオン|开启自动收取
missionManager|나를 공장에 배치|Assign yourself|自分を工場に配置|派自己管理工厂
missionSpace|창업 특전|Founder bonus|創業特典|创业奖励
goal|다음 목표|Next goal|次の目標|下个目标
ship|납품하기|Deliver|納品する|交货
dispatch|트럭 부르기|Call truck|トラックを呼ぶ|呼叫货车
order|마켓|Market|市場|市场
market|마켓|Market|市場|市场
discard|버리기|Discard|捨てる|丢弃
mixed|묶음 주문|Mixed orders|セット注文|组合订单
railCoins|철도 수입|Rail income|鉄道収入|铁路收入
marketOrderPrice|마켓 판매가|Market sales|マーケット売価|市场售价
buyerWaitTime|바이어 재방문 대기 시간|Buyer return time|バイヤー再訪待ち時間|买家再次到访等待时间
allIncome|모든 수입|All income|すべての収入|所有收入
buyerStayTime|체류 시간|Buyer stay|滞在時間|停留时间
buyerSlots|바이어 자리|Buyer slots|バイヤー枠|买家席位
mapOrders|지도에 주문 표시|Show orders on map|マップに注文を表示|在地图上显示订单
orderReady|납품 가능|Ready to deliver|納品可能|可交货
orderPending|납품 준비 중|Not ready to deliver|納品準備中|暂不可交货
mapKind_boost|할증|Premium|割増|高价
mapKind_premium|특급|Express|特急|特急
mapKind_bonus|기존|Legacy|旧注文|旧单
mapKind_firstOrder|첫 주문|First|初注文|首单
mapKind_signRepair|수리|Repair|修理|维修
premium|특급|Express|特急|特急
bonus|기존 주문|Legacy order|旧注文|旧订单
boost|할증 주문|Premium orders|割増注文|高价订单
standard|일반|Standard|通常|普通
truck|운송 중|In transit|輸送中|运输中
returning|창고 복귀 중|To warehouse|倉庫へ帰還中|返回仓库
freight|철도|Rail|鉄道|铁路
portImport|수입|Import|輸入|进口
portFleet|선단|Fleet|船団|船队
seaOverview|전체 해역|Ocean overview|海域全体|全海域
seaZoomIn|확대|Zoom in|拡大|放大
seaZoomOut|축소|Zoom out|縮小|缩小
seaTrade|해상 무역|Maritime trade|海上貿易|海上贸易
seaTrade0|광석 선적항|Ore terminal|鉱石積出港|矿石装运港
seaTrade1|제련항|Smelting port|製錬港|冶炼港
seaTrade2|석영 수출항|Quartz terminal|石英輸出港|石英出口港
seaTrade3|희토류 정제항|Rare earth refinery|希土類精製港|稀土精炼港
seaUnit|매입 단가|Unit cost|仕入単価|采购单价
seaLoad|선적량|Cargo|積載量|装货量
seaTrip|왕복 시간|Round trip|往復時間|往返时间
seaOut|출항 중|Outbound|往航中|出航中
seaIn|귀항 중|Inbound|帰航中|返航中
portMoored|정박 중|Docked|停泊中|已停靠
portSail|출항|Set sail|出航|出航
portCollect|수령|Collect|受取|领取
portBuy|선박 구매|Buy ship|船を購入|购买船只
portYield|보장 수량|Guaranteed|確定数量|保底数量
portFirst|첫 항해|First trip|初航海|首次航行
portStock|보유|In stock|所持|库存
portBusy|빈 배 없음|No idle ship|空き船なし|无空闲船只
portArrived|도착|Arrived|到着|已到港
portOre0|네오디뮴|Neodymium|ネオジム|钕
portOre1|코발트|Cobalt|コバルト|钴
portOre2|고순도 석영|Pure quartz|高純度石英|高纯石英
portOre3|세륨|Cerium|セリウム|铈
portIsland0|자수정섬|Amethyst Isle|紫水晶島|紫晶岛
portIsland1|푸른 절벽|Blue Cliffs|青の断崖|蓝崖
portIsland2|유리 해협|Glass Strait|ガラス海峡|琉璃海峡
portIsland3|서린섬|Seorin Isle|ソリン島|瑞麟岛
atlasHome|우리 공항|Home base|本拠空港|本地机场
airFullMap|세계지도|World map|世界地図|世界地图
airFit|항로 보기|Fit route|航路を表示|查看航线
atlasJFK|뉴욕|New York|ニューヨーク|纽约
atlasLoad|적재 중|Loading|積込中|装货中
atlasOut|수출 비행|Outbound|往路|去程
atlasIn|귀항 중|Inbound|帰港中|返航中
atlasFRA|프랑크푸르트|Frankfurt|フランクフルト|法兰克福
atlasICN|인천|Incheon|仁川|仁川
atlasGRU|상파울루|São Paulo|サンパウロ|圣保罗
atlasDXB|두바이|Dubai|ドバイ|迪拜
atlasSIN|싱가포르|Singapore|シンガポール|新加坡
atlasNBO|나이로비|Nairobi|ナイロビ|内罗毕
atlasSYD|시드니|Sydney|シドニー|悉尼
atlasCDG|파리|Paris|パリ|巴黎
southPort|항만|Port|港湾|港口
airport|공항|Airport|空港|机场
airOrderTitle|공항 수출|Air exports|空港輸出|空运出口
airOrderLoad|수출 화물|Export cargo|輸出貨物|出口货物
airOrderNext|다음 화물|Next cargo|次の貨物|下一批货物
airOrderRetry|마감 종료 · 다음 화물|Missed flight · Next cargo|受付終了・次の貨物|已截止 · 下一批货物
worldMap|전체 지도|World map|全体マップ|全景地图
parking|후진 주차 중|Backing in|バック駐車中|倒车入库
outbound|마켓으로 이동 중|To market|市場へ配送中|运往市场
loading|상차 중|Loading|積み込み中|装货中
sold|납품 완료|Delivered|納品完了|交货完成
revenue|판매액|Revenue|売上|收入
spent|지출|Spending|支出|支出
profit|현금 증감|Cash flow|収支|现金流
refresh|교체|Replace|交代|更换
storage|창고|Storage|倉庫|仓库
prevPlant|이전 공장|Previous factory|前の工場|上一座工厂
nextPlant|다음 공장|Next factory|次の工場|下一座工厂
upgradeReady|업그레이드 가능|Upgrade available|強化可能|可升级
expand|업그레이드|Upgrade|強化|升级
companyLv|회사 레벨|Company level|会社レベル|公司等级
levelShort|회사 레벨|Level|会社レベル|公司等级
expansionInfo|업그레이드 조건|Upgrade details|強化条件|升级条件
materials|업그레이드 자재|Upgrade parts|強化資材|升级材料
part0|철골|Beam|鉄骨|钢梁
part1|목재|Timber|木材|木材
part2|못|Nails|釘|铁钉
part3|벽돌|Bricks|レンガ|砖块
part4|시멘트|Cement|セメント|水泥
part5|합금판|Alloy plate|合金板|合金板
part6|강화유리|Toughened glass|強化ガラス|钢化玻璃
part7|정밀기어|Precision gear|精密ギア|精密齿轮
gemPile|보석 더미|Gem pile|宝石の山|宝石堆
gemBox|보석 상자|Gem crate|宝石の箱|宝石箱
gemTruck|보석 트럭|Gem truck|宝石トラック|宝石卡车
cashPile|캐시 더미|Coin pile|コインの山|金币堆
cashBox|캐시 상자|Coin crate|コインの箱|金币箱
cashTruck|캐시 트럭|Coin truck|コイントラック|金币卡车
cashTab|캐시|Cash|資金|现金
bundles|패키지|Packs|パック|礼包
builderPack|건설 패키지|Builder pack|建設パック|建设礼包
builderPack2|고급 건설 패키지|Pro builder pack|上級建設パック|高级建设礼包
builderPack3|최상급 건설 패키지|Elite builder pack|特級建設パック|顶级建设礼包
builderPack4|특급 건설 패키지|Master builder pack|最高級建設パック|至尊建设礼包
growthPack2|고급 성장 패키지|Pro growth pack|上級成長パック|高级成长礼包
growthPack3|최상급 성장 패키지|Elite growth pack|特級成長パック|顶级成长礼包
growthPack4|특급 성장 패키지|Master growth pack|最高級成長パック|至尊成长礼包
speedUp|시간 단축|Speed up|時間短縮|加速
boostUseTicket|{0}장 사용|Use {0}|{0}枚使う|使用{0}张
boostUseGem|{0}개 사용|Use {0}|{0}個使う|使用{0}颗
boostSaved|{0} 단축|Saved {0}|{0}短縮|缩短{0}
ticketHelp0|한 장으로 건설이나 업그레이드를 최대 30분 단축해요. 남은 시간이 30초 이하면 무료로 완료할 수 있어요.|Save up to 30 minutes on construction or upgrades. The last 30 seconds are free.|建設や強化を1枚で最大30分短縮できます。残り30秒以下は無料で完了できます。|每张可缩短最多30分钟建造或升级时间。剩余30秒内可免费完成。
ticketHelp1|한 장으로 제작 시간을 최대 30분 단축해요. 남은 시간이 30초 이하면 무료로 완료할 수 있어요.|Save up to 30 minutes on production. The last 30 seconds are free.|製造時間を1枚で最大30分短縮できます。残り30秒以下は無料で完了できます。|每张可缩短最多30分钟生产时间。剩余30秒内可免费完成。
ticketHelp2|한 장으로 진행 중인 연구 시간을 최대 30분 단축해요.|Save up to 30 minutes on active research per ticket.|進行中の研究を1枚で最大30分短縮できます。|每张可缩短最多30分钟研究时间。
boost0|건설 단축권|Build ticket|建設短縮券|建造加速券
boost1|제작 단축권|Production ticket|製造短縮券|生产加速券
boost2|연구 단축권|Research ticket|研究短縮券|研究加速券
hideFreeFinish|다시 표시하지 않음|Don’t show again|次回から表示しない|不再显示
finishFree|무료 즉시 완료|Finish for free|無料で即完了|免费立即完成
finishFast|즉시 완료|Finish now|今すぐ完了|立即完成
growthPack|성장 패키지|Growth pack|成長パック|成长礼包
freeGem|무료 획득|Claim free|無料で獲得|免费领取
dailyGem|오늘의 보석|Daily gem|今日の宝石|每日宝石
timeDeals|타임딜|Deals|時間限定|限时
levelDeal|레벨 달성 패키지|Level-up pack|レベル達成パック|等级礼包
levelTen|레벨 10 달성!|Level 10 reached!|レベル10達成！|达到10级！
dealLimit|48시간 한정|48 hours only|48時間限定|限时48小时
managerGuarantee|관리자 {name} 지급 확정|Manager {name} guaranteed|管理者{name}確定|必得经理{name}
dealEnded|타임딜이 종료됐어요.|The deal has ended.|販売期間が終了しました。|限时优惠已结束。
starPack|SSS 관리자 패키지|SSS manager|SSS管理者|SSS 经理
levelPass|레벨 패스|Level pass|レベルパス|等级通行证
passes|패스|Pass|パス|通行证
factoryPass|팩토리 패스|Factory Pass|工場パス|工厂通行证
monthlyMission|미션|Missions|ミッション|任务
deliveryToday|오늘의 납품 XP|Today's delivery XP|本日の納品XP|今日交付经验
deliveryReset|매일 자정 초기화 (한국 시간)|Resets at midnight (KST)|毎日0時にリセット（日本時間）|每日零点重置（韩国时间）
deliveryPerOrder|주문 1건 완납 시|XP per completed order|注文1件の完納ごとに|每笔订单全部交付后
seasonChannel_regular|일반 바이어|Regular buyers|通常のバイヤー|普通买家
seasonChannel_mixed|특급 바이어|Express orders|特急注文|特快订单
seasonChannel_final|최종 계약|Final contract|最終契約|最终合同
seasonChannel_boost|할증 바이어|Premium orders|割増注文|高价订单
seasonChannel_vip|VIP 바이어|VIP buyers|VIPバイヤー|VIP买家
seasonChannel_rail|철도 수출|Rail freight|鉄道輸出|铁路出口
seasonChannel_port|항만 수출|Sea freight|海上輸出|海运出口
seasonChannel_air|항공 수출|Air freight|航空輸出|航空出口
passDays|{n}일|{n}d|{n}日|{n}天
passWarehouse|창고 칸 수|Storage slots|倉庫の枠数|仓库格数
passInstant|구매 즉시 적용|Instantly added|購入後すぐに追加|购买后立即增加
passDeliveryXP|납품 XP|Delivery XP|納品XP|交付经验
passDailyCap|하루 한도|Daily cap|1日の上限|每日上限
passFromPurchase|구매일부터 {n}일간 · 기존 진행도 유지|{n} days from purchase · Keep your progress|購入日から{n}日間 · 進行度はそのまま|购买后有效{n}天 · 保留当前进度
passExtraBox|Lv.{lv} 이후 {n} XP마다 상자 1개|After Lv.{lv}, 1 chest every {n} XP|Lv.{lv}以降、{n} XPごとに宝箱1個|达到Lv.{lv}后每{n}经验可得1个宝箱
passBoxOdds|보석 1개, {cash}, 자재 1개 중 하나를 같은 확률로 받아요.|Equal chance of 1 gem, {cash} or 1 material.|宝石1個、{cash}、資材1個のいずれかが同じ確率で出ます。|等概率获得1颗宝石、{cash}或1份建材。
passBoxOpen|상자 열기|Open chest|宝箱を開く|开启宝箱
premiumPass|프리미엄 패스|Premium Pass|プレミアムパス|高级通行证
getPass|프리미엄 구매|Get Premium|プレミアム購入|购买高级版
passValue|가치|Value|相当|价值
passTotal|Lv.{lv}까지 총보상|Rewards through Lv.{lv}|Lv.{lv}までの総報酬|至Lv.{lv}总奖励
passParts|자재 {k}종 · 각 {n}개|{k} materials · {n} each|資材{k}種 · 各{n}個|{k}种建材 · 各{n}件
passQuantity|{n}개|{n} items|{n}個|{n}件
passReceived|수령 완료|Claimed|受取済み|已领取
passFree|무료|Free|無料|免费
passPaid|프리미엄|Premium|プレミアム|高级
passAll|모두 받기|Claim all|一括受取|全部领取
bought|구매 완료|Purchased|購入済み|已购买
exchangeCash|캐시 교환|Exchange|交換|兑换
railStartNeeds|시작 조건|To start|開始条件|开始条件
railGateHint|조건을 모두 갖추고 철도 이야기를 마치면 납품할 수 있어요.|Meet all requirements and finish the railway story to deliver.|条件をすべて満たして鉄道の物語を終えると納品できます。|满足所有条件并完成铁路剧情后即可交付。
airportBuild|공항 건설|Airport construction|空港建設|机场建设
airportOpenNeeds|개통 조건|To open the airport|開港条件|通航条件
airportRunway|활주로|Runway|滑走路|跑道
airportTerminal|터미널|Terminal|ターミナル|航站楼
airportArrival|항공기 입항|Arrival|航空機到着|飞机到港
airportOpen|공항 개통|Open airport|空港開港|机场通航
airportFee|개통비|Opening fee|開港費|通航费
portBuild|항만 건설|Port construction|港湾建設|港口建设
portOpenNeeds|개통 조건|To open the port|開港条件|开港条件
portWater|여유 용수|Spare water|余剰用水|剩余用水
portQuay|부두 건설|Quay|埠頭建設|码头建设
portEquipment|하역 설비|Equipment|荷役設備|装卸设备
portHandling|화물 처리|Cargo handling|貨物処理|货物处理
railOpenNeeds|개통 조건|To open the railway|開通条件|通车条件
railPower|여유 전력|Spare power|余剰電力|剩余电力
railBegin|첫 납품으로 시작해요. 보낸 자재는 회수할 수 없어요.|Deliver to start. Deliveries are final.|最初の納品で開始します。納品後は回収できません。|首次交付后开始建设，已交付的材料无法收回。
siteGoods|현장에 보낸 물품은 돌려받을 수 없어요|Site deliveries are final|搬入後は回収できません|提交后无法取回
siteSend|보내기|Send|搬入|提交
siteStructure|건설 자재|Construction|建設資材|建筑材料
siteSystems|설비 자재|Equipment|設備資材|设备材料
siteFixtures|역사 비품|Station goods|駅の備品|车站用品
deliverOpen|납품 후 개통|Deliver & open|納品して開通|交付并开通
sitePrerequisite|개통 조건을 갖추면 마지막 납품을 할 수 있어요.|Meet the opening requirements to deliver the final items.|開通条件を満たすと最後の納品ができます。|满足开通条件后即可交付最后一批物品。
needHQ|본사 건설 필요|Build HQ first|本社が必要|需要总部
buyPart|자재 구매|Buy materials|資材購入|购买材料
partBuy|구매|Buy|購入|购买
getGems|보석 얻기|Get gems|宝石の入手|获取宝石
gemGap|보석 #개 부족|Gems needed × #|宝石があと#個必要|还差#颗宝石
gemTip|화물 계약을 완납하면 보석을 받아요.|Complete freight contracts to earn gems.|貨物契約を完納すると宝石を獲得。|完成货运合约可获得宝石。
reward|미션·VIP·화물 계약·레벨 패스에서 자재를 받고, 부족한 수량은 보석으로 살 수 있어요.|Earn materials from missions, VIP orders, freight and the level pass. Buy missing units with gems.|ミッション・VIP納品・貨物契約・レベルパスで資材を獲得。不足分は宝石で購入できます。|通过任务、VIP订单、货运合约和等级通行证获得材料，不足时可用宝石补齐。
build|건설|Build|建設|建设
land|빈 부지|Open plot|空き地|空地
landOpen|부지 매입 가능|Land unlocked|土地購入が可能に|可购买土地
landBuy|구역 매입|Buy district|エリア購入|购买区域
landPrice|매입가|District price|購入価格|地价
landReady|매입 가능|Ready to buy|購入可能|可购买
landShort|# 부족|Short by #|あと # 必要|还差 #
moveFee|이전비|Moving fee|移転費|搬迁费
owned|보유 부지|Owned plot|所有地|已拥有
near|맞닿은 땅부터 매입하세요|Buy a neighboring plot first|隣の土地から購入しよう|请先购买相邻地块
place|여기에 짓기|Build here|ここに建てる|在此建造
select|지을 땅을 선택하세요|Choose a plot|土地を選んでください|选择地块
confirm|확인|Confirm|確認|确认
yes|시작|Start|開始|开始
cancel|취소|Cancel|取消|取消
back|뒤로|Back|戻る|返回
close|닫기|Close|閉じる|关闭
finishSite|완공|Finish|完成|完工
missingInputs|부족한 품목|Missing items|不足している品目|缺少的物品
buildNeeds|건설 준비|Build needs|建設準備|建造准备
earnCash|자금 마련|Earn cash|資金調達|筹集资金
cashGap|부족한 금액|Cash needed|不足額|还差
cashBuffer|운영비 # 포함|Includes # reserve|運転資金 # 込み|含预留金 #
shortBy|# 부족|# short|# 不足|缺 #
buildSlow|가동률을 낮춰 건설|Build with reduced output|低稼働で建設|降低产能建造
cashStore|상점|Shop|ショップ|商店
canDeliver|납품 가능|Ready to deliver|納品可能|可交货
lowCash|돈이 부족해요|Not enough cash|資金が足りません|资金不足
skippedOrders|재료나 돈이 부족해 이전 예약 취소|Old orders skipped due to missing parts or cash|材料・資金不足で旧予約を取消|材料或资金不足，已取消旧预约
dropJob|대기 취소|Cancel job|待機を取り消す|取消排队
built|공사 완료|Construction complete|工事完了|施工完成
works|공사 중|Building|工事中|施工中
move|이전|Move|移転|搬迁
turnLeft|왼쪽으로 90° 회전|Rotate left 90°|左に90°回転|向左旋转90°
turnRight|오른쪽으로 90° 회전|Rotate right 90°|右に90°回転|向右旋转90°
saveTurn|방향 확정|Set direction|向きを決定|确认朝向
movePlot|옮길 땅을 선택하세요|Choose a new plot|移転先を選択|选择新地块
buyMove|매입 후 이전|Buy & move|購入して移転|购地并搬迁
sell|건물 매각|Sell plant|売却|出售工厂
saleHint|생산과 수거를 마쳐야 해요. 마지막 부품 공장은 유지하세요.|Empty this plant first. Keep one parts factory.|工場を空にし、部品工場を1つ残そう。|请先清空工厂，并保留一家零件厂。
factory|공장|Factory|工場|工厂
inside|내부 보기|Inside|工場内|内部
products|만들 제품|Products|製品|产品
manufacture|생산|Produce|生産|生产
plan|생산 관리|Production|生産管理|生产管理
queue|생산 칸|Slots|生産枠|生产位
lines|생산 라인|Lines|生産ライン|生产线
ongoing|생산 중|Making|生産中|生产中
idle|빈 라인|Idle|空き|空闲
output|완성|Ready|完成品|成品
onRoad|운행 중|On duty|運行中|运输中
parkedFleet|주차 중|Parked|駐車中|已停放
fleetSize|보유|Total|保有|总数
hqTruckNow|현재 가동률|In use now|現在の稼働率|当前使用率
hqTruckReady|배차 가능|Available|配車可能|可调度
loginDay|#일차|Day #|#日目|第#天
loginBook|출석부|Check-in|出席簿|签到
loginToday|오늘|Today|今日|今天
loginDaily|매일 지급|Every day|毎日|每日
loginWeek|7일 출석부|7-day check-in|7日間の出席簿|7天签到
dailyLogin|출석 보상|Daily gift|ログイン報酬|签到奖励
doubleEffect|생산·건설·운송이 두 배 빨라져요.|Production, construction and transport run twice as fast.|生産・建設・輸送の速さが2倍になります。|生产、建造和运输速度翻倍。
doubleDaily|매일 출석부에서 30분 사용권 1장 받기|Claim a 30-minute pass daily in Attendance.|毎日出席簿で30分券を1枚受け取れます。|每天可在签到簿领取1张30分钟使用券。
doubleExtra|사용권이 없으면 보석 {n}개로 {minutes}분 이용|Out of passes? Get {minutes} min for {n} gems.|券がなければ宝石{n}個で{minutes}分利用できます。|没有使用券时，可花{n}颗宝石使用{minutes}分钟。
doubleSpeed|2배속|2× speed|2倍速|2倍速
doublePass|2배속 30분 사용권|2× pass · 30 min|2倍速30分券|2倍速30分钟券
doubleFirst|첫 30분 무료|Free 30 min|初回30分無料|首次免费30分钟
doubleLabel|30분 무료|30m free|30分無料|免费30分
doublePlay|2배속 시작|Start 2×|2倍速を開始|开始2倍速
doubleResume|2배속 계속|Resume 2×|2倍速を再開|继续2倍速
doubleHelp|2배속 플레이 중에만 시간이 줄어듭니다.|Only time played at 2× counts.|2倍速でプレイ中のみ時間が減ります。|仅在2倍速游玩时计时。
doubleCost|{minutes}분 이용|{minutes} min at 2×|{minutes}分利用|使用{minutes}分钟
doubleUse|사용권 1장 사용|Use 1 pass|1枚使う|使用1张
doubleEnded|2배속 시간이 끝나 1배속으로 돌아왔어요.|2× time is up. Back to 1×.|2倍速の時間が終了し、等速に戻りました。|2倍速时间结束，已恢复1倍速。
rotateMap|지도 시점 90° 회전|Rotate map view 90°|マップの視点を90°回転|将地图视角旋转90°
timeSpeed|게임 속도|Game speed|ゲーム速度|游戏速度
siteMax|한도 도달|Limit reached|上限到達|已达上限
build_available|건설 가능|Buildable|建設可能|可建造
build_unbuilt|미보유|Unowned|未所有|未拥有
build_built|보유|Owned|所有|已拥有
buildSector|전체 업종|All sectors|全業種|全部行业
buildSearch|공장명 또는 제품명|Factory or product|工場名・製品名|工厂名或产品名
buildReset|초기화|Reset|リセット|重置
buildEmpty|조건에 맞는 공장이 없어요|No matching factories|該当する工場がありません|没有符合条件的工厂
siteLimit|건설 한도|Factory limit|建設上限|建造上限
gems|보석|Gems|宝石|宝石
yard|정비소|Garage|整備工場|维修站
fleet|운송대|Fleet|輸送隊|运输队
firstGarage|정비소|Garage|整備工場|维修站
secondGarage|드론 기지|Drone base|ドローン基地|无人机基地
droneStudy|드론 물류|Drone logistics|ドローン物流|无人机物流
droneStudyEffect|드론 기지 건설 가능|Unlock the drone base|ドローン基地を建設可能|解锁无人机基地
droneStudyTab|드론|Drones|ドローン|无人机
droneDrive|속도|Speed|速度|速度
droneBattery|배터리|Battery|バッテリー|电池
droneTuning|드론 성능|Drone upgrades|ドローン性能|无人机性能
droneUnit|드론|Drone|ドローン|无人机
droneRoutes|★3 이상 공장 → ★3 이상 창고 → 마켓·철도·공항|3★+ factories → 3★+ warehouse → market, rail & airport|★3以上の工場 → ★3以上の倉庫 → 市場・鉄道・空港|3星以上工厂 → 3星以上仓库 → 市场、铁路、机场
dronePriority|우선 운송|Priority routes|優先輸送|优先运输
newDrone|드론 구매|Buy drone|ドローン購入|购买无人机
droneCharging|충전 중|Charging|充電中|充电中
droneChargeTime|충전 시간|Charging time|充電時間|充电时间
droneRange|충전당 운송 횟수|Trips per charge|充電1回の輸送回数|每次充电运输次数
droneSpeed|비행 속도|Flight speed|飛行速度|飞行速度
droneFlying|비행 중|In flight|飛行中|飞行中
droneStandby|대기 중|Standby|待機中|待命中
droneDelivery|배송 중|Delivering|配送中|配送中
droneReturn|복귀 중|Returning|帰還中|返航中
droneWait|이륙 대기|Queued|離陸待ち|等待起飞
garagePlot|부지 선택|Choose plot|土地を選択|选择地块
garageGift|완공 시 드론 1대|Includes 1 drone|完成時にドローン1機|建成赠送1架无人机
newTruck|트럭 구매|Buy truck|トラック購入|购买卡车
service|정비 중|Service|整備中|保养中
serviceTime|정비 시간|Service time|整備時間|保养时间
truckSpeed|주행 속도|Driving speed|走行速度|行驶速度
payload|적재량|Capacity|積載量|载货量
tripLimit|운송 횟수|Trips per service|運送回数|运输次数
jobsWaiting|배차 대기|Queued|配車待ち|等待派车
toYard|기지 복귀|Returning|帰庫中|返回基地
approach|상차지 이동|To pickup|集荷へ|前往装货
inTransit|운송 중|Hauling|輸送中|运输中
parked|주차 중|Parked|駐車中|已停放
info|상세 정보|Details|詳細|详情
showYard|기지 보기|View depot|基地を見る|查看基地
outDoors|출하구|Shipping bays|出荷口|出货口
inDoors|입고구|Receiving bays|入荷口|收货口
droneHatches|드론 입구|Drone hatches|ドローン出入口|无人机出入口
loaded|상차 완료|Loaded|積込完了|装货完成
unloading|하차 중|Unloading|荷降ろし中|卸货中
dockWait|출발 대기|Awaiting dispatch|出発待ち|等待发车
collecting|수거 중|Picking up|回収中|收取中
toStore|창고로 이동 중|To warehouse|倉庫へ輸送中|运往仓库
collect|수거|Collect|回収|收取
collectAll|모두 수거|Collect all|一括回収|全部收取
full|완성대 가득 참|Output full|完成品が満杯|成品已满
inboundFull|남은 칸에 트럭이 물건을 싣고 오고 있어요.|Incoming deliveries have reserved the remaining space.|残りの枠は入庫予定の荷物で埋まっています。|剩余仓位已为待入库的货物预留。
refundFull|재료를 돌려받을 공간이 부족해요. 창고를 비운 뒤 취소하세요.|Free space in storage for the materials before cancelling.|材料を戻す空きを確保してからキャンセルしてください。|请先腾出存放退还材料的仓位，再取消生产。
space|창고가 가득 찼어요|Warehouse full|倉庫が満杯です|仓库已满
waiting|생산 대기|Queued|生産待ち|等待生产
result|생산품|Product|生産品|产出
outlet|판매처|Sell to|販売先|销售渠道
makeTime|생산 시간|Production time|生産時間|生产时间
collectXP|수거 경험치|Collection XP|回収経験値|收取经验
saleXP|납품 경험치|Delivery XP|納品経験値|交货经验
needed|필요 재료|Ingredients|必要な材料|所需材料
basic|기본 재료|Supplies|基本材料|基础材料
usedIn|다음 제품|Used in|使い道|可用于
price|판매가|Sale price|売価|售价
remaining|남은 시간|Time left|残り時間|剩余时间
expanded|업그레이드 완료|Upgrade complete|強化完了|升级完成
requiresTier|공장 단계|Factory tier|工場段階|工厂阶段
upgrade|공장 업그레이드|Upgrade|工場強化|工厂升级
supplyAndBuild|자재 보충 후 착공|Buy parts & start|資材補充＋着工|补齐材料并开工
tier|단계|Tier|段階|阶段
types|제품 종류|Varieties|種類|种类
max|최고 등급|Max rank|最高ランク|最高星级
short|부족|Missing|不足|不足
cash|현금|Cash|資金|资金
funds|운영비 $4를 남겨 주세요|Keep $4 for supplies|材料費を4ドル残してください|请留出4美元材料费
locked|잠김|Locked|未開放|未解锁
unlock|해금 조건|Requirements|開放条件|解锁条件
newProduct|새 제품|New product|新製品|新产品
newFactory|새 공장|New factory|新しい工場|新工厂
newAbility|새 기능|New feature|新機能|新功能
storeUpgrade|창고 업그레이드|Warehouse upgrade|倉庫強化|仓库升级
level|레벨 업!|Level up!|レベルアップ！|升级！
goalReached|달성 완료|Reached|達成済み|已达成
tree|마일스톤|Milestones|目標|里程碑
guide|제품 도감|Catalog|製品図鑑|产品图鉴
book|도감|Catalog|図鑑|图鉴
all|전체|All|すべて|全部
search|제품 검색|Find product|製品検索|搜索产品
noStock|아직 비어 있어요|Nothing here yet|まだありません|暂无物品
now|현재 위치|Current|現在地|当前位置
next|다음|Next|次へ|下一个
scroll|좌우로 밀어 탐색|Drag to explore|左右にドラッグ|左右拖动
power|전기|Power|電力|电力
water|물|Water|水|用水
publicTab|공공시설|Public|公共施設|公共设施
sights|랜드마크|Landmark|ランドマーク|地标
sideMission|서브미션|Side mission|サブミッション|支线任务
firstLandmark|첫 랜드마크 짓기|Build your first Landmark|初のランドマークを建てる|建造首座地标
hotelLandmark|베르사유 궁전 짓기|Build the Palace of Versailles|ヴェルサイユ宮殿を建てる|建造凡尔赛宫
storySH|주문서 한 장|One Order Form|注文書は一枚|一张订单
storySH.1|단골 바이어가 동료도 데려온대요. 동료는 구경만 하시고요.|A regular’s bringing a coworker who just wants a look.|常連さんが同僚を連れてくるそうです。同僚の方は見学だけですって。|老买家说要带同事一起来。那位同事说只想看看。
storySH.2|베르사유 궁전에 정원을 내죠. 분수 앞에서 만나면 되겠어요.|A garden at the Palace of Versailles. By the fountain?|ヴェルサイユ宮殿に庭園を造りましょう。噴水の前なら会いやすいですよ。|在凡尔赛宫建个花园吧。到时候就在喷泉前见。
storySH.3|좋아요. 주문서는 한 장만 챙길게요.|Great. I’ll bring just one order form.|いいですね。注文書は一枚だけ持っていきますね。|好呀。那我就带一张订单。
storySH.4|구경만 하신다던 분, 정원은 마음에 드셨대요?|Did the buyer’s coworker enjoy the garden?|見学だけの方、庭園は気に入ってくれました？|那位说只来看看的人，喜欢这花园吗？
storySH.5|네. 주문서도 한 장 더 달라시더라고요. 두 분 다 주문하셨어요.|Yes. They asked for another form. Two orders!|ええ。注文書をもう一枚って。お二人とも注文してくれましたよ。|喜欢呀。还问我要了一张订单。两位都下单了！
storySW|세 바퀴|Three Times Around|三周目|第三圈
storySA|통로를 비우는 법|How to Clear the Aisle|通路を空ける方法|让过道空出来
storySA.1|상자가 또 통로까지 나왔어요.|Boxes are spilling into the aisle again.|また箱が通路まではみ出してます。|箱子又堆到过道上了。
storySA.2|철도 남쪽 빨간 건물, 창고로 쓰면 어때요?|That red building south of the tracks. Use it for storage?|線路の南の赤い建物、倉庫にしませんか？|铁路南边那栋红房子，拿来当仓库怎么样？
storySA.3|네. 지붕만 손보면 저 상자들, 다 옮길 수 있겠어요.|Yes. Fix the roof and we can move those boxes in.|ええ。屋根さえ直せば、あの箱を全部運び込めそうです。|对。只要修好屋顶，那些箱子就都能搬进去了。
storySA.4|이제 통로로 걸어 다녀도 되죠?|So we can walk down the aisle again?|これで通路を歩けますよね？|现在过道能走人了吧？
storySA.5|그럼요. 저도 오늘은 상자 안 넘어왔어요.|Sure. I didn’t have to climb over a box today.|ええ。今日は箱をまたがずに来られました。|当然。我今天都没跨箱子。
storySL|한 잔 더|One More Cup|もう一杯|再来一杯
storySL.1|바이어가 커피 한 잔도 못 마시고 가셨어요.|Our buyer left before they could touch their coffee.|バイヤーさん、コーヒーも飲まずに帰りましたよ。|买家连咖啡都没喝就走了。
storySL.2|바닷가에 좀 쉬어 갈 데가 있으면 좋겠네요.|A place to unwind by the lagoon might help.|海辺に休める場所があるといいですね。|海边要是有个歇脚的地方就好了。
storySL.3|소네바 자니에선 한 잔쯤 더 하고 가시겠죠.|At Soneva Jani, they might stay for another cup.|ソネバジャニなら、もう一杯飲んでいくかも。|有了索尼娃贾尼，说不定还能多喝一杯。
storySL.4|오늘은 커피 다 드셨어요?|Did they finish their coffee today?|今日はコーヒー、飲みきりました？|今天咖啡喝完了吗？
storySL.5|두 잔째예요. 이번엔 제가 먼저 가야겠어요.|They’re on cup two. I’ll be the one leaving first.|二杯目です。今度は私が先に帰りそう。|都第二杯了。这回该我先走了。
storyST|빈 의자 하나|One More Chair|椅子をもう一脚|再添一把椅子
storyST.1|새 바이어가 왔는데, 앉을 자리가 없네요.|A new buyer’s here, and we’re out of seats.|新しいバイヤーさんが来たのに、席がないんです。|新买家来了，可我们没座位了。
storyST.2|월드 트레이드 센터에 자리를 하나 더 내죠.|Let’s make room for one more at the World Trade Center.|世界貿易センターに席を一つ増やしましょう。|在世界贸易中心再添一个位置吧。
storyST.3|좋아요. 그분한테 새 주소부터 알려 드릴게요.|Great. I’ll send them the new address.|いいですね。まず新しい住所をお知らせします。|好。我先把新地址发给那位买家。
storyST.4|새 의자, 벌써 주인이 생겼어요?|That new chair’s taken already?|新しい椅子、もう埋まったんですか？|新椅子这么快就有人坐了？
storyST.5|네. 앉기도 전에 주문서부터 내미시더라고요.|Yes. They handed me an order before they even sat down.|ええ。座る前に注文書を渡されました。|是啊，还没坐下就把订单递给我了。
storySP|한 바퀴만 더|One More Lap|もう一周だけ|再跑一圈
storySP.1|이 로봇, 오래 달리면 바퀴가 떨린다는데 여기선 멀쩡해요.|They say this robot wobbles on long runs. Looks fine here.|このロボット、長く走ると車輪がぶれるそうですが、ここでは平気なんです。|这机器人跑久了轮子就会抖，可在这儿好好的。
storySP.2|속도가 좀 붙을 만하면 복도가 끝나네요.|It runs out of hallway just as it picks up speed.|スピードが出たところで廊下が終わっちゃいますね。|刚提起速来，走廊就到头了。
storySP.3|애플파크에 복도를 둥글게 내면 밤새 돌려 볼 수 있겠어요.|A loop at Apple Park would let me test it all night.|アップルパークの廊下をぐるっとつなげば、一晩中走らせられます。|把苹果园区的走廊连成一圈，就能让它跑一整晚了。
storySP.4|준 씨, 밤새우신대서 야식 사 왔는데… 벌써 고쳤어요?|Jun, I brought you a midnight snack… It’s fixed already?|ジュンさん、徹夜だっていうから夜食を…もう直ったんですか？|俊，听说你要熬夜，我买了夜宵来……这就修好了？
storySP.5|네. 연못 한 바퀴 돌기도 전에 소리가 나더라고요.|Yep. I heard it before it even made it around the pond.|はい。池を一周する前に、もう音がしたんです。|嗯。绕着池塘还没跑完一圈，我就听见响声了。
storySP.6|그럼 저 로봇 좀 빌려 갈게요. 빈 상자가 또 쌓여서요.|Can I borrow it? Those empty boxes are piling up again.|じゃあ、そのロボット借りますね。また空き箱がたまっちゃって。|那我借走啦。空箱子又堆起来了。
storySE|전 직원 소개|Meet the Whole Team|全員をご紹介|认识全体员工
storySE.1|사장님, 이번에 면접 보러 오시는 분들 제가 맞아도 돼요?|Boss, can I welcome the candidates this time?|社長、今度の面接に来る方、私がお迎えしてもいいですか？|老板，这次来面试的人，让我来接待行吗？
storySE.2|그럼요. 엠파이어 스테이트 빌딩에 면접실을 잡아 둘까요?|Sure. Shall I book a room in the Empire State Building?|もちろん。エンパイア・ステート・ビルに面接室を押さえましょうか？|当然。要不要在帝国大厦订间面试室？
storySE.3|그 전에 전망대부터 모실게요. 다들 어디서 일하는지 보여 드리게요.|Up to the lookout first. I’ll show them where we all work.|その前に展望台にご案内します。みんなの仕事場を見せたくて。|面试前我想先带他们去观景台，看看大家都在哪儿工作。
storySE.4|저기가 준 씨 연구소고요. 기찻길 옆에 손 흔드는 분은…|That’s Jun’s lab. See who’s waving by the tracks? That’s…|あそこがジュンさんの研究所で、線路のそばで手を振ってるのが…|那边是俊的研究所。铁轨旁边挥手的那位是……
storySE.5|샘 씨, 아직도 소개 중이에요?|Sam, are you still doing introductions?|サムさん、まだ紹介してるんですか？|萨姆，还没介绍完呢？
storySE.6|전 직원 소개하는 데 이렇게 오래 걸리네요. 사장님은 금방 하셨는데.|It takes ages to introduce everyone. You were so quick.|全員紹介するって時間がかかりますね。社長の時はすぐだったのに。|介绍全体员工可真费时间。您那会儿一下就说完了。
storySF|저기서도 보일까요|Can You See Us?|ここからでも見えるかな|看得见我们吗
storySF.1|전선을 그렇게 많이 실어 보냈는데, 철교 건너는 건 한 번도 못 봤어요.|All that wire I’ve shipped… Never seen it cross the bridge.|あれだけ電線を積んだのに、鉄橋を渡るところは見たことがないんです。|发了那么多车电线，我还一次都没看过它们过铁路桥呢。
storySF.2|짐 다 싣고 나면 다음 기차 준비하느라 바쁘잖아요.|You’re always busy getting the next train ready.|積み終わると、もう次の列車の準備ですもんね。|装完车，你就忙着准备下一趟了嘛。
storySF.3|에펠탑 전망대에선 보일 것 같아요. 다음에 같이 가실래요?|We could see it from the Eiffel Tower. Want to go?|エッフェル塔の展望台からなら見えそうです。今度一緒に行きませんか？|在埃菲尔铁塔的观景台上应该能看见。下次一起去吗？
storySF.4|사장님, 저기요! 맨 뒤 칸까지 다 올라갔어요.|Boss, look! Even the last car’s on the bridge now!|社長、ほら！最後尾まで鉄橋に乗りましたよ！|老板，快看！最后一节车厢也上桥了！
storySF.5|그렇게 손을 흔들어도 기관사님이 여기까지 보실까요?|Think the engineer can see you waving from up here?|そんなに手を振っても、運転士さんにここまで見えますかね？|你挥得这么起劲，司机看得见这么高的地方吗？
storySF.6|들리죠? 방금 기적으로 대답해 주셨어요.|Hear that? That whistle was for us.|聞こえました？今の汽笛、お返事ですよ。|听见了吗？刚才那声汽笛就是在回应我们呢。
storySC|화면 가득 두 손|Hands on the Big Screen|画面いっぱいの両手|占满屏幕的双手
storySC.1|로지 씨, 코스모 스피어 첫 광고에 뭘 띄울까요?|Rosie, what should our first Cosmo Sphere ad feature?|ロージーさん、コスモスフィアの最初の広告、何を映しましょう？|罗茜，宇宙球馆的第一条广告，咱们放什么好？
storySC.2|전선이요. 벤 씨가 손으로 돌돌 감는 거, 보셨어요?|Wire. Ever seen Ben coil it by hand?|電線です。ベンさんが手でくるくる巻くところ、見たことあります？|电线。您看过本用手一圈圈绕电线吗？
storySC.3|어쩜 그렇게 가지런한지, 저도 넋 놓고 봐요. 그걸 찍죠.|Every loop’s so neat, I can’t look away. Let’s film it.|あんまりきれいで、つい見入っちゃいますよね。あれを撮りましょう。|他绕得那么齐，我每次都看入了迷。就拍这个吧。
storySC.4|…저게 제 손이에요? 장갑이라도 새로 낄걸.|…Those are my hands? Should’ve worn new gloves.|…あれ、私の手ですか？手袋くらい新しくしとけばよかったな。|……那是我的手？早知道就换副新手套了。
storySC.5|잠깐만요. 로지 씨, 아까 손님이 뭐라고 하셨죠?|Hold on. Rosie, what did that customer say again?|ちょっと待って。ロージーさん、さっきのお客さん、何て言ってましたっけ？|等一下，罗茜。刚才那位客人怎么说来着？
storySC.6|저 낡은 장갑 낀 분이 감은 거면, 그 값에 사겠대요.|If the guy in the old gloves wound it, I’ll pay that.|「あの古い手袋の人が巻いたんなら、その値段で買う」って。|“要是那位戴旧手套的师傅绕的，这个价我就买。”
storySB|불빛을 찾는 법|How to Find a Light|灯りの見つけ方|怎么找到那盏灯
storySB.1|새 바이어가 물어보시네요. 광고에 나온 전선, 처음엔 어디에 쓰셨냐고요.|Our new buyer asks where you first used the wire in the ad.|新しいバイヤーさんが、広告の電線を最初にどこで使ったのかって。|新来的买家想知道，广告里那种电线最早是用在哪儿的。
storySB.2|마켓 간판이요. 해 지면 지금도 불이 들어와요.|The market sign. It still lights up every evening.|マーケットの看板です。今でも日が暮れると明かりがつきますよ。|市场的招牌。现在一到傍晚，它还会亮呢。
storySB.3|스카이베이 호텔 옥상에서 저녁을 먹죠. 거기선 보이겠어요.|Dinner on the SkyBay Hotel roof? We can see it from there.|スカイベイホテルの屋上で夕食にしましょう。そこからなら見えそうです。|咱们去天湾酒店楼顶吃晚饭吧。从那儿应该能看见。
storySB.4|여보세요, 로지 씨? 여기서 보니까 불빛이 너무 많아서요. 마켓이…|Rosie? There are so many lights up here. The market…|もしもし、ロージーさん？ここからだと明かりが多すぎて。マーケットが…|喂，罗茜？从这儿望过去灯太多了。市场在……
storySB.5|전화 끊지 마세요. 잠깐만 껐다 켤게요.|Stay on the line. I’ll flick it off and on.|そのまま切らないで。ちょっと消して、またつけますね。|别挂电话。我把灯关一下再打开。
storySB.6|…아, 저기요! 방금 반짝한 게 저희 첫 주문이에요.|…There! That little blink? That was our first order.|…あ、あそこです！今ぴかっと光ったのが、うちの初注文です。|……啊，在那儿！刚才闪了一下的，就是我们的第一笔订单。
akarengaLandmark|아카렌가 창고|Red Brick Warehouse|赤レンガ倉庫|红砖仓库
resortLandmark|소네바 자니|Soneva Jani|ソネバジャニ|索尼娃贾尼
tradeCenterLandmark|월드 트레이드 센터|World Trade Center|世界貿易センター|世界贸易中心
storySW.1|대표님, 오늘 온 바이어가 마켓을 찾느라 동네를 세 바퀴나 돌았대요.|Boss, a buyer drove around town three times today looking for the market.|社長、今日のバイヤーさん、マーケットを探して町を三周もしたんですって。|老板，今天来的买家为了找市场，绕着镇子转了整整三圈。
storySW.2|우리 간판, 멀리서도 꽤 잘 보였는데요?|You used to be able to see our sign from miles away.|うちの看板、遠くからでもよく見えましたよね？|咱们的招牌，以前离老远都能看见啊？
storySW.3|그땐 저 앞에 공장이 한 채였잖아요.|Back then, there was only one factory in the way.|あの頃は、目の前の工場も一軒だけでしたからね。|那时候，前面才一家工厂嘛。
storySW.4|그럼 공장 너머로도 보이는 걸 세우죠. 런던아이 어때요?|Let's build something you can see over the rooftops. How about the London Eye?|じゃあ、工場の向こうからも見えるものを建てましょう。ロンドン・アイはどうです？|那就建个隔着厂房也能看见的。伦敦眼怎么样？
storySW.5|그 바이어 말이에요. 오늘도 벌써 세 바퀴째예요.|Remember that buyer? Third time around today, already.|例のバイヤーさん、今日ももう三周目ですよ。|上回那位买家，今天又转到第三圈了。
storySW.6|저렇게 큰데도 길을 못 찾으셨어요?|Even with that huge wheel, they still got lost?|あんなに大きいのに、まだ道に迷うんですか？|摩天轮这么大，还是迷路了？
storySW.7|마켓은 단번에 찾았죠. 저기, 맨 위 칸에서 손 흔드시잖아요!|They found the market right away. Look up! That's them waving from the top!|マーケットにはまっすぐ来ましたよ。ほら、一番上のゴンドラで手を振ってるでしょう！|市场一找就找到了。瞧，最上面那个座舱里，正朝咱们挥手呢！
sightStart|착공|Build|着工|开工
location_wheel|고속도로 입구|On-ramp|高速入口|高速入口
location_hotel|서쪽 테라스 입구|West Terrace entrance|西テラス入口|西台地入口
location_akarenga|철도 남쪽|South of the tracks|線路の南|铁路南侧
location_resort|남항 서쪽 바다|West of South Port|南港の西の海|南港西侧海域
location_tradeCenter|마천루 섬 부두 앞|Skyline Island Pier|摩天楼の島・埠頭前|摩天楼岛码头前
location_applePark|연구소 옆|By the lab|研究所の隣|研究所旁
location_empire|마천루 섬 중앙|Central Skyline Island|摩天楼の島・中央|摩天楼岛中部
location_liberty|남항 앞바다|Offshore|南港沖|南港外海
location_sydney|해안 곶|Headland|海辺の岬|海岬
location_burj|마천루 섬 동쪽|East Skyline Island|摩天楼の島・東部|摩天楼岛东部
location_windmills|서쪽 꽃 들판|West meadows|西の花畑|西部花田
location_skytree|마천루 섬 북동쪽|NE Skyline Island|摩天楼の島・北東部|摩天楼岛东北部
location_petronas|마천루 섬 남서쪽|SW Skyline Island|摩天楼の島・南西部|摩天楼岛西南部
location_palace|서쪽 테라스 중앙|Central West Terrace|西テラス中央|西台地中部
location_tajMahal|서쪽 테라스 서단|West Terrace edge|西テラス西端|西台地西端
location_sagrada|서쪽 테라스 북쪽|North West Terrace|西テラス北部|西台地北部
city_windmills|킨데르데이크 풍차마을|Kinderdijk Windmills|キンデルダイクの風車|小孩堤防风车群
city_skytree|도쿄 스카이트리|Tokyo Skytree|東京スカイツリー|东京晴空塔
city_petronas|페트로나스 트윈 타워|Petronas Twin Towers|ペトロナスツインタワー|双峰塔
city_palace|경복궁|Gyeongbokgung Palace|景福宮|景福宫
city_tajMahal|타지마할|Taj Mahal|タージ・マハル|泰姬陵
city_sagrada|사그라다 파밀리아|Sagrada Família|サグラダ・ファミリア|圣家堂
city_wingMail|날개 우체통|Winged Mailbox|翼のポスト|飞翼邮箱
city_skyPost|하늘 특송 기지|Sky Express Station|空の速達基地|空中快递站
city_tulipBox|꽃수레|Flower Cart|花のワゴン|花车
city_birdHome|작은 새집|Little Birdhouse|小さな巣箱|小鸟屋
city_teaPavilion|정원 정자|Garden Gazebo|庭のあずまや|花园凉亭
city_liberty|자유의 여신상|Statue of Liberty|自由の女神像|自由女神像
city_sydney|시드니 오페라 하우스|Sydney Opera House|シドニー・オペラハウス|悉尼歌剧院
city_burj|부르즈 할리파|Burj Khalifa|ブルジュ・ハリファ|哈利法塔
sightVipNow|현재 확률 {n}%|Current chance {n}%|現在の確率 {n}%|当前概率 {n}%
sightVipChance|VIP 방문 확률|VIP visit chance|VIP訪問確率|VIP 来访概率
sightBuyerVisit|바이어 추가 방문|Extra buyer visits|バイヤーの追加訪問|买家额外来访
sightVoyage|항해 시간|Voyage|航海時間|航行时间
sightImport|수입 비용|Imports|輸入費|进口费用
airCoins|공항 수입|Airport income|空港収入|机场收入
location_lattice|철도 옆|Railway|線路沿い|铁路旁
location_sphere|런던아이 광장|London Eye Plaza|ロンドン・アイ広場|伦敦眼广场
location_skyBay|마천루 섬 북서쪽|NW Skyline Island|摩天楼の島・北西部|摩天楼岛西北部
sightInfo|랜드마크 정보|Landmark info|ランドマーク情報|地标信息
sightComplete|완료|Complete|完成|已竣工
sightDate|준공 일시|Completed on|竣工日時|竣工时间
sightUndated|기록 없음|Not recorded|記録なし|暂无记录
sightWork|랜드마크 건설 중|Under construction|ランドマークを建設中|地标建设中
sightReady|준공 가능|Ready to open|完成待ち|可竣工
sightFinish|준공|Open Landmark|完成させる|竣工
sightDone|랜드마크 준공|Landmark complete|ランドマークが完成！|地标竣工
sightBenefit|준공 후 효과|On completion|完成後の効果|竣工后效果
sightApplied|적용된 효과|Active benefit|適用中の効果|已生效
city_wheel|런던아이|London Eye|ロンドン・アイ|伦敦眼
city_tradeCenter|월드 트레이드 센터|World Trade Center|世界貿易センター|世界贸易中心
city_hotel|베르사유 궁전|Palace of Versailles|ヴェルサイユ宮殿|凡尔赛宫
city_akarenga|아카렌가 창고|Red Brick Warehouse|赤レンガ倉庫|红砖仓库
city_resort|소네바 자니|Soneva Jani|ソネバジャニ|索尼娃贾尼
city_tower|스카이라인 타워|Skyline Tower|スカイラインタワー|天际塔
city_opera|오페라 하우스|Opera House|オペラハウス|歌剧院
city_applePark|애플파크|Apple Park|アップルパーク|苹果园区
city_lattice|에펠탑|Eiffel Tower|エッフェル塔|埃菲尔铁塔
city_sail|세일 호텔|Sail Hotel|セイルホテル|帆船酒店
city_bamboo|비취 타워|Jade Tower|翡翠タワー|翡翠塔
city_twins|쌍둥이 타워|Twin Towers|ツインタワー|双子塔
city_crown|크라운 스파이어|Crown Spire|クラウンスパイア|皇冠尖塔
city_pavilion|달빛 누각|Moonlight Pavilion|月影楼閣|月影水榭
city_arena|황금 원형극장|Golden Amphitheatre|黄金の円形劇場|黄金圆形剧场
city_clock|로열 클락|Royal Clock|ロイヤルクロック|皇家钟楼
city_skyGarden|스카이 가든|Sky Garden|スカイガーデン|天空花园
city_sphere|코스모 스피어|Cosmo Sphere|コスモスフィア|宇宙球馆
city_skyBay|스카이베이 호텔|SkyBay Hotel|スカイベイホテル|天湾酒店
sightApplicants|채용 지원자 +{n}명|Applicants +{n}|応募者 +{n}人|应聘者 +{n}人
city_empire|엠파이어 스테이트 빌딩|Empire State Building|エンパイア・ステート・ビル|帝国大厦
city_silver|실버 피크|Silver Peak|シルバーピーク|银峰塔
city_castle|페어리 캐슬|Fairy Castle|フェアリーキャッスル|童话城堡
cityStored|보관 중|Stored|保管中|已收纳
cityPlaced|배치 중|On map|設置済み|已放置
cityStore|보관|Store|保管|收纳
cityPreview|미리보기|Preview|プレビュー|预览
cityOwned|보유|Owned|所有|拥有
cityNeedSpace|빈 땅을 확보하세요|Clear a space|空き地が必要です|请腾出空地
parkTab|꾸미기|Decor|装飾|装饰
monthCycleOver|패스 기간이 끝났어요.|This pass has ended.|パス期間が終了しました。|本期通行证已结束。
sharedStock|공유 재고|Shared stock|共有在庫|共享库存
cityDepotSpace|도로 옆 6×6 공간을 확보하거나 구역을 확장하세요|Clear 6×6 next to a road or expand your land|道路沿いに6×6の空き地を確保するかエリアを拡張してください|请在路边留出6×6空地或扩展区域
citySuggest|위치 추천|Find a spot|おすすめの場所|推荐位置
gardenLimit|무료 설치 한도에 도달했어요|Free placement limit reached|無料の設置上限に達しました|已达到免费布置上限
city_tree|나무|Tree|木|树木
city_flowers|꽃밭|Flowers|花壇|花坛
city_lamp|가로등|Streetlight|街灯|路灯
city_bench|벤치|Bench|ベンチ|长椅
city_fountain|분수|Fountain|噴水|喷泉
landGuide|동전 표지판이 있는 구역부터 확장하세요|Start with the district marked by a coin|コインの看板があるエリアから拡張しましょう|请先扩展带金币标牌的区域
districtName|#구역|District #|#エリア|#区
districtLots|#필지|# lots|#区画|#块地
districtBonus|서쪽 1필지 추가 무료 개방|Includes 1 extra lot to the west for free|西側の1区画も無料で開放|额外免费解锁西侧1块地
cityDistrict|구역 확장|Expand district|エリア拡張|扩展区域
cityCells|칸|tiles|マス|格
cityOverlap|소유한 빈칸에 놓아 주세요|Choose empty tiles on your land|所有地の空きマスに置いてください|请选择自有土地上的空格
cityBlocked|출입구가 막혔어요. 돌리거나 옮겨 주세요|Entrance blocked. Rotate or move|入口を空けるか回転してください|入口被挡住了，请旋转或移动
cityNoRoad|건물 입구에 도로가 연결되지 않았어요|No road connects to the entrance|建物の入口に道路がつながっていません|建筑入口未连接道路
cityLink|추천 도로 함께 연결|Connect suggested road|おすすめ道路も接続|同时连接推荐道路
cityFixed|고정된 주요 도로와 시설은 유지됩니다|Main roads and key facilities are fixed|幹線道路と固定施設は変更できません|主干道和固定设施无法修改
cityPick|옮길 건물이나 장식을 선택하세요|Select a building or decoration to move|移動する建物や装飾を選択|选择要移动的建筑或装饰
cityDrag|건물을 끌어 이동하세요|Drag the building to move it|建物をドラッグして移動|拖动建筑以移动
cityDroneBase|도로 없이 배치 가능|No road needed|道路に接続せず配置可能|无需连接道路
cityPosition|원하는 자리를 눌러 변경|Tap another spot to move|タップで位置を変更|点击更改位置
citySetFactory|원하는 위치를 눌러 고정|Click or tap to set position|タップで位置を決定|点击确定位置
editRoads|도로 편집|Edit roads|道路編集|编辑道路
editDecor|이전·철거|Move / remove|移動・撤去|移动或拆除
roadMove|이동|Move|移動|移动
roadAdd|추가|Add|追加|添加
roadErase|삭제|Remove|削除|删除
roadSave|저장|Save|保存|保存
roadDrag|도로 한 칸을 끌어 옮기세요|Drag one road tile to move it|道路を1マスずつドラッグして移動|拖动单格道路以移动
roadPlace|누르거나 끌어 도로 추가 · 무료|Tap or drag to add roads · Free|タップかドラッグで道路を追加・無料|点击或拖动添加道路 · 免费
roadDelete|누르거나 끌어 도로 삭제|Tap or drag to remove roads|タップかドラッグで道路を削除|点击或拖动删除道路
cityDisconnected|모든 도로가 대로에 이어져야 합니다|Connect every road to the main boulevard|すべての道路を大通りにつなげてください|请将所有道路连接到主干道
roadReconnect|건물 입구를 큰길에 연결하세요|Reconnect entrances to a main road|建物の入口を幹線道路につなげてください|请将建筑入口连接到主干道
cityLand|먼저 땅을 구매하세요|Buy the land first|先に土地を購入してください|请先购买土地
cityRoad|도로 놓기|Lay road|道路を敷く|铺路
cityErase|도로 지우기|Erase road|道路を消す|移除道路
cityUndo|되돌리기|Undo|戻す|撤销
cityRemove|철거|Remove|撤去|拆除
cityRoads|추천 도로|Connect|道路接続|连接
fountainPark|분수 광장|Fountain Plaza|噴水広場|喷泉广场
grovePark|벚꽃 공원|Cherry grove|桜公園|樱花公园
sunPark|태양 광장|Sun plaza|太陽広場|太阳广场
clearPark|치우기|Remove|片付ける|移除
map|위치|Map|場所|位置
coastLot|해안 부지|Coastal land|海岸用地|沿海地块
annexLot|확장 부지|Annex land|拡張用地|扩建用地
giftLot|무상|Free|無料|免费
investPower|투자|Invest|投資|投资
powerInvested|투자 완료|Investment complete|投資完了|投资完成
powerPlant|발전 시설|Power station|発電施設|发电设施
waterPlant|용수 시설|Waterworks|給水施設|供水设施
grid|기반 시설|Utilities|インフラ|基础设施
spareGrid|여유 / 필요|Free / Required|余力 / 必要|可用 / 需要
gridDraw|사용량|Usage|使用量|用量
gridPrep|개통 준비|Launch prep|開業準備|开通准备
gridFreight|물류 시설|Freight|物流施設|物流设施
gridLoad|사용 / 공급|Used / Supply|使用 / 供給|使用 / 供应
speed|가동률|Efficiency|稼働率|效率
priority|우선 가동|Priority|優先稼働|优先运转
report|회사 현황|Overview|会社概要|公司概况
companyValue|회사 가치|Company value|会社の価値|公司价值
valueChange|창업 이후|Since launch|創業以来|自创立以来
valueStart|창업|Launch|創業|初始
valueNow|현재|Now|現在|当前
valueAssets|부지·시설·차량|Land, sites & fleet|土地・施設・車両|土地、设施和车辆
valueGoods|제품·재료|Goods & materials|製品・材料|产品和材料
valueGap|이전 기록 없음|No earlier data|過去の記録なし|暂无早期记录
lifetimeSales|누적 매출|Total sales|累計売上|累计销售额
lifetimeOrders|납품 완료|Deliveries|納品完了|完成交付
activePlants|가동 공장|Active factories|稼働中の工場|运转工厂
readyStock|수거 대기|Ready to collect|回収待ち|待收取
logs|알림|Alerts|通知|通知
openMenu|메뉴 열기|Open menu|メニューを開く|打开菜单
language|언어|Language|言語|语言
settings|설정|Settings|設定|设置
pause|일시정지|Paused|一時停止|暂停
pauseGame|일시정지|Pause game|一時停止|暂停游戏
resumeGame|게임 재개|Resume game|ゲーム再開|继续游戏
soundtrack|사운드트랙|Soundtrack|サウンドトラック|播放列表
prevTrack|이전 곡|Previous track|前の曲|上一首
nextTrack|다음 곡|Next track|次の曲|下一首
repeatAll|전곡 반복|Repeat all|全曲リピート|全部循环
repeatOne|한 곡 반복|Repeat one|1曲リピート|单曲循环
repeatSelected|선택곡만|Selected only|選んだ曲のみ|仅选中曲目
pickTracks|체크한 곡만 순서대로 반복해요.|Checked tracks repeat in order.|チェックした曲を順に繰り返します。|按顺序循环播放勾选的曲目。
pickTrack|반복 목록에 포함|Include in playlist|リストに含める|加入播放列表
musicPause|음악 일시정지|Pause music|音楽を一時停止|暂停音乐
musicPlay|음악 재생|Play music|音楽を再生|播放音乐
soundMuted|사운드 꺼짐|Sound off|サウンドオフ|声音已关闭
soundEnable|사운드 켜기|Turn on sound|サウンドをオン|打开声音
sound|전체 소리|Sound|サウンド|声音
musicLevel|배경음|Music|BGM|背景音乐
effectsLevel|효과음|Effects|効果音|音效
saveError|이 기기에 저장하지 못했어요. 저장 공간을 확인하세요.|Could not save. Check device storage.|端末に保存できません。空き容量を確認してください。|无法保存，请检查本机存储空间。
backup|이전 저장본을 불러왔어요|Recovered the previous save|前の記録を復元しました|已恢复上次存档
invalid|저장된 진행도를 불러올 수 없어요.|Could not load your progress.|セーブデータを読み込めません。|无法读取存档。
on|켜짐|On|オン|开
off|꺼짐|Off|オフ|关
help|설명서|Manual|説明書|说明书
controls|드래그로 이동 · 휠 또는 두 손가락으로 확대·축소|Drag to pan · Scroll or pinch to zoom|ドラッグで移動・ホイールかピンチで拡大縮小|拖动移动 · 滚轮或双指缩放
chain|공장 → 생산 → 수거 → 마켓|Factory → Make → Collect → Market|工場 → 生産 → 回収 → 市場|工厂 → 生产 → 收取 → 市场
tips|제품을 누르면 한 묶음씩 생산해요. 대기 칸을 누르면 재료와 돈을 돌려받아요. ⓘ로 제품 정보를 확인해요.|Tap a product to queue one batch. Tap a waiting batch to recover parts and cash. Tap ⓘ for product details.|製品をタップすると1組ずつ生産します。待機中の品をタップすると材料と資金が戻ります。ⓘで製品情報を確認できます。|点击产品可安排一批生产。点击等待中的产品可退回材料和资金。点击 ⓘ 查看产品信息。
shortcuts|M 목표 · B 건설 · Esc 뒤로 · Space 일시정지|M Goals · B Build · Esc Back · Space Pause|M 目標 · B 建設 · Esc 戻る · Space 停止|M 目标 · B 建设 · Esc 返回 · 空格 暂停
final|최종 계약|Final contract|最終契約|最终合同
trial|시제품 승인|Prototype approved|試作承認|样品通过
again|승인 후 세 묶음을 새로 생산하세요|Produce three new batches after approval|承認後に3組を新しく生産|通过后再生产三批
victory|무인 생산 셀 납품 성공!|Robotic cell delivered!|無人製造セル納品達成！|无人生产单元交付成功！
chip|첫 자체 칩 출하!|First in-house chip shipped!|自社チップ初出荷！|首批自研芯片已交付！
startOver|새로 시작|Restart|やり直す|重新开始
failed|지금은 할 수 없어요|Not available now|今はできません|暂时无法操作
nextLevel|다음 레벨|Next level|次のレベル|下一等级
loadingError|게임을 불러오지 못했어요. 파일을 다시 열어 주세요.|Could not load the game. Reopen the file.|ゲームを読み込めません。ファイルを開き直してください。|加载失败，请重新打开文件。
shop0|로지 전기상회|Rosie’s Electric|ロージー電材店|罗茜电料店
shop1|메이 서점|May Books|メイ書店|梅书店
shop2|벨 홈|Belle Home|ベルホーム|贝尔家居
shop3|잭 운송|Jack Freight|ジャック運輸|杰克货运
shop4|케이 테크|K Tech|ケイテック|凯科技
shop5|솔 디자인|Sol Design|ソルデザイン|索尔设计
shop6|웨스트 목장|West Ranch|西部牧場|西部牧场
shop7|루의 주방|Lou’s Kitchen|ルーの厨房|卢的厨房
hq|본사|HQ|本社|总部
hqName|회사 이름|Company name|会社名|公司名称
renameCompany|회사명 변경|Rename company|会社名を変更|修改公司名称
companyTaken|이미 사용 중인 이름이에요. 다른 이름을 입력해 주세요.|Name taken. Choose another name.|使用中の会社名です。別の名前を入力してください。|该名称已被使用，请输入其他名称。
companyPending|연결되면 회사명을 확인할게요.|We’ll check the name when online.|接続後に会社名を確認します。|联网后将检查公司名称。
hqFound|본사 짓기|Build HQ|本社を建てる|建造总部
hqLetter|“다음 주문서엔 회사 이름을 뭐라고 적을까요?”|“What company name should I put on the next order?”|「次の注文書には、会社名をどう書きましょうか？」|“下一张订单上，贵公司的名字怎么写呢？”
hqSign|“간판에 회사 이름을 달아 놓으니 근사하네요!”|“Your company name looks great on that sign!”|「看板に会社の名前が入ると、素敵ですね！」|“招牌上挂着您的公司名，真气派！”
hqBad|회사 이름을 확인해 주세요|Check the company name|会社名を確認してください|请检查公司名称
hqTeam|직원 관리|Staff|社員管理|员工管理
hqJobs|채용|Recruitment|採用|招聘
hqOdds|1인당 확률|Per applicant|1人あたりの確率|每位应聘者概率
hqNextPost|다음 공고|Next refresh|次の更新|下次刷新
hqRefresh|즉시 갱신|Refresh now|今すぐ更新|立即刷新
hqRefreshed|새 채용 공고가 도착했어요|New applicants are here!|新しい応募者が来ました|新一批应聘者来了
hqHired|채용 완료|Hired|採用済み|已聘用
hqPost|모집 공고|Post a job|求人を出す|发布招聘
hq8|대표 (나)|Founder (You)|代表（自分）|创始人（我）
hqSeats|직원 정원|Staff slots|社員枠|员工名额
hqFull|정원 마감|Staff full|定員上限|已满员
hqDismiss|해고|Dismiss|解雇|解雇
hqSeverance|해고 비용|Severance|解雇費用|解雇费
hqApplicants|지원자|Applicants|応募者|应聘者
hqRepost|다시 공고|Repost|再募集|重新招聘
hqReplace|교체 채용|Replace|入れ替え|替换招聘
hqChooseExit|해고할 직원 선택|Choose who to dismiss|解雇する社員を選択|选择解雇员工
hqHire|채용|Hire|採用|雇用
hqAuto|자동 배치|Auto-assign|自動配置|自动派驻
hqPlaced|배치 완료|Assigned|配置完了|派驻完成
hqRemove|배치 해제|Unassign|配置解除|取消派驻
hqIdle|대기 중|Available|待機中|待命
lab|연구소|Research lab|研究所|研究所
labRenovation|연구소 리모델링|Lab renovation|研究所の改装|研究所改造
buildLab|리모델링|Renovate lab|研究所を改装|改造研究所
study|연구|Research|研究|研究
studyTabHint|부품 탭을 눌러요|Tap the Parts tab|部品タブをタップ|点选零件页签
studyPlantHint|부품 공장을 선택해요|Select Parts factory|部品工場を選択|选择零件厂
studyStartHint|공장 특화 연구를 시작해요|Start Factory specialty research|工場特化の研究を開始|开始工厂专精研究
managerRole|관리자|Manager|管理者|管理员
managerPick|관리자 선택|Choose a manager|管理者を選択|选择管理员
managerEmpty|선택할 관리자가 없어요.|No managers available.|選べる管理者がいません。|暂无可选的管理员。
managerMove|이동|Move|移動|调动
managerSwap|교체|Swap|入れ替え|互换
managerAssign|배치|Assign|配置|派驻
allFields|모든 분야|All fields|全分野|全部领域
researchPace|연구 속도|Research speed|研究速度|研究速度
managers|관리자|Managers|管理者|管理员
process|생산 효율|Efficiency|生産効率|生产效率
sectorParts|부품|Parts|部品|零件
sectorHome|가전|Home|家電|家电
sectorRobots|로봇·장비|Robotics|ロボット|机器人
sectorChips|반도체|Chips|半導体|半导体
sectorDevices|IT 기기|Devices|IT機器|数码
powerTech|전기·가전|Electrical|電気・家電|电气家电
sensing|센서·제어|Sensing|センサー・制御|传感控制
sensingTab|센서·제어|Sensing|センサー|传感控制
motionTech|로봇·자동화|Robotics|ロボット|机器人
chipTech|반도체|Chips|半導体|半导体
topic0|작업 동선 개선|Workflow design|作業動線の改善|优化作业动线
topic1|조립 공정 표준화|Assembly standards|組立工程の標準化|装配标准化
topic2|생산 라인 최적화|Line optimization|ライン最適化|生产线优化
topic3|지능형 공정 관리|Smart manufacturing|スマート生産管理|智能生产管理
topic4|모터와 공기 순환|Motors & airflow|モーターと空気循環|电机与空气循环
topic5|전력 전달과 스위치|Power & switching|送電とスイッチ|输电与开关
topic6|무선 청소 기술|Cordless cleaning|コードレス清掃|无线清洁技术
topic7|고출력 전원 설계|High-power systems|高出力電源設計|大功率电源设计
topic8|환경 감지와 구동|Sensing & actuation|環境検知と駆動|环境感知与驱动
topic9|센서 통신|Sensor networks|センサー通信|传感器通信
topic10|정밀 계측|Precision sensing|精密計測|精密测量
topic11|로봇 제어 시스템|Robot controls|ロボット制御|机器人控制系统
topic12|생활 가전 자동화|Home automation|家電の自動化|家电自动化
topic13|스마트 구동 장치|Smart drives|スマート駆動装置|智能驱动装置
topic14|이송과 선별 자동화|Sorting & transport|搬送と選別の自動化|输送与分拣自动化
topic15|산업용 로봇 공학|Industrial robotics|産業ロボット工学|工业机器人技术
topic16|웨이퍼 가공 기초|Wafer processing|ウェハー加工の基礎|晶圆加工基础
topic17|전력 반도체 공정|Power semiconductors|パワー半導体工程|功率半导体工艺
topic18|영상 처리와 센서 칩|Imaging & sensor chips|画像処理とセンサーチップ|图像处理与传感芯片
topic19|AI 연산과 무인 생산|AI & autonomous lines|AI演算と無人生産|AI计算与无人生产
techEffects|연구 효과|Benefits|研究効果|研究效果
techProducts|연구로 열리는 제품|New recipes|研究で開放する製品|研究解锁产品
techSpecialty|공장 특화|Factory specialty|工場特化|工厂专精
techSitesOwned|보유 #동|Sites owned: #|保有 #棟|已拥有 # 座
techAfterBuild|준공 후|After construction|完成後|建成后
techBuildFirst|이 공장 준공 필요|Build this factory first|この工場の完成が必要|需先建成该工厂
techPlantPace|동일 공장 전체 생산 속도|Speed at all sites of this type|同種の全工場の生産速度|所有同类工厂生产速度
techUnlock|제작 조건|Production requirements|製造条件|生产条件
techPick|제품 선택|Choose a product|製品を選択|选择产品
techLeft|남은 제품|Remaining|残り|剩余
techDone|연구 완료|Research complete|研究完了|研究完成
techPending|완료 대기|Ready|完了待ち|待完成
finishStudy|연구 완료|Complete|研究完了|完成研究
otherStudy|다른 과제 연구 중|Another study is running|他の課題を研究中|其他课题研究中
techBusy|연구 중|In progress|研究中|研究中
allSites|전체 공장|All factories|全工場|所有工厂
hqBase|기본|Base|基本|基础
hqSpecial|특화|Specialty|専門|专长
hq0|지민|Jimin|ジミン|智敏
hq1|마커스|Marcus|マーカス|马库斯
hq2|디에고|Diego|ディエゴ|迭戈
hq3|프리야|Priya|プリヤ|普里娅
hq4|테스|Tess|テス|苔丝
hq5|카이|Kai|カイ|凯
hq6|클레어|Claire|クレア|克莱尔
hq7|헨리|Henry|ヘンリー|亨利
hq9|루크|Luke|ルーク|卢克
hq10|유나|Yuna|ユナ|尤娜
hq11|오웬|Owen|オーウェン|欧文
hq12|나리|Nari|ナリ|娜莉
hq13|이삭|Isaac|アイザック|艾萨克
hq14|루시|Lucy|ルーシー|露西
hq15|레오|Leo|レオ|里奥
hq16|메이|May|メイ|梅
hq17|조지|George|ジョージ|乔治
hq18|미아|Mia|ミア|米娅
hq19|제이크|Jake|ジェイク|杰克
hq20|로라|Laura|ローラ|劳拉
hq21|준|Jun|ジュン|俊
hq22|엘라|Ella|エラ|艾拉
hq23|마테오|Mateo|マテオ|马特奥
hq24|리나|Lina|リナ|莉娜
hq25|맥스|Max|マックス|马克斯
hq26|월터|Walter|ウォルター|沃尔特
hq27|루비|Ruby|ルビー|露比
hq28|코지|Koji|コウジ|浩二
hq29|사라|Sara|サラ|莎拉
hq30|아서|Arthur|アーサー|亚瑟
hq31|자라|Zara|ザラ|扎拉
hq32|폴|Paul|ポール|保罗
hq33|케이트|Kate|ケイト|凯特
hq34|라비|Ravi|ラヴィ|拉维
hq35|하나|Hana|ハナ|花
hq36|브루노|Bruno|ブルーノ|布鲁诺
hq37|소피|Sophie|ソフィー|索菲
hq38|빅터|Victor|ビクター|维克多
hq39|에이미|Amy|エイミー|艾米
hq40|루이스|Luis|ルイス|路易斯
hq41|로즈|Rose|ローズ|罗丝
hq42|마크|Mark|マーク|马克
hq43|수진|Sujin|スジン|秀珍
hq44|고든|Gordon|ゴードン|戈登
hq45|니나|Nina|ニナ|妮娜
hq46|오마르|Omar|オマル|奥马尔
hq47|샬럿|Charlotte|シャーロット|夏洛特
hq48|피터|Peter|ピーター|彼得
hq49|사키|Saki|サキ|咲
hq50|베니|Benny|ベニー|本尼
hq51|리암|Liam|リアム|利亚姆
hq52|안야|Anya|アーニャ|安雅
hq53|민호|Minho|ミンホ|敏浩
hq54|유이|Yui|ユイ|结衣
hq55|빈센트|Vincent|ヴィンセント|文森特
hq56|레일라|Leila|レイラ|莱拉
hq57|태오|Theo|テオ|西奥
hq58|앨리스|Alice|アリス|爱丽丝
hq59|산티아고|Santiago|サンティアゴ|圣地亚哥
hq60|지아|Jia|ジア|佳
hq61|칼렙|Caleb|ケイレブ|凯勒布
hq62|페니|Penny|ペニー|佩妮
hq63|펠릭스|Felix|フェリックス|费利克斯
hq64|시은|Sieun|シウン|诗恩
hq65|하루|Haru|ハル|春
hq66|마야|Maya|マヤ|玛雅
hq67|이안|Ian|イアン|伊恩
hq68|조이|Zoe|ゾーイ|佐伊
hq69|유토|Yuto|ユウト|悠斗
hq70|다니카|Danica|ダニカ|达妮卡
hq71|노아|Noah|ノア|诺亚
hq72|해나|Hannah|ハンナ|汉娜
hq73|제이|Jay|ジェイ|杰
hq74|아이샤|Aisha|アイシャ|艾莎
hq75|루벤|Ruben|ルーベン|鲁本
hq76|에반|Evan|エヴァン|埃文
hq77|밀라|Mila|ミラ|米拉
hq78|하비|Harvey|ハーヴィー|哈维
hq79|지수|Jisu|ジス|智秀
hq80|벤|Ben|ベン|本
hq81|사미라|Samira|サミラ|萨米拉
hq82|토비|Toby|トビー|托比
hq83|엠마|Emma|エマ|艾玛
hq84|켄|Ken|ケン|健
hq85|엘리|Ellie|エリー|埃莉
hq86|앤드류|Andrew|アンドリュー|安德鲁
hq87|레이나|Reina|レイナ|玲奈
hq88|앨버트|Albert|アルバート|阿尔伯特
hq89|라라|Lara|ララ|拉拉
hq90|아룬|Arun|アルン|阿伦
hq91|그레이스|Grace|グレース|格蕾丝
hq92|빈스|Vince|ビンス|文斯
hq93|유리|Yuri|ユリ|由里
hq94|데이먼|Damon|デイモン|达蒙
hq95|이사벨|Isabel|イザベル|伊莎贝尔
hq96|현우|Hyunwoo|ヒョヌ|贤宇
hq97|릴리|Lily|リリー|莉莉
hq98|찰리|Charlie|チャーリー|查理
hq99|하린|Harin|ハリン|夏琳
hq100|데릭|Derek|デレク|德里克
hq101|올리버|Oliver|オリバー|奥利弗
hq102|루나|Luna|ルナ|露娜
hq103|서준|Seojun|ソジュン|瑞俊
hq104|바이올렛|Violet|バイオレット|维奥莱特
hq105|재스퍼|Jasper|ジャスパー|贾斯珀
hq106|미나|Mina|ミナ|美奈
hq107|마일스|Miles|マイルズ|迈尔斯
hq108|아이비|Ivy|アイビー|艾薇
hq109|에릭|Eric|エリック|埃里克
hq110|노라|Nora|ノラ|诺拉
hq111|케이|Kei|ケイ|圭
hq112|벨라|Bella|ベラ|贝拉
hq113|도윤|Doyun|ドユン|道允
hq114|웬디|Wendy|ウェンディ|温迪
hq115|로빈|Robin|ロビン|罗宾
hq116|아다|Ada|エイダ|艾达
hq117|소라|Sora|ソラ|空
hq118|나디아|Nadia|ナディア|娜迪娅
hq119|오스카|Oscar|オスカー|奥斯卡
hq120|아리아|Aria|アリア|阿莉娅
hq121|마틴|Martin|マーティン|马丁
hq122|세라|Serah|セラ|塞拉
hq123|은우|Eunwoo|ウヌ|银宇
hq124|에바|Eva|エヴァ|伊娃
hq125|렌|Ren|レン|莲
hq126|아인|Ein|アイン|艾因
hq127|올리비아|Olivia|オリビア|奥利维娅
hq128|아담|Adam|アダム|亚当
hq129|소피아|Sophia|ソフィア|索菲娅
hq130|마누엘|Manuel|マヌエル|曼努埃尔
hq131|아키|Aki|アキ|秋
hq132|영호|Youngho|ヨンホ|英浩
hq133|이리스|Iris|アイリス|伊里斯
hq134|엘리엇|Elliot|エリオット|埃利奥特
hq135|야라|Yara|ヤラ|雅拉
hq136|유진|Eugene|ユージン|尤金
hq137|마리|Marie|マリー|玛丽
hq138|알렉스|Alex|アレックス|亚历克斯
hq139|이네스|Ines|イネス|伊内斯
hq140|히로|Hiro|ヒロ|宏
hq141|줄리아|Julia|ジュリア|朱莉娅
hq142|로버트|Robert|ロバート|罗伯特
hq143|연희|Yeonhee|ヨニ|妍熙
hq144|밀턴|Milton|ミルトン|米尔顿
hq145|헬렌|Helen|ヘレン|海伦
hq146|닐|Neil|ニール|尼尔
hq147|아미나|Amina|アミナ|阿米娜
hq148|진|Jin|ジン|真
hq149|로잘린|Rosalyn|ロザリン|罗莎琳
hq150|니콜라|Nikola|ニコラ|尼古拉
pace|생산 속도|Speed|生産速度|生产速度
thrift|제작비|Cost|製造費|制造费
sales|판매가|Sale price|売価|售价
mentor|수거 경험치|Collect XP|回収経験値|收取经验
nextBuyer|다음 바이어|Next buyer|次のバイヤー|下一位买家
enRoute|오는 중|Arriving|移動中|正在赶来
buyerGone|방문 종료|Visit ended|訪問終了|访问结束
buyerSwap|교체 대기|Replacing|交代待ち|更换等待
buyerPaid|거래 완료|Sold|取引完了|交易完成
allPlants|모든 공장|All plants|全工場|所有工厂
storyHQ|“주문서가 벌써 한 상자네요. 이제 사무실이 필요하겠어요!”|“A whole box of orders already! Looks like you’ll need an office!”|「もう注文書がひと箱分ですね。そろそろ事務所が要りますね！」|“订单已经攒了一整箱啦，您也该有间办公室了！”
story10|“사장님이 만든 부품을 싣고 벌써 세 개 주를 건너왔어요!”|“I’ve already hauled your parts across three states!”|「社長の作った部品を積んで、もう三つの州を越えてきましたよ！」|“载着您做的零件，我已经跑过三个州了！”
story60|“창고에서 전선 뽑는 기계를 찾아냈던 거 기억나세요? 이젠 공장 설비까지 직접 만드시네요.”|“Remember that wire machine we found in the warehouse? Now you build your own factory equipment.”|「倉庫で電線を作る機械を見つけたの、覚えてますか？ 今じゃ工場の設備までご自分で作るんですね。」|“还记得在仓库里找到的那台拉线机吗？如今您连工厂设备都能自己造了。”
storyEnd|“본사 로비에 제 글씨가 걸려 있길래 가까이 가 봤죠. 그때 그 주문서더라고요. 전선 한 롤, 11달러.”|“I saw my handwriting in your lobby and took a closer look. It was that first order. One roll of wire, eleven dollars.”|「本社のロビーに私の字が飾ってあって、近くで見たんです。あの注文書でした。電線一巻、11ドル。」|“我看见总部大厅里挂着我的字，走近一看，原来是当初那张订单。一卷电线，11美元。”
utilityStudyRequired|연구 필요|Research required|研究が必要|需要研究
utilityStudyEffect|★ # 투자 가능|Unlock ★ # investment|★ # への投資を解放|解锁 ★ # 投资
labSlotFree|연구 가능|Slot available|研究可能|可研究
labSlotsFull|두 과제 연구 중|Both slots in use|2件研究中|两个研究位已满
webgl|3D 가속을 켠 브라우저에서 열어 주세요|Open in a browser with WebGL 2 enabled|WebGL 2を有効にしてください|请使用启用WebGL 2的浏览器
storySV|해도 위의 늑대|The Wolf on the Chart|海図のオオカミ|海图上的狼
storySV.1|선장님, 해도에 웬 늑대가 그려져 있어요?|Captain, what’s a wolf doing on your chart?|船長、海図のオオカミは何ですか？|船长，海图上怎么画着一只狼？
storySV.2|딸애가 그렸어요. 이 길로 오면 자기 전에 늑대 동화를 읽어 줄 수 있대요.|My daughter drew it. This way I’m home for her wolf story.|娘が描いたんです。この航路なら、寝る前にオオカミの話を読んでやれるって。|我女儿画的。她说走这条航线，我就赶得及给她念狼的睡前故事。
storySV.3|저 섬에 자유의 여신상을 세우면, 배에서도 어디서 꺾을지 보이겠네요.|The Statue of Liberty on that island could mark your turn.|あの島に自由の女神像を建てれば、船からでも進路を変える目印になりますね。|那座岛上要是立起自由女神像，从船上也能看出该在哪儿拐弯了。
storySV.4|횃불이랑 등대가 딱 겹칠 때 꺾었더니, 어젠 해 지기 전에 집에 갔어요.|I turned where the torch met the lighthouse. Home by dusk!|たいまつと灯台が重なったところで曲がったら、昨日は日が暮れる前に帰れましたよ。|火炬和灯塔刚好重合时，我就转舵。昨天太阳还没下山，我就到家了。
storySV.5|그래서 늑대 목소리도 내 주셨어요?|So, did you do the wolf’s voice for her?|それで、オオカミの声もやってあげたんですか？|那您也学狼叫给她听了？
storySV.6|그건 딸애가 냈어요. 제가 한 장 읽고 잠들었더니 귀에 대고… 어흥!|She did. I dozed off on page one. Right in my ear… Grrr!|娘がやりました。一ページ読んで寝ちゃったら、耳元で…ガルルッ！|是她学的。我念了一页就睡着了，她凑到我耳边……嗷呜！
storySO|왕국을 실은 배|A Kingdom on Board|王国を積んだ船|载着王国的船
storySO.1|선장님, 원료는 섬에서 올 때만 싣는데 왜 뱃삯은 왕복이에요?|Captain, why pay both ways if we only haul cargo back?|船長、原料を積むのは島からの帰りだけなのに、運賃はどうして往復分なんです？|船长，咱们只在从岛上回来的时候装原料，怎么还得付往返运费？
storySO.2|갈 때는 빈 배라서요. 기름값을 낼 사람이 우리밖에 없거든요.|We sail out empty. There’s no one else to pay for fuel.|行きは空荷ですから。燃料代を出すのが、うちだけなんですよ。|去的时候是空船嘛，油钱只能咱们自己出。
storySO.3|시드니 오페라 하우스가 문을 열면 섬 순회공연을 한대요. 무대 짐을 우리가 실어 주면요?|Sydney Opera House has an island tour. Can we ship the sets?|シドニー・オペラハウスの開館後、劇団が島々を回るそうです。舞台セット、うちで運びませんか？|听说悉尼歌剧院一开幕，剧团就要去各个岛巡演。演出的布景让咱们运，怎么样？
storySO.4|첫 공연 짐, 오늘 실었어요. 가는 편은 극단이 냈으니 원료 운송비는 깎아 드렸고요.|Sets loaded! They paid one way, so I cut your freight bill.|初公演の荷物、今日積みましたよ。行きの運賃は劇団持ちなので、原料の運賃は安くしておきました。|首场演出的布景今天装船了。去程的运费剧团付了，原料的运费我也给您减了。
storySO.5|잠깐만요. 짐 목록에 성 한 채에 숲 하나… 이게 다 들어갔어요?|Wait. A castle and a whole forest… Did all that fit?|ちょっと待って。積み荷にお城一つと森一つ…これ、全部積めたんですか？|等等，清单上有一座城堡，还有一片森林……这些都装进去了？
storySO.6|네. 성을 반으로 접으니까 왕국 하나가 딱 들어가던데요.|Yep. Fold the castle in half and a whole kingdom fits.|ええ。お城を半分に折ったら、王国一つがすっぽり収まりましたよ。|对呀。把城堡对折，刚好装下一整个王国。
storySK|하루 여유|An Extra Day|一日の余裕|多给一天
storySK.1|컴퓨터를 어제까지 보내 달라던 바이어, 기억하세요?|Remember the buyer who needed those PCs yesterday?|パソコンを昨日までに送ってほしいって言ってた取引先、覚えてます？|您还记得那位说电脑昨天就得送到的买家吗？
storySK.2|네. 사무실에 책상만 덩그러니 있다던 분이요.|Sure. The one with nothing but desks in the office.|ええ、オフィスに机しかないって言ってた方ですね。|记得。就是办公室里只有桌子的那位吧。
storySK.3|부르즈 할리파에 본사를 연대요. 앞으론 전 세계 지사 주문을 거기서 한꺼번에 주신대요.|Their new HQ in Burj Khalifa will pool orders worldwide.|ブルジュ・ハリファに本社を置くそうです。これからは各国の支社からの注文をそこにまとめるって。|他们要在哈利法塔设总部。以后各国分公司的订单都由总部统一发给我们。
storySK.4|주문을 모으니 매번 화물칸이 꽉 차요. 항공사도 짐을 다 실을 때마다 다음 편을 앞당겨 준대요.|We fill the hold every time, so the next plane comes sooner.|注文がまとまって貨物室は毎回いっぱいです。満載になるたび、航空会社が次の便を早めてくれるそうです。|订单一合并，货舱每次都能装满。航空公司说，只要装满，就能把下一班提前。
storySK.5|잘됐네요. 이번엔 언제까지 보내 달래요?|Great! When do they need this one?|それはよかった。で、今回はいつまでに届ければ？|那太好了。这次他们要哪天送到？
storySK.6|이번엔 하루 여유를 주셨어요. 오늘까지요.|They gave us an extra day this time. It’s due today.|今回は一日余裕をくれました。今日までです。|这次他们多给了一天。今天就得送到。`.split(`
`).map(e=>{let[t,...n]=e.split(`|`);return[t,n]})),Ja=class{constructor(e=0){this.index=+e>=0&&+e<4?+e:0}t(e){let t=qa[e]||Ua[e];if(!t)throw Error(`Unknown text `+e);return t[this.index]}plant(e){return Wa[e][this.index]}utility(e){return Ga[e][this.index]}};function Ya(e,t){let n=0;for(let r of e.ready)r===t&&n++;for(let r of e.schedule)r.id===t&&(n+=r.qty??1);return n}function Xa(e,t){let n=e.store.qty(t);for(let r of e.plants)n+=Ya(r,t);for(let r of e.pickups.incoming)for(let e of r.cargo)e===t&&n++;return n}function Za(e,t){if(!e.openingGuide||![`A1`,`A2`,`A3`,`B1`,`B2`].includes(t))return 0;let n=e.market.offers[0],r=0;if(n?.lesson){if(e.market.trip(n.id))return 0;r=n.items[t]??0;for(let[i,a]of Object.entries(n.items)){let n=g[i].materials[t];n&&(r+=n*Math.max(0,a-Xa(e,i)))}}else{let n=aa[e.missions.cursor];if(n.key===`B2`){let i=Math.max(0,n.target-(e.collected.B2||0)-Xa(e,`B2`));if(t===`B2`)return i;r=i*(g.B2.materials[t]??0)}if(t===`A1`){if(e.market.trucks.some(e=>e.quote?.items?.A1))return 0;r=Math.max(1,r)}}return Math.max(0,r-Xa(e,t))}var Qa=class{constructor(e,t,n,r){Object.assign(this,{id:e,family:t,plot:n,stage:1,equipment:r?Re[t]??ze[t]:ze[t],construction:0,awaiting:!1,improving:!1,queue:[],lines:[],completedRuns:0,ready:[],pairs:[],quality:[],records:{},priority:!1,rate:1,paused:!1,autoPickup:!1,stockTargets:{}},r),!this.improving&&this.id===1&&this.family===0&&(this.construction=Math.min(this.construction,4)),this.improving&&(this.construction=Math.min(this.construction,Ke(this.family,this.stage))),delete this.eco,delete this.pickup}get resale(){return Math.floor((this.guidePaid??this.equipment)*.6)}get managerSlots(){return Ye(this.stage)}get limits(){return Je[this.stage-1]}get total(){return Object.values(this.records).reduce((e,t)=>e+t,0)}get types(){return Object.keys(this.records).length}get scheduled(){return this.lines.length+this.queue.length}get capacity(){return Math.max(0,this.limits[1]-this.scheduled)}get schedule(){return[...this.lines,...this.queue]}get completedSlots(){return this.ready.length-this.pairs.length}get outcomes(){let e=[];for(let t=0;t<this.ready.length;){let n=this.pairs.includes(t)?2:1;e.push({id:this.ready[t],index:t,qty:n}),t+=n}return e}get blocked(){return this.completedSlots>=this.limits[2]}get onSite(){return!!this.construction||this.awaiting}get working(){return!this.paused&&!this.blocked&&this.lines.length>0}get usage(){return this.onSite&&!this.improving?[0,0]:rt(this.family,this.stage)}get upgrade(){let e=this.stage;if(e>=5)return null;let t=Ie(this.family),n=t.filter(t=>t.tier===e+1),r=this.family>=16?t[0].level<20?[4,9,20,34]:t[0].level<35?[3,6,12,20]:[2,4,6,8]:this.family<4?[this.family===0?7:8,24,48,80]:this.family<8?[5,12,24,36]:this.family===11||this.family>=14?[2,4,6,8]:[3,7,12,18];return{next:n,parts:this.family===0&&e===1?[0,1,0]:tn[e-1],level:Math.min(60,n[0]?.level??1/0,t[0].level+[0,1,5,10,15][e]),amount:r[e-1],types:e===1?1:e===4?3:2,managers:Ye(e+1),cost:Math.ceil(ze[this.family]*Xe[e-1]/100),duration:Ke(this.family,e)}}get duration(){return this.improving?this.upgrade.duration:this.id===1&&this.family===0?4:Ue[this.family]}#e(e,t){return e.warehouseReady&&!!t&&!this.onSite&&!e.plantInTransit(this)&&(this.family===0&&this.stage===1?e.access(`partsUpgrade`,t.level):e.level>=t.level)&&this.total>=t.amount&&this.types>=t.types}meetsUpgrade(e,t=this.upgrade){return this.#e(e,t)&&(e.store.hasParts(t.parts)||!!e.wheelSupport(this)?.timber)}upgradeGemQuote(e){if(e.find(this.id)!==this||!Number.isInteger(this.stage)||this.stage<1||this.stage>=5||this.onSite||this.improving||e.wheelSupport(this))return null;let t=this.upgrade;return Tr(e,t,this.#e(e,t))}improveWithGems(e,t,n,r){let i=this.upgradeGemQuote(e);if(t!==this.stage||!i?.eligible||!i.affordable||n!==i.gems)return!1;let a=this.upgrade,o=e.store.parts,{money:s,spent:c}=e,{wheelsStarted:l,wheels:u}=e.missions;if(!e.spend(a.cost))return!1;if(e.gems-=n,e.store.consumeParts(a.parts.map((e,t)=>Math.min(e,o[t]))),this.#t(e,a),!r)return!0;let d=!1;try{d=r()===!0}finally{d||(e.money=s,e.spent=c,e.gems+=n,e.store.parts=o,this.improving=!1,this.construction=0,l===void 0?delete e.missions.wheelsStarted:e.missions.wheelsStarted=l,u!==void 0&&(e.missions.wheels=u))}return d}canPayUpgrade(e,t=this.upgrade){return!!t&&(e.canSpend(t.cost)||!!e.wheelSupport(this))}improve(e){let t=this.upgrade;if(!this.meetsUpgrade(e,t))return!1;let n=e.wheelSupport(this);return n&&(e.money+=n.cash,e.store.parts[1]+=n.timber),e.spend(t.cost)?(e.store.consumeParts(t.parts),this.#t(e,t)):!1}#t(e,t){return this.improving=!0,this.construction=t.duration,this.family===0&&this.stage===1&&(e.missions.wheelsStarted=!0,delete e.missions.wheels),!0}fee(e,t,n=1){return n*Math.max(1,Math.round(t.fee*(1-(e.hq.bonus(this,`thrift`)+(e.lab.efficiency?.discount||0))/100)))}supportedUnits(e,t){if(t===`A1`&&e.missions?.wheels){let t=e.wheelSupport(this);if(!t||t.missing)return t?.missing??0}return Za(e,t)}payable(e,t,n=1){let r=this.fee(e,t)*n;return r>e.money&&n<=this.supportedUnits(e,t.id)?e.money:r}affordable(e,t,n=1){return this.#n(e,t,n,ji(t))}#n(e,t,n,r){let i=Qe(g[t],n),a=Math.max(0,Math.floor(e.productionBudget/this.fee(e,i,n)));n===1&&(a=Math.max(a,this.supportedUnits(e,t)));for(let[t,n]of Object.entries(i.materials))a=Math.min(a,Math.floor(e.store.free(t)/n));return r<0?a:Math.min(a,Math.floor(e.port.stock[r]/n))}reserve(e,t,n,r=this.queue,i=1){return r===this.queue&&n>this.capacity?!1:this.#r(e,t,n,r,i,ji(t))}#r(e,t,n,r,i,a){if(![1,2].includes(i)||!Number.isSafeInteger(n)||n<=0||this.#n(e,t,i,a)<n)return!1;let o=Qe(g[t],i),s=this.fee(e,o,i);for(let c=0;c<n;c++){let n=Math.min(s,e.money),c=e.store.consume(o.materials);a>=0&&(e.port.stock[a]-=i),r.push({id:t,...i===2?{qty:i}:{},paid:!0,inputs:o.inputs,fee:n,premium:c,...a>=0?{ore:a}:{},...n<s?{funded:!0}:{}}),e.money-=n,e.spent+=n}return!0}migrateQueue(e){for(let e of this.lines){let t=g[e.id].seconds;e.id===`A1`||e.id===`A6`?e.left=Math.min(e.left,t):e.left>t&&(e.left*=t/Me[e.id])}let t=this.queue.length;this.queue=this.queue.filter(t=>{if(delete t.auto,t.paid){if(je(t))return!0;let n=Qe(g[t.id],t.qty),r=t.inputs??ke[t.id]??Oe[t.id]??n.inputs;if(r.length===n.inputs.length&&r.every((e,t)=>e===n.inputs[t]))return t.inputs=n.inputs,!0;for(let t of r)e.store.stock[t]=e.store.qty(t)+1;e.store.restorePremium(t.premium),e.money+=t.fee??n.fee,e.spent-=t.fee??n.fee}let n=[],r=t.paid?-1:ji(t.id);return this.#r(e,t.id,1,n,t.qty??1,r)?(Object.assign(t,n[0]),!0):!1});let n=t-this.queue.length;return this.queue=this.queue.flatMap(e=>{if(e.qty!==2)return[e];let t=g[e.id],n=e.fee??t.fee*2;return[0,1].map(r=>{let i={};for(let[n,a]of Object.entries(e.premium||{})){let e=t.materials[n],o=Array.isArray(a)?a.slice(r*e,(r+1)*e):Math.max(0,Math.min(e,a-r*e));(o.length||o>0)&&(i[n]=o)}return{id:t.id,paid:!0,...e.ore===void 0?{}:{ore:e.ore},inputs:e.inputs.slice(r*e.inputs.length/2,(r+1)*e.inputs.length/2),fee:r?Math.ceil(n/2):Math.floor(n/2),premium:i}})}),this.lines=this.lines.flatMap(e=>e.qty===2?(delete e.qty,[e,{...e}]):[e]),this.pairs=[],n}unlocked(e,t){return!!t&&t.family===this.family&&e.recipeOpen(t)&&t.tier<=this.stage&&e.lab.allows(t.id)}get planned(){return this.queue.filter(e=>e.planned).length}batchCount(e,t){return e.level<3||this.onSite||!this.unlocked(e,g[t])?0:Math.min(this.capacity,this.affordable(e,t))}enqueue(e,t,n=1){let r=g[t];return!this.unlocked(e,r)||!Number.isInteger(n)||n<1||n>this.capacity||this.onSite||!this.reserve(e,t,n)?!1:(this.feed(e),!0)}cancel(e,t){if(!Number.isInteger(t)||!this.queue[t]?.paid||this.queue[t].inputs.length>e.freeSpace)return!1;let[n]=this.queue.splice(t,1),r=g[n.id];for(let t of n.inputs)e.store.stock[t]=e.store.qty(t)+1;return n.ore!==void 0&&(e.port.stock[n.ore]+=n.qty??1),e.store.restorePremium(n.premium),e.money+=n.fee??r.fee,e.spent-=n.fee??r.fee,!0}nextSeconds(e,t){return g[t].seconds}finishEstimate(e,t){return(this.lines.reduce((e,t)=>e+t.left,0)+this.queue.reduce((e,t)=>e+g[t.id].seconds,0)+this.nextSeconds(e,t))/this.rate}feed(e){if(!(this.paused||this.blocked)&&(this.lines.some(e=>e.left<1e-7)&&this.finish(e),!(this.onSite||this.blocked)))for(;this.queue.length&&this.lines.length<this.limits[0];){let{id:t,qty:n}=this.queue.shift(),r=e.hq.bonus(this,`sales`),i=e.hq.bonus(this,`mentor`),a=r&&i?{sales:r,mentor:i}:r||-i;this.lines.push({id:t,...n?{qty:n}:{},left:g[t].seconds,...a?{quality:a}:{}})}}advance(e){this.construction>0&&!--this.construction&&(this.awaiting=!0),this.work(e,1)}work(e,t){if(!this.working)return;let n=this.lines[0];n.left=Math.max(0,n.left-this.rate*t),this.finish(e)}finish(e){if(!this.blocked&&this.lines[0]?.left<1e-7){let{id:t,quality:n=0}=this.lines.shift();for(this.completedRuns++;this.quality.length<this.ready.length;)this.quality.push(0);this.quality.push(n),this.ready.push(t),e.routines.record(e,`make`),e.produced[t]=(e.produced[t]||0)+1,fr(e,t)}}};xa.map((e,t)=>I.find(n=>n.key===`route`&&n.id===t&&n.index>=e).index);var $a=Object.freeze({z:24,streetY:.067,surface:4478828,curb:0xc6c9b5,half:3.28,inner:.82,outer:2.46,start:-69,terminal:69.3,flare:1.86});[...Array.from({length:7},(e,t)=>[-54+t*16,-42+t*16])];var eo=6.25,to=1.75,no=$a.half+.22,ro=1-(no-to)/(2*eo);function io(e){let t=e-$a.z,n=Math.abs(t);if(n>=14.25)return e;let r=n<to?n*no/to:no+(n-to)*ro;return $a.z+Math.sign(t)*r}var ao=ro;2*eo*ao;var oo=Object.freeze({x:-70,z:8});Object.freeze({entry:24,exit:40,doors:[30,34,38,42],z:-68.29,lane:-63.75});var so=Object.freeze({yard:{...kn,z:io(kn.z)},market:{x:oo.x,z:0,height:12.6,span:42},freight:{x:36,z:-73,height:10,span:89},southPort:{x:24,z:153,height:12,span:66},airport:{x:94,z:0,height:12,span:142}}),co=Object.freeze({x:-96,turn:-26,radius:17,approach:8,southTunnelZ:213});Object.freeze({x:co.x-co.radius-co.approach,z:co.turn-co.radius}),co.turn-co.radius*Math.PI/2-co.approach-15,co.southTunnelZ+15,Object.freeze({tangent:-57,radius:25,mid:-79.7,north:-116,east:133}),so.market,so.freight,so.airport,Object.freeze({parked:0,open:0,loading:.45,loaded:2,closed:2.5,leave:2.5,stop:11,return:13,reverse:22.3,end:24});var lo={x:Tt(23)[0]*16,z:de,road:8};oo.x-lo.x,Array.from({length:8},(e,t)=>t*16-56),aa.find(e=>e.key===`manager`).index+1;var uo=e=>te(e,`storageSlots`),fo=class{constructor(e,t,n){Object.assign(this,{plot:23,stock:{},bonus:0,premium:{},held:{},parts:Xt(),stage:0,building:0,awaiting:!1},e),Object.defineProperty(this,"landmarkSpace",{get:()=>uo(t),enumerable:!1}),Object.defineProperty(this,"industrySpace",{get:()=>Ee(n?.level??1).space,enumerable:!1}),Object.defineProperty(this,"monthlySpace",{get:()=>n?.routines?.monthly?.space??0,enumerable:!1});for(let[e,t]of Object.entries(this.premium))typeof t==`number`?this.premium[e]=Array(t).fill(15):t.sort((e,t)=>t-e);if(this.parts.length===3&&this.tickets!=null){let[e,t,n]=this.parts;this.parts=[e+n+Math.floor(this.tickets/2),t+Math.ceil(this.tickets/2)]}if(this.parts=Xt().map((e,t)=>this.parts[t]??e),delete this.tickets,delete this.credit,this.branch){let{stage:e,building:t,awaiting:r}=this.branch;n.money+=4500;for(let i=0;i<e+Number(!!(t||r));i++)n.money+=y.costs[i],rn(i).slice(0,qt.length).forEach((e,t)=>this.parts[t]+=e);this.acceptedExcess=y.capacities[e],delete this.branch}}get lanes(){return pe(this.stage)}get busy(){return!!(this.building||this.awaiting)}get expansion(){let e=this.stage;if(e>=y.costs.length)return null;let t=rn(e);return{level:y.levels[e],duration:y.durations[e],cost:y.costs[e],capacity:this.cap+y.capacities[e+1]-y.capacities[e],parts:t,ready:this.hasParts(t)}}#e(e,t){return e.warehouseReady&&!!t&&!this.building&&!this.awaiting&&e.access(`store`+(this.stage+1),t.level)}meetsUpgrade(e,t=this.expansion){return this.#e(e,t)&&t.ready}upgradeGemQuote(e){if(this!==e.store||!Number.isInteger(this.stage)||this.stage<0||this.building!==0||this.awaiting||!Array.isArray(this.parts))return null;let t=this.expansion;return Tr(e,t,this.#e(e,t))}improveWithGems(e,t,n,r){return Er(e,this,t,n,r)}expand(e){let t=this.expansion;return!this.meetsUpgrade(e,t)||!e.spend(t.cost)?!1:(this.consumeParts(t.parts),this.building=t.duration,!0)}depotAt(e){return e===this.plot?this:void 0}get productSlots(){return Object.values(this.stock).reduce((e,t)=>e+t,0)}get used(){return this.productSlots+this.parts.filter(e=>e>0).length}get cap(){return y.capacities[this.stage]+this.monthlySpace+this.bonus+this.landmarkSpace+this.industrySpace}qty(e){return this.stock[e]||0}free(e){return this.qty(e)-(this.held[e]||0)}missing(e){return Object.entries(e).filter(([e,t])=>this.free(e)<t)}can(e){return Object.entries(e).every(([e,t])=>Number.isInteger(t)&&t>0&&this.free(e)>=t)}consume(e){let t={};for(let[n,r]of Object.entries(e)){let e=this.premium[n],i=Math.max(0,r-this.free(n)+(e?.length??0));i&&(t[n]=e.splice(-i)),this.stock[n]-=r}return t}restorePremium(e={}){for(let[t,n]of Object.entries(e)){let e=this.premium[t]??=[];e.push(...Array.isArray(n)?n:Array(n).fill(15)),e.sort((e,t)=>t-e)}}saleBonus(e,t){return this.premium[e]?.slice(0,t).reduce((e,t)=>e+t,0)??0}discard(e,t){return!Object.hasOwn(this.stock,e)||!Number.isInteger(t)||t<1||t>this.free(e)?!1:(this.consume({[e]:t}),!0)}lock(e){if(!this.can(e))return!1;for(let[t,n]of Object.entries(e))this.held[t]=(this.held[t]||0)+n,this.premium[t]?.splice(0,n);return!0}load(e){for(let[t,n]of Object.entries(e)){if(!(this.held[t]>=n))throw Error(`reservation mismatch`);this.held[t]-=n,this.stock[t]-=n}}hasParts(e){return e.every((e,t)=>this.parts[t]>=e)}consumeParts(e){return this.hasParts(e)?(this.parts=this.parts.map((t,n)=>t-(e[n]??0)),!0):!1}},po={},mo=new Set(_.flatMap(e=>e.inputs));for(let e of _){let t=E[ji(e.id)],n=e.inputs.reduce((e,t)=>e+po[t].cost,e.fee+(t?t.cost/t.qty:0)),r=e.inputs.reduce((e,t)=>e+po[t].seconds,e.seconds),i=e.inputs.reduce((e,t)=>e+po[t].batchTime,e.seconds+36),a=!!t||e.inputs.some(e=>po[e].imported),o=e.inputs.reduce((e,t)=>Math.max(e,po[t].depth+1),0),s=o&&!mo.has(e.id)?1:Math.min(.7,o/5);po[e.id]={cost:n,seconds:r,batchTime:i,imported:a,depth:o,weight:s,margin:gt(e.price)-n}}var ho=[S.regular,S.premium,null,S.mixed,S.rail];function go(e,t){let{cost:n,weight:r}=po[e];if(t===6)return n*100/(100-S.air);let[i,a]=ho[t];return n*100/(100-i-(a-i)*r)}function _o(e,t=0){return Math.round(Object.entries(e).reduce((e,[n,r])=>e+r*go(n,t),0))}function vo(e,t,n=0){let r=g[e].price;if(t<S.level)return gt(r+Math.round(r*n/100));let i=go(e,0);return Math.round(i)+Math.round(i*n/100)}function yo(e){return Object.entries(e).reduce((e,[t,n])=>e+po[t].cost*n,0)}var bo=1800;x.reduce((e,t)=>e+1+t.length,0);function xo(e){return new Set([...So(e,T),...So(e,zr),...So(e,Rr),...So(e,jr)])}function So(e,t){let n=new Set;for(let r=0;r<ze.length;r++){let i=[new Set([0]),new Set,new Set,new Set];Br.forEach((n,a)=>{if(n.skill!==e)return;let o=new Set;for(let e=0;e<Vr.length;e++)for(let n=0;n<=(t===T?2:0);n++){let i=t(a,e,n);o.add(i.family===r?i.special:i.value)}for(let e=3;e>0;e--)for(let t of i[e-1])for(let n of o)i[e].add(t+n)});for(let e of i.slice(1))for(let t of e)n.add(t)}return n}var Co=xo(`sales`);[...Co,...Array.from(xo(`mentor`),e=>-e)],Math.max(...Co)/100;var wo=new Map;for(let e of _)wo.has(e.family)||wo.set(e.family,[]),wo.get(e.family).push(e);var To={book:2,tree:3,routines:3,attendance:st[2],store:10,levelPass:11,grid:Math.min(b.grid1,b.grid2)};function Eo(e,t){let n=[],r=(t,r)=>n.push({kind:t,id:r,level:e}),i=_.filter(t=>t.level===e);for(let e of i)r(`product`,e.id);for(let t of v)b[`plant`+t]===e&&r(`plant`,t);for(let t of jn)for(let r of t.steps)(r.rank===1?b[`grid`+r.id]:r.level)===e&&n.push({kind:`utility`,id:r.id,level:e,rank:r.rank});if(e>1&&t?.land?.unlocked!==!1)for(let[n,i]of Object.entries(ae))!i.retired&&d(n,t)===e&&r(`decor`,n);y.levels.includes(e)&&r(`warehouse`,y.levels.indexOf(e)),e===To.book&&r(`menu`,`logs`),e===3&&r(`feature`,`continuous`),e===To.routines&&r(`menu`,`routines`),e===To.attendance&&r(`menu`,`attendance`),e===To.store&&r(`menu`,`store`),e===To.levelPass&&r(`menu`,`levelPass`);let a=Pe.indexOf(e);a>0&&r(`buyer`,`buyer`+(a+1)),e>1&&vn.some(t=>t.level===e)&&r(`truckSlot`,vn.findIndex(t=>t.level===e)),e>1&&Sn.some(t=>t.level===e)&&r(`truckRank`,Sn.findIndex(t=>t.level===e));let o=En.findIndex(t=>t.level===e);o>0&&r(`drone`,o);let s=Dr.find(t=>t.stage>1&&t.level===e);s&&r(`hqUpgrade`,s.stage),e===b.lab1&&r(`feature`,`lab`);let c=Ln.findIndex(t=>t.level===e);c>0&&r(`labUpgrade`,c+1),e===b.hq&&r(`feature`,`hq`);for(let[t,n]of Object.entries(st))e===n&&r(`pace`,Number(t));x.forEach((t,n)=>{t.includes(e)&&r(`extraSite`,n)}),e===_t.level&&r(`feature`,`vip`),Fe[e]&&r(`feature`,Fe[e]),D.forEach((t,n)=>{b[`terminal`+n]===e&&r(`terminal`,t.key)}),E.forEach((t,n)=>{n>0&&t.level===e&&r(`voyage`,n)}),e===Se&&r(`contract`,`final`);let l=Te(e);if(l){if(l.families)for(let e of l.families)r(l.kind,e);else r(l.kind,e);r(`passReward`,e)}return t?.missionMode?n.filter(e=>e.kind===`terminal`||t.gate(Da(e))==null):n}var Do=e=>Object.hasOwn(b,e)?void 0:L(e);function B(e,t){if(Object.hasOwn(b,e))return`Lv.`+b[e];let n=L(e);return n==null?`Lv.`+t:`미션 `+R(n)}var V=new Ja(0),H=e=>`$`+e.toLocaleString(`en-US`),Oo=aa.find(e=>e.key===`revenue`&&e.cash),U=e=>[[Math.floor(e/3600),`시간`],[Math.floor(e/60)%60,`분`],[e%60,`초`]].filter(([e])=>e).map(([e,t])=>e+t).join(` `),W=(e,t=48)=>`<img alt="" src="${FT.images[`art_`+e]||FT.images[e]}" width="${t}" height="${t}">`,G=(e,t)=>`<a href="#wiki/${e}">${t}</a>`,K=e=>G(`product/`+e,g[e].ko),q=e=>G(`factory/`+e,V.plant(e)),J=(e,t)=>`<section><h2>${e}</h2>${t}</section>`,Y=(e,t)=>`<div class="table"><table><thead><tr>${e.split(`|`).map(e=>`<th>`+e+`</th>`).join(``)}</tr></thead><tbody>${t.map(e=>`<tr>`+e.map(e=>`<td>`+e+`</td>`).join(``)+`</tr>`).join(``)}</tbody></table></div>`,X=e=>`<div class="grid">`+e.join(``)+`</div>`,Z=(e,t,n,r)=>G(e,`${W(t,62)}<span><b>${n}</b><small>${r}</small></span>`),ko=(e,t)=>Z(`product/`+e.id,e.id,e.ko+(t?` × `+t:``),`${B(e.id,e.level)} · ${`★`.repeat(e.tier)} · ${e.seconds}초`),Ao=e=>`<span class="pill">`+e+`</span>`,jo=Yt.map((e,t)=>V.t(`part`+t)),Mo=e=>(100*(e<qt.length?5:1)/$t).toFixed(2)+`%`,No=e=>e.flatMap((e,t)=>e?[jo[t]+` `+e]:[]).join(` · `),Po=e=>e.reduce((e,t)=>e+t,0),Fo=e=>Po(e)?No(e)+` (총 `+Po(e)+`개)`:`—`,Io={home:[`book`,`기획 위키`,Ro],story:[`book`,`시나리오`,Cs],skyline:[`hammer`,`건물 성장 도감`,Jo],catalog:[`factory`,`공장과 제작법`,zo],growth:[`star`,`경험치와 미션`,ns],routines:[`dailyBoard`,`미션과 업적`,is],shop:[`storefront`,`상점`,os],pass:[`pass`,`패스`,cs],market:[`truck`,`마켓과 자재`,ls],levels:[`map`,`레벨별 해금`,us],build:[`land`,`부지와 기반 시설`,fs],storage:[`box`,`창고와 물류`,gs],lab:[`labFlask`,`연구소와 공장별 연구`,_s],office:[`hq`,`본사와 직원`,vs],vision:[`medal`,`스토리와 화면 설계`,js],cloud:[`box`,`계정과 저장`,Ms],changes:[`clock`,`변경 기록`,Ns]},Lo=e=>`<div class="road">`+e.map(e=>G(`product/`+e,W(e,66)+g[e].ko)).join(`<i>→</i>`)+`</div>`;function Ro(){return`<div class="hero"><div><strong>낡은 공장에서<br>무인 공장까지</strong><p>첫 주문은 로지 전기상회에 납품할 전선 한 롤.<br>마지막 주문은 스스로 일하는 생산 설비입니다.</p>${Ao(ze.length+`종의 공장`)} ${Ao(_.length+`개 제품`)} ${Ao(h.length+`레벨`)}</div>${W(`b0`,235)}</div>`+J(`성장 안내`,X([Z(`growth`,`dailyBoard`,`미션별 해금`,oa.length+`장 · `+I.length+`개 미션`),Z(`levels`,`star`,`레벨별 해금`,`레벨업 코인과 새 기능`),Z(`changes`,`A9`,`최근 변경 사항`,`전문 공장 · 화물 생산과 수거`)]))+J(`두 갈래로 이어지는 첫 부품`,`<p>전선을 바로 팔거나 다음 제품에 쓸 수 있습니다. 제품을 누르면 함께 필요한 부품과 구매품을 확인할 수 있습니다.</p>${Lo([`A1`,`B2`])}${Lo([`A1`,`C1`,`F3`])}`)+J(`운영 계획`,X([Z(`story`,`book`,`시나리오`,`벨웨더의 사람들과 에피소드별 대사`),Z(`skyline`,`hammer`,`건물 성장 도감`,`작업장에서 고층 빌딩까지`),Z(`market`,`gift`,`건설 자재 `+jo.length+`종`,`미션 · VIP · 화물 계약 · 보석 구매`),Z(`routines`,`dailyBoard`,`미션과 업적`,`일일 미션 · 누적 업적 · 출석 보상`),Z(`shop`,`storefront`,`상점`,`보석 · 캐시 · 패키지`),Z(`pass`,`pass`,`패스`,`레벨 패스 · 팩토리 패스`),Z(`build`,`land`,`공장과 기반 시설`,`추가 건설 · 부지 · 전력과 용수`),Z(`catalog`,`chip`,`전체 제작법`,`원가 계산과 다음 제품`)]))+J(`자체 반도체 로드맵`,Lo([`I2`,`J1`,`K1`,`D8`])+`<p>원판을 준비하고 회로를 새긴 뒤 칩으로 만들어 보드에 장착합니다. 생산 순서를 읽기 쉽게 한 묶음 단위로 단순화했습니다.</p>`+Xo(`chip`))}function zo(){return J(`공장 선택 · `+v.length+`종`,X(v.map(e=>Z(`factory/`+e,Di(Ci(e)),V.plant(e),`${B(`plant`+e,Ie(e)[0].level)} · ${Bt(zt(e)).join(`×`)} · ${Ie(e).length}종 · ${H(He(e,0))}`))))+J(`가전과 전자기기 생산`,`<p>공장마다 제품 3~4종을 만듭니다. 처음에는 ${q(0)}에서 전선과 USB 단자, AC 전원선을 만드세요. 레벨 ${g.A6.level}부터 ${q(g.A6.family)}에서 LED 모듈을 만듭니다. 이 공장을 2성으로 올리면 기본 기판, 3성으로 올리면 충전 코일을 만들 수 있습니다. 제품별 회사 레벨과 연구 조건은 제작법에서 확인하세요.</p><p>${q(12)}의 소형 LCD와 ${q(17)}의 도어 스위치는 전자레인지에 들어갑니다. ${q(34)}의 대형 LCD와 ${q(12)}의 LED 백라이트는 LED TV와 LCD 모니터에 함께 씁니다. 노트북에는 ${q(36)}의 PC 메인보드와 ${q(37)}의 SSD가 필요합니다.</p>`)+J(`제작 규칙`,`<p>제품 하나에 필요한 재료를 같은 공장에서 다시 만들지 않습니다. 이전 단계에서 만든 부품은 창고에서 가져오고, 구매품과 가공비는 제작비에 합칩니다.</p><p>공장의 생산 칸과 완성품 보관 칸은 각각 1성부터 순서대로 ${Je.map(([,e])=>e).join(`·`)}칸입니다. 자물쇠에는 다음 칸이 열리는 공장 등급이 표시됩니다. 한 번에 한 제품씩 만들며 생산 중인 제품도 한 칸을 차지합니다. 완성품 칸이 가득 차면 수거할 때까지 생산이 멈춥니다.</p><p>직접 주문한 제품과 ${G(`office`,`자동 재고`)}로 채우는 제품은 같은 생산 칸을 씁니다. 주문할 때 재료와 제작비를 먼저 냅니다. 대기 중인 칸을 누르면 그 제품만 취소하고 재료와 실제로 낸 제작비를 돌려받습니다. 창고에 부품을 돌려놓을 자리가 필요합니다. 생산을 시작한 뒤에는 취소할 수 없습니다.</p><p>재료가 부족하면 팝업에서 재료별 보유량과 필요량을 확인하세요. 한 종류만 부족해도 직접 행동을 선택합니다. 생산을 누르면 해당 공장이 열리고 만들 제품이 파란색으로 표시됩니다. 공장 건설이나 업그레이드, 연구가 필요하면 해당 화면으로 안내합니다. 이동만으로는 재료나 돈을 쓰지 않습니다.</p><p>완성품이 있으면 수거를 눌러 부족한 수량만 창고로 보낼 수 있습니다. 트럭 아이콘 옆 숫자는 수거 요청한 수량입니다. 이미 요청한 물량은 다시 수거하지 않습니다. 재료가 모두 도착하면 팝업이 닫힙니다. 원래 제품을 다시 눌러 생산을 예약하세요.</p>`)+v.map(e=>J(q(e),X(Ie(e).map(e=>ko(e))))).join(``)}function Bo(e){let t=Ei[e],n=e===12;return`<div class="evolution">`+Array.from({length:5},(e,n)=>Math.round(n*(t.levels.length-1)/4)).map(r=>{let i=t.levels[r],a=n?r?r+`회 업그레이드`:`처음`:`★`.repeat(r+1);return`<figure style="--scale:`+Math.min(1,.56+.032*i)+`">`+W(Di(e,r+1),180)+`<figcaption>`+a+`</figcaption></figure>`}).join(``)+`</div><p><b>`+t.symbol+`</b>　`+(t.specialist==null?t.start+` → `+t.sky:Ie(t.specialist).map(e=>K(e.id)).join(` · `))+`</p>`}function Vo(e){return`<div class="evolution">`+(e.hub===1?[{rank:0},...e.steps]:e.steps).map(({rank:t})=>`<figure style="--scale:`+(.75+.05*t)+`">`+W(Di(e.model,t),156)+`<figcaption>`+(t?`★`.repeat(t):`기본`)+`</figcaption></figure>`).join(``)+`</div>`}function Ho(e){return e.portTimePercent?`정규 항해 시간 −`+e.portTimePercent+`%`:e.portCostPercent?`정규 출항 비용 −`+e.portCostPercent+`%`:e.airPercent?`공항 수입 +`+e.airPercent+`%`:e.buyerSlots?`바이어 추가 방문 +`+e.buyerSlots:e.vipChance?`VIP 방문 확률 +${e.vipChance}%p`:e.storageSlots?`창고 +`+e.storageSlots+`칸`:e.incomePercent?`모든 수입 +`+e.incomePercent+`%`:e.waitReduction?`바이어 재방문 대기 시간 −`+e.waitReduction+`%`:e.stayExtension?`체류 시간 +`+e.stayExtension+`%`:e.railPercent?`철도 수입 +`+e.railPercent+`%`:e.researchPercent?`연구 속도 +`+e.researchPercent+`%`:e.salePercent?`마켓 판매가 +`+e.salePercent+`%`:e.applicants?`채용 지원자 +`+e.applicants+`명`:`—`}var Uo=new Map(mr.map(e=>[e.opening.split(`.`)[0],e]));function Wo(){return J(`랜드마크 서브미션`,`<p>소개 대화를 읽거나 건너뛴 뒤 건설 → 랜드마크에서 원하는 건물의 지정 위치를 확인하세요. 착공할 때만 비용이 듭니다. 나중에 지으려면 홈의 서브미션 카드나 랜드마크 탭으로 돌아오세요.</p>`+Y(`이야기 · 보상|랜드마크 · 해금`,Array.from(Uo,([e,t])=>{let n=p[t.id];return[G(`story/`+e,V.t(Ba(e)))+`<br>보석 `+t.gems+`개`,V.t(n.name)+`<br>Lv.`+n.level]}))+`<p>공사가 끝나면 직접 준공하세요. 랜드마크 효과는 준공 즉시 적용되고 보석은 마무리 대화를 끝내거나 건너뛰면 한 번 받습니다. 재접속하거나 이야기를 다시 봐도 보석은 중복 지급되지 않습니다.</p><p>이미 지은 랜드마크는 보관 중에도 다시 지을 필요 없이 마무리 대화로 보상을 받을 수 있습니다. 아카렌가 창고의 도입부를 놓쳤다면 지난 이야기에서 벤과 대표가 철도 남쪽의 빨간 건물을 창고로 쓰자고 의논하는 장면부터 다섯 컷을 모두 볼 수 있습니다.</p>`)}var Go=e=>Object.values(p).filter(e=>!e.retired).reduce((t,n)=>t+(n[e]??0),0);function Ko(){return[`akarenga`,`windmills`,`applePark`,`empire`].map(e=>{let t=p[e];return V.t(t.name)+` (Lv.`+t.level+`)`}).join(` → `)}function qo(){let e=Object.entries(p).filter(([,e])=>!e.retired),t=e.reduce((e,[,t])=>e+t.cost,0);return J(`도시 랜드마크 `+e.length+`종`,`<p>Lv.`+p.wheel.level+`부터 건설 → 랜드마크에서 잠긴 건물도 미리 볼 수 있습니다. 첫 공사 중에는 지도나 랜드마크 탭에서 남은 시간을 확인하세요. 공사가 끝나면 직접 준공해야 효과가 생깁니다.</p><p>`+Ko()+` 순으로 열립니다. 앞 랜드마크를 짓지 않아도 다음 랜드마크의 해금 레벨에 도달하면 착공할 수 있습니다.</p><p>마지막 랜드마크인 사그라다 파밀리아를 준공하면 모든 수입이 ${p.sagrada.incomePercent}% 늘어납니다. 일반·VIP 주문과 계약, 철도·공항 등 판매로 얻는 코인에 적용됩니다. 다른 판매 보너스를 먼저 더하고 최종 금액을 기준으로 한 번 계산합니다. 미션 보상, 환급, 우편 지급액과 경험치는 그대로입니다.</p><p>공사가 진행되면 에펠탑의 아치와 철골, 소네바 자니의 수상 빌라와 잔교처럼 랜드마크마다 다른 구조가 드러납니다. 준공하면 베르사유 궁전의 분수와 무역센터의 깃발, 애플파크의 물결을 볼 수 있습니다. 에펠탑에서는 노란 복층 승강기가 기둥을 따라 1층과 2층 전망대를 오갑니다. 기기에서 동작 줄이기를 켜면 움직임이 멈춥니다.</p><p>마켓 맞은편에는 런던아이가 있고, 그 남쪽에는 코스모 스피어 광장이 있습니다. 발전 시설은 용수 시설 옆으로 옮겼습니다. 연구소 옆에는 애플파크가, 그 뒤 숲에는 베르사유 궁전이 들어섭니다. 철도 남쪽 빈터에는 아카렌가 창고가 들어섭니다.</p><p>남항과 공항 사이에 있는 마천루 섬에는 월드 트레이드 센터, 엠파이어 스테이트 빌딩, 페트로나스 트윈 타워, 부르즈 할리파, 스카이베이 호텔, 도쿄 스카이트리가 모여 있습니다. 월드 트레이드 센터에서 남항의 부두를 내려다볼 수 있습니다.</p><p>베르사유 궁전에서 서쪽 테라스로 가면 중앙에는 경복궁, 서쪽 끝에는 타지마할, 북쪽에는 사그라다 파밀리아가 보입니다. 랜드마크를 열어도 착공 전까지 부지는 비어 있습니다.</p><p>남항에서 바다 쪽으로 지도를 움직이면 자유의 여신상이 보입니다. 여신상 너머까지 시점을 옮길 수 있습니다. 시드니 오페라 하우스는 공항 남쪽 해안에서 찾을 수 있습니다.</p><p>지도의 랜드마크나 건설 목록의 완료 카드를 누르면 효과와 준공 일시를 볼 수 있습니다. 랜드마크는 준공한 자리에 남습니다. 예전에 보관한 랜드마크는 전용 부지에 무료로 돌아오며, 과거 준공 일시가 없으면 ‘기록 없음’으로 표시합니다.</p><div class="sightGallery">`+e.map(([e,t])=>`<figure>`+W(`decor_`+e,160)+`<figcaption><b>`+V.t(t.name)+`</b><br>Lv.`+t.level+` · `+V.t(`location_`+e)+`<br>`+H(t.cost)+` · `+U(t.duration)+`<br>`+Ho(t)+`</figcaption></figure>`).join(``)+`</div><p>모두 모으는 데 필요한 게임 캐시는 `+H(t)+`입니다. 성장 미션은 랜드마크를 구입하지 않아도 진행할 수 있습니다.</p>`)+Wo()}function Jo(){return`<figure class="panorama">`+W(`skyline`,1200)+`<figcaption>후반 도시 배치 예시 · 게임 내 3D 화면</figcaption></figure><p>작업장의 출입구와 상징은 그대로 두고, 업그레이드할수록 상층부의 높이와 폭을 바꿉니다. 앞쪽에 낮은 작업장을 두고 뒤쪽에 높은 공장을 배치하면 거리와 옥상을 한눈에 볼 수 있습니다.</p><p>3단계부터 공장과 창고 옥상에 드론 출입구가 생깁니다. D 표시가 양쪽으로 갈라지면 드론이 건물 안으로 내려가 짐을 싣고 내립니다. 생산 설비와 출입구는 공장마다 다른 위치에 있습니다.</p>`+qo()+J(G(`lab`,`연구소`),Vo({model:In.model,steps:Ln.map((e,t)=>({rank:t+1}))}))+jn.map(e=>J(G(`build`,V.t(e.key)),Vo(e))).join(``)+Ti.map(({family:e})=>J(e===12?G(`storage`,`공용 창고`):q(wi(e)),Bo(e))).join(``)}function Yo(e){let t=(et[e]||[]).map(e=>typeof e==`number`?V.utility(e):g[e]?K(e)+` 수거`:q(e.charCodeAt(0)-65)+` 제품 수거`);return`<div class="hero"><div><strong>${H(He(e,0))}</strong><p>${$(`plant`+e,Ie(e)[0].level)} · 공사 ${e===0?`첫 공장 4초 · 추가 건설 `:``}${Ue[e]}초</p>부지 ${Bt(zt(e)).join(`×`)}칸 · 1성 전기 · 물　${rt(e).join(` / `)}</div>${W(Di(Ci(e)),190)}</div><p>추가 조건　${t.join(` + `)||`없음`}</p><p>센서 공장을 짓기 전에 ${G(`build`,`발전 시설 첫 투자`)}를 완료하세요.</p>`+J(G(`skyline`,`업그레이드에 따른 외관`),Bo(Ci(e)))+J(`생산 가능한 제품`,X(Ie(e).map(e=>ko(e))))+J(`등급별 생산 능력`,Y(`공장 등급|생산 라인|일반 생산 칸|완성 칸|관리자 정원|전기|물`,Je.map((t,n)=>[`★`.repeat(n+1),...t,Ye(n+1),...rt(e,n+1)])))+J(`업그레이드 조건과 보상`,Y(`목표|해금|수거 실적|업그레이드 자재|비용|공사|완공 보상`,Je.slice(1).map((t,n)=>{let r=n+1,i=new Qa(1,e,24,{stage:r}).upgrade;return[`★`.repeat(r+1),e===0&&r===1?B(`partsUpgrade`,i.level):`Lv.`+i.level,i.amount+`묶음 · `+i.types+`종`,No(i.parts),H(i.cost),U(i.duration),r*it.factoryUpgrade+` XP`]}))+(e===0?`<p>첫 업그레이드는 5초입니다. 3성부터는 별이 늘어날수록 공사가 길어집니다.</p>`:``)+`<p>공장 기본 건설비의 ${Xe.join(`% → `)}%를 차례로 지불합니다. 소수점 이하는 올림합니다. 제품의 해금 조건과 해당 공장의 등급이 모두 맞아야 새 제품을 만들 수 있습니다. `+G(`market`,`자재 획득 방법`)+`</p>`)}function Xo(e){return e===`usb`?`<p>설계 참고　<a href="https://www.ti.com/solution/usb-acdc-adapter?subsystemid=19552&variantid=18305">TI의 USB 전원 어댑터 구성</a></p>`:`<p>공정 참고　삼성전자 반도체의 <a href="https://semiconductor.samsung.com/kr/support/tools-resources/fabrication-process/eight-essential-semiconductor-fabrication-processes-part-1-what-is-a-wafer/">웨이퍼 제조</a>와 <a href="https://semiconductor.samsung.com/kr/support/tools-resources/fabrication-process/eight-essential-semiconductor-fabrication-processes-part-9-packaging-to-protect-the-chips-from-external-elements/">칩 패키징</a></p>`}function Zo(e){let t=Object.entries(e.materials),n=E[ji(e.id)],r=_.filter(t=>t.inputs.includes(e.id)),i=zi[e.id],a=Ea(e.id);return`<div class="hero"><div>${q(e.family)}<strong>${$(e.id,e.level)} · ${`★`.repeat(e.tier)}</strong>${a==null?``:`<p>처음 필요한 미션 · `+Q(a,`미션 `+R(a))+`</p>`}<p>${e.seconds}초 · 제작비 ${H(e.fee)} · 일반 바이어 ${H(vo(e.id,Math.max(e.level,S.level)))} (Lv.${S.level} 이후)</p>${Ao(`수거 +`+e.pick+` XP`)} ${Ao(`납품 +`+e.sale+` XP`)}</div>${W(e.id,140)}</div>`+J(`한 묶음에 필요한 재료`,(qn(e.id)?`<p>필요 연구　`+G(`lab`,V.plant(e.family)+` · `+e.ko+` (Lv.`+qn(e.id).level+`)`)+`</p>`:``)+(n?`<p>`+W(n.art,44)+` `+G(`growth`,V.t(n.key)+` × 1 · `+V.t(n.island)+` 수입`)+`</p>`:``)+(t.length?X(t.map(([e,t])=>ko(g[e],t))):n?``:`<p>창고에 미리 준비할 부품이 없습니다.</p>`)+`<p class="note"><b>제작비 포함　${i.label[0]}</b><br>${i.detail}</p>`+(e.id===`B2`?Xo(`usb`):e.industry>=8&&e.industry<=10?Xo(`chip`):``))+J(`제작 계획`,`<label>만들 수량 <input type="number" min="1" max="999" value="1" id="qty"> 묶음</label><div id="plan"></div><p>재고 없이 모든 부품을 직접 만들 때의 합계입니다. 시간은 한 라인에서 한 번에 한 개씩 작업한 기본값이며 운송과 관리자 효과는 제외합니다.</p>`)+J(`다음 제품`,r.length?X(r.map(e=>ko(e))):G(`market`,`마켓 납품 조건 →`))}function Qo(e){let t=new Map,n=E.map(()=>0);function r(e,i){for(let[t,n]of Object.entries(e.materials))r(g[t],n*i);let a=ji(e.id);a>=0&&(n[a]+=i),t.set(e,(t.get(e)||0)+i)}for(let[t,n]of Object.entries(e))r(g[t],n);return{counts:t,raw:n}}function $o(e){let t=Math.min(999,Math.max(1,Math.floor(Number(document.querySelector(`#qty`).value)||1))),{counts:n,raw:r}=Qo({[e.id]:t}),i=0,a=0;document.querySelector(`#plan`).innerHTML=Y(`제작 순서|묶음|제작비|작업량`,[...n].map(([e,t])=>(i+=e.fee*t,a+=e.seconds*t,[K(e.id),t,H(e.fee*t),e.seconds*t+`초`])))+r.map((e,t)=>{if(!e)return``;let n=E[t],r=Math.ceil(e/n.qty);return i+=r*n.cost,`<p>`+W(n.art,32)+` `+V.t(n.key)+` × `+e+` · 정규 항해 `+r+`회 `+H(r*n.cost)+` · 한 척 기준 `+U(r*n.duration)+` · 남는 원료 `+(r*n.qty-e)+`</p>`}).join(``)+`<p class="note">총비용 <b>${H(i)}</b>　Lv.${S.level} 이후 일반 바이어에게 한 번에 팔면 <b>${H(_o({[e.id]:t})-i)}</b> 남음　공장 작업량 ${a.toLocaleString()}초</p>`}var Q=(e,t=R(e))=>G(`mission/`+R(e),t),$=(e,t)=>Do(e)==null?G(`levels`,B(e,t)):Q(L(e),B(e));function es({key:e,target:t,xp:n,part:r,units:i=1,cash:a,index:o,id:s}){let c={deliveries:`납품 완료`,pickups:`수거 완료`,revenue:`누적 매출`,level:`회사 레벨`,powerPlant:`전기용품 공장 완공`,hq:`본사 완공`,vip:`VIP 납품`},l;return l=g[e]?K(e)+` 수거 `+t+`묶음`:e===`wireOrder`?K(`A1`)+` `+t+`개 납품`:e===`manager`?G(`office`,`대표 배치 → 해당 공장 자동 수거 켜기`):e===`factory`?q(s)+` 완공`:e===`lab`?G(`lab`,`연구소 `+t+`성`):e===`utility`?G(`build`,V.utility(s))+(s===1?` 첫 투자 완료`:` 완공`):e===`route`?V.t(D[s].key)+(s===1?t===1?` 개항 후 첫 화물 수령`:` 수입 누적 `+t+`회`:t===1?` 개통 후 첫 계약 완납`:` 누적 `+t+`건`):e===`partsUpgrade`?q(0)+` ★ → ★★`:e===`depot`?G(`storage`,`창고 업그레이드`)+` 누적 `+t+`회`:e===`contract`?t===1?`시제품 승인 · `+K(`L5`)+` 1개`:`승인 후 `+K(`L5`)+` 3개 추가 생산 및 최종 납품`:c[e]+` `+(e===`revenue`?H(t):e===`level`?`Lv.`+t:t+`회`),[o+1,Q(o),l,n+` XP`,r==null?a?H(a):o===aa.length-1?`창고 +4`:`—`:G(`market`,jo[r]+` × `+i)+(a?` · `+H(a):``)]}function ts(e){let{index:t,chapter:n,key:r,id:i,target:a}=e,[,,o,s,c]=es(e),l=I[t-1],u=I[t+1],d=_.filter(e=>Ea(e.id)===t),f=[];for(let e of v)L(`plant`+e)===t&&f.push(Z(`factory/`+e,Di(Ci(e)),V.plant(e),B(`plant`+e)+` · 첫 건설과 생산품`));for(let[e,n,r,i]of[[`partsUpgrade`,`factory/0`,`hammer`,`부품 공장 2성`],[`hq`,`office`,`hq`,`본사 설립`],[`manager`,`office`,`hq`,`대표 배치와 자동 수거`],[`vip`,`market`,`truck`,`VIP 주문`],[`contract`,`vision`,`medal`,`무인 생산 셀 시범 납품`]])L(e)===t&&f.push(Z(n,r,i,`진행 방법 보기`));r===`lab`&&f.push(Z(`lab`,`labFlask`,`연구소 `+a+`성`,`공사비와 연구 과제`)),r===`depot`&&f.push(Z(`storage`,`box`,`창고 `+a+`차 확장`,`자재와 보관 용량`)),r===`utility`&&f.push(Z(`build`,`hammer`,V.utility(i),`시설 투자 조건과 공급량`)),r===`route`&&a===1&&f.push(Z(`growth`,[`rail`,`port`,`airport`][i]+`Phase3`,V.t(D[i].key)+` 개통`,i===1?`개항과 원료 수입`:`단계별 자재와 화물 계약`));let ee=g[r],p=ee&&qn(r),m=[];if(ee){m.push(q(ee.family)+` `+`★`.repeat(ee.tier)+` · `+K(r)+` 제작법`);let e=E[ji(r)];e&&m.push(G(`growth`,V.t(e.island))+`에서 `+V.t(e.key)+` 수입 화물을 받아 오세요.`),p&&m.push(G(`lab`,V.plant(ee.family)+` · `+ee.ko)+` 연구를 완료하세요. 미션을 누르면 해당 제품의 과제가 열립니다.`)}if(r===`route`){let e=D[i];if(a===1){let t=[...e.utilities.map(e=>V.utility(e)),`여유 전력 `+e.demand[0]];e.demand[1]&&t.push(`여유 용수 `+e.demand[1]),hn[i].cost&&t.push(`개통비 `+H(hn[i].cost)),m.push(B(`terminal`+i)+` 건설 시작 · 개통 조건 · `+t.join(` · `))}m.push(i===1?`항구에서 출항하고 돌아온 배의 화물을 받으세요. 수령할 때마다 한 건으로 집계됩니다.`:`창고 또는 공장에서 화물을 보내세요. 마지막 짐이 도착해 계약이 정산되면 한 건으로 집계됩니다.`)}return r===`wireOrder`&&m.push(`창고를 수리하고 전선을 두 롤씩 두 번 생산하고 수거하세요. 네 롤이 입고되면 마켓으로 보낼 수 있습니다.`),r===`A2`&&m.push(`첫 정산 후 지도에서 앞선 미션의 보상을 받으면 에블린의 USB 주문으로 이어집니다.`),r===`powerPlant`&&m.push(`차고 수리를 마치면 에블린의 주문과 벤의 전화가 이어집니다. 부지를 선택해 전기용품 공장을 지으세요. 부품 공장에서 AC 전원선 2개를 수거한 뒤 전기용품 공장에서 멀티탭 2개를 조립해 USB 단자 1개와 함께 납품하세요.`),r===`hq`&&m.push(`부지 매입비와 본사 설립비 `+H(w.price)+`을 준비하세요. 보유한 빈 땅도 쓸 수 있습니다.`),r===`partsUpgrade`&&m.push(`부품 수거 트럭이 돌아오고 착공 조건을 갖추면 첫 업그레이드 대화가 시작됩니다.`),`<div class="hero"><div><p>`+(n+1)+`장 · `+oa[n][0]+`</p><strong>`+o+`</strong>`+Ao(s)+(c===`—`?``:Ao(c))+`</div>`+W(ee?r:`dailyBoard`,115)+`</div><p>`+(l?Q(l.index,`미션 `+R(l.index))+` 보상을 받으면 시작합니다.`:`첫 부품 공장을 완공한 뒤 시작합니다.`)+`</p>`+m.map(e=>`<p>`+e+`</p>`).join(``)+(f.length?J(`관련 건물과 기능`,X(f)):``)+(d.length?J(`처음 필요한 제품`,X(d.map(e=>ko(e)))):``)+`<div class="missionLinks">`+G(`growth`,`전체 미션`)+(u?Q(u.index,`다음 미션 `+R(u.index)+` →`):G(`growth`,`세계 일주 →`))+`</div>`}function ns(){let e=D[2].loads[0],t=yo(e),n=_o(e,6),r={first:`첫 공장 완공`,plant:`추가 공장 완공`,site:`토지 매입`,grid:`기반 시설 완공`,hq:`본사 완공`,hire:`직원 채용`,assign:`직원별 첫 배치`,move:`공장별 첫 이전`,factoryUpgrade:`공장 업그레이드`,warehouseUpgrade:`창고 업그레이드`};return J(`행동 경험치`,`<p>수거는 입고 시, 납품은 주문의 마지막 짐이 도착할 때, 공사는 현장을 눌러 완공할 때 지급합니다. 예약과 취소, 조회, 반복 재배치는 경험치에 포함하지 않습니다.</p>`+Y(`행동|경험치`,[...Object.entries(it).map(([e,t])=>[r[e],t+` XP`+(e.endsWith(`Upgrade`)?` × 해당 건물의 이번 업그레이드 차수`:``)]),[`수거 · 납품`,G(`catalog`,`제품별 경험치 확인`)]]))+J(`가이드 미션`,`<p>총 ${oa.length}장, ${I.length}개 목표입니다. 건물은 회사 레벨에 따라 열립니다. 미리 지은 건물도 목표에 반영됩니다. 미션에 연결된 증축은 해당 단계에서 열립니다. 표에서 미션 번호를 누르거나 검색창에 ${Q(L(`lab1`))}처럼 입력하면 목표와 보상, 관련 건물을 함께 볼 수 있습니다. 제품 제작법은 회사 레벨에 따라 열립니다. 미션에 먼저 도달했다면 수거와 납품으로 필요한 레벨을 달성하세요. 별 등급, 연구, 자재와 비용은 별도로 준비하세요. 먼저 쌓은 실적도 인정됩니다. 1장 마지막 보상은 창고 +4칸입니다.</p><p>제품 수거 미션을 누르면 필요한 연구가 남아 있을 때 해당 공장의 제품 연구로 이동합니다. 연구가 끝났다면 공장 건설, 업그레이드, 생산 중 필요한 행동을 안내합니다. 재료가 모자라면 생산 버튼을 눌러 어떤 재료가 필요한지 확인하세요.</p><p>누적 매출 미션을 누르면 납품할 수 있는 주문부터 안내합니다. 재고가 부족하면 필요한 재료와 제품의 공장, 생산 버튼, 완성품 수거 순서로 안내합니다. 첫 창고 수리 후 전선 네 롤은 두 롤씩 두 번 생산하고 수거하세요. 수거 중인 제품과 생산 예약은 다시 만들 필요가 없습니다. 창고에 주문 수량이 모두 도착하면 마켓에서 해당 바이어의 납품 버튼을 표시합니다. 매출은 바이어에게 도착하면 반영됩니다.</p><p>${$(`partsUpgrade`)}과 ${$(`store1`)}을 누르면 각각 부품 공장과 창고로 이동합니다. 화살표가 가리키는 건물을 누르고 손가락 안내에 따라 업그레이드하세요. 공사가 끝나면 건물 위의 완공 버튼을 눌러야 미션이 완료됩니다. 2장부터 레벨별 미션 경험치 합계는 다음 레벨까지 필요한 경험치의 약 7.5%입니다. 최고 레벨은 직전 구간을 기준으로 합니다.</p>`+oa.map(([e],t)=>{let n=I.filter(e=>e.chapter===t);return`<details ${t===0?`open`:``}><summary>${t+1}장　${e} · ${n[0].index+1}~${n.at(-1).index+1}</summary>`+Y(`순서|장-미션|목표|경험치|추가 보상`,n.map(es))+`</details>`}).join(``))+J(`마르코 선장과 첫 항해`,`<p>${G(`story/14`,`마르코 선장`)}과 부두를 열면 첫 배 한 척을 받습니다. 항구에서 자수정섬을 선택하고 ${H(Oi.cost)}을 내면 ${U(Oi.duration)} 뒤 네오디뮴 ${Oi.qty}개가 도착합니다. ‘수령’을 누르면 첫 항해가 끝납니다. ${K(`H1`)}의 자석에 쓸 원료입니다.</p>
      <p>항로마다 화물 수량이 정해져 있습니다. 접속을 종료해도 항해가 진행되고, 도착한 배는 수령할 때까지 기다립니다. 수입 원료는 항구에 따로 보관하므로 창고 공간을 차지하지 않습니다. 생산 예약 때 제품 한 개당 원료 하나를 쓰고 대기 중 취소하면 돌려받습니다. 제품에서 부족한 원료를 누르면 항구로, 항구에서 사용처를 누르면 해당 제품으로 이동합니다.</p>
      <p>${ki.map(({level:e,cost:t},n)=>`Lv.`+e+`에 `+(n+2)+`호선 `+H(t)).join(` · `)}. 여러 척을 동시에 보낼 수 있습니다.</p>
      <p><b>반도체 수입망</b> · ${G(`product/I1`,`웨이퍼`)}에는 ${V.t(E[2].island)}에서 들여온 ${V.t(E[2].key)}이, ${G(`product/J1`,`회로 원판`)}에는 ${V.t(E[3].island)}에서만 수입할 수 있는 희토류 ${V.t(E[3].key)}이 필요합니다. ${K(`K1`)} 같은 칩을 생산하려면 두 항로의 재고를 함께 살펴보세요. 수입선 한 척으로 두 항로를 차례로 돌면 ${U(E[2].duration+E[3].duration)}, 두 척을 동시에 보내면 ${U(Math.max(E[2].duration,E[3].duration))}이 걸립니다. 출항과 수령 사이에 쉬는 시간은 제외한 값입니다.</p>
      <p>개항한 항만을 누르면 해상 무역 지도가 열립니다. 곡선 항로를 따라 지도를 끌거나 화면 가장자리의 화살표를 눌러 다른 항구를 찾아보세요. 두 손가락이나 마우스 휠로 확대하고 지도 버튼으로 전체 해역을 볼 수 있습니다. 항구나 이름표를 누르면 매입 단가, 선적량, 왕복 시간과 총액이 표시됩니다. 단가는 출항 비용을 선적량으로 나눈 값입니다.</p>
      <p>화물선을 누르면 선단에서 각 배의 운항 방향과 남은 시간을 확인하고 귀항한 배의 화물을 한 척씩 받을 수 있습니다. 도시와 해상 무역 화면 상단의 수령 버튼을 누르면 도착한 화물을 한 번에 받습니다. 남항 위의 표식에서도 받을 수 있습니다.</p><p>${G(`skyline`,`자유의 여신상`)}을 준공하면 정규 항해 시간이 ${p.liberty.portTimePercent}% 짧아지고, 시드니 오페라 하우스를 준공하면 정규 출항 비용이 ${p.sydney.portCostPercent}% 줄어듭니다. 두 효과는 함께 적용됩니다. 첫 특가 항해와 이미 출항한 배는 출항 당시 조건을 유지합니다. 아래는 랜드마크 효과 적용 전 기준입니다.</p>`+Y(`항로|회사 레벨|수입 원료|매입 단가|선적량|출항 비용|왕복|사용처`,E.map(e=>[V.t(e.island),e.level,W(e.art,42)+V.t(e.key),H(e.cost/e.qty),e.qty,H(e.cost),U(e.duration),e.uses.map(K).join(` · `)])))+J(`철도 · 항만 · 공항 개통`,`<p>처음에는 선로가 없는 옛 역 부지와 부두, 공항 부지만 보입니다. 휴대용 가전 미션은 10개입니다. 철도는 ${B(`terminal0`)}부터 건설 조건을 확인할 수 있습니다.</p>
      <p><b>철도 첫 납품</b> · ${$(`route0`)} 진입, 발전 시설 완공, 여유 전력 ${D[0].demand[0]} 이상을 모두 갖추면 ${G(`story/12`,`철도 이야기`)}가 시작됩니다. 이야기를 끝까지 보거나 건너뛰면 철도 창에서 건설 자재를 보낼 수 있습니다. 이미 보낸 수량을 제외하고 1단계 자재가 모두 준비되면 지도 미션 아래에 ‘철도 자재 납품 가능’이 뜹니다. 알림을 누르고 ‘보유분 보내기’로 납품하세요. 품목별로 보내거나 하단의 보유분 보내기로 현재 단계에 필요한 수량만 한 번에 보낼 수 있습니다. 각 단계의 세 품목을 모두 채울 때만 지도에 선로와 철교·하역장, 크레인과 신호기, 역 건물과 화물이 차례로 나타납니다. 조건이 부족해지면 이미 납품한 물품은 유지되고 추가 납품은 잠깁니다. 마지막 납품과 동시에 별도 공사비와 대기 없이 개통됩니다. </p><p>항만은 ${B(`terminal1`)}부터 부두 건설과 하역 설비 납품을 시작합니다. 한 단계를 마칠 때마다 부두 진입로와 하역장, 크레인과 등대가 차례로 나타납니다. ${$(`route1`)}에 진입하고 발전 시설과 여유 전력 ${D[1].demand[0]}, 여유 용수 ${D[1].demand[1]}을 갖추면 마지막 화물 처리 장비를 납품할 수 있습니다. 완납하면 화물선이 입항하고 공사비나 대기 없이 즉시 개통됩니다.</p><p>공항은 ${B(`terminal2`)}부터 활주로와 터미널을 차례로 준비합니다. ${$(`route2`)}에 진입하고 발전·용수 시설을 각각 5단계까지 확장해 여유 전력 ${D[2].demand[0]}, 여유 용수 ${D[2].demand[1]}을 갖춘 뒤 3단계 물품을 완납하세요. ‘공항 개통’을 눌러 ${H(hn[2].cost)}을 내면 대기 없이 항공기가 도착합니다. 공항 화물 계약은 트럭과 드론이 실제로 내린 물량에 맞춰 중앙 화물기에 짐을 싣습니다. 완납 후 화물칸 문이 닫히면 비행기가 후진해 활주로로 이동하고 이륙합니다. 기존에 공사비를 낸 공항은 남은 공사 후 추가 비용 없이 완공할 수 있습니다. 기존에 운행 중인 시설은 유지됩니다. 첫 열차는 세 품목, 첫 비행기는 두 품목으로 시작합니다. 철도와 공항은 각각 경험치를 따로 모읍니다. 마지막 짐이 도착해 계약을 완납할 때마다 해당 시설이 10 XP를 받습니다. 부분 납품이나 기한 만료로는 경험치가 오르지 않습니다. 기존 완납 기록도 인정합니다. 공항에서 다음 편을 기다리는 동안 상자 옆 숫자는 창고에서 쓸 수 있는 수량과 다음 주문에 필요한 수량입니다.</p>
      <p>빈 화물열차가 북쪽 산을 통과해 남쪽으로 내려오다가 곡선을 따라 동쪽으로 돌아 역에 들어옵니다. 정차하면 한 시간 동안 납품을 받습니다. 첫 열차는 개통 후 게임 시간 20초에 도착합니다. 다음 열차는 대기 시간의 마지막 20초에 들어옵니다. ‘열차 보기’를 누르면 철도를 볼 수 있습니다. 트럭이 역사 앞 하역장 네 곳 중 한 곳에 후진으로 들어가면 해당 셔터가 열립니다. 하역한 수량에 따라 야적장 크레인이 컨테이너를 빈 화차에 싣습니다. 마지막 적재가 끝나면 열차는 화물을 싣고 동쪽 철교로 출발합니다.</p>
      <p><b>바이어와 철도</b> · 마켓은 기초 부품부터 주문합니다. 철도는 바이어와 일부 품목을 공유하면서 조립·가공품을 대량으로 받습니다. 대형 계약에 진입한 뒤 ${Q(Ca)}부터는 회사 레벨과 미션 진도를 모두 충족하면 산업 제품으로 범위가 넓어집니다. 먼저 도착한 열차와 운송 중인 주문은 원래의 품목과 수량을 유지합니다.</p>
      <p><b>공항 세계지도</b> · 개통한 공항을 누르면 세계지도가 전체 화면으로 열립니다. 출발지는 ${G(`office`,`본사`)}에서 선택한 국가·지역의 대표 공항이나 거점입니다. 예정 목적지가 출발지와 같은 국가·지역이면 뉴욕으로 향합니다.</p>
      <p>지도를 드래그해 이동하고 확대·축소 버튼으로 배율을 바꿔 보세요. ‘항로 보기’를 누르면 출발지와 목적지가 한 화면에 들어옵니다. 하단의 ‘수출 화물’이나 ‘다음 화물’을 누르면 주문이 펼쳐집니다. 주문 왼쪽의 지도 버튼으로 전체 화면에 돌아갈 수 있습니다.</p>
      <p>첫 계약은 ${Object.entries(e).map(([e,t])=>K(e)+` × `+t).join(` · `)}입니다. 마지막 짐이 도착하면 대금을 받고 화물기가 해외로 출발합니다. 항로의 움직이는 점선과 기수가 운항 방향을 나타냅니다. 수출 비행이 끝나면 기수가 우리 공항으로 돌아섭니다. 접수 기한을 놓치면 완납 보상 없이 다음 편을 기다립니다.</p>
      <p><b>항공 수출은 완제품만</b> · 첫 편을 재고 없이 준비하려면 ${Qo(e).raw.flatMap((e,t)=>e?[V.t(E[t].island)+`의 `+V.t(E[t].key)+` `+e+`개`]:[]).join(`, `)}가 필요합니다. 원판과 칩은 공장에서 쓰고, 조립을 마친 제품을 공항에 보냅니다.</p>
      <p><b>항공 수출 마진율 약 ${S.air}%</b> · 판매가의 약 ${100-S.air}%가 표준원가이고 나머지가 기본 이익입니다. 표준원가에는 완제품과 모든 하위 부품의 기본 제작비가 들어갑니다. 수입 원광은 정규 운임을 개당 비용으로 환산해 사용한 수량만큼 더합니다.</p>
      <p>주문 전체의 표준원가를 ${(100-S.air)/100}으로 나누고 1코인 단위로 반올림하면 기본 대금이 됩니다. 관리자 판매 보너스는 따로 더합니다.</p>
      ${Y(`첫 항공 계약|금액`,[[`표준원가`,H(t)],[`기본 대금`,H(n)],[`기본 이익`,H(n-t)]])}
      <p>스카이베이 호텔을 준공하면 공항 수입이 ${p.skyBay.airPercent}%, 부르즈 할리파를 준공하면 ${p.burj.airPercent}% 늘어납니다. 두 곳을 모두 준공하면 총 +${Go(`airPercent`)}%입니다. 마지막 하역 때 계약 기본 대금에 한 번만 적용합니다. 관리자 팁은 별도로 받습니다. 다음 비행까지 대기는 ${U(D[2].cooldown)}입니다. 이미 시작한 대기는 남은 시간을 유지합니다.</p>
      <p><b>다음 화물</b> · 완제품과 그 부품을 만들 수 있는 공장 등급과 연구를 갖추면 전자제품과 가전이 포함된 일반 수출 주문을 받습니다. ${K(`P9`)} 주문에는 화물선도 두 척 이상 필요합니다. 조건이 부족하면 ${K(`L1`)} 등 성장 미션에서 이미 만든 완제품으로 구성된 대체 주문을 받습니다.</p>
      <p>예고한 품목과 수량은 연구를 마치거나 공장을 증축하고 배를 더 사도 바뀌지 않습니다. 다음 화물의 제품명을 눌러 필요한 재료를 확인한 뒤 배를 미리 보내세요. 예전 저장에서 남항을 열지 않았거나 현재 공항 개통 레벨·미션에 도달하지 않았다면 국내 재료만 쓰는 완제품을 주문합니다. 업데이트 전에 일부라도 납품했거나 운송 중이던 계약은 기존 품목과 수량, 단가로 마칩니다.</p>
      <p>철도 Lv.1은 3종, 누적 완납 3회부터는 4종, 8회부터는 네 품목을 각각 2개씩 더 싣습니다. 초기 계약 수량은 18·24·32개, 대형 계약은 32·40·48개입니다. 열차 진입·출발·통과 소리는 설정의 효과음으로 조절합니다. 같은 주문에서 제품과 그 제작에 필요한 재료를 함께 요구하지 않습니다. 업데이트 전에 일부 수량을 보냈다면 기존 주문을 그대로 마칠 수 있습니다.</p>
      <p>철도 주문을 누적 50회 완납하면 철도 Lv.4가 됩니다. 화물 계약 하단에 1호 열차와 복선 증설 탭이 열립니다. 기존 완납 실적도 인정하며 일부만 보내거나 기한이 지나면 횟수가 오르지 않습니다. 세 단계를 진행하는 동안에도 1호 열차는 계속 운행합니다. 완공 후에는 두 열차가 동시에 정차할 수 있습니다. 아래 탭에서 열차를 선택해 각각 납품하고 보상을 받습니다.</p>
      <p><b>지도에서 철도 주문 보기</b> · 철도 화물 계약에서 ‘지도에 주문 표시’를 체크하면 열차가 도착할 때 홈 지도에 주문 요약이 나타납니다. 품목별로 하역한 수량과 목표를 확인할 수 있고, 운송 중에는 도착 예정량도 표시됩니다. 복선에서는 1호와 2호를 구분해 표시하며, 요약을 누르면 해당 열차의 계약이 열립니다. 열차가 떠나면 요약은 사라지고 다음 열차가 도착하면 다시 나타납니다. 처음에는 꺼져 있으며 마켓 주문과 별개로 기기에 설정을 기억합니다.</p>
      <p>열차 출발 후 대기 중 ‘다음 열차 단축’을 누르고 확인하면 선택한 열차만 20초 후 도착합니다. 줄이는 시간 10분당 보석 1개로 계산하며 10분 미만은 올림합니다.</p>
      <p>공장에 계약 품목이 완성되면 공장의 직송 또는 화물 계약의 공장 직송을 누르세요. 한 개씩 또는 남은 주문량까지 한 번에 보냅니다. 수거 예약된 제품은 제외되며, 창고에 빈칸이 없어도 트럭이 공장에서 철도와 공항으로 직접 운반합니다.</p>
      <p>파란 생산 버튼이나 제품 그림·이름을 누르면 해당 제품을 만드는 공장으로 이동합니다. 창고 재고와 입고 예정분이 충분하면 생산 버튼이 옅어집니다. 공장에 완성품이 있으면 녹색 수거 버튼으로 부족한 수량만 창고로 보낼 수 있습니다. 각 품목의 ‘1개 넣기’로 하나씩, ‘전부 넣기’로 창고 재고에서 남은 요구량까지 보냅니다. 하단 ‘보유분 보내기’는 모든 품목을 함께 보냅니다. 상자는 창고에서 쓸 수 있는 수량, 트럭은 발송 대기 및 운송 중인 수량입니다. 트럭이 운행 중이어도 추가로 보낼 수 있습니다.</p>
      <p>품목별 막대에서 초록색은 이미 내린 화물, 하늘색은 도착 예정분입니다. <b>1 → 2 / 8</b>은 목표 8개 중 1개를 내렸고, 보낸 화물이 모두 도착하면 2개가 된다는 뜻입니다. 화물을 내릴 때마다 하늘색 부분이 초록색으로 바뀝니다. 도착 예정분이 없으면 현재 수량과 목표만 표시합니다.</p>
      <p><strong>보낸 물건은 회수할 수 없습니다.</strong> 마감 전 마지막 수량까지 발송하면 도로가 막혀도 계약이 유지됩니다. 다 보내지 못하면 보낸 물건은 돌려받지 못하며 보상도 없습니다. 접수와 대기 시간은 게임 시간 기준이며 노선마다 따로 흐릅니다. 완납 후에는 다음 편이 올 때까지 기다립니다. 공항에서는 대기 중에도 주문을 미리 확인하고 생산할 수 있습니다. 철도는 각 선로에서 도착 ${bo/60}분 전부터 다음 열차의 상품 그림과 이름만 보여줍니다. 진입이 끝나고 정차하면 수량과 보상이 나타나고 납품할 수 있습니다. 화물열차는 도착 시각부터 2시간 간격으로 운행하고 최대 1시간 정차합니다. 예를 들어 10시에 도착하면 11시까지 납품을 받습니다. 일찍 완납하면 바로 출발하고 다음 열차는 12시에 도착합니다. 공항은 마감을 놓치면 더 짧은 재도전 대기 시간이 적용됩니다.</p>
      <p>공용 트럭은 창고에서 각 시설의 노란 표시가 있는 하역대로 직행합니다. 3성 이상 창고에서는 ${G(`storage`,`드론 기지`)}의 드론도 철도와 공항에 납품할 수 있습니다. 철도는 남북 대로를 따라 북쪽으로 올라가면 역 중앙에 하역장이 있습니다. 트럭은 하차 후 승강장 안에서 돌아 반대 차선으로 나옵니다. 철도 완납 시 품목별 마진율 ${S.rail.join(`~`)}%를 적용한 대금과 납품 경험치 2배, 고급 건설 재료 상자 2개, 보석 2개를 받습니다. 내 정보의 인벤토리에서 상자 한 개당 무작위 자재 3개를 얻습니다.</p>
      <p>${G(`skyline`,`에펠탑`)}은 철도 수입을 ${p.lattice.railPercent}%, 도쿄 스카이트리는 ${p.skytree.railPercent}% 늘립니다. 둘 다 준공하면 1호·2호 열차에 각각 총 +${Go(`railPercent`)}%가 적용됩니다. 나눠 보내더라도 마지막 하역 때 계약 전체 금액에 한 번만 적용하고, 추가 코인은 1코인 단위로 반올림합니다. 예를 들어 기본 대금이 ${H(1e3)}이면 ${H(1e3+10*Go(`railPercent`))}를 받습니다. 경험치·상자·보석과 공항 보상은 그대로입니다.</p>
      <p>공항에서는 수출 대금과 함께 납품 경험치 2배, 자재와 보석을 받습니다. 첫 계약은 자재 다섯 종류를, 이후에는 두 종류씩 번갈아 줍니다. 착공한 시설은 대기 중에도 기반 자원을 사용합니다.</p>`+Y(`복선 증설 단계|납품 품목`,Ui.map(({key:e,items:t},n)=>[n+1+`단계 · `+V.t(e),Object.entries(t).map(([e,t])=>(e.startsWith(`part`)?V.t(e):K(e))+` × `+t).join(` · `)]))+hn.map((e,t)=>e.phases?Y(V.t(D[t].key)+` 개통 단계|납품 품목`,e.phases.map(({key:e,items:t},n)=>[n+1+`단계 · `+V.t(e),Object.entries(t).map(([e,t])=>(e.startsWith(`part`)?V.t(e):K(e))+` × `+t).join(` · `)])):``).join(``)+Y(`시설|공사비|자재|직접 만드는 제품|공사 시간|완공 XP`,hn.map((e,t)=>[V.t(D[t].key),e.cost?H(e.cost):`없음`,Fo(e.parts),Object.entries(e.goods).map(([e,t])=>K(e)+` × `+t).join(` · `),e.phases?`즉시 개통`:U(e.duration),e.xp]))+Y(`노선|건설 시작|개통 미션|추가로 필요한 시설|전기|물`,D.map((e,t)=>[V.t(e.key),B(`terminal`+t),Q(ba[t]),e.utilities.map(e=>V.utility(e)).join(` · `),...e.demand]))+Y(`시설|시설 등급 · 누적 완납|품목|대형 순환 1 수량|접수|완납 후|마감 초과|대금 기준|자재|보석`,D.flatMap((e,t)=>t===1?[]:(t===0?Gi:Wi).map((n,r)=>{let i=n/10,{slots:a}=Ki(i,t),o=Object.values(ia(t,1,a,ra(t,Sa[t],i))).reduce((e,t)=>e+t,0),{materials:s,gems:c}=qi(t,1,a);return[V.t(e.key),`Lv.`+(r+1)+` · `+n/10+`회`,a,o,e.window/3600+`시간`,t===0?`도착 기준 2시간`:e.cooldown/3600+`시간`,e.retry/3600+`시간`,`마진율 약 `+(t?S.air:S.rail.join(`~`))+`%`,t?Math.max(...s):`고급 상자 2개`,c]})))+D.map(({key:e,loads:t,campaignLoads:n,domesticLoads:r},i)=>i===1?``:`<details><summary>${V.t(e)} · ${B(`terminal`+i)} 건설 시작 · ${B(`route`+i)} 개통</summary>`+Y(`계약|기본 품목|3회 완납 후 추가|8회 완납 후 추가`,(i===0?[[`초기`,Zi[0]],[`대형 `+Q(Sa[i]),t],[`산업 `+Q(Ca),$i]]:[[`일반 수출 `+Q(Sa[i]),t],[`대체 주문`,n],[`이전 저장 · 국내 재료`,r]]).flatMap(([e,t])=>t.flatMap((r,a)=>{if(t===n&&!a)return[];let o=i===0?3:2,s=Object.entries(r).map(([e,t])=>K(e)+` × `+t);return[[e+(a?` · 순환 `+a:` · 첫 계약`),s.slice(0,o).join(` · `),s[o]??`—`,a&&!i?`각 품목 +2`:s[o+1]??`—`]]})))+`</details>`).join(``))+J(`최종 계약 이후 · 세계 일주`,`<p>마지막 미션 보상을 받은 뒤 철도와 공항에 새로 한 건씩 납품하고 항구에서 수입 화물을 한 번 받습니다. 순서는 자유입니다. 세 노선을 모두 이용하면 자재 한 개와 회사 레벨에 따른 XP를 받습니다. 기본 보상은 `+Ee(Se).tourXP.toLocaleString()+` XP입니다. Lv.65부터 다섯 레벨마다 완주 보상이 올라갑니다. `+G(`levels`,`레벨별 완주 보상`)+`을 확인하세요. 철골, 목재, 못, 벽돌, 시멘트 순서로 한 종류씩 돌아가며 받습니다. 보상 수령 시 다음 회차가 시작됩니다.</p>`)}var rs=e=>`US$ `+ri.find(t=>t.id===e).usd.toFixed(2);function is(){let e=[`기본 상자`,`고급 상자`,`특급 상자`],t=t=>t.ticket==null?e[t.box]+` × `+t.count:V.t(`boost`+t.ticket)+` × 1`,n=t=>t.cash?H(t.cash):t.ticket==null?e[t.box]:V.t(`boost`+t.ticket);return J(`미션과 포인트`,`<p>레벨 3부터 지도 오른쪽 일일 미션 버튼을 누르세요. 처음에는 목표가 `+(gr.length-1)+`개이며 누적 100 XP에 업적 달성 목표가 추가됩니다. 한 목표당 10점과 `+H(100)+`을 받습니다. 목표 달성 후 보상 받기를 누르면 포인트와 코인이 지급됩니다. 하루 최대 보상은 업적 해금 전 `+(gr.length-1)*10+`점과 `+H(100*(gr.length-1))+`, 해금 후 `+gr.length*10+`점과 `+H(100*gr.length)+`입니다.</p><p>일일 미션은 지도 오른쪽의 독립된 창에서 진행합니다. ${G(`pass`,`팩토리 패스`)}는 주문 완납으로만 진행합니다.</p>`+Y(`목표|일일 목표량|해금`,gr.map(e=>[V.t(`routine_`+e.key),e.key===`sales`?H(e.target):e.target,e.key===`achievement`?`100 XP`:`Lv.3`]))+`<p>진행 중인 목표를 누르면 관련 화면으로 이동합니다. 경험치는 성장 미션으로, 제품 생산은 공장으로, 플레이 시간은 지도로 연결됩니다. 경험치는 획득한 XP의 합계로, 생산은 완료된 제품 수로 집계합니다. 플레이 시간은 게임을 켜고 진행한 실제 30분입니다. 배속은 영향을 주지 않으며 일시정지·백그라운드·오프라인 시간은 제외합니다. 할증 바이어 주문은 납품 완료 시 일반 바이어 주문과 할증 목표에 각각 한 건으로 집계됩니다. VIP와 특급 주문은 할증 목표에서 제외합니다. VIP는 일반 바이어와 따로 세며, 매출은 납품 정산액만 포함합니다. 본사에서 채용공고를 게시하면 1회로 인정합니다. 철도 주문은 개통 후 한 주문을 전부 납품해야 완료됩니다. 개통 공사나 일부 화물만 보낸 경우는 제외됩니다. 업적 1회 달성은 오늘 업적 레벨이 하나라도 오르면 완료됩니다. 지난 보상을 받는 것만으로는 완료되지 않습니다. 목표 8개를 수령하면 마지막 80점 상자가 열립니다.</p>`)+J(`포인트 보상`,Y(`누적 포인트|일일 보상`,Kr.map((e,n)=>[e,t(qr[n])]))+`<p>한국 시간 매일 0시에 초기화됩니다. 모두 받기를 누르면 완료한 미션과 해당 포인트로 열린 보상을 함께 받습니다. 자정에는 포인트가 초기화되고 이전에 달성한 미수령 보상은 다음 모두 받기에 포함됩니다. 상자와 단축권은 내 정보 → 인벤토리에서 확인하세요.</p>`)+J(`반복 업적`,`<p>회사 누적 100 XP에 지도 오른쪽 메달 버튼이 열립니다. 일일 미션과 업적은 각각 보상을 받습니다. 보상이 남아 있으면 마지막으로 달성한 단계의 진행 막대를 가득 채워 맨 위에 표시합니다. 여러 단계의 보상이 쌓여도 해당 업적의 보상을 모두 받은 뒤에 다음 레벨의 진행도가 보입니다. 나머지는 달성률이 높은 순서로 정렬합니다. 해금 전 실적과 기존 저장의 누적 기록도 인정합니다. 목표를 채우면 바로 레벨이 오르고 초과분은 다음 레벨로 이어집니다. 자정에도 레벨과 진척도, 미수령 보상이 유지됩니다.</p><p>표의 요구량은 한 레벨을 올리는 데 필요한 추가 실적입니다. 풀가동은 Lv.1에 제품 10개, Lv.2에 30개를 더 생산하면 됩니다. Lv.10부터는 180개씩 생산할 때마다 레벨이 오릅니다. 최고 레벨은 없습니다.</p>`+Y(`업적|고정 시작|매회 요구량|매회 캐시|달성 기준|고정 전 요구량 (Lv.1부터)`,cr.map(e=>{let t=t=>e.key===`sales`?H(t):t.toLocaleString(`en-US`);return[e.title[0],`Lv.`+e.targets.length,t(e.targets.at(-1)),H(e.cash.at(-1)),e.description[0],e.targets.slice(0,-1).map(t).join(` → `)]}))+`<h3>레벨별 캐시 보상</h3><p>업적마다 Lv.1~3의 캐시 보상을 약 25% 올렸습니다. 이미 달성하고 받지 않은 보상에도 적용됩니다. 받기는 해당 업적의 미수령 금액을, 모두 받기는 모든 업적의 미수령 금액을 지급합니다. 요구량이 계속 증가하는 업적도 보상 금액은 Lv.5부터 같습니다.</p>`+Y(`업적|Lv.1|Lv.2|Lv.3|Lv.4|Lv.5부터 매회`,cr.map(e=>[e.title[0],...e.cash.map(H)]))+`<p>창고 입고는 수거 차량이 창고에 물건을 내린 횟수입니다. 주문은 납품이 끝나야 집계하며 매출에는 보상 캐시가 포함되지 않습니다. 조립품은 재료를 사용하는 제품입니다. 기술 혁신은 연구로 해금하는 제품을 생산할 때마다 집계합니다.</p>`)+J(`7일 출석 보상`,`<p>레벨 `+st[2]+`에서 2배속과 함께 지도 오른쪽에 출석부가 열립니다. 빨간 점이 있으면 출석부에서 보상 받기를 눌러 2배속 30분 사용권 한 장과 그날의 추가 보상을 받으세요. 한국 시간으로 매일 0시부터 한 번 받을 수 있습니다. 2배속은 인벤토리의 사용권을 눌러 시작합니다. 쉬었다 돌아오면 다음 순서부터 이어지고, 7일차 다음에는 1일차로 돌아갑니다.</p>`+Y(`출석|매일 지급|추가 보상`,Yr.map((e,t)=>[t+1+`일차`,V.t(`doublePass`)+` × 1`,n(e)+(e.cash?``:` × 1`)])))+J(`건설 재료 상자`,Y(`등급|자재 수`,Gr.map((t,n)=>[W(`supplyBox`+(n+1))+e[n],t+`개`]))+`<p>일일 미션 포인트 등으로 받습니다. 첫 상자를 받으면 손가락이 상자 하나를 여는 방법을 안내합니다. 상자를 열면 안내가 끝납니다. 왼쪽 위 회사 정보를 눌러 내 정보 → 인벤토리에서 상자를 선택하세요. 하나 열기는 한 상자만, 모두 열기는 선택한 등급의 상자를 전부 엽니다. 미개봉 상자는 창고 칸을 차지하지 않고 초기화 후에도 남습니다. 매회 일반 자재는 종류당 약 `+Mo(0)+`, 고급 자재는 종류당 약 `+Mo(qt.length)+` 확률로 한 개씩 뽑습니다. 중복도 가능하며 VIP 주문은 자재를 직접 지급합니다.</p>`)}var as=()=>`+`+T(0,4).value+`%`;function os(){let e=ri.map(e=>[e.once?V.t(e.id):V.t(e.tab),e.usd?`US$ `+e.usd.toFixed(2):`보석 `+e.price,[e.gems?`보석 `+e.gems+(e.bonusPercent?` (+`+e.bonusPercent+`% 포함)`:``):``,e.cash?H(e.cash)+(e.bonusPercent?` (+`+e.bonusPercent+`% 포함)`:``):``,e.parts?No(e.parts):``,e.id===`levelDeal`?`SSS 관리자 지민 1명 · 생산 속도 `+as():e.staff?`SSS 관리자 1명`:``,e.tab===`bundles`?xi(e).percent+`% 가치`:``].filter(Boolean).join(` · `),e.id===`levelDeal`?`레벨 10 달성 후 48시간 내 한 번`:e.once?`회사당 한 번`:`반복 가능`]);return J(`상점`,`<p>레벨 달성 패키지는 판매 기간에 다시 접속하면 마지막으로 본 뒤 ${ei/36e5}시간 이상 지났을 때 다시 표시합니다. 닫은 뒤에는 지민 버튼으로 열 수 있습니다. 표시 가치 ${xi(ti).percent}%는 같은 가격의 SSS 묶음과 보석 묶음 사이의 보석 수 차이를 관리자의 추정 가치로 놓고, ${H(ti.cash)}를 기본 환율로 더해 계산합니다. 직원의 단독 판매가는 없습니다.</p><p>SSS 관리자 지민은 레벨 10 달성 패키지로만 영입합니다. 기존에 영입한 지민도 SSS로 승급하며 생산 속도 보너스는 `+as()+`입니다. 구매가 완료되면 금색 리본 아래에 상품 이름과 이번에 받은 구성품이 나타납니다. 화면을 누르면 바로 정리됩니다. SSS 관리자 패키지에는 여성 관리자 리나가 우선 등장합니다. 이미 채용했거나 채용 후보인 경우 다른 여성 관리자가 표시됩니다. 패키지 관리자는 해당 능력의 SSS 최고 개인차를 적용합니다. 리나의 생산 속도는 +`+T(24,4,2).value+`%입니다. 레벨 10 타임딜과는 다른 인물입니다. 구매 시 확인창의 관리자와 같은 인물이 합류합니다. 프리미엄 패스를 구매한 뒤에는 패스 화면에서 원하는 보상을 수령하세요.</p><p>레벨 `+To.store+`부터 지도 왼쪽에 상점이 열립니다. 상점 간판 오른쪽에서 반짝이는 무료 획득 버튼을 누르면 매일 보석 1개를 받습니다. 수령하면 버튼과 빨간 점이 사라집니다. 한국 시간 자정에 초기화되며 받기 전에는 상점에 빨간 점이 표시됩니다.</p><p>레벨 10을 달성하면 48시간 동안 레벨 달성 패키지가 열립니다. 상점 바로 아래에 지민 아이콘과 남은 시간이 표시됩니다. 아이콘을 눌러 SSS 관리자 지민과 코인 $5,000을 확인하세요. 접속하지 않아도 시간이 흐르며 구매하거나 시간이 끝나면 아이콘이 사라집니다.</p><p> 건설과 성장 패키지는 각각 기본 → 고급 → 최상급 → 특급 순으로 열립니다. 구매한 종류만 다음 등급으로 바뀝니다. 기존에 기본 상품을 구매한 회사는 고급부터 시작합니다. 게스트가 달러 가격의 상품이나 프리미엄 패스를 구매하려 하면 Google 계정 연결을 권장합니다. 게스트로 계속하면 현재 기기에 구매가 기록되며, 계정을 연결하면 구매 내용을 다시 확인하고 결정합니다. 위쪽 캐시나 보석의 +를 눌러도 해당 진열대로 바로 갑니다. 보석과 캐시는 더미·상자·트럭 순서로 수량이 커집니다. 보석 상자는 기본 50개에 10개를 더해 총 60개, 보석 트럭은 기본 100개에 50개를 더해 총 150개를 지급합니다. 캐시는 보석 1개당 $500이 기본입니다. 보석 2개로 $1,000, 10개로 $6,000, 20개로 $15,000를 교환합니다. 초록색 배지의 추가 혜택은 표시된 지급량에 포함됩니다. 상품 주변의 별빛은 제자리에서 개별적으로 반짝이며 기기의 동작 줄이기 설정을 따릅니다. 상품을 누르면 구성품과 가격을 다시 확인할 수 있습니다. US$ 가격은 테스트용이며 실제 결제는 없습니다. 보석을 캐시로 교환하면 게임 보석이 차감됩니다. 상품과 보상은 현재 회사에 저장되며 매출에는 포함되지 않습니다. 패키지 직원은 본사를 완공하고 고용 정원이 남아 있을 때 바로 합류합니다.</p><p>패키지 카드와 구매 확인 창에는 지급 수량과 가격이 표시됩니다. SSS 직원 패키지는 지급 대상이 있으면 초상과 이름, 특기도 함께 표시합니다.</p><p>건설 패키지는 `+rs(`builderPack`)+`, 성장 패키지는 `+rs(`growthPack`)+`부터 시작합니다. 패키지 가치는 보너스를 제외한 기본 가격으로 계산합니다. US$ 1당 보석 10개로 보고, 끝자리가 .99인 가격은 달러 단위로 반올림합니다. 일반 자재 1개는 보석 1개, 게임 캐시 `+H(500)+`는 보석 1개입니다.</p><p>첫 건설 패키지의 기준은 보석 20개입니다. 자재 5종을 8개씩 받으므로 총 40개로 200%입니다. 첫 성장 패키지도 보석 50개와 캐시 $15,000을 합하면 보석 80개 가치로 기준 40개의 두 배입니다. SSS 관리자 패키지의 가치는 보석만으로 계산하며 직원은 추가로 지급합니다.</p>`+Y(`상품|가격|지급 내용|제한`,e)+`<h3>시간 단축</h3><p>공사 현장이나 지도 위 타이머, 공장 안에서 제작 중인 제품, 연구소 상단의 진행 표시를 누르세요. 지도에는 남은 시간만 표시됩니다. 건설·업그레이드와 제품 제작 시간이 30초 이하로 남으면 시설 화면에서 무료 즉시 완료를 확인할 수 있습니다. 첫 무료 즉시 완료 창에서 ‘다시 표시하지 않음’을 체크한 채 완료하면 다음부터 표시를 누르는 즉시 무료로 완료됩니다. 체크를 해제하면 다음에도 확인창이 열립니다. 단축권은 종류별로 한 장에 최대 30분, 보석은 한 개에 최대 10분을 줄입니다. 연구에는 무료 완료가 적용되지 않습니다. 단축권과 보석 옆에는 현재 남은 시간과 사용 후 남을 시간이 표시됩니다. 녹색 사용 버튼에 표시된 수량만큼 소모합니다. 여러 개를 쓸 수 있다면 −와 +로 수량을 조절하세요. MAX를 누르면 완료에 필요한 수량이 선택되고 × 1을 누르면 한 개로 돌아갑니다.</p><p>단축 시간이 남은 시간보다 길어도 단축권 한 장 또는 보석 한 개를 사용하며 남는 시간은 다음 작업으로 넘어가지 않습니다. 공사를 끝내면 건물을 눌러 개장하세요. 제작은 현재 제품만 완성하고, 연구는 연구소 등급을 반영한 남은 시간을 기준으로 합니다. 출고 대기 중인 창고는 실제 공사가 시작된 뒤 단축할 수 있습니다.</p><p>게임 정보 → 내 정보 → 인벤토리의 2배속 30분 사용권은 레벨 `+st[2]+`부터 지도 오른쪽 출석부에서 보상 받기를 누르면 7일 순환 추가 보상과 함께 한 장씩 지급됩니다. 사용권을 누르면 남은 시간을 확인하거나 2배속을 시작할 수 있습니다. 첫 30분 무료 이용 후 사용권이 없으면 보석 5개로 `+lt/60+`분간 이용할 수 있으며 자동 결제되지 않습니다.</p><p>작업별 단축권은 인벤토리에서 종류별 잔여 수량을 확인하고 단축할 작업을 선택할 수 있습니다. 단축권은 창고 공간을 차지하지 않습니다. 처음에는 세 종류 모두 0장입니다. 회사 레벨 5부터 5레벨마다 아래 순서로 한 장씩 받습니다.</p>`+Y(`단축권|사용처|지급 레벨`,[[`건설`,`건설 및 업그레이드`,`5 · 20 · 35 · 50`],[`제작`,`공장 제작`,`10 · 25 · 40 · 55`],[`연구`,`연구소 과제`,`15 · 30 · 45 · 60`]]))}function ss(){let e=bi(),t=ai.usd.toFixed(2),n=2500,r=e=>e.cash?H(e.cash):e.gems?`보석 `+e.gems+(e.decor?` · `+V.t(ae[e.decor].name)+` ×1`:``):e.parts?No(e.parts):e.speedTickets?`2배속 30분권 ×`+e.speedTickets:V.t(`boost`+e.ticket)+` ×`+e.count;return J(`팩토리 패스`,`<p>회사 레벨 ${To.levelPass}부터 지도 왼쪽 상점 아래의 팩토리 패스 버튼을 누르세요. 한 시즌은 30일입니다. 무료로 시작한 뒤 프리미엄을 구매하면 기존 진척도와 수령 내역은 그대로 유지되고 구매한 시점부터 30일간 이용할 수 있습니다. 자동 결제는 없으며 현재는 테스트 구매입니다.</p>
    <p>‘패스’ 탭에서 보상을 받고 ‘미션’ 탭에서 오늘 적립한 납품 XP와 판로별 지급량을 확인하세요. 단계당 50 XP로 50단계까지 총 ${n.toLocaleString(`ko-KR`)} XP가 필요합니다. 남은 XP는 다음 단계로 넘어갑니다.</p>
    <h3>판로별 납품 XP</h3>
    <p>주문을 완납하고 대금을 정산할 때 건당 한 번씩 적립합니다. 여러 품목을 함께 보내도 한 주문으로 계산합니다. 철도·항공 화물은 마지막 분량까지 납품해야 합니다. 같은 판로에서 새 주문을 완료하면 다시 받습니다. 자원 수입이나 환불은 제외합니다.</p>`+Y(`정산한 주문|무료|프리미엄`,Object.entries(_r).filter(([e])=>e!==`port`).map(([e,t])=>[V.t(`seasonChannel_`+e),t+` XP`,t*2+` XP`]))+`<p>모든 판로를 합쳐 하루 한도까지 남은 만큼만 적립합니다. 한도를 채운 뒤에도 주문 대금과 회사 XP는 그대로 받습니다. 한도는 한국 시간 자정에 초기화됩니다. 같은 날 시즌이 바뀌어도 사용한 한도는 유지됩니다.</p>
    <p>프리미엄 구매 시 창고 30칸이 추가되고 납품 XP와 일일 한도가 두 배가 됩니다. 구매일에 현재 시즌에서 적립한 납품 XP만 차액을 더합니다. 업데이트 전에 얻은 XP와 수령 기록은 유지합니다.</p>`+Y(`구분|하루 한도|매일 한도를 채울 때 마지막 단계 도달`,[1,2].map(e=>[e===1?`무료`:`프리미엄`,280*e+` XP`,Math.ceil(n/(280*e))+`일차`]))+`<h3>단계 보상 받기</h3>
    <p>두 패스 모두 가로 화면은 위에 프리미엄, 아래에 무료 보상을 표시합니다. 세로 화면은 왼쪽이 무료, 오른쪽이 프리미엄입니다. 열린 단계의 보상을 누르거나 모두 받기를 선택하세요.</p>
    <p>반복 상자 직전인 50단계에는 보석과 함께 시즌 장식을 받습니다. 첫 배송 시즌의 무료 보상은 날개 우체통(1×1), 프리미엄 추가 보상은 하늘 특송 기지(2×2)입니다. 시즌이 끝나도 소장하며 건설 → 꾸미기에서 설치하거나 회수해 다시 놓을 수 있습니다. 패치 전 이번 시즌 최종 보상을 받은 경우에도 해당 장식을 드립니다.</p>
    <p>50단계 이후에는 500 XP마다 반복 상자를 하나씩 열 수 있습니다. 상자에서는 보석 1개, ${H(750)}, 건설 자재 1개 중 하나가 같은 확률로 나옵니다. 이 상자는 일반 자재 5종만 같은 확률로 지급합니다. 만료 때 남은 보상과 상자는 자동으로 정산됩니다.</p>
    <p>US$ ${t}에 프리미엄 보상 ${e.percent}%를 제공합니다. 확정 추가 보상만 계산해 상점 반복 구매 최저 단가 기준 보석 ${e.gemValue}개에 해당합니다. 창고, 추가 XP, 상자와 무료 보상은 제외했습니다.</p>`+Y(`단계|무료|프리미엄 추가`,Array.from({length:50},(e,t)=>[t+1,r(_i(t+1,0)),r(_i(t+1,1))])))}function cs(){let e=yi(),t=(e,t)=>{let n=ci(e,t);return H(n.cash)+` · `+No(n.parts)};return ss()+J(`레벨 패스`,`<p>패스와 성장 미션 보상을 받으면 화면 중앙에 받은 수량이 잠시 표시됩니다. 모두 받기는 같은 자재를 합산합니다. 캐시와 보석은 상단 잔액으로, 별은 경험치 막대로, 건설 자재는 창고로 이동합니다. VIP와 화물 계약의 자재 보상도 같은 방식으로 표시됩니다. 기기에서 동작 줄이기를 켜면 이동 효과 없이 수량만 보여 줍니다.</p><p>레벨 ${To.levelPass}에 처음 열리면 하단 가운데의 모두 받기를 안내합니다. 이후 지도 왼쪽 상점 아래에서 레벨 패스를 다시 엽니다. 팩토리 패스와 레벨 패스의 보상은 각 버튼에서 따로 확인합니다. 보상 목록에서 별이 달린 레벨 배지를 누르면 현재 단계로 돌아갑니다. 가로 화면은 위에 프리미엄, 아래에 무료 보상을 두고 좌우로 넘깁니다. 세로 화면은 왼쪽에 무료, 오른쪽에 프리미엄을 두고 위아래로 넘깁니다. 프리미엄 구매 버튼이나 잠긴 프리미엄 보상을 누르면 100레벨까지 받는 프리미엄 보상 총액을 볼 수 있습니다. 캐시 ${H(e.cash)}과 자재 5종 각 ${e.parts[0]}개(총 ${e.count}개)를 레벨에 따라 나누어 받습니다. 구매 창은 게임의 티켓과 보상 상자, 금화, 자재를 한 장면에 배치한 3D 이미지 아래에 총보상을 표시합니다. 구매 버튼에는 US$ ${ii.usd.toFixed(2)}와 구매 문구만 표시합니다. 현재는 테스트 구매로 실제 청구되지 않습니다.</p><p>${e.percent}% 가치는 100레벨까지의 프리미엄 추가 보상을 상점에서 따로 마련할 때의 단가로 계산합니다. 반복 구매 상품 중 가장 저렴한 단가를 적용하고 자재는 1개당 보석 1개로 환산합니다. 보석 약 ${e.gemValue.toFixed(1)}개에 해당하는 US$ ${e.usdValue.toFixed(2)}를 패스 가격으로 나눈 뒤 백분율을 50% 단위로 내립니다. 무료 보상과 일회성 패키지는 계산에서 제외합니다.</p><p>누적 XP에 따라 회사와 마일스톤과 레벨 패스가 함께 ${h.length}레벨까지 진행됩니다. 이후에도 XP는 계속 쌓입니다. 61레벨에 35,000 XP가 필요하며 이후 단계마다 필요 XP가 1,000씩 늘어납니다. 각 레벨의 무료 보상을 한 번씩 받습니다. 프리미엄은 현재 회사에 만료 없이 적용되며 이전 레벨 보상도 소급됩니다. 각 보상을 누르거나 화면 아래 가운데의 모두 받기를 누르세요. 자재는 다섯 레벨 주기로 바뀌며 20레벨마다 수량이 증가합니다.</p>`+Y(`레벨|무료|프리미엄 추가`,ni.map((e,n)=>[n+1,t(n+1,0),t(n+1,1)])))}function ls(){return J(`지도 주문 요약`,`<p>마켓과 철도 화물 계약에서 각각 ‘지도에 주문 표시’를 켤 수 있습니다. 바이어 카드에는 보유 수량과 목표가, 열차 카드에는 하역 수량과 목표가 표시됩니다. 열차 품목 위의 하늘색 +숫자는 운송 중인 수량입니다. 카드를 누르면 해당 주문이 열립니다.</p><p>카드 아래 막대는 주문의 전체 제한 시간 중 남은 비율입니다. 바이어는 랜드마크로 연장된 시간도 반영합니다. 20% 이하가 남으면 색이 바뀝니다. 시간제한이 없는 주문과 전량 발송을 마친 열차에는 막대가 없습니다.</p>`)+J(`주문 품목에서 생산하러 가기`,`<p>바이어 주문에서 제품을 누르면 해당 주문의 준비 수량과 제품 1개에 필요한 재료, 제작비, 생산 시간이 표시됩니다. ‘생산하러 가기’를 누르면 공장에서 해당 품목이 강조됩니다. 강조된 칸을 눌러 생산을 시작하세요.</p>`)+J(`업그레이드 자재 획득과 구매`,X([Z(`growth`,`gift`,`가이드 미션`,I.filter(e=>e.part!=null).length+`개 미션에서 자재 지급 · 첫 장은 `+aa.filter(e=>e.part!=null).map(e=>e.index+1+`번째 `+jo[e.part]).join(` · `)),Z(`levels`,`truck`,`VIP 바이어`,B(`vip`)+`부터 · 계약당 자재 1~3개`)])+`<p>공장은 철골·목재·못, 창고는 철골·목재·벽돌을 씁니다. 별 3개부터 소비량이 커집니다. 본사와 발전·용수 시설은 목재·벽돌·시멘트, 연구소와 철도·항만·공항은 철골·벽돌·시멘트를 씁니다. 부품 공장의 첫 업그레이드에는 첫 미션에서 받는 목재 1개만 필요합니다. 첫 창고 확장에 필요한 자재는 `+No(rn(0))+`입니다. 5번째 미션의 철골과 9번째 미션의 목재 외에 레벨 패스 무료 보상과 VIP 주문으로 부족분을 모으세요. 13번째 미션에서 못 한 묶음을 받습니다. 17번째 미션은 벽돌, 19번째는 시멘트입니다. 마켓 VIP 주문과 철도·공항의 계약도 자재를 지급합니다.</p><p>업그레이드 창에서 초록색 +가 붙은 자재를 누르면 부족한 수량을 살 수 있습니다. 일반 자재는 개당 보석 1개, 고급 자재는 5개입니다. 수량을 줄여 일부만 살 수도 있습니다. 구매한 자재는 창고에 들어갑니다. 새 종류를 넣을 빈칸이 없다면 먼저 창고를 정리하세요. 보석이 모자라면 화물 계약을 확인하세요. 상점에서 보석을 시험 구매할 수도 있습니다.</p><p> 일반 주문과 최종 계약, 누적 납품량에는 자재 보상이 없습니다.</p>`)+J(`고급 건설 자재`,`<p>4성으로 올릴 때 합금판이 필요하고 5성으로 올릴 때는 강화유리와 정밀기어가 필요합니다. 창고는 처음이 1단계이며 6단계부터 세 종류를 차례로 씁니다. 일반 자재에는 별 한 개, 고급 자재에는 별 두 개가 표시됩니다. VIP 주문을 완료하면 `+$t+`건마다 고급 자재 세 종류를 한 번씩 받습니다. 일반 자재 차례에는 재고가 적은 종류를 우선합니다.</p>`+Y(`건설 자재|등급|개당 보석|상자 추첨 확률`,jo.map((e,t)=>[W(Yt[t],36)+e,t<qt.length?`★ 일반`:`★★ 고급`,Qt(t),Mo(t)])))+J(`공공시설과 운송 시설 자재`,`<p>아래 수량은 해당 단계에 한 번 드는 자재입니다. 창고 무료 수리, 본사와 연구소 설립, 발전·용수 시설의 첫 단계에는 자재가 들지 않습니다. 발전 시설과 용수 시설은 각각 자재를 준비하세요.</p>`+Y(`시설|2성|3성|4성|5성`,[[G(`office`,`본사`),...Dr.slice(1).map(e=>Fo(e.parts))],[G(`lab`,`연구소`),...Ln.slice(1).map(e=>Fo(e.parts))],[G(`build`,`발전·용수 시설 각각`),...[2,3,4,5].map(e=>Fo(on(e)))]])+Y(`운송 시설|건설 자재`,hn.map((e,t)=>[G(`growth`,V.t(D[t].key)),Fo(e.parts)]))+`<p>${G(`storage`,`창고 확장`)}은 첫 단계부터 철골과 목재를 쓰고 두 번째부터 벽돌도 필요합니다. 철도·항만·공항 모두 1단계에서 위 자재를 나눠 납품할 수 있습니다. 철도와 공항의 화물 계약을 이용해 다음 시설의 자재를 준비하세요.</p>`)+J(`바이어의 주문 품목`,Y(`주문|선정 기준`,[[`일반·할증`,`현재 만들 수 있는 완제품을 우선하며 부품 주문도 유지합니다.`],[`혼합`,`완제품을 중심으로 서로 다른 품목을 최대 3종까지 고릅니다.`],[`재고 반영`,`주문 번호 7개 중 2개는 창고 여유분 안에서 수량을 정합니다.`],[`VIP`,`짧은 시간에 만들 수 있는 완제품을 우선합니다.`]])+`<p>${K(`A3`)}, ${K(`B2`)}, ${K(`C2`)}처럼 조립을 마친 제품을 먼저 찾습니다. 하위 재료비를 뺀 이익이 큰 품목과 여러 품목을 번갈아 주문합니다. 준비 시간에는 재료 제작도 포함됩니다.</p><p>재고를 반영할 때는 운송에 배정된 물량과 다른 바이어의 주문량을 제외합니다. 여유분이 없으면 일반 기준을 따릅니다. 주문이 생겨도 재고는 납품을 누를 때까지 자유롭게 쓸 수 있습니다. 초반 고정 주문, 첫 판매 목표와 VIP 주문은 재고보다 우선합니다.</p>`)+J(`주문별 매입가와 마진율`,Y(`주문|단순 재료|조립 완제품`,[[`일반 바이어`,...S.regular],[`할증 바이어`,...S.premium],[`혼합·VIP 바이어`,...S.mixed],[`철도`,...S.rail],[`항공`,`완제품 전용`,S.air]].map(([e,t,n])=>[e,typeof t==`number`?t+`%`:t,n+`%`]))+`<p>Lv.${S.level}부터 새로 들어온 주문에 적용합니다. 마진율은 판매가에서 표준원가를 뺀 이익을 판매가로 나눈 값입니다. 표준원가는 하위 재료까지 모든 공정의 기본 제작비와 사용한 수입 원광의 정규 운임을 더합니다. 재료를 조립하는 중간재는 가장 긴 제작 경로의 조립 단계마다 두 마진율 차이의 20%씩, 최대 70%까지 더합니다. 조립을 마친 제품 중 다음 공정의 재료로 쓰이지 않는 제품은 완제품 마진율을 받습니다.</p>
      <p>각 품목의 표준원가를 1에서 해당 마진율을 뺀 값으로 나눕니다. 주문 전체를 합쳐 반올림하므로 소액 주문에서는 표와 차이가 날 수 있습니다. 관리자와 랜드마크 보너스는 별도입니다. 이미 제시한 가격과 부분 발송 금액은 유지합니다.</p><p>Lv.${S.level-1}까지는 초반 가격을 유지합니다. 첫 전선 한 롤의 일반 주문은 ${H(gt(g.A1.price))}입니다. 수입 원료를 쓰는 일반 주문의 제한 시간에는 필요한 원료를 들여오는 시간도 포함됩니다. 최종 계약은 별도 단가를 적용합니다.</p><p>코스모 스피어를 지으면 마켓의 모든 주문(일반·할증·혼합·VIP)에 위 금액의 ${p.sphere.salePercent}%를 추가합니다. 접수할 때 한 번 반올림하며 이미 접수한 주문의 금액은 그대로 유지됩니다. 준공 후 새 주문부터 적용됩니다.</p>`)+J(`부족한 품목`,`<p>바이어 주문에서 생산을 누르면 부족한 품목이 두 종류 이상일 때 공장과 같은 목록이 열립니다. 보유량과 주문 수량을 비교하고 원하는 품목을 생산하거나 공장에서 완성된 제품을 수거할 수 있습니다. 한 종류만 부족하면 바로 해당 품목으로 안내합니다.</p>`)+J(`보상 확인`,`<p>일반·특급·VIP 주문은 실제 납품이 끝날 때 판매 대금과 경험치를 함께 보여 줍니다. 제품 수거 등으로 경험치만 받으면 별이 경험치 바로 이동합니다. 현금이나 보석은 한 종류만 받아도 보상 창이 열립니다. 연달아 받은 같은 재화는 대기 중인 창에서 합산되며, 보상 창은 잠시 뒤 자동으로 닫힙니다.</p>`)+J(`VIP 대량 주문`,Y(`회사 레벨|주문량|자재|VIP 가격`,_t.sizes.map(([e,t])=>[`Lv.`+e+`부터`,t+`묶음`,gn(t)+`개`,e<S.level?`+`+_t.bonus+`% (초반)`:`마진율 `+S.mixed.join(`~`)+`%`]))+`<p>금빛 차체와 검은 지붕, 뒤쪽 날개가 달린 낮은 슈퍼카를 타고 고속도로에서 마켓으로 들어옵니다. 동시에 한 명만 방문합니다. 현재 만들 수 있고 기본 제작 시간이 ${_t.maxSeconds}초 이내인 제품 중 한두 종류를 요청합니다. 체류 시간은 최소 ${_t.seconds/60}분이며 하위 부품이 많으면 더 길어집니다.</p><p>주문을 만들 때 더 적게 보유한 자재를 골라 표시합니다. 수량이 같으면 누적 VIP 납품 횟수에 따라 번갈아 고릅니다. 마지막 운송이 끝나면 돈과 경험치, 표시된 자재를 함께 받습니다.</p><p>VIP 해금 후 다른 자리에 VIP가 없으면 새 주문마다 방문 여부를 한 번 추첨합니다. 기본 방문 확률은 ${_t.chance}%이며 ${G(`skyline`,`풍차마을`)}을 준공하면 ${_t.chance+p.windmills.vipChance}%로 올라갑니다. 기존 주문을 교체하거나 시간이 만료되어도 다음 주문에 같은 규칙을 적용합니다. 튜토리얼의 지정 주문은 제외합니다. 재접속해도 이미 정해진 주문은 바뀌지 않습니다.</p>`)+J(`바이어 방문`,`<p>남쪽에서 올라오는 고속도로는 베르사유 궁전 앞에 닿기 전에 서쪽으로 꺾여 산속 터널로 이어집니다. 고속도로의 트럼펫형 인터체인지에서 교량과 양측 램프가 하나의 시내 도로로 합쳐집니다. 마켓 앞에서 공항 정문까지 직선으로 이어진 왕복 4차선 대로를 따라 이동할 수 있습니다. 공항 정문에서 승용차는 회차하며 납품 트럭은 북쪽 화물 전용 진입로를 이용합니다. 바이어는 인터체인지를 통해 시내에 진입한 뒤 마켓 남쪽에 주차하고, 정비소의 납품 트럭은 시내 쪽 하역장으로 들어갑니다.</p><p>새 회사의 첫 주문은 로지 전기상회의 간판 수리용 전선 한 롤입니다. 이 주문은 만료되거나 교체되지 않습니다. 에블린의 두 번째 주문을 정산할 때까지는 한 번에 한 명만 방문합니다. 이때까지는 주문이 만료되지 않고 바이어도 교체할 수 없습니다. 일반 주문은 최소 ${ht.minimum/60}분 동안 유효합니다. 일반 바이어는 최대 세 종류를 주문하며 수량이 많거나 제작이 오래 걸리면 더 기다립니다. 시계는 남은 방문 시간, 교체 화살표 옆 숫자는 교체하면 기다릴 시간입니다.</p><p>마켓에서 ‘지도에 주문 표시’를 체크하면 지도 왼쪽 아래에 바이어 얼굴과 제품별 보유량/요구량이 표시됩니다. 일반 주문 외에는 초상화 위에 주문 종류가 표시됩니다. VIP는 금색, 할증은 주황색, 특급은 보라색입니다. 초록 체크는 납품 가능, 주황 시계는 준비 중입니다. 이미 접수한 주문과 다음 바이어를 기다리는 자리는 표시하지 않습니다. 카드를 누르면 해당 주문이 열립니다. 세로 화면에서는 주문이 많을 때 좌우로 밀어 확인하세요. 처음에는 꺼져 있으며 이 기기에 설정을 저장합니다.</p><p>세로 화면에서는 주문 한 건씩 확인합니다. 바이어 자리가 두 개 이상이면 주문서 아래에 바이어 얼굴이 나타납니다. 얼굴을 누르거나 주문서를 좌우로 밀어 바꿉니다. 초록 체크는 납품 가능, 트럭은 운송 중, 시계는 다음 바이어를 기다리는 자리입니다.</p><p>가로 화면에서는 주문 카드를 최대 네 장까지 나란히 보여 줍니다. 다섯 장부터는 좌우로 밀어 확인합니다. PC에서는 드래그나 마우스 휠도 사용할 수 있습니다.</p><p> 납품을 눌러도 마켓은 열려 있어 다른 주문을 이어서 접수할 수 있습니다. 접수 즉시 주문 수량을 확보하고, 빈 트럭이나 출하구가 없으면 순서를 기다립니다. 접수한 주문은 운송 중에 만료되지 않습니다. 대기는 해당 자리만 적용되며 새 바이어가 도착한 뒤부터 방문 시간이 줄어듭니다.</p><p>바이어 재방문 대기 시간은 거래가 끝난 자리에 다음 바이어가 오기까지 걸리는 시간입니다. 런던아이는 이 시간을 ${p.wheel.waitReduction}%, 타지마할은 ${p.tajMahal.waitReduction}% 줄입니다. 두 곳을 모두 준공하면 ${Go(`waitReduction`)}% 단축됩니다. 이미 시작한 대기 시간은 바뀌지 않습니다.</p><p>체류 시간은 도착한 바이어가 주문을 기다려 주는 시간입니다. 소네바 자니와 경복궁을 모두 준공하면 일반·VIP 바이어의 체류 시간이 총 ${Go(`stayExtension`)}% 늘어납니다. 각 효과를 더한 뒤 초 단위로 한 번 반올림합니다. 기존 주문에는 남아 있던 시간을 적용합니다.</p>`+Y(`거래 결과|기본 대기|런던아이|타지마할|두 곳 모두`,[[`납품 정산`,`sale`],[`시간 만료`,`expired`],[`직접 교체`,`skip`]].map(([e,t])=>[e,pt[t]+`초`,...[p.wheel.waitReduction,p.tajMahal.waitReduction,Go(`waitReduction`)].map(e=>mt(t,e)+`초`)]))+Y(`해금 조건|바이어 자리`,Pe.map((e,t)=>[`Lv.`+e+(t===1?` · 에블린 두 번째 방문 주문 정산 후`:``),t+1]).concat(Object.values(p).filter(e=>e.buyerSlots).map(e=>[`Lv.`+e.level+` · `+V.t(e.name)+` 준공`,Ho(e)])))+`<p>진행 중인 주문은 유지됩니다. 각 랜드마크의 추가 방문 효과는 준공할 때 한 번만 적용됩니다.</p>`)}function us(){function e({kind:e,id:t,level:n,rank:r}){if(e===`industry`)return q(t)+` 생산 속도 +10%p`;if(e===`capacity`)return`공용 창고 +10칸`;if(e===`tourXP`)return`세계 일주 완주 보상 `+Ee(n).tourXP.toLocaleString()+` XP`;if(e===`passReward`)return G(`pass`,`패스 무료 보상 `+H(ci(n,0).cash)+` 및 자재`);switch(e){case`product`:return K(t)+` (`+`★`.repeat(g[t].tier)+`)`;case`plant`:return q(t);case`voyage`:return G(`growth`,V.t(E[t].island)+` · `+V.t(E[t].key)+` 수입`);case`terminal`:return G(`growth`,V.t(t)+` 건설 시작`);case`pace`:return`게임 속도 `+t+`배`;case`decor`:return G(`build`,V.t(ae[t].name));case`extraSite`:return q(t)+` 최대 `+(x[t].indexOf(n)+2)+`동`;case`utility`:return G(`build`,V.t(Nn(t).key)+` `+r+`성`);case`labUpgrade`:return G(`lab`,`연구소 `+t+`성 업그레이드`);case`hqUpgrade`:return G(`office`,`본사 `+t+`성 업그레이드`);case`truckSlot`:return t===4?G(`lab`,`드론 물류 연구`)+` · `+G(`storage`,`드론 기지 건설`):G(`storage`,(t<4?`트럭 `:`드론 `)+(bn(t)+1)+`대`);case`drone`:return G(`storage`,`드론 `+(t+1)+`성`);case`truckRank`:return G(`storage`,`트럭 `+(t+1)+`성`);case`warehouse`:return G(`storage`,`창고 `+y.capacities[t+1]+`칸`);case`buyer`:return G(`market`,`바이어 `+t.slice(5)+`명`);case`menu`:return t===`routines`?G(`routines`,`일일 미션`):t===`attendance`?G(`routines`,`7일 출석부`):t===`store`?G(`shop`,V.t(`cashStore`)):t===`levelPass`?G(`pass`,V.t(t)):V.t(t);default:return V.t(t)}}return J(`미션과 레벨 구분`,`<p>가로 화면에서는 레벨업 카드를 좌우로 밀거나 화살표를 눌러 볼 수 있습니다. 건물의 첫 건설과 제품 ${_.length}종의 제작법은 회사 레벨에 따라 열립니다. 다음 레벨의 재료를 준비하도록 첫 제품보다 공장 건설이 먼저 열리는 경우가 있습니다. ${G(`build`,`첫 건설 레벨표`)}에서 관련 미션을 확인하세요. 실제 생산에는 제품에 표시된 등급 이상의 공장과 필요한 연구, 재료를 갖춰야 합니다. 건설·확장 과제는 ${G(`growth`,`성장 미션`)}에서 확인하세요.</p>
    <p>레벨 4에서는 ${H(Ne[4])}와 함께 ${K(`A3`)}, ${K(`B2`)} 제작법을 받습니다. 레벨 5에는 ${K(`A6`)}이 열립니다. ${K(`B3`)}은 회사 레벨 ${g.B3.level}부터 2성 전기용품 공장에서 생산할 수 있습니다.</p>`)+J(`회사 성장표`,`<p>새 회사는 1배속으로 시작합니다. 같은 기기에서 다시 시작하면 일시정지를 포함해 마지막으로 선택한 속도가 복원됩니다. Lv.${st[2]}에 2배속과 7일 출석이 함께 열립니다. 지도 오른쪽 출석부에서 매일 보상 받기를 눌러 2배속 30분 사용권 한 장과 추가 보상을 받습니다. 첫 30분은 출석으로 받은 사용권을 쓰지 않고 무료로 이용합니다. 이미 해당 레벨에 도달한 회사도 처음 한 번은 무료입니다. 2배속을 선택하면 무료 사용권으로 시작합니다. 이후에는 사용권 한 장으로 30분을 이용합니다. 사용권이 없으면 보석 5개로 ${lt/60}분을 이용할 수 있습니다. 2배속으로 실제 플레이한 시간만 차감하며 1배속, 일시정지, 백그라운드와 오프라인에서는 잔여 시간이 유지됩니다. 시간이 끝나면 보석 차감 없이 1배속으로 돌아갑니다.</p><p>5성 공장의 두 관리자 자리를 모두 채우면 만들 제품 옆에 자동 재고 버튼이 나타납니다. 대표도 배치 인원에 포함됩니다. 제품별 목표는 0부터 99까지이며 0은 꺼짐입니다. 같은 제품이라도 공장마다 목표를 따로 저장합니다. 제품 카드의 창고 수량 옆에 초록색 순환 화살표와 목표량이 표시됩니다. 각 공장은 자기 공장의 생산 대기·생산 중·완성품·수거 중인 수량을 셉니다. 공용 창고에 들어온 제품은 먼저 지은 공장의 부족분부터 한 번씩만 계산합니다. 수동 주문 뒤에 빈 생산 칸이 있으면 재료와 제작비, 창고 여유가 허용하는 만큼 부족분을 한꺼번에 예약합니다. 여러 품목이 부족하면 차례로 돌아가며 칸을 채웁니다. 목표를 낮추거나 꺼도 이미 결제한 주문은 유지됩니다. 관리자 자리가 비면 자동 재고 목표는 유지되고 새 자동 생산만 멈춥니다. ${G(`storage`,`자동 수거`)}는 별도로 켜세요.</p><p>레벨 3부터는 공장에서 제품을 길게 눌렀다 놓으면 빈 생산 칸과 보유 재료·자금이 허용하는 만큼 한 번에 생산 칸을 채웁니다. 레벨 아래의 원형 배속 버튼을 누르면 1×와 2×를 선택할 수 있습니다. 잠긴 배속에는 필요한 레벨이 표시됩니다. 설정에서 일시정지를 누르면 시간이 멈추고 게임 재개를 누르면 직전 배속으로 돌아갑니다. 처음 2×를 누르면 전선 생산 시간이 10초에서 5초로 줄어드는 예시와 사용권 획득 방법이 표시됩니다. 2배속 시작을 눌러야 무료 30분이 시작됩니다. 2배속이 처음 열리면 손가락이 배속 메뉴와 2× 버튼을 차례로 안내합니다. 선택하거나 6초가 지나면 안내가 끝납니다. 레벨업 화면에서 바로 2배속을 선택하면 안내를 생략합니다.</p><p>첫 공장을 완공하면 전선을 만들어 마켓에 납품합니다. 주문을 진행하면서 낡은 창고와 정비소를 차례로 복원합니다. 본사 완공 전에는 왼쪽 위 별에 레벨이 표시되고, 완공 후에는 직접 선택한 대표 얼굴과 레벨 배지가 표시됩니다. 새 메뉴가 열리면 안내 아이콘이 실제 버튼 위치까지 이동하고 도착한 자리가 반짝입니다. 별이나 대표 얼굴, 회사 이름 옆 ⓘ를 누르면 게임 정보가 열립니다. 첫 탭인 내 정보에서 회사 현황과 인벤토리를 확인하세요. 건설 재료 상자는 등급을 골라 열고, 단축권은 진행 중인 작업을 선택해 사용합니다. 아래 탭에서 마일스톤, 도감, 이야기로 이동합니다. 회사 Lv.${Se}에 최종 계약이 열리고, 이후에는 세 단계에 걸쳐 해당 업종의 모든 공장 생산 속도가 10%p씩 오릅니다. 다음 단계에서 공용 창고가 10칸 늘어나고 그다음에는 세계 일주 완주 XP가 오릅니다. 이 순서로 다섯 레벨씩 성장합니다. 기존 회사의 누적 XP를 반영하고 새로 넘은 레벨의 코인과 단축권을 한 번 지급합니다. 마일스톤에서는 Lv.${Se+1}부터 Lv.${ni.length}까지 레벨 패스의 무료 보상을 볼 수 있습니다. 보상 그림을 누르면 패스의 해당 레벨로 이동합니다. 이야기에서 지나간 장면을 다시 볼 수 있습니다. 다시보기 중에는 시간과 주문이 멈추고, 보상과 진행 기록은 바뀌지 않습니다. Lv.${To.book}부터 공장에서 도감을 바로 볼 수 있습니다. 레벨업 기록은 설정 옆 봉투를 눌러 우편함의 알림 탭에서 다시 볼 수 있습니다. 전력을 쓰는 공장이 가동되거나 발전 투자를 시작하면 상단에 전기 사용량이 보입니다. ${B(`grid2`)}에 들어가면 용수 사용량을 표시합니다. 기존에 용수 시설을 짓거나 투자했다면 그대로 표시합니다. ${B(`hq`)}에서 본사를 완공하면 하단에 본사가 표시됩니다.</p><p>레벨업 코인은 3레벨 ${H(Ne[3])}부터 매 레벨 ${H(Ne[4]-Ne[3])}씩 늘어납니다. Lv.${h.length} 보상은 ${H(Ne[h.length])}입니다. 여러 레벨을 한 번에 올리면 각 레벨의 보상을 합산합니다. 새 공장 건설비는 주문과 화물 계약으로 미리 모아 두세요.</p><p>제품명 옆 별은 그 제품을 만들 수 있는 공장의 최소 등급입니다. 예를 들어 별이 두 개면 해당 종류의 2성 이상 공장이 필요합니다. 등급을 올리려면 공장을 열고 업그레이드를 눌러 자재와 비용을 확인하세요. 부지 매입에는 돈만 듭니다.</p>`+Y(`레벨|누적 XP|레벨업 코인|새로 열리는 항목`,h.map((t,n)=>[n+1,t.toLocaleString(),Ne[n+1]?H(Ne[n+1]):`—`,Eo(n+1,{missionMode:!0,gate:Do}).map(e).concat(tr.filter(e=>e.level===n+1&&e.droneStat===`speed`).map(e=>G(`lab`,`드론 성능 연구 `+e.rank+`단계`))).join(` · `)||`신규 해금 없음`])))}function ds(){let e={hq:G(`office`,`본사`),lab1:G(`lab`,`연구소`)};for(let t of v)e[`plant`+t]=q(t);for(let t of[1,2])e[`grid`+t]=V.utility(t);return D.forEach((t,n)=>{e[`terminal`+n]=V.t(t.key)}),Y(`첫 건설|건물|관련 미션`,Object.entries(b).sort((e,t)=>e[1]-t[1]).map(([t,n])=>{let r=L(t.replace(`terminal`,`route`));return[`Lv.`+n,e[t],r==null?`—`:Q(r)]}))}function fs(){return J(`건설 메뉴`,`<p>구동 장치 공장까지는 5×5칸입니다. 백색가전·로봇·전자기기 공장은 6×5칸이며 돌려서 5×6칸으로 배치할 수 있습니다. 웨이퍼 소재·회로 제조·칩 조립·검사·첨단 장비 공장은 6×6칸입니다. 첫 공장은 견적부터 완공까지 같은 위치와 크기를 유지합니다. 처음에는 공장 목록만 보입니다. 목록을 위로 밀면 아래쪽 공장과 해금 조건을 볼 수 있습니다. 두 번째 공장을 완공하면 공장·공공시설·꾸미기 탭을 이용할 수 있습니다. 랜드마크 탭은 런던아이를 지을 수 있는 Lv.`+p.wheel.level+`에 열립니다. 공장 탭에서 건설 가능·미보유·보유 조건과 업종을 조합하고 공장명이나 제품명으로 검색하세요. 건설 가능 목록은 레벨과 선행 조건, 건설 한도를 기준으로 합니다. 자금이 부족한 공장도 비용을 확인할 수 있습니다. 공공시설 탭에는 본사, 연구소, 기반 시설이 있습니다. 기반 시설은 선택한 일반 부지를 쓰지 않습니다.</p><p>꾸미기는 한 칸짜리 나무부터 시작해 꽃밭, 가로등, 벤치, 꽃수레, 작은 새집을 차례로 엽니다. 일반 장식은 무료입니다. 이전에 열린 장식과 확보한 무료 한도는 유지됩니다. 목록에서 설치 수와 한도를 확인하세요. 장식을 옮기거나 회전해도 수량은 변하지 않으며, 철거하면 같은 종류를 다시 놓을 수 있습니다. 이전에 한도를 넘어 설치한 장식도 그대로 유지합니다.</p>`+Y(`꾸미기|해금|크기|첫 한도|한도 증가`,Object.values(s).sort((e,t)=>e.level-t.level).map(e=>[V.t(e.name),e.level===1?`두 번째 공장 완공`:`Lv.`+e.level,e.n+`×`+e.n,e.limit+`개`,e.every+`레벨마다 +`+e.add+`개`]))+`<p>`+G(`skyline`,`랜드마크 도감`)+`에서 랜드마크별 모습과 효과, 서브미션 보상을 비교할 수 있습니다. 베르사유 궁전은 Lv.`+p.hotel.level+`에 열립니다. 로지와 대화하면 건설비를 내지 않고 랜드마크 목록을 둘러볼 수 있습니다. 직접 준공하면 바이어가 한 명 더 찾아옵니다. 그 뒤에는 `+Ko()+` 순으로 열립니다. 서브미션이 있는 랜드마크는 `+[`SA`,`SL`,`ST`].map(e=>{let t=p[Uo.get(e).id];return G(`story/`+e,V.t(t.name))+`(Lv.`+t.level+`)`}).join(`, `)+` 순으로 열립니다.</p><p>랜드마크는 종류별로 한 동씩 전용 부지에 세웁니다. 착공할 때 건설비를 한 번만 내며, 공사 중에는 해당 금액을 고정 자산에 포함합니다. 건설 목록에서 미리 보고 착공을 결정할 수 있습니다.</p><p>월드 트레이드 센터의 새 건설비는 `+H(p.tradeCenter.cost)+`입니다. 이전에 착공했거나 이미 보유했다면 차액을 내지 않습니다. 공사 중인 건물은 남은 시간을 유지합니다.</p><h3>첫 건설 레벨</h3><p>관련 미션보다 먼저 지어도 됩니다. 제품 제작법과 추가 공장, 증축은 각각의 조건을 따릅니다. 철도는 성장 미션과 발전 시설, 여유 전력 조건을 갖추고 철도 이야기를 마친 뒤 첫 자재를 보낼 수 있습니다. 항만과 공항은 앞 단계의 자재를 미리 보내고 개통 조건을 충족한 뒤 마지막 단계에 납품합니다.</p>`+ds()+`<p>공사 중에는 게임을 꺼도 시간이 흐릅니다. 지도나 랜드마크 목록에서 직접 준공하면 효과가 적용되고, 그 시각이 기기 현지 시간으로 표시됩니다. 기존에 보관한 랜드마크는 전용 부지에 무료로 복귀합니다.</p>`+Y(`랜드마크 상태|지도와 건설 목록에서 누르기`,[[`공사 중`,`남은 시간과 진행률 확인`],[`준공 대기`,`직접 준공해 보유 효과 적용`],[`완료`,`적용된 효과와 준공 일시 확인`]])+Y(`장식·랜드마크|해금|크기|첫 건설 비용|공사 시간|준공 효과`,Object.entries(ae).filter(([,e])=>!e.retired).map(([e,t])=>[V.t(t.name),t.pass?G(`pass`,`팩토리 패스 50단계 `+(_i(50,0).decor===e?`무료`:`프리미엄`)):t.level===1?`두 번째 공장 완공`:`레벨 `+t.level,t.n+`×`+(t.d??t.n),t.pass?`보유분 설치`:t.cost?`$`+t.cost.toLocaleString(`en-US`):`무료`,t.duration?U(t.duration):`즉시`,Ho(t)]))+X(Fn.map((e,t)=>Z(`skyline`,`b`+(18+t),V.t(e),`무료`))))+J(`업그레이드 공사 시간`,`<p>별이 늘어날수록 공사가 길어집니다. 아래는 기본 속도 기준입니다. 창고의 입출고는 공사 중 멈추니 급한 납품을 먼저 끝내세요. 공사가 끝나면 현장을 눌러 완공하세요.</p>`+Y(`공장|2성|3성|4성|5성`,v.map(e=>[q(e),...Je.slice(1).map((t,n)=>U(new Qa(1,e,24,{stage:n+1}).upgrade.duration))]))+`<p>`+G(`storage`,`창고의 확장별 공사 시간`)+`</p>`)+J(`건물 배치와 회전`,`<p>홈과 건설 배치, 도시 편집에서 90° 버튼을 누르면 지도를 보는 방향이 한 번에 90도씩 바뀝니다. 네 번 누르면 처음 방향으로 돌아옵니다. 건물과 도로는 그대로 유지됩니다. 배치 중인 건물의 방향은 건물 회전 버튼으로 바꾸세요. 장식을 길게 누르면 그 장식을 선택한 상태로 편집 화면이 열립니다.</p><p>공장 상세에서 건설을 누르면 지도에 공장이 표시됩니다. 마우스로 위치를 잡고 클릭해 고정하세요. 터치 화면에서는 원하는 곳을 누르거나 건물을 끌어 옮길 수 있습니다. 방향을 확인한 뒤 여기에 짓기를 누르면 비용이 차감됩니다. 새 공장을 지을 때 노란색 추천 도로가 있으면 무료로 연결됩니다.</p><p>공장, 창고, 정비소, 본사를 길게 누른 채 끌면 한 칸씩 이동합니다. 화면 가장자리에서 지도가 따라 움직입니다. 편집할 때는 격자의 양변이 고르게 보이도록 지도 각도가 바뀝니다. 밝은 격자는 비어 있는 내 땅입니다. 건물이 초록색이면 확인을 눌러 이전하고, 빨간색이면 다른 자리를 고르세요. 이전하거나 회전할 때는 도로가 자동으로 생기지 않습니다. 트럭이 드나드는 건물은 입구가 대로에 이어진 도로와 맞닿아야 합니다. 드론 기지는 지붕으로 이착륙하므로 도로가 없는 곳에 배치하거나 옮겨도 됩니다. 두 번째 공장 완공 후 하단 건설 버튼으로 도로 편집과 꾸미기를 열 수 있습니다. 도로를 길게 누른 채 끌면 한 칸을 옮깁니다. 추가나 삭제를 선택하고 한 칸을 누르거나 여러 칸을 이어서 드래그하세요. 비용은 없으며 되돌리기는 한 번에 그은 구간 전체에 적용됩니다. 저장하면 적용되고 취소하면 모든 변경을 버립니다. 처음부터 놓인 일반 도로도 옮기거나 지울 수 있습니다. 두 4차선 대로와 발전 시설·마켓·연구소 진입로는 고정입니다. 한 번에 그은 길은 손을 뗄 때 대로 또는 대로에 이어진 도로에 닿아야 합니다. 다른 길이 끊기면 해당 편집만 취소됩니다. 트럭이 건물에 출입할 수 있어야 저장할 수 있습니다.</p>`)+J(`해안 부지`,`<p>고속도로에서 공항으로 이어지는 동서 대로를 중심으로 남북에 각각 부지 5칸이 펼쳐집니다. 철도역과 항만을 잇는 왕복 4차선 남북 대로가 동서 대로와 교차합니다. 동쪽과 남쪽 해안선은 자연스럽게 굽이치며, 공항 섬에는 중앙 대로와 화물 진입로가 연결됩니다. 미개발 부지의 나무는 토지를 매입하면 자동으로 정리됩니다.</p><p>발전 시설은 마켓 남쪽 도로의 서쪽 가장자리에 붙어 있습니다. 이 도로를 따라 남쪽으로 내려가면 해안의 용수 시설에 도착합니다. 용수 시설은 ${B(`grid2`)}부터 지을 수 있고 19레벨부터 첫 증축이 가능합니다. 두 번째로 투자하는 시설에는 ${H(Pn.second)}의 추가 비용이 듭니다. 항만 개통 미션에서 2성 시설의 여유 공급량이 개통 기준에 못 미치면 부족한 시설만 3성으로 먼저 증축할 수 있습니다. 3성으로 올릴 때 바로 옆 확장 부지를 함께 매입합니다. 버튼에는 땅값과 공사비의 합계가 표시됩니다.</p>`)+J(`연구소 전용 부지`,`<p>연구소는 마켓 북쪽 플라스크 조형물 뒤에 있습니다. ${B(`lab1`)}부터 부지 매입 없이 지을 수 있습니다. ${G(`lab`,`연구소 업그레이드`)}에서 단계별 자재와 비용을 확인하세요.</p>`)+J(`발전·용수 시설 투자`,`<p>각 시설의 첫 단계는 투자로 시작합니다. 2성부터는 앞 단계를 준공한 다음 ${G(`lab`,`공공시설 연구`)}를 마치고 추가 투자하세요. 연구비와 건설비는 별도입니다.</p>`)+jn.map(e=>J(V.t(e.key),Vo(e)+Y(`등급|레벨|추가 설비|공사비|자재|공사 시간|확장 부지|공급 총량`,e.steps.map(t=>[t.rank+`성`,B(t.rank===2?null:`grid`+t.id,t.level),t.id===e.hub&&t.rank>1?`용량 확장`:V.utility(t.id),H(t.cost),Fo(on(t.rank)),U(t.duration),e.hub&&t.rank===3?H(Pn.annex[e.hub]):`—`,$e[e.hub-1]+t.supply[e.hub-1]])))).join(``)+J(`기본 기판 준비`,`<p>레벨 7에 2성 ${q(g.A9.family)}에서 ${K(`A9`)}을 만들어 창고로 수거하세요. 기판 공장의 모든 보드에 한 장씩 필요합니다. ${K(`D1`)} 한 장은 기본 기판 제작(${H(g.A9.fee)}, ${g.A9.seconds}초)과 조립(${H(g.D1.fee)}, ${g.D1.seconds}초)을 합해 ${H(g.A9.fee+g.D1.fee)}, ${g.A9.seconds+g.D1.seconds}초가 듭니다. 수거 트럭 이동 시간은 별도입니다.</p>`)+J(`같은 공장 더 짓기`,`<p>전자부품 공장은 5단계에서 건물이 높아져도 부지를 더 차지하지 않습니다.</p><p>모든 부품 공장에서 전선은 첫 주문부터 한 롤에 기본 10초가 걸립니다. AC 전원선은 `+g.B1.seconds+`초, USB 단자는 `+g.A2.seconds+`초 걸립니다. 전자부품 공장에서 만드는 LED 모듈은 `+g.A6.seconds+`초 걸립니다. 이전 저장의 전선은 남은 작업 시간이 10초를 넘으면 10초로 줄고, 더 짧으면 그대로 이어집니다. 유선 충전기에는 전선과 USB 단자, 탁상등에는 전선과 LED 모듈이 필요합니다. 미니 가습기는 USB 단자와 LED 모듈을 씁니다. 탁상등과 가습기를 한 대씩 만들려면 LED 모듈을 두 개 준비하세요. 레벨 `+x[0][0]+`부터 부품 공장, 레벨 `+x[1][0]+`부터 전기용품 공장을 두 동씩 운영할 수 있습니다. 한 동은 전선을 만들고 다른 동은 USB 단자와 AC 전원선을 번갈아 만들면 충전기와 탁상등 재료를 함께 준비할 수 있습니다. 재료가 부족할 때는 현재 대기열과 가동 속도를 고려해 가장 빨리 제작할 수 있는 공장으로 안내합니다. 두 번째 동은 첫 공장이 열린 순서를 따릅니다. 전자부품 공장은 레벨 `+x[16][0]+`부터 두 동을 지을 수 있습니다. 이후에는 첫 건설 순서에 따라 매 레벨 한두 종류씩 두 번째 동이 열립니다. 여러 공장에 재료를 공급하는 공장은 최대 세 동, 나머지는 두 동까지 지을 수 있습니다. 공사 중인 건물과 완공을 기다리는 건물도 포함합니다. 건물을 옮겨도 한도는 그대로이고 매각한 뒤 현재 레벨 한도에 빈자리가 있어야 다시 지을 수 있습니다. 이전 저장에서 한도를 넘긴 공장은 계속 운영할 수 있습니다.</p>`+Y(`공장|첫 건설|2동|3동`,v.map(e=>[q(e),B(`plant`+e,Ie(e)[0].level),...x[e].concat(null).slice(0,2).map(e=>e?`Lv.`+e:`—`)])))+J(`부지 선택`,`<p>전체 `+(Object.keys(qe).length+1)+`개 구역 중 창고와 차고지가 있는 가로 5칸, 세로 3칸 구역은 무료입니다. 새 회사의 창고는 마켓 옆에 있습니다. 안내 중에도 지도를 움직일 수 있습니다. 목표가 화면에서 벗어나면 손가락이 가리키는 성장 미션을 눌러 다시 찾으세요. 첫 부품 공장은 창고 동쪽에, 첫 차고지는 창고와 같은 너비로 바로 남쪽에 자리합니다. 창고와 차고지 동쪽 도로는 남쪽 큰길까지 곧게 이어집니다. 마켓 앞 도로는 발전 시설 남쪽부터 연구소를 지나 북쪽 철도 진입로까지 이어집니다. 직접 놓는 2차선 도로도 마켓 앞과 폭이 같습니다. 전선 네 롤 납품과 차고 수리를 마치고 에블린의 두 번째 주문을 받으면 지도에 화살표가 나타납니다. 빈 땅의 +를 누르고 손가락이 가리키는 전기용품 공장을 선택하세요. 첫 동은 `+H(He(1,0))+`입니다. 1장에서 필수 공장이나 본사를 지을 돈이 부족하면 운영비를 남기고 모자란 공사비를 지원합니다. 건설 버튼에는 실제 부담액이 표시됩니다. 공사가 끝나면 현장 위의 완공 버튼을 누릅니다. 두 번째 공장을 완공하면 매입할 수 있는 땅에 동전 표지판이 나타납니다. 표지판을 누르면 매입가와 보유 현금, 매입 가능 여부를 확인할 수 있습니다. 현금이 부족하면 운영비 $4를 포함한 부족액이 표시됩니다. 이후 공장을 팔아도 구매 권한은 유지됩니다.</p><p>동전 표지판은 각 구역 한가운데에 서 있고 지도를 축소하면 건물과 함께 작아집니다. 지도를 멀리서 보면 구역 중앙의 팻말은 건물과 함께 작아집니다. 팻말이 작아지면 구역 문자만 표시하고, 누르면 매입 가격을 볼 수 있습니다. 매입할 수 있는 구역의 외곽선이 가는 점선으로 표시됩니다. 동전 표지판을 누르면 선택한 구역과 안쪽 필지 구분을 자세히 볼 수 있습니다. 보유지와 한 변을 공유하는 구역부터 살 수 있습니다. 처음에는 북쪽 A, 동쪽 B, 남쪽 C 중에서 선택합니다. A·B·C·E는 각 10필지, D는 15필지입니다. A부터 E까지 모두 사면 서쪽 외곽 한 필지도 함께 열립니다. D나 E를 산 뒤 남쪽 F를, F를 산 뒤 G를 추가로 매입할 수 있습니다. F와 G는 각각 한 줄에 7필지입니다. 이전에 일부만 소유하던 구역은 나머지 땅도 무료로 열립니다. 용도는 구매 후 정합니다. 공장을 고른 뒤 미리보기에서 위치와 방향을 확인하고 착공하세요. 같은 종류의 공장을 추가할 때마다 기본가의 25%가 더해집니다. 첫 동을 지을 때 소형 가전 공장은 `+H(He(g.C1.family,0))+`, 기판 공장은 `+H(He(g.D1.family,0))+`, 센서 공장은 `+H(He(g.E1.family,0))+`로 할인됩니다. 부지와 공장 비용은 주문을 납품하며 모아 두세요.</p><p>구역별 고정 매입가　`+Object.entries(qe).map(([e,t])=>e+`구역 `+H(t)).join(` · `)+`</p>`)+J(`부품 생산과 완제품 조립`,`<p>전선과 USB 단자를 각각 ${g.A1.seconds}초와 ${g.A2.seconds}초에 생산합니다. 두 부품으로 유선 충전기 한 개를 조립하는 데 ${U(g.B2.seconds)}이 걸립니다. 완제품을 조립하는 동안 다음 주문의 재료를 미리 준비할 수 있습니다.</p><p>저장된 작업은 남은 시간을 유지합니다. 대기 중인 제품은 생산을 시작할 때 새 제작 시간을 적용합니다.</p>`)+J(`건설 준비와 자금 마련`,`<p>착공 전에 공사 중인 공장과 업그레이드가 끝난 뒤의 수요까지 계산합니다. 부족한 전기는 발전 시설, 물은 용수 시설 버튼을 눌러 보충하세요. 먼저 수거해야 하는 제품이 있다면 해당 제품을 눌러 생산 경로를 확인하세요. 발전 시설의 첫 투자를 마치면 센서 공장을 착공할 수 있습니다. 이후에는 전기나 물이 부족해도 다른 조건을 갖추고 가동률 저하 안내를 확인하면 착공할 수 있습니다.</p>
      <p>돈만 부족하면 자금 마련 창이 열립니다. 건설비 외에 기본 재료비 $4를 남길 수 있도록 부족액을 계산합니다. 제품을 예약할 때는 실제 제작비만 필요합니다. ${G(`market`,`마켓`)}에서 지금 납품할 수 있는 주문 수를 확인하거나 개통한 철도·항만·공항을 선택하세요. 대기 중인 노선은 남은 시간, 진행 중인 계약은 완납 보상을 표시합니다. 상점에서 보석을 캐시로 교환할 수도 있습니다.</p>`)+J(`전기 · 물`,`<p>${q(g.E1.family)} 1단계는 전기를 ${rt(g.E1.family)[0]}만큼 씁니다. 발전 시설은 처음부터 전기 ${$e[0]}을 공급합니다. 센서 공장을 짓기 전에 발전 시설에 먼저 투자하세요. 공급량과 사용량이 같아도 정상 가동됩니다. 관리자 배치는 전기와 물 사용량에 영향을 주지 않습니다. 초기 공급량은 전기·물 순서로 ${$e.join(` / `)}입니다. 상단에는 사용량과 공급량이 표시됩니다. 완공한 공장은 대기하거나 생산을 멈춰도 자원을 확보합니다. 업그레이드 공사 중에는 기존 수요를 유지하고, 완공을 누르면 새 등급을 적용합니다. 매각하면 자원을 돌려받습니다.</p>
        <p>${B(`grid1`)}부터 발전 시설에 투자할 수 있습니다. ${G(`story/10`,`〈다음 공장〉`)}을 마치거나 건너뛰면 기존 발전 시설의 투자 화면으로 이어집니다. 별도 부지를 살 필요가 없습니다. 투자 시간이 끝나면 시설 위 완료 표시를 누르세요. 기본 전기 공급량이 ${$e[0]}에서 ${$e[0]+Nn(1).steps[0].supply[0]}으로 늘고 새 공장을 지을 수 있습니다. 철도의 인프라 조건은 발전 시설과 잔여 전력 ${D[0].demand[0]}입니다. 철도는 물을 쓰지 않습니다. ${B(`grid2`)}부터 용수 시설에 투자할 수 있습니다. 철도는 물을 쓰지 않습니다. 항만을 열 때 여유 용수가 ${D[1].demand[1]} 이상이면 기본 공급만으로도 개통할 수 있습니다. 부족할 때는 용수 시설을 지어 공급을 늘리세요. 노선의 필요량은 기존 공장과 노선이 쓰고 남은 용량에서 확보해야 합니다. 부족하면 성장 미션이 먼저 지을 시설을 안내합니다. ${G(`growth`,`노선별 개통 조건`)}</p>
        <p>노선과 우선 가동 공장부터 배분합니다. 가장 부족한 자원의 공급 비율에 따라 생산 속도가 내려가지만 긴급 가동으로 기본 생산 능력의 20%는 유지됩니다. 표에는 각 등급의 총공급량을 표시합니다. 공사 중에는 기존 공급량을 유지하고, 공사가 끝난 뒤 현장을 눌러 완공하면 새로운 공급량으로 바뀝니다. 이전 저장에서 중복으로 지은 시설은 한 부지로 통합하며, 종전 공급량이 더 높으면 그 값을 유지합니다.</p>`)+J(`건설 연출`,`<p>신축은 기초부터 시작해 가림벽과 작업대가 함께 올라옵니다. 업그레이드는 높은 가림벽으로 기존 건물을 먼저 덮습니다. 공사가 끝나면 크레인이 철수하고 가림벽은 남습니다. 현장의 완공 버튼을 누르면 벽이 내려가고 축하 연출과 함께 보상과 변경 사항을 확인할 수 있습니다.</p>`)}var ps=Math.max(...tr.map(e=>e.rank)),ms=(e,t)=>On(e,{droneLevels:{speed:t,capacity:t,limit:t}}),hs=(e,t)=>Dn(e,t).toLocaleString(`ko-KR`);function gs(){return J(`공장 직납과 낡은 건물 수리`,`<p>단축권과 건설 재료 상자는 게임 정보 → 내 정보의 인벤토리에서 관리합니다. 성장 미션 2-8부터 자재와 공사비를 갖추면 확장을 시작할 수 있습니다.</p><p>처음에는 부품 공장에 트럭 한 대만 있습니다. 첫 전선은 제작 중인 첫 칸과 무료 즉시 완료 버튼을 차례로 안내합니다. 10초를 기다리거나 무료로 완료하면 한 롤을 자동으로 출하합니다. 운송 중에는 화면 조작이 잠시 멈추고 카메라가 트럭을 따라 마켓으로 이동합니다. 모션 줄이기를 켜면 경로 전체를 고정 화면으로 보여 줍니다. USB 단자부터는 마켓에서 직접 납품을 선택합니다. 출하할 때 제품을 확보하고 상차 시 수거 경험치, 도착 시 대금과 납품 경험치를 받습니다.</p><p>첫 USB 단자 납품 후 전선 네 롤 주문이 들어옵니다. 마켓에서 주문 확인을 누르면 EP.02 〈꽉 찬 공장〉이 시작됩니다. 다른 바이어에게 먼저 납품한 경우에도 대기 중인 주문을 확인하면 됩니다. 대화로 주문이 추가되거나 재고가 줄지 않습니다. 1성 공장에는 두 롤까지만 놓을 수 있습니다. 옆의 낡은 창고를 무료로 수리한 다음, 나눠 수거해 창고에 네 롤을 모으면 한 번에 납품할 수 있습니다. 이 주문은 자동 만료되거나 교체되지 않습니다. 완성품 칸이 먼저 꽉 차고 납품 가능한 주문이 없을 때도 수리할 수 있습니다. 5초 후 완료 표시를 누르면 창고와 수거 기능이 열립니다. 완공 후 벤과 짧게 대화하고 공장에 남은 제품은 직접 수거합니다. 수리 전 대화를 건너뛰면 완공 후 대화도 생략합니다. 대화 중 재접속하면 읽던 대사부터, 수리 중에는 남은 시간부터 이어집니다. 커피는 대사에만 등장하며 비용이 들지 않습니다.</p><p>창고 가동 후 수거와 납품을 합쳐 누적 네 번째 운송을 마치고 공장으로 돌아온 트럭이 고장 납니다. 창고 수리 전 운행도 최대 세 번까지 포함됩니다. 이미 운송을 마친 물품과 대금은 그대로 남습니다.</p><p>차고 리모델링 안내를 처음 누르면 EP.03 〈멈춘 트럭〉이 시작됩니다. 벤과 통화한 뒤 낡은 차고를 무료로 수리하고 8게임초 후 완료 표시를 직접 누르세요. 첫 트럭이 복귀하고 차고에 있던 두 번째 트럭이 합류합니다. 배터리 비용은 들지 않습니다. 통화를 건너뛰면 완공 후 대화도 생략합니다. 수리 화면을 다시 열거나 이후 차량을 정비할 때는 이 이야기가 반복되지 않습니다. 두 시설은 각각 완료 시 4 XP를 줍니다.</p>`)+J(`수거와 출하`,`<p>창고 위에 사용량과 전체 용량이 표시됩니다. 완성품 한 칸을 누르면 그 칸의 제품만, 모두 수거를 누르면 공간이 허락하는 만큼 수거를 요청합니다. 칸의 제품을 모두 상차하면 칸이 비고 창고에서 내릴 때 재고와 수거 경험치를 받습니다. 수거 요청을 받은 짐은 입고할 자리를 미리 확보합니다. 생산 대기 중인 재료는 창고 칸을 쓰지 않습니다. 예약을 취소할 때 재료를 돌려받을 자리가 부족하면 창고를 먼저 비워 주세요.</p><p>마켓과 화물 시설에 납품을 신청하면 주문 수량을 확보합니다. 짐이 많으면 나눠 보내고, 마지막 짐이 도착할 때 대금과 보상을 한 번 받습니다.</p>`)+J(`공장별 자동 수거`,`<p>`+G(`office`,`본사에서 대표나 관리자를 배치`)+`한 공장은 모두 수거 옆의 자동 수거 버튼을 켤 수 있습니다. 마지막 예약이 끝나거나 완성품 칸이 가득 차면 수거를 요청합니다. 차량이 바쁘면 배차를 기다리고, 창고가 가득 차면 공간이 생길 때 다시 요청합니다. 자동 수거를 끄거나 마지막 관리자를 빼도 이미 접수한 운송은 마칩니다.</p>`)+J(`정비소`,`<p>낡은 차고를 리모델링하면 정비소에서 트럭 두 대를 관리합니다. 첫 전기용품 공장을 완공하면 트럭 업그레이드를 할 수 있습니다. 세 번째 트럭부터는 구매 레벨에 도달하고 본사 완공 및 대표 자동 수거 설정을 마쳐 성장 미션 1-16 보상을 받아야 합니다. 이미 보유한 트럭은 계속 운행합니다. 정비소 위의 숫자는 운행 중인 대수와 전체 보유 대수입니다. 숫자를 누르면 주차(P), 운행(트럭), 정비(렌치), 배차 대기(시계) 순으로 현황이 표시됩니다. 트럭 업그레이드 화면에서는 상자가 적재량, 경로가 운송 횟수, 시계가 정비 시간을 나타냅니다. 트럭은 공장 수거와 모든 납품을 맡을 수 있습니다. 요청 순서대로 상차 지점에 가장 빨리 도착할 수 있는 차를 찾습니다. 빈 차나 안전한 경로가 없으면 대기합니다. 하차 후에는 다음 상차 지점으로 바로 이동하며, 일이 없으면 기지로 돌아와 주차합니다.</p><p>정비소는 부지 한 칸을 사용하며 트럭 4대까지 주차합니다.</p><p>1성 트럭의 기본 주행 속도는 게임 시간 1초에 지도 거리 ${xn}입니다. 속도계는 이 속도를 100%로 표시합니다. 등급이 오르면 수거와 납품, 다음 작업지 이동과 복귀가 빨라집니다. 상하차와 후진 주차에 걸리는 시간은 같습니다. 짧은 구간은 초 단위로 계산해 도착 시간이 같을 수 있습니다.</p><p>한 번 출발해 연속으로 운송할 수 있는 횟수를 다 쓰면 우선 복귀해 정비합니다. 그 전에 일이 끝나 주차하면 다음 출발 때 횟수가 회복됩니다. 주차 중인 차량만 업그레이드할 수 있습니다.</p>`+Y(`트럭|레벨|구매 비용`,vn.slice(0,4).map((e,t)=>[t+1+`호`,e.level,e.cost?H(e.cost):t===1?`차고 리모델링`:`기본 지급`]))+Y(`등급|레벨|업그레이드|적재량|연속 운송|주행 속도|정비`,Sn.map((e,t)=>[`★`.repeat(t+1),e.level,e.cost?H(e.cost):`기본`,e.capacity+`묶음`,e.limit+`회`,e.speed+`% · 초당 `+(xn*e.speed/100).toLocaleString(`ko-KR`,{maximumFractionDigits:4}),e.service+`초`])))+J(`드론 기지`,`<p>Lv.${Xn.level}부터 ${G(`lab`,`드론 물류 연구`)}를 완료하면 정비소에 빈자리가 있어도 다른 부지에 드론 기지를 지을 수 있습니다. 도로와 떨어진 빈 땅에도 지을 수 있고, 방향을 바꿀 때도 도로가 필요하지 않습니다. 건설비는 ${H(_n.cost)}, 공사 시간은 ${U(_n.duration)}입니다. 새 땅을 사면 토지 비용이 별도로 듭니다. 직접 완공하면 첫 드론 한 대를 받습니다. 기지에는 총 ${vn.length-4}대를 배치할 수 있습니다.</p>
      <p><b>드론 우선 운송</b> · 3성 이상 공장에서 3성 이상 창고로 완성품을 수거합니다. 3성 이상 창고에서는 마켓·철도·공항으로 납품합니다. 공장에서 바로 보내는 직송은 트럭이 맡습니다. 드론이 비행 중이거나 충전 중이어서 배정할 수 없을 때도 트럭을 이용합니다.</p>
      <p>창고 옥상에는 3단계에 첫 드론 입구가 열리고 5·7·9단계에 하나씩 늘어납니다. 최대 네 대가 동시에 짐을 싣고 내릴 수 있습니다. 입고와 출고가 빈 입구를 함께 쓰고, 같은 입구나 같은 배송지에 도착할 때는 6초 간격을 둡니다. 지상 트럭의 입출고는 독립적으로 진행됩니다.</p>
      <p>기지의 드론마다 전용 출입구가 있습니다. 운송을 마치면 자기 자리의 D 표시가 열리고 드론이 기지 안으로 내려갑니다. 충전당 운송 횟수를 다 쓰면 자동으로 충전합니다. 지붕 앞의 녹색 표시로 충전 상태를 확인하세요. 비행과 충전을 마친 드론을 선택해 기체별로 승급할 수 있습니다.</p>
      <p>예전 저장의 제2 정비소와 건설 중인 부지는 드론 기지로 이어지며 연구비를 내지 않아도 됩니다. 보유한 차량은 등급과 자리를 유지하며 드론으로 전환됩니다. 운송이나 정비 중인 트럭은 기존 작업을 마치고 전환됩니다.</p>`+Y(`드론|레벨|구매 비용`,vn.slice(4).map((e,t)=>[t+1+`호`,e.level,e.cost?H(e.cost):`완공 시 지급`]))+Y(`등급|레벨|승급 비용|속도 배율|충전 시간`,En.map((e,t)=>[`★`.repeat(t+1),e.level,e.cost?H(e.cost):`기본`,e.speed+`%`,e.service+`초`])))+J(`기체 등급과 드론 연구`,`<p>기체를 승급하면 그 드론의 성능이 오릅니다. ${G(`lab`,`드론 성능 연구`)}는 모든 드론에 적용됩니다. 아래는 같은 등급에서 <b>연구 전 → 세 분야 모두 ${ps}단계 완료</b>를 비교한 값입니다.</p>
      <p>수평 비행 속도는 1성 드론의 연구 단계별 속도에 기체의 속도 배율을 곱해 계산합니다. 화면의 100%는 속도 연구를 마친 1성 기체의 속도(초당 ${hs(0,ps)})입니다. 이착륙과 상하차 시간은 따로 걸립니다.</p>
      <p>연구 효과는 다음 배차부터 적용됩니다. 비행 중인 기체는 복귀까지 출발할 때의 성능을 유지합니다.</p>`+Y(`기체|수평 속도(초당)|속도 표시|적재량|완충당 운송`,En.map((e,t)=>{let n=ms(t,0),r=ms(t,ps);return[`★`.repeat(t+1),hs(t,0)+` → `+hs(t,ps),n.speed+`% → `+r.speed+`%`,n.capacity+` → `+r.capacity+`묶음`,n.limit+` → `+r.limit+`회`]})))+J(`업그레이드 자재 보관`,`<p>건설 재료 상자는 내 정보의 인벤토리에서 열고, 나온 자재는 창고에서 확인합니다. 상자 자체는 용량에 포함되지 않습니다. 건설 자재는 창고의 제품 목록 앞에 종류별로 한 칸씩 쌓입니다. 철골 20개와 목재 5개를 보유해도 두 칸만 사용합니다. 마지막 한 개를 업그레이드에 쓰면 그 칸이 비고, 자재는 버리기 목록에 표시되지 않습니다. 창고가 가득 찬 상태에서도 미션과 VIP 보상은 보존됩니다. 창고의 남은 공간은 실제 보관량과 수거가 접수된 입고 예정량을 빼서 계산합니다. 생산 대기열에 이미 투입한 재료는 다시 차감하지 않습니다. 여러 공장에서 동시에 자동 수거를 요청하면 입고 예정량부터 확인하세요. 빈칸이 생기면 다시 수거할 수 있습니다.</p>`)+J(`창고 업그레이드`,`<p>기본 ${y.capacities[0]}칸에서 첫 확장 후 ${y.capacities[1]}칸, 최종 ${y.capacities.at(-1)}칸까지 늘어납니다. 창고 한 동을 ${y.capacities.length}단계까지 증축합니다. 자재가 부족할 때 ‘자재 보충 후 착공’을 누르면 부족분만 일반 개당 보석 1개, 고급 개당 5개로 충당하고 기존 캐시 비용으로 공사를 시작합니다. 보충한 자재는 즉시 투입되며 공사 시간은 유지됩니다. 아카렌가 창고를 처음 건설하면 공용 보관 용량이 ${p.akarenga.storageSlots}칸 늘어납니다. 사그라다 파밀리아의 창고 효과가 사라져 한도를 넘은 경우에도 기존 재고와 수거 예약은 유지됩니다. 빈자리가 생기면 새 제품을 받을 수 있습니다. 남쪽은 출하 전용, 동쪽은 입고 전용입니다. 주황색 문에서 마켓과 화물 시설로 보낼 물건을 싣고, 청록색 문에서 공장 제품을 내립니다. 모든 트럭은 지상에서 후진해 정차합니다. 공장에서 실은 만큼 대기 중인 상자가 줄어들고, 창고에 내린 상자는 컨베이어를 따라 안으로 들어갑니다. 화물이 많으면 최대 여섯 상자로 묶어서 보여 줍니다.</p><p>창고 현황과 업그레이드 전후에는 주황색 위 화살표가 출하구, 청록색 아래 화살표가 입고구를 뜻합니다. 상자는 보관 용량입니다. 6×6 부지의 두 면 중앙에 문이 하나씩 열립니다. 짝수 단계에는 입고구, 홀수 단계에는 출하구를 하나씩 붙여 9단계에 각각 5곳이 됩니다.</p><p>마지막 두 단계는 레벨 ${y.levels.slice(-2).join(` · `)}에 열립니다. 입출고 문은 각각 5곳을 유지합니다. 이전 버전의 추가 창고에 투자한 캐시와 자재는 한 번 돌려받고 부지는 다시 쓸 수 있습니다. 기존 재고와 운송 중인 물품은 유지됩니다. 팩토리 패스 프리미엄 기간에는 30칸을 더 쓸 수 있습니다. 만료 후 용량을 초과하면 재고를 소진해 자리를 비워야 새 제품을 입고할 수 있습니다. 배차는 보유 차량 수와 운행 상황에 따라 달라집니다. 서로 다른 문에서 동시에 짐을 싣거나 내릴 수 있습니다. 진입로와 출차 경로가 겹치면 차량 간격을 확보한 뒤 출발합니다.</p><p> 아래 수치는 미션으로 받는 4칸을 제외한 기본 용량입니다.</p>`+Y(`해금|자재|비용|공사 시간|용량|증가량|입고구|출하구|드론 입구|완공 보상`,y.costs.map((e,t)=>{let n=new fo({stage:t}),r=n.expansion;return[B(`store`+(t+1),r.level),Fo(r.parts),H(r.cost),U(r.duration),r.capacity,`+`+(r.capacity-n.cap),pe(t+1).inbound,pe(t+1).outbound,fe(t+1),(t+1)*it.warehouseUpgrade+` XP`]})))}function _s(){return J(`첫 연구`,`<div class="hero"><div><strong>${B(`lab1`)} · ${H(In.price)}</strong><p>마켓 뒤의 창문 없는 시험동을 연구소로 리모델링합니다. 미션과 착공 비용을 갖추면 대학에서 교수를 만납니다. 리모델링을 누르면 ${In.duration}초 동안 공사가 진행됩니다. 업그레이드마다 연구 속도가 15%p씩 올라가며 공사 중에도 기존 연구를 계속합니다. 리모델링 중 연구가 필요한 제품을 선택하면 공사 현장으로 안내합니다. 업종과 공장을 선택하면 그곳에서 만들 제품을 연구할 수 있습니다. 필요한 제품부터 골라 연구하세요. 다른 제품을 먼저 연구할 필요가 없습니다. 제품 하나를 완료하면 그 제작법만 얻습니다. 생산 레벨보다 최대 4레벨 먼저 연구를 시작할 수 있습니다.</p></div>${W(`b17`,154)}</div><p>한 과제부터 시작합니다. 연구소를 2성으로 올리고 교수가 추천한 ${G(`story/15J`,`준`)}이 합류하면 두 과제를 동시에 진행할 수 있습니다. 시작할 때 연구비를 냅니다. 각 칸에서 시간을 단축하거나 <b>연구 완료</b>를 눌러 효과와 경험치를 받으세요. 오프라인에서 끝난 과제도 직접 완료해야 해당 칸이 비어 다음 연구를 할 수 있습니다.</p>`)+J(`연구소 업그레이드`,Y(`등급|해금|비용|필요 자재|공사 시간|등급 효과|연구 랜드마크 모두 준공`,Ln.map((e,t)=>[t+1+`성`,B(`lab`+(t+1),e.level),H(e.price),Fo(e.parts??[]),U(e.duration),`+`+t*15+`%`,`+`+(t*15+Go(`researchPercent`))+`%`])))+J(`애플파크와 연구 속도`,`<p>연구소를 완공하면 보유 공장과 남은 자금으로 시작할 수 있는 첫 연구를 안내합니다. 연구소를 열고 표시된 항목을 선택해 연구를 시작하세요. 이미 연구를 시작했다면 다시 진행할 필요가 없습니다.</p><p>Lv.${p.applePark.level}부터 건설 → 랜드마크에서 ${G(`skyline`,`애플파크`)}를 지을 수 있습니다. 공사가 끝나면 직접 준공하세요. 연구 속도가 기본 속도의 ${p.applePark.researchPercent}%만큼 더 올라갑니다. 페트로나스 트윈 타워는 +${p.petronas.researchPercent}%p를 더합니다. 두 곳을 모두 준공하면 랜드마크 효과는 총 +${Go(`researchPercent`)}%p입니다. 연구소 등급 효과와 합산하며 진행 중인 과제의 남은 작업과 오프라인 연구에도 적용됩니다.</p>`)+J(`공공시설 연구와 투자`,`<p>첫 탭에서 드론 기지, 발전 시설 또는 용수 시설을 선택합니다. 발전·용수 시설은 첫 단계에 투자만 하면 됩니다. 다음 단계부터 앞 시설을 준공하고 연구를 마친 뒤 추가 투자합니다. 이미 착공한 시설의 투자와 연구는 그대로 인정합니다.</p>`+Y(`시설|등급|추가 설비|연구 레벨|연구비|기본 시간|추가 공사비`,Qn.map(e=>{let t=Nn(e.utility),n=t.steps[e.rank-1];return[V.t(t.key),e.rank+`성`,n.id===t.hub?`용량 확장`:V.utility(n.id),`Lv.`+e.level,H(e.cost),U(e.seconds),H(n.cost)]}))+`<p>공사에 필요한 레벨과 자재, 확장 부지 비용은 `+G(`build`,`시설별 투자 표`)+`에서 확인하세요.</p>`)+J(`공장 특화`,`<p>해당 공장을 한 동 이상 준공하면 특화를 연구할 수 있습니다. 같은 종류의 모든 공장에 생산 속도 +2%p가 적용됩니다. 새 공장은 준공할 때부터 적용되며 증축 중에는 기존 효과를 유지합니다. 전체 공장 생산 효율 연구는 종료했습니다. 이전에 받은 효과와 연구비를 지불한 과제는 유지됩니다.</p>`)+J(`드론 물류 연구`,`<p>공공시설 탭에서 ‘${V.t(`droneStudy`)}’를 연구하세요. 시간이 끝난 뒤 ‘연구 완료’를 누르면 ${G(`storage`,`드론 기지`)} 건설과 ‘${V.t(`droneTuning`)}’ 연구가 함께 열립니다. 연구소와 애플파크의 속도 보너스도 적용됩니다.</p>`+Y(`회사|연구소|연구비|기본 시간|연구 효과`,[[`Lv.`+Xn.level,Xn.stage+`성`,H(Xn.cost),U(Xn.seconds),V.t(`droneStudyEffect`)]]))+J(`드론 성능 연구`,`<p>드론 기지를 짓기 전에도 연구할 수 있습니다. 속도, 적재량, 배터리는 각각 1단계부터 순서대로 연구하세요. 두 연구 칸이 열려 있으면 서로 다른 분야를 함께 진행할 수 있습니다.</p>
      <p>1성 드론의 수평 비행 속도는 연구 전부터 마지막 단계까지 초당 ${Array.from({length:ps+1},(e,t)=>hs(0,t)).join(` → `)} 순으로 올라갑니다. 속도 연구를 모두 마치면 같은 등급에서 연구 전보다 두 배 빨라집니다. 적재량과 배터리는 기체 기본값에 더하는 <b>누적 효과</b>입니다. 배터리를 연구하면 한 번 완충하고 운송할 수 있는 횟수가 늘어납니다. ${G(`storage`,`기체 등급별 성능`)}에서 승급과 연구를 함께 적용한 수치를 확인하세요.</p>`+Y(`과제|회사|연구소|연구비|기본 시간|완료 효과`,tr.map(e=>{let t=ms(0,0),n=ms(0,e.rank),[r,i]={speed:[`비행 속도`,`초당 `+hs(0,e.rank)+` (`+n.speed+`%)`],capacity:[`적재량`,`+`+(n.capacity-t.capacity)+`묶음`],limit:[`배터리`,`완충당 +`+(n.limit-t.limit)+`회`]}[e.droneStat];return[r+` `+e.rank+`단계`,`Lv.`+e.level,e.stage+`성`,H(e.cost),U(e.seconds),i]})))+J(`공장별 과제`,`<p>기본 시간은 게임 시간 기준입니다. 연구 시작 레벨과 실제 제작에 필요한 레벨·공장 등급을 구분해 확인하세요. 업데이트 전에 비용을 낸 과제는 남은 작업량과 보상을 유지합니다.</p>`)+he.map(e=>J(V.t(e.key),Y(`공장|과제|연구 시작|비용|기본 시간|제작 조건 또는 효과`,e.families.flatMap(e=>Yn(e).map(t=>[q(e),t.specialty?`생산 특화`:K(t.recipe),`Lv.`+t.level,H(t.cost),U(t.seconds),t.specialty?`속도 +`+t.pace+`%p`:`Lv.`+t.recipes[0].level+` · ★`+t.recipes[0].tier]))))).join(``)}function vs(){return J(`회사명 등록`,`<p>본사 설립 시 회사명을 확인합니다. 게스트도 이름을 등록할 수 있습니다. 영문 대소문자와 연속된 공백은 구분하지 않습니다. 오프라인에서는 임시 이름으로 시작하고, 연결되면 자동으로 확인합니다. 새로 입력한 이름이 중복되면 무료로 바꿀 수 있습니다. 안드로이드에서 기존 게스트 회사를 다시 열 때 이름 소유자를 확인할 수 없으면 기기에 저장된 이름과 진행도를 유지하고 등록 확인을 보류합니다. 창을 닫았다면 내 정보 → 회사명 변경에서 다시 열 수 있습니다.</p>`)+J(`본사 설립`,`<p>${B(`hq`)}에 들어가면 보유한 빈 땅의 건설 목록에서 본사를 선택합니다. 본사는 5×5칸을 사용하며 증축해도 부지 크기는 유지됩니다. 전자부품 공장 건설 전 가이드 미션에서 누적 매출 ${H(Oo.target)}을 달성하고 보상을 받으면 설립 자금 ${H(Oo.cash)}가 지급됩니다. 회사 이름을 정하고 ${H(w.price)}로 착공합니다. 공사 시간은 ${w.duration}초입니다. 보유한 땅으로 이전하면 무료이며, 새 땅을 매입하면서 이전하면 땅값에 ${H(Math.ceil(w.price/10))}가 추가됩니다. 다른 공장과 마찬가지로 가림벽이 올라가고, 공사가 끝난 뒤 현장의 완공 버튼을 눌러 문을 엽니다. 대표인 나는 본사가 문을 열 때 합류합니다.</p>`)+J(`회사 현황`,`<p>본사에서 회사 현황, 직원 관리, 채용을 전환합니다.</p><h3>운송대 가동률</h3><p>현재 가동률은 보유한 트럭과 드론 중 운행 중인 비율입니다. 출발 대기와 상하차, 복귀도 운행으로 집계합니다. 정비 중인 트럭과 충전 중인 드론도 보유 대수에 포함합니다. 배차 가능은 지금 새 주문을 맡을 수 있는 대수입니다. 트럭은 복귀 출발 전에 다시 배차할 수 있어 두 수치에 모두 잡힐 수 있습니다. 정비소에서 트럭과 드론 기지의 현황을 확인할 수 있습니다.</p><h3>대표 아바타</h3><p>회사 이름을 정할 때 남성 얼굴 8종 또는 여성 얼굴 8종을 고르고 머리 4종, 피부색과 머리색, 눈동자 색을 각각 5종씩 조합합니다. 총 8,000개 조합으로 각 얼굴의 기본 피부색에서 밝기와 색조를 조절할 수 있습니다. 주사위를 누르면 선택한 성별 안에서 무작위 조합을 미리 볼 수 있습니다. 본사 → 회사 현황에서 얼굴의 연필을 누르면 다시 꾸밀 수 있습니다. 처음 만들 때는 무료이고, 변경한 모습을 저장할 때마다 보석 5개를 사용합니다. 미리 보기와 취소는 무료입니다. 저장하면 왼쪽 위의 프로필과 직원 목록, 공장 관리자, 랭킹에 반영됩니다. 기존 회사에는 기본 얼굴을 제공합니다.</p><h3>회사 국기와 랭킹</h3><p>본사에서 회사 이름을 정할 때 국기를 누르면 250개 국가·지역 중 하나를 고를 수 있습니다. 처음에는 GeoJS에서 접속 IP에 해당하는 국가 코드만 받아 국기를 추천합니다. 조회할 수 없으면 기기 지역 또는 게임 언어를 사용합니다. 게임에는 선택한 코드만 저장합니다. 본사 → 회사 현황 → 대표 사진의 연필에서 국기만 바꿀 때는 무료입니다.</p><p>회사 이름을 확정하면 지도 오른쪽의 트로피로 순위표를 엽니다. 한국어·영어·일본어·중국어 간체 이름의 가상 회사 각 25곳과 참여한 회사를 회사 가치순으로 정렬합니다. 게스트도 내 기기에서 내 순위를 확인할 수 있습니다. Google 계정을 연결하고 랭킹 참여를 누르면 회사 이름, 국기, 아바타, 레벨과 회사 가치가 공개됩니다. 연결이 끊기면 내 회사와 가상 회사의 점수로 순위를 계산합니다.</p><p>가상 회사 기준 100위는 $4,180입니다. 초반 약 30분 플레이로 진입할 수 있도록 설계했으며, 실제 진입선은 참여 회사에 따라 달라집니다. 같은 평가액은 공동 순위이며 금액은 천(K), 백만(M), 십억(B) 단위로 줄여 표시합니다. 상위 세 회사는 시상대에, 이후 100번째 회사까지는 목록에 표시합니다. 내 회사는 100위 밖이어도 아래에 고정됩니다.</p><p> 회사 가치는 현금과 부지·시설·차량, 제품·재료의 가치를 더한 게임 내 평가액입니다. 창업 자금 $1,000 대비 변화액과 변동률, 누적 매출과 납품 완료 건수를 함께 표시합니다.</p><p>부지와 시설, 차량은 현재 건설·구매·업그레이드 가격을 기준으로 공사 중인 자산도 포함합니다. 무료 지급분에는 가격을 붙이지 않습니다. 완성품과 운송 중인 물품은 기본 판매가로, 생산 중이거나 예약한 제품은 투입 재료와 제작비로 계산합니다. 새 물류 시설은 현장에 보낸 제품의 기본 판매가와 실제 개통비를 합산합니다. 개편 전 이미 개통했거나 공사비를 낸 노선은 종전 평가액을 유지합니다. 보석과 확장 자재에는 달러 가치를 매기지 않습니다.</p><p>처음에는 게임 시간 30초마다 기록하고, 오래 플레이하면 기록 간격을 늘려 창업부터 현재까지 한눈에 보여 줍니다. 업데이트 전 기록이 없는 구간은 점선으로 표시합니다.</p>`)+J(`본사 업그레이드`,Vo({model:w.model,steps:Dr.map(({stage:e})=>({rank:e}))})+`<p>본사 설립 시 직원 정원은 ${Dr[0].seats}명입니다. 증축 공사가 끝난 건물을 터치할 때마다 정원이 ${Dr.slice(1).map(e=>e.seats+`명`).join(` → `)}으로 늘어납니다. 대표는 정원에서 제외됩니다. 본사 업그레이드에서 ‘자재 보충 후 착공’을 누르면 부족한 일반 자재는 개당 보석 1개, 고급 자재는 5개로 보충하고 캐시를 지불합니다. 기존 레벨 조건과 공사 시간은 유지됩니다. 공사 중에도 기존 정원까지 채용할 수 있고 관리자는 계속 일합니다.</p><p>기존 회사에도 완공한 본사 등급에 맞춰 새 정원을 적용합니다. 본사 등급이 기록되지 않은 저장은 당시 정원으로 등급을 복원합니다.</p>`+Y(`등급|해금|직원 정원|비용|자재|공사 시간`,Dr.map(e=>[e.stage+`성`,e.stage===1?B(`hq`):`Lv.`+e.level,e.seats+`명`,H(e.cost),Fo(e.parts),U(e.duration)])))+J(`직원 관리`,`<p>대표는 SSS급 관리자로, 정원을 쓰지 않으며 해고할 수 없습니다. 가이드 미션에서 대표를 선택하고 공장을 누르면 생산 속도가 ${Br[8].value}% 올라갑니다. 해당 공장에서 모두 수거 옆에 있는 상자와 두 화살표 버튼을 켜면 미션을 완료합니다. 공장에 빈자리가 있으면 기존 관리자와 함께 일할 수 있습니다. 공장별 관리자는 대표를 포함해 1~4성에 1명, 5성에 최대 2명입니다. 공장 창 왼쪽 위와 본사 배치 화면에 관리자 두 자리가 보입니다. 본사 설립 후 공장에서 초상화나 빈자리의 +를 누르면 대기 중이거나 다른 공장에 배치된 관리자를 선택할 수 있습니다. 다른 공장의 관리자는 빈자리로 이동하며 기존 관리자가 있으면 서로 자리를 바꿉니다. 대기 중인 직원과 교체하면 기존 관리자는 대기합니다. 현재 직원의 배치를 해제할 수도 있습니다. 목록이 비어 있어도 직원 관리로 이동할 수 있습니다. 두 번째 자리의 ★5 잠금은 5성 준공 시 열립니다.</p><p>5성 공장에 관리자를 2명 배치하면 해당 공장에서 제품별 자동 재고 목표를 설정할 수 있습니다. 대표도 한 명으로 셉니다. 자동 생산을 설정한 공장은 지도에서 생산품 옆에 순환 화살표와 톱니바퀴 아이콘이 표시됩니다. 관리자가 빠지면 목표는 유지되고 표시는 사라집니다. 자동 수거는 공장마다 따로 설정합니다. 대표나 채용한 관리자가 한 명 이상 있어야 합니다. 생산 예약을 모두 마치거나 완성품 칸이 꽉 차면 수거 트럭을 부릅니다. 설정을 끄거나 마지막 관리자가 떠나도 이미 요청한 수거는 계속됩니다.</p><p>직원을 선택하고 원하는 근무지를 눌러 직접 배치할 수 있습니다. 직원 관리 오른쪽 위의 자동 배치를 누르면 기존 배치를 유지하면서 빈자리를 채웁니다. 특화 효과가 큰 공장에 우선 배치합니다.</p>`)+J(`채용과 해고`,`<p>첫 채용에서는 샘과 면접을 한 뒤 공고비와 고용비 없이 직접 채용합니다. 샘은 제작비를 ${T(1,1).value}% 줄이는 A급 관리자입니다. 직원 관리에서 대표가 없는 공장에 배치하고 그 공장의 자동 수거를 켭니다. 빈자리가 없으면 대기합니다.</p><p>이후 첫 공고는 무료입니다. 게임 시간 ${w.postInterval/3600}시간마다 지원자가 바뀌면 알림이 뜨고 본사와 채용 탭에 표시됩니다. 보석 ${w.posting}개로 즉시 갱신하면 그때부터 다시 한 시간을 셉니다. 샘과 일반·교체 채용에 성공하면 채용 완료 창에서 얼굴, 등급과 능력을 확인합니다. 두 번째 관리자 채용 시 자동 재고의 사용 조건도 안내합니다. 채용한 지원자는 다음 갱신까지 채용 완료로 표시됩니다. 기본 지원자는 ${w.applicants}명입니다. ${G(`skyline`,`엠파이어 스테이트 빌딩`)}을 건설하면 다음 공고와 재공고부터 <b>${w.applicants+p.empire.applicants}명</b>이 지원합니다. 현재 면접 중인 후보와 직원 정원, 공고비, 등급별 확률은 그대로입니다. 이전에 실버 피크로 얻은 같은 효과와는 중복되지 않습니다.</p><p>대표를 제외한 관리자는 100명입니다. 본사 모집 공고에는 관리자만 지원합니다.</p><p>다시 공고하면 기존 후보가 교체됩니다. 원하는 사람의 채용비를 별도로 냅니다. 정원이 차도 공고를 낼 수 있습니다. 지원자 카드에서 교체 채용을 누르고 해고할 직원을 선택하세요. 해고비와 채용비를 합한 금액을 확인하고 교체하면 새 직원이 대기 상태로 들어옵니다. 대표는 교체 대상에서 제외됩니다. 직원 관리에서 직원을 선택하고 해고 비용을 확인하세요. 비용은 채용비의 25%를 달러 단위로 올림합니다.</p><p>같은 사람도 공고마다 B부터 SSS까지 새로 등급을 뽑습니다. 같은 등급의 기본 효과는 최대 2%p 차이가 납니다. 채용하면 등급과 효과가 고정됩니다. 등급이 기록되지 않은 이전 직원은 B등급으로 적용합니다. 대표는 등급 추첨에서 제외됩니다.</p>`+Y(`등급|지원자 1명당 확률|고용비|해고비`,Vr.map((e,t)=>[e.name,Ur(e),H(e.cost),H(Wr(t))]))+`<p>직원 관리에서 이름 아래 별이 붙은 공장은 그 직원의 특화 공장입니다. 직원 선택 시 기본 효과와 특화 공장에 배치했을 때의 효과를 볼 수 있습니다. ‘모든 공장’은 어디에 배치해도 효과가 같습니다. 기존 12개 공장에 한 명씩, 관리자 100명 중 12명에게 특화 자질이 있습니다. 이들이 SS 또는 SSS로 등장해야 특화가 열립니다. 특화 공장에 배치하면 SS는 기본 수치에 2%p, SSS는 4%p가 더해집니다. 대표를 포함한 모든 관리자는 자동 수거를 사용할 수 있습니다. 기존 직원도 같은 등급과 개인차에 따라 새 생산 속도를 적용합니다. 이미 생산을 시작한 제품의 판매·수거 보너스는 유지됩니다.</p><p>생산 속도는 높은 등급일수록 차이가 커지며, 이전 등급의 최고치보다 다음 등급의 최저치가 높습니다. 나머지 효과는 등급마다 2%p씩 높아집니다. 아래 직원 명단은 지민을 제외하고 B등급 최솟값 기준입니다. 레벨 10 달성 패키지 전용 관리자 지민은 SSS 등급으로 모든 공장에서 생산 속도 보너스가 `+as()+`입니다. 같은 효과는 합산합니다. 전문 분야가 맞으면 특화 수치가 적용됩니다. 관리자는 전기와 물 사용량을 바꾸지 않습니다. 기존 전력 절감 능력은 제작비 절감으로 바뀌었습니다. 생산 속도는 배치 즉시, 제작비는 예약할 때, 판매가와 수거 경험치 효과는 생산을 시작할 때 결정됩니다.</p>`+Y(`관리자 등급|생산 속도|수거 경험치 · 제작비 · 판매가|공장 특화 추가치`,Vr.map((e,t)=>[e.name,T(24,t).value+`~`+T(24,t,2).value+`%`,T(1,t).value+`~`+T(1,t,2).value+`%`,t<3?`—`:`+`+(T(4,t).special-T(4,t).value)+`%p`]))+`<details><summary>관리자 100명</summary>`+Y(`직원|기본 효과|특화 효과`,Br.flatMap(({skill:e},t)=>{if(t===8)return[];let{family:n,special:r}=T(t,3),i=e===`thrift`?`−`:`+`;return[[V.t(`hq`+t)+(t===0?` (SSS)`:``),V.t(e)+` `+i+T(t,t===0?4:0).value+`%`,r?q(n)+` `+i+r+`% (SS) / `+i+T(t,4).special+`% (SSS)`:`—`]]}))+`</details>`)}var ys=[{id:`01`,title:V.t(`saleSign`),icon:`b0`,teaser:`공장을 팔러 온 날, 로지가 전선을 찾는다.`,scenes:[[`맡겨 둔 열쇠`,`늦은 오후, 불 꺼진 마켓 앞. 로지가 카운터 뒤에 걸린 공장 열쇠를 건넨다.`,[[`00.0`,`내레이션`],[`00.1`,`로지`],[`00.2`,`나`],[`00.3`,`로지`],[`00.4`,`로지`],[`00.5`,`나`]]],[`전선 뽑는 기계`,`벤과 창고를 뒤져 봤지만 전선은 없다. 벤이 구석에 남은 기계를 가리킨다.`,[[`01.0`,`나`],[`01.1`,`벤`],[`01.2`,`나`],[`01.3`,`벤`],[`01.4`,`속마음`]]],[`저 간판부터`,`작업장을 고치고 전선 기계를 다시 돌릴 준비를 마쳤다. 로지가 공장에 찾아온다.`,[[`02.3`,`로지`],[`02.4`,`나`],[`02.5`,`로지`]]],[`OPEN`,`전선 한 롤이 완성되면 카메라가 첫 납품 트럭을 따라 로지 전기상회로 이동한다. 첫 매출은 ${H(gt(g.A1.price))}. 마켓 간판에 왼쪽부터 불이 들어온다.`,[[`03.1`,`벤`],[`03.2`,`로지`]]],[`지나가던 손님`,`로지가 가리킨 흰 밴이 마켓으로 들어와 주차한다. 약 2.5초 동안 진입과 정지를 보여 준 뒤 에블린의 대사로 이어진다.`,[[`04.1`,`에블린`],[`04.2`,`나`],[`04.3`,`에블린`],[`04.4`,`로지`]]],[`내일도 문을 열 사람`,`USB 단자를 받은 에블린이 영수증을 챙긴다. 처음 열쇠를 받았던 카운터 앞이다.`,[[`05.1`,`에블린`],[`05.2`,`나`],[`05.3`,`로지`],[`05.4`,`나`]]]],variants:[[`에블린이 다른 품목이나 수량을 주문할 때`,`에블린`,`Other`],[`다른 손님에게 먼저 납품했을 때`,`손님`,`Return`]]},{id:`02`,title:V.t(`storyWarehouse`),icon:`box`,teaser:`벤 씨, 전선 네 롤은 문 앞에 쌓아 두죠. 거기만 비었네요.`,scenes:[[V.t(`storyWarehouse`),`USB 단자를 납품한 뒤 전선 네 롤 주문이 들어온다.`,[[`05A.1`,`나`],[`05A.2`,`벤`],[`05A.3`,`나`]]]],variants:[[`새 주문을 받기 전에 창고부터 고칠 때`,`나`,`05A.1early`]]},{id:`03`,title:V.t(`storyGarage`),icon:`truck`,teaser:`시동이 걸리지 않는다. 벤이 소리를 흉내 내 보란다.`,scenes:[[`무슨 소리가 나요?`,`창고를 고친 뒤, 운송을 마치고 돌아온 트럭이 멈춰 섰다. 벤에게 전화를 건다.`,[[`05C.1`,`나`],[`05C.2`,`벤`],[`05C.3`,`나`],[`05C.4`,`벤`],[`05C.5`,`나`],[`05C.6`,`벤`],[`05C.7`,`나`],[`05C.8`,`벤`]]],[`다음에 전화하실 땐`,`길 건너 낡은 차고의 리모델링이 끝났다. 벤이 정비를 마치고 돌아온다.`,[[`05D.1`,`벤`],[`05D.2`,`나`],[`05D.3`,`벤`],[`05D.4`,`나`],[`05D.5`,`벤`]]]]}],bs={"SA.1":`Lv.`+p.akarenga.level+`에 벤이 창고 통로까지 밀려온 상자를 발견한다. 두 사람은 철도 남쪽의 빨간 벽돌 건물을 창고로 쓰는 방법을 의논한다.`,"SA.4":`아카렌가 창고를 준공해 공용 창고가 `+p.akarenga.storageSlots+`칸 늘었다. 벤이 오랜만에 통로를 걸어서 지나간다.`,"SL.1":`Lv.`+p.resort.level+`에 로지가 바이어가 남긴 커피를 보여 준다. 대표는 바닷가에 쉬어 갈 곳을 제안한다.`,"SL.4":`소네바 자니를 준공하면 새로 찾아오는 일반·VIP 바이어의 체류 시간이 `+p.resort.stayExtension+`% 늘어난다. 오늘은 커피 한 잔을 더 주문한 손님이 있다.`,"ST.1":`Lv.`+p.tradeCenter.level+`에 에블린이 새 바이어를 데리고 왔다. 마켓에는 빈 의자가 하나도 없다.`,"ST.4":`월드 트레이드 센터를 준공하면 바이어 자리가 `+p.tradeCenter.buyerSlots+`칸 늘어난다. 새 손님은 자리에 앉기도 전에 주문서를 내민다.`,"SH.1":`Lv.`+p.hotel.level+`에 베르사유 궁전을 소개한다. 로지와 대표가 정원 분수 앞을 약속 장소로 정한다.`,"SH.4":`베르사유 궁전을 준공하면 마켓에 바이어 자리가 `+p.hotel.buyerSlots+`칸 늘어난다. 분수를 구경하러 온 동료가 주문서를 한 장 더 찾는다.`,"SW.1":`Lv.`+p.wheel.level+`에 열리는 첫 서브미션. 마켓을 찾지 못한 바이어 이야기를 듣고 건설 메뉴의 랜드마크 탭을 살펴본다. 돈이 부족해도 메인 미션을 계속할 수 있다.`,"SW.5":`런던아이를 직접 준공했다. 다음 바이어의 방문 대기가 `+p.wheel.waitReduction+`% 줄어든다.`,"06.1":`전선 네 롤 정산과 차고 수리 후 미션 1-7에 진입하면 에블린이 USB 단자 1개와 멀티탭 2개를 주문한다. 벤에게 전화하는 06P까지 일곱 컷을 마치거나 스킵하면 전기용품 공장 부지를 안내한다. 재방문 주문 정산과 레벨 5 달성 후 바이어 자리가 두 개로 늘어난다.`,"06A.1":`미션 1-10에서 부품 7개 수거와 착공 준비를 마치면 대화와 첫 업그레이드 확인창이 이어진다.`,"07.1":`미션 2-8에서 자재와 비용을 갖추면 벤과 창고 확장을 계획한다. 첫 확장으로 기본 보관 공간은 36칸에서 53칸(미션 보상 포함 40칸에서 57칸)으로, 입고구는 한 곳에서 두 곳으로 늘어난다.`,"08.1":`미션 1-15에서 본사 부지와 설립비를 준비하면 로지와 이야기한다. 이미 선택한 부지는 그대로 유지한다.`,"09.1":`본사에서 샘과 네 마디를 나눈다. 무료 채용을 확정하면 샘이 배치할 공장을 묻는다. 한국어·영어 음성을 지원한다.`,"10.1":`미션 `+R(L(`grid1`))+`에서 센서 공장을 짓기 전에 벤과 발전 시설 투자를 준비한다. 벤의 첫 대사는 한국어와 영어로 전체 음성이 재생된다.`,"11.1":`미션 `+R(L(`lab1`))+`에서 착공 비용을 갖추면 이웃 도시의 교수가 마켓 뒤 시험동을 소개한다.`,"12.1":B(`route0`)+`에 진입하고 발전 시설과 여유 전력 `+D[0].demand[0]+` 이상을 확보하면 시작한다. 대화가 끝나면 철도 건설 자재를 납품할 수 있다.`,"12.7":`철도를 개통했다.`,"12.9":`첫 철도 납품을 마쳤다.`,"14.1":B(`route1`)+`에서 항만 건설을 준비한다. 개통 조건이 부족하면 필요한 시설을 먼저 안내한다.`,"15J.1":`연구소를 2성으로 올리면 교수가 준을 추천한다. 준이 합류한 뒤 두 가지 과제를 동시에 연구할 수 있다.`,"14.6":`개항한 부두에서 마르코 선장과 자수정섬 항로를 확인한다.`,"14.9":`항구로 돌아온 첫 화물을 받는다.`,"16.1":`미션 `+R(Ea(`I1`))+`에서 전자설계실을 찾아 `+g.I1.ko+` 생산을 준비한다. 연구가 필요하면 해당 과제를 먼저 안내한다.`,"17.1":B(`route2`)+`에서 공항 건설을 준비한다. 에블린이 PC와 모니터의 배송 일정을 묻고 샘이 공항 부지를 보러 가자고 제안한다. 한국어와 영어 음성을 지원한다. 개통 조건이 부족하면 필요한 시설을 먼저 안내한다.`,"17.5":`공항을 개통했다.`,"18.1":`미션 `+R(Ea(`L8`))+`에서 정밀검사실을 찾아 `+g.L8.ko+` 생산을 준비한다. 연구가 필요하면 해당 과제를 먼저 안내한다.`,"19.1":`무인 생산 셀 최종 납품을 마쳤다. 마켓에서 로지가 연락해 온다.`};for(let e of za){let t=Ra.filter(t=>t.episode===e);ys.push({id:e,title:V.t(Ba(e)),icon:`book`,teaser:bs[t[0].id],scenes:t.map(e=>[e.id,bs[e.id],e.lines.map(([e,t])=>[e,V.t(`story`+t)])])})}for(let{id:e,kind:t,speakers:n}of Ka){let r=V.t(p[t].name);ys.push({id:e,archive:!0,title:V.t(`story`+e),icon:`decor_`+t,teaser:r+` 준공 후 게임 정보 → 이야기에서 재생`,scenes:[`건설 전`,`준공 후`].map((t,i)=>[t,r,n.slice(3*i,3*i+3).map((t,n)=>[e+`.`+(3*i+n+1),V.t(`story`+t)])])})}var xs=e=>e.archive?`랜드마크 이야기 〈`+e.title+`〉`:Uo.has(e.id)?`서브미션 〈${e.title}〉`:`EP.${e.id} 〈${e.title}〉`,Ss=e=>Z(`story/`+e.id,e.icon,xs(e),e.teaser);function Cs(){return`<p>가장 큰 회사가 떠나고 화물열차도 뜸해지면서 벨웨더는 조금씩 비어 갔다. 그곳에 부모님이 남긴 공장이 한 채 있다.</p><p>공장을 보러 오는 사람이 있으면 문 좀 열어 달라고 로지에게 열쇠를 맡겨 뒀다. 오늘은 내가 그 열쇠를 찾으러 왔다.</p><p>게임 정보 → 이야기에서 지난 대화를 다시 읽을 수 있다. 장면은 회사의 실제 성장에 따라 한 번씩 열린다. 첫 면접에서 샘을 무료로 채용한다. 마켓 뒤 시험동을 복원하면 바로 연구를 시작할 수 있다.</p><p>한국어와 영어에서 ‘나’의 목소리는 처음 선택한 성별을 따릅니다. 본사를 설립한 뒤에는 저장한 대표 아바타에 맞게 바뀌며 이전 이야기 다시보기에도 적용됩니다.</p><p>한국어와 영어는 첫 만남부터 후반 이야기까지 녹음된 대사를 들을 수 있습니다. 속마음과 침묵, 음성이 없는 대사와 일본어·중국어는 자막으로만 표시합니다. 대사를 한 번에 펼쳐도 음성은 계속됩니다. 다음 대사로 넘어가거나 건너뛰면 멈춥니다. 설정에서 효과음으로 음량을 조절하세요.</p>`+J(`에피소드`,X(ys.filter(e=>!e.archive&&!Uo.has(e.id)).map(Ss)))+J(`준공 후 듣는 랜드마크 이야기`,`<p>아래 랜드마크를 준공하면 게임 정보 → 이야기에서 여섯 컷씩 다시 볼 수 있습니다. 한국어와 영어는 목소리와 자막을, 일본어와 중국어는 자막을 제공합니다. 다시보기는 보상과 미션을 변경하지 않습니다.</p>`+X(ys.filter(e=>e.archive).map(Ss)))+J(`랜드마크 서브미션`,X(ys.filter(e=>Uo.has(e.id)).map(Ss)))+J(`벨웨더에서 만난 사람들`,`<p><b>로지</b>　인근 마을에서 철물점을 운영하며 도시 입구의 마켓을 관리한다. 고속도로에서도 마켓이 보이도록 간판을 고치고 싶어 한다.</p><p><b>벤</b>　근처에서 일하는 설비 정비사. 오늘은 공장에 남은 기계가 얼마에 팔릴지 봐 주러 왔다.</p><p><b>에블린</b>　지역 도매업체의 구매 담당자. 정기적으로 지나는 길에서 믿고 맡길 수 있는 부품 공급처를 찾고 있다.</p>`)+`<p>${G(`vision`,`스토리와 화면 설계`)} · ${G(`storage`,`창고와 물류`)}</p>`}var ws={},Ts=new Ja(1),Es=e=>e.replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`);function Ds([e,t]){let n={Other:`04.3other`,Return:`05.1other`}[e]??e,r=Es(V.t(`story`+e)),i=`<p><b>${t}</b><span>${r}</span></p>`;return ws[n]?i+`<details class="actingNote" data-cut="${n}">
    <summary>${n} · 연기 지시${[`00.0`,`01.4`,`05C.3`].includes(n)?` · 무음`:``}</summary>
    <p><b>한국어</b><span>${r}</span></p>
    <p><b>English</b><span lang="en">${Es(Ts.t(`story`+e))}</span></p>
    <p><b>연기 지시</b><span>${Es(ws[n])}</span></p>
  </details>`:i}function Os(e){let t=Uo.get(e.id),n=t?`<p>${G(`skyline`,V.t(p[t.id].name))} · ${Ho(p[t.id])} · 마무리 대화 완료 시 보석 ${t.gems}개</p>`:``,r=e.scenes.map(([e,n,r])=>J(t?(e===t.opening?`소개`:`준공`)+` · `+e+` ~ `+r.at(-1)[0]:e,`<p>${n}</p><div class="dialogue">${r.map(Ds).join(``)}</div>`)),i=e.variants?.map(([e,t,n])=>`<p>${e}</p><div class="dialogue">${Ds([n,t])}</div>`);return G(`story`,`← 시나리오 목록`)+n+r.join(``)+(i?`<details><summary>진행에 따라 달라지는 대사</summary>${i.join(``)}</details>`:``)+J(`다른 에피소드`,X(ys.filter(t=>t!==e).map(Ss)))}var ks=[e,t,n,r,i,a];function As(){return Y(`순서|곡명|재생 시간`,ks.map(({title:e,durationSeconds:t},n)=>{let r=Math.round(t);return[n+1,e,Math.floor(r/60)+`분 `+r%60+`초`]}))}function js(){return`<p>${G(`story`,`시나리오에서 에피소드별 대사 읽기`)}</p>`+J(`첫 화면`,`<p>톱날 지붕의 작은 공장과 유리 고층 빌딩을 한 항구 도시에 배치합니다. 철교 위의 화물열차, 항만 크레인과 컨테이너선, 활주로 위 화물기는 개통할 수 있는 세 노선을 보여 줍니다. 로고 아래에는 설명 문구를 두지 않습니다.</p><p>세로 화면에서는 전용 배경 위에 시작 버튼을 세로로 배치합니다. 처음에는 게스트로 시작과 Google로 로그인 중 하나를 선택합니다. 운영 버전에서 저장된 게스트 회사는 게스트로 계속을 눌러 이어갑니다. Google 계정이 연결되어 있으면 로딩 중 저장 상태를 확인한 뒤 회사를 바로 엽니다. 언어는 화면 아래에서 선택합니다.</p>`)+J(`지도 상단`,`<p>가로 화면에서는 프로필 옆에 현금과 보석을, 설정 옆에 전력과 용수를 표시합니다. 세로 화면에서는 재화 아래에 전력과 용수가 표시됩니다.</p>`)+J(`첫 손님은 로지`,`<p>프롤로그 〈매물〉에서 주인공은 물려받은 공장을 팔려고 벨웨더에 도착합니다. 마켓에서 로지에게 맡겨 둔 공장 열쇠를 받아 창고로 갑니다. 창고 전경 위로 주인공의 질문이 나오고, 벤은 첫 대답과 함께 등장합니다. 전선은 없지만 기계는 남아 있습니다. 벤에게 매각가를 물으려다 작업장 리모델링 견적을 받습니다.</p><p>신규 회사에서만 리모델링 전 11컷과 첫 주문부터 창고 수리 전까지 16컷을 재생합니다. 주인공은 모습이 드러나지 않으며, 주인공의 속마음은 괄호와 연한 금색으로 구분합니다. 대사는 한 글자씩 빠르게 나타나며 문장부호에서 잠시 쉽니다. 대사 본문을 누르면 남은 글자가 즉시 나옵니다. ‘다음’을 누르면 글자나 음성이 끝나기 전에도 다음 대사로 넘어갑니다. 인물은 서서히 나타나고 사라집니다. 진행 점은 왼쪽, 다음 버튼은 오른쪽에 배치합니다. 높이가 낮은 가로 화면에서는 오른쪽에 진행 점과 버튼을 위아래로 배치합니다. 기기에서 동작 줄이기를 켜면 대사와 인물을 바로 표시합니다. 건너뛰기를 누르면 낡은 공장과 리모델링 비용만 확인합니다. 이때까지 게임 시간은 흐르지 않습니다. 뒤로 가면 저장 없이 타이틀로 돌아갑니다. 리모델링을 누르면 초기 자금 $1,000에서 $500이 한 번 차감됩니다. 가림벽 안에서 4초간 공장을 고칩니다.</p><p>첫 공장 완공을 확인하면 로지가 찾아옵니다. 로지의 주문을 확인한 뒤 전선 한 롤을 완성하면 트럭을 따라 공장에서 마켓으로 이동합니다. 트럭이 마켓에 전선 한 롤을 내리면 `+H(gt(g.A1.price))+`과 7 XP를 받습니다. 첫 납품에만 간판 수리 보너스 5 XP가 포함됩니다. 다른 수입과 지출이 없다면 전선 제작비 $4를 뺀 잔액은 `+H(1e3-He(0,0)-g.A1.fee+gt(g.A1.price))+`입니다. 레벨업 보상 화면을 닫으면 지붕 위 MARKET 글자가 왼쪽부터 켜집니다. OPEN 화살표와 창문에 불이 들어오고 입구까지 빛이 번집니다. 건너뛰거나 정산 후 다시 접속해도 간판은 켜져 있습니다.</p><p>흰 밴을 타고 온 에블린이 USB 단자 한 묶음을 주문합니다. USB 단자 제작법은 레벨 2에 열립니다. 지도에서 첫 두 미션 보상을 받으면 미션 1-3에 진입하고 USB 단자 주문이 열립니다. 주문 보기에서 에블린의 생산 버튼을 누르면 부품 공장에 화살표가 나타납니다. 공장을 열면 손가락이 USB 단자 카드, 제작 중인 USB 단자 칸, 무료 즉시 완료 버튼을 차례로 가리킵니다. 대기 중에는 제작이 시작될 때까지 기다립니다. 직접 완료하거나 시간이 지나 완성되면 마켓 버튼을 가리키고, 마켓을 열면 에블린의 납품하기 버튼을 안내합니다. 재고가 있으면 바로 납품할 수 있습니다. 첫 외부 납품이 정산되면 로지에게 열쇠를 돌려주려다 내일은 직접 문을 열기로 합니다. 마지막 대사를 넘기면 바로 지도로 돌아옵니다. 다른 손님에게 먼저 납품하면 그 손님이 영업시간을 묻습니다. 실제 플레이에는 영업시간 제한이 없습니다.</p><p>도로와 바람, 열쇠, 견적서, 스위치, 점등, 밴 소리는 효과음 설정을 따릅니다. 대화와 마켓 점등 중에는 배경음악을 평소 음량의 30%로 낮추고, 장면이 끝나거나 건너뛰면 부드럽게 복원합니다.</p>`)+J(`운영의 선택`,`<p>초반에는 주문에 쓸 전선을 남겨 둘지 충전기로 가공할지 결정합니다. 중반에는 한정된 철골·목재·못으로 공장을 늘릴지 창고를 넓힐지 고릅니다. 후반에는 전력과 물을 확보하고 자체 반도체 공급망을 완성합니다.</p>`)+J(`최종 계약`,`<p>`+$(`contract`)+`에서 `+K(`L5`)+` 한 묶음을 시범 납품하고 그 후 세 묶음을 새로 만들어 납품합니다. 100시간 이상 즐기는 것이 장기 설계 목표이며 실제 플레이 시간은 추가 검증이 필요합니다.</p>`)+J(`소리와 알림`,`<p>설정에서 배경음과 효과음을 각각 0~100%로 조절합니다. 처음에는 둘 다 70%입니다. 대사 음량은 효과음과 함께 조절됩니다. 직원을 배치하면 짧은 효과음이 납니다. 자동 배치로 여러 명을 배치해도 한 번만 울립니다. 설정에서 곡 제목을 누르면 사운드트랙이 열립니다. 여섯 곡을 순서대로 듣거나 한 곡 또는 선택한 곡만 반복할 수 있습니다. 사운드트랙의 배경음 슬라이더는 설정과 같은 음량을 조절합니다. 효과음 슬라이더를 놓으면 미리 듣기가 재생됩니다. 전체 소리를 끄면 개별 음량을 유지한 채 음악이 멈춥니다. 다시 켜면 이전 위치와 음량으로 이어집니다. 슬라이더만 0으로 내리면 음악은 소리 없이 계속 진행됩니다.</p><p>납품 대금이 들어올 때는 금전등록기 소리가 납니다. 생산 취소로 돌려받은 돈에는 입금 소리가 나지 않습니다. 완공이나 레벨업을 축하하는 동안에는 배경음이 작아집니다.</p><p>돈이 부족하면 구매 가격과 코인을 회색으로 표시합니다. 획득한 돈과 경험치는 지도 하단 조작 버튼 위에 모아 표시합니다.</p>`)+J(`사운드트랙`,`<p>설정에서 재생 중인 곡명을 눌러 목록을 여세요. 선택곡만 반복하려면 듣고 싶은 곡에 체크하세요. 목록과 반복 방식은 기기에 저장됩니다.</p>`+As())+J(`조작과 지도`,`<p>가로 화면에서는 화면 비율에 맞춰 지도 양옆이나 위아래를 더 보여 줍니다. 조작 버튼은 노치와 홈 바 안쪽에 여백을 두고 배치합니다. 세로 화면에서는 팝업 하단 중앙의 ×로 창을 닫습니다. 공장 전환 화살표는 × 양옆에 있습니다. 마켓의 납품 버튼은 카드 가운데에 표시됩니다.</p><p>새 게임을 시작할 때 연령대는 25–34세가 미리 선택되며 변경할 수 있습니다. 성별은 선택 사항입니다. 여성(♀)을 고르면 첫 대화부터 여성 목소리로 시작하고 본사 설립 시 여성 아바타가 먼저 표시됩니다. 남성(♂) 또는 선택 안 함을 고르면 남성으로 시작합니다. 설립 화면에서 자유롭게 바꿀 수 있습니다.</p><p>게임을 처음 열면 BURGER MONSTER 로고가 나타나는 동안 3D 모델과 타이틀을 불러오고 계정 상태를 확인합니다. 로그인한 회사가 복원되면 바로 게임으로 이어집니다. 기기에서 동작 줄이기를 켜면 로고 애니메이션을 생략합니다. 타이틀은 화물열차와 컨테이너선, 비행기가 보이는 산업 도시의 정지 일러스트입니다. 타이틀 하단이나 설정에서 지구본을 누르면 한국어, 영어, 일본어, 중국어 중 하나를 선택할 수 있습니다. 세 화물 시설의 완납 보상으로 보석이 쌓입니다. 업그레이드에 부족한 자재는 보석으로 구매할 수 있습니다. 공장·창고·본사는 다른 조건이 충족되면 ‘자재 보충 후 착공’으로 부족한 자재를 한 번에 구입하고 표시된 캐시를 내서 공사를 시작할 수 있습니다. 공사 시간은 그대로입니다. 지도 왼쪽 상점 아래에서 팩토리 패스를, 오른쪽에서 레벨 패스를 바로 엽니다. 다른 패스를 보려면 창을 닫고 지도에서 해당 버튼을 누르세요. 세로 화면에서 공장을 열면 생산 현황과 완성품은 위에, 만들 제품은 아래에 있습니다. 모든 공장에서 제품 카드를 두 열로 표시합니다. 세 종류를 만드는 공장은 마지막 카드가 둘째 줄 왼쪽에 있습니다. 카드를 누르면 바로 생산을 예약합니다. 배속은 왼쪽 위 레벨 아래에서 바꿉니다. 일시정지를 포함해 마지막 선택을 기기에 저장하고 다시 시작할 때 복원합니다. 새 회사는 1배속으로 시작합니다. Android 앱 설정에서 화면 방향을 자동, 세로, 가로 중 하나로 정하면 다음 실행에도 유지됩니다. 모바일 웹에서는 브라우저가 허용할 때 전체 화면에서 방향을 바꿀 수 있습니다. 설정 → 설명서에서 기본 조작법을 읽고 목차에서 열린 기능을 찾아보세요. 각 창 왼쪽 위 물음표를 누르면 그 기능의 설명이 열립니다. 설명서를 닫으면 보던 화면으로 돌아갑니다. 지도를 드래그해 이동하고 마우스 휠이나 두 손가락으로 확대·축소합니다. 팝업에서 X를 누르면 한 화면씩 돌아갑니다. 빈 땅을 선택해 건설합니다. 공장 이름 옆의 별은 현재 공장 등급입니다. 운영할 수 있는 공장이 두 곳 이상이면 팝업 양쪽 화살표로 다음 공장과 이전 공장을 오갑니다. 공사 중이거나 완공을 기다리는 공장은 건너뜁니다.</p><p>공장·창고·본사의 업그레이드 버튼을 누르면 비용, 재료, 조건과 효과가 표시됩니다. 초록색 버튼의 노란 화살표는 바로 시작할 수 있다는 뜻입니다. 팝업 안의 가격 버튼을 눌러야 비용이 차감되고 공사가 시작됩니다. 업그레이드 화면에서는 별이 하나 늘어날 때 달라지는 외관과 생산 능력을 비교합니다. 시계는 생산 순서, 안전모는 관리자 정원, 상자는 완성품, 창고 그림은 전체 보관량을 표시합니다. 세로 화면에서는 업그레이드와 내부 보기가 제품 목록 바로 위에 있습니다. 제품 그림을 한 번 누르면 한 묶음이 생산 순서에 들어갑니다. 오른쪽 위 ⓘ를 누르면 생산 칸이 가득 찬 상태에서도 재료, 생산 시간, 판매가와 경험치를 확인할 수 있습니다. 제품 카드와 상세 화면의 상자 숫자는 창고에서 바로 쓸 수 있는 수량입니다. 운송 중이거나 납품용으로 확보한 수량은 제외합니다. 잠긴 제품은 바로 다음 하나만 공개합니다.</p><p>서쪽에 마켓과 고속도로, 북쪽에 철도, 남쪽에 항만, 동쪽에 공항이 있습니다. 화물 계약은 개통 미션에서 열립니다. 공용 트럭이 계약한 시설로 직접 운송합니다.</p>`)}function Ms(){return J(`인터넷 없이 플레이하기`,`<p>앱은 설치된 파일로, 웹은 처음 접속해 게임 파일을 기기에 저장한 뒤 같은 주소에서 실행할 수 있습니다. 서버가 응답하지 않아도 새 게스트 회사를 시작하거나 이 기기의 회사를 이어서 공장과 연구소를 운영하고 주문을 납품할 수 있습니다. 진행도와 팩토리 패스 실적은 기기에 저장됩니다.</p><p>결제, 새 로그인, 친구 방문, 우편 수령과 순위 확인에는 인터넷이 필요합니다. 연결이 돌아오면 로그인한 계정의 진행도를 동기화합니다. 기기와 서버의 기록이 모두 바뀌었다면 직접 선택하세요. 다른 기기로 옮기거나 앱 데이터를 지우기 전에 동기화 완료를 확인하세요.</p>`)+J(`서버 연결 시 이용할 수 있는 기능`,`<p>게임 정보 → 내 정보에서 UID를 누르면 클립보드에 복사됩니다. 운영 게스트는 온라인에서 처음 등록한 뒤 UID가 보입니다. 운영 지원용으로 게스트 UID, 회사명, 레벨과 접속 시각을 등록합니다. 운영 서버에 접속한 게스트도 전체 사용자 수에 포함됩니다. 한국 시간으로 같은 날 여러 번 접속해도 하루 한 명으로 집계합니다. 게스트의 진행도는 기기에만 저장됩니다. 오프라인에서도 플레이할 수 있습니다.</p><p>지도 오른쪽에서 친구 버튼을 누르세요. 위쪽의 내 친구 코드를 누르면 복사됩니다. 상대의 회사명 앞부분이나 6자리 친구 코드를 검색하고 회사명과 레벨을 확인한 뒤 친구 신청을 누르세요. 상대가 수락하면 서로의 도시를 방문할 수 있습니다. 친구 목록을 열 때 다음 방문에 쓸 그림을 미리 준비합니다. 방문을 누르면 가로·세로 화면에 맞춘 랜드마크 일러스트와 준공 효과가 나타납니다. 런던아이, 킨데르데이크 풍차마을, 자유의 여신상, 경복궁, 에펠탑, 스카이베이 호텔, 부르즈 할리파를 돌아가며 소개합니다. 불러오는 동안 취소하면 친구 목록으로 돌아갑니다. 방문 중에는 친구 도시만 화면에 표시됩니다. 다른 도시를 보려면 친구 버튼을 누르고 목록에서 다음 친구를 선택하세요. 전환을 취소하면 보고 있던 도시에 머뭅니다. 친구 도시에서 뒤로 가기를 누르면 항구 그림과 팁을 보며 내 도시로 돌아옵니다.</p><p>친구가 마지막으로 공유한 도시를 바탕으로 공사와 생산이 진행되고, 운행 중인 트럭은 배송 경로를 따라 움직입니다. 일반 친구는 방문 중에도 새로 공유된 상태를 주기적으로 받아 옵니다. 친구의 화면과는 시차가 있을 수 있습니다. 지도를 움직이거나 확대해도 친구의 배치나 재고는 바뀌지 않습니다.</p>`+Y(`친구 도시|기준`,[[`친구 찾기`,`회사명 또는 6자리 친구 코드`],[`이어서 방문`,`친구 도시 → 친구 목록 → 다른 친구 선택`],[`기본 친구`,o.length+`명 · 로지상회, 벤기계, 에블린무역의 공장과 건설 중인 랜드마크를 둘러보세요.`],[`하루 도움`,`친구마다 서로 다른 작업 3건 · 한국 시간 자정 초기화`],[`공사 또는 생산 중인 작업 터치`,`한 작업당 최대 5분 단축 · 남은 시간까지만`],[`우정 포인트`,`도움 성공 시 하트 1개 적립 · 사용처는 추후 추가`]])+`<p>도움받은 도시는 서버와 동기화될 때 시간이 줄어듭니다. 이미 끝난 작업의 도움은 다음 제품으로 넘어가지 않습니다.</p>`)+J(`우편함`,`<p>지도 오른쪽 위 설정 옆 봉투를 누르세요. 봉투의 숫자는 아직 받지 않은 우편 수입니다. 공지와 알림은 게스트도 볼 수 있습니다.</p>`+Y(`탭|확인할 내용`,[[`우편`,`Google 계정으로 온라인 접속한 뒤 받기를 누르면 캐시, 보석 또는 구매 상품 보상이 한 번 지급됩니다. 전체 우편은 발송 당시 등록된 계정이 받습니다.`],[`공지`,`게임에 포함된 업데이트 소식을 최신순으로 읽습니다.`],[`알림`,`내 회사의 지난 기록을 확인합니다. 화살표가 있는 항목을 누르면 레벨업 때 열린 기능을 다시 볼 수 있습니다.`]]))+J(`Android 업데이트`,`<p>앱을 시작하거나 화면으로 돌아올 때, 인터넷에 다시 연결될 때 새 버전을 확인합니다. 온라인 상태에서는 5분마다 새 버전을 확인합니다.</p><p>새 버전이 나오면 타이틀이나 게임 홈에서 지금 업데이트할지 묻습니다. ‘지금 업데이트’ 또는 ‘나중에’를 선택할 수 있습니다. ‘나중에’를 선택하면 같은 패치는 30분 동안 다시 안내하지 않습니다. 앱을 다시 실행하면 그 전에 안내가 뜰 수 있습니다.</p><p>‘지금 업데이트’를 선택하면 진행도를 저장하고 바뀌거나 빠진 파일만 받습니다. 기기에 있는 음원·이미지·3D 모델은 그대로 사용합니다. 파일 확인이 끝나면 새 버전의 첫 화면으로 돌아갑니다. 앱 자체의 필수 업데이트는 기존처럼 스토어에서 진행합니다.</p><p>오프라인이거나 서버가 응답하지 않으면 설치한 버전으로 플레이합니다. 업데이트가 실패하면 기존 버전으로 계속하거나 다시 시도할 수 있습니다.</p>`)+J(`게스트에서 Google 계정으로`,`<p>처음에는 게스트로 시작하거나 Google로 로그인하세요. 저장된 회사가 없으면 〈매물〉부터 시작합니다. 게스트로 플레이하다가 설정 → Google 계정 연결에서 로그인할 수도 있습니다. 설정에서 계정을 연결할 때 게스트 회사가 계정 저장으로 옮겨집니다. 첫 화면에서 Google로 로그인하면 게스트 기록은 기기에 따로 남습니다. 처음 로그인할 때는 인터넷이 필요합니다.</p>`)+J(`다른 기기에서 계속하기`,`<p>기존 기기에서 설정 → 클라우드 저장 → 지금 저장을 누르고 동기화 완료를 확인하세요. 다른 기기에서 같은 Google 계정으로 로그인하면 저장된 회사가 바로 열립니다. 다시 실행할 때도 로딩 중에 진행도를 확인합니다. 오프라인에서는 이 기기에 저장한 회사로 이어갑니다. 공장, 직원, 연구, 진행 중인 생산과 운송은 회사와 함께 이동합니다. 언어, 화면 방향, 배속과 음량은 기기별로 유지됩니다.</p>`)+J(`로그아웃`,`<p>설정 → 로그아웃을 누르면 첫 화면으로 돌아갑니다. Google 계정의 회사는 게스트에게 표시되지 않습니다. 같은 계정으로 다시 로그인하면 이어서 플레이할 수 있습니다. 게스트로 플레이했던 기록이 기기에 남아 있다면 게스트로 계속을 선택하세요. 운영 앱과 운영 웹은 기존 게스트 기록을 보호하기 위해 처음부터 다시 시작을 표시하지 않습니다. 개발 버전에서 다시 시작하면 첫 공장 착공을 확정할 때 기존 게스트 기록이 교체됩니다.</p>`)+J(`연결이 끊겼을 때`,`<p>게임을 다시 열면 자리를 비운 실제 시간만큼 생산, 자동 수거, 공사와 연구가 진행됩니다. 새로 도착한 바이어와 운송편은 복귀할 때부터 대기 시간이 흐릅니다. 창고 공간이 부족하거나 자동 수거를 끈 공장은 완성품 보관 칸이 차면 멈춥니다.</p><p>진행도는 주요 행동 직후와 약 5게임 초마다 기기에 저장됩니다. 서버에는 변경이 있을 때 45초 간격으로 동기화를 시도합니다. 연결이 돌아오거나 화면으로 돌아오면 다시 확인합니다. 웹에서는 온라인으로 게임을 불러와 브라우저에 보관된 뒤 같은 주소에서 오프라인으로 열 수 있습니다. 앱은 게임 파일을 내장합니다.</p><p>게스트 저장과 아직 전송하지 못한 진행도는 기기에만 있습니다. 앱 삭제나 브라우저 데이터 정리 전에는 Google 계정을 연결하고 동기화 완료를 확인하세요. 로그아웃하면 계정 저장은 기기에 분리해 보관합니다.</p>`)+J(`두 기기에서 각각 플레이했다면`,`<p>두 저장이 서로 다르게 진행됐다면 회사 이름, 레벨, 보유 금액, 게임 시간, 공장 수를 비교하고 하나를 선택합니다. 나중에 선택을 누르면 기기에서 계속 플레이하며 선택할 때까지 업로드를 보류합니다. 선택한 시점에 다른 쪽이 또 바뀌면 다시 비교합니다. 선택하지 않은 진행도는 이 기기에 최근 한 건만 자동으로 백업합니다. 두 회사의 재화는 합쳐지지 않습니다.</p>`)}function Ns(){return J(`랜드마크 준공과 자산 평가`,`<p>이미 보유한 ${G(`skyline`,`랜드마크`)}와 새로 준공한 건물에 같은 평가 기준을 적용합니다. 건설비와 보유 효과는 각각 도감에서 확인할 수 있습니다.</p>`)+J(`트럭과 드론 운송 속도`,`<p>${G(`storage`,`트럭`)}의 기본 속도를 20% 낮췄습니다. 1성 트럭은 초당 ${xn}만큼 달립니다. 드론의 수평 비행 속도는 각 연구 단계에서 절반으로 낮췄습니다. 1성 드론은 초당 ${hs(0,0)}에서 시작해 ${G(`lab`,`속도 연구`)} ${ps}단계를 마치면 이전의 미연구 속도인 초당 ${hs(0,ps)}에 도달합니다. 기존 연구 단계와 기체 등급, 적재량과 충전 조건은 유지됩니다. 업데이트할 때 운송 중인 차량은 복귀까지 기존 속도로 운행합니다.</p>`)+J(`전자부품 공장 5단계`,`<p>전자부품 공장의 5단계 건물을 다른 5단계 공장들의 평균 높이에 맞췄습니다. 필요한 땅의 크기와 생산량은 그대로입니다.</p>`)+J(`도로 없이 짓는 드론 기지`,`<p>${G(`storage`,`드론 기지`)}는 도로 연결 없이 건설·이전·회전할 수 있습니다. 트럭이 사용하는 정비소와 창고의 진입로는 그대로 유지해야 합니다.</p>`)+J(`친구 도시에서 바로 이어서 방문`,`<p>친구 도시에서 ${G(`cloud`,`친구 목록`)}을 열어 다른 도시로 바로 이동할 수 있습니다. 다음 방문 그림은 미리 불러옵니다. 도움 횟수는 친구별로 따로 표시됩니다.</p>`)+J(`왼쪽에 모은 두 패스`,`<p>지도 왼쪽 상점 아래에 ${G(`pass`,`팩토리 패스와 레벨 패스`)}를 모았습니다. 기존 진행도와 보상은 그대로입니다.</p>`)+J(`북쪽 철도와 서쪽 테라스`,`<p>북쪽 터널에서 나온 열차가 곡선을 따라 역으로 들어옵니다. 고속도로의 굽은 구간을 남쪽으로 옮겨 베르사유 궁전과 타지마할 부지를 넓혔습니다. 기존 철도 납품 시간과 승강장은 그대로입니다.</p>`)+J(`사그라다 파밀리아와 모든 수입`,`<p>서쪽 테라스의 사그라다 파밀리아를 키우고 첨탑과 정면 장식을 다듬었습니다. 부르즈 할리파는 Lv.${p.burj.level}, 사그라다 파밀리아는 마지막인 Lv.${p.sagrada.level}에 열립니다. 이미 시작한 공사의 지불액과 남은 시간은 유지됩니다. 사그라다 파밀리아의 효과는 창고 확장에서 모든 수입 +${p.sagrada.incomePercent}%로 변경했습니다. 기존 재고와 수거 예약은 보존합니다.</p>`)+J(`바이어 재방문 대기 시간`,`<p>납품을 마치면 ${pt.sale}초, 주문이 만료되면 ${pt.expired}초, 직접 교체하면 ${pt.skip}초 뒤에 다음 바이어가 찾아옵니다. 런던아이는 이 시간을 ${p.wheel.waitReduction}%, 타지마할은 ${p.tajMahal.waitReduction}% 줄입니다. 타지마할의 체류 시간 연장은 종료했습니다. 이미 시작한 대기와 방문은 남은 시간 그대로 이어집니다.</p>`)+J(`마천루 섬과 철도 남쪽 창고`,`<p>항구와 공항 사이의 섬을 넓혀 고층 건물을 모았습니다. 경복궁과 타지마할, 사그라다 파밀리아는 베르사유 궁전 근처로 옮겼습니다. 철도 남쪽으로 옮긴 ${G(`skyline`,`아카렌가 창고`)}의 이야기는 ${G(`story/SA`,V.t(`storySA`))}에서 볼 수 있습니다. 이전 위치에서 시작한 공사와 이미 받은 보상은 그대로 이어집니다.</p>`)+J(`몰디브의 소네바 자니`,`<p>남항 서쪽 바다에 놓인 곡선 잔교를 따라 수상 빌라를 만나 보세요. 기존 리조트의 공사 진척도와 준공 효과는 새 자리에서도 그대로 이어집니다. 로지와 바이어의 커피 이야기는 ${G(`story/SL`,`한 잔 더`)}에서 볼 수 있습니다.</p>`)+J(`랜드마크 건설 순서`,`<p>애플파크 다음은 엠파이어 스테이트 빌딩(Lv.${p.empire.level}), 소네바 자니 다음은 에펠탑(Lv.${p.lattice.level}), 페트로나스 트윈 타워 다음은 도쿄 스카이트리(Lv.${p.skytree.level})입니다. ${G(`skyline`,`랜드마크 도감`)}에서 건설비와 소요 시간을 확인하세요. 이미 시작한 공사의 잔여 시간과 지불한 금액은 바뀌지 않습니다. 기존에 보유한 랜드마크도 새로 준공한 같은 건물과 동일한 기준으로 평가합니다.</p>`)+J(`공항 수입과 철도 수입`,`<p>스카이베이 호텔과 부르즈 할리파의 효과가 각각 공항 수입 +${p.skyBay.airPercent}%, +${p.burj.airPercent}%로 바뀌었습니다. 소네바 자니 다음에 열리는 에펠탑은 철도 수입 +${p.lattice.railPercent}%, 도쿄 스카이트리는 +${p.skytree.railPercent}%입니다. 마지막 하역 때 새 비율을 적용합니다. 이미 받은 대금은 그대로입니다.</p>`)+J(`바이어 체류 시간`,`<p>소네바 자니는 +${p.resort.stayExtension}%, 경복궁은 +${p.palace.stayExtension}%입니다. 경복궁의 연구 속도 효과는 종료했습니다. 새로 찾아오는 일반 바이어와 VIP부터 변경된 시간을 적용합니다.</p>`)+J(`랜드마크 연구 속도 조정`,`<p>애플파크는 +${p.applePark.researchPercent}%, 페트로나스 트윈 타워는 +${p.petronas.researchPercent}%로 바뀌었습니다. 기존에 준공한 도시도 같은 효과를 받습니다. 진행 중인 ${G(`lab`,`연구`)}는 남은 작업량에 새 속도를 적용합니다.</p>`)+J(`베르사유 궁전`,`<p>연구소 뒤 숲에 ${G(`skyline`,`베르사유 궁전`)}이 들어섭니다. Lv.${p.hotel.level}부터 ${H(p.hotel.cost)}에 착공할 수 있고 공사 시간은 ${U(p.hotel.duration)}입니다. 준공하면 바이어가 ${p.hotel.buyerSlots}명 더 찾아옵니다. 기존 공사와 보유 효과, 수령한 보상은 유지됩니다. ${G(`story/SH`,V.t(`storySH`))}에서 새 이야기를 확인하세요.</p>`)+J(`로지, 벤, 에블린의 도시`,`<p>${G(`cloud`,`친구 목록`)}에서 로지상회, 벤기계, 에블린무역을 방문하세요. 기존 두 도시의 도움 기록은 그대로 이어집니다. 도시를 불러오는 동안 랜드마크 일곱 곳의 그림과 준공 효과를 번갈아 볼 수 있습니다.</p>`)+J(`랜드마크 높이와 건설 목록`,`<p>실제 건물의 높이 차이를 지도에 맞춰 반영했습니다. 기존 도시에서도 세 랜드마크와 그 효과를 제거했습니다. 공사 중이거나 준공한 건물은 이전 저장을 불러올 때 건설비를 정가로 한 번 돌려받습니다. 창고 용량을 넘는 기존 재고와 수거 예약은 유지됩니다.</p>`)+J(`런던아이`,`<p>마켓 맞은편의 첫 랜드마크가 ${G(`skyline`,`런던아이`)}로 바뀌었습니다. 이미 시작한 공사와 준공 기록은 이어집니다. 다음 바이어의 방문 대기를 ${p.wheel.waitReduction}% 줄이는 효과도 그대로입니다.</p>`)+J(`VIP 방문 확률과 바이어 추가 방문`,`<p>${G(`market`,`VIP 주문`)}은 납품 횟수와 관계없이 새 바이어를 받을 때 추첨합니다. 기본 확률은 ${_t.chance}%입니다. 풍차마을을 준공하면 ${p.windmills.vipChance}%p 올라 ${_t.chance+p.windmills.vipChance}%가 됩니다. 베르사유 궁전과 월드 트레이드 센터에는 각 건물의 추가 방문 효과만 표시합니다.</p>`)+J(`도쿄 스카이트리`,`<p>Lv.${p.skytree.level}부터 마천루 섬에 ${G(`skyline`,`도쿄 스카이트리`)}를 지을 수 있습니다. 건설비는 ${H(p.skytree.cost)}, 공사 시간은 ${U(p.skytree.duration)}입니다. 페트로나스 트윈 타워 다음에 열리며 준공하면 철도 수입이 ${p.skytree.railPercent}% 늘어납니다.</p>`)+J(`랜드마크 명칭 통일`,`<p>건설 탭과 업적, 설명서에서 같은 이름을 사용합니다. 한국어는 랜드마크, 영어는 Landmark, 일본어는 ランドマーク, 중국어 간체는 地标로 표시됩니다.</p>`)+J(`앱에서 기존 게스트 회사 이어하기`,`<p>업데이트 후 이름 소유자를 확인할 수 없어도 기존 회사명과 진행도를 유지합니다. 새 회사명을 정할 때는 중복 여부를 확인합니다.</p>`)+J(`오른쪽에서 친구 찾기`,`<p>지도 오른쪽의 친구 버튼에서 회사명이나 6자리 코드로 친구를 찾아보세요. 내 코드를 누르면 복사됩니다. 기본 친구의 공장과 거리, 공사 중인 랜드마크도 새로 꾸몄습니다. 친구 도시를 오갈 때는 항구 일러스트와 팁이 표시됩니다.</p>`)+J(`친구 도시 둘러보기`,`<p>${G(`cloud`,`친구 목록`)}에서 방문을 눌러 보세요. 팁과 함께 도시를 불러온 뒤 공장과 트럭의 움직임을 볼 수 있습니다. 작업 위 도움 표시를 누르면 남은 시간을 줄일 수 있습니다.</p>`)+J(`랜드마크 조각과 공장 설명`,`<p>${G(`skyline`,`랜드마크 도감`)}과 지도의 자유의 여신상을 다듬었습니다. 공장 설명서에는 제품 옆 별이 생산에 필요한 공장 등급이라는 점을 예시로 설명했습니다.</p>`)+J(`풍차마을과 VIP 재방문`,`<p>${G(`skyline`,`랜드마크 도감`)}에서 ${Ko()} 순으로 확인할 수 있습니다. 새로 시작하는 공사는 변경된 순서에 맞춰 건설비와 시간이 달라집니다. 현재 건설 목록에 남은 랜드마크는 진행 중인 공사의 남은 시간을 유지합니다.</p><p>풍차마을의 창고 확장 효과가 VIP 방문 확률 증가로 바뀌었습니다. 현재 ${G(`market`,`VIP 방문 규칙`)}은 마켓에서 확인할 수 있습니다. 기존 재고와 운송 중인 물품은 유지되며 창고가 가득 차면 자리를 비운 뒤 새로 입고할 수 있습니다.</p>`)+J(`월드 트레이드 센터 효과 변경`,`<p>${G(`skyline`,`월드 트레이드 센터`)}는 바이어 자리를 ${p.tradeCenter.buyerSlots}칸 늘립니다. 이미 지은 건물도 같은 효과를 유지합니다. 이번 업데이트부터 항공 완납 추가금 5%는 지급하지 않습니다. 운송 중인 계약도 기본 대금과 관리자 수당은 그대로 받습니다. 이미 받은 대금은 바뀌지 않습니다.</p>`)+J(`지도에서 바로 여는 우편함`,`<p>설정 옆 봉투를 눌러 ${G(`cloud`,`우편함`)}을 여세요. 우편 보상을 받고 공지를 읽을 수 있습니다. 설정에 있던 소식은 알림 탭으로 옮겼습니다.</p>`)+J(`배경음악 교체`,`<p>${G(`vision`,`사운드트랙`)}의 다섯 번째 곡을 〈${i.title}〉로, 여섯 번째 곡을 〈${a.title}〉로 바꿨습니다. 기존 네 곡과 저장된 선택 순서는 유지됩니다.</p>`)+J(`그림으로 보는 설명서`,`<p>설정에서 설명서를 열면 조작법부터 시작합니다. 게임 창 왼쪽 위의 물음표는 해당 설명으로 연결됩니다. 지금까지 열린 주제를 목차에서 골라 다시 읽을 수 있습니다.</p>`)+J(`랜드마크 이야기 음성`,`<p>시드니 오페라 하우스와 부르즈 할리파 등 ${G(`story`,`랜드마크 이야기`)} 8편을 준공 후 한국어와 영어로 들을 수 있습니다.</p>`)+J(`게스트 기록과 새 버전`,`<p>운영 버전에서는 저장한 게스트 회사를 처음부터 다시 시작할 수 없습니다. 앱에서 새 버전이 나오면 업데이트할지 묻습니다. 게임을 다시 불러온 뒤에는 전체화면을 복원합니다.</p>`)+J(`남쪽 공장 부지와 새 랜드마크`,`<p>${G(`build`,`건설`)}에서 남쪽 F·G 구역을 사면 공장용 부지가 14필지 늘어납니다. 당시 랜드마크 8종을 추가했습니다. 지금 건설할 수 있는 건물과 부지 위치는 ${G(`skyline`,`랜드마크 도감`)}에서 확인할 수 있습니다.</p>`)+J(`건설과 첫 연구`,`<p>건설 중에도 지도를 돌리고 장식은 길게 눌러 옮길 수 있습니다. 일반 장식은 한 칸부터 차례로 열립니다. 꽃수레와 작은 새집, 정원 정자를 추가했습니다. ${G(`lab`,`연구소`)}를 완공하면 첫 과제에 착수하는 방법을 안내합니다. 공장과 창고에서는 트럭에 싣고 내리는 상자의 방향을 구분해 볼 수 있습니다.</p>`)+J(`첫 배송 시즌 장식`,`<p>${G(`pass`,`팩토리 패스`)} 마지막 단계에서 날개 우체통을 받고 프리미엄으로 하늘 특송 기지를 추가로 받으세요.</p>`)+J(`내 UID와 설정`,`<p>게임 정보에서 UID를 눌러 복사하세요. 온라인으로 등록한 게스트도 조회할 수 있습니다. 설정의 언어와 소리를 각각 다른 행으로 나누고 버전은 하단으로 옮겼습니다. ${G(`cloud`,`저장과 계정`)}</p>`)+J(`Android 게임 파일 업데이트 안내`,`<p>온라인으로 게임을 켜 두면 5분마다 새 버전이 있는지 확인합니다. 타이틀이나 게임 홈에서 바로 업데이트하거나 ‘나중에’를 눌러 같은 패치의 안내를 30분간 미룰 수 있습니다. 앱을 다시 실행하면 더 일찍 안내할 수 있습니다. ${G(`cloud`,`업데이트와 기기 저장`)}</p>`)+J(`납품으로 진행하는 팩토리 패스`,`<p>${G(`pass`,`팩토리 패스`)}는 이제 주문을 완납할 때만 진행합니다. 기존에 얻은 XP와 보상 기록은 유지합니다. 첫 화면인 ‘패스’ 옆 ‘미션’ 탭에서 오늘 받은 XP와 판로별 지급량을 확인하세요. 하루 한도는 무료 280 XP, 프리미엄 560 XP입니다.</p>`)+J(`태블릿 화면과 레벨업`,`<p>가로 화면 오른쪽의 설정과 미션, 업적을 하단 메뉴의 오른쪽 선에 맞췄습니다. 레벨업 때 뿌린 색종이는 화면 높이에 맞춰 끝까지 떨어집니다.</p>`)+J(`Android 친구와 우편`,`<p>LIVE 앱에서 Google 계정으로 로그인하면 지도에서 친구와 우편함을 열 수 있습니다. 인터넷이 끊겨도 기기에 저장한 회사로 게임을 계속할 수 있습니다.</p>`)+J(`Android 게임 파일 패치`,`<p>1.8.45부터 앱을 다시 설치하지 않고 변경된 게임 파일만 받을 수 있습니다. 첫 패치에서는 첫 터치 효과음을 보완했습니다. 타이틀·지도·설정에서 앱 버전은 그대로이고 P1이 P2로 바뀌면 적용된 것입니다. 연결이 끊기면 기기에 저장된 버전으로 계속 즐길 수 있습니다.</p>`)+J(`모바일 소리와 터치`,`<p>배경음악·효과음·대사 파일을 먼저 연결한 뒤 게임을 시작합니다. 터치한 버튼에 남던 바깥 테두리를 없앴습니다. 선택한 항목의 색과 키보드로 이동할 때의 테두리는 유지됩니다.</p>`)+J(`게임 버전과 연결 환경`,`<p>타이틀·지도·설정에서 LIVE(운영)와 DEV(개발)를 구분합니다. 앱의 P 번호로 게임 파일 패치를 확인할 수 있습니다. 일본어 글꼴을 Noto Sans JP로 바꾸고 Android에서 터치가 끝났을 때도 소리를 시작하도록 보완했습니다.</p>`)+J(`오프라인 플레이와 재연결`,`<p>${G(`cloud`,`기기 저장`)}으로 게임을 이어갑니다. 인터넷이 돌아오면 계정 저장과 업데이트 확인을 다시 시작합니다. 진행 중인 웹 게임은 자동으로 새로고침하지 않습니다.</p>`)+J(`지도에서 패스 바로 열기`,`<p>지도 왼쪽 상점 아래의 ${G(`pass`,`팩토리 패스`)}와 레벨 패스가 별도 창으로 열립니다. 두 패스를 오가는 탭을 없앴습니다. 지도 버튼으로 연 팝업은 닫을 때 원래 버튼 쪽으로 작아지며 사라집니다.</p>`)+J(`남항과 랜드마크 주변 풍경`,`<p>자유의 여신상 남쪽까지 지도를 둘러볼 수 있습니다. 건설 미리보기에서는 섬과 횃불이 함께 보이도록 시점을 맞춥니다. 런던아이와 베르사유 궁전 등 ${G(`skyline`,`랜드마크`)}의 잔디가 주변 지면과 이어지고, 소네바 자니의 잔교는 바다 위 빌라로 이어집니다.</p>`)+J(`드론 성능 연구`,`<p>드론 물류를 완료한 뒤 ${G(`lab`,`비행 속도·적재량·배터리`)}를 각각 ${ps}단계까지 연구할 수 있습니다. 연구 도입 당시 기존 ${G(`storage`,`기체 등급`)}을 유지하고 새 연구는 0단계에서 시작하도록 했습니다. 이전 저장에서 비행 중이던 드론은 복귀할 때까지 기존 속도를 유지합니다.</p>`)+J(`공장별 추가 예약 종료`,`<p>일반 생산 칸 외에 최대 20개를 추가로 예약하는 기능을 종료했습니다. 직접 주문과 ${G(`office`,`자동 재고`)}는 ${G(`catalog`,`공장의 생산 칸`)}을 함께 씁니다. 자동 수거도 그대로 이용할 수 있습니다. 이전 저장에서 미리 결제한 제품은 추가 결제 없이 순서대로 생산하거나 대기 중에 개별 취소해 재료와 제작비를 돌려받을 수 있습니다.</p>`)+J(`친구 도시와 우편함 · 서버 연결 준비`,`<p>${G(`cloud`,`계정과 저장`)}에 친구 방문과 작업 도움, 하트 적립, 우편 수령, 앱 업데이트와 변경 파일만 받는 방식을 추가했습니다. 운영 서버 연결 전에는 로컬 검증 환경에서만 사용할 수 있습니다.</p>`)+J(`랜드마크 준공 기록`,`<p>랜드마크는 준공한 자리에 남습니다. 건설 목록에서 완료 카드나 지도 위 건물을 누르면 효과와 준공 일시를 확인할 수 있습니다. 현재 건설 목록에 있는 랜드마크는 이전에 보관했더라도 전용 부지로 돌아옵니다.</p>`)+J(`준의 합류와 공공시설 연구`,`<p>${G(`lab`,`연구소`)} 2성에서 ${G(`story/15J`,`로봇을 만드는 이유`)}를 마치면 두 과제를 동시에 연구합니다. 첫 탭에서 드론 기지와 발전·용수 시설의 확장을 연구합니다. 기존 생산 효율 연구는 신규 접수를 종료하고 이미 받은 효과와 선납한 과제를 유지합니다.</p>`)+J(`남항부터 역 앞 광장까지`,`<p>${G(`skyline`,`랜드마크 도감`)}에 자유의 여신상, 시드니 오페라 하우스, 부르즈 할리파가 추가됐습니다. 당시 추가된 월드 트레이드 센터의 항공 보너스는 이후 종료됐습니다. ${G(`growth`,`항만과 공항`)}에서 적용 조건을 확인하세요. 런던아이, 애플파크, 베르사유 궁전, 엠파이어와 발전 시설을 새 자리에 연결하고 아카렌가 창고를 돌렸습니다. ${G(`story/SA`,`통로를 비우는 법`)}은 기존 창고 소유자도 처음부터 다시 볼 수 있습니다.</p>`)+J(`꾸미기 장식 해금과 배치`,`<p>${G(`build`,`꾸미기`)} 장식은 종류별로 무료 설치 수가 정해져 있고, 회사가 성장하면 한도가 늘어납니다. 나무와 꽃밭, 가로등, 벤치는 한 칸에 맞춰 길과 녹지가 이어집니다. 지도 편집 시점을 조정하고 랜드마크의 색과 재질을 공장, 공공시설과 맞췄습니다.</p>`)+J(`드론 기지와 옥상 출입구`,`<p>${G(`storage`,`드론 기지`)} 한 곳에서 최대 ${yn}대를 운용합니다. 각 기체가 전용 문으로 출격하고 복귀합니다. 드론과 출입구 너비를 25% 줄이고 문에 D를 표시했습니다. 창고는 최대 네 대까지 동시에 하역합니다.</p>`)+J(`랜드마크 전용 부지와 새 풍경`,`<p>${G(`skyline`,`랜드마크 도감`)}에서 도시 외곽과 해안에 자리한 랜드마크의 위치를 확인하세요. 기존 랜드마크는 공사 시간과 보유 효과를 유지한 채 지정 부지로 옮겨집니다. 아카렌가 이야기 ${G(`story/SA`,`통로를 비우는 법`)}의 제목과 벤의 대사를 바꾸고, 수상 테라스와 남항이 보이는 사무실을 새로 그렸습니다.</p>`)+J(`공장 헬기장과 창고의 동시 하역`,`<p>${G(`skyline`,`건물 성장 도감`)}의 3단계 이상 공장과 창고에 개폐식 헬기장이 있는 상층부를 적용했습니다. ${G(`storage`,`창고`)}는 3·5·7·9단계에 입구가 하나씩 늘어 최대 네 대가 동시에 짐을 싣고 내립니다. 기존 운송은 첫 번째 입구로 이어집니다.</p>`)+J(`주문과 공정에 따른 판매 수익`,`<p>Lv.${S.level} 이후 ${G(`market`,`바이어`)} 주문에서 재료를 조립한 완제품의 마진율을 높게 책정했습니다. ${G(`growth`,`철도와 공항`)}의 기본 마진율은 각각 ${S.rail.join(`~`)}%와 ${S.air}%입니다. 이전에 받은 주문과 운송 중인 화물의 단가는 유지합니다.</p>`)+J(`드론 물류 연구와 드론 기지`,`<p>Lv.${Xn.level}부터 ${Xn.stage}성 이상 연구소에서 ${G(`lab`,`드론 물류`)}를 연구하면 ${G(`storage`,`드론 기지`)}를 지을 수 있습니다. 드론은 3성 이상 공장과 창고 사이의 수거, 3성 이상 창고에서 마켓·철도·공항으로 보내는 납품을 우선합니다. 공장 직송은 트럭이 맡습니다. 기존 제2 정비소를 보유하거나 건설 중인 회사는 연구가 자동으로 열리고 보유 차량의 등급을 유지합니다.</p>`)+J(`이전 항공 계약의 기본 대금`,`<p>공정별 가격 도입 직전의 ${G(`growth`,`항공 수출`)} 계약에는 판매가 기준 마진율 약 70%를 적용했습니다. 해당 계약은 남은 수량도 기존 가격으로 정산하며 이후 새 계약부터 ${S.air}%를 적용합니다.</p>`)+J(`공항 첫 주문과 에블린의 목소리`,`<p>${G(`story/17`,`〈기다릴 수 없는 물건〉`)}에서 에블린이 PC와 모니터가 필요한 새 사무실 소식을 전합니다. 첫 항공 주문에 맞춰 두 대사를 한국어와 영어로 다시 녹음하고 샘이 공항 부지를 보러 가자고 제안하는 대사에도 음성을 연결했습니다.</p>`)+J(`세계지도 항공 수출과 세륨 무역`,`<p>${G(`growth`,`공항 세계지도`)}가 전체 화면으로 열립니다. 본사에서 선택한 국가·지역을 출발지로 삼고, 같은 국가·지역으로 향하는 항공편은 뉴욕행으로 바뀝니다. 지도를 움직여 화물기의 출발과 귀항을 확인하고 하단에서 주문을 펼쳐 보세요.</p>
      <p>철도는 가공품을 대량으로 받고, 공항은 ${K(`P4`)}, ${K(`P7`)} 같은 완제품만 주문합니다. 다음 편은 공장 등급과 연구, 화물선 보유 수에 맞춰 정해집니다. 아직 만들기 어려운 제품은 성장 미션에서 만든 완제품으로 대체하고, 예고한 주문은 그대로 유지합니다.</p>
      <p>서린섬에서 수입하는 세륨을 모든 회로 원판에 사용합니다. 기존 세 항로의 재고와 항해는 그대로이고 세륨은 0개로 시작합니다. 선결제한 생산은 다시 차감하지 않습니다. 네 산업항에서 굴착기와 덤프, 집게 크레인, 갠트리, 정제 설비가 움직입니다.</p>`)+J(`창고와 소네바 자니, 무역센터 이야기`,`<p>${[`SA`,`SL`,`ST`].map(e=>G(`story/`+e,V.t(`story`+e))).join(` · `)}에 전용 배경과 한국어·영어 음성을 추가했습니다. 월드 트레이드 센터 신축비는 현재 레벨에 맞춰 ${H(p.tradeCenter.cost)}으로 조정했습니다. 기존 소유자에게 차액을 청구하지 않습니다.</p>`)+J(`해상 무역 지도와 귀항 수령`,`<p>${G(`growth`,`남항`)}에서 3D 지도로 전환해 곡선 항로를 따라 광석 선적항, 제련항, 석영 수출항을 찾아보세요. 각 항로의 매입 조건과 운항 중인 화물선을 확인하고, 도시나 해상 무역 화면 위쪽에서 귀항한 화물을 한 번에 받을 수 있습니다.</p>`)+J(`자동 생산 표시`,`<p>${G(`office`,`자동 재고`)}를 사용하는 공장의 생산품 옆에 순환 화살표와 톱니바퀴 아이콘이 나타납니다. 자동 수거만 켠 공장에는 표시하지 않습니다.</p>`)+J(`프리미엄 패스와 구매창 연출`,`<p>${G(`pass`,`두 패스`)}의 프리미엄 버튼에 빛이 지나가고, 구매창에서 보물과 혜택 아이콘이 움직입니다. ${G(`shop`,`상점`)}과 자재 구매창에서도 상품과 구매 버튼을 강조합니다. 기기의 동작 줄이기를 켜면 이 효과는 멈춥니다.</p>`)+J(`마르코 선장과 바다 너머의 광물`,`<p>${G(`growth`,`항구`)}에서 선박을 보내 해외 원료를 구입합니다. ${E.map(e=>V.t(e.key)).join(`·`)}을 들여와 분류 장치부터 반도체 원판까지 생산합니다. 기존 항만 계약 완료 기록은 수입 미션에 반영합니다. 완납을 위해 이미 출발한 화물은 계약대로 정산하고, 부분 납품한 물량은 기본 대금과 관리자 보너스로 한 번 정산합니다. 이미 결제한 생산 예약도 유지됩니다.</p>`)+J(`공장별 자동 재고와 고급 건설 자재`,`<p>관리자 두 자리를 채운 5성 공장에서 자동 재고 목표를 개별 설정합니다. 부족분은 빈 생산 칸에 한 번에 예약합니다. 기존 목표는 생산 가능한 공장 한 곳으로 옮깁니다. 조건을 갖춘 공장이 없으면 같은 종류의 첫 공장에 보관합니다.</p><p>4성부터 별 두 개가 표시된 ${G(`market`,`고급 자재`)}를 씁니다. ${G(`lab`,`생산 효율 연구`)}는 당시 속도와 제작비 절감을 번갈아 높였습니다. 공장 특화는 속도 +2%p입니다. 기존 연구 단계와 남은 시간은 유지됩니다.</p><p>샘은 A급으로 제작비를 ${T(1,1).value}% 줄입니다. 아카렌가 창고는 공용 창고에 ${p.akarenga.storageSlots}칸을 더합니다. 기존 보관품과 수거 예약은 유지됩니다.</p>`)+J(`팩토리 패스 세분화와 창고·본사 착공`,`<p>${G(`pass`,`팩토리 패스`)}는 단계당 50 XP씩 총 50단계입니다. 기존 누적 XP와 수령한 품목을 그대로 반영합니다. 가로에서는 프리미엄이 위에 표시됩니다. 구매 화면에서는 창고 +30칸과 납품 XP 2배 혜택을 확인하세요.</p><p>창고와 본사에서도 자재 부족분을 보석으로 보충하고 바로 착공할 수 있습니다.</p>`)+J(`공장 자재 일괄 구매와 레벨 배지`,`<p>공장 업그레이드 창에서 부족한 자재는 개당 보석 1개로 보충할 수 있습니다. 보석과 캐시를 함께 내면 공사가 바로 시작됩니다. 패스의 별 배지로 현재 레벨의 보상에 돌아갈 수 있습니다.</p>`)+J(`팩토리 패스와 단일 창고`,`<p>${G(`pass`,`팩토리 패스`)}와 레벨 패스의 프리미엄 추가 보상은 각각 ${bi().percent}%와 ${yi().percent}%입니다. 반복 상자가 추가됐습니다. 창고는 한 동으로 통합하고 ${y.capacities.at(-1)}칸까지 증축합니다. 지민 패키지는 다시 접속할 때 마지막 표시 후 ${ei/36e5}시간이 지났으면 다시 열립니다.</p>`)+J(`랜드마크 준공과 서브미션 보상`,`<p>베르사유 궁전에 한국어·영어 음성을 추가했습니다. ${mr.slice(0,2).map(e=>V.t(e.title)+` 보석 `+e.gems+`개`).join(`, `)}를 지급합니다. 랜드마크는 뒤로 갈수록 공사 시간이 길어집니다. 시작한 공사의 남은 시간은 그대로입니다.</p>`)+J(`회사 레벨 확장과 산업 성장`,`<p>회사 레벨을 Lv.${h.length}까지 확장했습니다. 기존 최종 계약은 Lv.${Se}에서 유지합니다. 공장 ${ze.length}종의 생산 속도가 업종별로 10%p씩 오르고 공용 창고는 총 ${Ee(h.length).space}칸 늘어납니다. 세계 일주 보상은 회당 ${Ee(h.length).tourXP.toLocaleString()} XP까지 오릅니다. ${G(`levels`,`회사 성장표`)}</p>`)+J(`베르사유 궁전과 랜드마크 순서`,`<p>${G(`story/SH`,V.t(`storySH`))}에서 로지와 베르사유 궁전을 둘러보세요. 그 뒤에는 ${Ko()} 순으로 열립니다. 기존 공사와 보유 효과는 유지됩니다.</p><p>구역 팻말의 가로와 세로를 4분의 1로 줄였습니다. 철도 화면은 하단 여백을 줄이고 열차 상태가 바뀌어도 주요 조작 위치를 유지합니다.</p>`)+J(`열차 도착 예고와 할증 바이어 일일 미션`,`<p>열차가 도착하기 ${bo/60}분 전부터 상품을 예고합니다. 수량 확인과 납품은 정차 후에 가능합니다. 일일 미션에 할증 바이어 주문 ${gr.find(e=>e.key===`boost`).target}건 완료를 추가했습니다.</p>`)+J(`마일스톤 확장과 직원·연구 정보`,`<p>마일스톤에서 레벨 패스 Lv.${ni.length}까지 확인할 수 있습니다. 채용 완료 창에 직원과 능력을 표시하고 SSS 관리자 패키지는 해당 능력의 개인차를 최대로 적용합니다. 연구소의 공장 특화에 적용 대상과 준공 후 적용될 공장을 구분해 표시합니다.</p>`)+J(`첫 서브미션 · 첫 랜드마크 짓기`,`<p>〈세 바퀴〉는 로지와 대표의 대화로 시작합니다. Lv.`+p.wheel.level+`에 랜드마크 탭이 열립니다. 로지와의 대화를 마치거나 건너뛰면 랜드마크 목록까지 안내합니다. 비용은 부지를 정하고 착공할 때만 들어갑니다. 메인 미션을 계속하다가 홈의 첫 랜드마크 짓기로 돌아올 수 있습니다. 런던아이를 직접 준공하면 다음 바이어 방문 대기가 `+p.wheel.waitReduction+`% 줄고 마무리 대화가 이어집니다. 본 장면은 다시보기에서 볼 수 있습니다. 한국어와 영어는 대표의 목소리도 선택한 캐릭터에 맞춰 바뀝니다. 기존 공사는 그대로 이어지고 이미 보유한 경우에는 완료로 처리합니다.</p>`)+J(`본사 트럭 가동률`,`<p>본사 회사 현황에서 보유, 운행 중, 배차 가능 대수와 현재 가동률을 확인하고 정비소로 이동할 수 있습니다.</p>`)+J(`레벨업 카드와 공장 해금`,`<p>가로 화면의 카드는 한 줄로 넘기고 보상과 계속하기 버튼은 그대로 둡니다. 패널 공장은 Lv.`+b.plant12+`, 스마트 가전 공장은 Lv.`+b.plant5+`에 열립니다. 한 레벨에 새 공장이 세 종류씩 몰리지 않도록 중후반 건설 시점도 나눴습니다.</p>`)+J(`두 번째 공장 건설 순서`,`<p>부품 공장 Lv.`+x[0][0]+`, 전기용품 공장 Lv.`+x[1][0]+`, 전자부품 공장 Lv.`+x[16][0]+` 순서로 두 번째 공장을 지을 수 있습니다. 건설 중이거나 이미 지은 공장과 세 번째 동의 해금 레벨은 그대로 유지됩니다.</p>`)+J(`원형 배속 버튼과 일시정지`,`<p>지도에서는 회전 버튼 옆의 원형 버튼으로 배속을 고릅니다. 설정에서 게임을 일시정지하거나 직전 배속으로 재개할 수 있습니다.</p>`)+J(`관리자 교체와 생산 속도`,`<p>관리자 선택에서 다른 공장의 관리자를 데려오거나 서로 자리를 바꿀 수 있습니다. 생산 속도는 상위 등급일수록 보너스의 차이가 커집니다.</p>`)+J(`제품별 자동 재고 유지`,`<p>처음에는 두 번째 관리자를 채용하면 목표 재고를 설정할 수 있었습니다. 현재 조건은 ${G(`office`,`본사와 직원`)}에서 확인하세요. 설정한 수량은 제품 목록의 창고 재고 옆에 순환 화살표와 함께 표시됩니다. 대기 중인 주문부터 수거 트럭에 실린 제품까지 합산해 부족한 만큼만 생산합니다. 철도 도입 대화에서는 녹음이 없는 샘의 대사 한 줄을 뺐습니다.</p>`)+J(`구역 중앙의 가격 표지판`,`<p>지도를 돌리거나 옮겨도 가격 표지판은 각 구역 한가운데에 있습니다. 지도를 축소하면 표지판도 작아지고, 더 멀리서 보면 살 수 있는 구역에 가는 점선이 나타납니다.</p>`)+J(`발전 시설 투자 장면의 벤 음성`,`<p>〈다음 공장〉에서 벤이 센서 공장에 쓸 전력을 계산하는 첫 대사를 한국어와 영어로 다시 녹음했습니다. 자막의 첫마디부터 들을 수 있습니다.</p>`)+J(`구역 경계와 첫 연구 안내`,`<p>지도를 축소하면 매입 가능한 인접 구역의 외곽선이 한눈에 보입니다. 연구소를 준공하면 생산 효율 탭의 첫 연구를 시작하는 방법을 안내했습니다. 지금은 공공시설 연구로 안내합니다.</p>`)+J(`센서 공장 전에 발전 시설 투자`,`<p>마켓 남쪽 도로 옆 발전소는 처음부터 전력 ${$e[0]}을 공급합니다. 발전소의 냉각팬이 돌아가며 투자 단계에 따라 설비가 달라집니다. 첫 투자를 완료해 공급량을 ${$e[0]+Nn(1).steps[0].supply[0]}으로 늘린 다음 센서 공장을 지으세요.</p>`)+J(`여섯 구역과 첫 재료 상자`,`<p>창고와 본사가 있는 구역에서 무료로 시작합니다. 지도를 축소해도 인접한 구역을 골라 살 수 있습니다. 마켓 앞 도로를 발전 시설 남쪽 길과 일직선으로 맞추고 연구소 북쪽에서 철도 진입로까지 연결했습니다. 기본 건물도 함께 옮겼습니다. 직접 놓는 2차선 도로의 폭은 마켓 앞과 같습니다.</p><p>첫 건설 재료 상자를 열 때까지 인벤토리에서 개봉 방법을 안내합니다. 지민 패키지의 닫기 버튼을 패널 모서리에 맞추고 설정과 소식의 읽지 않은 숫자 표시를 없앴습니다.</p>`)+J(`첫 공장과 창고 옆 직선 도로`,`<p>새 회사의 첫 부품 공장을 서쪽으로 다섯 칸 옮겼습니다. 첫 차고지는 한 칸 넓혀 창고 바로 남쪽에 맞췄습니다. 창고 동쪽 도로를 따라 내려가면 남쪽 큰길에 닿습니다. 기존 도시의 배치와 차고지 크기는 유지됩니다.</p>`)+J(`마켓 옆 창고와 전기용품 공장 건설비`,`<p>초반에는 지도를 자유롭게 움직이고 성장 미션을 눌러 안내 위치로 돌아올 수 있습니다. 새 회사는 마켓 옆 창고에서 바로 출고합니다. 창고가 있던 곳에는 공장을 지을 수 있습니다. 기존 도시의 건물과 도로는 그대로 유지됩니다. 전기용품 공장 첫 동은 ${H(He(1,0))}, 두 번째 동은 ${H(He(1,1))}입니다. 증축 비용도 낮아진 기본 가격을 따릅니다. 첫 동 완공 전에는 트럭 업그레이드 등 선택 지출을 잠시 잠그고, 차고 수리 후에는 추가 생산으로 건설비를 소진하지 않도록 합니다.</p>`)+J(`초반 공사·생산 지원`,`<p>1장 필수 건설 단계에서 부품·전기용품·전자부품 공장과 본사에 부족한 공사비를 지원합니다. 초반 고정 주문과 충전기 미션에 필요한 제품과 하위 재료도 재고와 생산·운송 중인 수량을 제외하고 부족한 만큼 제작비를 지원합니다. 고정 주문이 끝난 뒤 현금이 바닥나면 전선 한 롤을 만들어 새 바이어에게 납품할 수 있습니다. 지원금은 매출에 포함되지 않고 예약 취소와 공장 매각은 실제 지불액을 기준으로 계산합니다.</p>`)+J(`공장 제품 카드`,`<p>모든 공장에서 가로·세로 모두 같은 크기의 카드를 두 열로 표시합니다. 제품이 세 종류면 마지막 카드를 둘째 줄 왼쪽에, 네 종류면 두 장씩 두 줄에 배치합니다. 화면 높이가 짧을 때는 그림 옆에 이름과 생산 시간, 비용, 필요 재료를 표시합니다.</p>`)+J(`건설 필터와 공장별 연구`,`<p>${G(`build`,`건설 목록`)}에서 업종·보유 여부·건설 가능 조건을 고르고 제품명으로 공장을 찾을 수 있습니다. ${G(`lab`,`연구소`)}에서는 같은 ${he.length}개 업종 아래 ${v.length}종의 공장마다 제품별 과제와 생산 특화를 고릅니다. 특화를 마치면 같은 종류의 모든 공장에 생산 속도 +2%p가 적용됩니다.</p>`)+J(`전문 공장과 첫 생산`,`<p>${G(`catalog`,`공장`)}을 16종에서 ${v.length}종으로 늘려 ${_.length}개 제품을 나눴습니다. 성장 미션 ${I.length}개에 신축과 첫 생산을 연결하고, 공사비·시간·승급 실적과 발전량, 본사 정원을 조정했습니다. 51~59레벨에는 연구소와 발전소, 창고, 공항에 쓸 자재 일부를 직전 미션에서 지급합니다. 이미 접수한 생산은 원래 공장에서 끝낼 수 있고 새 예약은 해당 제품의 전문 공장에서 받습니다.</p>`)+J(`화물 계약에서 생산과 수거`,`<p>철도 두 노선과 항만·공항의 품목마다 생산 또는 수거 버튼이 표시됩니다. 수거 요청량은 창고 재고와 운송 예정 수량을 빼고 계산합니다. 모두 보내면 운송 상태와 완납 여부를 확인할 수 있습니다.</p>`)+J(`부족한 품목과 경험치 표시`,`<p>여러 품목이 부족한 바이어 주문에서 생산을 누르면 품목을 고를 수 있습니다. 공장과 마켓의 목록 이름을 ‘부족한 품목’으로 통일했습니다. 경험치만 받을 때는 보상 창을 생략하고 경험치 바로 별이 날아갑니다.</p>`)+J(`보석으로 2배속 이용`,`<p>보석 5개로 이용하는 2배속을 30분에서 ${lt/60}분으로 늘렸습니다. 첫 무료 이용과 출석 사용권은 각각 30분입니다.</p>`)+J(`가로 화면 재화 위치`,`<p>지도 왼쪽 상단의 프로필 옆에서 현금과 보석을 확인하세요. 전력과 용수는 오른쪽 상단 설정 옆으로 옮겼습니다.</p>`)+J(`보상 팝업`,`<p>일반 주문과 특급 주문도 VIP와 같은 보상 창을 사용합니다. 현금·경험치·보석만 지급될 때도 받은 수량을 표시합니다.</p>`)+J(`관리자와 채용 공고`,`<p>공장 관리자 자리에서 대기 중인 직원을 선택하거나 ${G(`office`,`직원 관리`)}로 이동할 수 있습니다. 공고는 게임 시간 1시간마다 바뀝니다. 즉시 갱신은 보석 ${w.posting}개이며 채용 완료 카드는 다음 공고까지 남습니다. 등급별 확률과 능력치 범위를 조정하고 대표의 생산 속도 효과를 +${Br[8].value}%로 높였습니다. 관리자 50명의 초상화를 교체했습니다.</p>`)+J(`화물 계약과 보상 표시`,`<p>보내기와 추적 버튼이 바뀌어도 계약 창 크기가 유지됩니다. 여러 보상을 함께 표시할 때 아이콘과 수량을 한 쌍으로 정렬했습니다.</p>`)+J(`스토리 정리`,`<p>〈큰 주문과 작은 주문〉을 자동 재생과 다시보기에서 제외하고 해당 장면 전용 음성을 빌드에서 제거했습니다.</p>`)+J(`시간 단축 미리보기`,`<p>건설·제작·연구의 단축 창에서 단축권과 보석의 보유 수량과 사용 전후의 남은 시간을 비교할 수 있습니다. 수량을 조절하면 사용 버튼과 예상 시간이 함께 바뀝니다.</p>`)+J(`시작 부지 확대`,`<p>마켓과 창고·차고 사이의 두 필지와 가운데 도로를 시작 부지에 포함했습니다. 기존 회사도 추가 비용 없이 두 필지를 사용할 수 있으며 직접 편집한 도로는 유지됩니다.</p>`)+J(`지도 주문의 남은 시간`,`<p>지도에 표시한 바이어와 열차 주문 아래에 남은 시간을 막대로 표시합니다. 마감까지 20% 이하가 남으면 색이 바뀝니다. 기한이 없는 주문과 전량 발송을 마친 열차에는 시간 막대가 없습니다.</p>`)+J(`용수 시설 이전`,`<p>용수 시설과 확장 부지를 남서쪽 해안으로 옮기고 발전 시설 앞에서 이어지는 진입로를 냈습니다. 기존 도로와 부지, 시설 등급과 공사 진행도는 유지됩니다.</p>`)+J(`초반 업적 보상`,`<p>`+G(`routines`,`업적별 Lv.1~3 캐시`)+`를 25% 올리고 정수로 반올림했습니다. 이미 받은 단계는 다시 지급하지 않으며 Lv.4부터의 보상과 달성 조건은 그대로입니다.</p>`)+J(`지도에서 철도 주문 보기`,`<p>철도 화물 계약에서 지도 표시를 켜면 열차가 도착할 때 품목별 납품 현황이 홈 지도에 뜹니다. 1호와 2호의 요약을 눌러 각 열차의 계약을 바로 열 수 있습니다.</p>`)+J(`지도 회전 · 공장 배치와 도로 연결 · 공업용수 · 랜드마크`,`<p>홈의 배속 옆에 지도 시점을 90도씩 돌리는 버튼을 복원했습니다.</p><p>공장 상세에서 건설을 누르면 바로 지도에서 위치를 정합니다. 트럭이 드나드는 건물을 옮길 때는 입구에 도로가 없으면 알려주고 이동을 막습니다.</p><p>4-4에서는 자동 가습기에 필요한 미니 가습기 3개를 수거합니다. 먼저 수거한 수량도 인정합니다. 용수는 다음 공장이나 항만을 가동할 때 공급이 부족하면 투자를 안내합니다.</p><p>에펠탑에 경사 레일과 복층 승강기를 달고 분수와 물결을 다듬었습니다. 엠파이어 전망대의 사람과 아카렌가의 움직이는 손수레는 제거했습니다.</p>`)+J(`경험치와 시간 표시 · 랜드마크의 움직임`,`<p>홈 경험치가 길어도 목표까지 보이도록 조정했습니다. 패스, 화물 터미널 등급, 생산과 연구의 숫자를 키우고 공사 진행률과 시간 표시를 가운데 맞췄습니다.</p><p>랜드마크의 공사 크레인이 이웃 건물과 겹치지 않도록 조정했습니다. 베르사유 궁전 분수, 무역센터 깃발, 아카렌가 하역 카트, 애플파크 연못 물결, 엠파이어 전망대 관람객, 에펠탑 승강기가 움직입니다.</p>`)+J(`화물 수량 가독성`,`<p>화물 게이지의 숫자를 키웠습니다. 숫자와 삼각형이 막대의 세로 중앙에 오도록 맞추고, 영어 화면에서는 글꼴에 맞춰 숫자 높이를 따로 조정했습니다.</p>`)+J(`화물 도착 예정량`,`<p>철도·항만·공항의 품목별 납품 막대에 발송 대기 및 운송 중인 수량을 하늘색으로 표시합니다. 삼각형 오른쪽에는 모두 도착했을 때의 합계가 표시됩니다. 증축 등 수치가 달라지는 화면도 같은 삼각형으로 전후 값을 구분합니다.</p>`)+J(`애플파크`,`<p>원형 연구 캠퍼스 ${G(`skyline`,`애플파크`)}를 추가했습니다. Lv.${p.applePark.level}에 열리며 건설비는 ${H(p.applePark.cost)}, 공사 시간은 ${U(p.applePark.duration)}입니다. 준공하면 ${G(`lab`,`연구 속도`)}가 영구적으로 ${p.applePark.researchPercent}%p 올라갑니다.</p>`)+J(`제품별 연구`,`<p>당시에는 한 번에 한 과제만 진행했습니다. 완료한 제품만 제작법이 열리고, 다음 단계나 같은 단계의 다른 제품을 선택할 수 있습니다. 연구소의 직원 고용과 배치, 연구원 상품은 종료했습니다. 기존에 결제한 연구는 순서대로 이어집니다.</p>`)+J(`랜드마크 정보와 회수`,`<p>지도에서 완성된 랜드마크를 한 번 누르면 정보창에서 효과를 확인하거나 회수할 수 있습니다. 길게 누르면 위치와 방향을 바꿀 수 있습니다. 런던아이에 이어 나머지 랜드마크의 건물과 진입로, 조경을 다듬었습니다.</p>`)+J(`랜드마크 건설`,`<p>새 랜드마크는 기초와 골조 공사를 거쳐 직접 준공하면 효과가 적용됩니다. `+G(`skyline`,`랜드마크 도감`)+`에서 건물별 공사 시간을 확인하세요. 이미 지은 랜드마크는 무료로 즉시 재배치할 수 있습니다.</p>`)+J(`열차 효과음`,`<p>진입·출발·통과 소리를 실제 열차 녹음으로 교체했습니다.</p>`)+J(`공장 관리자 표시`,`<p>공장 이름은 한 줄로 표시하고 별 등급은 이름 아래에 배치합니다. 왼쪽 위에 관리자 초상화를 크게 표시합니다. 빈자리는 사람 실루엣으로, 5성에서 열리는 자리는 자물쇠와 ★5로 구분합니다.</p>`)+J(`화물 계약 조작`,`<p>제품을 누르면 생산 화면으로 이동합니다. 품목별 납품 버튼은 1개 넣기와 전부 넣기로 고정했습니다.</p>`)+J(`노선별 건설과 완제품 운송`,`<p>철도 Lv.15(3-9), 항만 Lv.30(6-14), 공항 Lv.60(13-8)으로 건설 레벨과 개통 미션을 조정했습니다. 역사 비품은 6개에서 15개로, 첫 열차는 2종 7개에서 완제품 3종 18개로 늘었습니다. 항만에는 하역 장비, 공항에는 첨단 설비를 납품합니다. 이미 착공한 시설과 운송 중인 주문은 기존 조건을 유지합니다.</p>`)+J(`지도 안내와 열차 효과음`,`<p>랜드마크 정보와 배치 경고를 구분하고 도시·도로 안내를 통일했습니다. 열차 진입·출발·통과 시 작은 효과음이 들립니다.</p>`)+J(`패키지 상품 표시`,`<p>건설·성장·SSS 직원 패키지의 대표 이미지와 구성품, 구매 가격을 구분해 표시합니다. 가격과 지급 수량은 그대로입니다.</p>`)+J(`연구 완료와 결과 확인`,`<p>연구 시간이 끝나면 완료를 기다립니다. 연구소에서 연구 완료를 누르면 효과와 경험치가 적용되고 연구 결과가 표시됩니다.</p>`)+J(`화면별 탭과 건설 목록`,`<p>선택한 탭과 내용을 같은 색과 테두리로 연결했습니다. 랜드마크 카드에서 이름과 부지 크기, 효과를 구분해 볼 수 있습니다.</p>`)+J(`공장 등급별 생산 칸과 관리자`,`<p>일반 생산과 완성품 보관은 각각 2칸에서 시작해 4성까지 별 하나마다 한 칸씩 늘어납니다. 5성은 5칸을 유지하고 두 번째 관리자 자리가 열립니다. 관리자 정원은 공장당 최대 2명입니다. 잠긴 자리에 해금 등급을 표시합니다. 이전 배치가 새 정원을 넘으면 대표를 우선하고 직원 목록 순서대로 자리를 유지합니다. 초과 인원은 등급을 유지한 채 본사에서 대기합니다. 이전에 예약한 생산과 완성품은 그대로 유지됩니다. 새 한도보다 많은 경우 빈칸이 생기면 추가로 이용할 수 있습니다.</p>`)+J(`철도 건설 자재 납품 순서`,`<p>${$(`route0`)}에 진입하고 발전 시설을 완공해 여유 전력을 ${D[0].demand[0]} 이상 확보하면 철도 이야기가 먼저 나옵니다. 대화를 마치거나 건너뛴 뒤 품목별 보내기와 보유분 보내기가 열립니다. 이미 납품한 수량은 유지됩니다.</p>`)+J(`에펠탑과 철도 납품`,`<p>Lv.${p.lattice.level}에 에펠탑이 열립니다. 부지는 ${p.lattice.n}×${p.lattice.n}칸이며 건설 비용은 ${H(p.lattice.cost)}입니다. 1호·2호 열차의 철도 수입이 ${p.lattice.railPercent}% 늘어납니다. 기존 에펠 광장 보유 회사에는 새 외관과 효과를 바로 적용합니다.</p>`)+J(`엠파이어 스테이트 빌딩과 본사 채용`,`<p>Lv.${p.empire.level}에 열리는 ${G(`skyline`,`엠파이어 스테이트 빌딩`)}의 부지는 ${p.empire.n}×${p.empire.n}칸이며 건설 비용은 ${H(p.empire.cost)}입니다. 다음 채용 공고와 재공고부터 지원자가 ${w.applicants}명에서 ${w.applicants+p.empire.applicants}명으로 늘어납니다.</p><p>모든 회사의 ${G(`office`,`본사 직원 정원`)}을 1성부터 5성까지 ${Dr.map(e=>e.seats+`명`).join(` → `)}으로 늘렸습니다. 기존 직원과 면접 후보는 유지됩니다.</p>`)+J(`업그레이드 버튼`,`<p>업그레이드 조건을 충족하면 버튼에 빛이 흐르고 금빛 화살표가 위아래로 움직입니다. 업그레이드할 수 있는 동안 표시가 이어집니다.</p>`)+J(`랜드마크별 보유 효과`,`<p>랜드마크 탭과 `+G(`skyline`,`랜드마크 도감`)+`에 보유 효과가 있는 `+Object.keys(p).length+`종을 모았습니다. 이전에 구입한 나머지 건물은 꾸미기 탭으로 옮겼으며 위치와 자산 가치를 유지합니다.</p>`)+J(`코스모 스피어 제품 광고`,`<p>지구와 별빛 사이에 생산품 광고가 나타납니다. 처음 건설하면 VIP를 포함한 모든 마켓 주문의 판매가가 `+p.sphere.salePercent+`% 오릅니다. 효과는 광고 장면이 바뀌어도 유지됩니다.</p>`)+J(`베르사유 궁전 조기 해금`,`<p>베르사유 궁전의 해금 레벨을 19에서 18로 앞당겼습니다. 첫 건설비는 $5,000이며 처음 지을 때 바이어 자리가 한 칸 늘어납니다.</p>`)+J(`런던아이와 소네바 자니`,`<p>7×4칸 런던아이는 다음 바이어의 방문 대기를 20% 줄이고, 소네바 자니는 바이어가 더 오래 머무르게 합니다. 바이어 자리를 늘리는 첫 랜드마크는 베르사유 궁전이며, 월드 트레이드 센터도 같은 효과가 있습니다.</p>`)+J(`아카렌가 창고`,`<p>철도 남쪽에 붉은 벽돌 창고 두 동과 광장이 있는 8×6칸 랜드마크입니다. 첫 건설 시 공용 창고에 `+p.akarenga.storageSlots+`칸이 추가됩니다. 건설 조건과 비용은 `+G(`skyline`,`랜드마크 도감`)+`에서 볼 수 있습니다.</p>`)+J(`랜드마크를 통한 바이어 확장`,`<p>베르사유 궁전과 월드 트레이드 센터를 준공하면 각각 바이어가 한 명 더 찾아옵니다. 스카이베이 호텔은 세 동 위에 인피니티풀이 펼쳐지는 10×5칸으로 바꿨습니다.</p>`)+J(`업적 달성 표시`,`<p>보상을 받기 전에는 달성한 단계와 가득 찬 막대를 유지합니다. 보상을 받으면 같은 자리에서 다음 목표가 나타나고 그동안 쌓은 실적만큼 막대가 차오른 뒤 목록이 정렬됩니다. 모션 줄이기를 사용하면 즉시 바뀝니다.</p>`)+J(`마켓 주문 미리보기`,`<p>마켓에서 지도에 주문 표시를 켜면 지도에서 바이어와 요청 제품, 납품 가능 여부를 확인하고 해당 주문을 바로 열 수 있습니다.</p>`)+J(`회사 국기와 랭킹`,`<p>회사 이름을 정할 때 국기를 선택하고 본사에서 무료로 바꿀 수 있습니다. 랭킹에는 각 회사의 국기를 표시하며, 초반 약 30분의 회사 가치에 맞춰 하위권 점수를 조정했습니다.</p>`)+J(`일일 미션과 업적 버튼`,`<p>가로 화면에서 두 창의 닫기와 모두 받기 버튼을 오른쪽 위에 맞췄습니다. 세로 화면에서는 목록 아래에 표시합니다. 업적은 메달, 랭킹은 트로피로 구분합니다.</p>`)+J(`지도 상단 정보와 한정 상품`,`<p>회사 정보 바의 모서리를 다듬고 캐시와 보석 아이콘을 숫자 배경보다 크게 표시합니다. 전기와 물은 각각 사용량과 공급량을 보여 주며, 공급이 부족하면 주황색으로 바뀝니다. 배속은 하늘색 바 위에 현재 배율을 직접 표시합니다. 한정 상품과 남은 시간은 지도 왼쪽에, 일일 미션과 업적은 오른쪽에 표시됩니다.</p>`)+J(`십자형 대로와 도로 편집`,`<p>철도와 항만을 4차선 대로로 연결하고 외곽 순환도로를 없앴습니다. 철도 하역장의 출구를 둥글게 다듬고, 항만 경사로에 맞춰 트럭이 오르내립니다. 일반 도로를 놓거나 지우면 주변 연결에 맞춰 직선·곡선·교차로 타일이 자동으로 바뀝니다. 건물 기단의 모서리를 둥글게 다듬고, 공항 화물 진입로의 폭을 일정하게 맞췄습니다. 연구소와 마켓의 진입로에 곡선을 적용하고 발전 시설 내부 작업로를 외부 도로와 이었습니다. 발전 시설은 서쪽으로 두 칸 옮겼습니다. 기본 일반 도로도 편집할 수 있습니다. 대로와 연결이 끊기는 편집은 적용되지 않습니다.</p>`)+J(`기존 랜드마크 7종 외관 개선`,`<p>스카이라인 타워의 금빛 장식, 오페라 하우스의 수변 데크, 에펠 광장의 이중 아치, 세일 호텔의 수영장을 다듬었습니다. 비취 타워의 정원과 쌍둥이 타워의 연결교, 크라운 스파이어의 분수도 `+G(`skyline`,`랜드마크 도감`)+`에서 확인하세요. 해금 레벨과 건설비는 그대로입니다.</p>`)+J(`남쪽 부지 확장`,`<p>중앙 대로에서 남북 외곽도로까지의 거리를 같게 맞췄습니다. 남쪽에 부지 21곳을 추가하고 항만과 용수 시설을 새 해안으로 옮겼습니다. 기존 건물과 도로는 그대로입니다.</p>`)+J(`일일 미션과 업적 분리`,`<p>일일 미션은 Lv.3에, 업적은 누적 100 XP에 열립니다. 지도에서 알림과 보상을 따로 확인하고 `+G(`routines`,`업적 목록`)+`에서 다음 레벨에 가까운 목표부터 볼 수 있습니다.</p>`)+J(`세계 랜드마크 외관 개편`,`<p>달빛 누각의 팔작지붕과 돌기둥, 황금 원형극장의 층층이 쌓인 아치, 스카이베이 호텔 세 동을 잇는 수영장, 실버 피크의 은빛 외벽을 다듬었습니다. `+G(`skyline`,`랜드마크 도감`)+`에서 바뀐 8종을 확인하세요. 부지와 건설비, 해금 레벨은 그대로입니다.</p>`)+J(`세계 랜드마크 8종 추가`,`<p>달빛 누각, 황금 원형극장, 로열 클락, 스카이 가든, 코스모 스피어, 스카이베이 호텔, 실버 피크, 페어리 캐슬을 추가했습니다. `+G(`skyline`,`랜드마크 도감`)+`에서 18종의 모습과 건설비를 비교하세요.</p>`)+J(`업적별 반복 요구량`,`<p>풀가동은 Lv.10, 조립의 달인과 창고 전문가는 Lv.8, 물류의 달인과 성장의 발자취는 Lv.7부터 요구량이 고정됩니다. 기존에 달성한 레벨과 미수령 보상은 유지됩니다. `+G(`routines`,`업적별 목표와 보상`)+`에서 확인하세요.</p>`)+J(`반복 업적과 일일 미션`,`<p>`+G(`routines`,`업적 12종`)+`은 달성할 때마다 레벨이 오르고 캐시를 계속 받을 수 있습니다. 일일 미션에 업적 1회 달성을 추가했습니다.</p>`)+J(`생산과 완성품 칸`,`<p>공장 화면에서 칸 너비를 일정하게 맞췄습니다. 지금 사용할 수 있는 칸과 다음 한 칸의 해금 등급만 표시합니다.</p>`)+J(`회사 레벨로 열리는 건물`,`<p>공장과 본사, 연구소, 발전·용수 시설의 첫 건설과 운송 시설의 준비를 회사 레벨로 통일했습니다. `+G(`build`,`첫 건설 레벨표`)+`에서 관련 미션을 확인하세요. 기존에 열린 건물은 계속 지을 수 있습니다.</p>`)+J(`시작 도로와 건설 목록`,`<p>새 게임에서 두 공장 사이의 길을 큰길까지 다섯 칸 연장했습니다. 두 번째 공장을 완공하기 전에도 공장 카드가 건설 창 안에서 스크롤됩니다.</p>`)+J(`세계 건축에서 영감을 받은 랜드마크`,`<p>스카이라인 타워의 외관을 아르데코풍으로 바꿨습니다. 기존 소유권과 위치는 유지됩니다. 레벨 48부터 59까지 오페라 하우스와 쌍둥이 타워 등 랜드마크 여섯 종이 추가로 열립니다. `+G(`skyline`,`랜드마크 도감`)+`에서 부지 크기와 가격을 확인하세요.</p>`)+J(`공원과 랜드마크`,`<p>빈 땅의 + 표시를 정리했습니다. 하단 건설에서 분수와 공원을 차례로 열고 랜드마크 탭의 런던아이, 베르사유 궁전, 소네바 자니와 타워를 배치할 수 있습니다.</p>`)+J(`직원 능력치 조정`,`<p>당시 일반 관리자의 수거 경험치 기본 효과를 B부터 SSS까지 `+Vr.map((e,t)=>T(1,t).value+`%`).join(` · `)+`로 맞췄습니다. 지민은 모든 공장에서 생산 속도 `+as()+`를 제공합니다. 특화 공장 추가 효과는 SS +2%p, SSS +4%p입니다. 연구원의 기본·특화 효과도 짝수로 조정했습니다. 기존 직원에게도 적용되며 채용 확률과 비용은 그대로입니다.</p>`)+J(`지도 주문 종류와 미션 카드`,`<p>지도 주문 카드에서 VIP·할증·특급 등 주문 종류를 바로 확인할 수 있습니다. 세로 화면에서는 성장 미션 카드를 10% 줄였습니다.</p>`)+J(`지도 상점과 타임딜`,`<p>상점을 지도 왼쪽으로 옮기고 진행 중인 타임딜을 상점 바로 아래에 배치했습니다. 양쪽 메뉴의 아이콘 크기를 맞췄습니다.</p>`)+J(`패키지와 관리자 지민`,`<p>상점에 패키지별 일러스트가 추가됐습니다. 레벨 10 타임딜은 지도 왼쪽 지민 아이콘에서 남은 시간을 확인하고 열 수 있습니다. 팝업에서도 남은 시간이 줄어들며, 구매 버튼과 한정 시간 문구 사이에 여백을 추가했습니다. SSS 지민의 생산 속도 보너스는 `+as()+`입니다. 기존 보유자에게도 적용됩니다. 이 패키지에서만 영입하며 일반 채용 공고에는 등장하지 않습니다.</p>`)+J(`건설 메뉴와 도로 편집`,`<p>하단 건설에서 공장, 공공시설, 꾸미기, 랜드마크를 고릅니다. 도로 편집에서 끌어서 여러 칸을 추가하거나 삭제할 수 있습니다. 되돌리면 마지막 드래그만 취소됩니다. 저장하려면 건물 입구가 큰길과 연결되어 있어야 합니다.</p>`)+J(`주문 납품과 구역 표지`,`<p>진행 중인 주문 납품 미션을 누르면 마켓이 바로 열립니다. 구역 매입 표지는 앞 건물을 가리지 않는 곳에 표시합니다.</p>`)+J(`새 게임과 2배속 안내`,`<p>새 게임의 성별 선택이 본사 설립 시 기본 아바타에 반영됩니다. 2배속 첫 사용 전에 효과와 출석 사용권을 안내합니다.</p>`)+J(`도로 편집`,`<p>전기용품 공장 오른쪽 도로가 큰길까지 이어집니다. 도로를 길게 눌러 한 칸을 옮기고 저장하세요. 건설 메뉴에서도 도로를 편집할 수 있습니다. 건물과 도로를 놓을 때 효과음이 납니다.</p>`)+J(`직원 배치 효과음`,`<p>공장이나 연구소에 직원을 배치할 때 한 번 울립니다. 선택하거나 배치를 해제할 때는 울리지 않습니다.</p>`)+J(`건물 이동`,`<p>본사는 5×5칸을 사용합니다. 건물을 길게 눌러 끌면 녹색과 빨간색으로 배치 가능 여부를 보여 줍니다. 확인하면 저장되고 X를 누르면 원래 자리로 돌아갑니다. 구역 매입과 편집에 들어갈 때 현재 지도 시점이 유지됩니다.</p>`)+J(`시작 부지와 구역 매입`,`<p>처음 여섯 칸은 무료입니다. 3×2 구역별로 가격이 고정되고, 구매 전 지도에 점선으로 범위를 표시합니다. 기존에 일부만 소유한 구역은 나머지 땅도 추가 비용 없이 사용할 수 있습니다.</p>`)+J(`동시 상하차와 도로 연결`,`<p>창고 문마다 상하차를 진행하고 출차 시점을 따로 조정합니다. 차고지는 수리 전후 모두 부지를 채웁니다. 창고 진입로는 부지 경계에서 도로와 맞닿고, 입출고구가 늘어나면 그 폭에 맞춰 도로 가장자리의 흰 선이 끊깁니다.</p>`)+J(`창고 6×6`,`<p>9단계까지 입고·출하 순으로 문을 한 곳씩 추가합니다. 이전 버전의 추가 창고는 통합되었습니다.</p>`)+J(`공장별 부지 크기`,`<p>초반은 5×5칸, 29레벨 백색가전 공장부터는 6×5칸, 41레벨 웨이퍼 소재 공장부터는 6×6칸을 사용합니다. 한 칸 폭 도로에 출입구를 맞춰 건설하고 빈 공간에 장식을 배치할 수 있습니다.</p>`)+J(`3장 물류망 구축`,`<p>${$(`route0`)} 철도, ${$(`route1`)} 항만, ${$(`route2`)} 공항 순서로 세 노선을 엽니다. 발전 시설 하나로 시작하며 각 노선에서 3단계 건설과 첫 화물 완납을 진행합니다. 공항 개통비는 ${H(hn[2].cost)}입니다. 기존 현장 납품은 같은 단계에 반영하며 진행 중인 화물은 기존 품목으로 마칩니다. ${G(`growth`,`건설 및 화물표`)}</p>`)+J(`철도 건설`,`<p>옛 역 부지는 선로가 없는 상태로 시작합니다. 1단계 건설 자재를 모두 납품하면 선로와 철교가 놓입니다.</p>`)+J(`이야기 배경`,`<p>창고 수리 전에는 파손된 지붕이, 차고 수리 전에는 리프트 위의 트럭이 보입니다. 철도가 개통되기 전에는 벤과 함께 옛 역 부지를 살펴봅니다.</p>`)+J(`연구와 로봇 이야기`,`<p>교수의 전화가 끝나면 공장 작업장에서 준을 만납니다. 이후 반도체와 고속 카메라 이야기는 각각 전자설계실과 정밀검사실에서 이어집니다.</p>`)+J(`첫 연구원 준`,`<p>운반 로봇 미션에서 준을 무료로 채용하고 연구소에 배치할 수 있습니다. 기존 회사의 연구원과 채용 권한은 유지됩니다.</p>`)+J(`이야기 음성`,`<p>한국어와 영어로 각각 120개 대사를 들을 수 있습니다. 전자설계실과 정밀검사실, 〈다른 공장의 시작〉에서도 준과 샘의 목소리가 이어집니다. 〈로봇을 만드는 이유〉에서는 교수의 전화부터 준의 면접까지 아홉 컷 모두 음성이 나옵니다. 에블린의 주문과 창고 수리 대화는 상황에 따라 다른 음성이 재생됩니다.</p>`)+J(`〈창문 없는 건물〉`,`<p>대학에서 교수와 상담한 뒤 마켓 뒤 시험동을 연구소로 리모델링합니다. 한국어와 영어는 여섯 대사에 음성이 나옵니다. 완공하면 연구할 분야를 직접 고릅니다.</p>`)+J(`지도 조작과 팝업`,`<p>설명서와 소식은 오른쪽 위 설정에서 엽니다. 팝업의 X를 누르면 이전 화면으로, 첫 화면에서는 지도로 돌아갑니다. 게임 일시정지와 재생은 왼쪽 위에서 조작합니다.</p>`)+J(`〈첫 출근〉 한국어·영어 음성`,`<p>본사에서 샘을 면접하고 무료 채용을 확정하면 마지막 대사가 이어집니다. 게임 정보 → 이야기 → 첫 출근에서 다섯 대사를 다시 들을 수 있습니다.</p>`)+J(`회사명 확인`,`<p>게스트와 Google 계정이 같은 회사명 목록을 사용합니다. 오프라인에서 정한 이름이 중복되면 진행 상황을 유지한 채 회사명만 변경합니다.</p>`)+J(`로딩 화면`,`<p>긴 로딩 바 위에 팁만 표시합니다.</p>`)+J(`전선 명칭 통일`,`<p>부품 공장의 첫 제품 이름을 전선으로 통일했습니다. AC 전원선은 별도 제품입니다.</p>`)+J(`영어 음성 추가`,`<p>로지와의 첫 만남, 벤과의 창고 대화, 로지의 첫 주문에 영어 음성 12개를 적용했습니다. 벤의 견적과 로지의 주문 자막을 녹음에 맞췄습니다. 게임 정보 → 이야기에서 다시 들을 수 있습니다.</p>`)+J(`〈저 간판부터〉 한국어 음성`,`<p>첫 공장 완공 후 로지가 전선 한 롤을 주문하는 장면에 한국어 음성과 자막을 적용했습니다. 게임 정보 → 이야기에서 다시 볼 수 있습니다.</p>`)+J(`창고 대화 한국어 음성`,`<p>창고에서 전선을 찾는 주인공과 벤의 대사 네 줄에 한국어 음성을 추가했습니다. 벤의 견적 안내 자막을 녹음에 맞췄습니다.</p>`)+J(`완제품과 창고 재고를 반영한 주문`,`<p>${G(`market`,`마켓`)}에서 완제품 주문이 늘었습니다. 일부 바이어는 창고에 남은 물량에 맞춰 주문합니다. 기존 주문과 매입 단가는 유지됩니다.</p>`)+J(`미니 가습기와 기본 기판`,`<p>${K(`C2`)} 한 대에 전원용 ${K(`A2`)} 1개와 무드등용 ${K(`A6`)} 1개가 필요합니다. 조립비는 ${H(g.C2.fee)}, 부품 제작비를 포함한 원가는 ${H(g.A2.fee+g.A6.fee+g.C2.fee)}입니다. 탁상등과 가습기에 함께 쓰이는 LED 모듈은 제작 시간을 40초에서 ${g.A6.seconds}초로 줄였습니다. ${K(`A9`)} 한 장의 제작 시간은 15초에서 ${g.A9.seconds}초로 늘었습니다. 철도 반복 주문 5건은 운송 시간을 확보하도록 조정했습니다. 납품을 시작한 주문은 그대로 유지됩니다.</p>`)+J(`멀티탭 조립`,`<p>부품 공장에서 ${K(`B1`)}을 만들고 전기용품 공장에서 ${K(`A3`)}을 조립합니다. 전원선 제작은 ${g.B1.seconds}초, 멀티탭 조립은 ${g.A3.seconds}초 걸립니다. 에블린의 두 번째 주문은 멀티탭 2개와 USB 단자 1개입니다. 레벨 4에는 멀티탭과 유선 충전기, 레벨 5에는 LED 모듈이 열립니다. 철도 주문 세 건은 공장별 작업 시간을 고려해 수량이나 표시 순서를 조정했습니다.</p>`)+J(`첫 대화 한국어 음성`,`<p>마켓에서 로지와 주인공이 나누는 대사 다섯 줄의 한국어 음성을 교체하고, 간판 수리에 쓸 전선을 부탁하는 로지의 자막을 녹음에 맞췄습니다.</p>`)+J(`대화 진행`,`<p>이전 대화 도중 게임을 닫아도 게스트로 다시 시작할 수 있습니다. ‘다음’은 바로 다음 대사로 넘어가고, 대사 본문을 누르면 남은 글자가 한 번에 보입니다.</p>`)+J(`첫 장면 음성`,`<p>첫 독백과 견적을 본 뒤의 속마음은 괄호로 표시합니다. 마켓에서 로지가 말을 거는 순간부터 창고로 이동하기 전까지 한국어와 영어 대사 다섯 줄에 음성이 나옵니다. 일본어와 중국어 간체는 자막으로 진행합니다.</p>`)+J(`레벨별 제품 해금`,`<p>회사 레벨 1부터 ${Se}까지 매 레벨 새 제작법이 열립니다. 배터리 팩은 레벨 ${g.B3.level}부터 열리며, 미션보다 먼저 수거한 제품도 실적에 포함됩니다.</p>`)+J(`성장 미션 해금`,`<p>앞선 목표의 보상을 받으면 다음 미션이 시작됩니다. ${G(`growth`,`미션 표`)}의 번호를 누르면 해당 목표, 보상, 새로 열리는 시설과 처음 필요한 제품을 확인할 수 있습니다. 별도 미션이 없는 콘텐츠는 ${G(`levels`,`회사 레벨`)}에 따라 열립니다.</p>
      <p>전선 네 롤은 두 롤씩 두 번 수거합니다. 차고를 수리하고 ${$(`plant1`)}에 들어가면 전기용품 공장 건설로 이어집니다. 첫 부품 공장 업그레이드는 ${$(`partsUpgrade`)}에서 시작합니다.</p>
      <p>대화를 건너뛰어도 다음 행동은 같습니다. 연구가 필요한 제품은 해당 공장의 제품 연구로 이어집니다.</p>`)+J(`기본 기판과 두 번째 공장`,`<p>레벨 7부터 2성 부품 공장에서 기본 기판을 만듭니다. 기판 공장의 보드 9종에 각각 한 장씩 들어갑니다. 두 번째 부품 공장은 레벨 `+x[0][0]+`, 두 번째 전기용품 공장은 레벨 `+x[1][0]+`에 열립니다.</p>`)+J(`일일 미션과 출석 보상 직접 수령`,`<p>일일 미션에서 보상 받기 또는 모두 받기를 눌러 코인과 포인트를 받습니다. 레벨 8부터 지도 오른쪽 출석부에서 직접 받은 날만 출석으로 기록하며, 7일차 다음에는 1일차부터 반복합니다.</p>`)+J(`연구원 속도 조정`,`<p>연구원 공통 속도 보너스를 +5%로 조정했습니다. 전공이 맞는 SSS 속도형 연구원은 최대 +29%입니다. 연구소 증축 효과와 연구비 할인, 연구 경험치 보너스는 유지됩니다.</p>`)+J(`공항 3단계 납품 개통`,`<p>${$(`route2`)}부터 활주로와 터미널을 준비하고, 개통 조건을 충족하면 항공기 입항에 필요한 장비를 보낼 수 있습니다. 납품 수량과 개통비 ${H(hn[2].cost)}은 유지하고 신규 공항의 공사 대기 시간을 없앴습니다.</p>`)+J(`항만 3단계 납품 개통과 SSS 관리자`,`<p>항만은 ${$(`route1`)}부터 부두와 하역 설비를 준비하고, 개통 조건을 갖춰 마지막 화물 처리 장비를 보내면 즉시 개통됩니다. 기존에 공사 중인 항만은 그대로 완공할 수 있습니다. SSS 관리자 패키지의 첫 추천은 리나입니다.</p>`)+J(`바이어 매입가 인상`,`<p>마켓의 일반·할증·혼합·VIP 주문 매입가를 10% 올렸습니다. 제작비와 화물 계약, 최종 계약의 보상은 그대로입니다.</p>`)+J(`본사 설립비 인하`,`<p>본사 설립비를 $650에서 ${H(w.price)}로 낮췄습니다. 새 부지를 매입하며 본사를 이전할 때는 땅값에 이전비 ${H(Math.ceil(w.price/10))}가 추가됩니다. 부지 매입가와 본사 증축비는 그대로입니다.</p>`)+J(`출석부와 사용권 분리`,`<p>지도에서 출석부를 열고 내 정보에서 2배속 사용권을 사용할 수 있습니다.</p>`)+J(`대표 얼굴 선택`,`<p>남녀 각 8명을 두 줄에 배치했습니다. 여성 마지막 칸에는 새 얼굴이 표시되고, 기존 대표의 외모는 직접 변경하기 전까지 유지됩니다.</p>`)+J(`대표 아바타 추가`,`<p>여성 대표 얼굴을 한 명 더 추가했습니다. 새 얼굴에도 네 가지 머리 모양과 머리색, 피부색, 눈동자 색을 적용할 수 있습니다.</p>`)+J(`항만 선적과 출항`,`<p>새 부두와 등대, 화물선을 추가했습니다. 항만에 도착한 화물만 크레인으로 배에 싣습니다. 이어하기에서는 이미 실린 컨테이너를 다시 옮기지 않습니다.</p>`)+J(`정원 마감 시 교체 채용`,`<p>본사 정원이 차도 모집 공고와 재공고가 가능합니다. 지원자를 고른 뒤 기존 직원 한 명을 선택해 교체할 수 있습니다.</p>`)+J(`관리자 능력 상향`,`<p>생산 속도, 제작비 절감, 판매가, 수거 경험치 효과가 B·A·S급은 2%p, SS·SSS급은 3%p 올랐습니다. 대표도 SS급 기준을 적용합니다. 특화 공장 추가 효과와 연구원 능력은 그대로입니다.</p>`)+J(`공장 직송과 복선 증설`,`<p>철도·항만·공항 계약에 필요한 완성품을 공장에서 바로 보낼 수 있습니다. 철도 Lv.4에 복선 증설 탭이 열리고 세 단계의 진행 상황을 그림으로 확인할 수 있습니다. 건설 재료 상자는 한 개씩 또는 같은 등급 전부를 열 수 있습니다.</p>`)+J(`철도 자재 알림과 제품별 생산 바로가기`,`<p>철도 1단계에 남은 자재가 모두 모이면 지도에 납품 알림이 표시됩니다. 알림을 누르고 보유분 보내기로 납품하세요. 마켓에서 주문 품목을 누르면 준비 수량과 재료를 확인할 수 있습니다. 생산하러 가기를 누르면 해당 공장의 제품 칸이 강조됩니다.</p>`)+J(`철도 건설 자재 감소`,`<p>철도 1단계에 필요한 자재를 절반으로 줄였습니다. 철골 6개, 벽돌 5개, 시멘트 4개로 부지 공사를 마칠 수 있습니다. 설비 자재와 역사 비품 수량은 그대로입니다.</p>`)+J(`철도 1단계 시작 조건`,`<p>${$(`route0`)} 진입, 발전 시설 완공, 여유 전력 ${D[0].demand[0]} 이상이 필요합니다. 미션 3-14의 모터 권선 수거 보상을 받으면 첫 철도 운송 미션에 진입합니다.</p>`)+J(`본사 설립 준비금`,`<p>${Oo.index+1}번째 가이드 미션인 누적 매출 ${H(Oo.target)}의 보상에 ${H(Oo.cash)}를 추가했습니다. 기존 ${jo[Oo.part]} 1개와 ${Oo.xp} XP도 함께 받습니다. 준비금은 매출에 포함되지 않습니다.</p>`)+J(`철도 복선 증설과 화물 계약`,`<p>철도 주문을 역 등급에 따라 24·32·40개로 조정했습니다. 완납 시 기본 상품 대금과 고급 자재 상자 2개, 보석 2개를 받습니다. 누적 50회 완납 후 3단계 공사로 열차를 한 대 더 운행할 수 있습니다. 보석으로 다음 열차의 대기 시간을 줄일 수 있습니다.</p>`)+J(`철도 하역장과 무료 즉시 완료`,`<p>역사 앞에 하역장 네 곳과 진입·출차 도로를 연결했습니다. 열차 보기에서 실제 납품에 따라 크레인이 컨테이너를 화차에 싣는 모습을 볼 수 있습니다. 부지 가격은 동전 표지판을 눌러 확인합니다. 생산과 건설은 30초 이하에서 시설 화면에만 무료 표시가 나타나며 첫 완료 시 다음부터 확인창을 생략할 수 있습니다.</p>`)+J(`내 정보와 인벤토리`,`<p>왼쪽 위 회사 정보를 누르면 내 정보가 먼저 열립니다. 건설 재료 상자와 단축권은 인벤토리에서 선택해 사용합니다. 창고에는 제품과 개봉한 건설 자재만 표시합니다.</p>`)+J(`철도 단계별 납품과 미션 게시판`,`<p>철도는 자재와 제품을 세 단계로 나눠 납품합니다. 각 단계를 완료하면 역 모습이 바뀌고 3단계가 끝나면 즉시 개통됩니다. 일일 미션은 레벨 3부터 시작합니다.</p>`)+J(`철도 개통과 용수 시설`,`<p>철도는 전기를 ${D[0].demand[0]}만큼 사용하며 물은 쓰지 않습니다. 용수 시설은 ${$(`grid2`)}부터 지을 수 있습니다.</p>`)+J(`해안 발전·급수 시설`,`<p>`+G(`skyline`,`건물 도감`)+`에서 발전 시설과 급수 시설의 1~5단계 외관을 비교할 수 있습니다. 3단계부터 옆 부두에도 설비가 들어섭니다. 투자 조건과 공급량은 유지됩니다.</p>`)+J(`부품·전기용품 공장 추가 건설`,`<p>두 번째 부품 공장은 레벨 `+x[0][0]+`, 두 번째 전기용품 공장은 레벨 `+x[1][0]+`에 열립니다. 세 번째 동은 각각 레벨 `+x[0][1]+`과 `+x[1][1]+`에 열립니다. 기존 공장과 건설 중인 공장은 유지됩니다.</p>`)+J(`창고 확장 용량 조정`,`<p>`+G(`storage`,`창고 단계별 용량`)+`의 누적 증가량을 약 15% 줄였습니다. 기본 36칸, 첫 확장 53칸, 최종 464칸입니다. 미션 보너스와 기존 재고, 운송 중인 물량은 유지됩니다. 한도를 넘은 경우 빈칸이 생기면 새로 수거할 수 있습니다.</p>`)+J(`7일 출석 보상`,`<p>레벨 `+st[2]+`에 2배속을 열면 출석이 시작됩니다. 매일 2배속 30분 사용권 한 장과 추가 보상을 받으며, 7일차에 특급 상자를 받은 뒤 다시 1일차로 이어집니다. 일일 미션 40점 보상은 제작 단축권 한 장입니다.</p>`)+J(`2배속 30분 사용권`,`<p>레벨 8부터 첫 30분을 무료로 이용하고 당시에는 사용권 1장과 보석 5개 모두 30분씩 제공했습니다. 일반 게임의 배속은 1배속과 2배속으로 정리했습니다.</p>`)+J(`일일 미션 바로가기와 상점 혜택`,`<p>일일 미션을 누르면 관련 화면으로 이동합니다. 목표마다 보상 받기를 누르면 10점과 100코인을 받고 누적 보상으로 기본 상자, 건설·제작·연구 단축권 각 1장, 마지막으로 고급 상자를 받습니다. 창고 입고 대신 플레이 30분을 집계합니다. 레벨 패스를 100까지 확장하고 레벨 10부터 상점에서 매일 무료 보석 1개를 제공합니다. 레벨 10 달성 시 48시간 타임딜이 열리고 SSS 관리자 패키지 구매 후 SSS 연구자 패키지가 표시됩니다.</p>`)+J(`일일 미션 개편`,`<p>`+G(`routines`,`일일 미션`)+`에서 모든 레벨에 같은 8개 목표를 제공합니다. 일반·VIP 바이어 주문을 구분하고 채용공고와 철도 주문을 추가했습니다. 주간 미션을 종료하며 이미 달성한 미수령 주간 보상은 한 번 지급합니다.</p>`)+J(`공공시설 확장과 운송 시설 착공`,`<p>${G(`storage`,`창고`)} 첫 확장에 필요한 자재는 ${No(rn(0))}입니다. ${G(`market`,`시설별 자재표`)}에서 본사·연구소·발전·용수 시설의 단계별 요구량을 비교하세요.</p><p>${hn.map((e,t)=>G(`growth`,V.t(D[t].key))+` `+Po(e.parts)+`개`).join(` · `)}의 자재와 각 시설의 지정 제품이 필요합니다. 이미 시작한 공사에는 추가 자재가 들지 않습니다.</p>`)+J(`상점 패키지 가치`,`<p>${G(`shop`,`건설·성장 패키지`)} 전 단계와 SSS 관리자 패키지의 보상을 기본 보석 가격의 200%로 맞췄습니다. 대량 구매 보너스와 관리자 가치는 계산에서 제외합니다. 기존 구매 기록과 이미 받은 보상은 유지됩니다.</p>`)+J(`센서 공장과 발전 시설 투자`,`<p>${G(`build`,`센서 공장과 발전 시설`)}에서 첫 투자 시점과 공급량을 확인하세요. 센서 공장 완공 후에는 발전 시설에 첫 투자를 마쳐야 다음 공장을 지을 수 있습니다. ${G(`office`,`관리자`)}의 전력 절감 능력은 제작비 절감으로 바뀌었습니다.</p><p>${G(`levels`,`레벨업 코인`)}은 Lv.3부터 레벨마다 ${H(Ne[4]-Ne[3])}씩 늘어납니다.</p>`)+J(`가전과 전자기기 생산라인`,`<p>${G(`catalog`,`공장 `+ze.length+`종과 제품 `+_.length+`종`)}의 제작법과 생산 시간을 확인하세요. ${q(g.M1.family)}과 ${q(g.N1.family)}에서 만든 부품으로 ${K(`O2`)}, ${K(`O7`)}, ${K(`P5`)}, ${K(`P6`)} 등을 조립합니다.</p><p>${G(`storage`,`창고와 자동 수거`)}에서 입고 예정량을 계산하는 방식과 정비소 확장 조건을 확인하세요. ${G(`build`,`건물 배치`)}에서는 방향을 90도씩 바꿀 수 있습니다. ${G(`lab`,`연구소`)}에 분야별 과제와 업그레이드 자재를 정리했습니다.</p>`)+J(`시나리오`,`<p>${G(`story`,`시나리오`)}에서 〈매물〉, 〈꽉 찬 공장〉, 〈멈춘 트럭〉의 대사를 읽을 수 있습니다. 인물 이름이나 대사 일부로도 검색할 수 있습니다.</p>`)+J(`기판 공장 외관`,`<p>기판 공장에는 금색 회로가 드러나는 녹색 평지붕과 유리 채광실을 올렸습니다. 업그레이드하면 녹색 띠와 금색 기둥을 따라 유리층이 올라갑니다. 부품 공장은 주황색 톱날 지붕을 유지합니다.</p>`)+J(`공장 분업과 대표 꾸미기`,`<p>부품 공장 2동은 레벨 `+x[0][0]+`, 전기용품 공장 2동은 레벨 `+x[1][0]+`에 열립니다. 대표 얼굴을 성별마다 8종으로 늘리고 액세서리를 추가했습니다. 두 패키지의 단계별 구성과 가치 표시를 조정했습니다.</p>`)+J(`본사 성장과 생산 시간`,`<p>본사 5성 증축을 도입했습니다. 당시 직원 정원은 등급별로 3명, 6명, 10명, 15명, 20명이었습니다. 현재 정원과 증축 조건은 `+G(`office`,`본사 안내`)+`에서 확인하세요.</p><p>완제품 46종의 조립 시간과 건물 업그레이드 시간을 늘렸습니다. 부품 공장과 창고의 첫 업그레이드는 각각 5초와 30초로 유지합니다. 외곽도로는 해안선 안쪽에서 도심 격자와 평행하게 이어집니다.</p>`)+J(`저장 메뉴 정리`,`<p>진행도는 기기에 자동으로 저장됩니다. 설정에서 수동 저장과 파일 가져오기·내보내기를 제거했습니다. 다른 기기로 옮기기 전에 클라우드 저장에서 지금 저장을 눌러 동기화할 수 있습니다.</p>`)+J(`게임 시작과 로그아웃`,`<p>처음에는 게스트와 Google 로그인 중에서 선택합니다. 로그인한 기기에서는 저장 확인 후 자동으로 게임이 열립니다. 설정은 닫기(X)로 닫습니다. 로그아웃하면 시작 방식 선택으로 돌아갑니다. 설정에서 계속하기, 새 회사, 파일 저장 및 열기 버튼을 없앴습니다.</p>`)+J(`Google 계정과 오프라인 플레이`,`<p>게스트 저장을 Google 계정에 연결하고 웹과 Android 앱에서 이어할 수 있습니다. `+G(`cloud`,`계정 연결과 저장 선택 방법`)+`</p>`)+J(`관리자와 자동 수거`,`<p>본사를 완공하면 직원 관리에서 대표를 공장에 배치하고 해당 공장의 모두 수거 오른쪽에 있는 상자와 두 화살표 버튼을 켭니다. 녹색이면 자동 수거 중입니다. 채용한 관리자도 같은 기능을 쓸 수 있습니다.</p><p>예약한 마지막 제품이 완성되거나 완성품 칸이 가득 차면 공장이 수거를 요청합니다. 차량이 바쁘면 배차를 기다리고 창고가 가득 차면 빈자리가 생겼을 때 다시 요청합니다. 개별 수거와 모두 수거도 계속 쓸 수 있습니다. 마지막 관리자를 빼거나 스위치를 끄면 이미 요청한 운송만 마칩니다. 새 관리자를 배치하면 다시 켜 주세요.</p>`)+J(`세로 화면 · 마켓과 알림`,`<p>마켓에서 납품 버튼 아래의 바이어 얼굴을 누르거나 주문서를 좌우로 밀어 이동합니다. 초록 체크는 지금 납품할 수 있는 주문, 트럭은 운송 중인 주문, 시계는 다음 바이어를 기다리는 자리입니다. 납품 후에도 선택한 주문이 유지됩니다.</p><p>금액과 경험치는 지도 하단 조작 버튼 위에 모아 표시합니다. 창고는 재고가 늘어날 때 목록이 길어지고, 마일스톤에서는 지난 레벨을 달성 완료로 표시합니다. 상단의 회사 정보와 재화는 같은 높이로 정렬하고, 세로 화면에서는 배속과 기반 시설을 둘째 줄에 맞춥니다. 도감의 공장 분류는 가로 화면에서 왼쪽 목록 너비에 맞춰 표시하고 세로 화면에서는 좌우로 넘깁니다. 건설·업그레이드 버튼은 하단 중앙에 두고 소요 시간은 버튼 위에 표시합니다. 정비소, 공사 중인 창고, 연구소·발전 시설·용수 시설, 철도·항만·공항 건설 화면에서는 오른쪽 위 지도 아이콘으로 현장에 이동합니다. 공사 중에는 진행 막대에서 남은 시간을 확인하고 완공 후에는 중앙 버튼으로 마무리합니다.</p>`)+J(`가격 표시 · 2026년 12월 18일`,`<p>돈이 부족하면 코인의 채도를 낮추고 금액을 회색으로 표시합니다. 어두운 지도에서는 밝은 회색을 씁니다. 제품과 건물 그림, 보유 금액, 판매 수익은 그대로 유지합니다. 잔액이 충분해지면 가격이 원래 색으로 돌아옵니다.</p>`)+J(`입금과 조작 소리 · 2026년 12월 18일`,`<p>납품과 공장 매각 등으로 현금이 들어오면 녹음한 금전등록기 소리를 재생합니다. 0.65초 안에 들어온 입금은 한 번만 울립니다. 생산 취소 환불은 제외합니다. 창을 열고 닫을 때는 짧게 오르내리는 소리로 구분하고, 생산 예약은 기계음으로, 연구 완료는 차임으로 알립니다. 완공·업그레이드·레벨업·최종 달성마다 팡파르의 선율과 리듬이 다릅니다. 입금과 승급이 겹치면 금전등록기 소리를 먼저 들려주고 0.65초 뒤에 축하음을 재생합니다.</p>`)+J(`효과음 · 2026년 12월 18일`,`<p>클릭, 닫기, 확인, 실행 불가, 수거, 보상, 출하, 건물 완공, 업그레이드, 레벨업, 최종 달성 효과음을 구분했습니다. 완공과 레벨업에는 금관·타악기로 편곡한 짧은 팡파르를 재생합니다. 축하음 동안 배경음악을 낮추며 동시 발생 시 더 큰 축하 이벤트를 우선합니다. 연속 입력은 재생 간격과 동시 발음 수를 제한합니다. 사운드를 끄거나 화면을 숨기면 진행 중인 효과음을 종료합니다.</p>`)+J(`Factory Tycoon Original Soundtrack · 2026년 12월 27일`,`<p>첫 터치나 키 입력 후 연주곡 여섯 곡이 차례로 흐릅니다. 곡명은 모든 언어에서 영문으로 표시됩니다. 앞 곡의 여운에 맞춰 다음 곡의 음량이 서서히 커집니다.</p><p><b>설정 → 사운드트랙</b>에서 곡명을 누르면 바로 재생합니다. 전곡 반복은 여섯 곡을 순서대로, 한 곡 반복은 현재 곡을 계속 재생합니다. 선택곡만 모드에서는 체크한 곡을 순서대로 반복하고, 목록에서 다른 곡을 재생하면 그 곡도 추가됩니다. 재생 방식과 선택 목록은 이 기기에 저장됩니다.</p><p>시나리오가 시작되면 배경음악은 0.35초에 걸쳐 평소 음량의 30%로 낮아지고 장면 효과음은 유지됩니다. 대화가 끝나거나 건너뛰면 0.65초에 걸쳐 원래 음량으로 돌아옵니다.</p><p>첫 터치로 소리가 시작됩니다. 음악 음량 슬라이더와 일시정지 버튼은 배경음악에만 적용됩니다. 설정의 사운드 스위치는 효과음까지 함께 끕니다. 화면을 숨기면 멈추고 돌아오면 이어집니다. 게임 배속은 음악 속도에 영향을 주지 않습니다.</p><p>타이틀과 도시 지도, 설정에서 접속 환경과 버전을 확인하세요. LIVE는 운영, DEV는 개발 환경입니다. Android의 P 뒤 숫자는 현재 실행 중인 게임 파일 버전입니다. 웹은 빌드 식별자 앞 8자리를 표시합니다.</p>`)+J(`2026년 12월 18일`,`<ul><li>본사 탭을 하단으로 옮기고 직원 관리 상단에는 자동 배치만 남겼습니다.</li><li>부족한 품목 팝업에서 품목별로 생산, 수거 등 가능한 행동을 선택합니다.</li><li>첫 공장을 짓기 전 빈 부지에 상하차 문과 상자가 보이던 오류를 수정했습니다.</li><li>빈 공장의 생산 버튼을 초록색 더하기 말풍선으로 바꾸고, 첫 화면과 설정의 언어 선택을 드롭다운으로 정리했습니다.</li><li>창고를 사각형으로 바꾸고 지상에 남쪽 출하구와 동쪽 입고구를 각각 최대 4곳으로 분리했습니다.</li><li>공장, 창고, 기반 시설은 업그레이드할수록 공사 시간이 길어집니다. 철도 하역장과 진입로를 역 중앙으로 옮겼습니다.</li><li>${G(`build`,`건물 이전`)}을 추가했습니다. 공장, 본사, 연구소를 길게 누르면 새 위치를 고를 수 있습니다.</li><li>${G(`growth`,`화물 시설`)}은 각자 완납 실적으로 성장합니다. 다음 편이 오기 전 창고 보유량과 주문량을 비교할 수 있습니다.</li><li>${G(`lab`,`연구소`)}의 과제 시간을 늘리고 모든 연구원에게 연구 속도 보너스를 적용했습니다.</li><li>${G(`office`,`본사`)} 직원 정원이 최대 20명으로 늘었습니다. 자동 배치를 추가했습니다.</li></ul>`)+J(`2026년 12월 17일 · 이전 버전 기록`,`<p>아래 기록은 당시의 규칙입니다. 현재 조건은 ${G(`growth`,`성장 미션`)}과 ${G(`levels`,`레벨별 해금`)}에서 확인하세요.</p><ul><li>열차가 정차하면 철도 납품이 시작됩니다. 화물열차는 2시간 간격으로 도착하며 최대 1시간 정차합니다. 완납 후 항만은 16시간, 공항은 24시간 뒤에 다시 열립니다.</li><li>화물 계약 30종을 생활 전자제품, 스마트 가전, 산업 장비, 칩 등 가공품 중심으로 개편했습니다.</li><li>철도·항만·공항에서 일부 수량을 먼저 보낼 수 있습니다. 회사 레벨에 따라 최대 네 품목을 요청하며, 완납하면 보석과 자재를 받습니다.</li><li>마켓 앞 경사를 줄이고 공항까지 왕복 4차선 도로를 연결했습니다. 같은 공장의 추가 건설은 종류에 따라 순차적으로 열립니다.</li><li>서쪽 인터체인지에서 시내로 이어지는 합류 차로와 고가도로를 다시 연결했습니다. 마켓 북쪽에는 연구소가 있습니다.</li><li>${G(`office`,`관리자 100명과 연구원 50명`)}이 직군별로 지원합니다. 이전에 연구소에 배치했던 프리야와 헨리는 같은 등급과 연구 속도의 올리버와 루나로 전환됩니다. 공장과 대기 명단에서는 기존 직원을 유지합니다.</li><li>${G(`build`,`건설 메뉴`)}를 공공시설·공장·꾸미기로 나누고, 전력과 용수 시설의 해안 부지와 기반 시설별 5개 등급을 추가했습니다. ${G(`catalog`,`초기 제품 108종`)}의 아이콘도 새로 렌더링했습니다.</li><li>지도에서 완성품을 표시하는 말풍선의 아래쪽 꼬리를 가운데에 맞추고 테두리와 그림자를 둥글게 연결했습니다. 창고 용량이 미션 카드에 가릴 때는 표시 위치를 지붕 쪽으로 내립니다.</li><li>소형 가전 공장의 휴대 선풍기, 환기 팬, 공기청정기는 도감과 공장 내부에서 같은 3D 모델을 사용합니다.</li><li>공장의 종류와 등급에 따라 전기·물을 확보합니다. 철도와 항만, 공항은 필수 시설과 여유 용량을 갖춘 뒤 개통합니다.</li><li>본사 직원 정원이 회사 레벨 6·7·9·12·16·22에서 늘어납니다. 공장 관리자 자리는 다시 3성과 5성에 추가됩니다.</li><li>레벨 12에 연구소가 열립니다. 생산 효율과 네 가지 제품 분야 중 원하는 과제를 먼저 연구하세요.</li><li>2배속이 처음 열리면 지도에서 2× 버튼을 한 번 안내합니다.</li><li>공사가 끝나면 크레인이 먼저 철수하고 가림벽은 완공 버튼을 누를 때까지 유지됩니다. 본사 직원 관리에서 직원별 특화 공장과 효과를 확인할 수 있습니다.</li><li>휴대폰 세로 화면에 맞춰 지도와 메뉴를 배치했습니다. 공장의 제품 목록은 아래에서 따로 스크롤할 수 있고, 마켓의 바이어는 좌우로 넘겨 볼 수 있습니다.</li><li>로지와 주인공의 첫 거래를 다룬 〈20달러짜리 첫 주문〉으로 프롤로그를 바꾸고 첫 공장 이름을 ${q(0)}으로 줄였습니다.</li><li>오른쪽 위 도움말, 알림, 설정 버튼을 지도 조작 버튼과 같은 흰색 선 아이콘으로 통일했습니다. 읽지 않은 알림 수는 종 옆의 빨간 배지에 표시됩니다.</li><li>공장별 예약·완성 칸을 최대 6칸으로 늘렸습니다. 한 번에 한 개를 만들며 관리자를 최대 세 명까지 배치합니다. 공장 업그레이드 비용은 기본 건설비에 비례해 올렸고 창고 비용도 조정했습니다.</li><li>마켓 주문 카드의 폭을 줄여 한 화면에 네 명까지 온전히 표시합니다. 다섯 번째 바이어부터는 좌우로 밀어 볼 수 있습니다. 납품하거나 제품 정보를 확인하고 돌아와도 보던 자리를 유지합니다.</li><li>${G(`storage`,`정비소`)}에서 주차 칸을 포함한 세 번째 트럭은 ${H(vn[2].cost)}, 첫 성능 업그레이드는 대당 ${H(Sn[1].cost)}입니다. ${G(`office`,`본사`)} 채용 공고와 재공고는 당시 매회 $200이었습니다. 채용 탭 상단에 5개 등급의 확률을 표시하고 각 지원자의 채용 버튼에 고용비를 표시합니다.</li><li>성장 미션 10은 ${q(0)} 2성 달성, 미션 12는 ${G(`storage`,`창고`)} 첫 업그레이드입니다. 미션을 누르면 건물과 업그레이드 버튼을 안내합니다. 미션 9의 보상에 목재 1개를 추가했습니다.</li><li>${q(0)}의 업그레이드 자재를 모든 등급에서 줄였습니다. 2성에 목재 한 개가 필요하며, 5성까지 총 12개를 사용합니다.</li><li>${G(`storage`,`창고`)} 동쪽에 지상 입고구와 위층 상하차용 리프트 두 대를 설치했습니다. 업그레이드로 입고구와 출하구가 각각 네 곳까지 늘어납니다.</li><li>${G(`storage`,`정비소`)}를 창고 앞에 배치하고 운행 대수와 전체 대수를 건물 위에 표시했습니다. 기존 앞 부지는 소유권과 건물을 유지한 채 마켓 남쪽으로 옮겼습니다.</li><li>${G(`office`,`본사`)}에 회사 현황, 직원 관리, 채용 탭을 만들었습니다. 대표 배치와 유료 공고, 직원 정원과 해고 비용을 적용했습니다.</li><li>${G(`storage`,`정비소`)}에서 공용 트럭의 구매, 업그레이드, 배차와 정비를 관리합니다. 창고 용량을 건물 위로 옮기고 상단에는 보석을 표시합니다.</li><li>${G(`market`,`마켓`)} 화면에는 바이어 주문과 거래에 필요한 버튼만 남겼습니다. 방문 시간을 늘리고 납품 성공 시 다음 바이어가 가장 빨리 오도록 조정했습니다.</li><li>${G(`build`,`두 번째 공장`)}을 완공하면 땅을 살 수 있습니다. 공장 팝업 양쪽에 이동 버튼을 추가하고 공장과 창고의 업그레이드 조건을 한 버튼으로 확인하게 했습니다.</li><li>첫 공장은 4초에 공사를 마칩니다. ${G(`growth`,`세 시설의 VIP 화물 계약`)}에 직송, 마감 시간, 재계약 대기, 자재 보상을 적용했습니다.</li><li>공장의 별 등급과 실제 외관을 제목에 표시합니다. 생산 현황은 아이콘과 숫자로 표시하고 가동과 설정 버튼을 닫기 옆에 모았습니다.</li><li>${G(`growth`,`가이드 미션`)}을 ${oa.length}장으로 확장했습니다. 철도, 항만, 공항 계약과 최종 납품 후 세계 일주가 이어집니다.</li><li>${G(`levels`,`메뉴`)}는 성장에 맞춰 하나씩 열립니다. 경영은 ${G(`office`,`본사`)}에서, 업그레이드 자재는 ${G(`storage`,`창고`)}에서 확인합니다. 생산, 수거, 판매 자동화는 제거했습니다. 이전에 결제한 생산과 진행 중인 운송은 유지됩니다.</li><li>${G(`vision`,`제품 정보`)}에서 수량 조절과 생산 예약을 제거했습니다. 제품 카드와 상세 화면에 창고 가용 수량이 표시됩니다.</li><li>${G(`build`,`공장별 건설 한도`)}를 도입했습니다. 공장마다 한 동으로 시작하며 단계별로 네 동까지 열립니다. ${G(`office`,`본사`)}도 건설 목록에서 선택하고 공사가 끝나면 현장을 눌러 완공합니다.</li><li>${G(`levels`,`초반 해금 순서`)}를 조정했습니다. 3레벨에 부품 공장의 AC 전원선, 4레벨에 멀티탭 제작법이 열립니다. 성장 미션 1-7에서 전기용품 공장을 짓고 AC 전원선 1개로 멀티탭 1개를 조립합니다. 기본은 1배속이며 2배속은 ${st[2]}레벨에 처음 30분 무료입니다.</li><li>${G(`vision`,`첫 화면`)}에 가로·세로 전용 도시 그림을 적용하고 부제목을 제거했습니다.</li><li>${G(`skyline`,`건물 성장 도감`)}에 12개 공장의 5단계 외관과 창고의 주요 업그레이드 모습을 추가했습니다. 공장별 상징과 지붕을 새로 만들고 후반부에는 상층부가 좁아지는 고층 건물로 성장하도록 변경했습니다.</li><li>첫 공장을 부품 공장으로 변경했습니다. ${K(`B2`)}는 전선과 USB 단자, ${K(`C1`)}은 전선과 LED 모듈을 사용합니다.</li><li>기존 저장의 재고는 제품 번호에 맞춰 이어집니다. 예를 들어 이전 LED 등은 전선으로 바뀝니다. 바뀐 대기 주문은 새 조건에 맞춰 다시 예약하고 부족하면 취소합니다.</li><li>${G(`growth`,`건설과 인사 경험치`)}를 추가했습니다. 철골과 목재는 일부 미션과 ${G(`market`,`VIP 계약`)}에서만 받습니다. 이전에 수령한 초기 지급분은 중복 지급하지 않습니다.</li></ul>`)+J(`관리 원칙`,`<p>이 위키는 게임과 같은 저장소에서 관리합니다. 제품, 업그레이드, 미션, 레벨 표는 게임 데이터를 읽어 빌드할 때 생성합니다. 규칙이나 의도를 변경하면 해당 설명과 이력도 함께 수정하고 게임과 위키를 함께 검증합니다. 시간 단위는 게임 시간입니다.</p>`)}document.querySelector(`style`).textContent=Pi,document.body.innerHTML=`<aside>${G(`home`,W(`book`,44)+`Factory Tycoon`)}<input type="search" aria-label="위키 검색" id="search" placeholder="제품 · 미션 번호"><nav>${Object.entries(Io).map(([e,[t,n]])=>G(e,W(t,28)+n)).join(``)}</nav></aside><main><header>FACTORY TYCOON　 /　 게임 기획</header><h1></h1><article></article></main>`;var Ps=document.querySelector(`#search`),Fs=document.querySelector(`article`);function Is(){let[,e,t]=location.hash.split(`/`),n=e===`mission`&&I.find(e=>R(e.index)===t),r=e===`story`&&ys.find(e=>e.id===t),i=e===`product`&&Object.hasOwn(g,t)&&g[t],a=Number(t),o=Object.hasOwn(Io,e)?e:`home`,s=Ps.value.trim().toLowerCase(),c=e=>e.toLowerCase().includes(s),l,u,d=o;if(s){l=`검색 결과`;let e=I.find(e=>R(e.index)===s.replace(/^미션\s*/,``)),t=[...e?[Z(`mission/`+R(e.index),`dailyBoard`,`성장 미션 `+R(e.index),oa[e.chapter][0]+` · 목표와 해금 항목`)]:[],...Object.entries(Io).filter(([,e])=>c(e[1])).map(([e,[t,n]])=>Z(e,t,n,`기획 문서`)),...ys.filter(e=>c(xs(e)+` `+e.teaser)||e.scenes.some(([e,t,n])=>c(e+` `+t)||n.some(([e,t])=>c(e+` `+t+` `+V.t(`story`+e))))||e.variants?.some(([e,t,n])=>c(e+` `+t+` `+V.t(`story`+n)))).map(Ss),...ze.flatMap((e,t)=>c(V.plant(t))?[Z(`factory/`+t,Di(Ci(t)),V.plant(t),`공장`)]:[]),..._.filter(e=>c([e.ko,e.id,zi[e.id].label[0],zi[e.id].detail].join(` `))).map(e=>ko(e))];u=t.length?X(t):`<p>검색어에 맞는 문서가 없습니다.</p>`}else n?(d=`growth`,l=`성장 미션 `+R(n.index),u=ts(n)):r?(l=xs(r),u=Os(r)):i?(l=i.ko,u=Zo(i),d=`catalog`):e===`factory`&&Number.isInteger(a)&&ze[a]?(l=V.plant(a),u=Yo(a),d=`catalog`):(l=Io[o][1],u=Io[o][2]());if(document.title=l+` · Factory Tycoon`,document.querySelector(`h1`).textContent=l,document.querySelectorAll(`nav a`).forEach(e=>e.classList.toggle(`active`,e.hash===`#wiki/`+d)),Fs.innerHTML=u.replaceAll(` → `,` `+Ni+` `),i&&!s){let e=document.querySelector(`#qty`);e.oninput=()=>$o(i),e.onchange=()=>{e.value=Math.max(1,Math.min(999,Math.floor(+e.value||1))),$o(i)},$o(i)}window.scrollTo(0,0)}Ps.oninput=Is,document.addEventListener(`click`,e=>{let t=e.target.closest(`a`);t?.hash.startsWith(`#wiki/`)&&Ps.value&&(Ps.value=``,t.hash===location.hash&&Is())}),window.addEventListener(`hashchange`,()=>{Ps.value=``,Is()}),Is()})();