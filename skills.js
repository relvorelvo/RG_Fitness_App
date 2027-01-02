const Skills37=(()=>{
'use strict';
const {list:specs,routes}={"list":[{"id":"pikehold","name":"Pike hold","pose":"pike","origin":"A","gear":"","area":[2,1],"parent":"","d":1,"x":1245,"y":725,"g":4,"route":0,"mob":"slides","group":4,"level":0,"key":"h4-0","eid":"lv37-h4-0","target":[10,30,"sec"],"mobility":false},{"id":"ipike","name":"Incline pike push-up","pose":"ipike","origin":"A","gear":"p","area":[2,1],"parent":"pikehold","d":2,"x":1248,"y":622,"g":4,"route":0,"mob":"slides","group":4,"level":1,"key":"h4-1","eid":"lv37-h4-1","target":[5,12,"reps"],"mobility":false},{"id":"pike","name":"Pike push-up","pose":"pikelow","origin":"B","gear":"","area":[2,1],"parent":"ipike","d":3,"x":1230,"y":514,"g":4,"route":0,"mob":"slides","group":4,"level":2,"key":"h4-2","eid":"lv37-h4-2","target":[5,12,"reps"],"mobility":false},{"id":"high","name":"High-hip pike push-up","pose":"pike","origin":"A","gear":"","area":[2,1],"parent":"pike","d":4,"x":1119,"y":422,"g":4,"route":0,"mob":"slides","group":4,"level":3,"key":"h4-3","eid":"lv37-h4-3","target":[5,12,"reps"],"mobility":false},{"id":"wh","name":"Wall handstand hold","pose":"hand","origin":"B","gear":"","area":[2,1],"parent":"high","d":5,"x":1245,"y":309,"g":4,"route":0,"mob":"slides","group":4,"level":4,"key":"h4-4","eid":"lv37-h4-4","target":[10,40,"sec"],"mobility":false},{"id":"partial","name":"Partial wall handstand push-up","pose":"hand","origin":"A","gear":"","area":[2,1],"parent":"wh","d":6,"x":1245,"y":205,"g":4,"route":0,"mob":"slides","group":4,"level":5,"key":"h4-5","eid":"lv37-h4-5","target":[3,8,"reps"],"mobility":false},{"id":"hspu","name":"Wall handstand push-up","pose":"hand","origin":"B","gear":"","area":[2,1],"parent":"partial","d":7,"x":1245,"y":101,"g":4,"route":0,"mob":"slides","group":4,"level":6,"key":"h4-6","eid":"lv37-h4-6","target":[3,8,"reps"],"mobility":false},{"id":"free","name":"Vrijstaande handstand","pose":"hand","origin":"B","gear":"","area":[2,1],"parent":"wh","d":6,"x":1132,"y":210,"g":4,"route":0,"mob":"slides","eid":"sk37-free","key":"hand0","target":[5,15,"sec"],"tech":true,"mobility":false},{"id":"oah","name":"One-arm handstand","pose":"hand","origin":"R","gear":"","area":[2,1],"parent":"wallone","d":7,"x":1440,"y":333,"g":4,"route":0,"mob":"slides","eid":"sk37-oah","key":"s37_oah","target":[5,15,"sec"],"mobility":false},{"id":"tuckhand","name":"Tuck handstand","pose":"thand","origin":"R","gear":"","area":[2,1],"parent":"wh","d":6,"x":1400,"y":214,"g":4,"route":0,"mob":"slides","eid":"sk37-tuckhand","key":"s37_tuckhand","target":[5,15,"sec"],"mobility":false},{"id":"presshand","name":"Press to handstand","pose":"thand","origin":"R","gear":"","area":[2,1],"parent":"tuckhand","d":7,"x":1380,"y":107,"g":4,"route":0,"mob":"slides","eid":"sk37-presshand","key":"s37_presshand","target":[3,8,"reps"],"mobility":false},{"id":"wallone","name":"Eenarmige handstand aan de muur","pose":"hand","origin":"R","gear":"wall","area":[2,1],"parent":"wh","d":6,"x":1342,"y":323,"g":4,"route":0,"mob":"slides","eid":"sk37-wallone","key":"s37_wallone","target":[5,15,"sec"],"tech":true,"mobility":false},{"id":"stradhand","name":"Straddle press to handstand","pose":"thand","origin":"R","gear":"","area":[2,1],"parent":"free","d":7,"x":1010,"y":120,"g":4,"route":0,"mob":"slides","eid":"sk37-stradhand","key":"s37_stradhand","target":[3,8,"reps"],"mobility":false},{"id":"tt","name":"Tuck to handstand","pose":"thand","origin":"R","gear":"","area":[2,1],"parent":"tuckhand","d":7,"x":1480,"y":120,"g":4,"route":0,"mob":"slides","eid":"sk37-tt","key":"s37_tt","target":[3,8,"reps"],"mobility":false},{"id":"wpl","name":"Wall plank","pose":"wall","origin":"R","gear":"wall","area":[2,5],"parent":"","d":1,"x":1368,"y":744,"g":4,"route":1,"mob":"wrist","eid":"sk37-wpl","key":"s37_wpl","target":[5,15,"sec"],"mobility":false},{"id":"crow","name":"Crow pose","pose":"crow","origin":"R","gear":"","area":[2,5],"parent":"wpl","d":2,"x":1419,"y":648,"g":4,"route":1,"mob":"wrist","eid":"sk37-crow","key":"s37_crow","target":[5,15,"sec"],"mobility":false},{"id":"crane","name":"Crane pose","pose":"crow","origin":"R","gear":"","area":[2,5],"parent":"crow","d":3,"x":1426,"y":539,"g":4,"route":1,"mob":"wrist","eid":"sk37-crane","key":"s37_crane","target":[5,15,"sec"],"mobility":false},{"id":"tuckp","name":"Tuck planche","pose":"crow","origin":"B","gear":"","area":[2,5],"parent":"crane","d":4,"x":1418,"y":429,"g":4,"route":1,"mob":"wrist","eid":"sk37-tuckp","key":"planche1","target":[5,15,"sec"],"tech":true,"mobility":false},{"id":"strp","name":"Straddle planche","pose":"lean","origin":"R","gear":"","area":[2,5],"parent":"tuckp","d":5,"x":1573,"y":360,"g":4,"route":1,"mob":"wrist","eid":"sk37-strp","key":"s37_strp","target":[5,15,"sec"],"mobility":false},{"id":"onep","name":"One-leg planche","pose":"lean","origin":"R","gear":"","area":[2,5],"parent":"strp","d":6,"x":1624,"y":264,"g":4,"route":1,"mob":"wrist","eid":"sk37-onep","key":"s37_onep","target":[5,15,"sec"],"mobility":false},{"id":"plan","name":"Full planche","pose":"lean","origin":"B","gear":"","area":[2,5],"parent":"onep","d":7,"x":1675,"y":168,"g":4,"route":1,"mob":"wrist","eid":"sk37-plan","key":"planche2","target":[5,15,"sec"],"tech":true,"mobility":false},{"id":"fly","name":"Flying crow","pose":"crow","origin":"R","gear":"","area":[2,5],"parent":"crane","d":4,"x":1319,"y":418,"g":4,"route":1,"mob":"wrist","eid":"sk37-fly","key":"s37_fly","target":[5,15,"sec"],"mobility":false},{"id":"elbow","name":"Elbow lever","pose":"low","origin":"R","gear":"","area":[2,5],"parent":"crow","d":3,"x":1520,"y":570,"g":4,"route":1,"mob":"wrist","eid":"sk37-elbow","key":"s37_elbow","target":[5,15,"sec"],"mobility":false},{"id":"bent","name":"Bent-arm planche","pose":"low","origin":"R","gear":"","area":[2,5],"parent":"elbow","d":4,"x":1515,"y":454,"g":4,"route":1,"mob":"wrist","eid":"sk37-bent","key":"s37_bent","target":[5,15,"sec"],"mobility":false},{"id":"oneel","name":"One-arm elbow lever","pose":"low","origin":"R","gear":"","area":[2,5],"parent":"bent","d":5,"x":1669,"y":396,"g":4,"route":1,"mob":"wrist","eid":"sk37-oneel","key":"s37_oneel","target":[5,15,"sec"],"mobility":false},{"id":"lean","name":"Planche lean","pose":"lean","origin":"A","gear":"","area":[2,5],"parent":"crow","d":3,"x":1328,"y":522,"g":4,"route":1,"mob":"wrist","eid":"sk37-lean","key":"planche0","target":[5,15,"sec"],"tech":true,"mobility":false},{"id":"wall","name":"Wall push-up","pose":"wall","origin":"A","gear":"","area":[0,1],"parent":"","d":1,"x":1472,"y":798,"g":0,"route":2,"mob":"wrist","group":0,"level":0,"key":"h0-0","eid":"lv37-h0-0","target":[8,15,"reps"],"mobility":false},{"id":"inc","name":"Incline parallette push-up","pose":"incline","origin":"B","gear":"p","area":[0,1],"parent":"wall","d":2,"x":1557,"y":718,"g":0,"route":2,"mob":"wrist","group":0,"level":1,"key":"h0-1","eid":"lv37-h0-1","target":[6,12,"reps"],"mobility":false},{"id":"push","name":"Push-up","pose":"press","origin":"B","gear":"","area":[0,1],"parent":"inc","d":3,"x":1608,"y":614,"g":0,"route":2,"mob":"wrist","group":0,"level":2,"key":"h0-2","eid":"lv37-h0-2","target":[5,12,"reps"],"mobility":false},{"id":"slow","name":"Slow push-up","pose":"low","origin":"A","gear":"","area":[0,1],"parent":"push","d":4,"x":1694,"y":535,"g":0,"route":2,"mob":"wrist","group":0,"level":3,"key":"h0-3","eid":"lv37-h0-3","target":[5,12,"reps"],"mobility":false},{"id":"dia","name":"Diamond push-up","pose":"low","origin":"B","gear":"","area":[0,1],"parent":"slow","d":5,"x":1850,"y":504,"g":0,"route":2,"mob":"wrist","group":0,"level":4,"key":"h0-4","eid":"lv37-h0-4","target":[5,12,"reps"],"mobility":false},{"id":"arch","name":"Archer push-up","pose":"wide","origin":"B","gear":"","area":[0,1],"parent":"dia","d":6,"x":1942,"y":428,"g":0,"route":2,"mob":"wrist","group":0,"level":5,"key":"h0-5","eid":"lv37-h0-5","target":[4,10,"reps"],"mobility":false},{"id":"one","name":"One-arm push-up","pose":"press","origin":"B","gear":"","area":[0,1],"parent":"arch","d":7,"x":2040,"y":360,"g":0,"route":2,"mob":"wrist","eid":"sk37-one","key":"one","target":[4,8,"reps"],"tech":true,"mobility":false},{"id":"wide","name":"Wide push-up","pose":"wide","origin":"B","gear":"","area":[0,1],"parent":"push","d":4,"x":1773,"y":592,"g":0,"route":2,"mob":"wrist","eid":"sk37-wide","key":"wide","target":[4,8,"reps"],"tech":true,"mobility":false},{"id":"exp","name":"Explosive push-up","pose":"press","origin":"R","gear":"","area":[0,1],"parent":"wide","d":5,"x":1932,"y":575,"g":0,"route":2,"mob":"wrist","eid":"sk37-exp","key":"s37_exp","target":[4,8,"reps"],"mobility":false},{"id":"clap","name":"Clapping push-up","pose":"press","origin":"R","gear":"","area":[0,1],"parent":"exp","d":6,"x":2017,"y":493,"g":0,"route":2,"mob":"wrist","eid":"sk37-clap","key":"s37_clap","target":[4,8,"reps"],"mobility":false},{"id":"aztec","name":"Aztec push-up","pose":"ipike","origin":"R","gear":"","area":[0,1],"parent":"clap","d":7,"x":2154,"y":461,"g":0,"route":2,"mob":"wrist","eid":"sk37-aztec","key":"s37_aztec","target":[4,8,"reps"],"mobility":false},{"id":"decl","name":"Decline push-up","pose":"press","origin":"R","gear":"s","area":[0,1],"parent":"push","d":4,"x":1607,"y":489,"g":0,"route":2,"mob":"wrist","eid":"sk37-decl","key":"s37_decl","target":[4,8,"reps"],"mobility":false},{"id":"pplan","name":"Pseudo planche push-up","pose":"lean","origin":"A","gear":"","area":[0,1],"parent":"arch","d":5,"x":1945,"y":330,"g":0,"route":2,"mob":"wrist","group":0,"level":6,"key":"h0-6","eid":"lv37-h0-6","target":[4,10,"reps"],"tech":true,"mobility":false},{"id":"plpress","name":"Planche push-up","pose":"lean","origin":"R","gear":"","area":[0,1],"parent":"pplan","d":6,"x":1929,"y":231,"g":0,"route":2,"mob":"wrist","eid":"sk37-plpress","key":"s37_plpress","target":[3,8,"reps"],"mobility":false},{"id":"bentpress","name":"Bent-arm press","pose":"thand","origin":"R","gear":"","area":[0,1],"parent":"pplan","d":6,"x":2021,"y":263,"g":0,"route":2,"mob":"wrist","eid":"sk37-bentpress","key":"s37_bentpress","target":[3,8,"reps"],"mobility":false},{"id":"sphinx","name":"Sphinx push-up","pose":"plank","origin":"R","gear":"","area":[0,1],"parent":"exp","d":6,"x":2084,"y":567,"g":0,"route":2,"mob":"wrist","eid":"sk37-sphinx","key":"s37_sphinx","target":[5,15,"sec"],"mobility":false},{"id":"bench","name":"Bench dip","pose":"as","origin":"R","gear":"s","area":[1,0],"parent":"","d":1,"x":1541,"y":877,"g":0,"route":3,"mob":"circles","eid":"sk37-bench","key":"s37_bench","target":[4,8,"reps"],"mobility":false},{"id":"ad","name":"Assisted dips","pose":"sup","origin":"A","gear":"g","area":[1,0],"parent":"bench","d":2,"x":1629,"y":785,"g":0,"route":3,"mob":"circles","eid":"new-adips","key":"ad","target":[5,15,"sec"],"mobility":false},{"id":"dip","name":"Dips","pose":"sup","origin":"B","gear":"d","area":[1,0],"parent":"ad","d":3,"x":1687,"y":671,"g":0,"route":3,"mob":"circles","eid":"new-dips","key":"dip","target":[1,3,"reps"],"mobility":false},{"id":"ring","name":"Ring dips","pose":"sup","origin":"R","gear":"r","area":[1,0],"parent":"dip","d":4,"x":1902,"y":739,"g":0,"route":3,"mob":"circles","eid":"sk37-ring","key":"s37_ring","target":[5,15,"sec"],"mobility":false},{"id":"rd","name":"Deep ring dip","pose":"sup","origin":"R","gear":"r","area":[1,0],"parent":"ring","d":5,"x":1988,"y":656,"g":0,"route":3,"mob":"circles","eid":"sk37-rd","key":"s37_rd","target":[5,15,"sec"],"mobility":false},{"id":"straight","name":"Straight bar dip","pose":"sup","origin":"R","gear":"u","area":[1,0],"parent":"dip","d":4,"x":1844,"y":660,"g":0,"route":3,"mob":"circles","eid":"sk37-straight","key":"s37_straight","target":[5,15,"sec"],"mobility":false},{"id":"bug","name":"Dead bug","pose":"bug","origin":"A","gear":"","area":[5,18],"parent":"","d":1,"x":1580,"y":967,"g":3,"route":4,"mob":"cat","group":5,"level":0,"key":"h5-0","eid":"lv37-h5-0","target":[6,12,"reps"],"mobility":false},{"id":"pl","name":"Forearm plank","pose":"plank","origin":"B","gear":"","area":[5,18],"parent":"bug","d":2,"x":1679,"y":869,"g":3,"route":4,"mob":"cat","group":5,"level":1,"key":"h5-1","eid":"lv37-h5-1","target":[15,45,"sec"],"mobility":false},{"id":"long","name":"Long-lever plank","pose":"long","origin":"A","gear":"","area":[5,18],"parent":"pl","d":3,"x":1805,"y":827,"g":3,"route":4,"mob":"cat","group":5,"level":2,"key":"h5-2","eid":"lv37-h5-2","target":[10,30,"sec"],"mobility":false},{"id":"tuckh","name":"Tuck hollow hold","pose":"hollow","origin":"A","gear":"","area":[5,18],"parent":"long","d":4,"x":1962,"y":929,"g":3,"route":4,"mob":"cat","group":5,"level":3,"key":"h5-3","eid":"lv37-h5-3","target":[10,30,"sec"],"mobility":false},{"id":"hollow","name":"Hollow hold","pose":"hollow","origin":"B","gear":"","area":[5,18],"parent":"tuckh","d":5,"x":2100,"y":996,"g":3,"route":4,"mob":"cat","group":5,"level":4,"key":"h5-4","eid":"lv37-h5-4","target":[10,40,"sec"],"mobility":false},{"id":"rocks","name":"Hollow rocks","pose":"hollow","origin":"A","gear":"","area":[5,18],"parent":"hollow","d":6,"x":2234,"y":975,"g":3,"route":4,"mob":"cat","group":5,"level":5,"key":"h5-5","eid":"lv37-h5-5","target":[8,20,"reps"],"mobility":false},{"id":"bird","name":"Bird dog plank","pose":"long","origin":"R","gear":"","area":[5,18],"parent":"pl","d":3,"x":1754,"y":743,"g":3,"route":4,"mob":"cat","eid":"sk37-bird","key":"s37_bird","target":[5,15,"sec"],"mobility":false},{"id":"super","name":"Superman plank","pose":"long","origin":"R","gear":"","area":[5,18],"parent":"bird","d":4,"x":1921,"y":835,"g":3,"route":4,"mob":"cat","eid":"sk37-super","key":"s37_super","target":[5,15,"sec"],"mobility":false},{"id":"roll","name":"Kneeling ab rollout","pose":"long","origin":"B","gear":"a","area":[5,18],"parent":"super","d":5,"x":2103,"y":898,"g":3,"route":4,"mob":"cat","eid":"eq362-roll","key":"s37_roll","target":[3,8,"reps"],"mobility":false},{"id":"ab","name":"Standing ab rollout","pose":"long","origin":"R","gear":"a","area":[5,18],"parent":"roll","d":6,"x":2219,"y":841,"g":3,"route":4,"mob":"cat","eid":"sk37-ab","key":"s37_ab","target":[3,8,"reps"],"mobility":false},{"id":"side","name":"Side plank","pose":"side","origin":"A","gear":"","area":[18],"parent":"pl","d":3,"x":1833,"y":920,"g":3,"route":4,"mob":"cat","eid":"abd361-side","key":"s37_side","target":[5,15,"sec"],"mobility":false},{"id":"sd","name":"Side plank dips","pose":"side","origin":"A","gear":"","area":[18],"parent":"side","d":4,"x":1964,"y":1027,"g":3,"route":4,"mob":"cat","eid":"abd361-dip","key":"s37_sd","target":[3,8,"reps"],"mobility":false},{"id":"cr","name":"Crunch","pose":"crunch","origin":"R","gear":"","area":[5,10],"parent":"","d":1,"x":1566,"y":1128,"g":3,"route":5,"mob":"lifts","eid":"sk37-cr","key":"s37_cr","target":[4,8,"reps"],"mobility":false},{"id":"knees","name":"Knee tuck","pose":"hollow","origin":"R","gear":"","area":[5,10],"parent":"cr","d":2,"x":1741,"y":1054,"g":3,"route":5,"mob":"lifts","eid":"sk37-knees","key":"s37_knees","target":[3,8,"reps"],"mobility":false},{"id":"hk","name":"Hanging knee raise","pose":"hang","origin":"B","gear":"b","area":[5,10],"parent":"knees","d":3,"x":1795,"y":1209,"g":3,"route":5,"mob":"lifts","eid":"new-knee","key":"s37_hk","target":[3,8,"reps"],"mobility":false},{"id":"hl","name":"Hanging leg raise","pose":"hang","origin":"R","gear":"b","area":[5,10],"parent":"hk","d":4,"x":1836,"y":1299,"g":3,"route":5,"mob":"lifts","eid":"sk37-hl","key":"s37_hl","target":[3,8,"reps"],"mobility":false},{"id":"ttb","name":"Toes to bar","pose":"hang","origin":"R","gear":"b","area":[5,10],"parent":"hl","d":5,"x":2036,"y":1230,"g":3,"route":5,"mob":"lifts","eid":"sk37-ttb","key":"s37_ttb","target":[3,8,"reps"],"mobility":false},{"id":"bicycle","name":"Bicycle crunch","pose":"bug","origin":"A","gear":"","area":[18,5],"parent":"cr","d":2,"x":1700,"y":965,"g":3,"route":5,"mob":"lifts","eid":"abd361-bike","key":"s37_bicycle","target":[4,8,"reps"],"mobility":false},{"id":"heel","name":"Heel touches","pose":"crunch","origin":"A","gear":"","area":[18],"parent":"bicycle","d":3,"x":1838,"y":1018,"g":3,"route":5,"mob":"lifts","eid":"abd361-heel","key":"s37_heel","target":[4,8,"reps"],"mobility":false},{"id":"twist","name":"Twisting crunch","pose":"crunch","origin":"R","gear":"","area":[18],"parent":"heel","d":4,"x":1941,"y":1125,"g":3,"route":5,"mob":"lifts","eid":"sk37-twist","key":"s37_twist","target":[4,8,"reps"],"mobility":false},{"id":"sit","name":"Sit-up","pose":"fold","origin":"R","gear":"","area":[5,10],"parent":"cr","d":2,"x":1669,"y":1175,"g":3,"route":5,"mob":"lifts","eid":"sk37-sit","key":"s37_sit","target":[3,8,"reps"],"mobility":false},{"id":"dec","name":"Decline sit-up","pose":"fold","origin":"R","gear":"s","area":[5,10],"parent":"sit","d":3,"x":1723,"y":1276,"g":3,"route":5,"mob":"lifts","eid":"sk37-dec","key":"s37_dec","target":[4,8,"reps"],"mobility":false},{"id":"inv","name":"Inverted sit-up","pose":"fold","origin":"R","gear":"i","area":[5,10],"parent":"dec","d":4,"x":1761,"y":1369,"g":3,"route":5,"mob":"lifts","eid":"sk37-inv","key":"s37_inv","target":[4,8,"reps"],"mobility":false},{"id":"flagup","name":"Dragon flag raise","pose":"flag","origin":"R","gear":"n","area":[5,10],"parent":"knees","d":3,"x":1818,"y":1114,"g":3,"route":5,"mob":"lifts","eid":"sk37-flagup","key":"s37_flagup","target":[5,15,"sec"],"mobility":false},{"id":"dragon","name":"Dragon flag","pose":"flag","origin":"R","gear":"n","area":[5,10],"parent":"flagup","d":4,"x":1897,"y":1217,"g":3,"route":5,"mob":"lifts","eid":"sk37-dragon","key":"s37_dragon","target":[5,15,"sec"],"mobility":false},{"id":"step","name":"Step-up","pose":"lunge","origin":"B","gear":"s","area":[6,8],"parent":"","d":1,"x":1475,"y":1092,"g":2,"route":6,"mob":"hips","eid":"eq362-stairs","key":"s37_step","target":[4,8,"reps"],"mobility":false},{"id":"bl","name":"Bulgarian split squat","pose":"split","origin":"B","gear":"s","area":[6,8],"parent":"step","d":2,"x":1435,"y":1181,"g":2,"route":6,"mob":"hips","eid":"new-bss","key":"s37_bl","target":[4,8,"reps"],"mobility":false},{"id":"shrimp","name":"Shrimp squat","pose":"split","origin":"R","gear":"","area":[6,8],"parent":"bl","d":3,"x":1450,"y":1279,"g":2,"route":6,"mob":"hips","eid":"sk37-shrimp","key":"s37_shrimp","target":[4,8,"reps"],"mobility":false},{"id":"ashrimp","name":"Advanced shrimp squat","pose":"split","origin":"R","gear":"","area":[6,8],"parent":"shrimp","d":4,"x":1570,"y":1304,"g":2,"route":6,"mob":"hips","eid":"sk37-ashrimp","key":"s37_ashrimp","target":[4,8,"reps"],"mobility":false},{"id":"jump","name":"Jump squat","pose":"squat","origin":"R","gear":"","area":[6,8],"parent":"step","d":2,"x":1526,"y":1217,"g":2,"route":6,"mob":"hips","eid":"sk37-jump","key":"s37_jump","target":[4,8,"reps"],"mobility":false},{"id":"box","name":"Box jump","pose":"deep","origin":"R","gear":"s","area":[6,8],"parent":"jump","d":3,"x":1657,"y":1349,"g":2,"route":6,"mob":"hips","eid":"sk37-box","key":"s37_box","target":[4,8,"reps"],"mobility":false},{"id":"singlejump","name":"Single-leg box jump","pose":"split","origin":"R","gear":"s","area":[6,8],"parent":"box","d":4,"x":1683,"y":1444,"g":2,"route":6,"mob":"hips","eid":"sk37-singlejump","key":"s37_singlejump","target":[4,8,"reps"],"mobility":false},{"id":"sq","name":"Bodyweight squat","pose":"squat","origin":"B","gear":"","area":[6,8],"parent":"","d":1,"x":1337,"y":1188,"g":2,"route":7,"mob":"ankle","group":1,"level":0,"key":"h1-0","eid":"lv37-h1-0","target":[8,15,"reps"],"mobility":false},{"id":"pause","name":"Deep pause squat","pose":"deep","origin":"B","gear":"","area":[6,8],"parent":"sq","d":2,"x":1352,"y":1285,"g":2,"route":7,"mob":"ankle","group":1,"level":1,"key":"h1-1","eid":"lv37-h1-1","target":[8,15,"reps"],"mobility":false},{"id":"rev","name":"Reverse lunge","pose":"lunge","origin":"A","gear":"","area":[6,8],"parent":"pause","d":3,"x":1212,"y":1380,"g":2,"route":7,"mob":"ankle","group":1,"level":2,"key":"h1-2","eid":"lv37-h1-2","target":[6,12,"reps"],"mobility":false},{"id":"split","name":"Split squat","pose":"split","origin":"B","gear":"","area":[6,8],"parent":"rev","d":4,"x":1409,"y":1515,"g":2,"route":7,"mob":"ankle","group":1,"level":3,"key":"h1-3","eid":"lv37-h1-3","target":[6,12,"reps"],"mobility":false},{"id":"assist","name":"Assisted pistol squat","pose":"pistol","origin":"B","gear":"","area":[6,8],"parent":"split","d":5,"x":1575,"y":1599,"g":2,"route":7,"mob":"ankle","group":1,"level":4,"key":"h1-4","eid":"lv37-h1-4","target":[5,10,"reps"],"mobility":false},{"id":"pistol","name":"Pistol squat","pose":"pistol","origin":"B","gear":"","area":[6,8],"parent":"assist","d":6,"x":1624,"y":1686,"g":2,"route":7,"mob":"ankle","group":1,"level":5,"key":"h1-5","eid":"lv37-h1-5","target":[4,10,"reps"],"mobility":false},{"id":"weightp","name":"Weighted pistol squat","pose":"pistol","origin":"R","gear":"k","area":[6,8],"parent":"pistol","d":7,"x":1675,"y":1782,"g":2,"route":7,"mob":"ankle","eid":"sk37-weightp","key":"s37_weightp","target":[4,8,"reps"],"mobility":false},{"id":"sissy","name":"Sissy squat","pose":"squat","origin":"R","gear":"","area":[6,8],"parent":"pause","d":3,"x":1406,"y":1367,"g":2,"route":7,"mob":"ankle","eid":"sk37-sissy","key":"s37_sissy","target":[4,8,"reps"],"mobility":false},{"id":"advsi","name":"Advanced sissy squat","pose":"squat","origin":"R","gear":"","area":[6,8],"parent":"sissy","d":4,"x":1506,"y":1529,"g":2,"route":7,"mob":"ankle","eid":"sk37-advsi","key":"s37_advsi","target":[4,8,"reps"],"mobility":false},{"id":"calf","name":"Calf raise","pose":"calf","origin":"A","gear":"","area":[9],"parent":"","d":1,"x":1214,"y":1201,"g":2,"route":8,"mob":"ankle","group":7,"level":0,"key":"h7-0","eid":"lv37-h7-0","target":[12,25,"reps"],"mobility":false},{"id":"scalf","name":"Slow calf raise","pose":"calf","origin":"A","gear":"","area":[9],"parent":"calf","d":2,"x":1254,"y":1290,"g":2,"route":8,"mob":"ankle","group":7,"level":1,"key":"h7-1","eid":"lv37-h7-1","target":[10,20,"reps"],"mobility":false},{"id":"onecalf","name":"Single-leg calf raise","pose":"onecalf","origin":"B","gear":"","area":[9],"parent":"scalf","d":3,"x":1173,"y":1470,"g":2,"route":8,"mob":"ankle","group":7,"level":2,"key":"h7-2","eid":"lv37-h7-2","target":[8,20,"reps"],"mobility":false},{"id":"slowcalf","name":"Slow single-leg calf raise","pose":"onecalf","origin":"A","gear":"","area":[9],"parent":"onecalf","d":4,"x":1237,"y":1544,"g":2,"route":8,"mob":"ankle","group":7,"level":3,"key":"h7-3","eid":"lv37-h7-3","target":[8,20,"reps"],"mobility":false},{"id":"extra","name":"Weighted single-leg calf raise","pose":"onecalf","origin":"R","gear":"k","area":[9],"parent":"slowcalf","d":5,"x":1245,"y":1641,"g":2,"route":8,"mob":"ankle","eid":"sk37-extra","key":"s37_extra","target":[4,8,"reps"],"mobility":false},{"id":"tib","name":"Tibialis raise","pose":"calf","origin":"A","gear":"","area":[17],"parent":"calf","d":2,"x":1157,"y":1299,"g":2,"route":8,"mob":"ankle","eid":"new-tib","key":"s37_tib","target":[4,8,"reps"],"mobility":false},{"id":"gl","name":"Glute bridge","pose":"bridge","origin":"B","gear":"","area":[8,7],"parent":"","d":1,"x":1116,"y":1206,"g":2,"route":9,"mob":"hipflex","group":3,"level":0,"key":"h3-0","eid":"lv37-h3-0","target":[10,20,"reps"],"mobility":false},{"id":"lg","name":"Long-lever glute bridge","pose":"bridge","origin":"A","gear":"","area":[8,7],"parent":"gl","d":2,"x":973,"y":1262,"g":2,"route":9,"mob":"hipflex","group":3,"level":1,"key":"h3-1","eid":"lv37-h3-1","target":[8,15,"reps"],"mobility":false},{"id":"sg","name":"Single-leg glute bridge","pose":"bridge","origin":"A","gear":"","area":[8,7],"parent":"lg","d":3,"x":998,"y":1387,"g":2,"route":9,"mob":"hipflex","group":3,"level":2,"key":"h3-2","eid":"lv37-h3-2","target":[6,12,"reps"],"mobility":false},{"id":"walk","name":"Hamstring walkout","pose":"bridge","origin":"A","gear":"","area":[8,7],"parent":"sg","d":4,"x":931,"y":1459,"g":2,"route":9,"mob":"hipflex","group":3,"level":3,"key":"h3-3","eid":"lv37-h3-3","target":[5,10,"reps"],"mobility":false},{"id":"sw","name":"Single-leg hamstring slide","pose":"bridge","origin":"A","gear":"","area":[7,8],"parent":"walk","d":5,"x":929,"y":1598,"g":2,"route":9,"mob":"hipflex","group":3,"level":4,"key":"h3-4","eid":"lv37-h3-4","target":[4,8,"reps"],"mobility":false},{"id":"kick","name":"Leg kickback","pose":"kick","origin":"R","gear":"","area":[8,7],"parent":"gl","d":2,"x":1059,"y":1309,"g":2,"route":9,"mob":"hipflex","eid":"sk37-kick","key":"s37_kick","target":[4,8,"reps"],"mobility":false},{"id":"hydr","name":"Fire hydrant","pose":"wrist","origin":"R","gear":"","area":[8,7],"parent":"kick","d":3,"x":1092,"y":1414,"g":2,"route":9,"mob":"hipflex","eid":"sk37-hydr","key":"s37_hydr","target":[4,8,"reps"],"mobility":false},{"id":"band","name":"Lateral band walk","pose":"split","origin":"A","gear":"m","area":[12,8],"parent":"hydr","d":4,"x":1107,"y":1543,"g":2,"route":9,"mob":"hipflex","eid":"eq362-walk","key":"s37_band","target":[4,8,"reps"],"mobility":false},{"id":"ext","name":"Back extension","pose":"low","origin":"A","gear":"x","area":[13,8],"parent":"lg","d":3,"x":906,"y":1351,"g":2,"route":9,"mob":"hipflex","eid":"new-back","key":"s37_ext","target":[4,8,"reps"],"mobility":false},{"id":"se","name":"Single-leg back extension","pose":"low","origin":"R","gear":"x","area":[13,8],"parent":"ext","d":4,"x":836,"y":1433,"g":2,"route":9,"mob":"hipflex","eid":"sk37-se","key":"s37_se","target":[4,8,"reps"],"mobility":false},{"id":"curl","name":"Fitnessbal leg curl","pose":"bridge","origin":"A","gear":"t","area":[7],"parent":"","d":1,"x":1018,"y":1152,"g":2,"route":10,"mob":"ham","eid":"eq362-curl","key":"s37_curl","target":[4,8,"reps"],"mobility":false},{"id":"longext","name":"Long back extension","pose":"low","origin":"R","gear":"x","area":[7],"parent":"curl","d":2,"x":895,"y":1203,"g":2,"route":10,"mob":"ham","eid":"sk37-longext","key":"s37_longext","target":[4,8,"reps"],"mobility":false},{"id":"nord","name":"Nordic curl","pose":"nord","origin":"R","gear":"n","area":[7],"parent":"longext","d":3,"x":825,"y":1296,"g":2,"route":10,"mob":"ham","eid":"sk37-nord","key":"s37_nord","target":[4,8,"reps"],"mobility":false},{"id":"advn","name":"Advanced Nordic curl","pose":"nord","origin":"R","gear":"n","area":[7],"parent":"nord","d":4,"x":734,"y":1372,"g":2,"route":10,"mob":"ham","eid":"sk37-advn","key":"s37_advn","target":[4,8,"reps"],"mobility":false},{"id":"ass","name":"Assisted support hold","pose":"as","origin":"A","gear":"p","area":[5,10,1],"parent":"","d":1,"x":948,"y":1071,"g":4,"route":11,"mob":"seated","group":6,"level":0,"key":"h6-0","eid":"lv37-h6-0","target":[10,30,"sec"],"mobility":false},{"id":"sup","name":"Full support hold","pose":"sup","origin":"A","gear":"p","area":[5,10,1],"parent":"ass","d":2,"x":832,"y":1124,"g":4,"route":11,"mob":"seated","group":6,"level":1,"key":"h6-1","eid":"lv37-h6-1","target":[10,30,"sec"],"mobility":false},{"id":"tuck","name":"Tuck L-sit","pose":"tuck","origin":"A","gear":"p","area":[5,10,1],"parent":"sup","d":3,"x":710,"y":1162,"g":4,"route":11,"mob":"seated","group":6,"level":2,"key":"h6-2","eid":"lv37-h6-2","target":[5,20,"sec"],"mobility":false},{"id":"atuck","name":"Advanced tuck L-sit","pose":"tuck","origin":"A","gear":"p","area":[5,10,1],"parent":"tuck","d":4,"x":584,"y":1202,"g":4,"route":11,"mob":"seated","group":6,"level":3,"key":"h6-3","eid":"lv37-h6-3","target":[5,20,"sec"],"mobility":false},{"id":"single","name":"Single-leg L-sit","pose":"ls","origin":"A","gear":"p","area":[5,10,1],"parent":"atuck","d":5,"x":454,"y":1230,"g":4,"route":11,"mob":"seated","group":6,"level":4,"key":"h6-4","eid":"lv37-h6-4","target":[5,20,"sec"],"mobility":false},{"id":"ls","name":"Full L-sit","pose":"ls","origin":"B","gear":"p","area":[5,10,1],"parent":"single","d":6,"x":331,"y":1270,"g":4,"route":11,"mob":"seated","group":6,"level":5,"key":"h6-5","eid":"lv37-h6-5","target":[5,30,"sec"],"mobility":false},{"id":"vs","name":"V-sit progressie","pose":"vs","origin":"B","gear":"p","area":[5,10,1],"parent":"ls","d":7,"x":207,"y":1309,"g":4,"route":11,"mob":"seated","group":6,"level":6,"key":"h6-6","eid":"lv37-h6-6","target":[5,15,"sec"],"mobility":false},{"id":"strad","name":"Straddle L-sit","pose":"ls","origin":"R","gear":"p","area":[5,10,1],"parent":"ls","d":7,"x":153,"y":1179,"g":4,"route":11,"mob":"seated","eid":"sk37-strad","key":"s37_strad","target":[5,15,"sec"],"mobility":false},{"id":"vls","name":"Vertical L-sit","pose":"vs","origin":"R","gear":"p","area":[5,10,1],"parent":"ls","d":7,"x":287,"y":1432,"g":4,"route":11,"mob":"seated","eid":"sk37-vls","key":"s37_vls","target":[5,15,"sec"],"mobility":false},{"id":"sk","name":"Skin the cat","pose":"hang","origin":"R","gear":"u","area":[3,5],"parent":"","d":1,"x":924,"y":976,"g":1,"route":12,"mob":"thorax","eid":"sk37-sk","key":"s37_sk","target":[4,8,"reps"],"mobility":false},{"id":"tuckl","name":"Tuck front lever","pose":"lever","origin":"B","gear":"b","area":[3,5],"parent":"sk","d":2,"x":796,"y":1033,"g":1,"route":12,"mob":"thorax","eid":"sk37-tuckl","key":"lever0","target":[5,15,"sec"],"tech":true,"mobility":false},{"id":"atuckl","name":"Advanced tuck front lever","pose":"adv","origin":"A","gear":"b","area":[3,5],"parent":"tuckl","d":3,"x":656,"y":975,"g":1,"route":12,"mob":"thorax","eid":"sk37-atuckl","key":"lever1","target":[5,15,"sec"],"tech":true,"mobility":false},{"id":"strl","name":"Straddle front lever","pose":"fl","origin":"R","gear":"b","area":[3,5],"parent":"atuckl","d":4,"x":524,"y":1013,"g":1,"route":12,"mob":"thorax","eid":"sk37-strl","key":"s37_strl","target":[5,15,"sec"],"mobility":false},{"id":"fl","name":"Front lever","pose":"fl","origin":"B","gear":"b","area":[3,5],"parent":"strl","d":5,"x":389,"y":975,"g":1,"route":12,"mob":"thorax","eid":"sk37-fl","key":"lever2","target":[5,15,"sec"],"tech":true,"mobility":false},{"id":"blt","name":"Tuck back lever","pose":"lever","origin":"R","gear":"b","area":[3,5],"parent":"sk","d":2,"x":793,"y":933,"g":1,"route":12,"mob":"thorax","eid":"sk37-blt","key":"s37_blt","target":[5,15,"sec"],"mobility":false},{"id":"bls","name":"Straddle back lever","pose":"adv","origin":"R","gear":"b","area":[3,5],"parent":"blt","d":3,"x":670,"y":876,"g":1,"route":12,"mob":"thorax","eid":"sk37-bls","key":"s37_bls","target":[5,15,"sec"],"mobility":false},{"id":"blv","name":"Back lever","pose":"fl","origin":"R","gear":"b","area":[3,5],"parent":"bls","d":4,"x":527,"y":913,"g":1,"route":12,"mob":"thorax","eid":"sk37-blv","key":"s37_blv","target":[5,15,"sec"],"mobility":false},{"id":"trow","name":"Tuck front lever row","pose":"lever","origin":"R","gear":"b","area":[3,5],"parent":"tuckl","d":3,"x":669,"y":1073,"g":1,"route":12,"mob":"thorax","eid":"sk37-trow","key":"s37_trow","target":[3,8,"reps"],"mobility":false},{"id":"frow","name":"Front lever row","pose":"fl","origin":"R","gear":"b","area":[3,5],"parent":"trow","d":4,"x":544,"y":1111,"g":1,"route":12,"mob":"thorax","eid":"sk37-frow","key":"s37_frow","target":[3,8,"reps"],"mobility":false},{"id":"hang","name":"Dead hang","pose":"deadhang","origin":"R","gear":"b","area":[3,4],"parent":"","d":1,"x":949,"y":878,"g":1,"route":13,"mob":"circles","eid":"sk37-hang","key":"s37_hang","target":[5,15,"sec"],"mobility":false},{"id":"ap","name":"Assisted pull-up","pose":"assist","origin":"A","gear":"g","area":[3,4],"parent":"hang","d":2,"x":827,"y":836,"g":1,"route":13,"mob":"circles","eid":"new-ap","key":"assist","target":[4,8,"reps"],"mobility":false},{"id":"pu","name":"Pull-up","pose":"pull","origin":"B","gear":"b","area":[3,4],"parent":"ap","d":3,"x":711,"y":782,"g":1,"route":13,"mob":"circles","eid":"new-pu","key":"pull","target":[1,3,"reps"],"mobility":false},{"id":"expl","name":"Explosive pull-up","pose":"pull","origin":"R","gear":"b","area":[3,4],"parent":"pu","d":4,"x":600,"y":723,"g":1,"route":13,"mob":"circles","eid":"sk37-expl","key":"s37_expl","target":[1,3,"reps"],"mobility":false},{"id":"mu","name":"Muscle-up","pose":"sup","origin":"R","gear":"u","area":[3,4],"parent":"expl","d":5,"x":446,"y":737,"g":1,"route":13,"mob":"circles","eid":"sk37-mu","key":"s37_mu","target":[1,3,"reps"],"mobility":false},{"id":"smu","name":"Slow muscle-up","pose":"sup","origin":"R","gear":"u","area":[3,4],"parent":"mu","d":6,"x":335,"y":674,"g":1,"route":13,"mob":"circles","eid":"sk37-smu","key":"s37_smu","target":[1,3,"reps"],"mobility":false},{"id":"stat","name":"Static muscle-up","pose":"sup","origin":"R","gear":"u","area":[3,4],"parent":"smu","d":7,"x":207,"y":641,"g":1,"route":13,"mob":"circles","eid":"sk37-stat","key":"s37_stat","target":[1,3,"reps"],"mobility":false},{"id":"bp","name":"Band-assisted pull-up","pose":"assist","origin":"A","gear":"be","area":[3,4],"parent":"hang","d":2,"x":890,"y":754,"g":1,"route":13,"mob":"circles","eid":"eq362-bandpull","key":"s37_bp","target":[4,8,"reps"],"mobility":false},{"id":"wp","name":"Weighted pull-up","pose":"weight","origin":"B","gear":"bv","area":[3,4],"parent":"pu","d":4,"x":553,"y":814,"g":1,"route":13,"mob":"circles","eid":"g-weighted-pullup","key":"weighted","target":[1,3,"reps"],"mobility":false},{"id":"archpull","name":"Archer pull-up","pose":"pull","origin":"R","gear":"b","area":[3,4],"parent":"wp","d":5,"x":409,"y":833,"g":1,"route":13,"mob":"circles","eid":"sk37-archpull","key":"s37_archpull","target":[1,3,"reps"],"mobility":false},{"id":"oap","name":"One-arm pull-up","pose":"pull","origin":"R","gear":"b","area":[3,4],"parent":"archpull","d":6,"x":293,"y":767,"g":1,"route":13,"mob":"circles","eid":"sk37-oap","key":"s37_oap","target":[1,3,"reps"],"mobility":false},{"id":"widepull","name":"Wide pull-up","pose":"pull","origin":"R","gear":"b","area":[3,4],"parent":"pu","d":4,"x":663,"y":642,"g":1,"route":13,"mob":"circles","eid":"sk37-widepull","key":"s37_widepull","target":[1,3,"reps"],"mobility":false},{"id":"lsitpull","name":"L-sit pull-up","pose":"hang","origin":"R","gear":"b","area":[3,4],"parent":"widepull","d":5,"x":498,"y":649,"g":1,"route":13,"mob":"circles","eid":"sk37-lsitpull","key":"s37_lsitpull","target":[1,3,"reps"],"mobility":false},{"id":"clappull","name":"Clapping pull-up","pose":"pull","origin":"R","gear":"b","area":[3,4],"parent":"widepull","d":5,"x":565,"y":571,"g":1,"route":13,"mob":"circles","eid":"sk37-clappull","key":"s37_clappull","target":[1,3,"reps"],"mobility":false},{"id":"bandrow","name":"Band row","pose":"row","origin":"A","gear":"e","area":[3,4],"parent":"","d":1,"x":1018,"y":798,"g":1,"route":14,"mob":"thorax","eid":"eq362-bandrow","key":"s37_bandrow","target":[4,8,"reps"],"mobility":false},{"id":"incr","name":"Incline row","pose":"row","origin":"R","gear":"r","area":[3,4],"parent":"bandrow","d":2,"x":973,"y":691,"g":1,"route":14,"mob":"thorax","eid":"sk37-incr","key":"s37_incr","target":[4,8,"reps"],"mobility":false},{"id":"row","name":"Inverted row","pose":"row","origin":"B","gear":"r","area":[3,4],"parent":"incr","d":3,"x":825,"y":654,"g":1,"route":14,"mob":"thorax","eid":"eq362-inv","key":"inv","target":[4,8,"reps"],"mobility":false},{"id":"dr","name":"Decline row","pose":"row","origin":"R","gear":"rs","area":[3,4],"parent":"row","d":4,"x":740,"y":573,"g":1,"route":14,"mob":"thorax","eid":"sk37-dr","key":"s37_dr","target":[4,8,"reps"],"mobility":false},{"id":"oar","name":"One-arm row","pose":"row","origin":"R","gear":"r","area":[3,4],"parent":"dr","d":5,"x":641,"y":503,"g":1,"route":14,"mob":"thorax","eid":"sk37-oar","key":"s37_oar","target":[4,8,"reps"],"mobility":false},{"id":"chin","name":"Chin-up","pose":"pull","origin":"R","gear":"b","area":[3,4],"parent":"incr","d":3,"x":912,"y":598,"g":1,"route":14,"mob":"thorax","eid":"sk37-chin","key":"s37_chin","target":[1,3,"reps"],"mobility":false},{"id":"lsch","name":"L-sit chin-up","pose":"hang","origin":"R","gear":"b","area":[3,4],"parent":"chin","d":4,"x":830,"y":515,"g":1,"route":14,"mob":"thorax","eid":"sk37-lsch","key":"s37_lsch","target":[1,3,"reps"],"mobility":false},{"id":"wch","name":"Weighted chin-up","pose":"weight","origin":"R","gear":"bv","area":[3,4],"parent":"lsch","d":5,"x":754,"y":429,"g":1,"route":14,"mob":"thorax","eid":"sk37-wch","key":"s37_wch","target":[1,3,"reps"],"mobility":false},{"id":"oac","name":"One-arm chin-up","pose":"pull","origin":"R","gear":"b","area":[3,4],"parent":"wch","d":6,"x":668,"y":349,"g":1,"route":14,"mob":"thorax","eid":"sk37-oac","key":"s37_oac","target":[1,3,"reps"],"mobility":false},{"id":"w","name":"Prone W-raise","pose":"wide","origin":"A","gear":"","area":[16,15,3],"parent":"","d":1,"x":1122,"y":744,"g":1,"route":15,"mob":"slides","group":2,"level":0,"key":"h2-0","eid":"lv37-h2-0","target":[8,15,"reps"],"mobility":false},{"id":"ytw","name":"Y-T-W raises","pose":"wide","origin":"A","gear":"","area":[16,15,3],"parent":"w","d":2,"x":1071,"y":648,"g":1,"route":15,"mob":"slides","group":2,"level":1,"key":"h2-1","eid":"lv37-h2-1","target":[4,8,"reps"],"mobility":false},{"id":"snow","name":"Reverse snow angels","pose":"wide","origin":"A","gear":"","area":[16,15,3],"parent":"ytw","d":3,"x":1020,"y":552,"g":1,"route":15,"mob":"slides","group":2,"level":2,"key":"h2-2","eid":"lv37-h2-2","target":[6,15,"reps"],"mobility":false},{"id":"lat","name":"Prone lat pulldown","pose":"wide","origin":"A","gear":"","area":[16,15,3],"parent":"snow","d":4,"x":923,"y":472,"g":1,"route":15,"mob":"slides","group":2,"level":3,"key":"h2-3","eid":"lv37-h2-3","target":[8,15,"reps"],"mobility":false},{"id":"human","name":"Human flag","pose":"side","origin":"R","gear":"flag","area":[18,3,2],"parent":"side","d":4,"x":2019,"y":849,"g":1,"route":15,"mob":"slides","eid":"sk37-human","key":"s37_human","target":[5,15,"sec"],"tech":true,"mobility":false},{"id":"slides","name":"Wall slides","pose":"slide","x":1220,"y":405,"g":4,"route":0,"ref":"pike","d":4,"area":[2,15],"origin":"A","gear":"","eid":"m6","key":"s37_slides","target":[10,10,"reps"],"mobility":true},{"id":"wrist","name":"Polsmobiliteit","pose":"wrist","x":1844,"y":288,"g":0,"route":2,"ref":"pplan","d":7,"area":[14],"origin":"A","gear":"","eid":"m8","key":"s37_wrist","target":[10,10,"reps"],"mobility":true},{"id":"circles","name":"Shoulder circles","pose":"circle","x":2011,"y":751,"g":0,"route":3,"ref":"ring","d":5,"area":[2],"origin":"A","gear":"","eid":"m11","key":"s37_circles","target":[10,10,"reps"],"mobility":true},{"id":"cat","name":"Cat-cow","pose":"wrist","x":2234,"y":1085,"g":3,"route":4,"ref":"rocks","d":7,"area":[13,5],"origin":"A","gear":"","eid":"m12","key":"s37_cat","target":[10,10,"reps"],"mobility":true},{"id":"lifts","name":"Seated leg lifts","pose":"ls","x":1857,"y":1406,"g":3,"route":5,"ref":"hl","d":6,"area":[10,5],"origin":"A","gear":"","eid":"m4","key":"s37_lifts","target":[10,10,"reps"],"mobility":true},{"id":"hips","name":"90/90 hip switches","pose":"fold","x":1503,"y":1376,"g":2,"route":6,"ref":"shrimp","d":5,"area":[8,11],"origin":"A","gear":"","eid":"m1","key":"s37_hips","target":[10,10,"reps"],"mobility":true},{"id":"ankle","name":"Knee-to-wall","pose":"ankle","x":1467,"y":1619,"g":2,"route":7,"ref":"assist","d":5,"area":[9,17],"origin":"A","gear":"","eid":"m9","key":"s37_ankle","target":[10,10,"reps"],"mobility":true},{"id":"hipflex","name":"Hip flexor stretch","pose":"lunge","x":1022,"y":1494,"g":2,"route":9,"ref":"sg","d":6,"area":[10],"origin":"A","gear":"","eid":"m2","key":"s37_hipflex","target":[10,10,"reps"],"mobility":true},{"id":"ham","name":"Hamstring stretch","pose":"fold","x":722,"y":1259,"g":2,"route":10,"ref":"nord","d":5,"area":[7],"origin":"A","gear":"","eid":"m10","key":"s37_ham","target":[10,10,"reps"],"mobility":true},{"id":"seated","name":"Seated pike stretch","pose":"fold","x":454,"y":1340,"g":4,"route":11,"ref":"single","d":5,"area":[7],"origin":"A","gear":"","eid":"m3","key":"s37_seated","target":[10,10,"reps"],"mobility":true},{"id":"thorax","name":"Thoracic rotations","pose":"side","x":389,"y":1085,"g":1,"route":12,"ref":"fl","d":6,"area":[3,18],"origin":"A","gear":"","eid":"m7","key":"s37_thorax","target":[10,10,"reps"],"mobility":true},{"id":"squatmob","name":"Deep squat hold","pose":"deep","x":1310,"y":1387,"g":2,"route":7,"ref":"pause","d":5,"area":[6,8,11],"origin":"A","gear":"","eid":"m0","key":"s37_squatmob","target":[10,10,"reps"],"mobility":true},{"id":"butter","name":"Butterfly stretch","pose":"fold","x":1644,"y":1068,"g":3,"route":5,"ref":"sit","d":6,"area":[11],"origin":"A","gear":"","eid":"m5","key":"s37_butter","target":[10,10,"reps"],"mobility":true},{"id":"roller","name":"Bovenrug op foamroller","pose":"plank","x":1159,"y":581,"g":1,"route":15,"ref":"ytw","d":6,"area":[3,15],"origin":"A","gear":"f","eid":"m362-roller","key":"s37_roller","target":[10,10,"reps"],"mobility":true},{"id":"yoga","name":"Hamstring stretch met blokken","pose":"fold","x":853,"y":1536,"g":2,"route":9,"ref":"walk","d":6,"area":[7],"origin":"A","gear":"y","eid":"m362-blocks","key":"s37_yoga","target":[10,10,"reps"],"mobility":true}],"routes":[{"angle":0,"g":4,"title":"Handstand","area":[2,1],"gear":"","mob":"slides","index":0},{"angle":22.5,"g":4,"title":"Balans & planche","area":[2,5],"gear":"","mob":"wrist","index":1},{"angle":45,"g":0,"title":"Push-ups","area":[0,1],"gear":"","mob":"wrist","index":2},{"angle":67.5,"g":0,"title":"Dips","area":[1,0],"gear":"d","mob":"circles","index":3},{"angle":90,"g":3,"title":"Rompstabiliteit","area":[5,18],"gear":"","mob":"cat","index":4},{"angle":112.5,"g":3,"title":"Buigen & heffen","area":[5,10],"gear":"","mob":"lifts","index":5},{"angle":135,"g":2,"title":"Eén been","area":[6,8],"gear":"","mob":"hips","index":6},{"angle":157.5,"g":2,"title":"Squats","area":[6,8],"gear":"","mob":"ankle","index":7},{"angle":180,"g":2,"title":"Kuiten","area":[9],"gear":"","mob":"ankle","index":8},{"angle":202.5,"g":2,"title":"Heupen & billen","area":[8,7],"gear":"","mob":"hipflex","index":9},{"angle":225,"g":2,"title":"Hamstrings","area":[7],"gear":"","mob":"ham","index":10},{"angle":247.5,"g":4,"title":"L-sit","area":[5,10,1],"gear":"p","mob":"seated","index":11},{"angle":270,"g":1,"title":"Levers","area":[3,5],"gear":"b","mob":"thorax","index":12},{"angle":292.5,"g":1,"title":"Pull-ups","area":[3,4],"gear":"b","mob":"circles","index":13},{"angle":315,"g":1,"title":"Rows & chin-ups","area":[3,4],"gear":"","mob":"thorax","index":14},{"angle":337.5,"g":1,"title":"Schouderbladen","area":[16,15,3],"gear":"","mob":"slides","index":15}]};
const by=Object.fromEntries(specs.map(n=>[n.id,n]));
const get=(k,d)=>S.performance36?.[k]?.value??d;
function mark(k,value){let b=S.performance36?.[k];S.performance36={...S.performance36,[k]:{at:Math.max(Date.now(),(b?.at||0)+1),value}}}
function change(fn){
 const prev=S;S={...prev,levels:[...prev.levels]};fn();
 if(!save()){S=prev;return false}return true
}
const key=n=>'s37.queue.'+n.id,hidden=n=>get('s37.hide.'+n.id,false),deleted=id=>get('s37.delete.'+id,false);
const current=n=>n.group!=null&&S.levels[n.group]===n.level;
const runtime=n=>current(n)?'h'+n.group:n.eid;
const ref=e=>by[e?.skill37]||specs.find(n=>n.group!=null&&n.group===e?.group&&n.level===e.level||n.eid===e?.id);
const stable=e=>ref(e)?.eid||e.id;
function restoredProfile(source,merged){
 const old=Object.entries(merged.performance36||{}).filter(([k,v])=>k.startsWith('s37.delete.')&&v.value===true&&source.performance36?.[k]?.value!==true);
 if(old.length&&confirm('Deze back-up bevat andere verwijderinstellingen. Wil je '+old.length+' verwijderde oefeningen weer toelaten? Annuleer om de huidige verwijderingen te behouden.')){
  for(let [k,v] of old)merged.performance36[k]={value:false,at:Math.max(Date.now(),v.at+1)}
 }
 return merged
}
function legacyVisible(n){
 const spec=specs.find(x=>x.key===n.key);
 return !deleted(spec?.eid||n.exercise)&&!specs.some(x=>x.eid===n.exercise&&deleted(x.eid))
}
const trial=n=>get(key(n),'');
const favorites=()=>get('skillFav',[]);
const flags={wall:'wall',p:'para',b:'pull',be:'pull+band',bv:'pull+vest',r:'rings',rs:'rings+step',s:'step|bench',a:'wheel',k:'db|kb',v:'vest',d:'dip',e:'band'};
const special={u:'Hoge rekstok met vrije ruimte',x:'Rugextensiebank',n:'Geschikt vast anker',i:'Inversietoestel',flag:'Vaste verticale stang',g:'Assisted toestel'};
function extra(n){
 let [min,max,unit]=n.target,rule=flags[n.gear]||'',gym=special[n.gear],weight=['wch','weightp','extra'].includes(n.id);
 let map=Object.fromEntries(n.area.map((k,i)=>[muscles[k],i?.5:1]));
 return {id:n.eid,name:n.name,cat:'strength',map,type:weight?'weight':unit==='sec'?'static':'body',registration:weight?'weighted':'body',
 equipment:gym||Gear362.desc(rule),homeRule362:rule,locations:gym?['gym']:['home','gym'],active:true,auto:true,autoProgress:true,
 family:routes[n.route].title,min,max,sets:3,step:1,weight:0,hint:'Skillkaart · '+routes[n.route].title}
}
function standard(n){
 if(!n)return;
 if(n.group==null)return n.eid.startsWith('sk37-')?extra(n):null;
 let j=n.group,l=G[j].l[n.level],x={...baseHomeItem(j),id:'h'+j,map:homeMap312(j,n.level),name:l[0],level:n.level,min:+l[1],max:+l[2],type:l[3]?'static':'body'};
 return {...classify361(x,true),skill37:n.id,id:runtime(n),family:homeFamily(x),cat:'strength',locations:['home','gym'],active:true,auto:true,autoProgress:true,homeRule362:Gear362.standard(x)}
}
function proofCount(n,history){
 const sessions=new Set();
 for(const h of history)for(let e of h.entries||[])if(e.skill37===n.id&&e.proof37&&workSets(e).filter(x=>+x.reps>=e.min&&['normal','easy'].includes(x.effort||e.effort)).length>=2&&!['pain','hard','failed'].includes(e.effort))sessions.add(h.mixedId||h.id);
 return sessions.size
}
function snapshot(input,history=S.history){
 let states={},all=[],dict={},proofs={},edits=new Map((S.library||[]).map(e=>[e.id,e])),seen=new Map();
 for(let h of history)for(let e of h.entries||[]){
  let id=e.skill37||e.id;
  if(!seen.has(id))seen.set(id,[]);seen.get(id).push(e)
 }
 for(let e of input)if(!e.id.startsWith('lv37-')&&!e.id.startsWith('sk37-'))dict[e.id]=e;
 for(let n of specs){
 let def=standard(n),old=dict[runtime(n)],edit=edits.get(n.eid);
 if(n.group!=null&&edits.get('h'+n.group)?.level===n.level)edit??=edits.get('h'+n.group);
 let e=def?{...def,...edit,id:runtime(n),group:n.group,level:n.level}:old;
 if(!e)continue;
 if(n.group!=null&&!edit&&current(n)&&old&&!edits.has(old.id))e={...def,...old};
 e={...e,skill37:n.id};dict[e.id]=e;
 if(deleted(n.eid)||!e.active){states[n.id]='off';continue}
 let mark=get('state'+n.key,''),parent=states[n.parent],proof=proofs[n.id]=proofCount(n,history);
 let evidence=[...(seen.get(n.eid)||[]),...(seen.get(n.id)||[])];
 let success=evidence.some(x=>x.effort==='easy'&&workSets(x).filter(s=>s.reps>=e.max).length>=3);
 let tried=proof>=2&&(e.autoProgress!==false);
 let unlocked=evidence.some(x=>workSets(x).length&&x.effort!=='pain'&&!x.proof37);
 let state=n.mobility?'mob':mark==='done'?'done':mark==='active'?'now':n.group!=null?
 (current(n)?'now':n.level<S.levels[n.group]?'done':n.level===S.levels[n.group]+1?'try':'lock'):
 success&&e.autoProgress!==false?'done':tried||unlocked||!n.parent||parent==='done'?'now':parent==='now'?'try':'lock';
 states[n.id]=state;
 }
 // Resolve cross-branch links and skip absent parents without changing earned levels.
 for(let n of specs){
 let e=dict[runtime(n)];if(!e||deleted(n.eid))continue;
 let p=by[n.parent];while(p&&states[p.id]==='off')p=by[p.parent];
 if(n.group==null&&!n.mobility&&['try','lock'].includes(states[n.id]))states[n.id]=!p||states[p.id]==='done'?'now':states[p.id]==='now'?'try':'lock';
 e.state37=states[n.id];e.count37=proofs[n.id]||0;
 }
 for(let e of Object.values(dict))if(!deleted(e.skill37?by[e.skill37].eid:e.id))all.push(e);
 return all
}
function allowed(e){return !e.skill37||e.state37!=='lock'||!by[e.skill37].eid.startsWith('sk37-')&&e.group==null}
function label(e){return e.skill37&&e.cat==='strength'?' · '+({now:'Huidig',try:'Proef',done:'Behaald',lock:'Latere stap'}[e.state37]||''):''}
function planInput(options,library){
 let fixed=[...(options.fixed||[])],existing=new Set(fixed.map(i=>i.exerciseId)),warnings=[];
 let candidates=library.filter(e=>e.active&&e.locations.includes(options.location)&&allowed(e));
 if(options.fromMap37){
 for(const e of library)if(e.skill37&&trial(by[e.skill37])===options.location&&!candidates.includes(e))warnings.push(e.name+' blijft klaarstaan. Controleer het niveau, de locatie en je materiaal.');
 for(let e of candidates){
 let n=by[e.skill37];if(!n||trial(n)!==options.location||existing.has(e.id))continue;
 if(options.allowed&&!options.allowed.includes(SmartPlanner.form(e))||(options.avoid||[]).some(m=>e.map?.[m]>=.5)){warnings.push(e.name+' blijft klaarstaan vanwege je trainingskeuze.');continue}
 fixed.push({exerciseId:e.id,fromMap37:true,...(e.state37==='try'?{sets:2,target:e.min}:{})});existing.add(e.id)
 }}
 let pinned=new Set(candidates.filter(e=>existing.has(e.id)&&e.skill37).map(e=>by[e.skill37].route));
 return {fixed,warnings,library:library.filter(e=>allowed(e)).map(e=>{
 let n=by[e.skill37];if(!n||e.cat==='mob')return e;
 let eligible=!pinned.has(n.route)&&(e.group!=null?current(n):n.eid.startsWith('sk37-')?e.state37==='now'&&!n.tech&&n.id!=='sk':true);
 return eligible?e:{...e,auto:false}
 })}
}
function priority(model,lib,options){
 let boosts={...model.boosts};
 let index=new Map(lib.map(e=>[e.skill37,e]));
 for(let n of specs.filter(n=>favorites().includes(n.key))){
 let goal=index.get(n.id);if(!goal||goal.state37==='done')continue;
 for(let p=n;p;p=by[p.parent]){
 let e=index.get(p.id);
 if(!e||!e.active||!e.auto||!e.locations.includes(options.location)||!['now','mob','done'].includes(e.state37))continue;
 boosts[e.id]=Math.max(4,boosts[e.id]||0);break
 }}
 return {...model,boosts}
}
function pending(loc,cat){
 return libRows().filter(e=>e.active&&e.skill37&&trial(by[e.skill37])===loc&&e.locations.includes(loc)&&allowed(e)&&e.cat===cat)
}
function combine(items,loc){
 let queue=pending(loc,'strength').map(advice).filter(e=>!e.blocked);
 if(!queue.length)return items;
 let routesTaken=new Set(queue.map(e=>by[e.skill37].route));
 return [...queue,...items.filter(e=>!e.skill37||!routesTaken.has(by[e.skill37].route))]
}
function banner(loc){
 let a=pending(loc,'strength');return a.length?'<section><b>Uit je skillkaart</b><p>'+a.map(e=>esc(e.name+label(e))).join(' · ')+'</p><p>Komt bij de start in plaats van andere varianten op dezelfde route. Bij pijn blijft de oefening klaarstaan.</p><button class="alt" onclick="Skills37.open(false,true)">Planning wijzigen</button></section>':''
}
function prepare(e){
 if(!e.skill37||e.state37!=='try')return e;
 return {...e,sets:2,target:e.min,proof37:true,note:'Proefniveau · twee werksets op het instapniveau. '+(e.note||'')}
}
function consume(entries,loc){
 for(let e of entries){
 let n=by[e.skill37]||specs.find(x=>x.eid===e.id);
 if(!n)continue;
 if(trial(n)===loc)mark(key(n),'');
 if(!e.proof37||e.autoProgress===false||n.group==null||n.level!==S.levels[n.group]+1||proofCount(n,S.history)<2)continue;
 if(!mobilityReady(n.group,n.level).ok){alert('Proeven behaald. Controleer eerst je mobiliteitsmetingen.');continue}
 if(!D36.gate({...e,id:'h'+n.group}))continue;
 if(n.group===4&&n.level>=4&&!confirm('Veilige handstandtechniek bevestigd?'))continue;
 S.levels[n.group]=n.level
 }
}
function toggle(id,manager=false){
 const n=by[id];if(!n)return;
 if(change(()=>mark('s37.hide.'+id,!hidden(n)))){if(manager||document.querySelector('#rows37'))manage();else library()}
}
function remove(id,manager=false){
 let e=Gear362.catalogue().find(x=>x.id===id);if(!e)return;
 let n=ref(e),k=stable(e);
 if(S.draft||MD||CD||mixed35)return alert('Rond je open training eerst af om verlies van registraties te voorkomen.');
 if(!confirm('“'+e.name+'” uit je app verwijderen? De oefening verdwijnt uit de bibliotheek, skillkaart en toekomstige trainingen. Je trainingshistorie blijft bewaard. Dit kun je alleen met een eerdere back-up terugdraaien.'))return;
 if(!change(()=>{
 mark('s37.delete.'+k,true);
 if(n){mark(key(n),'');mark('skillFav',favorites().filter(x=>x!==n.key))}
 S.library=(S.library||[]).filter(x=>x.id!==k&&!(x.id===id&&x.level===e.level)).map(x=>({...x,...Object.fromEntries(['alts','excluded'].filter(k=>x[k]).map(k=>[k,x[k].filter(y=>y!==id)]))}));
 S.routines=S.routines.map(r=>({...r,ids:r.ids.filter(x=>x!==id&&x!==k)}));
 const retained=[];
 for(let g of get('goals',[])){
   if(g.skill37?g.skill37===n?.id:g.exercise===id||g.exercise===k)mark('g371.delete.'+g.key,true);
   else retained.push(g)
 }
 mark('goals',retained);
 if(n&&current(n)){let earlier=specs.filter(p=>p.group===n.group&&p.level<n.level&&!deleted(p.eid)).sort((a,b)=>b.level-a.level)[0];if(earlier)S.levels[n.group]=earlier.level}
 }))return;
 refreshLibrary();if(manager||document.querySelector('#rows37'))manage();else library()
}
function buttons(e){
 let n=ref(e);return (n?'<button class="alt" onclick="Skills37.toggle(\''+n.id+'\')">'+(hidden(n)?'Op kaart tonen':'Van kaart verbergen')+'</button> ':'')+'<button class="alt danger37" data-id="'+esc(e.id)+'" onclick="Skills37.remove(this.dataset.id)">Uit app verwijderen</button>'
}
function manage(){
 const keep=document.querySelector('#rows37'),q0=keep?$('query37').value:'',only0=keep&&$('only37').checked,opens=[...document.querySelectorAll('#rows37 details[open]')].map(e=>e.dataset.index),top=window.scrollY||0;
 let a=Gear362.catalogue().filter(e=>e.skill37),count=a.filter(e=>hidden(by[e.skill37])).length;
 v.innerHTML='<section><button class="alt" onclick="library()">‹ Oefeningenbeheer</button><h2>Skillkaart beheren</h2><p>Verbergen verandert alleen de kaart. Je kunt de oefening nog steeds trainen. Deactiveren in de editor stopt ook de trainingskeuze. Verwijderen haalt de oefening uit je app.</p><button class="full" onclick="Skills37.open(true)">Beheren op de kaart</button><input id="query37" type="search" placeholder="Zoek een oefening of reeks"><label><input id="only37" type="checkbox"> Alleen van de kaart verborgen ('+count+')</label><div id="rows37"></div></section>';
 $('query37').value=q0;$('only37').checked=!!only0;let fill=()=>{
 let q=$('query37').value.toLowerCase(),only=$('only37').checked;
 let result=a.filter(e=>(!only||hidden(by[e.skill37]))&&(e.name+' '+routes[by[e.skill37].route].title).toLowerCase().includes(q));
 $('rows37').innerHTML=routes.map(r=>{
 let items=result.filter(e=>by[e.skill37].route===r.index).sort((a,b)=>by[a.skill37].d-by[b.skill37].d);
 if(!items.length)return '';
 return '<details data-index="'+r.index+'" '+(q||only||opens.includes(String(r.index))?'open':'')+'><summary>'+esc(r.title)+' · '+items.length+'</summary>'+items.map(e=>'<div class="setcard"><b>'+esc(e.name)+'</b><p>'+(hidden(by[e.skill37])?'Verborgen op kaart':e.active?'Op kaart':'Inactief')+'</p>'+Guide312.button(e)+' <button class="alt" onclick="Skills37.edit(\''+e.skill37+'\')">Bewerken</button> '+buttons(e)+'</div>').join('')+'</details>'
 }).join('')||'<p>Geen oefeningen gevonden.</p>'
 };$('query37').oninput=$('only37').onchange=fill;fill();window.scrollTo?.(0,keep?top:0)
}
function edit(id){
 libPick=Gear362.catalogue();let i=libPick.findIndex(e=>e.skill37===id);if(i<0)return manage();
 libCat=libPick[i].cat==='mob'?'mob':libPick[i].locations.includes('home')?'home':'gym';libOpen(i)
}
function open(manager=false,queueFirst=false,embed=false,goalPick=null,focus373=''){
 const rows=libRows(),raw=Gear362.catalogue(),index=new Map(rows.map(e=>[e.skill37,e]));
 let list=[],nodes={},stars=new Set(),planned=new Map(),progress=new Map(),scores=new Map();
 for(let n of specs){
 let e=index.get(n.id);if(!e||!e.active||hidden(n))continue;
 let a={...n,entry:e,name:esc(e.name),state:e.state37,area:e.map?Object.keys(e.map).map(m=>muscles.indexOf(m)).filter(i=>i>=0):n.area};
 if(favorites().includes(n.key))stars.add(n.id);
 if(trial(n))planned.set(n.id,trial(n));
 let history=S.history.flatMap(h=>(h.entries||[]).filter(x=>x.skill37===n.id||x.id===n.eid||n.group!=null&&x.id==='h'+n.group&&x.level===n.level).map(x=>({...x,date:h.date}))).sort((a,b)=>a.date.localeCompare(b.date));
 scores.set(n.id,history.at(-1)?.reps||[]);
 progress.set(n.id,e.count37);
 nodes[a.id]=a;list.push(a)
 }
 for(let n of list){
 while(n.parent&&!nodes[n.parent])n.parent=by[n.parent]?.parent||'';
 if(n.mob&&!nodes[n.mob])n.mob='';
 if(n.ref&&!nodes[n.ref]){
 let anchor=list.filter(x=>!x.mobility&&x.route===n.route).sort((a,b)=>Math.hypot(n.x-a.x,n.y-a.y)-Math.hypot(n.x-b.x,n.y-b.y))[0];
 n.ref=anchor?.id||''
 }}
 const root='<div id="map37"></div>';
 if(!embed)v.innerHTML=root;
 const host=document.getElementById('map37');
 if(!host?.attachShadow)return;
 host.dataset.skilltheme=Theme372.current;host.dataset.mode=Theme372.appearance;const shadow=host.attachShadow({mode:'open'});
 shadow.innerHTML="<style>\n*{box-sizing:border-box}:host{margin:0;background:var(--bg);color:var(--fg);font:15px/1.45 \"DM Sans\",system-ui,sans-serif;color-scheme:inherit}main{max-width:1512px;margin:auto;padding:8px 0 22px}header,.row,.top,.tools,.legend,.stats{display:flex;align-items:center;justify-content:space-between;gap:10px}header{color:var(--accent);font-weight:750;font-size:12px;letter-spacing:1.55px}header span{color:var(--muted);font-size:12px;letter-spacing:.8px}h1{font-size:clamp(28px,3vw,40px);margin:7px 0 11px;letter-spacing:-1.6px}.legend{gap:16px;flex-wrap:wrap;color:var(--fg);font-size:14px}.legend span{display:flex;align-items:center;gap:5px}.tools{margin:0 0 14px;justify-content:flex-start;flex-wrap:wrap}.tools .reset{margin-left:auto}button,select{cursor:pointer;background:var(--soft);color:var(--fg);border:1px solid var(--border);min-height:44px;padding:8px 13px;border-radius:12px;font:inherit;font-weight:600;touch-action:manipulation}button:hover,select:hover{border-color:var(--accent)}button:focus-visible,select:focus-visible,svg:focus-visible,summary:focus-visible{outline:2px solid var(--accent);outline-offset:2px}#mob[aria-pressed=true]{color:var(--purple);border-color:var(--purple);background:var(--tint)}.grid{display:grid;grid-template-columns:minmax(0,1fr) clamp(290px,24vw,355px);gap:15px;align-items:start}#stage{border:1px solid var(--border);background:var(--bg);border-radius:21px;position:relative;overflow:hidden;height:clamp(540px,calc(100dvh - 222px),860px)}#tree{width:100%;height:100%;display:block;touch-action:none;user-select:none;cursor:grab}#tree:active{cursor:grabbing}.node,.branch{cursor:pointer;outline:none}.node:hover,.node:focus-visible{filter:drop-shadow(0 0 7px #c5effa88)}.branch:hover text,.branch:focus-visible text{fill:white}.controls{position:absolute;bottom:10px;left:50%;transform:translateX(-50%);display:flex;gap:5px;align-items:center;padding:4px;background:var(--surface);border:1px solid var(--border);border-radius:16px}.controls button{font-size:20px;width:44px;padding:0;border:0;background:var(--soft)}.controls #fit{width:auto;padding:0 12px;font-size:14px}.controls button:hover{background:var(--soft)}\naside{padding:18px 20px 21px;background:var(--surface);border:1px solid var(--border);border-radius:21px;min-width:0}aside .row:first-child{font-size:12px;color:var(--muted);font-weight:700;letter-spacing:1.75px;text-transform:uppercase}.star{color:var(--warn);font-size:22px;line-height:1;border:0;background:transparent;padding:0 9px}.hero{text-align:center}.hero svg{height:clamp(102px,16vh,160px);display:block;margin:auto;max-width:100%}h2{font-size:26px;margin:6px 0 4px;line-height:1.15;letter-spacing:-.7px}.badge{display:flex;justify-content:center;align-items:center;gap:6px;font-size:15px;font-weight:700}.badge svg{height:19px;margin:0}hr{border:0;border-top:1px solid var(--border);margin:16px 0}.stats{font-weight:bold}.bars{display:flex;gap:7px;margin:11px 0}.bars i{height:7px;background:var(--border);border-radius:6px;flex:1}p{margin:7px 0 12px;color:var(--muted);font-size:14px}small{color:var(--muted);font-size:13px;display:block;margin:10px 0 4px}strong{font-size:18px}.link{background:none;border:0;min-height:37px;padding:3px 4px 4px 0;text-align:left;display:inline-flex;align-items:center;gap:7px}.link:hover{text-decoration:underline}.action{background:var(--primary);color:var(--on);border:none;width:100%;padding:12px;font-weight:750;margin:12px 0 0}.action:hover{background:var(--primary)}.sim{margin:10px 0}.sim button{width:100%;margin-top:7px}footer{color:var(--muted);margin-top:12px;font-size:13px}.routes{margin-top:14px;padding:13px 15px;border:1px solid var(--border);border-radius:16px}summary{cursor:pointer;font-weight:700}.routes div{display:flex;flex-wrap:wrap;gap:7px;margin-top:12px}.routes button{font-size:14px}.routes b{display:block;width:100%;margin:12px 0 2px;color:var(--muted)}#toast{position:absolute;top:10px;left:50%;transform:translateX(-50%);padding:10px 15px;border-radius:14px;background:var(--soft);color:var(--fg);box-shadow:0 2px 12px #0004;pointer-events:none;width:max-content;max-width:95%;text-align:center}#toast:empty{display:none}\n@media(min-width:881px) and (max-width:1100px){.legend{font-size:12px;gap:10px}}\n@media(max-width:880px){main{padding:14px 12px 22px}.grid{display:block}.top{align-items:flex-start;flex-direction:column;gap:0}.legend{gap:5px 12px;font-size:12px;margin-bottom:12px;justify-content:flex-start}.legend span{gap:3px}aside{margin-top:10px;padding:12px 16px 17px}#stage{height:clamp(370px,51dvh,605px)}.tools{gap:6px;margin-bottom:9px}.tools>*{font-size:13px;padding:6px 9px;min-width:0}.tools select{flex:1;max-width:55%}.tools .reset{display:none}header{font-size:10px;letter-spacing:1px}header span{font-size:10px}h1{margin:4px 0 7px}.hero{display:grid;grid-template-columns:66px 1fr;gap:0 12px;text-align:left;align-items:center}.hero svg.main{grid-row:span 2;width:66px;height:66px}.hero h2{margin:0;font-size:22px}.badge{justify-content:flex-start}hr{margin:12px 0}.controls{bottom:6px}.controls button{min-height:40px}.row .star{min-height:35px}}\n@media(max-width:375px){.tools>*{font-size:12px;padding:6px}.legend{gap:3px 8px}header span{letter-spacing:0}#focus{flex:1}}\n\nhtml{scroll-padding-top:8px}main{max-width:1700px;padding-top:12px}\nh1{font-size:clamp(25px,2.4vw,36px)}.tools,#groups{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:9px}\n#groups button{padding:7px 16px}.tools button,.tools select,#groups button{font-size:14px;min-height:40px}\n#groups .on,.primary{color:var(--tint);background:var(--accent)}\n.traces{display:flex;align-items:center;gap:17px;margin-left:12px;color:var(--warn);font-weight:600;font-size:13px}\n.traces span:before{display:inline-block;content:'';vertical-align:middle;border-top:3px solid;margin-right:8px;width:25px;box-shadow:0 0 10px currentColor}.traces span+span{color:var(--accent)}.traces span+span:before{border-top-style:dashed}\n#stage{height:clamp(580px,calc(100dvh - 211px),960px)}.grid{grid-template-columns:minmax(0,1fr) clamp(315px,24vw,365px)}\n#panel{max-height:clamp(580px,calc(100dvh - 211px),960px);overflow:auto;scrollbar-color:var(--stroke) transparent;scrollbar-width:thin;padding:12px 19px 19px}\n#panel .hero .main{height:100px}#panel .hero h2{font-size:23px}\n#panel .row{font-size:11px;letter-spacing:1.6px}\n#panel .action{margin-top:10px}#panel small{margin-top:9px}\n#panel .link{min-height:36px;font-size:14px}\n#panel strong{line-height:1.2}\n#panel .step{color:var(--accent);font-size:12px;letter-spacing:1.6px;font-weight:700;text-transform:uppercase;margin:15px 0 6px}\n#panel .step.try{color:var(--warn)}\n#panel .muted{margin:8px 0;font-size:14px;color:var(--muted)}\n#panel .meter{height:7px;background:var(--border);border-radius:4px;display:block;flex:1}\n#panel .meter b{background:var(--accent);height:100%;display:block;border-radius:4px}\n#world{outline:none}#labels{pointer-events:none}\n#panel .hint{border-radius:8px;background:var(--bg);padding:9px;font-size:13px}\n#panel .mini{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}#panel .mini>*{flex:1;min-width:110px;font-size:14px}\nbutton:disabled{opacity:.55;cursor:default}\n#panel details{margin-top:13px;border-top:1px solid var(--border);padding-top:12px}#panel summary{font-size:14px}\n#panel .link{display:flex;max-width:100%}.link svg{flex-shrink:0}\n#panel .star{font-size:26px}\n#routes{display:flex;gap:6px;overflow:auto;scrollbar-width:thin;scrollbar-color:var(--stroke) transparent;margin-bottom:6px}\n#routes button{white-space:nowrap;min-height:36px;font-size:13px}\n#routes .on{background:var(--tint);color:var(--accent);border-color:var(--stroke)}\n#routes:empty{display:none}\n#stage .controls{max-width:95%}.controls #fit{font-size:13px}\n#queueButton{color:var(--positive)}dialog{border:1px solid var(--border);background:var(--surface);color:var(--fg);padding:18px;border-radius:18px;width:min(510px,96vw);max-height:88dvh;overflow:auto;box-shadow:0 20px 50px #0006}dialog::backdrop{background:#04111dcc}dialog header{font-size:18px;letter-spacing:0;margin:0 0 16px;position:sticky;top:-18px;background:var(--surface);padding:8px 0;z-index:2}dialog input{width:100%;color:var(--fg);background:var(--bg);border:1px solid var(--stroke);font:inherit;border-radius:10px;padding:12px;margin:6px 0}dialog select{width:100%;margin-bottom:6px}dialog .row{padding:6px 0;gap:8px;border-top:1px solid var(--border)}dialog .row button{font-size:14px}dialog .row span{flex:1}dialog .row small{margin:0}dialog h3{margin:16px 0 6px}dialog .row .link{flex:1;min-height:44px}\n#tree{touch-action:none}.hero .badge{margin-top:6px}\n#stage #toast{font-size:14px}\n@media(max-width:1000px){header{font-size:11px}#groups button{padding:6px 10px}.traces{margin-left:3px}.legend{gap:4px 10px}.tools{gap:5px}}\n@media(max-width:880px){.grid{display:block}main{padding-top:10px}.legend{margin-bottom:9px}#stage{height:clamp(348px,48dvh,580px)}#panel{max-height:none;padding:10px 15px 16px;overflow:visible}#panel .hero .main{height:60px}#panel .hero h2{font-size:21px}#groups button{padding:6px 8px;flex:1 1 auto;font-size:13px}#groups .traces{width:100%;justify-content:center;gap:20px;margin:4px 0;font-size:12px}.tools{display:grid;grid-template-columns:repeat(4,1fr)}.tools button{padding:6px 4px;font-size:13px}.tools .reset{display:none}#routes{margin:0 0 6px}#groups{gap:4px;margin-bottom:4px}.controls{bottom:4px}.controls button{min-height:38px}#groups button:first-child{display:none}.top{gap:0}header span{font-size:10px}#panel .row{font-size:11px}}\n@media(max-width:380px){#groups button,.tools button{font-size:12px;padding:5px 3px}.legend{gap:3px 8px}.legend span{font-size:11px}.traces{gap:10px}.traces span:before{width:16px}}\n\n.routeFocus{width:100%;margin-top:12px;color:var(--accent)}.hero h2{overflow-wrap:normal;text-wrap:balance} \n:host{display:block}header button{font-size:13px;padding:6px;min-height:40px}header{justify-content:flex-start;flex-wrap:wrap}.manage37{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}.manage37 button{font-size:13px}.hero h2,button{overflow-wrap:anywhere}.hint{line-height:1.55}.tools button:disabled,#groups button:disabled{opacity:.42}#stage{scroll-margin-top:8px}main{min-width:0} @media(max-width:1100px){.grid{display:block}#panel{max-height:none;overflow:visible}#stage{height:clamp(348px,48dvh,580px)}} \nh1,h2,.hero strong{font-family:var(--heading),sans-serif}button,select,dialog input{border-radius:var(--b)}\n#stage,#panel,dialog,.hint{border-radius:var(--r)}\n#groups .on,#routes .on{background:var(--selected);color:var(--selink);border-color:transparent}\n#panel .hero{border-radius:var(--r)}.traces span:first-child:before{border-color:var(--warn)}\n:host([data-skilltheme=tempo]) :is(h1,h2,strong){text-transform:uppercase;letter-spacing:.02em}\n:host([data-skilltheme=bries]) .hero{background:var(--wave) center top / 100% auto no-repeat}\n:host([data-skilltheme=daglicht]) .hero{background:radial-gradient(circle at 50% 30%,var(--tint), transparent 56%)}\nbutton:hover{border-color:var(--accent)}.controls{background:var(--surface)}\n#stage .controls{width:max-content;max-width:98%;gap:3px}\n#stage .controls #fit{white-space:nowrap;min-width:78px;padding-inline:7px}\n#stage .controls button{flex-shrink:0}\n@media(max-width:355px){#stage .controls button{width:37px}#stage .controls #fit{min-width:71px;font-size:12px}}\n\n</style><main>\n<header><button id=\"back37\">‹ Terug</button><button id=\"manage37\">Beheer</button><button id=\"legacy37\">Eigen reeksen</button></header><div class=\"top\"><h1>Skillkaart</h1><div id=\"legend\" class=\"legend\"></div></div>\n<div id=\"groups\"></div><div id=\"routes\"></div>\n<div class=\"tools\"><button id=\"find\">Zoeken</button><button id=\"mob\" aria-pressed=\"true\">◇ Mobiliteit</button><button id=\"focus\">Selectie</button><button id=\"queueButton\">Training</button></div>\n<div class=\"grid\"><div id=\"stage\">\n<svg id=\"tree\" tabindex=\"0\" role=\"group\" aria-label=\"Calisthenicskaart. Gebruik de pijltjestoetsen om te verschuiven en plus en min om te zoomen.\"><g id=\"world\"></g><g id=\"labels\"></g></svg>\n<div class=\"controls\"><button id=\"minus\" aria-label=\"Uitzoomen\">−</button><button id=\"fit\">Overzicht</button><button id=\"bodyButton\" title=\"Naar het lichaam\" aria-label=\"Naar het lichaam\">◎</button><button id=\"plus\" aria-label=\"Inzoomen\">+</button></div><div id=\"toast\" role=\"status\"></div>\n</div><aside id=\"panel\" aria-live=\"polite\"></aside></div>\n<footer>Versleep de kaart en zoom met twee vingers of het muiswiel. Tik op het lichaam om terug te keren naar het midden. De figuren geven het type beweging aan.</footer></main>\n<dialog id=\"dialog\"><header><span id=\"dialogTitle\"></span><button aria-label=\"Sluiten\" id=\"close\">✕</button></header><div id=\"content\"></div></dialog>\n";
 const goBack=()=>goalPick?goalPick(null):manager?manage():D36.jump(0);
 shadow.getElementById('back37').onclick=goBack;
 if(goalPick){
 shadow.getElementById('back37').textContent=goalPick.picker?'← Oefeningen':'← Doelen';
 for(const id of ['manage37','legacy37','queueButton'])shadow.getElementById(id).style.display='none'
 }
 shadow.getElementById('manage37').onclick=manage;
 shadow.getElementById('legacy37').onclick=()=>D36.legacy(true);
 let selected=list.find(n=>n.state==='now'&&stars.has(n.id))?.id||list.find(n=>stars.has(n.id))?.id||list.find(n=>n.state==='now')?.id||list[0]?.id;
 if(goalPick?.picker)selected=list.find(n=>goalPick.picker.includes(n.entry.id)&&!!n.mobility===goalPick.mob)?.id||list.find(n=>goalPick.picker.includes(n.entry.id))?.id||selected;
 if(!list.length){shadow.querySelector('main').innerHTML='<p>Geen zichtbare oefeningen.</p><button id="empty37">Kaart beheren</button>';shadow.getElementById('empty37').onclick=goalPick?goBack:manage;return}
 const setStar=id=>change(()=>{let k=by[id].key,a=favorites();mark('skillFav',a.includes(k)?a.filter(x=>x!==k):[...a,k])});
 const schedule=(id,place)=>change(()=>{
  if(place)for(let n of specs)if(n.id!==id&&!n.mobility&&!by[id].mobility&&n.route===by[id].route&&trial(n)===place){mark(key(n),'');planned.delete(n.id)}
  mark(key(by[id]),place)
 });
 const setMob=on=>change(()=>mark('s37.mobility',on));
 const dest=n=>n.entry.locations.includes('home');
 const material=n=>n.entry.homeRule362?Gear362.desc(n.entry.homeRule362):esc(n.entry.equipment||'Geen extra materiaal');
 const subtitle=n=>[dest(n)&&'Thuis',n.entry.locations.includes('gym')&&'Gym',n.entry.locations.includes('out')&&'Buiten'].filter(Boolean).join(' / ')||'Geen beschikbare locatie';
 const targets=n=>[n.entry.min,n.entry.max,n.entry.type==='static'?'sec':'reps'];
 const bodyNames=muscles;
 let showMob=!!goalPick?.picker||get('s37.mobility',true);if(selected&&nodes[selected].mobility&&!showMob)selected=list.find(x=>!x.mobility)?.id||selected;
 if(nodes[selected].mobility)showMob=true;
 const W=2490,H=1950,cx=W/2,cy=H/2,groups=['Push','Pull','Legs','Core','Skills'];
 const routeOf=n=>{let path=[];while(n){path.unshift(n);n=nodes[n.parent]}return path};
 const activeOf=n=>routeOf(n).reverse().find(x=>x.state==='now')||routeOf(n).reverse().find(x=>x.state==='done');
 const nextOf=n=>routeOf(n).find(x=>x.state==='try');
 const legacyQueue=raw.filter(x=>x.skill37&&!nodes[x.skill37]&&trial(by[x.skill37]));
 const cancelHidden=id=>{if(schedule(id,''))open(manager,true)};
 const hideHere=id=>{if(change(()=>mark('s37.hide.'+id,true)))open(true)};
 function setLevel(n){
 if(!n||!confirm('Stel '+n.entry.name+' in als je huidige niveau. Bevestig dat je de techniek beheerst.'))return;
 if(change(()=>{if(n.group!=null){S.levels[n.group]=n.level;for(const x of specs)if(x.group===n.group&&get('state'+x.key)==='active')mark('state'+x.key,'');mark('state'+n.key,'')}else mark('state'+n.key,'active')}))open(manager)
 }
 // Scoped rendering keeps the skill controls independent of the app navigation.
 function mount(document){
let skin,light,tempo,mint,palette,nodeFill,water,guide,gold,aqua;
function colors380(){
 skin=Theme372.current;light=Theme372.appearance==='light';tempo=skin==='tempo';mint=skin==='mint'&&!light;
 host.dataset.mode=Theme372.appearance;host.dataset.skilltheme=skin;
[palette,nodeFill,water,guide]=({
 mintlight:[{done:'#00745b',now:'#0c6896',try:'#a4511f',lock:'#536979',mob:'#8653af'},{done:'#cef2e5',now:'#def2ff',try:'#ffebd8',lock:'#eff7f5',mob:'#f3e9fb'},'#f4fcfa','#c6e0d9'],
 daglichtdark:[{done:'#79e5bf',now:'#bbabff',try:'#ffbf70',lock:'#c6c1de',mob:'#ffa4de'},{done:'#194347',now:'#3c3568',try:'#483246',lock:'#242444',mob:'#49244b'},'#191932','#403c65'],
 tempolight:[{done:'#4b7007',now:'#bb330c',try:'#007579',lock:'#52555c',mob:'#7743a4'},{done:'#e8f4ce',now:'#ffe4d7',try:'#d9f1f3',lock:'#f3f3f2',mob:'#f2e7fb'},'#fcfcfa','#d8d8d7'],
 briesdark:[{done:'#d4fc66',now:'#64dfd3',try:'#76c8fa',lock:'#a4c7cf',mob:'#cab4ff'},{done:'#2b461d',now:'#134747',try:'#153e54',lock:'#0d2b37',mob:'#332847'},'#061e2a','#21505b'],
 daglicht:[{done:'#08765e',now:'#5944d6',try:'#b04520',lock:'#68708a',mob:'#a0378a'},{done:'#c8f4e3',now:'#eee8ff',try:'#ffdeca',lock:'#f4f3f5',mob:'#fce1f6'},'#f8f6ff','#ded8ee'],
 bries:[{done:'#437014',now:'#007678',try:'#0966a4',lock:'#57737d',mob:'#7455ad'},{done:'#e5faae',now:'#d6f9f2',try:'#d9f0ff',lock:'#f6fafb',mob:'#eee7ff'},'#eaf7f9','#c9e6e9'],
 tempo:[{done:'#c0ef71',now:'#ff774d',try:'#6cdfe3',lock:'#a5adb5',mob:'#c8abff'},{done:'#293823',now:'#49271f',try:'#163638',lock:'#202328',mob:'#332847'},'#121418','#303338'],
 mint:[{done:'#64efba',now:'#68caff',try:'#ffcb6b',lock:'#8799ae',mob:'#c0a1ff'},null,'#091724','#284356']
})[light===['bries','daglicht'].includes(skin)?skin:skin+Theme372.appearance];
gold=light?'#f5ae32':'#ffc362';aqua=mint?'#60ecff':palette.now;
}
colors380();
function skinShape(r,f,c,w,mob){
 const box=(d,s,t='')=>`<rect ${t} x="-${d}" y="-${d}" width="${d*2}" height="${d*2}" rx="${s}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`;
 if(mob)return box(r*.79,tempo?2:9,'transform="rotate(45)"');
 if(tempo)return `<path d="M0 -${r*1.1}L${r} -${r*.55}V${r*.55}L0 ${r*1.1}L-${r} ${r*.55}V-${r*.55}Z" fill="${f}" stroke="${c}" stroke-width="${w}"/>`;
 return skin==='bries'?box(r*.95,r*.35):circle(0,0,r,f,c,w)
}
function skinNode(n,selected){
 const s=n.state,c=palette[s],m=s==='mob',contrast=light?'white':'#101011';
 let a=light?tr(0,3,skinShape(36,guide,'none',0,m)):'';
 a+=skinShape(36,selected?aqua:nodeFill[s],c,s==='lock'?1.7:2.6,m)+athlete(n.pose,selected?contrast:c,m?.75:.93);
 if(!m)a+=circle(26,24,12,c,water,2)+icon(26,24,s,contrast,.83);
 if(stars.has(n.id))a+=circle(-28,-26,14,gold,water,2)+icon(-28,-26,'star','#382509',1.08);
 return a
}
function skinSky(){
 let a='<rect x="-2700" y="-2000" width="8000" height="6500" fill="'+water+'"/>';
 for(let r=199;r<1150;r+=104)a+='<ellipse cx="1245" cy="975" rx="'+r*1.285+'" ry="'+r+'" fill="none" stroke="'+guide+'" stroke-dasharray="'+(tempo?'15 6':'3 10')+'" stroke-width="1.8"/>';
 if(tempo)a+='<defs><pattern id="grid372" width="46" height="46" patternUnits="userSpaceOnUse">'+line('M0 46V0H46',guide,1)+'</pattern></defs><rect width="2490" height="1950" fill="url(#grid372)"/>';
 if(skin==='bries')for(let j=0;j<20;j++){
 a+=line('M'+(190+j*44)+' -160q95 296 -193 425t-950 170',guide,2);
 a+=line('M'+(2300-j*44)+' 2110q-95 -296 193 -425t950 -170',guide,2)
 }
 if(skin==='daglicht'){
 a+='<defs><pattern id="specks372" width="35" height="35" patternUnits="userSpaceOnUse">'+circle(2,2,1.8,guide)+'</pattern></defs><rect width="2490" height="1950" fill="url(#specks372)"/>';
 for(const [x,y] of [[350,460],[850,260],[2070,560],[760,1580],[1630,1650],[1950,1280],[1080,675]])a+=tr(x,y,'<path d="M0 -14Q1 -1 12 0Q1 1 0 14Q-1 1 -12 0Q-1 -1 0 -14" fill="#ffb332"/>')
 }
 return a
}
function countR3(){const n=list.filter(n=>n.state==="done").length;return n+(n===1?" skill behaald":" skills behaald")}
function skinHub(){
 let a=circle(0,0,174,guide,light?'#a1bccd':'#545960',2)+circle(0,0,153,light?'white':'var(--surface)',water,2);
 for(let j=0;j<60;j++)a+=line('M0 -165 v'+(j%5?2:8),j%5?(light?'#8aaabb':'#67696d'):aqua,3.8,'transform="rotate('+j*6+')"');
 return tr(cx,cy,a+body(nodes[selected])+svgTxt(0,130,countR3(),'var(--fg)',18))
}

const names={done:'Behaald',now:'Huidig niveau',try:'Proefniveau',lock:'Vergrendeld',mob:'Mobiliteit'};
function line(d,c,w,extra=''){return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`}
function circle(x,y,r,fill,c='none',w=1,attrs=''){return `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${c}" stroke-width="${w}" ${attrs}/>`}
function label(x,y,s,c,size=16,weight=700,align='middle',extra=''){return `<text x="${x}" y="${y}" fill="${c}" font-family="DM Sans,Arial,sans-serif" font-weight="${weight}" font-size="${size}" text-anchor="${align}" ${extra}>${s}</text>`}
// Head, shoulders, hips, elbow/wrist and knee/ankle. The far side is drawn first.
const poses={
press:[[-22,-11],[-14,-9],[3,-3],[-13,2,-14,13],[13,3,24,10],[-8,1,-9,12],[12,1,22,8],'M-19 14H-10M21 13l3 -4'],
low:[[-23,0],[-15,-1],[3,3],[-5,5,-15,11],[13,6,24,10],[-10,3,-18,9]],
wide:[[0,-11],[0,-4],[0,9],[-14,-4,-23,10],[-4,12,-5,16],[14,-4,23,10],[4,12,5,16],'M-12 -4H12'],
wall:[[-6,-20],[-3,-12],[4,3],[-12,-5,-19,-10],[8,12,13,22],null,null,'M-20 -21V22M8 22H14'],
incline:[[-21,-16],[-13,-12],[3,0],[-13,-4,-12,4],[12,8,22,16],null,null,'M-20 5H-6M-18 6V17M-9 6V17'],
lean:[[-23,-10],[-15,-9],[1,-7],[-9,1,-3,11],[13,0,23,9]],
pike:[[12,9],[13,0],[-1,-17],[19,8,23,17],[-11,1,-20,17],null,null,'M-21 17h6M19 18h6'],
ipike:[[9,8],[9,-1],[-3,-18],[15,4,22,7],[-12,0,-20,17],null,null,'M14 9h11M16 10v8M24 10v8'],
pikelow:[[15,14],[10,6],[-4,-13],[19,6,22,16],[-13,1,-21,16]],
hand:[[-3,18],[-3,9],[0,-6],[-11,15,-11,24],[4,-16,11,-24],[5,15,5,24],[8,-13,14,-23],'M16 -25V24M-16 24H-7M1 24H10'],
as:[[-11,-20],[-12,-11],[-9,6],[-13,2,-15,12],[3,5,17,14],[-7,1,-6,12],[5,8,20,16],'M-20 13H-2M-18 14V19M-5 14V19'],
sup:[[0,-20],[0,-12],[0,5],[-10,-2,-12,9],[-4,14,-1,22],[10,-2,12,9],[4,14,2,22],'M-18 10H-7M7 10H18'],
tuck:[[-12,-19],[-13,-11],[-8,7],[-13,1,-14,13],[6,-4,17,7],[-5,1,-4,13],[10,-2,19,6],'M-19 14h20M-16 15v4M-2 15v4'],
squat:[[-7,-18],[-3,-10],[9,4],[-14,-9,-22,-9],[-6,6,-3,20],null,null,'M-11 20h9'],
deep:[[-8,-15],[-5,-7],[10,10],[-14,-7,-22,-7],[-7,4,-4,18],null,null,'M-11 18h9'],
lunge:[[-4,-20],[-4,-11],[-3,5],[-12,-5,-10,2],[-16,4,-17,18],[5,-5,0,1],[9,16,21,17],'M-23 19H-16'],
split:[[-5,-20],[-3,-12],[0,4],[-11,-4,-8,2],[-14,4,-16,19],[6,-6,4,3],[9,12,20,19]],
pistol:[[-6,-16],[-2,-8],[11,8],[-14,-8,-21,-8],[-5,4,-2,18],null,[-5,8,-23,8]],
assist:[[0,-9],[0,-1],[0,12],[-12,-7,-15,-20],[5,20,15,21],[12,-7,15,-20],[-3,20,8,21],'M-22 -21H22M-6 23H17'],
pull:[[0,-14],[0,-6],[0,9],[-11,1,-15,-13],[4,17,0,24],[11,1,15,-13],[-4,17,0,24],'M-22 -14H22'],
weight:[[0,-15],[0,-7],[0,6],[-10,-1,-15,-15],[6,14,8,23],[10,-1,15,-15],[-6,14,-8,23],'M-22 -16H22M0 6V16M-3 17h6v4h-6Z'],
lever:[[-20,4],[-12,5],[6,5],[-7,-4,-2,-14],[0,-5,15,0],null,[4,-7,18,1],'M-13 -15H12'],
adv:[[-21,3],[-13,4],[5,4],[-7,-5,-3,-15],[11,-8,22,0],null,null,'M-13 -16H12'],
bug:[[-22,10],[-14,9],[2,11],[-11,-3,-10,-15],[4,-4,18,-6],[-20,0,-24,-8],[13,7,23,1]],
plank:[[-22,-6],[-14,-5],[4,-3],[-13,7,-23,7],[14,2,24,7]],
long:[[-21,-5],[-12,-4],[5,-1],[-18,6,-25,7],[15,4,24,8]],
hollow:[[-20,-1],[-12,5],[4,10],[-17,-5,-21,-15],[4,-5,19,-7]],
wrist:[[-15,-15],[-12,-7],[6,-7],[-12,3,-13,14],[6,12,21,13],null,null,'M-19 14h8'],
fold:[[5,-7],[-2,-4],[-17,10],[8,3,19,7],[1,11,21,10],null,null,'M22 10V4'],
ankle:[[-8,-18],[-5,-10],[2,5],[-13,-5,-20,-7],[-16,5,-8,19],null,[11,16,21,17],'M-21 -20V19'],
circle:[[0,-19],[0,-11],[0,4],[-11,-9,-21,-6],[-5,12,-8,21],[11,-9,21,-6],[5,12,8,21],'M-21 -15q-9 6 -1 14M21 -15q9 6 1 14'],
slide:[[0,-18],[0,-10],[0,5],[-14,-8,-14,-21],[-5,13,-8,22],[14,-8,14,-21],[5,13,8,22]]
};
function athlete(key,c,scale=1){
 const [h,s,b,a,l,d,r,k]=poses[key];
 const limb=(p,v,w)=>line('M'+p+'L'+v.slice(0,2),c,w)+line('M'+v.slice(0,2)+'L'+v.slice(2),c,w*.74);
 return `<g transform="scale(${scale})">${k?line(k,c,2.1):''}<g opacity=".62">${d?limb(s,d,4.7):''}${r?limb(b,r,5.6):''}</g>${line('M'+h+'L'+s,c,3)}${circle(...h,4.45,c)}${line('M'+s+'L'+b,c,8)}${circle(...s,5.25,c)}${limb(s,a,4.7)}${limb(b,l,5.6)}</g>`
}
const icon=(x,y,k,c,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})">`+(
 k==='done'?line('M-6 0l4 4 8-9',c,3):
 k==='try'?line('M-5 -3L0 -7L5 -3M-5 5L0 1L5 5',c,2.7):
 k==='lock'?line('M-4 -1v-3a4 4 0 0 1 8 0v3',c,2.2)+`<rect x="-6.5" y="-1" width="13" height="9" rx="2" fill="${c}"/>`:
 k==='mob'?line('M-7 0L0 -7L7 0L0 7Z',c,2.6):
 k==='star'?' <path d="M0 -9L3 -3L10 -3L5 2L6 9L0 5L-6 9L-5 2L-10 -3L-3 -3Z" fill="'+c+'"/>':
 circle(0,0,6,'none',c,2.2)+circle(0,0,2.5,c))+'</g>';

const defs=`<defs>
<radialGradient id="sky"><stop stop-color="#15384a"/><stop offset="1" stop-color="#081521"/></radialGradient>
<radialGradient id="hub"><stop stop-color="#204d59"/><stop offset="1" stop-color="#0b202e"/></radialGradient>
<pattern id="dots" width="31" height="31" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1.15" fill="#94c2d9" opacity=".16"/></pattern>
</defs>`;
const tr=(x,y,b,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})">${b}</g>`;
function glow(c,r=36,amount=7){
 return Array.from({length:amount},(_,i)=>circle(0,0,r+(i+1)*4,c,'none',1,'opacity=".036"')).join('')
}
function orb(n,sel=false){
 if(!mint)return skinNode(n,sel);
 const s=n.state,c=palette[s],m=s==='mob',locked=s==='lock';
 const shape=(r,fill,stroke,w)=>m?`<rect transform="rotate(45)" x="-${r*.79}" y="-${r*.79}" width="${r*1.58}" height="${r*1.58}" rx="7" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`:circle(0,0,r,fill,stroke,w);
 let o=sel?glow(c,41,9)+shape(47,'none',c,1.3)+[0,90,180,270].map(a=>`<path transform="rotate(${a})" d="M-5 -47L0 -54L5 -47L0 -42Z" fill="${c}"/>`).join(''):s==='now'?glow(c,36,4):'';
 o+=shape(36,'#0b1927',locked?'#394c60':c,sel?3.5:2)+shape(31,({done:'#124138',now:'#133951',try:'#47331d',lock:'#192939',mob:'#352750'})[s],locked?'#26384c':c+'69',1.2)+athlete(n.pose,c,m?.78:.95);
 if(!m)o+=circle(26,24,12,'#0a1a26','#0a1a26',2)+circle(26,24,10.5,c)+icon(26,24,s,'#0c1826',.81);
 if(stars.has(n.id))o+=circle(-28,-26,11,'#172639')+icon(-28,-26,'star','#ffcf69',1);
 return o
}
const paths=[
[[2,'M36 31Q19 27 16 49L26 45Z'],[0,'M48 33L36 31 26 46Q39 55 48 48Z'],[4,'M17 49Q12 56 13 69L22 64 25 47Z'],[14,'M13 68Q5 78 4 95L10 96 21 66Z'],[5,'M49 52L39 52 40 85 49 90Z'],[18,'M37 52L30 50 34 71 30 81 38 85Z'],[10,'M30 78L40 86 47 97 36 94Z'],[11,'M38 96L48 99 45 126Z'],[6,'M29 90Q22 113 35 140L42 139 39 111Z'],[12,'M29 85L37 96 39 109 26 106Z'],[17,'M34 148L41 150 38 187 33 185Z']],
[[15,'M44 21L29 32 48 56 48 23Z'],[2,'M29 32Q18 32 16 49L26 46 34 39Z'],[16,'M28 46L34 40 44 53 32 55Z'],[3,'M28 51L39 56 46 59 40 80 32 70Z'],[13,'M48 58L43 69 40 85 48 88Z'],[1,'M16 50L26 47 21 66 13 69Z'],[14,'M13 69L21 66 10 96 4 95Z'],[8,'M31 84Q49 81 49 103Q37 112 26 103Z'],[7,'M27 107L46 109 42 140 34 140Z'],[9,'M34 146Q25 157 35 181L40 174 43 154Z']]];

Object.assign(poses,{
 thand:[[-2,17],[-2,8],[0,-9],[-10,16,-11,23],[12,-18,18,-6],[8,16,8,23],[-7,-18,-15,-9]],
 crow:[[-19,0],[-10,-4],[4,-12],[-4,3,-11,15],[-1,0,17,-4],[0,2,1,14],[9,-4,20,-7]],
 side:[[-15,-14],[-9,-7],[6,2],[-12,3,-15,14],[15,9,24,14],[-4,-13,0,-23]],
 crunch:[[-14,-8],[-9,0],[4,12],[-2,-3,6,2],[13,-4,22,12]],
 hang:[[-4,-11],[-3,-3],[-1,13],[-11,-10,-15,-21],[10,12,23,11],[5,-10,11,-21],null,'M-21 -22H18'],
 flag:[[-20,14],[-11,14],[1,1],[-18,9,-23,14],[8,-9,16,-19]],
 calf:[[0,-21],[0,-13],[0,3],[-8,-5,-9,4],[-3,12,-4,21],[8,-5,9,4],[3,12,4,21],'M-4 21l-4 3M4 21l4 3'],
 onecalf:[[0,-21],[0,-13],[0,3],[-8,-5,-9,4],[-3,12,-4,21],[8,-5,9,4],[11,8,3,14],'M-4 21l-4 3'],
 bridge:[[-22,10],[-14,10],[2,-3],[-7,12,1,13],[15,-5,21,11]],
 kick:[[-18,-9],[-11,-4],[5,-5],[-11,4,-13,14],[6,11,18,14],null,[15,-10,23,-14]],
 nord:[[-18,-12],[-12,-5],[0,4],[-16,4,-19,10],[9,12,22,12]],
 ls:[[-11,-19],[-11,-10],[-8,10],[-15,2,-15,15],[7,10,23,9],[-4,4,-4,15],null,'M-20 16H2'],
 vs:[[-13,-11],[-12,-3],[-5,14],[-14,6,-14,18],[3,0,11,-18],[-3,7,-2,18]],
 fl:[[-21,6],[-13,6],[4,6],[-6,-4,1,-14],[14,6,25,6],null,null,'M-12 -15H12'],
 deadhang:[[0,-7],[0,1],[0,13],[-6,-9,-11,-20],[-2,19,-3,25],[6,-9,11,-20],[2,19,3,25],'M-18 -21H18'],
 row:[[-20,-4],[-12,0],[4,5],[-9,-8,-7,-17],[13,9,22,14],null,null,'M-17 -18H5']
})

const svgTxt=(x,y,s,c,size,align='middle',attrs='')=>label(x,y,s,c,size,700,align,attrs);
const safe=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;');
function body(n){
 const segment='M50 20H44L40 28 24 33 15 44 11 67 2 96 1 109 9 111 12 96 23 68 28 54 34 76 25 98 27 124 32 143 28 160 32 186 27 198 41 198 43 151 49 108 50 108Z';
 const c=n.state==='mob'?palette.mob:aqua;
 const figure=paths.map((side,i)=>tr(i?6:-106,-95,
 '<ellipse cx="50" cy="12" rx="11" ry="14" fill="#709bb1"/>'+
 [0,1].map(f=>'<g transform="'+(f?'translate(100 0) scale(-1 1)':'translate(0 0)')+'"><path fill="#35516a" d="'+segment+'"/>'+
 side.map(([k,d])=>'<path stroke="#102435" stroke-width="1.2" fill="'+(n.area.includes(k)?c:'#7197a9')+'" d="'+d+'"/>').join('')+'</g>').join(''))).join('');
 return light?figure.replaceAll("#709bb1","#91acba").replaceAll("#35516a","#dce6ee").replaceAll("#102435","#fff").replaceAll("#7197a9","#9aafbf"):figure
}
function hub(){
 if(!mint)return skinHub();
 let h=glow('#3fc8bb',172,9)+circle(0,0,172,'#0a1926','#417e83',2)+circle(0,0,151,'url(#hub)','#5ba8a1',3)+circle(0,0,142,'none','#326369',1.8);
 for(let i=0;i<80;i++)h+=line('M0 -165v'+(i%5?4:9),i%5?'#46837f':'#91f7d8',2,'transform="rotate('+i*4.5+')"');
 return tr(cx,cy,h+body(nodes[selected])+svgTxt(0,127,countR3(),'#a8ddd6',18))
}
function routesFor(id){const n=nodes[id];return n.state==='mob'?[...routeOf(nodes[n.ref]),n]:routeOf(n)}
const edges=id=>new Set(routesFor(id).map(v=>v.id));
function art(){
 if(!mint)return skinSky();
 let sky=defs+'<rect x="-2700" y="-2000" width="8000" height="6500" fill="#091724"/><rect width="'+W+'" height="'+H+'" fill="url(#sky)"/><rect x="-2400" y="-1800" width="7600" height="6100" fill="url(#dots)"/>';
 for(let r=198;r<=962;r+=104)sky+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+r*1.285+'" ry="'+r+'" fill="none" stroke="#284356" stroke-width="1.7" stroke-dasharray="4 10"/>';
 let seed=5;function rng(){seed=seed*16807%2147483647;return seed/2147483647}
 for(let i=0;i<375;i++){let x=rng()*W,y=rng()*H;sky+=i%9?circle(x,y,1+rng(),i%3?'#3a5a72':'#557888'):tr(x,y,'<path d="M0 -5L1 -1L5 0L1 1L0 5L-1 1L-5 0L-1 -1Z" fill="#7199a8"/>')}
 return sky
}
const sky=art();
function scene(){
 const goal=new Set([...stars].filter(k=>showMob||nodes[k].state!=='mob').flatMap(k=>[...edges(k)])),focus=edges(selected);
 let lines='',lit='',extra='',orbs='';
 for(let n of list){
  const mob=n.state==='mob';if(mob&&!showMob)continue;
  const p=nodes[n.parent||n.ref],x=p?.x??cx,y=p?.y??cy,dx=n.x-x,dy=n.y-y;
  const d='M'+x+' '+y+' L'+n.x+' '+n.y;
  const c=n.state==='lock'?(mint?'#55738c':light?'#a6bdc5':'#515960'):palette[n.state];
  const base=line(d,water,10)+line(d,c,mob?3:5,mob?'stroke-dasharray="5 7"':n.state==='lock'?'stroke-dasharray="6 8"':'');
  if(mob)extra+=base;else lines+=base;
  const active=focus.has(n.id),star=goal.has(n.id);
  if(star||active){
    let color=star?gold:aqua;
    for(let i=1;i<=5;i++)lit+=line(d,color,8+i*6,'opacity=".077"');
    if(star)lit+=line(d,gold,active?14:7);
    if(active&&!star)lit+=line(d,mint?"#1e5363":water,7);
    if(active)lit+=line(d,aqua,star?5:7,'stroke-dasharray="13 7"')
  }
  let key=n.id===selected,a=key?1.07:n.state==='lock'&&!star?.83:.92;
  let outline=key?circle(0,0,52,'none',aqua,3):star?circle(0,0,48,'none',gold,3):'';
  if(!mint)outline=key||star?skinShape(45,'none',key?aqua:gold,3,mob)+skinShape(40,'none',key?aqua:gold,1,mob):'';
  orbs+=`<g data-node="${n.id}" aria-label="${n.name}, ${names[n.state]}" role="button" class="node" tabindex="0" aria-pressed="${key}" transform="translate(${n.x} ${n.y}) scale(${a})"><title>${n.name} · ${names[n.state]}</title>${circle(0,0,47,'transparent')}${outline}${orb(n,key)}${planned.has(n.id)?circle(26,-26,13,'#fff')+svgTxt(26,-20,'+','#183248',19):''}</g>`
 }
 return sky+extra+lines+lit+'<g data-hub="1" style="cursor:pointer">'+hub()+'</g>'+orbs
}
const compact=n=>n.entry.name!==by[n.id].name?n.name:({inc:'Incline push-up',ls:'L-sit',dia:'Diamond push-up',ipike:'Incline pike',scalf:'Slow calf raise',pl:'Plank',rev:'Reverse lunge',ap:'Assisted pull-up',wh:'Wall handstand',sup:'Support hold',lg:'Long-lever bridge',pu:'Pull-up',tuckl:'Tuck lever',bl:'Bulgarian squat',ytw:'Y-T-W raises',wpl:'Wall plank'})[n.id]||n.name;
function tags(z,tx,ty,w,h){
 let res='',taken=[],font=z<.5?12:13,candidates=list.filter(n=>showMob||n.state!=='mob');
 function free(x,y,v,wid,ht,except){
 const box=[x-wid/2,y-ht/2,x+wid/2,y+ht/2];
 if(box[0]<2||box[1]<2||box[2]>w-2||box[3]>h-2||taken.some(([a,b,c,d])=>box[0]<c&&box[2]>a&&box[1]<d&&box[3]>b))return false;
 if(candidates.some(n=>n!==except&&Math.abs(tx+n.x*z-x)<wid/2+z*38&&Math.abs(ty+n.y*z-y)<ht/2+z*38))return false;
 if(Math.hypot(tx+cx*z-x,ty+cy*z-y)<164*z+ht/2)return false;
 taken.push(box);return true
 }
 const groupsAt=[[0,.892,.165],[1,.108,.165],[2,.61,.955],[3,.959,.62],[4,.314,.055]];
 if(z<.61&&w>440)for(let [i,u,v] of groupsAt){
   let x=tx+W*u*z,y=ty+H*v*z;
   if(free(x,y,'',76,21))res+=svgTxt(x,y+4,groups[i].toUpperCase(),'var(--muted)',12,'middle','letter-spacing="1.8" stroke="var(--bg)" stroke-width="4" paint-order="stroke"')
 }
 const priority=n=>n.id===selected?0:stars.has(n.id)?1:planned.has(n.id)?2:n.state==='now'?3:n.state==='try'?4:5;
 for(let n of candidates.sort((a,b)=>priority(a)-priority(b)||Math.hypot(a.x*z+tx-w/2,a.y*z+ty-h/2)-Math.hypot(b.x*z+tx-w/2,b.y*z+ty-h/2))){
 let i=priority(n);if(i>2&&z<.51||i>3&&z<.66||i>4&&z<.86)continue;
 let x=n.x*z+tx,y=n.y*z+ty;
 if(x<0||x>w||y<0||y>h)continue;
 let s=compact(n),len=s.length*font*.58+15,gap=(i===0?57:41)*z+11,col=i===0?aqua:i===1?gold:i===2?'white':'#d7e5ef';
 let y1=y+gap,x1=x;
 for(let [xx,yy] of [[x,y1],[x,y-gap],[x+gap+len/2-5,y],[x-gap-len/2+5,y],[x+gap*.8,y1],[x-gap*.8,y1]]){
 if(free(xx,yy,s,len,20,n)){x1=xx;y1=yy;break}
 if(i>1)x1=-999
 }
 if(x1===-999)continue;x1=Math.min(w-len/2-2,Math.max(x1,len/2+2));y1=Math.max(11,Math.min(h-11,y1));
 res+=`<rect x="${x1-len/2}" y="${y1-10}" width="${len}" height="20" rx="6" fill="${light?(i===0?aqua:i===1?gold:'white'):'#091623'}" fill-opacity=".96"/>`+svgTxt(x1,y1+4,s,light?(i===0?"white":"#172432"):col,font)
 }
 return res
}

const scoresFor=n=>scores.get(n.id);const el=id=>document.getElementById(id),svg=el('tree'),world=el('world'),panel=el('panel'),dialog=el('dialog'),content=el('content');
const sym=k=>`<svg width="20" height="20" viewBox="-12 -12 24 24" aria-hidden="true">${icon(0,0,k,palette[k])}</svg>`;
function legend380(){el('legend').innerHTML=Object.keys(names).map(k=>'<span>'+sym(k)+(k==='now'?'Huidig':names[k])+'</span>').join('');
}
legend380();host.recolor380=()=>{colors380();legend380();render()};
let z=1,tx=0,ty=0,mode='fit',timer,group=null,chosenRoute=null,view='home',activeQueue=null,raf;
function toast(t){clearTimeout(timer);el('toast').textContent=t;timer=setTimeout(()=>el('toast').textContent='',2400)}
const width=()=>svg.clientWidth,height=()=>svg.clientHeight;
const minimum=()=>Math.min((width()-8)/W,(height()-60)/H);
const touch=()=>width()<510;
function move(){
 const w=width(),h=height(),center=(a,b)=>a>b?[(a-b)/2,(a-b)/2]:[a-b-60,60];
 const clamp=(n,[a,b])=>Math.max(a,Math.min(n,b));
 tx=clamp(tx,center(w,W*z));ty=clamp(ty,center(h-56,H*z));
 world.setAttribute('transform','translate('+tx+' '+ty+') scale('+z+')');
 cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{el('labels').innerHTML=tags(z,tx,ty,w,h-52)});
 el('minus').disabled=z<=minimum()+.001;el('plus').disabled=z>=2.6
}
function frame(x,y,s){z=Math.max(minimum(),Math.min(2.6,s));tx=width()/2-x*z;ty=(height()-54)/2-y*z;move()}
function fit(){mode='fit';group=chosenRoute=null;nav();frame(cx,cy,minimum())}
function centerBody(){mode='body';group=chosenRoute=null;nav();frame(cx,cy,Math.min(width()/670,(height()-51)/565,1.42))}
function home(){if(touch())centerBody();else fit()}
function zoom(f,x=width()/2,y=(height()-56)/2){
 mode='manual';let next=Math.max(minimum(),Math.min(2.6,z*f));tx=x-(x-tx)*next/z;ty=y-(y-ty)*next/z;z=next;move()
}
function focusNode(n){
 mode='node';const p=nodes[n.parent]||n;
 frame(n.x*.74+p.x*.26,n.y*.74+p.y*.26+7,Math.max(1.05,Math.min(width()/290,(height()-50)/265,1.53)))
}
function focusArea(a){
 const xs=a.map(n=>n.x),ys=a.map(n=>n.y),l=Math.min(...xs),r=Math.max(...xs),t=Math.min(...ys),b=Math.max(...ys);
 frame((l+r)/2,(t+b)/2,Math.min(width()/(r-l+178),(height()-60)/(b-t+150),1.55))
}
function nav(){
 el('groups').innerHTML='<button data-all class="'+(group===null?'on':'')+'">Overzicht</button>'+groups.map((s,i)=>`<button data-group="${i}" ${list.some(x=>x.g===i&&!x.mobility)?"":"disabled"} class="${i===group?'on':''}">${s}</button>`).join('')+'<div class="traces"><span>Skilldoel</span><span>Geselecteerde route</span></div>';
 el('routes').innerHTML=routes.filter(r=>r.g===group&&list.some(x=>x.route===r.index&&!x.mobility)).map(r=>`<button data-route="${r.index}" class="${r.index===chosenRoute?'on':''}">${safe(r.title)}</button>`).join('');
 const row=el('routes'),active=row.querySelector('.on');if(active)row.scrollLeft+=active.getBoundingClientRect().left-row.getBoundingClientRect().left
}
function branch(g,r=null){
 group=g;chosenRoute=r;
 let a=list.filter(n=>n.g===g&&(r==null||n.route===r)&&n.state!=='mob');
 const target=a.find(n=>n.id===selected)||a.find(n=>n.state==='now')||a[0];if(!target)return home();
 selected=target.id;mode='branch';render();focusArea(a)
}
function select(id,focus=true){
 let n=nodes[id];if(!n)return;
 if(dialog.open)dialog.close();selected=id;
 if(n.state==='mob'&&!showMob){showMob=true;setMob(true)}
 if(focus){group=n.g;chosenRoute=n.route}
 render();if(focus)focusNode(n);
 if(touch()&&focus)el('stage').scrollIntoView({block:'start'})
}
const linked=(n,text=n.name)=>`<button class="link" data-goto="${n.id}" style="color:${palette[n.state]}">${sym(n.state)} ${text} ↗</button>`;
function proof(n){let [min,max,unit]=targets(n);return '2 × '+min+' '+(unit==='reps'&&min===1?'herhaling':unit)}
function conditionsR3(n){
 const rule=n.group!=null?mobilityReady(n.group,n.level):null;
 const tests=rule?.needs.map((id,i)=>{
  const test=mobilityCatalog.find(e=>e.id===id),name=test?.name||id;
  return safe(name)+' · '+(id==='t9'?'minimaal 5 cm per kant':'minimaal '+safe(String((test?.qualityOptions||mobQuality[test?.q]||[])[id==='t0'?3:1]||('positie '+(id==='t0'?3:1)))))+' · '+({unknown:'nog meten',limited:'nog niet gehaald',ready:'gehaald'})[rule.status[i]]
 })||[];
 const custom=S.performance36?.nodes?.value?.['h'+n.group+'-'+n.level];
 return (n.entry.autoProgress===false?'<p>Automatische progressie staat uit. Je kunt het niveau handmatig instellen.</p>':'')+
 (tests.length?'<details><summary>Mobiliteit · '+(rule.ok?'gehaald':'nog nodig')+'</summary><p>Laatste 42 dagen, zonder pijn of zware spanning.</p>'+tests.map(t=>'<p>'+t+'</p>').join('')+'</details>':'')+
 (n.group===4&&n.level>=4?'<small>Bevestig ook je handstandtechniek.</small>':'')+
 (custom?'<small>Controleer ook je eigen voorwaarden in de skillinstellingen.</small>':'')
}
function current(n){
 const [min,max,unit]=targets(n),scores=(scoresFor(n)||[]).slice(0,8),won=n.state==='done';
 const need=3;
 let latest=scores.length?'Laatste training · '+scores.join(' / ')+' '+unit:'Nog geen werksets geregistreerd';
 return (n.id===selected?'':'<div class="step">'+(won?'Al behaald':'Huidig niveau')+'</div><strong>'+n.name+'</strong>')+(won?'':'<div class="muted">'+latest+'</div><div class="bars">'+Array.from({length:need},(_,i)=>'<span class="meter"><b style="width:'+Math.max(0,Math.min(100,100*(scores[i]||0)/max))+'%"></b></span>').join('')+'</div><div class="muted">Vrijspelen · '+need+' × '+max+' '+unit+' · alle werksets makkelijk in één training</div>'+conditionsR3(n))
}
function tryCard(n,details=false){
 const count=Math.min(2,progress.get(n.id)||0);
 return `<div class="step try">${details?'Proeftrainingen':'Volgende stap'}</div>${details?'':'<strong>'+n.name+'</strong>'}<div class="muted">${count} van 2 proeftrainingen gehaald</div><div class="bars"><i style="background:${count?palette.try:''}"></i><i style="background:${count===2?palette.try:''}"></i></div>`+
 `<strong>${proof(n)} per proeftraining</strong><small>Beide werksets op Makkelijk of Uitdagend. Twee geslaagde proeftrainingen zijn nodig voor automatische progressie.</small>`+conditionsR3(n)
}
function addButton(n,title){
 return `<button class="action" data-plan="${n.id}">${planned.has(n.id)?'Ingepland · '+(planned.get(n.id)==='home'?'Thuis':'Gym')+' ✓':title}</button>`
}
function render(){
 const n=nodes[selected],s=n.state,c=palette[s],fav=stars.has(n.id),p=nodes[n.parent],next=list.filter(m=>m.parent===n.id),a=activeOf(n),t=nextOf(n);
 world.innerHTML=scene();nav();
 let summary='',links='';
 if(s==='lock'){
 summary=`<p>${p?'Eerst '+p.name+'.':'Voorganger niet zichtbaar.'} Hieronder zie je waar je nu op deze route staat.</p>`;
 if(a)summary+=current(a)+`<button class="action" data-goto="${a.id}">${a.state==='now'?'Naar huidig niveau':'Naar behaalde stap'} →</button>`;
 if(t)summary+=tryCard(t)+addButton(t,'Proef inplannen  +')+linked(t,'Proef bekijken');
 else summary+='<small>Bekijk verborgen tussenstappen via Beheer.</small>'
 }else if(s==='try'){
 summary=tryCard(n,true)+addButton(n,'Proef inplannen  +');
 }else if(s==='mob'){
 summary='<strong>Aanbevolen mobiliteit</strong><p>Deze oefening ondersteunt de route en is geen verplichte test.</p>'+addButton(n,'Inplannen  +')+(manager||goalPick?'':'<button class="routeFocus" data-joint374="'+n.id+'">Naar gewrichtskaart</button>')+'<small>Ondersteunt</small>'+list.filter(x=>x.mob===n.id||x.id===n.ref).map(x=>linked(x)).join('')
 }else{
 summary=current(n)+addButton(n,'Inplannen  +');
 let follow=next.filter(x=>x.state==='try');
 if(follow.length===1)summary+=tryCard(follow[0])+linked(follow[0],'Proef bekijken');
 else if(follow.length)summary+='<small>Volgende stap · kies een proef</small>'+follow.map(x=>linked(x,x.name+' · '+proof(x))).join('')+'<small>Haal dit in twee trainingen op Makkelijk of Uitdagend.</small>';
 else if(next.length)summary+='<small>Volgende stap</small>'+next.map(x=>linked(x,x.name+' · '+names[x.state])).join('');
 else if(!next.length)summary+='<small>Laatste zichtbare stap op deze route.</small>'
 }
 if(n.mob&&showMob)links+='<small>Aanbevolen mobiliteit</small>'+linked(nodes[n.mob]);
 if(p)links+='<small>Vorige stap</small>'+linked(p);
 if(next.length&&(!['now','done'].includes(s)||next.some(x=>x.state==='try')&&next.some(x=>x.state!=='try')))links+='<small>Vervolgstappen</small>'+next.map(x=>linked(x)).join('');
 const route=routes[n.route];
 if(routesFor(n.id).length>1)links='<button class="routeFocus" data-line="'+n.id+'">Toon route op kaart</button>'+links;
 panel.innerHTML=`<div class="row">${groups[n.g]} &nbsp;/&nbsp; ${safe(route.title)}<button class="star" id="fav" aria-label="${fav?'Skilldoel wissen':'Als skilldoel kiezen'}" title="Skilldoel" aria-pressed="${fav}">${fav?'★':'☆'}</button></div><div class="hero"><svg class="main" viewBox="-46 -46 92 92">${orb(n)}</svg><h2>${n.name}</h2><div class="badge" style="color:${c}">${sym(s)} ${names[s]}</div></div>${Guide312.button(n.entry)}<hr>${summary}${fav?'<div class="hint">★ '+priorityText(n)+'</div>':''}${links}<details><summary>Volledige route</summary>${routesFor(n.id).map(x=>linked(x)).join('')}</details><small>${n.area.map(k=>bodyNames[k]).join(' · ')}</small><small>${material(n)} · ${subtitle(n)}</small><div class="manage37">${manager?'<button data-edit37>Bewerken</button><button data-hide37>Van kaart verbergen</button>':''}${n.state!=='mob'&&n.state!=='now'?'<button data-level37>Niveau handmatig instellen</button>':''}</div><small>${source(n)}</small>`;
 if(goalPick){
 panel.querySelector('#fav').style.display='none';
 const choose=panel.ownerDocument.createElement('button');
 choose.textContent=n.mobility?'Kies een calisthenicsstap':'Kies als prestatiedoel';
 choose.disabled=!!n.mobility;
 if(goalPick.picker){choose.disabled=!goalPick.picker.includes(n.entry.id);choose.textContent=choose.disabled?'Niet beschikbaar voor deze keuze':'Deze oefening kiezen'}choose.style.width='100%';
 choose.onclick=()=>goalPick(n.entry);
 panel.querySelector('.hero').after(choose);
 panel.querySelectorAll('[data-plan],[data-level37]').forEach(x=>x.style.display='none');
 }
 panel.scrollTop=0;el('queueButton').textContent='Training'+(planned.size?' ('+planned.size+')':'');el('mob').setAttribute('aria-pressed',String(showMob));move()
}
function priorityText(n){
 if(n.state==='done')return 'Doel behaald.';
 let a=n.state==='mob'?n:activeOf(n);
 if(!a||!a.entry.auto||!a.entry.locations.length||a.tech&&a.group==null||a.id==='sk')return 'Controleer je beschikbare stappen en automatische selectie.';
 return 'Voorrang voor '+a.name+(dest(a)?'':' in de gym')+', als herstel en tijd dit toelaten.'
}
const source=n=>({A:'Bestaande app',B:'Ook in 3.6.2',R:'Nieuw in 3.7'})[n.origin];
function open(title,html){
 el('dialogTitle').textContent=title;content.innerHTML=html;if(!dialog.open)dialog.showModal();dialog.scrollTop=0
}
function plan(id){
 const n=nodes[id];if(!n||n.state==='lock')return;
 const prev=planned.get(id),home=dest(n),gym=n.entry.locations.includes('gym');
 open('Volgende training',`<h2>${n.name}</h2><p>${n.state==='try'?'Eenmalige proef · '+proof(n):names[n.state]}</p><p>${material(n)}</p><p>${home?'Kies bij welke training je deze oefening wilt meenemen.':'Thuis niet beschikbaar. Controleer locatie en materiaal.'}</p>
 <div class="sim"><button data-place="home" ${home?'':'disabled'} class="${home&&prev!=='gym'?'primary':''}">Volgende thuistraining</button><button data-place="gym" ${gym?"":"disabled"} class="${!home||prev==='gym'?'primary':''}">Volgende gymtraining</button>${prev?'<button data-remove="'+id+'">Uit planning halen</button>':''}</div>
 <small>Na uitvoering verdwijnt de oefening uit je planning. Sla je haar over, dan blijft ze staan. Een nieuwe keuze op dezelfde route en locatie vervangt je eerdere keuze. Losse mobiliteit komt in de mobiliteitstraining of in een slim voorstel.</small>`);
 activeQueue=id
}
function queue(){
 const slots=[['home','Volgende thuistraining'],['gym','Volgende gymtraining']].map(([k,title])=>{
 const a=[...planned].filter(([id,l])=>l===k).map(([id])=>nodes[id]);
 return '<h3>'+title+'</h3>'+(a.length?a.map(n=>`<div class="row">${linked(n)}<button data-plan="${n.id}">Wijzig</button><button aria-label="Verwijder ${n.name}" data-remove="${n.id}">×</button></div>`).join(''):'<p>Geen oefeningen klaargezet.</p>')
 }).join('');
 open('Mijn training',slots+legacyQueue.map(e=>'<p>'+esc(e.name)+' · verborgen · '+(trial(by[e.skill37])==='home'?'Thuis':'Gym')+' <button data-remove="'+e.skill37+'">Verwijder</button></p>').join('')+'<h3>★ Doelen voor Smart Training</h3>'+([...stars].map(id=>'<div class="row"><span>'+linked(nodes[id])+'<small>'+priorityText(nodes[id])+'</small></span></div>').join('')||'<p>Tik op de ster van een oefening om een doel te kiezen.</p>')+'<p>Een ster geeft een voorkeur. Een ingeplande proef komt één keer bij de gekozen locatie terug. Locatie, materiaal, herstel en uitgesloten spiergroepen blijven meetellen.</p>')
}
function find(){
 open('Zoek een oefening','<input type="search" aria-label="Zoek naam of spier" placeholder="Oefening, route of spiergroep"><select aria-label="Filter op herkomst"><option value="">Alle oefeningen</option><option value="A">Uit 3.6.2</option><option value="B">Ook in 3.6.2</option><option value="R">Uitbreidingen</option><option value="M">Mobiliteit</option></select><div id="matches"></div>');
 const input=content.querySelector('input'),filter=content.querySelector('select');
 const norm=s=>s.toLowerCase().replace(/[- ]/g,'');
 const fill=()=>{let q=norm(input.value),k=filter.value;
 let found=list.filter(n=>(!k||(k==='M'?n.state==='mob':k==='A'?n.origin!=='R':n.origin===k))&&norm([n.name,({chin:'strict chin-up',trow:'tuck row',ls:'l sit',free:'free handstand'})[n.id]||'',groups[n.g],routes[n.route].title,...n.area.map(i=>bodyNames[i])].join(' ')).includes(q));
 el('matches').innerHTML='<small>'+found.length+(found.length===1?' resultaat':' resultaten')+'</small>'+found.map(n=>'<div class="row">'+linked(n)+'<small>'+groups[n.g]+'</small></div>').join('')};
 input.oninput=filter.onchange=fill;fill();input.focus()
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.joint374&&nodes[d.joint374])return D36.goMob374(nodes[d.joint374].entry.id);if(b.hasAttribute('data-hide37'))return hideHere(selected);if(b.hasAttribute('data-edit37'))return edit(selected);if(b.hasAttribute('data-level37'))return setLevel(nodes[selected]);if(d.line){showPath(d.line);if(touch())el('stage').scrollIntoView({block:'start'})}
 else if(d.goto)select(d.goto);else if(d.plan)plan(d.plan);
 else if(d.place){if(!activeQueue||d.place==='home'&&!dest(nodes[activeQueue]))return;if(!schedule(activeQueue,d.place))return;planned.set(activeQueue,d.place);render();queue()}
 else if(d.remove){if(!nodes[d.remove])return cancelHidden(d.remove);if(!schedule(d.remove,""))return;planned.delete(d.remove);render();queue()}
 else if(d.group!=null)branch(+d.group);else if(d.route!=null)branch(routes[+d.route].g,+d.route);
 else if(d.all!=null)fit();
});
panel.onclick=e=>{
 if(e.target.id==='fav'){if(!setStar(selected))return;let on=stars.has(selected);if(on)stars.delete(selected);else stars.add(selected);render();toast(on?'Skilldoel verwijderd':'Skilldoel toegevoegd')}
};
el('mob').onclick=()=>{
 if(!list.some(n=>!n.mobility))return;
 showMob=!showMob;setMob(showMob);
 if(!showMob&&nodes[selected].mobility)select(nodes[selected].ref||list.find(n=>!n.mobility).id);else render()
};
el('fit').onclick=fit;el('plus').onclick=()=>zoom(1.35);el('minus').onclick=()=>zoom(1/1.35);el('focus').onclick=()=>select(selected);el('find').onclick=find;el('queueButton').onclick=queue;el('bodyButton').onclick=centerBody;el('close').onclick=()=>dialog.close();


