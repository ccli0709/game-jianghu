/**
 * 《浮世江湖》- 小說改編主線故事與全域文字素材庫 (StoryCorpus)
 * 取材自《神龍大俠傳》（鏡湖人著）與《巫山傳》（扶蘭著）
 * 提供主線 8 章劇情、客棧說書傳聞、漫遊氛圍見聞、支線任務與隨機事件素材
 */
(function (root) {
  const MAIN_STORY_CHAPTERS = [
    {
      id: 'main_ch_0',
      chapterLabel: '序章',
      title: '天目劫火與七十二洞天',
      eraTag: '宋金風雲‧亂世初啟',
      sourceRef: '《神龍大俠傳》第1-4節 / 《巫山傳‧石頭記》',
      summary: '天目山莊一夜變故，塞外三絕夜襲索奪《耿京藏寶圖》；與此同時，汴京禁宮太湖奇石「七十二洞天」離奇失竊，江南巫山姬氏姐弟現身江湖。',
      narrative: '天目山杜鵑溪畔原本寧靜幽雅，不料「塞外三絕」李虎、楊鷹、鮑龍夜闖山莊逼交《耿京藏寶圖》，老莊主西門志純毒發殞命，僅餘青梅竹馬邵倩雲與一塊碧綠玉佩流落江湖。\n\n同一時節，汴京禁宮禦賜太湖石「七十二洞天」遭竊，巫山神女峰雙生姐弟姬瑤花、姬瑤光暗中設局引小溫侯溫正陽追查「石瘋子」石清泉。你身處這場南北交織的漩渦之中，須先歷練身手、站穩腳跟。',
      objectiveType: 'BATTLE_WIN',
      objectiveCount: 2,
      objectiveText: '於區域地圖歷練，擊敗 2 股攔路敵手',
      rewards: { exp: 120, gold: 80, itemId: 'def_medicine_com_3_ixet' },
      outro: '你連挫兩股剪徑匪徒，漸漸摸清江南道上風聲：原來黑蝙蝠與塞外三絕正沿官道追索天目山遺孤，而金陵雨花台方向亦傳出「亂石陣」異動。'
    },
    {
      id: 'main_ch_1',
      chapterLabel: '第一章',
      title: '舍身崖絕谷與巫峽龍女',
      eraTag: '奇遇初逢‧絕處逢生',
      sourceRef: '《神龍大俠傳》第9-18節 / 《巫山傳‧火鳳凰‧魚美人》',
      summary: '舍身崖下無名絕谷藏有少林高僧靈虛大師遺澤與千年靈蟒；巴東巫峽急流之中，集仙峰「龍女」齊小魚與川江幫的恩怨正暗潮洶湧。',
      narrative: '五十里鋪客棧暗殺風波未平，西門嘯天於舍身崖墜谷未死，反在絕谷之中遇見不識字的「神秘四老」並誤吞靈虛大師所留「天地神丹」，更從千年深古靈蟒尾勁悟出凌空腿法。\n\n與此同時，巴東江面上川江幫師爺錢汝珍護送朱逢春渡峽，集仙峰弟子齊小魚暗潛江底救人卻遭火鳳凰誤傷。江湖暗流處處凶險，前往客棧或城鎮打聽最新局勢吧！',
      objectiveType: 'VISIT_SETTLEMENT',
      objectiveCount: 1,
      objectiveText: '前往任一座「龍門客棧」或「城鎮市集」打聽情報',
      rewards: { exp: 140, gold: 95, itemId: null },
      outro: '你在客棧茶座聽得說書人提及「神龍擺尾」威震吳家鎮，又聞巫山十二峰弟子與峨眉派在巴蜀地界頻頻交鋒，局勢愈發撲朔迷離。'
    },
    {
      id: 'main_ch_2',
      chapterLabel: '第二章',
      title: '痴狂結義與藥王巫女變',
      eraTag: '群雄並起‧各顯神通',
      sourceRef: '《神龍大俠傳》第19-23節 / 《巫山傳‧地獄變》',
      summary: '紅袍「武痴」與神龍大俠不打不相識、結為異姓兄弟；巫山縣藥王廟「閻羅王」羅山與巫女祠韓起雲春節大祭血鬥一觸即發。',
      narrative: '絕谷之外，嗜武如命的紅袍老者「武痴」見獵心喜，在溪畔以少林「伏魔杖法」切磋過後，笑稱那招凌空連環腿法為「神龍擺尾」，從此江湖始知「神龍大俠」之名。\n\n另一邊廂，巫山縣新任縣令朱逢春正為藥王廟與巫女祠百年血鬥焦頭爛額。姬瑤花窺破羅山與韓起雲竟是隱婚夫妻，設下楚陽台祭神賭鬥之局。你須迎戰各方挑釁的邪派耳目，方能護住這場巧局。',
      objectiveType: 'BATTLE_WIN',
      objectiveCount: 3,
      objectiveText: '擊退 3 股窺伺楚陽台賭鬥的宵小勢力',
      rewards: { exp: 180, gold: 120, itemId: 'def_medicine_rar_2_qvkw' },
      outro: '騷擾楚陽台的五毒暗探與綠林毛賊悉數伏誅，藥王廟與巫女祠百年心結竟在琴簫樂舞中冰釋，小溫侯更以「辟毒蟾蜍」深繫姬瑤花之心。'
    },
    {
      id: 'main_ch_3',
      chapterLabel: '第三章',
      title: '臨安囚籠與太湖驚濤',
      eraTag: '朝堂暗湧‧南北交鋒',
      sourceRef: '《神龍大俠傳》第24-38節 / 《巫山傳‧石頭記‧飛天舞》',
      summary: '禮部侍郎史彌遠私設公堂逼問寶圖，武痴大鬧臨安劫獄對抗鐵甲連環馬；太湖水域大金御前侍衛張安邦與黑蝙蝠聯手截殺。',
      narrative: '朝堂主戰派韓侂冑、辛棄疾與主和派史彌遠勢同水火。「小連環」張英竟暗中出賣結義兄弟，將西門嘯天誘入臨安私牢；幸得武痴強闖禁軍「鐵甲連環馬隊」救出人犯，與醉仙黑玉龍於錢塘江畔會合。\n\n乘船北上行經太湖時，大金御前侍衛張安邦率船隊攔江，白衣少女獨孤雪拔劍立功，西門嘯天重創黑蝙蝠，但舟沉太湖後一行人亦流落荒島。',
      objectiveType: 'BATTLE_WIN',
      objectiveCount: 3,
      objectiveText: '掃蕩 3 股朝堂爪牙與江湖截殺之敵',
      rewards: { exp: 220, gold: 150, itemId: 'def_armor_unc_1_j3wn' },
      outro: '接連挫敗臨安暗樁與太湖水匪後，眾人於揚州二十四橋夜聞天涯怪客東方明簫聲，方知天魔宮與少林之間尚有一段百年因果。'
    },
    {
      id: 'main_ch_4',
      chapterLabel: '第四章',
      title: '夜雨紹興與聖女祠論道',
      eraTag: '武學歸一‧至情寂滅',
      sourceRef: '《神龍大俠傳》第30-33節 / 《巫山傳‧春水流‧補天裂上》',
      summary: '血劍無情湯秀敏夜襲紹興府衙，邵倩雲胸前玉佩擋災現裂痕；九華山太乙觀唐夢生入巫山聖女祠論道，融匯道門寂滅與巫山至情，悟出「春風劍法」。',
      narrative: '風雨夜襲紹興府衙之役，辛棄疾險遭毒手，邵倩雲為護眾人胸口中棍，全賴那塊碧綠定情玉擋去致命內勁，玉身卻悄悄裂開細紋。\n\n同時在巴蜀聖女祠內，太乙觀俗家弟子唐夢生與姬瑤花、姬瑤光三人徹夜論道，點破「不動如山、無情若水」與「七情如水無岸」本可相濟，創成《春風劍法》，並助唐夢生繼任太乙觀住持。',
      objectiveType: 'VISIT_SETTLEMENT',
      objectiveCount: 1,
      objectiveText: '造訪任一門派據點（分舵/總舵）或城鎮，整頓武學',
      rewards: { exp: 250, gold: 170, itemId: null },
      outro: '門派高人與市集豪俠紛紛傳頌「春風劍法」與「天地神劍」現世之訊，北境邊關戰鼓已然敲響。'
    },
    {
      id: 'main_ch_5',
      chapterLabel: '第五章',
      title: '高郵黑店與楚州血路',
      eraTag: '北上之路‧血戰群魔',
      sourceRef: '《神龍大俠傳》第40-45節 / 《巫山傳‧蝶戀花》',
      summary: '高郵黑店迷香拷問反遭識破，楚州荒野再遇塞外三絕伏擊；天魔宮主獨孤紅玉歸還《天地神劍》，蘇朝雲與季延年亦自淪陷汴京殺出重圍。',
      narrative: '沿運河北上至高郵，金廷眼線設下黑店迷藥欲奪密報，卻被反手燒毀賊巢。行至楚州邊陲，塞外三絕老二「火絕掌」楊鷹與老三「風絕棍」鮑龍聯手死戰，終被神龍擺尾當場擊斃。\n\n激戰重傷之際，天涯怪客東方明與天魔宮主獨孤紅玉現身相救，並親手歸還少林失落百年的《天地神劍》秘籍，了卻正邪百年舊怨。',
      objectiveType: 'BATTLE_WIN',
      objectiveCount: 4,
      objectiveText: '沿北上要道連破 4 股金廷探子與邪派高手',
      rewards: { exp: 300, gold: 210, itemId: 'def_melee_rar_2_pe2w' },
      outro: '楚州要道為之一清！如今距離山東徂徠山與抗金前線襄陽六州僅一步之遙，一場決定中原命脈的決戰即將揭幕。'
    },
    {
      id: 'main_ch_6',
      chapterLabel: '第六章',
      title: '山東除奸與鐵血襄陽',
      eraTag: '兵臨城下‧黑纓護漢',
      sourceRef: '《神龍大俠傳》第46-52節 / 《巫山傳‧補天裂下》',
      summary: '桃園鎮救出獨孤雪、松崗誅殺丐幫內奸「四眼犬」晉五；建炎除夕小溫侯率三千「黑纓軍」血戰石佛寺與南陽城，姬瑤花調動白虎巴人精兵夾擊完顏宗亢！',
      narrative: '山東桃園鎮外救下雪兒主僕後，眾人隨丐幫弟子赴松崗聯絡紅襖軍，不料七袋弟子晉五早已賣主求榮，被醉仙黑玉龍以「酒箭」當場誅殺。\n\n同一片冬雪之下，金兵完顏宗亢大軍壓境南陽與襄陽。小溫侯溫正陽墨縗練就三千黑纓精兵，於石佛寺設三道關口血戰突圍；姬瑤花調集白虎巴人勇士馳援，朱鳳凰張弓連珠箭傷金帥，力保襄陽六州不失！',
      objectiveType: 'BATTLE_WIN',
      objectiveCount: 4,
      objectiveText: '協助義軍清剿 4 股金軍前鋒與叛徒餘黨',
      rewards: { exp: 360, gold: 260, itemId: 'def_medicine_epi_1_lc05' },
      outro: '石佛寺防線穩固，山東紅襖軍亦完成集結。唯獨暗中尾隨眾人至徂徠山老家的「黑蝙蝠」，終於即將在風雪中露出真面目……'
    },
    {
      id: 'main_ch_7',
      chapterLabel: '終章',
      title: '徂徠血戰與劍吼西風',
      eraTag: '大俠無雙‧餘韻長存',
      sourceRef: '《神龍大俠傳》第53-56節 / 《巫山傳‧補天裂尾聲》',
      summary: '黑蝙蝠竟是武痴與張瑩親生骨肉張英！完顏肅仁與千手連環張賓合圍徂徠山，黑玉龍力竭坐化，邵倩雲臨終交出定情玉，玉碎現出《耿京藏寶圖》！',
      narrative: '徂徠山焦枯古槐旁，玉面羅剎張瑩一劍貫穿黑蝙蝠胸膛，扯下面巾赫然發現竟是失散多年的親兒張英，鑄成武林至悲骨肉慘劇。\n\n轉瞬金國平南王完顏肅仁與黑鷹連環堡主張賓率鐵騎合圍。武痴怒掌斃張賓，黑玉龍以「葫蘆神功」震斷完顏肅仁經脈後端坐歸天，神龍大俠「神龍擺尾」盡殲李虎等強敵。風雪夜中，重傷的邵倩雲託付玉佩，玉碎處「耿京藏寶圖」五字赫然顯露。葬罷醉仙、白金軟劍嘯破長空，俠名永留人間！',
      objectiveType: 'BATTLE_WIN',
      objectiveCount: 5,
      objectiveText: '於江湖各地誅滅 5 股強敵（含首領），終結此戰亂世局',
      rewards: { exp: 500, gold: 400, itemId: 'def_melee_epi_2_fa7p' },
      outro: '【主線全篇圓滿】風雪散盡，你已親歷《神龍大俠傳》與《巫山傳》交織而成的壯闊江湖！此後仍可自由遊歷九州四海，接取懸賞、拜入名門、追尋各大奇遇與外章秘境。'
    }
  ];

  const STORY_RUMORS = [
    {
      id: 'rumor_1',
      title: '五十騎闖金營',
      source: '神龍大俠傳',
      text: '「說書人醒木一拍：四十年前耿京抗金起義，叛徒張安國盜圖投金！還是辛稼軒與中原大俠西門志純領五十騎直闖金營生擒叛徒，方才奪回《耿京藏寶圖》……」'
    },
    {
      id: 'rumor_2',
      title: '少林天魔百年約',
      source: '神龍大俠傳',
      text: '「茶客壓低嗓音道：聽說百年前天魔獨孤泰文大鬧少林寺搶走《天地神功》，雜役僧靈虛大師為追回秘籍孤身下山，至今百年音訊全無呢！」'
    },
    {
      id: 'rumor_3',
      title: '江湖新秀神龍現',
      source: '神龍大俠傳',
      text: '「近來吳家鎮客棧都在傳，天目山死裡逃生的書生不知得了何等造化，一招『神龍擺尾』凌空連環踹翻塞外高手，江湖人稱『神龍大俠』！」'
    },
    {
      id: 'rumor_4',
      title: '御酒與鐵甲連環馬',
      source: '神龍大俠傳',
      text: '「臨安來的商賈說得眉飛色舞：史侍郎府上藏著喝一杯醉三日的宮廷御酒，入夜後城裡巡邏的還有五馬鐵鏈相鎖的『鐵甲連環馬隊』，連武林高手都不敢輕攖其鋒！」'
    },
    {
      id: 'rumor_5',
      title: '醉丐烏鐵大葫蘆',
      source: '神龍大俠傳',
      text: '「跑堂小二擦著桌子笑道：昨兒有個邋遢老丐抱著二十多斤的烏鐵酒葫蘆來賒酒，一口氣喝乾五斤燒刀子，誰知竟是丐幫隱世的前任幫主黑玉龍！」'
    },
    {
      id: 'rumor_6',
      title: '黑蝙蝠夜襲山莊',
      source: '神龍大俠傳',
      text: '「江湖傳聞北方『黑鷹連環堡』近來不太平，更有個披著蝙蝠翼袖黑袍、使白金軟劍的神秘高手替金廷辦事，人稱『黑蝙蝠』，行蹤鬼魅得很。」'
    },
    {
      id: 'rumor_7',
      title: '巫山十二瘋',
      source: '巫山傳',
      text: '「老江湖搖頭嘆道：巫山十二峰向來各自為政、互不統屬，門下弟子天資絕頂卻個個偏執如狂，能敗盡天下人，偏偏敗不了自己心魔，人稱『巫山十二瘋』！」'
    },
    {
      id: 'rumor_8',
      title: '龍女毀容令',
      source: '巫山傳',
      text: '「三峽水手私下叮囑：近來巫峽江中出現自稱『龍女』的集仙峰高手，水性如魚、手使分水峨眉刺，凡過江商船遇上可千萬莫要招惹！」'
    },
    {
      id: 'rumor_9',
      title: '閻羅王與巫女祠',
      source: '巫山傳',
      text: '「巫山縣老民談起春節大祭仍心有餘悸：松巒街藥王廟羅山號稱『閻羅王』，起雲街巫女祠韓起雲擅馭五毒飛蟲，兩廟信徒昔年械鬥慘烈，連朝廷都曾畫下《巫山血祭圖》！」'
    },
    {
      id: 'rumor_10',
      title: '太湖七十二洞天',
      source: '巫山傳',
      text: '「汴京押運司來人低聲道：聖上御筆題字的太湖奇石『七十二洞天』竟在運抵禁宮當夜不翼而飛，官府懷疑與失蹤多年的『石瘋子』石清泉有關。」'
    },
    {
      id: 'rumor_11',
      title: '小溫侯與黑纓軍',
      source: '巫山傳',
      text: '「北邊撤來的流民滿臉敬畏：神武侯戰死幽州後，小溫侯溫正陽在襄陽隆中練出三千鐵血『黑纓軍』，建炎元年除夕冒雪大破金帥完顏宗亢！」'
    },
    {
      id: 'rumor_12',
      title: '太乙觀春風劍法',
      source: '巫山傳',
      text: '「遊方道士說道：九華山太乙觀新任住持唐夢生曾在巫山聖女祠悟道，把道門『不動如山』與巫山『至情』融為一爐，創出一套春風化雨般的『春風劍法』！」'
    },
    {
      id: 'rumor_13',
      title: '臨安蘇蘇與七寶樓台',
      source: '巫山傳‧外傳',
      text: '「臨安茶樓書生津津樂道：西湖畫舫來了位大理絕色舞姬名叫蘇蘇，能在水霧冰面跳《凌波舞》，竟敢放話非登龍峰方大匠造的『七寶樓台』不嫁！」'
    },
    {
      id: 'rumor_14',
      title: '和尚原竹砲震金兵',
      source: '巫山傳‧外傳',
      text: '「陝西來的行商嘖嘖稱奇：和尚原吳玠將軍守關時，竟有個石老頭教鄉民開採『烏金』煤塊取暖，還用毛竹筒造出噴火竹砲，把金將斡思朵打得抱頭鼠竄！」'
    },
    {
      id: 'rumor_15',
      title: '東海王與艨艟失蹤',
      source: '巫山傳‧外章',
      text: '「海港水手壓低聲音：沉寂十多年的『日出滄海』旗號重現東海，飛魚島那位左頰刺著烈焰鳳凰的『東海公主』雲夢，連太湖天機府的艨艟斗艦都敢截！」'
    },
    {
      id: 'rumor_16',
      title: '雙生奇謀破峨眉',
      source: '巫山傳',
      text: '「蜀中行腳僧苦笑：巫山神女峰那對姬氏雙生姐弟可惹不得——姐姐使十丈軟紅縛仙索，坐輪椅的弟弟能聽鳥語、算地道，連峨眉藏經閣都被他們悄無聲息借走了半部經卷！」'
    }
  ];

  const STORY_EXPLORE_FLAVORS = [
    { terrains: ['PLAINS', 'ALL'], text: '遠處官道塵土飛揚，幾名忠義營斥候策馬疾馳而過，似有北伐軍情急遞臨安。' },
    { terrains: ['PLAINS', 'HILLS'], text: '路旁茶棚裡幾位行商正低聲談論天目山莊滅門舊事，見有人經過便各自噤聲喝茶。' },
    { terrains: ['MOUNTAIN', 'HILLS'], text: '山嵐自峭壁間湧起，隱約傳來幾聲白鶴長鳴，宛如巫山聚鶴峰高人馭鶴巡山。' },
    { terrains: ['MOUNTAIN'], text: '峭壁藤蔓垂落幽谷，風聲穿石如哨，教人想起舍身崖下那座藏有少林高僧遺蛻的無名山洞。' },
    { terrains: ['FOREST'], text: '密林深處霧氣迷濛，樹梢偶爾閃過銀白釣絲與紫衣掠影，顯然有巫山弟子在林間穿梭。' },
    { terrains: ['FOREST', 'SWAMP'], text: '腐葉沼澤間隱隱飄來奇異花香與嗡嗡蟲鳴，行路時不敢大意，暗暗提聚內息戒備五毒。' },
    { terrains: ['SNOW'], text: '朔風捲雪撲面而來，遠方山崗彷彿浮現黑纓軍與紅襖軍踏雪奔襲的鐵血戰意。' },
    { terrains: ['DESERT', 'HILLS'], text: '黃沙獵獵之中，隱約可見塞外商隊駝鈴遠去，亦須提防投金的塞外高手暗中窺伺。' },
    { terrains: ['PLAINS', 'ALL'], text: '夜風送來一縷清越悠遠的白玉簫聲，曲調滄桑孤絕，尋聲望去卻只見月影搖曳。' },
    { terrains: ['HILLS', 'MOUNTAIN'], text: '腳下亂石錯落有致，竟暗合聖泉峰「飛石問路」陣法之理，走過之時不由得暗自留神步法。' },
    { terrains: ['PLAINS', 'FOREST'], text: '林邊石碑刻著「俠之大者，泰山崩於前而色不改」，字跡蒼勁有力，令人精神一振。' },
    { terrains: ['ALL'], text: '天色微變，忽見兩隻綁著紅布條的信鴿掠空而過，不知是南陽軍報抑或丐幫飛鴿傳書。' }
  ];

  const STORY_ENCOUNTER_INTROS = {
    NORMAL: [
      '「留下買路財！」草叢中竄出幾名「浙西五虎」餘孽，手持鋼刀攔住去路！',
      '一名黑鷹連環堡外門探子冷笑現身：「此路不通，交出密函與盤纏！」',
      '前方霧氣中飛出一枚淬毒梅花針，一名身形鬼魅的敵手已封住退路！',
      '數名投金馬賊策馬攔截，口出狂言要拿你去向完顏王府領賞！'
    ],
    BOSS: [
      '殺氣如潮湧來！一道黑袍異影凌空掠下，竟是奉命截殺的江湖巨擘親自攔路！',
      '「休想再往前一步！」強敵周身內勁澎湃，顯然已蓄謀在此久候多時！',
      '勁風撲面，對方兵器泛著森冷寒光，一場關乎性命與名聲的死戰無可避免！'
    ]
  };

  const STORY_QUEST_TEMPLATES = [
    {
      subType: 'BOUNTY', title: '緝拿浙西五虎餘黨', difficulty: 1, hasItemReward: false,
      desc: '天目山外官道近來有「浙西五虎」餘孽攔路劫殺行商書生，官府懸賞十方俠士前往清剿。'
    },
    {
      subType: 'DELIVERY', title: '急遞北伐密函予辛棄疾', difficulty: 1, hasItemReward: false,
      desc: '大內侍衛蘇子揚託付將韓太師親筆密信送往紹興府衙，途中有史黨爪牙窺伺，務必小心。'
    },
    {
      subType: 'EXPLORE', title: '追查太湖七十二洞天奇石', difficulty: 2, hasItemReward: true,
      rewardItemId: 'def_medicine_com_3_ixet',
      desc: '開封府總捕馬雲龍委託追查禁宮失竊的太湖仙石與「青苗玉」下落，據傳線索指向石清泉門人。'
    },
    {
      subType: 'BOUNTY', title: '清剿高郵黑店金廷眼線', difficulty: 2, hasItemReward: false,
      desc: '運河高郵段有處黑店專以迷香放倒過往俠客拷問情報，當地商會集資招募義士剷除此害。'
    },
    {
      subType: 'ESCORT', title: '護送川江幫商船過巫峽', difficulty: 2, hasItemReward: false,
      desc: '川江幫錢夫子招募護衛隨樓船穿越三峽險灘，防範集仙峰「龍女」及湖匪暗算船夫。'
    },
    {
      subType: 'EXPLORE', title: '調查巫山十二峰瘴氣毒蟲源', difficulty: 3, hasItemReward: true,
      rewardItemId: 'def_medicine_rar_2_qvkw',
      desc: '巴蜀巫山藥王廟與巫女祠近來毒蟲肆虐，縣令朱逢春急請俠士查明「霸王倒」毒藥來源。'
    },
    {
      subType: 'BOUNTY', title: '清理門戶：緝拿丐幫叛徒晉五', difficulty: 3, hasItemReward: false,
      desc: '丐幫七袋弟子「四眼犬」晉五暗通金廷、洩漏河南總舵機密，黑玉龍懸賞清理門戶！'
    },
    {
      subType: 'ESCORT', title: '護送重傷鑄匠黃中天返汴京', difficulty: 3, hasItemReward: false,
      desc: '內廷鑄造大匠黃中天在碧石山莊遇襲負傷，急需護送其避開遼國斡兀爾追兵安全回京。'
    },
    {
      subType: 'DELIVERY', title: '白虎巴人部落求援書', difficulty: 3, hasItemReward: false,
      desc: '南陽戰事吃緊，姬瑤花委託身手矯健之士深入巴人部落傳信，請酋長出兵馳援小溫侯。'
    },
    {
      subType: 'EXPLORE', title: '探查太乙觀失竊心法秘籍', difficulty: 3, hasItemReward: false,
      desc: '九華山太乙觀紫府真人坐化後，寫有下任住持之名的心法秘籍不翼而飛，請赴聖女祠一帶追查。'
    },
    {
      subType: 'BOUNTY', title: '截擊塞外三絕探馬先鋒', difficulty: 4, hasItemReward: true,
      rewardItemId: 'def_melee_rar_2_pe2w',
      desc: '「地絕腿、火絕掌、風絕棍」塞外三絕門下煞星潛入中原刺探軍情，務必將其阻截於邊陲。'
    },
    {
      subType: 'ESCORT', title: '護送黑纓軍軍糧馳援石佛寺', difficulty: 4, hasItemReward: false,
      desc: '建炎寒冬南陽告急，小溫侯急需糧草兵甲支援石佛寺三道防線，沿途須防金軍游騎劫掠。'
    },
    {
      subType: 'EXPLORE', title: '勘探和尚原「烏金」煤脈與地氣', difficulty: 4, hasItemReward: true,
      rewardItemId: 'def_armor_unc_1_j3wn',
      desc: '和尚原吳玠大營急需禦寒燃料與竹砲火藥，隨石清泉深入山窟勘探煤脈並防範山中毒氣。'
    },
    {
      subType: 'BOUNTY', title: '討伐鄱陽湖水寇海龍王', difficulty: 4, hasItemReward: false,
      desc: '鄱陽湖霸「海龍王」夜間鑿沉白鹿洞書院樓船，江湖義士聯手發起討伐清剿。'
    },
    {
      subType: 'DELIVERY', title: '臨安密道營救柔福公主密報', difficulty: 4, hasItemReward: false,
      desc: '登龍峰方攀龍繪就臨安地下陶管水道路線圖，急需送交大理寺義士以營救蒙冤之人。'
    },
    {
      subType: 'BOUNTY', title: '徂徠山阻擊黑鷹連環堡精銳', difficulty: 5, hasItemReward: true,
      rewardItemId: 'def_melee_epi_2_fa7p',
      desc: '千手連環張賓與金國平南王完顏肅仁調遣精銳圍攻徂徠山，急召天下絕頂高手馳援破圍！'
    },
    {
      subType: 'EXPLORE', title: '東海飛魚島追查失蹤艨艟斗艦', difficulty: 5, hasItemReward: true,
      rewardItemId: 'def_medicine_epi_1_lc05',
      desc: '太湖天機府新造的三艘艨艟斗艦離奇失蹤，傳聞已落入東海飛魚島與雷神島海盜之手。'
    },
    {
      subType: 'ESCORT', title: '護送太乙觀「秀」字輩弟子出峽', difficulty: 2, hasItemReward: false,
      desc: '太乙觀弟子下山追經卻在巫峽屢遭暗算，請護送其平安渡過巴東官船渡。'
    },
    {
      subType: 'DELIVERY', title: '揚州二十四橋尋簫傳信', difficulty: 2, hasItemReward: false,
      desc: '獨孤雪託付將一封家書帶往揚州二十四橋，於月夜尋訪「天涯怪客」東方明。'
    },
    {
      id: 'quest_bounty_liang',
      subType: 'BOUNTY', title: '清查南陽城內洩密金探', difficulty: 5, hasItemReward: false,
      desc: '朱逢春射落洩密信鴿後發現城內尚有金廷暗樁，須配合嚴知州逐一拔除頑敵。'
    }
  ];

  const STORY_EVENT_TEMPLATES = [
    {
      eventCategory: 'TREASURE', title: '破廟佛龕拾獲江湖盤纏', triggerTerrains: ['PLAINS', 'HILLS', 'ALL'],
      expDelta: 0, goldDelta: 18, hpDelta: 0, statusEffect: null,
      desc: '途經荒廢山神廟避雨時，在傾頹香案下發現前人遺落的銅錢碎銀與半截蠟燭。'
    },
    {
      eventCategory: 'TREASURE', title: '五十里鋪官道拾得遺落錦囊', triggerTerrains: ['PLAINS', 'ALL'],
      expDelta: 0, goldDelta: 26, hpDelta: 0, statusEffect: null,
      desc: '官道泥轍旁躺著一只逃難商旅遺落的錦囊錢袋，四顧無人認領，姑且收入行囊權作盤纏。'
    },
    {
      eventCategory: 'TREASURE', title: '舍身崖石洞尋獲前輩遺囊', triggerTerrains: ['MOUNTAIN', 'HILLS'],
      expDelta: 15, goldDelta: 42, hpDelta: 0, statusEffect: null,
      desc: '在靈虛大師當年駐足的荒僻岩縫中摸出一只舊皮囊，內藏數片前朝金葉與殘破心法札記。'
    },
    {
      eventCategory: 'TREASURE', title: '巴東渡口退潮拾獲沉船銀錠', triggerTerrains: ['PLAINS', 'SWAMP'],
      expDelta: 0, goldDelta: 34, hpDelta: 0, statusEffect: null,
      desc: '江水退潮時在礁石縫間發現川江幫沉船遺落的碎銀小錠，擦去泥沙收入囊中。'
    },
    {
      eventCategory: 'TREASURE', title: '碧石山莊廢墟尋得鍛造碎金', triggerTerrains: ['HILLS', 'DESERT'],
      expDelta: 10, goldDelta: 38, hpDelta: 0, statusEffect: null,
      desc: '於戰火焚毀的山莊匠房灰燼中翻出一塊未熔盡的赤金錠，價值不菲。'
    },
    {
      eventCategory: 'EPIPHANY', title: '絕谷觀千年靈蟒悟出「神龍擺尾」', triggerTerrains: ['MOUNTAIN', 'HILLS', 'ALL'],
      expDelta: 55, goldDelta: 0, hpDelta: 0, statusEffect: null,
      desc: '深山之中見黑蟒盤旋甩尾、勁氣呼嘯如雷，驀然悟出凌空連環腿法精義，修為大進！'
    },
    {
      eventCategory: 'EPIPHANY', title: '摩挲太湖奇石參透飛石勁道', triggerTerrains: ['PLAINS', 'HILLS', 'ALL'],
      expDelta: 45, goldDelta: 0, hpDelta: 0, statusEffect: null,
      desc: '路見一塊宛如「七十二洞天」的太湖靈石，觀其孔竅迴風之理，忽然悟出精妙發勁法門！'
    },
    {
      eventCategory: 'EPIPHANY', title: '聖女祠夜觀巫山雲雨有所頓悟', triggerTerrains: ['MOUNTAIN', 'ALL'],
      expDelta: 60, goldDelta: 0, hpDelta: 0, statusEffect: null,
      desc: '立於聖女祠廊下看雲霧聚散無常，思及「寂滅」與「至情」並立之道，心境豁然開朗。'
    },
    {
      eventCategory: 'EPIPHANY', title: '月夜聞天涯怪客白玉簫聲', triggerTerrains: ['PLAINS', 'FOREST'],
      expDelta: 40, goldDelta: 0, hpDelta: 0, statusEffect: null,
      desc: '夜半忽聞二十四橋方向傳來蒼涼簫韻，隨韻調息竟令體內滯澀經脈暢通不少！'
    },
    {
      eventCategory: 'EPIPHANY', title: '遇武痴強行拆招三百回', triggerTerrains: ['PLAINS', 'HILLS', 'MOUNTAIN'],
      expDelta: 65, goldDelta: 0, hpDelta: -10, statusEffect: 'INSPIRED',
      desc: '紅袍老胖子「武痴」突然跳出攔路過招，雖被打得氣喘吁吁，實戰經驗與戰意卻暴漲！'
    },
    {
      eventCategory: 'HAZARD', title: '亂石陣中遭「飛石問路」擦傷', triggerTerrains: ['HILLS', 'MOUNTAIN'],
      expDelta: 12, goldDelta: 0, hpDelta: -18, statusEffect: 'WOUNDED',
      desc: '誤入聖泉峰亂石陣，幾枚帶旋轉勁力的碎石從死角彈射而來，雖勉強閃避仍擦傷筋骨。'
    },
    {
      eventCategory: 'HAZARD', title: '起雲峰林間誤觸五毒飛蠓', triggerTerrains: ['FOREST', 'SWAMP'],
      expDelta: 0, goldDelta: 0, hpDelta: -16, statusEffect: 'POISONED',
      desc: '林間腐藤忽然湧出一團五毒飛蠓，一時不及掩鼻，頓覺手臂麻癢中了微毒。'
    },
    {
      eventCategory: 'HAZARD', title: '高郵黑店誤飲混濁迷藥水酒', triggerTerrains: ['PLAINS', 'HILLS'],
      expDelta: 8, goldDelta: 0, hpDelta: -15, statusEffect: 'WOUNDED',
      desc: '在荒野草屋歇腳時不慎喝下半碗動過手腳的渾酒，強運內力逼出藥性卻震傷肺腑。'
    },
    {
      eventCategory: 'HAZARD', title: '戈壁風沙暗遇金兵流矢', triggerTerrains: ['DESERT', 'SNOW'],
      expDelta: 0, goldDelta: 0, hpDelta: -20, statusEffect: 'WOUNDED',
      desc: '風雪大漠之中遭遇金軍游騎遠射流矢，急忙閃避仍被箭羽劃破肩甲！'
    },
    {
      eventCategory: 'HAZARD', title: '迷魂花陣與釣絲空襲驚魂', triggerTerrains: ['FOREST', 'SWAMP'],
      expDelta: 10, goldDelta: 0, hpDelta: -14, statusEffect: 'POISONED',
      desc: '行經濃霧峽林忽聞奇異異香，頭暈之際樹梢甩下銀白釣絲與梅花針，驚險逃脫！'
    },
    {
      eventCategory: 'ENCOUNTER', title: '醉仙黑玉龍索酒指點身法', triggerTerrains: ['ALL', 'PLAINS'],
      expDelta: 30, goldDelta: -10, hpDelta: 20, statusEffect: null,
      desc: '街角遇見抱著烏鐵酒葫蘆的老丐黑玉龍，花 10 兩碎銀請他痛飲一番，換得幾句受用無窮的步法提點。'
    },
    {
      eventCategory: 'ENCOUNTER', title: '松巒峰藥師羅山贈服清心散', triggerTerrains: ['MOUNTAIN', 'FOREST', 'ALL'],
      expDelta: 15, goldDelta: 0, hpDelta: 30, statusEffect: null,
      desc: '偶遇背著藥王鋤的古怪郎中，雖嘴上說絕不白救人，仍隨手丟來一包清心草藥療傷。'
    },
    {
      eventCategory: 'ENCOUNTER', title: '小溫侯黑纓軍斥候分贈乾糧', triggerTerrains: ['PLAINS', 'HILLS', 'SNOW'],
      expDelta: 20, goldDelta: 12, hpDelta: 18, statusEffect: null,
      desc: '途遇隆中黑纓軍巡哨義士，彼此互通抗金軍情並獲贈上好行軍乾糧與盤纏。'
    },
    {
      eventCategory: 'ENCOUNTER', title: '白虎巴人獵手指引捷徑贈藥酒', triggerTerrains: ['MOUNTAIN', 'FOREST'],
      expDelta: 25, goldDelta: 0, hpDelta: 22, statusEffect: null,
      desc: '幾名穿獸皮的白虎巴人壯漢見你面善，熱情指引隱秘山徑並分飲一碗壯骨藥酒。'
    },
    {
      eventCategory: 'ENCOUNTER', title: '偶遇孫小香與太乙觀義診施藥', triggerTerrains: ['PLAINS', 'ALL'],
      expDelta: 18, goldDelta: 8, hpDelta: 25, statusEffect: null,
      desc: '浙西難民棚外遇見太乙觀道士與峨眉女弟子施藥救人，幫忙照料傷患後獲贈回氣丹藥與謝禮。'
    }
  ];

  function pickRandomRumor(rng = Math.random) {
    return STORY_RUMORS[Math.floor(rng() * STORY_RUMORS.length)];
  }

  function pickRandomExploreFlavor(terrainKey = 'ALL', rng = Math.random) {
    const matched = STORY_EXPLORE_FLAVORS.filter(f => f.terrains.includes('ALL') || f.terrains.includes(terrainKey));
    const pool = matched.length > 0 ? matched : STORY_EXPLORE_FLAVORS;
    return pool[Math.floor(rng() * pool.length)];
  }

  function pickRandomEncounterIntro(isBoss = false, rng = Math.random) {
    const pool = isBoss ? STORY_ENCOUNTER_INTROS.BOSS : STORY_ENCOUNTER_INTROS.NORMAL;
    return pool[Math.floor(rng() * pool.length)];
  }

  const exported = {
    MAIN_STORY_CHAPTERS,
    STORY_RUMORS,
    STORY_EXPLORE_FLAVORS,
    STORY_ENCOUNTER_INTROS,
    STORY_QUEST_TEMPLATES,
    STORY_EVENT_TEMPLATES,
    pickRandomRumor,
    pickRandomExploreFlavor,
    pickRandomEncounterIntro
  };

  if (typeof window !== 'undefined') {
    window.StoryCorpus = exported;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = exported;
  }
})(typeof self !== 'undefined' ? self : this);