function showPath(id){
 mode='line';focusArea([{x:cx,y:cy},...routesFor(id)])
}

const pts=new Map();
let basis,tap;
function point(e){let r=svg.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
function measure(){
 let [a,b]=pts.values();if(!b)b=a;
 return {x:(a[0]+b[0])/2,y:(a[1]+b[1])/2,d:Math.hypot(a[0]-b[0],a[1]-b[1])}
}
function activate(t){if(!t)return;if(t.dataset.node)select(t.dataset.node);else centerBody()}
svg.onpointerdown=e=>{
 if(e.button!==0)return;
 pts.set(e.pointerId,point(e));svg.setPointerCapture(e.pointerId);basis=measure();
 tap=pts.size===1?{...basis,t:e.target.closest('[data-node],[data-hub]')}:null
};
svg.onpointermove=e=>{
 if(!pts.has(e.pointerId))return;pts.set(e.pointerId,point(e));let next=measure();
 if(tap&&Math.hypot(next.x-tap.x,next.y-tap.y)<6)return;
 tap=null;mode='manual';
 if(basis.d>0&&next.d>0)zoom(next.d/basis.d,basis.x,basis.y);
 tx+=next.x-basis.x;ty+=next.y-basis.y;basis=next;move()
};
svg.onpointercancel=svg.onlostpointercapture=svg.onpointerup=e=>{
 if(!pts.delete(e.pointerId))return;
 let hit=tap;tap=null;if(pts.size)basis=measure();
 if(e.type==='pointerup'&&hit)activate(hit.t)
};
svg.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-Math.max(-200,Math.min(200,e.deltaY))*.002),...point(e))},{passive:false});
svg.onkeydown=e=>{
 let k=e.key;if(k==='Enter'||k===' '){e.preventDefault();activate(e.target.closest('[data-node],[data-hub]'));svg.focus();return}
 if(k==='+'||k==='=')zoom(1.25);else if(k==='-')zoom(.8);else if(k==='Home')fit();else if(k.startsWith('Arrow')){mode='manual';tx+=(k==='ArrowLeft'?60:k==='ArrowRight'?-60:0);ty+=(k==='ArrowUp'?60:k==='ArrowDown'?-60:0);move()}else return;
 e.preventDefault()
};
svg.onfocusin=e=>{if(e.target.dataset.node&&e.target.matches(':focus-visible')&&mode!=='fit')focusNode(nodes[e.target.dataset.node])};const resize=()=>{if(mode==='fit')fit();else if(mode==='body')centerBody();else if(mode==='branch')branch(group,chosenRoute);else if(mode==='line')showPath(selected);else if(mode==='node')focusNode(nodes[selected]);else move()};render();home();if(focus373&&nodes[focus373])select(focus373);if(queueFirst)queue();const ro=new ResizeObserver(()=>{if(!host.isConnected){ro.disconnect();return}resize()});ro.observe(svg);
 }
 mount(shadow);
}
return {progress310:(id,h)=>proofCount(by[id],h),restoredProfile,legacyVisible,snapshot,ref,stable,standard,allowed,prepare,label,planInput,priority,pending,combine,banner,consume,buttons,toggle,remove,edit,manage,open,deleted,by,hidden};
})();
