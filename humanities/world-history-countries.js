/* ═══════════ 國別史：依國家篩選，線性 + 主題式敘事 ═══════════
   Each country is a matrix: PERIODS (the linear spine) × THEMES (the
   threads). The linear view reads it row by row, the thematic view
   reads one column top to bottom. To add a country, append an entry
   to COUNTRIES with the same shape; the chips and both views follow. */

const CX_THEMES = [
  { id:'state',   icon:'🏛️', color:'#c9a85c',
    name:{ zh:'國家與政體', en:'State & Regime', fr:'État et régime' },
    intro:{ zh:'從部族、封建到中央集權的共和：看權力如何一步步收向巴黎。',
      en:'From tribes and feudal lords to a centralised republic: how power was drawn steadily towards Paris.',
      fr:'Des tribus et seigneurs féodaux à la République centralisée : comment le pouvoir s’est peu à peu concentré à Paris.' } },
  { id:'faith',   icon:'⛪', color:'#9a8ab8',
    name:{ zh:'宗教與世俗', en:'Religion & Secularism', fr:'Religion et laïcité' },
    intro:{ zh:'從「教會長女」到世俗共和：宗教始終是法國政治的核心戰場。',
      en:'From “eldest daughter of the Church” to secular republic: religion has always been a front line of French politics.',
      fr:'De « fille aînée de l’Église » à République laïque : la religion a toujours été un front majeur de la politique française.' } },
  { id:'society', icon:'⚒️', color:'#7fa07a',
    name:{ zh:'社會與經濟', en:'Society & Economy', fr:'Société et économie' },
    intro:{ zh:'土地、城市與工作：從莊園與小農，到工業化與福利國家。',
      en:'Land, towns and work: from manors and smallholders to industry and the welfare state.',
      fr:'La terre, la ville et le travail : des domaines et petits paysans à l’industrie et à l’État-providence.' } },
  { id:'culture', icon:'✒️', color:'#c48a6a',
    name:{ zh:'思想與文化', en:'Ideas & Culture', fr:'Idées et culture' },
    intro:{ zh:'語言、思想與藝術：法國如何成為歐洲的文化中心，又如何把文化當成國家事業。',
      en:'Language, ideas and art: how France became a cultural centre of Europe, and why culture became an affair of state.',
      fr:'Langue, idées et arts : comment la France est devenue un centre culturel de l’Europe, et pourquoi la culture est devenue une affaire d’État.' } },
  { id:'world',   icon:'🌍', color:'#6a94b0',
    name:{ zh:'法國與世界', en:'France & the World', fr:'La France et le monde' },
    intro:{ zh:'戰爭、帝國與歐洲：從歐陸爭霸、海外殖民到推動歐洲整合。',
      en:'War, empire and Europe: from continental rivalry and overseas colonies to building the European Union.',
      fr:'Guerre, empire et Europe : des rivalités continentales et des colonies à la construction européenne.' } },
];

const COUNTRIES = [
{
  id:'france', flag:'flag-fr', color:'#6a7fb0',
  name:{ zh:'法國', en:'France', fr:'France' },
  intro:{ zh:'法國常被稱為「由國家塑造的民族」：先有王權把領土一塊塊收攏，才有共同的語言與認同。這裡用兩種方式閱讀同一段歷史：線性敘事沿著十一個時期往下走，主題敘事則挑一條線索，貫穿兩千六百年看它如何變化。',
    en:'France is often called a nation made by its state: the crown gathered the land piece by piece before a shared language and identity followed. Read the same history two ways: the linear narrative walks through eleven periods in order, while the thematic narrative follows one thread across 2,600 years.',
    fr:'On dit souvent de la France qu’elle est une nation façonnée par son État : la couronne a rassemblé le territoire pièce par pièce, avant qu’une langue et une identité communes ne suivent. Lisez la même histoire de deux façons : le récit linéaire parcourt onze périodes dans l’ordre, le récit thématique suit un fil à travers 2 600 ans.' },
  periods:[
  {
    id:'gaul', icon:'🛡️', start:-600, end:486, world:'roman',
    name:{ zh:'高盧與羅馬高盧', en:'Gaul and Roman Gaul', fr:'La Gaule et la Gaule romaine' },
    summary:{ zh:'凱爾特部族在今日法國的土地上建立部落與城鎮。凱撒征服之後，高盧在羅馬帝國之內度過五百年，拉丁語、城市與道路成為法國文明的底層。',
      en:'Celtic peoples built tribes and towns across what is now France. After Caesar’s conquest, Gaul spent five centuries inside the Roman Empire, and Latin, cities and roads became the bedrock of French civilisation.',
      fr:'Des peuples celtes fondent tribus et bourgades sur le territoire actuel de la France. Après la conquête de César, la Gaule passe cinq siècles dans l’Empire romain : latin, villes et routes deviennent le socle de la civilisation française.' },
    events:[
      { y:-600, zh:'希臘人建立馬薩利亞（今馬賽）', en:'Greeks found Massalia, today’s Marseille', fr:'Des Grecs fondent Massalia, l’actuelle Marseille' },
      { y:-52,  zh:'阿萊西亞之戰，維欽托利向凱撒投降', en:'Siege of Alesia: Vercingetorix surrenders to Caesar', fr:'Siège d’Alésia : Vercingétorix se rend à César' },
      { y:177,  zh:'里昂的基督徒殉道，高盧最早的教會紀錄', en:'Martyrs of Lyon, the earliest record of the Church in Gaul', fr:'Martyrs de Lyon, première trace de l’Église en Gaule' },
      { y:406,  zh:'汪達爾等日耳曼部族渡過萊茵河', en:'Vandals and other Germanic peoples cross the Rhine', fr:'Vandales et autres peuples germaniques franchissent le Rhin' },
    ],
    themes:{
      state:{ zh:'高盧由數十個彼此競爭的部族組成，沒有統一的國家。羅馬把它劃為行省，以城市為行政核心，里昂成為高盧首府。',
        en:'Gaul was a patchwork of rival tribes with no single state. Rome organised it into provinces run from cities, with Lyon as the capital of the Gauls.',
        fr:'La Gaule est une mosaïque de peuples rivaux, sans État unique. Rome l’organise en provinces administrées depuis les villes, Lyon devenant la capitale des Gaules.' },
      faith:{ zh:'德魯伊主持凱爾特宗教，羅馬時期高盧與羅馬的神祇相互融合。基督教在二世紀傳入，四世紀圖爾的聖馬丁把它帶進鄉村。',
        en:'Druids led Celtic religion, and Roman rule blended Gallic and Roman gods. Christianity arrived in the second century, and in the fourth Martin of Tours carried it into the countryside.',
        fr:'Les druides dirigent la religion celtique, et l’époque romaine mêle dieux gaulois et romains. Le christianisme arrive au IIᵉ siècle ; au IVᵉ, saint Martin de Tours l’implante dans les campagnes.' },
      society:{ zh:'羅馬道路、別墅莊園與葡萄種植改造了鄉村，尼姆、阿爾勒等城市興起，高盧成為帝國的糧倉與兵源。',
        en:'Roman roads, villa estates and vineyards transformed the countryside. Cities such as Nîmes and Arles flourished, and Gaul supplied the empire with grain and soldiers.',
        fr:'Routes romaines, villae et vignobles transforment les campagnes. Des villes comme Nîmes et Arles prospèrent, et la Gaule fournit à l’Empire blé et soldats.' },
      culture:{ zh:'拉丁語逐步取代高盧語，成為日後法語的根源。凱撒的《高盧戰記》至今仍是了解高盧人最主要的文字資料。',
        en:'Latin gradually replaced Gaulish and became the root of French. Caesar’s Gallic War remains the main written source on the Gauls.',
        fr:'Le latin remplace peu à peu le gaulois et devient la racine du français. La Guerre des Gaules de César reste la principale source écrite sur les Gaulois.' },
      world:{ zh:'高盧位在羅馬與日耳曼世界的交界。三世紀起邊境屢遭入侵，到了五世紀，法蘭克人、西哥德人與勃艮第人瓜分了這片土地。',
        en:'Gaul sat on the frontier between Rome and the Germanic world. From the third century raids multiplied, and by the fifth Franks, Visigoths and Burgundians had divided the land.',
        fr:'La Gaule se trouve à la frontière entre Rome et le monde germanique. Dès le IIIᵉ siècle les incursions se multiplient ; au Vᵉ, Francs, Wisigoths et Burgondes se partagent le territoire.' },
    }
  },
  {
    id:'franks', icon:'👑', start:486, end:987, world:'medieval',
    name:{ zh:'法蘭克王國', en:'The Frankish Kingdoms', fr:'Les royaumes francs' },
    summary:{ zh:'克洛維擊敗高盧最後的羅馬勢力，並皈依天主教。墨洛溫與加洛林兩代王朝把高盧變成法蘭克人的王國；查理曼加冕為帝後，帝國在孫輩手中一分為三，西法蘭克成為法國的前身。',
      en:'Clovis defeated the last Roman ruler in Gaul and converted to Catholicism. The Merovingian and Carolingian dynasties turned Gaul into a Frankish realm; after Charlemagne’s imperial crowning, his grandsons split the empire, and West Francia became the ancestor of France.',
      fr:'Clovis bat le dernier pouvoir romain en Gaule et se convertit au catholicisme. Mérovingiens puis Carolingiens font de la Gaule un royaume franc ; après le couronnement impérial de Charlemagne, ses petits-fils partagent l’empire, et la Francie occidentale devient l’ancêtre de la France.' },
    events:[
      { y:486, zh:'蘇瓦松之戰，克洛維擊敗羅馬將領西阿格里烏斯', en:'Battle of Soissons: Clovis defeats the Roman general Syagrius', fr:'Bataille de Soissons : Clovis bat le général romain Syagrius' },
      { y:500, c:true, zh:'克洛維在蘭斯受洗', en:'Clovis is baptised at Reims', fr:'Baptême de Clovis à Reims' },
      { y:732, zh:'普瓦捷之戰，查理·馬特擊退倭馬亞軍隊', en:'Battle of Poitiers: Charles Martel halts an Umayyad army', fr:'Bataille de Poitiers : Charles Martel arrête une armée omeyyade' },
      { y:800, zh:'查理曼在羅馬加冕為皇帝', en:'Charlemagne crowned emperor in Rome', fr:'Charlemagne couronné empereur à Rome' },
      { y:843, zh:'凡爾登條約把帝國一分為三', en:'Treaty of Verdun divides the empire in three', fr:'Le traité de Verdun partage l’empire en trois' },
    ],
    themes:{
      state:{ zh:'法蘭克人把王國視為王室私產，由諸子平分，因此反覆分裂。加洛林王朝以伯爵與巡察使治理地方，但王權在九世紀的維京入侵中衰落。',
        en:'The Franks treated the kingdom as family property shared among sons, so it split again and again. The Carolingians ruled through counts and royal envoys, but royal power waned under the Viking raids of the ninth century.',
        fr:'Les Francs traitent le royaume comme un bien familial partagé entre les fils, d’où des partages répétés. Les Carolingiens gouvernent par les comtes et les missi dominici, mais le pouvoir royal décline sous les raids vikings du IXᵉ siècle.' },
      faith:{ zh:'克洛維選擇天主教而非亞流派，與高盧羅馬的主教結盟，法國因此有「教會長女」之稱。丕平在教宗支持下受膏，王權從此帶有神聖色彩。',
        en:'Clovis chose Catholicism over Arianism and allied with the Gallo-Roman bishops, which earned France the title “eldest daughter of the Church”. Pepin was anointed with papal blessing, giving kingship a sacred aura.',
        fr:'Clovis choisit le catholicisme plutôt que l’arianisme et s’allie aux évêques gallo-romains, d’où le titre de « fille aînée de l’Église ». Pépin reçoit l’onction avec l’appui du pape, et la royauté prend un caractère sacré.' },
      society:{ zh:'城市萎縮，經濟轉向自給自足的莊園。大地主與修道院掌握土地，自由農民逐漸依附於領主。',
        en:'Towns shrank and the economy fell back on self-sufficient estates. Great landowners and monasteries held the land, and free peasants slid into dependence on lords.',
        fr:'Les villes se rétractent et l’économie se replie sur des domaines autarciques. Grands propriétaires et monastères tiennent la terre, et les paysans libres tombent peu à peu sous la dépendance des seigneurs.' },
      culture:{ zh:'加洛林文藝復興在宮廷學校與修道院抄寫古典文獻，並創造了加洛林小寫字體。842年的《斯特拉斯堡誓言》是最早的古法語文獻之一。',
        en:'The Carolingian Renaissance copied classical texts in palace schools and monasteries and created the Carolingian minuscule. The Oaths of Strasbourg of 842 are among the earliest texts in Old French.',
        fr:'La renaissance carolingienne recopie les textes antiques à l’école du palais et dans les monastères, et crée la minuscule caroline. Les Serments de Strasbourg (842) comptent parmi les plus anciens textes en langue romane.' },
      world:{ zh:'查理曼的帝國從庇里牛斯山延伸到易北河。凡爾登條約把它分為西、中、東三國，西法蘭克與東法蘭克日後分別演變為法國與德國。',
        en:'Charlemagne’s empire stretched from the Pyrenees to the Elbe. The Treaty of Verdun cut it into western, middle and eastern kingdoms, and West and East Francia later grew into France and Germany.',
        fr:'L’empire de Charlemagne s’étend des Pyrénées à l’Elbe. Le traité de Verdun le divise en trois royaumes ; la Francie occidentale et la Francie orientale deviendront la France et l’Allemagne.' },
    }
  },
  {
    id:'capetian', icon:'⚜️', start:987, end:1328, world:'medieval',
    name:{ zh:'卡佩王朝與中世紀盛期', en:'The Capetians and the High Middle Ages', fr:'Les Capétiens et le Moyen Âge central' },
    summary:{ zh:'雨果·卡佩登基時，王室只直接控制巴黎與奧爾良一帶。三百多年間，卡佩王朝靠婚姻、戰爭與法律，把四分五裂的封建領地收攏為以巴黎為中心的王國。',
      en:'When Hugh Capet took the throne, the crown directly held little more than the land around Paris and Orléans. Over three centuries the Capetians used marriage, war and law to gather scattered feudal lands into a kingdom centred on Paris.',
      fr:'À l’avènement d’Hugues Capet, la couronne ne contrôle guère que la région de Paris et d’Orléans. En trois siècles, les Capétiens rassemblent par mariages, guerres et droit des terres féodales éclatées en un royaume centré sur Paris.' },
    events:[
      { y:987,  zh:'雨果·卡佩被推舉為國王', en:'Hugh Capet elected king', fr:'Hugues Capet élu roi' },
      { y:1163, zh:'巴黎聖母院動工', en:'Construction of Notre-Dame de Paris begins', fr:'Début de la construction de Notre-Dame de Paris' },
      { y:1214, zh:'布汶戰役，腓力二世擊敗英格蘭與神聖羅馬帝國聯軍', en:'Battle of Bouvines: Philip II defeats an English and imperial coalition', fr:'Bataille de Bouvines : Philippe Auguste bat la coalition anglo-impériale' },
      { y:1270, zh:'路易九世在十字軍途中死於突尼斯', en:'Louis IX dies at Tunis on crusade', fr:'Louis IX meurt devant Tunis en croisade' },
      { y:1302, zh:'腓力四世召開首次三級會議', en:'Philip IV summons the first Estates General', fr:'Philippe le Bel réunit les premiers états généraux' },
    ],
    themes:{
      state:{ zh:'腓力二世從英格蘭金雀花王朝手中奪回諾曼第等地，並派王室官員管理領地。腓力四世與教宗對抗，開始倚重法學家治國。',
        en:'Philip II won Normandy and other lands from the Plantagenet kings of England and sent royal officials to govern them. Philip IV defied the pope and came to rely on trained lawyers to rule.',
        fr:'Philippe Auguste reprend la Normandie et d’autres terres aux Plantagenêts et y envoie des baillis royaux. Philippe le Bel défie le pape et gouverne en s’appuyant sur des légistes.' },
      faith:{ zh:'克呂尼與熙篤修會的改革遍及歐洲。王室支持十字軍，也參與阿爾比十字軍，鎮壓南方的清潔派；路易九世死後被封為聖人。',
        en:'Reform movements from Cluny and Cîteaux spread across Europe. The crown backed the crusades and joined the Albigensian Crusade against the Cathars of the south; Louis IX was made a saint after his death.',
        fr:'Les réformes de Cluny et de Cîteaux rayonnent sur l’Europe. La couronne soutient les croisades et prend part à la croisade des Albigeois contre les cathares du Midi ; Louis IX est canonisé après sa mort.' },
      society:{ zh:'人口與耕地大幅擴張，香檳市集連結義大利與法蘭德斯的商人，城市取得自治特許狀，巴黎成為西歐最大的城市之一。',
        en:'Population and farmland grew sharply. The Champagne fairs linked Italian and Flemish merchants, towns won charters of self-government, and Paris became one of the largest cities in Western Europe.',
        fr:'Population et terres cultivées augmentent fortement. Les foires de Champagne relient marchands italiens et flamands, les villes obtiennent des chartes de franchise, et Paris devient l’une des plus grandes villes d’Occident.' },
      culture:{ zh:'哥德式建築從聖德尼修道院發展出來，巴黎大學成為神學重鎮。北方的武功歌與南方奧克語的吟遊詩人，開創了法國文學。',
        en:'Gothic architecture grew out of the abbey of Saint-Denis, and the University of Paris became the centre of theology. Epic chansons de geste in the north and Occitan troubadours in the south founded French literature.',
        fr:'L’art gothique naît à l’abbaye de Saint-Denis et l’université de Paris devient le grand centre de théologie. Chansons de geste au nord et troubadours de langue d’oc au sud fondent la littérature française.' },
      world:{ zh:'卡佩王室捲入十字軍與英法領地之爭。1309年起教宗駐在亞維儂，顯示法國王權在基督教世界的影響力。',
        en:'The Capetians were drawn into the crusades and into territorial quarrels with England. From 1309 the popes resided at Avignon, a sign of French royal influence in Christendom.',
        fr:'Les Capétiens s’engagent dans les croisades et dans les querelles territoriales avec l’Angleterre. À partir de 1309, la papauté réside à Avignon, signe de l’influence de la monarchie française dans la chrétienté.' },
    }
  },
  {
    id:'valois', icon:'⚔️', start:1328, end:1515, world:'medieval',
    name:{ zh:'百年戰爭與王權重建', en:'The Hundred Years’ War and Royal Recovery', fr:'La guerre de Cent Ans et le redressement royal' },
    summary:{ zh:'卡佩直系絕嗣後，瓦盧瓦家族與英格蘭國王爭奪王位，引發百年戰爭。黑死病、內戰與外患幾乎拖垮王國，最後卻換來常備軍、固定稅收與更強的王權。',
      en:'When the direct Capetian line died out, the Valois and the kings of England fought over the throne in the Hundred Years’ War. Plague, civil war and invasion nearly broke the kingdom, yet it emerged with a standing army, regular taxes and a stronger crown.',
      fr:'À l’extinction des Capétiens directs, les Valois et les rois d’Angleterre se disputent le trône : c’est la guerre de Cent Ans. Peste, guerre civile et invasion manquent de briser le royaume, qui en sort pourtant avec une armée permanente, un impôt régulier et une monarchie renforcée.' },
    events:[
      { y:1337, zh:'百年戰爭爆發', en:'The Hundred Years’ War begins', fr:'Début de la guerre de Cent Ans' },
      { y:1348, zh:'黑死病傳入法國', en:'The Black Death reaches France', fr:'La peste noire atteint la France' },
      { y:1415, zh:'阿金庫爾戰役，法國騎士慘敗', en:'Battle of Agincourt: a crushing defeat for French knights', fr:'Bataille d’Azincourt : désastre pour la chevalerie française' },
      { y:1429, zh:'聖女貞德解奧爾良之圍', en:'Joan of Arc relieves the siege of Orléans', fr:'Jeanne d’Arc délivre Orléans' },
      { y:1453, zh:'卡斯蒂永戰役，英格蘭在法國只剩加萊', en:'Battle of Castillon: England keeps only Calais', fr:'Bataille de Castillon : l’Angleterre ne garde que Calais' },
    ],
    themes:{
      state:{ zh:'查理七世建立王家常備軍與固定的直接稅「人頭稅」，路易十一收回勃艮第公國等大貴族的領地，王權壓過了諸侯。',
        en:'Charles VII created a permanent royal army and a regular direct tax, the taille. Louis XI absorbed the duchy of Burgundy and other great fiefs, and the crown prevailed over the princes.',
        fr:'Charles VII crée une armée royale permanente et un impôt régulier, la taille. Louis XI récupère le duché de Bourgogne et d’autres grands fiefs : la couronne l’emporte sur les princes.' },
      faith:{ zh:'教會大分裂期間，法國支持亞維儂的教宗。1438年的《布爾日國事詔書》確立法國教會相對於羅馬的自主，也就是「高盧主義」。',
        en:'During the Great Schism France backed the Avignon popes. The Pragmatic Sanction of Bourges in 1438 asserted the French Church’s autonomy from Rome, known as Gallicanism.',
        fr:'Pendant le Grand Schisme, la France soutient les papes d’Avignon. La Pragmatique Sanction de Bourges (1438) affirme l’autonomie de l’Église de France face à Rome : c’est le gallicanisme.' },
      society:{ zh:'黑死病奪走約三分之一的人口，勞力短缺與戰亂引發1358年的扎克雷農民起義。戰後重建時，倖存農民的處境反而常有改善。',
        en:'The Black Death killed about a third of the population, and labour shortages and war fuelled the Jacquerie peasant revolt of 1358. In the recovery that followed, surviving peasants often found their lot improved.',
        fr:'La peste noire emporte environ un tiers de la population ; pénurie de main-d’œuvre et guerre nourrissent la Jacquerie de 1358. Lors de la reconstruction, les paysans survivants voient souvent leur sort s’améliorer.' },
      culture:{ zh:'貞德的故事成為民族認同的象徵。維永的詩歌，以及《貝里公爵的豪華時禱書》等手抄本插畫，代表這個時代的文化成就。',
        en:'Joan of Arc’s story became a symbol of national identity. François Villon’s poetry and illuminated manuscripts such as the Très Riches Heures du duc de Berry mark the culture of the age.',
        fr:'L’histoire de Jeanne d’Arc devient un symbole de l’identité nationale. La poésie de François Villon et les enluminures des Très Riches Heures du duc de Berry marquent la culture de l’époque.' },
      world:{ zh:'戰爭起於王位繼承與吉耶訥領地之爭，結束時英格蘭勢力退出歐陸。1494年查理八世入侵義大利，揭開義大利戰爭的序幕。',
        en:'The war began over the succession and the duchy of Guyenne and ended with England driven from the continent. In 1494 Charles VIII invaded Italy, opening the Italian Wars.',
        fr:'Née d’une querelle de succession et de la question de Guyenne, la guerre s’achève par le départ des Anglais du continent. En 1494, Charles VIII envahit l’Italie et ouvre les guerres d’Italie.' },
    }
  },
  {
    id:'renaissance', icon:'🏰', start:1515, end:1610, world:'reformation',
    name:{ zh:'文藝復興與宗教戰爭', en:'Renaissance and Wars of Religion', fr:'Renaissance et guerres de Religion' },
    summary:{ zh:'法蘭索瓦一世把義大利文藝復興帶進法國宮廷，並規定官方文書使用法語。隨後新教傳入，天主教徒與胡格諾派爆發三十多年的內戰，直到亨利四世頒布南特詔書。',
      en:'Francis I brought the Italian Renaissance to the French court and made French the language of official acts. Protestantism then spread, and Catholics and Huguenots fought for more than thirty years until Henry IV issued the Edict of Nantes.',
      fr:'François Iᵉʳ fait entrer la Renaissance italienne à la cour et impose le français dans les actes officiels. Puis le protestantisme se répand, et catholiques et huguenots s’affrontent plus de trente ans, jusqu’à l’édit de Nantes d’Henri IV.' },
    events:[
      { y:1515, zh:'馬里尼亞諾戰役，法蘭索瓦一世奪取米蘭', en:'Battle of Marignano: Francis I takes Milan', fr:'Bataille de Marignan : François Iᵉʳ prend Milan' },
      { y:1539, zh:'維萊科特雷敕令規定官方文書以法語書寫', en:'Ordinance of Villers-Cotterêts makes French the language of official acts', fr:'L’ordonnance de Villers-Cotterêts impose le français dans les actes officiels' },
      { y:1562, zh:'宗教戰爭爆發', en:'The Wars of Religion begin', fr:'Début des guerres de Religion' },
      { y:1572, zh:'聖巴托洛繆大屠殺', en:'St Bartholomew’s Day massacre', fr:'Massacre de la Saint-Barthélemy' },
      { y:1598, zh:'亨利四世頒布南特詔書', en:'Henry IV issues the Edict of Nantes', fr:'Henri IV signe l’édit de Nantes' },
    ],
    themes:{
      state:{ zh:'王權透過宮廷與官職買賣擴張。宗教戰爭期間王室權威一度崩潰，直到波旁家族的亨利四世改宗天主教，才重建統一。',
        en:'The crown grew through the court and the sale of offices. Royal authority collapsed during the Wars of Religion and was restored only when the Bourbon Henry IV converted to Catholicism.',
        fr:'La monarchie s’affermit par la cour et la vénalité des offices. Son autorité s’effondre pendant les guerres de Religion et n’est restaurée qu’avec la conversion au catholicisme du Bourbon Henri IV.' },
      faith:{ zh:'1516年的《博洛尼亞協定》讓國王掌握主教任命權。喀爾文的教義在貴族與城市菁英間迅速傳播，南特詔書則給予新教徒有限的信仰自由與安全據點。',
        en:'The Concordat of Bologna in 1516 gave the king the right to name bishops. Calvin’s teaching spread fast among nobles and urban elites, and the Edict of Nantes granted Protestants limited freedom of worship and safe towns.',
        fr:'Le concordat de Bologne (1516) donne au roi la nomination des évêques. La doctrine de Calvin gagne vite noblesse et élites urbaines, et l’édit de Nantes accorde aux protestants une liberté de culte limitée et des places de sûreté.' },
      society:{ zh:'美洲白銀帶來物價上漲，羅亞爾河谷的城堡展現貴族財富，戰亂則讓許多地區飽受劫掠與饑荒。',
        en:'American silver drove prices up, and the châteaux of the Loire displayed noble wealth. War brought plunder and famine to many provinces.',
        fr:'L’argent d’Amérique fait monter les prix, et les châteaux de la Loire affichent la richesse nobiliaire. La guerre apporte pillages et famines dans de nombreuses provinces.' },
      culture:{ zh:'達文西晚年受邀定居法國。拉伯雷、蒙田與七星詩社用法語寫作，1530年設立的王家講師團就是今日的法蘭西公學院。',
        en:'Leonardo da Vinci spent his last years in France. Rabelais, Montaigne and the Pléiade poets wrote in French, and the royal lecturers founded in 1530 became today’s Collège de France.',
        fr:'Léonard de Vinci finit ses jours en France. Rabelais, Montaigne et les poètes de la Pléiade écrivent en français, et les lecteurs royaux institués en 1530 deviennent le Collège de France.' },
      world:{ zh:'法國在義大利戰爭中與哈布斯堡家族爭霸，甚至與鄂圖曼帝國結盟。卡蒂埃自1534年起探索聖羅倫斯河，開啟法國在北美的足跡。',
        en:'France fought the Habsburgs in the Italian Wars and even allied with the Ottoman Empire. Jacques Cartier explored the St Lawrence from 1534, opening France’s path into North America.',
        fr:'La France affronte les Habsbourg dans les guerres d’Italie et s’allie même à l’Empire ottoman. Jacques Cartier explore le Saint-Laurent à partir de 1534 et ouvre la voie à la présence française en Amérique du Nord.' },
    }
  },
  {
    id:'absolutism', icon:'☀️', start:1610, end:1789, world:'enlightenment_revolution',
    name:{ zh:'絕對君主制與啟蒙', en:'Absolute Monarchy and the Enlightenment', fr:'Monarchie absolue et Lumières' },
    summary:{ zh:'黎塞留與路易十四把國家權力集中到國王一人身上，凡爾賽成為歐洲宮廷的典範。但連年戰爭與財政赤字，加上啟蒙思想對權威的質疑，讓舊制度走向危機。',
      en:'Richelieu and Louis XIV concentrated power in the king, and Versailles became the model for Europe’s courts. Constant war, chronic deficits and Enlightenment challenges to authority pushed the Old Regime into crisis.',
      fr:'Richelieu puis Louis XIV concentrent le pouvoir dans la personne du roi, et Versailles devient le modèle des cours européennes. Guerres incessantes, déficits chroniques et critique des Lumières mènent l’Ancien Régime à la crise.' },
    events:[
      { y:1635, zh:'黎塞留創立法蘭西學術院', en:'Richelieu founds the Académie française', fr:'Richelieu fonde l’Académie française' },
      { y:1661, zh:'路易十四親政', en:'Louis XIV begins his personal rule', fr:'Début du règne personnel de Louis XIV' },
      { y:1682, zh:'宮廷遷往凡爾賽', en:'The court moves to Versailles', fr:'La cour s’installe à Versailles' },
      { y:1685, zh:'撤銷南特詔書', en:'Revocation of the Edict of Nantes', fr:'Révocation de l’édit de Nantes' },
      { y:1751, zh:'《百科全書》第一卷出版', en:'First volume of the Encyclopédie', fr:'Premier volume de l’Encyclopédie' },
      { y:1763, zh:'巴黎條約，加拿大割讓給英國', en:'Treaty of Paris: Canada ceded to Britain', fr:'Traité de Paris : le Canada cédé à la Grande-Bretagne' },
    ],
    themes:{
      state:{ zh:'中央派往各省的監察官削弱了地方勢力。投石黨之亂後，路易十四把貴族吸納進凡爾賽宮廷，形成後人以「朕即國家」概括的絕對王權。',
        en:'Intendants sent from Paris to the provinces curbed local powers. After the Fronde, Louis XIV drew the nobility into the court at Versailles, the absolute monarchy later summed up as “I am the State”.',
        fr:'Les intendants envoyés dans les provinces affaiblissent les pouvoirs locaux. Après la Fronde, Louis XIV attire la noblesse à Versailles : c’est la monarchie absolue, résumée plus tard par le mot « L’État, c’est moi ».' },
      faith:{ zh:'撤銷南特詔書後，約二十萬胡格諾派信徒出走他國。冉森派之爭與耶穌會的爭議，動搖了教會的權威。',
        en:'After the revocation of the Edict of Nantes, some 200,000 Huguenots fled abroad. Quarrels over Jansenism and the Jesuits shook the Church’s authority.',
        fr:'Après la révocation de l’édit de Nantes, quelque 200 000 huguenots s’exilent. Les querelles du jansénisme et des jésuites ébranlent l’autorité de l’Église.' },
      society:{ zh:'柯爾貝推行重商主義，設立王家工場。社會仍分為教士、貴族與第三等級，稅負主要落在農民身上。',
        en:'Colbert pursued mercantilism and founded royal manufactures. Society remained divided into clergy, nobility and Third Estate, with the tax burden falling mainly on peasants.',
        fr:'Colbert mène une politique mercantiliste et crée des manufactures royales. La société reste divisée en clergé, noblesse et tiers état, et l’impôt pèse surtout sur les paysans.' },
      culture:{ zh:'高乃依、拉辛與莫里哀的古典戲劇，以及凡爾賽的品味，為全歐洲立下標準。十八世紀伏爾泰、孟德斯鳩、盧梭與狄德羅掀起啟蒙運動，法語成為歐洲上流社會的共通語言。',
        en:'The classical drama of Corneille, Racine and Molière and the taste of Versailles set Europe’s standards. In the eighteenth century Voltaire, Montesquieu, Rousseau and Diderot led the Enlightenment, and French became the common tongue of Europe’s elites.',
        fr:'Le théâtre classique de Corneille, Racine et Molière et le goût de Versailles donnent le ton à l’Europe. Au XVIIIᵉ siècle, Voltaire, Montesquieu, Rousseau et Diderot portent les Lumières, et le français devient la langue des élites européennes.' },
      world:{ zh:'法國是歐洲最強的陸權國家，卻在七年戰爭中把加拿大與在印度的大部分利益輸給英國。支持美國獨立戰爭雖然報了一箭之仇，卻加深了財政危機。',
        en:'France was Europe’s greatest land power, yet in the Seven Years’ War it lost Canada and most of its position in India to Britain. Backing American independence brought revenge but deepened the financial crisis.',
        fr:'Première puissance terrestre d’Europe, la France perd pourtant le Canada et l’essentiel de ses positions en Inde face à la Grande-Bretagne pendant la guerre de Sept Ans. Le soutien à l’indépendance américaine offre une revanche mais aggrave la crise financière.' },
    }
  },
  {
    id:'revolution', icon:'🔥', start:1789, end:1815, world:'enlightenment_revolution',
    name:{ zh:'大革命與拿破崙', en:'Revolution and Napoleon', fr:'Révolution et Empire' },
    summary:{ zh:'財政破產迫使國王召開三級會議，第三等級自組國民議會，巴士底獄陷落後，舊制度在數月內瓦解。歷經共和、恐怖統治與督政府，拿破崙稱帝，把革命的制度輸出到整個歐洲。',
      en:'Bankruptcy forced the king to summon the Estates General; the Third Estate declared itself a National Assembly, and after the fall of the Bastille the Old Regime collapsed within months. Republic, Terror and Directory followed, until Napoleon crowned himself emperor and carried revolutionary institutions across Europe.',
      fr:'La banqueroute oblige le roi à convoquer les états généraux ; le tiers état se proclame Assemblée nationale et, après la prise de la Bastille, l’Ancien Régime s’effondre en quelques mois. République, Terreur et Directoire se succèdent, jusqu’au sacre de Napoléon, qui exporte les institutions révolutionnaires dans toute l’Europe.' },
    events:[
      { y:1789, zh:'攻佔巴士底獄，發表《人權和公民權宣言》', en:'Storming of the Bastille; Declaration of the Rights of Man and of the Citizen', fr:'Prise de la Bastille ; Déclaration des droits de l’homme et du citoyen' },
      { y:1792, zh:'廢除君主制，第一共和成立', en:'Monarchy abolished; the First Republic proclaimed', fr:'Abolition de la monarchie ; proclamation de la Première République' },
      { y:1793, zh:'路易十六被處決，恐怖統治開始', en:'Louis XVI executed; the Terror begins', fr:'Exécution de Louis XVI ; début de la Terreur' },
      { y:1804, zh:'《民法典》頒布，拿破崙加冕稱帝', en:'Civil Code promulgated; Napoleon crowned emperor', fr:'Promulgation du Code civil ; sacre de Napoléon' },
      { y:1815, zh:'滑鐵盧戰役，拿破崙最終失敗', en:'Waterloo: Napoleon’s final defeat', fr:'Waterloo : défaite définitive de Napoléon' },
    ],
    themes:{
      state:{ zh:'革命廢除封建特權，把全國劃為八十三個省，建立中央集權的行政體系。拿破崙再設立省長、國務會議與法蘭西銀行，這些制度大多沿用至今。',
        en:'The Revolution abolished feudal privilege, divided the country into 83 departments and built a centralised administration. Napoleon added prefects, the Council of State and the Banque de France, most of which survive today.',
        fr:'La Révolution abolit les privilèges, découpe le pays en 83 départements et bâtit une administration centralisée. Napoléon y ajoute préfets, Conseil d’État et Banque de France, institutions pour la plupart encore en place.' },
      faith:{ zh:'1790年的《教士公民組織法》要求教士宣誓效忠國家，造成天主教會分裂。1801年拿破崙與教宗簽訂《教務專約》，恢復宗教和平。',
        en:'The Civil Constitution of the Clergy of 1790 required priests to swear loyalty to the state and split the Catholic Church. Napoleon’s Concordat with the pope in 1801 restored religious peace.',
        fr:'La Constitution civile du clergé (1790) impose aux prêtres un serment à l’État et divise l’Église catholique. Le Concordat signé par Napoléon avec le pape en 1801 rétablit la paix religieuse.' },
      society:{ zh:'教會與流亡貴族的土地被沒收拍賣，許多農民成為小地主。行會廢除，度量衡改用公制，法律之前人人平等成為原則。',
        en:'Church and émigré lands were seized and sold, and many peasants became smallholders. Guilds were abolished, the metric system introduced, and equality before the law became a principle.',
        fr:'Les biens du clergé et des émigrés sont confisqués et vendus, et de nombreux paysans deviennent petits propriétaires. Les corporations sont abolies, le système métrique adopté, et l’égalité devant la loi devient un principe.' },
      culture:{ zh:'「自由、平等、博愛」的口號與《馬賽曲》在這時誕生。羅浮宮在1793年開放為公共博物館，國家開始主導教育與文化。',
        en:'The motto “Liberty, Equality, Fraternity” and the Marseillaise were born. The Louvre opened as a public museum in 1793, and the state took charge of education and culture.',
        fr:'La devise « Liberté, Égalité, Fraternité » et la Marseillaise voient le jour. Le Louvre ouvre comme musée public en 1793, et l’État prend en main l’enseignement et la culture.' },
      world:{ zh:'革命戰爭與拿破崙戰爭把法國軍隊帶到馬德里與莫斯科，民族主義隨之在歐洲各地興起。1815年的維也納會議重劃了歐洲版圖。',
        en:'The revolutionary and Napoleonic wars took French armies to Madrid and Moscow and stirred nationalism across Europe. The Congress of Vienna redrew the map of Europe in 1815.',
        fr:'Les guerres révolutionnaires et napoléoniennes mènent les armées françaises à Madrid et à Moscou et éveillent les nationalismes en Europe. Le congrès de Vienne redessine la carte du continent en 1815.' },
    }
  },
  {
    id:'c19', icon:'🚂', start:1815, end:1870, world:'industrial',
    name:{ zh:'復辟、革命與第二帝國', en:'Restoration, Revolutions and the Second Empire', fr:'Restauration, révolutions et Second Empire' },
    summary:{ zh:'波旁王朝復辟後，法國在王權、共和與帝制之間反覆擺盪，1830年與1848年兩度爆發革命。第二帝國帶來鐵路與現代化的巴黎，最後敗於普法戰爭。',
      en:'After the Bourbon Restoration, France swung between monarchy, republic and empire, with revolutions in 1830 and 1848. The Second Empire brought railways and a modern Paris, then fell in the Franco-Prussian War.',
      fr:'Après la Restauration des Bourbons, la France oscille entre monarchie, république et empire, avec les révolutions de 1830 et 1848. Le Second Empire apporte chemins de fer et Paris moderne, puis s’effondre dans la guerre franco-prussienne.' },
    events:[
      { y:1830, zh:'七月革命，七月王朝成立', en:'July Revolution: the July Monarchy', fr:'Révolution de Juillet : la monarchie de Juillet' },
      { y:1848, zh:'二月革命，實施男性普選並廢除奴隸制', en:'February Revolution: universal male suffrage and the abolition of slavery', fr:'Révolution de février : suffrage universel masculin et abolition de l’esclavage' },
      { y:1852, zh:'拿破崙三世建立第二帝國', en:'Napoleon III proclaims the Second Empire', fr:'Napoléon III proclame le Second Empire' },
      { y:1853, zh:'奧斯曼開始改造巴黎', en:'Haussmann begins rebuilding Paris', fr:'Haussmann commence la transformation de Paris' },
      { y:1870, zh:'色當戰敗，第二帝國垮台', en:'Defeat at Sedan; the Second Empire falls', fr:'Défaite de Sedan ; chute du Second Empire' },
    ],
    themes:{
      state:{ zh:'七月王朝以有產者選舉為基礎。1848年第二共和首次實施成年男性普選，卻選出路易·拿破崙，他隨後發動政變稱帝。',
        en:'The July Monarchy rested on a franchise of property owners. The Second Republic introduced universal male suffrage in 1848 but elected Louis-Napoléon, who seized power in a coup and made himself emperor.',
        fr:'La monarchie de Juillet repose sur un suffrage censitaire. La IIᵉ République instaure en 1848 le suffrage universel masculin, mais élit Louis-Napoléon, qui s’empare du pouvoir par un coup d’État et se fait empereur.' },
      faith:{ zh:'復辟時期教會與王權重新結盟。此後天主教與共和派的對立，成為十九世紀法國政治的主軸。',
        en:'The Restoration renewed the alliance of throne and altar. From then on the clash between Catholics and republicans became the central thread of nineteenth-century French politics.',
        fr:'La Restauration renoue l’alliance du trône et de l’autel. Dès lors, l’affrontement entre catholiques et républicains structure la vie politique française du XIXᵉ siècle.' },
      society:{ zh:'工業化比英國緩慢，以紡織、冶金與鐵路為主。城市工人階級出現，里昂的絲織工人在1831年與1834年兩度起義。',
        en:'Industry grew more slowly than in Britain, led by textiles, metalworking and railways. An urban working class emerged, and the silk workers of Lyon rose in 1831 and 1834.',
        fr:'L’industrialisation, plus lente qu’en Grande-Bretagne, s’appuie sur le textile, la métallurgie et le rail. Une classe ouvrière urbaine apparaît, et les canuts de Lyon se soulèvent en 1831 et 1834.' },
      culture:{ zh:'浪漫主義的雨果與德拉克洛瓦之後，是巴爾札克、福樓拜與庫爾貝的寫實主義。1839年公布的達蓋爾銀版法開啟了攝影時代。',
        en:'Romantics such as Hugo and Delacroix were followed by the realism of Balzac, Flaubert and Courbet. The daguerreotype, made public in 1839, opened the age of photography.',
        fr:'Le romantisme de Hugo et Delacroix cède la place au réalisme de Balzac, Flaubert et Courbet. Le daguerréotype, rendu public en 1839, ouvre l’ère de la photographie.' },
      world:{ zh:'1830年起征服阿爾及利亞。第二帝國參與克里米亞戰爭、干預墨西哥，並開始在印度支那擴張。',
        en:'France began conquering Algeria in 1830. The Second Empire fought in the Crimean War, intervened in Mexico and began expanding into Indochina.',
        fr:'La conquête de l’Algérie commence en 1830. Le Second Empire participe à la guerre de Crimée, intervient au Mexique et entame l’expansion en Indochine.' },
    }
  },
  {
    id:'third', icon:'🗼', start:1870, end:1940, world:'worldwar',
    name:{ zh:'第三共和', en:'The Third Republic', fr:'La IIIᵉ République' },
    summary:{ zh:'普法戰敗與巴黎公社之後，第三共和逐步站穩腳步，建立免費義務教育與政教分離。法國擁有僅次於英國的殖民帝國，並以巨大代價打贏第一次世界大戰。',
      en:'After defeat by Prussia and the Paris Commune, the Third Republic took root, creating free compulsory schooling and separating church and state. France held the second-largest colonial empire and won the First World War at enormous cost.',
      fr:'Après la défaite face à la Prusse et la Commune de Paris, la IIIᵉ République s’enracine : école gratuite et obligatoire, séparation des Églises et de l’État. La France possède le deuxième empire colonial et gagne la Grande Guerre à un prix immense.' },
    events:[
      { y:1871, zh:'巴黎公社', en:'The Paris Commune', fr:'La Commune de Paris' },
      { y:1882, zh:'費里法案確立免費、義務、世俗的初等教育', en:'Ferry laws make primary school free, compulsory and secular', fr:'Les lois Ferry rendent l’école primaire gratuite, obligatoire et laïque' },
      { y:1894, zh:'德雷福斯事件爆發', en:'The Dreyfus affair begins', fr:'Début de l’affaire Dreyfus' },
      { y:1905, zh:'政教分離法通過', en:'Law separating the churches and the state', fr:'Loi de séparation des Églises et de l’État' },
      { y:1914, zh:'第一次世界大戰爆發', en:'The First World War begins', fr:'Début de la Première Guerre mondiale' },
      { y:1936, zh:'人民陣線執政', en:'The Popular Front takes power', fr:'Le Front populaire au pouvoir' },
    ],
    themes:{
      state:{ zh:'1875年的憲法性法律建立議會共和。內閣雖然頻繁更替，共和體制卻延續了七十年，是大革命以來最長壽的政體之一。',
        en:'The constitutional laws of 1875 set up a parliamentary republic. Cabinets changed often, yet the regime lasted seventy years, one of the longest-lived since the Revolution.',
        fr:'Les lois constitutionnelles de 1875 fondent une république parlementaire. Malgré l’instabilité ministérielle, le régime dure soixante-dix ans, l’un des plus longs depuis la Révolution.' },
      faith:{ zh:'德雷福斯事件撕裂了社會，也促成1905年的政教分離法：國家不承認、也不資助任何宗教，「世俗主義」成為共和的核心原則。',
        en:'The Dreyfus affair tore society apart and led to the 1905 law: the state recognises and funds no religion, and laïcité became a core principle of the Republic.',
        fr:'L’affaire Dreyfus déchire la société et débouche sur la loi de 1905 : la République ne reconnaît ni ne subventionne aucun culte, et la laïcité devient un principe fondamental.' },
      society:{ zh:'鐵路與學校把鄉村整合進全國市場，法語逐漸取代地方語言。1936年人民陣線引進帶薪假與每週四十小時工時。',
        en:'Railways and schools drew the countryside into a national market, and French displaced regional languages. In 1936 the Popular Front introduced paid holidays and the forty-hour week.',
        fr:'Chemins de fer et écoles intègrent les campagnes au marché national, et le français supplante les langues régionales. En 1936, le Front populaire instaure congés payés et semaine de quarante heures.' },
      culture:{ zh:'印象派、後印象派與立體派讓巴黎成為現代藝術之都。1889年艾菲爾鐵塔落成，左拉與普魯斯特代表這個時代的文學高峰。',
        en:'Impressionism, Post-Impressionism and Cubism made Paris the capital of modern art. The Eiffel Tower rose in 1889, and Zola and Proust marked the literary peaks of the age.',
        fr:'Impressionnisme, postimpressionnisme et cubisme font de Paris la capitale de l’art moderne. La tour Eiffel s’élève en 1889, et Zola et Proust dominent la littérature de l’époque.' },
      world:{ zh:'殖民帝國擴及北非、西非、馬達加斯加與印度支那。第一次世界大戰中約一百四十萬法國軍人陣亡，凡爾登成為犧牲的象徵。',
        en:'The colonial empire spread across North and West Africa, Madagascar and Indochina. Some 1.4 million French soldiers died in the First World War, and Verdun became the symbol of sacrifice.',
        fr:'L’empire colonial s’étend sur l’Afrique du Nord et de l’Ouest, Madagascar et l’Indochine. Environ 1,4 million de soldats français meurent pendant la Grande Guerre, et Verdun devient le symbole du sacrifice.' },
    }
  },
  {
    id:'war', icon:'🕯️', start:1940, end:1958, world:'worldwar',
    name:{ zh:'淪陷、抵抗與重建', en:'Defeat, Resistance and Reconstruction', fr:'Défaite, Résistance et reconstruction' },
    summary:{ zh:'1940年法國在六週內戰敗，北部被德軍佔領，貝當領導的維希政府與納粹合作，戴高樂則在倫敦號召抵抗。解放後的第四共和推動重建與歐洲整合，卻在殖民戰爭中崩潰。',
      en:'In 1940 France was defeated in six weeks; the north was occupied and Pétain’s Vichy regime collaborated with the Nazis while de Gaulle called for resistance from London. After Liberation the Fourth Republic rebuilt the country and launched European integration, but collapsed under colonial war.',
      fr:'En 1940, la France est battue en six semaines ; le Nord est occupé et le régime de Vichy de Pétain collabore avec les nazis, tandis que de Gaulle appelle à la résistance depuis Londres. Après la Libération, la IVᵉ République reconstruit le pays et lance la construction européenne, mais succombe aux guerres coloniales.' },
    events:[
      { y:1940, zh:'停戰協定簽訂，戴高樂發表六一八呼籲', en:'Armistice; de Gaulle’s Appeal of 18 June', fr:'Armistice ; appel du 18 Juin' },
      { y:1942, zh:'冬季自行車賽場大搜捕', en:'The Vel’ d’Hiv roundup', fr:'Rafle du Vél’ d’Hiv' },
      { y:1944, zh:'諾曼第登陸與巴黎解放，女性獲得投票權', en:'D-Day and the liberation of Paris; women win the vote', fr:'Débarquement de Normandie et libération de Paris ; droit de vote des femmes' },
      { y:1951, zh:'簽約成立歐洲煤鋼共同體', en:'Treaty founding the European Coal and Steel Community', fr:'Traité instituant la Communauté européenne du charbon et de l’acier' },
      { y:1954, zh:'奠邊府戰敗，阿爾及利亞戰爭爆發', en:'Defeat at Dien Bien Phu; the Algerian War begins', fr:'Défaite de Diên Biên Phu ; début de la guerre d’Algérie' },
    ],
    themes:{
      state:{ zh:'維希政權廢除共和，以「工作、家庭、祖國」取代「自由、平等、博愛」。1946年的第四共和恢復議會制，但政府更迭頻繁，難以處理殖民危機。',
        en:'Vichy abolished the Republic and replaced its motto with “Work, Family, Fatherland”. The Fourth Republic of 1946 restored parliamentary rule, but its short-lived governments could not resolve the colonial crisis.',
        fr:'Vichy abolit la République et remplace sa devise par « Travail, Famille, Patrie ». La IVᵉ République de 1946 rétablit le régime parlementaire, mais ses gouvernements éphémères ne parviennent pas à régler la crise coloniale.' },
      faith:{ zh:'部分教會高層支持維希政權，也有神職人員與修會冒險藏匿猶太兒童。戰後基督教民主政黨一度成為主要的政治力量。',
        en:'Some church leaders supported Vichy, while other clergy and religious orders risked their lives hiding Jewish children. After the war Christian democrats briefly became a major political force.',
        fr:'Une partie de la hiérarchie soutient Vichy, tandis que des prêtres et des congrégations cachent des enfants juifs au péril de leur vie. Après la guerre, la démocratie chrétienne devient un temps une force politique majeure.' },
      society:{ zh:'約七萬六千名猶太人從法國被遣送到死亡營。戰後的國有化與社會安全制度，開啟了經濟高速成長的「輝煌三十年」。',
        en:'Around 76,000 Jews were deported from France to the death camps. Post-war nationalisations and the new social security system opened the “Thirty Glorious Years” of rapid growth.',
        fr:'Environ 76 000 Juifs sont déportés de France vers les camps de la mort. Les nationalisations et la Sécurité sociale de l’après-guerre ouvrent les Trente Glorieuses.' },
      culture:{ zh:'沙特、卡繆與西蒙·波娃的存在主義，從聖日耳曼德佩的咖啡館影響全世界。波娃在1949年出版《第二性》。',
        en:'The existentialism of Sartre, Camus and Simone de Beauvoir spread from the cafés of Saint-Germain-des-Prés to the world. Beauvoir published The Second Sex in 1949.',
        fr:'L’existentialisme de Sartre, Camus et Simone de Beauvoir rayonne des cafés de Saint-Germain-des-Prés vers le monde. Beauvoir publie Le Deuxième Sexe en 1949.' },
      world:{ zh:'法國成為聯合國安理會常任理事國，與德國和解並推動歐洲整合。印度支那戰爭失敗後，阿爾及利亞戰爭最終拖垮了第四共和。',
        en:'France won a permanent seat on the UN Security Council, reconciled with Germany and drove European integration. After defeat in Indochina, the Algerian War brought down the Fourth Republic.',
        fr:'La France obtient un siège permanent au Conseil de sécurité, se réconcilie avec l’Allemagne et porte la construction européenne. Après la défaite en Indochine, la guerre d’Algérie emporte la IVᵉ République.' },
    }
  },
  {
    id:'fifth', icon:'🗳️', start:1958, end:2026, world:'coldwar',
    name:{ zh:'第五共和', en:'The Fifth Republic', fr:'La Vᵉ République' },
    summary:{ zh:'戴高樂以強勢總統制建立第五共和，並結束阿爾及利亞戰爭。此後法國歷經1968年五月風暴、去殖民化、歐洲統合與全球化，在社會模式與國家認同之間持續辯論。',
      en:'De Gaulle founded the Fifth Republic around a strong presidency and ended the Algerian War. Since then France has lived through May 1968, decolonisation, European integration and globalisation, in a running debate over its social model and national identity.',
      fr:'De Gaulle fonde la Vᵉ République autour d’une présidence forte et met fin à la guerre d’Algérie. Depuis, la France traverse Mai 68, la décolonisation, la construction européenne et la mondialisation, dans un débat continu sur son modèle social et son identité.' },
    events:[
      { y:1958, zh:'第五共和憲法通過', en:'Constitution of the Fifth Republic adopted', fr:'Adoption de la Constitution de la Vᵉ République' },
      { y:1962, zh:'阿爾及利亞獨立，總統改由人民直選', en:'Algeria becomes independent; direct presidential elections adopted', fr:'Indépendance de l’Algérie ; élection du président au suffrage universel direct' },
      { y:1968, zh:'五月風暴', en:'May 1968', fr:'Mai 68' },
      { y:1981, zh:'密特朗當選總統，廢除死刑', en:'Mitterrand elected president; death penalty abolished', fr:'Élection de François Mitterrand ; abolition de la peine de mort' },
      { y:1992, zh:'公投通過《馬斯垂克條約》', en:'Referendum approves the Maastricht Treaty', fr:'Le référendum approuve le traité de Maastricht' },
      { y:2002, zh:'歐元紙幣與硬幣開始流通', en:'Euro notes and coins enter circulation', fr:'Mise en circulation des billets et pièces en euros' },
      { y:1973, zh:'第一次石油危機，輝煌三十年結束', en:'The first oil shock ends the Thirty Glorious Years', fr:'Le premier choc pétrolier met fin aux Trente Glorieuses' },
      { y:1975, zh:'《韋伊法》通過，墮胎合法化', en:'The Veil law legalises abortion', fr:'La loi Veil légalise l’IVG' },
      { y:2005, zh:'公投否決歐盟憲法條約', en:'Voters reject the European constitutional treaty', fr:'Le « non » l’emporte au référendum sur la Constitution européenne' },
      { y:2008, zh:'修憲強化國會權力；全球金融危機', en:'A constitutional reform strengthens parliament; the global financial crisis', fr:'Révision constitutionnelle renforçant le Parlement ; crise financière mondiale' },
      { y:2015, zh:'巴黎恐怖攻擊', en:'Terrorist attacks in Paris', fr:'Attentats de Paris' },
      { y:2017, zh:'三十九歲的馬克宏當選，成為最年輕的總統', en:'Macron is elected at thirty-nine, the youngest president', fr:'Emmanuel Macron est élu à trente-neuf ans, plus jeune président de la Vᵉ' },
      { y:2024, zh:'解散國會後出現三派僵持的懸峙國會；巴黎奧運', en:'A snap election produces a deadlocked parliament; the Paris Olympics', fr:'La dissolution produit une Assemblée sans majorité ; Jeux olympiques de Paris' },
    ],
    themes:{
      state:{ zh:'1962年起總統由人民直選，主導外交與國防。左右兩派曾多次「共治」，2017年馬克宏以中間路線打破傳統的左右格局。',
        en:'Since 1962 the president has been directly elected and leads on foreign policy and defence. Left and right have several times shared power in “cohabitation”, and in 2017 Emmanuel Macron’s centrist bid broke the old left-right pattern.',
        fr:'Depuis 1962, le président est élu au suffrage universel direct et domine politique étrangère et défense. Gauche et droite ont plusieurs fois cohabité, et en 2017 la candidature centriste d’Emmanuel Macron fait éclater le clivage traditionnel.' },
      faith:{ zh:'世俗主義延伸到公立學校的宗教標誌爭議，2004年立法禁止學生在校內配戴明顯的宗教標誌。伊斯蘭教已是第二大宗教，如何兼顧信仰自由與共和原則，仍是辯論焦點。',
        en:'Laïcité extended to disputes over religious symbols in state schools, and a 2004 law banned conspicuous religious signs there. Islam is now the second religion, and reconciling freedom of belief with republican principles remains a live debate.',
        fr:'La laïcité s’étend aux signes religieux à l’école publique, interdits lorsqu’ils sont ostensibles par la loi de 2004. L’islam est désormais la deuxième religion, et concilier liberté de conscience et principes républicains reste un débat vif.' },
      society:{ zh:'1970年代石油危機後，輝煌三十年結束，失業、郊區問題與退休制度改革成為長期議題。1975年墮胎合法化，2013年同性婚姻合法化，2024年墮胎自由寫入憲法。',
        en:'The Thirty Glorious Years ended with the oil shocks of the 1970s, leaving unemployment, the banlieues and pension reform as lasting issues. Abortion was legalised in 1975, same-sex marriage in 2013, and the freedom to have an abortion entered the constitution in 2024.',
        fr:'Les Trente Glorieuses s’achèvent avec les chocs pétroliers ; chômage, banlieues et réforme des retraites deviennent des questions durables. L’IVG est légalisée en 1975, le mariage pour tous en 2013, et la liberté de recourir à l’IVG entre dans la Constitution en 2024.' },
      culture:{ zh:'新浪潮電影，以及李維史陀、傅柯、德希達的結構主義與後結構主義思想影響全球。國家以「文化例外」政策保護本國電影與出版。',
        en:'New Wave cinema and the structuralist and post-structuralist thought of Lévi-Strauss, Foucault and Derrida reached a global audience. The state defends French film and publishing through the policy of the “cultural exception”.',
        fr:'La Nouvelle Vague et la pensée structuraliste et poststructuraliste de Lévi-Strauss, Foucault et Derrida rayonnent dans le monde. L’État protège cinéma et édition au nom de l’exception culturelle.' },
      world:{ zh:'法國擁有核武，1966年至2009年間退出北約的整合軍事指揮，同時是歐盟的核心推動者。它在非洲的軍事與貨幣影響力，近年明顯收縮。',
        en:'France is a nuclear power, stood outside NATO’s integrated command from 1966 to 2009, and remains a driving force of the European Union. Its military and monetary influence in Africa has shrunk markedly in recent years.',
        fr:'Puissance nucléaire, la France quitte le commandement intégré de l’OTAN de 1966 à 2009 et reste un moteur de l’Union européenne. Son influence militaire et monétaire en Afrique recule nettement ces dernières années.' },
    }
  },
  ]
},
{
  id:'uk', flag:'flag-gb', color:'#b8433f',
  name:{ zh:'英國', en:'United Kingdom', fr:'Royaume-Uni' },
  intro:{ zh:'英國其實是由英格蘭、蘇格蘭、威爾斯與北愛爾蘭組成的聯合王國。它的歷史一面是島嶼一再被羅馬人、維京人與諾曼人征服，再轉身向全世界擴張；另一面是權力一步步從國王手中轉到議會。這裡同樣用十一個時期與五條主題線索，閱讀這五千年。',
    en:'The United Kingdom is a union of England, Scotland, Wales and Northern Ireland. Its history is on one side the story of an island conquered again and again, by Romans, Vikings and Normans, that then turned outward to the whole world; on the other, the story of power passing step by step from the crown to Parliament. Here too, eleven periods and five thematic threads take you through five thousand years.',
    fr:'Le Royaume-Uni réunit l’Angleterre, l’Écosse, le pays de Galles et l’Irlande du Nord. Son histoire est d’un côté celle d’une île conquise tour à tour par les Romains, les Vikings et les Normands, qui se tourne ensuite vers le monde entier ; de l’autre, celle d’un pouvoir passé pas à pas de la couronne au Parlement. Ici aussi, onze périodes et cinq fils thématiques parcourent cinq mille ans.' },
  threads:{
    state:{ intro:{ zh:'從七國並立、諾曼王權到議會主權：看權力如何從國王手中轉到西敏的議會。',
      en:'From rival kingdoms and Norman kingship to parliamentary sovereignty: how power passed from the crown to Parliament at Westminster.',
      fr:'Des royaumes rivaux et de la royauté normande à la souveraineté parlementaire : comment le pouvoir est passé de la couronne au Parlement de Westminster.' } },
    faith:{ name:{ zh:'宗教與國教', en:'Religion & the Established Church', fr:'Religion et Église établie' },
      intro:{ zh:'國王自立教會，新教與天主教之爭塑造了王位繼承、政黨與愛爾蘭問題。',
        en:'A king founded his own Church, and the struggle between Protestant and Catholic shaped the succession, party politics and the Irish question.',
        fr:'Un roi fonde sa propre Église, et la lutte entre protestants et catholiques façonne la succession, les partis et la question irlandaise.' } },
    society:{ intro:{ zh:'從莊園與羊毛，到世界第一個工業國家，再到福利國家與倫敦金融城。',
      en:'From manors and wool to the world’s first industrial nation, then to the welfare state and the City of London.',
      fr:'Des domaines et de la laine à la première nation industrielle, puis à l’État-providence et à la City de Londres.' } },
    culture:{ intro:{ zh:'英語、莎士比亞、科學與議會傳統：一個島國如何把語言與制度帶到全世界。',
      en:'English, Shakespeare, science and parliamentary tradition: how an island carried its language and institutions round the world.',
      fr:'L’anglais, Shakespeare, la science et la tradition parlementaire : comment une île a diffusé sa langue et ses institutions dans le monde.' } },
    world:{ name:{ zh:'英國與世界', en:'Britain & the World', fr:'Le Royaume-Uni et le monde' },
      intro:{ zh:'從被羅馬、維京與諾曼人征服的島嶼，到日不落帝國，再到脫歐後重新尋找定位。',
        en:'From an island conquered by Romans, Vikings and Normans to an empire on which the sun never set, and a new search for a role after Brexit.',
        fr:'D’une île conquise par les Romains, les Vikings et les Normands à un empire sur lequel le soleil ne se couchait jamais, puis à la recherche d’un nouveau rôle après le Brexit.' } },
  },
  periods:[
  {
    id:'britannia', icon:'🪨', start:-3000, end:410, world:'roman',
    name:{ zh:'史前與羅馬不列顛', en:'Prehistoric and Roman Britain', fr:'La Bretagne préhistorique et romaine' },
    summary:{ zh:'在巨石陣的建造者之後，凱爾特部族在島上建立山堡與王國。西元 43 年羅馬入侵，把英格蘭與威爾斯納入帝國將近四百年，蘇格蘭則始終在羅馬的掌控之外。410 年羅馬軍團撤離，不列顛只能自求多福。',
      en:'After the builders of Stonehenge, Celtic peoples raised hillforts and kingdoms across the island. Rome invaded in AD 43 and held England and Wales for nearly four centuries, while Scotland stayed beyond its grasp. By 410 the legions were gone and Britain was left to fend for itself.',
      fr:'Après les bâtisseurs de Stonehenge, des peuples celtes élèvent oppida et royaumes dans l’île. Rome envahit en 43 apr. J.-C. et tient l’Angleterre et le pays de Galles près de quatre siècles, tandis que l’Écosse échappe à son emprise. En 410, les légions sont parties et la Bretagne est livrée à elle-même.' },
    events:[
      { y:-3000, c:true, zh:'巨石陣開始興建', en:'Building of Stonehenge begins', fr:'Début de la construction de Stonehenge' },
      { y:-55, zh:'凱撒首次渡海遠征不列顛', en:'Julius Caesar’s first expedition to Britain', fr:'Première expédition de César en Bretagne' },
      { y:43,  zh:'克勞狄烏斯派兵入侵，羅馬征服開始', en:'Claudius sends an army: the Roman conquest begins', fr:'Claude envoie une armée : début de la conquête romaine' },
      { y:60,  c:true, zh:'布狄卡起義，倫敦被焚', en:'Boudica’s revolt: London is burned', fr:'Révolte de Boadicée : Londres est incendiée' },
      { y:122, zh:'哈德良長城開始興建', en:'Construction of Hadrian’s Wall begins', fr:'Début de la construction du mur d’Hadrien' },
      { y:410, zh:'羅馬統治結束，不列顛須自行防衛', en:'Roman rule ends: Britain must see to its own defence', fr:'Fin de la domination romaine : la Bretagne doit assurer sa propre défense' },
    ],
    themes:{
      state:{ zh:'鐵器時代的不列顛由許多部族王國組成。羅馬把南部劃為行省，以倫底紐姆（倫敦）為中心，北方以哈德良長城為界，一度推進到安東尼長城。',
        en:'Iron Age Britain was a patchwork of tribal kingdoms. Rome made the south a province centred on Londinium and drew its northern frontier at Hadrian’s Wall, for a time pushing on to the Antonine Wall.',
        fr:'La Bretagne de l’âge du fer est une mosaïque de royaumes tribaux. Rome fait du sud une province centrée sur Londinium et fixe sa frontière nord au mur d’Hadrien, poussant un temps jusqu’au mur d’Antonin.' },
      faith:{ zh:'德魯伊主持凱爾特宗教，羅馬在 60 年左右攻入安格爾西島，摧毀德魯伊的據點。基督教在羅馬晚期傳入，314 年已有不列顛主教出席高盧的宗教會議。',
        en:'Druids led Celtic religion, and around 60 Rome stormed their stronghold on Anglesey. Christianity arrived under late Rome, and by 314 British bishops were attending a church council in Gaul.',
        fr:'Les druides dirigent la religion celtique ; vers 60, Rome prend d’assaut leur sanctuaire d’Anglesey. Le christianisme arrive à la fin de l’époque romaine, et dès 314 des évêques bretons siègent à un concile en Gaule.' },
      society:{ zh:'羅馬帶來道路、城鎮、別墅莊園與浴場，倫敦、約克、巴斯因此興起。不列顛出口錫、鉛、羊毛與穀物，鄉村大多仍維持原本的部族生活。',
        en:'Rome brought roads, towns, villa estates and baths, and London, York and Bath grew up. Britain exported tin, lead, wool and grain, while much of the countryside kept its tribal ways.',
        fr:'Rome apporte routes, villes, villae et thermes ; Londres, York et Bath se développent. La Bretagne exporte étain, plomb, laine et céréales, tandis qu’une grande partie des campagnes garde ses usages tribaux.' },
      culture:{ zh:'凱爾特語在鄉間延續下來，是今日威爾斯語的祖先。拉丁語只在城市與軍營通行，沒有像在高盧那樣取代本地語言。',
        en:'Celtic speech survived in the countryside and is the ancestor of Welsh. Latin was used in towns and forts but never replaced the local language as it did in Gaul.',
        fr:'La langue celtique se maintient dans les campagnes et donne le gallois. Le latin, parlé dans les villes et les camps, ne remplace pas la langue locale comme en Gaule.' },
      world:{ zh:'不列顛是羅馬帝國最西北的邊陲，駐軍一度占帝國總兵力的十分之一左右。三世紀起，撒克遜海盜與北方的皮克特人不斷侵擾海岸與邊界。',
        en:'Britain was Rome’s north-western edge and at times held around a tenth of the empire’s army. From the third century Saxon raiders and the Picts of the north harried its coasts and frontier.',
        fr:'La Bretagne est la marche nord-ouest de l’Empire et abrite parfois près d’un dixième de son armée. Dès le IIIᵉ siècle, pirates saxons et Pictes du nord harcèlent côtes et frontière.' },
    }
  },
  {
    id:'anglosaxon', icon:'🗡️', start:410, end:1066, world:'medieval',
    name:{ zh:'盎格魯撒克遜與維京', en:'Anglo-Saxons and Vikings', fr:'Anglo-Saxons et Vikings' },
    summary:{ zh:'盎格魯人、撒克遜人與朱特人渡海定居，建立數個王國，原本的不列顛人被推往威爾斯與康瓦耳。維京人入侵時，威塞克斯的阿佛烈大帝領導抵抗，他的孫子艾塞斯坦成為第一位統治全英格蘭的國王。1066 年，諾曼第公爵威廉在哈斯丁擊敗哈洛德二世。',
      en:'Angles, Saxons and Jutes crossed the sea and founded a cluster of kingdoms, pushing the Britons west into Wales and Cornwall. When the Vikings came, Alfred the Great of Wessex led the resistance, and his grandson Æthelstan became the first king of all England. In 1066 Duke William of Normandy defeated Harold II at Hastings.',
      fr:'Angles, Saxons et Jutes traversent la mer et fondent plusieurs royaumes, repoussant les Bretons vers le pays de Galles et la Cornouailles. Face aux Vikings, Alfred le Grand de Wessex mène la résistance, et son petit-fils Æthelstan devient le premier roi de toute l’Angleterre. En 1066, le duc Guillaume de Normandie bat Harold II à Hastings.' },
    events:[
      { y:597,  zh:'奧古斯丁抵達坎特伯里，向肯特王國傳教', en:'Augustine reaches Canterbury to convert Kent', fr:'Augustin arrive à Cantorbéry pour évangéliser le Kent' },
      { y:793,  zh:'維京人劫掠林迪斯法恩修道院', en:'Vikings raid the monastery of Lindisfarne', fr:'Les Vikings pillent le monastère de Lindisfarne' },
      { y:878,  zh:'阿佛烈在埃丁頓擊敗維京大軍', en:'Alfred defeats the Viking army at Edington', fr:'Alfred bat l’armée viking à Edington' },
      { y:927,  zh:'艾塞斯坦統一英格蘭', en:'Æthelstan unites England', fr:'Æthelstan unifie l’Angleterre' },
      { y:1016, zh:'丹麥的克努特成為英格蘭國王', en:'Cnut of Denmark becomes king of England', fr:'Le Danois Cnut devient roi d’Angleterre' },
      { y:1066, zh:'哈斯丁之戰，諾曼人征服英格蘭', en:'Battle of Hastings: the Norman Conquest', fr:'Bataille d’Hastings : la conquête normande' },
    ],
    themes:{
      state:{ zh:'諾森布里亞、麥西亞、威塞克斯等王國彼此爭霸，最後由威塞克斯統一英格蘭。國王與「賢人會議」共同議事，全國劃分為郡，郡制沿用至今。北方則在 843 年前後由肯尼思·麥克亞爾平合併為蘇格蘭王國。',
        en:'Rival kingdoms such as Northumbria, Mercia and Wessex fought for supremacy until Wessex united England. Kings ruled with a council of wise men, the witan, and divided the land into shires that still exist. In the north, around 843, Kenneth MacAlpin joined its peoples into a single Scottish kingdom.',
        fr:'Des royaumes rivaux, Northumbrie, Mercie, Wessex, se disputent la suprématie jusqu’à ce que le Wessex unifie l’Angleterre. Les rois gouvernent avec un conseil des sages, le witan, et découpent le pays en comtés qui existent toujours. Au nord, vers 843, Kenneth MacAlpin réunit les peuples en un seul royaume d’Écosse.' },
      faith:{ zh:'盎格魯撒克遜人原本信奉日耳曼諸神，597 年起由羅馬與愛爾蘭兩路傳教士改宗。664 年的惠特比會議決定採用羅馬的復活節算法，英格蘭教會從此向羅馬看齊。',
        en:'The Anglo-Saxons worshipped Germanic gods until missionaries from Rome and Ireland converted them from 597. At the Synod of Whitby in 664 the English church chose the Roman date for Easter and turned towards Rome.',
        fr:'Les Anglo-Saxons vénèrent les dieux germaniques jusqu’à leur conversion, à partir de 597, par des missionnaires venus de Rome et d’Irlande. Au synode de Whitby, en 664, l’Église anglaise adopte la date romaine de Pâques et se tourne vers Rome.' },
      society:{ zh:'羅馬城鎮多半荒廢，人們住在木造村落，以農耕為生。阿佛烈興建稱為「堡」的設防城鎮；維京人控制的「丹麥法區」則帶來新的地名、法律與貿易網路。',
        en:'Most Roman towns fell into ruin and people lived by farming in timber villages. Alfred built fortified towns called burhs, and the Viking-ruled Danelaw brought new place names, laws and trading links.',
        fr:'La plupart des villes romaines tombent en ruine et l’on vit de l’agriculture dans des villages de bois. Alfred fonde des bourgs fortifiés, les burhs, et le Danelaw sous domination viking apporte noms de lieux, lois et réseaux commerciaux nouveaux.' },
      culture:{ zh:'古英語在這個時期成形，史詩《貝奧武夫》與比德的《英吉利教會史》都出自這幾個世紀。阿佛烈下令把拉丁文經典譯成英語，並開始編寫《盎格魯撒克遜編年史》。',
        en:'Old English took shape; the epic Beowulf and Bede’s Ecclesiastical History of the English People date from these centuries. Alfred had Latin classics translated into English and began the Anglo-Saxon Chronicle.',
        fr:'Le vieil anglais prend forme ; l’épopée de Beowulf et l’Histoire ecclésiastique du peuple anglais de Bède datent de ces siècles. Alfred fait traduire des classiques latins en anglais et lance la Chronique anglo-saxonne.' },
      world:{ zh:'不列顛被捲入北海世界：維京人從斯堪地那維亞而來，十一世紀初的克努特一度把英格蘭、丹麥與挪威合為一個北海帝國。',
        en:'Britain was drawn into the North Sea world: the Vikings came from Scandinavia, and in the early eleventh century Cnut briefly joined England, Denmark and Norway in a North Sea empire.',
        fr:'La Bretagne est entraînée dans le monde de la mer du Nord : les Vikings viennent de Scandinavie et, au début du XIᵉ siècle, Cnut réunit un temps l’Angleterre, le Danemark et la Norvège en un empire de la mer du Nord.' },
    }
  },
  {
    id:'norman', icon:'🏰', start:1066, end:1216, world:'medieval',
    name:{ zh:'諾曼與安茹王朝', en:'Normans and Angevins', fr:'Normands et Angevins' },
    summary:{ zh:'征服者威廉以城堡與封建制度控制英格蘭：貴族講法語，教會用拉丁語，百姓說英語。亨利二世開創金雀花王朝，領地從蘇格蘭邊境延伸到庇里牛斯山。約翰王失去諾曼第，又被貴族逼著在 1215 年接受《大憲章》。',
      en:'William the Conqueror held England down with castles and feudal lordship: the nobles spoke French, the Church Latin and the people English. Henry II founded the Plantagenet line, ruling from the Scottish border to the Pyrenees. King John lost Normandy and in 1215 was forced by his barons to seal Magna Carta.',
      fr:'Guillaume le Conquérant tient l’Angleterre par les châteaux et la féodalité : la noblesse parle français, l’Église latin et le peuple anglais. Henri II fonde la dynastie Plantagenêt, qui règne de la frontière écossaise aux Pyrénées. Jean sans Terre perd la Normandie et doit, en 1215, sceller la Grande Charte sous la pression de ses barons.' },
    events:[
      { y:1066, zh:'威廉在聖誕節於西敏寺加冕', en:'William is crowned at Westminster Abbey on Christmas Day', fr:'Guillaume est couronné à Westminster le jour de Noël' },
      { y:1086, zh:'編成《末日審判書》，普查全國土地', en:'The Domesday Book surveys the land of England', fr:'Le Domesday Book recense les terres d’Angleterre' },
      { y:1154, zh:'亨利二世即位，金雀花王朝開始', en:'Henry II becomes king: the Plantagenet era begins', fr:'Avènement d’Henri II : début des Plantagenêts' },
      { y:1170, zh:'坎特伯里大主教貝克特在大教堂內遇刺', en:'Archbishop Thomas Becket is murdered in Canterbury Cathedral', fr:'L’archevêque Thomas Becket est assassiné dans la cathédrale de Cantorbéry' },
      { y:1204, zh:'約翰王失去諾曼第', en:'King John loses Normandy', fr:'Jean sans Terre perd la Normandie' },
      { y:1215, zh:'約翰王在蘭尼米德接受《大憲章》', en:'King John seals Magna Carta at Runnymede', fr:'Jean sans Terre scelle la Grande Charte à Runnymede' },
    ],
    themes:{
      state:{ zh:'威廉把土地分給追隨他的諾曼貴族，換取軍事效忠，並以《末日審判書》掌握全國財產。亨利二世派法官巡迴各地、採用陪審制度，奠定了普通法的基礎。',
        en:'William granted land to his Norman followers in return for military service and recorded the kingdom’s wealth in the Domesday Book. Henry II sent judges on circuit and used juries, laying the foundations of the common law.',
        fr:'Guillaume distribue les terres à ses compagnons normands en échange du service militaire et recense la richesse du royaume dans le Domesday Book. Henri II envoie des juges itinérants et recourt aux jurys, posant les bases de la common law.' },
      faith:{ zh:'諾曼人重建大教堂與修道院，教會勢力大增。亨利二世想讓犯罪的教士接受王室法庭審判，與大主教貝克特決裂；貝克特遇刺後，成為歐洲最受朝拜的聖人之一。',
        en:'The Normans rebuilt cathedrals and monasteries and the Church grew powerful. Henry II’s attempt to try criminous clerks in royal courts led to his quarrel with Archbishop Becket, whose murder made him one of Europe’s most venerated saints.',
        fr:'Les Normands rebâtissent cathédrales et abbayes, et l’Église gagne en puissance. La volonté d’Henri II de juger les clercs criminels devant ses tribunaux le brouille avec l’archevêque Becket, dont l’assassinat fait l’un des saints les plus vénérés d’Europe.' },
      society:{ zh:'莊園制度把大多數農民綁在領主的土地上。羊毛出口到法蘭德斯的紡織城市，成為英格蘭最重要的財富來源。',
        en:'The manorial system tied most peasants to their lord’s land. Wool exported to the cloth towns of Flanders became England’s main source of wealth.',
        fr:'Le régime seigneurial attache la plupart des paysans à la terre de leur seigneur. La laine, exportée vers les villes drapières de Flandre, devient la principale richesse de l’Angleterre.' },
      culture:{ zh:'宮廷與法庭使用諾曼法語，英語因此吸收了大量法語詞彙，例如 beef、court、justice。十二世紀末，牛津已經以大學的形式授課。',
        en:'Court and law spoke Norman French, and English absorbed a flood of French words such as beef, court and justice. By the late twelfth century Oxford was teaching as a university.',
        fr:'La cour et la justice parlent le français normand, et l’anglais absorbe quantité de mots français comme beef, court ou justice. Dès la fin du XIIᵉ siècle, Oxford enseigne comme une université.' },
      world:{ zh:'英格蘭國王同時是法國的諾曼第公爵與安茹伯爵，安茹帝國的大半土地在法國境內，英法兩國王室數百年的糾葛由此開始。理查一世參加了第三次十字軍東征。',
        en:'England’s kings were also dukes of Normandy and counts of Anjou, and most of the Angevin empire lay in France, the root of centuries of Anglo-French entanglement. Richard I fought in the Third Crusade.',
        fr:'Les rois d’Angleterre sont aussi ducs de Normandie et comtes d’Anjou, et l’essentiel de l’empire angevin se trouve en France, origine de siècles d’imbrication franco-anglaise. Richard Cœur de Lion participe à la troisième croisade.' },
    }
  },
  {
    id:'plantagenet', icon:'⚔️', start:1216, end:1485, world:'medieval',
    name:{ zh:'金雀花晚期與玫瑰戰爭', en:'Later Plantagenets and the Wars of the Roses', fr:'Les derniers Plantagenêts et la guerre des Deux-Roses' },
    summary:{ zh:'國王需要錢打仗，只好召集貴族、騎士與市民開會，議會由此成形。愛德華一世征服威爾斯，卻在蘇格蘭受挫；接著是百年戰爭與黑死病。最後蘭開斯特與約克兩大家族爭奪王位，三十年的玫瑰戰爭以亨利·都鐸在博斯沃思獲勝告終。',
      en:'Kings needed money for war and summoned lords, knights and townsmen to grant it, and Parliament took shape. Edward I conquered Wales but failed in Scotland; the Hundred Years’ War and the Black Death followed. At the end the houses of Lancaster and York fought for the crown, and thirty years of the Wars of the Roses ended with Henry Tudor’s victory at Bosworth.',
      fr:'Les rois ont besoin d’argent pour la guerre et convoquent seigneurs, chevaliers et bourgeois pour l’accorder : le Parlement prend forme. Édouard Iᵉʳ conquiert le pays de Galles mais échoue en Écosse ; viennent la guerre de Cent Ans et la peste noire. Enfin les maisons de Lancastre et d’York se disputent la couronne, et trente ans de guerre des Deux-Roses s’achèvent par la victoire d’Henri Tudor à Bosworth.' },
    events:[
      { y:1265, zh:'西蒙·德·孟福爾召集包含市民代表的議會', en:'Simon de Montfort’s parliament includes townsmen', fr:'Le parlement de Simon de Montfort inclut des bourgeois' },
      { y:1284, zh:'《羅德蘭法令》把威爾斯納入英格蘭王室統治', en:'The Statute of Rhuddlan places Wales under the English crown', fr:'Le statut de Rhuddlan place le pays de Galles sous la couronne anglaise' },
      { y:1314, zh:'班諾克本之戰，蘇格蘭大敗英格蘭', en:'Battle of Bannockburn: Scotland routs England', fr:'Bataille de Bannockburn : l’Écosse écrase l’Angleterre' },
      { y:1337, zh:'百年戰爭爆發', en:'The Hundred Years’ War begins', fr:'Début de la guerre de Cent Ans' },
      { y:1348, zh:'黑死病傳入英格蘭', en:'The Black Death reaches England', fr:'La peste noire atteint l’Angleterre' },
      { y:1381, zh:'農民起義，起義者攻入倫敦', en:'The Peasants’ Revolt: rebels enter London', fr:'Révolte des paysans : les insurgés entrent dans Londres' },
      { y:1415, zh:'阿金庫爾戰役，英軍長弓手大勝', en:'Battle of Agincourt: triumph of the English longbowmen', fr:'Bataille d’Azincourt : triomphe des archers anglais' },
      { y:1455, zh:'玫瑰戰爭開始', en:'The Wars of the Roses begin', fr:'Début de la guerre des Deux-Roses' },
      { y:1485, zh:'博斯沃思之戰，理查三世戰死', en:'Battle of Bosworth: Richard III is killed', fr:'Bataille de Bosworth : Richard III est tué' },
    ],
    themes:{
      state:{ zh:'1295 年愛德華一世的「模範議會」確立了貴族、教士與各郡各城代表一同開會的模式，十四世紀再分成上議院與下議院。國王徵稅必須取得議會同意，成為英國政治的長期規則。',
        en:'Edward I’s “Model Parliament” of 1295 set the pattern of lords, clergy and representatives of shires and towns meeting together, and in the fourteenth century it split into Lords and Commons. Taxes needed Parliament’s consent, a rule that would shape English politics for good.',
        fr:'Le « Parlement modèle » d’Édouard Iᵉʳ, en 1295, fixe le principe d’une réunion des seigneurs, du clergé et des représentants des comtés et des villes ; au XIVᵉ siècle, il se divise en Lords et Communes. L’impôt exige le consentement du Parlement, règle durable de la vie politique anglaise.' },
      faith:{ zh:'牛津學者威克里夫批評教會的財富與權威，他的追隨者「羅拉德派」把聖經譯成英文。他們遭到教會打壓，常被視為宗教改革的先聲。',
        en:'The Oxford scholar John Wycliffe attacked the Church’s wealth and authority, and his followers, the Lollards, put the Bible into English. They were suppressed, but are often seen as forerunners of the Reformation.',
        fr:'Le théologien d’Oxford John Wycliffe dénonce la richesse et l’autorité de l’Église ; ses disciples, les lollards, traduisent la Bible en anglais. Réprimés, ils sont souvent vus comme des précurseurs de la Réforme.' },
      society:{ zh:'黑死病奪走三分之一到一半的人口，勞力短缺讓農民要求更高的工資，1381 年人頭稅引爆農民起義。此後農奴制逐漸瓦解，羊毛與毛織品貿易持續繁榮。',
        en:'The Black Death killed between a third and a half of the population. Labour grew scarce and peasants demanded higher wages, and a poll tax sparked the revolt of 1381. Serfdom slowly withered away while the wool and cloth trades thrived.',
        fr:'La peste noire tue entre un tiers et la moitié de la population. La main-d’œuvre se raréfie, les paysans réclament de meilleurs salaires, et une capitation déclenche la révolte de 1381. Le servage s’éteint peu à peu tandis que prospèrent laine et draperie.' },
      culture:{ zh:'英語重新成為法庭與議會的語言。喬叟用英語寫成《坎特伯里故事集》，1476 年卡克斯頓在西敏設立英格蘭第一台印刷機。',
        en:'English returned as the language of the law courts and Parliament. Chaucer wrote The Canterbury Tales in English, and in 1476 William Caxton set up England’s first printing press at Westminster.',
        fr:'L’anglais redevient la langue des tribunaux et du Parlement. Chaucer écrit les Contes de Canterbury en anglais, et en 1476 William Caxton installe la première presse d’Angleterre à Westminster.' },
      world:{ zh:'英王以法國王位繼承人自居，在百年戰爭中贏得克雷西與阿金庫爾等大勝，最後卻幾乎失去所有法國領土，只剩加萊。北方的蘇格蘭則與法國維持「古老同盟」。',
        en:'English kings claimed the French throne and won great victories at Crécy and Agincourt in the Hundred Years’ War, yet ended by losing almost all their French lands except Calais. Scotland, to the north, kept its “Auld Alliance” with France.',
        fr:'Les rois d’Angleterre revendiquent le trône de France et remportent Crécy et Azincourt pendant la guerre de Cent Ans, mais finissent par perdre presque toutes leurs terres françaises, sauf Calais. Au nord, l’Écosse maintient l’« Auld Alliance » avec la France.' },
    }
  },
  {
    id:'tudor', icon:'🌹', start:1485, end:1603, world:'reformation',
    name:{ zh:'都鐸王朝', en:'The Tudors', fr:'Les Tudors' },
    summary:{ zh:'亨利七世結束內戰，重建王室財政。亨利八世為了離婚與羅馬教廷決裂，自任英格蘭教會最高領袖，並解散修道院。經過愛德華六世與瑪麗一世在新舊教之間來回擺盪，伊莉莎白一世確立了英格蘭國教，擊退西班牙無敵艦隊，開啟英格蘭的海上時代。',
      en:'Henry VII ended the civil wars and rebuilt royal finances. Henry VIII broke with Rome to end his marriage, made himself supreme head of the Church of England and dissolved the monasteries. After Edward VI and Mary I swung the country between Protestant and Catholic, Elizabeth I settled the Church of England, beat off the Spanish Armada and opened England’s age of the sea.',
      fr:'Henri VII met fin aux guerres civiles et restaure les finances royales. Henri VIII rompt avec Rome pour mettre fin à son mariage, se proclame chef suprême de l’Église d’Angleterre et dissout les monastères. Après les revirements d’Édouard VI et de Marie Iʳᵉ entre protestantisme et catholicisme, Élisabeth Iʳᵉ fixe l’Église anglicane, repousse l’Invincible Armada et ouvre l’âge maritime de l’Angleterre.' },
    events:[
      { y:1534, zh:'《至尊法案》：國王成為英格蘭教會最高領袖', en:'Act of Supremacy: the king becomes head of the Church of England', fr:'Acte de suprématie : le roi devient chef de l’Église d’Angleterre' },
      { y:1536, zh:'開始解散修道院；威爾斯在法律上併入英格蘭', en:'The dissolution of the monasteries begins; Wales is joined to England in law', fr:'Début de la dissolution des monastères ; le pays de Galles est uni juridiquement à l’Angleterre' },
      { y:1549, zh:'第一部英文《公禱書》頒行', en:'The first English Book of Common Prayer', fr:'Premier Book of Common Prayer en anglais' },
      { y:1555, zh:'瑪麗一世開始燒死新教徒', en:'Mary I begins burning Protestants', fr:'Marie Iʳᵉ commence à faire brûler des protestants' },
      { y:1559, zh:'伊莉莎白宗教協議', en:'The Elizabethan religious settlement', fr:'Le compromis religieux élisabéthain' },
      { y:1587, zh:'蘇格蘭女王瑪麗被處決', en:'Mary, Queen of Scots, is executed', fr:'Exécution de Marie Stuart' },
      { y:1588, zh:'擊退西班牙無敵艦隊', en:'Defeat of the Spanish Armada', fr:'Défaite de l’Invincible Armada' },
      { y:1600, zh:'東印度公司成立', en:'The East India Company is chartered', fr:'Fondation de la Compagnie des Indes orientales' },
    ],
    themes:{
      state:{ zh:'都鐸君主透過樞密院與議會統治。亨利八世的宗教改革全靠議會立法完成，反而提高了議會的地位。1536 年與 1543 年的法案把威爾斯併入英格蘭的郡制與法律。',
        en:'The Tudors governed through the Privy Council and Parliament, and because Henry VIII’s Reformation was carried out by Acts of Parliament, it raised Parliament’s standing. Acts of 1536 and 1543 brought Wales into England’s shires and law.',
        fr:'Les Tudors gouvernent par le Conseil privé et le Parlement ; comme la Réforme d’Henri VIII passe par des lois votées au Parlement, elle renforce son autorité. Les lois de 1536 et 1543 intègrent le pays de Galles aux comtés et au droit anglais.' },
      faith:{ zh:'英格蘭在三十年內四度改變國教。伊莉莎白採取折衷路線：教義偏向新教，主教制與部分禮儀保留天主教的形式，這就是英格蘭國教會（聖公會）。蘇格蘭則在諾克斯帶領下走向長老會。',
        en:'England changed its official religion four times in thirty years. Elizabeth chose a middle way, Protestant in doctrine but Catholic in its bishops and much of its ritual: the Church of England. Scotland, led by John Knox, went Presbyterian.',
        fr:'L’Angleterre change quatre fois de religion officielle en trente ans. Élisabeth choisit une voie moyenne, protestante par la doctrine mais catholique par l’épiscopat et une partie du rite : l’Église d’Angleterre. L’Écosse, sous John Knox, devient presbytérienne.' },
      society:{ zh:'修道院的土地被賣給鄉紳，造就一批新的地主階級。圈地養羊讓許多農民失去土地，1601 年的《濟貧法》首次規定由各教區負責救濟窮人。',
        en:'Monastic lands were sold to the gentry, creating a new landed class. Enclosure for sheep pushed many peasants off the land, and the Poor Law of 1601 made each parish responsible for its poor.',
        fr:'Les terres monastiques sont vendues à la gentry, qui forme une nouvelle classe de propriétaires. Les enclosures pour l’élevage ovin chassent de nombreux paysans, et la loi sur les pauvres de 1601 charge chaque paroisse de secourir ses indigents.' },
      culture:{ zh:'伊莉莎白時代是英國文學的黃金時期：莎士比亞與馬洛的戲劇在環球劇場等公共劇院上演，史賓賽寫下《仙后》。',
        en:'The Elizabethan age was a golden age of English letters: plays by Shakespeare and Marlowe filled public theatres such as the Globe, and Spenser wrote The Faerie Queene.',
        fr:'L’époque élisabéthaine est un âge d’or des lettres anglaises : les pièces de Shakespeare et de Marlowe remplissent des théâtres publics comme le Globe, et Spenser écrit La Reine des fées.' },
      world:{ zh:'英格蘭從歐陸的小角色轉向海洋：德瑞克環球航行並劫掠西班牙船隻，1588 年擊退無敵艦隊。1600 年成立的東印度公司，日後成為統治印度的工具。',
        en:'England turned from minor continental player to seafaring power: Drake sailed round the world raiding Spanish ships, and the Armada was beaten in 1588. The East India Company, founded in 1600, would later become the instrument of rule in India.',
        fr:'D’acteur continental modeste, l’Angleterre devient une puissance maritime : Drake fait le tour du monde en pillant les navires espagnols, et l’Armada est repoussée en 1588. La Compagnie des Indes orientales, fondée en 1600, deviendra l’instrument de la domination sur l’Inde.' },
    }
  },
  {
    id:'stuart', icon:'⚖️', start:1603, end:1688, world:'reformation',
    name:{ zh:'斯圖亞特王朝與內戰', en:'The Stuarts and the Civil War', fr:'Les Stuarts et la guerre civile' },
    summary:{ zh:'蘇格蘭國王詹姆士六世繼承英格蘭王位，兩國從此共戴一君。查理一世與議會為了稅收與宗教衝突，1642 年爆發內戰；1649 年國王被處死，英格蘭短暫成為由克倫威爾主導的共和國。1660 年王政復辟，但國王與議會之間的權力之爭並未結束。',
      en:'James VI of Scotland inherited the English crown, and the two kingdoms came to share one king. Charles I clashed with Parliament over taxes and religion, and civil war broke out in 1642; in 1649 the king was executed and England briefly became a republic dominated by Oliver Cromwell. The monarchy was restored in 1660, but the struggle between king and Parliament went on.',
      fr:'Jacques VI d’Écosse hérite de la couronne d’Angleterre : les deux royaumes partagent désormais un même roi. Charles Iᵉʳ s’oppose au Parlement sur l’impôt et la religion, et la guerre civile éclate en 1642 ; en 1649, le roi est exécuté et l’Angleterre devient brièvement une république dominée par Oliver Cromwell. La monarchie est restaurée en 1660, mais la lutte entre roi et Parlement continue.' },
    events:[
      { y:1603, zh:'王冠聯合：英格蘭與蘇格蘭共戴一君', en:'Union of the Crowns: England and Scotland share a king', fr:'Union des couronnes : l’Angleterre et l’Écosse partagent un roi' },
      { y:1605, zh:'火藥陰謀，企圖炸毀議會', en:'The Gunpowder Plot to blow up Parliament', fr:'La Conspiration des poudres contre le Parlement' },
      { y:1611, zh:'欽定版聖經出版', en:'The King James Bible is published', fr:'Publication de la Bible du roi Jacques' },
      { y:1620, zh:'五月花號載著清教徒前往北美', en:'The Mayflower carries the Pilgrims to America', fr:'Le Mayflower emmène les Pères pèlerins en Amérique' },
      { y:1642, zh:'內戰爆發', en:'Civil war breaks out', fr:'Début de la guerre civile' },
      { y:1649, zh:'查理一世被處死，英格蘭成為共和國', en:'Charles I is executed; England becomes a republic', fr:'Exécution de Charles Iᵉʳ ; l’Angleterre devient une république' },
      { y:1653, zh:'克倫威爾就任護國公', en:'Cromwell becomes Lord Protector', fr:'Cromwell devient Lord Protecteur' },
      { y:1660, zh:'王政復辟', en:'The Restoration', fr:'La Restauration' },
      { y:1666, zh:'倫敦大火', en:'The Great Fire of London', fr:'Le Grand Incendie de Londres' },
    ],
    themes:{
      state:{ zh:'斯圖亞特國王相信君權神授，與議會在徵稅權上衝突。內戰後英格蘭經歷了唯一一次的共和，但軍事統治不得人心；復辟後議會分成托利與輝格兩派，成為政黨的起源。',
        en:'The Stuart kings believed in divine right and clashed with Parliament over the power to tax. After the Civil War England had its only experiment as a republic, but military rule proved unpopular; after the Restoration, Parliament divided into Tories and Whigs, the origin of party politics.',
        fr:'Les rois Stuarts croient au droit divin et s’opposent au Parlement sur le droit de lever l’impôt. Après la guerre civile, l’Angleterre connaît sa seule expérience républicaine, mais le régime militaire est impopulaire ; après la Restauration, le Parlement se divise en tories et whigs, origine des partis.' },
      faith:{ zh:'清教徒希望進一步「淨化」國教，查理一世與大主教勞德卻推行講究儀式的禮拜，這場衝突是內戰的導火線之一。共和時期清教徒禁止聖誕節慶祝並關閉劇場；復辟後國教恢復，不從國教者受到限制。',
        en:'Puritans wanted to “purify” the Church further, while Charles I and Archbishop Laud pushed elaborate ritual, a clash that helped spark the Civil War. Under the republic Puritans banned Christmas festivities and closed the theatres. The Restoration brought the established Church back and put limits on Dissenters.',
        fr:'Les puritains veulent « purifier » davantage l’Église, tandis que Charles Iᵉʳ et l’archevêque Laud imposent un rituel solennel : ce conflit contribue à la guerre civile. Sous la république, les puritains interdisent les réjouissances de Noël et ferment les théâtres. La Restauration rétablit l’Église officielle et restreint les dissidents.' },
      society:{ zh:'倫敦快速成長為歐洲最大的城市之一。1665 年大瘟疫與 1666 年大火重創倫敦，重建時改用磚石，聖保羅大教堂由雷恩重新設計。',
        en:'London grew into one of Europe’s largest cities. The Great Plague of 1665 and the Great Fire of 1666 devastated it, and it was rebuilt in brick and stone, with a new St Paul’s Cathedral by Christopher Wren.',
        fr:'Londres devient l’une des plus grandes villes d’Europe. La Grande Peste de 1665 et le Grand Incendie de 1666 la ravagent ; elle est rebâtie en brique et en pierre, avec une nouvelle cathédrale Saint-Paul de Christopher Wren.' },
      culture:{ zh:'欽定版聖經塑造了英語的節奏。霍布斯在內戰後寫下《利維坦》，彌爾頓寫出《失樂園》；1660 年成立的皇家學會，則是牛頓等人推動科學革命的舞台。',
        en:'The King James Bible shaped the rhythm of English. After the Civil War Hobbes wrote Leviathan and Milton Paradise Lost, and the Royal Society, founded in 1660, became the home of Newton and the Scientific Revolution.',
        fr:'La Bible du roi Jacques façonne le rythme de la langue anglaise. Après la guerre civile, Hobbes écrit le Léviathan et Milton Le Paradis perdu ; la Royal Society, fondée en 1660, devient le foyer de Newton et de la révolution scientifique.' },
      world:{ zh:'英國人在北美的維吉尼亞與新英格蘭建立殖民地，並在加勒比海種植甘蔗。英格蘭與荷蘭三度爆發海戰，1664 年奪下新阿姆斯特丹，改名紐約。',
        en:'English settlers founded colonies in Virginia and New England and planted sugar in the Caribbean. Three naval wars were fought with the Dutch, and in 1664 New Amsterdam was taken and renamed New York.',
        fr:'Des colons anglais fondent la Virginie et la Nouvelle-Angleterre et plantent la canne à sucre aux Antilles. Trois guerres navales sont livrées contre les Provinces-Unies, et en 1664 la Nouvelle-Amsterdam, prise, devient New York.' },
    }
  },
  {
    id:'georgian', icon:'🏛️', start:1688, end:1815, world:'enlightenment_revolution',
    name:{ zh:'光榮革命與大不列顛', en:'The Glorious Revolution and Great Britain', fr:'La Glorieuse Révolution et la Grande-Bretagne' },
    summary:{ zh:'1688 年議會迎立威廉與瑪麗，確立議會高於國王的原則。1707 年英格蘭與蘇格蘭合併為大不列顛王國，首相與內閣逐漸成為真正的權力中心。英國贏得海上霸權，卻失去北美十三州；十八世紀後半，工業革命在這裡展開。',
      en:'In 1688 Parliament invited William and Mary to take the throne, establishing that Parliament stood above the king. In 1707 England and Scotland merged into the Kingdom of Great Britain, and the prime minister and cabinet gradually became the real centre of power. Britain won mastery of the seas but lost the thirteen American colonies, and in the later eighteenth century it became the birthplace of the Industrial Revolution.',
      fr:'En 1688, le Parlement appelle Guillaume et Marie au trône et affirme sa primauté sur le roi. En 1707, l’Angleterre et l’Écosse s’unissent en royaume de Grande-Bretagne, et le Premier ministre et le cabinet deviennent peu à peu le vrai centre du pouvoir. La Grande-Bretagne conquiert la maîtrise des mers mais perd les treize colonies américaines, et devient dans la seconde moitié du XVIIIᵉ siècle le berceau de la révolution industrielle.' },
    events:[
      { y:1688, zh:'光榮革命，詹姆士二世出逃', en:'The Glorious Revolution: James II flees', fr:'Glorieuse Révolution : Jacques II s’enfuit' },
      { y:1689, zh:'《權利法案》', en:'The Bill of Rights', fr:'Le Bill of Rights' },
      { y:1694, zh:'英格蘭銀行成立', en:'The Bank of England is founded', fr:'Fondation de la Banque d’Angleterre' },
      { y:1707, zh:'《聯合法案》，大不列顛王國成立', en:'The Acts of Union create the Kingdom of Great Britain', fr:'Les Actes d’Union créent le royaume de Grande-Bretagne' },
      { y:1721, zh:'沃波爾成為實質上的第一任首相', en:'Walpole becomes in effect the first prime minister', fr:'Walpole devient de fait le premier Premier ministre' },
      { y:1746, zh:'卡洛登戰役，詹姆士黨最後一次起事失敗', en:'Culloden: the last Jacobite rising is crushed', fr:'Culloden : écrasement du dernier soulèvement jacobite' },
      { y:1763, zh:'七年戰爭結束，英國取得加拿大', en:'The Seven Years’ War ends; Britain gains Canada', fr:'Fin de la guerre de Sept Ans : la Grande-Bretagne obtient le Canada' },
      { y:1776, zh:'北美殖民地宣布獨立', en:'The American colonies declare independence', fr:'Les colonies américaines déclarent leur indépendance' },
      { y:1801, zh:'大不列顛與愛爾蘭聯合王國成立', en:'The United Kingdom of Great Britain and Ireland is formed', fr:'Création du Royaume-Uni de Grande-Bretagne et d’Irlande' },
      { y:1805, zh:'特拉法加海戰，納爾遜在勝利中戰死', en:'Trafalgar: Nelson dies in victory', fr:'Trafalgar : Nelson meurt dans la victoire' },
      { y:1815, zh:'滑鐵盧戰役', en:'The Battle of Waterloo', fr:'La bataille de Waterloo' },
    ],
    themes:{
      state:{ zh:'《權利法案》規定國王不得未經議會同意徵稅或維持常備軍；1701 年的《王位繼承法》排除天主教徒繼位，德國的漢諾威家族因此入主。國王漸漸退居幕後，由掌握下議院多數的首相領導政府。',
        en:'The Bill of Rights barred the king from raising taxes or keeping a standing army without Parliament’s consent, and the Act of Settlement of 1701 excluded Catholics from the throne, bringing the Hanoverians over from Germany. Kings slowly withdrew behind a prime minister who commanded the Commons.',
        fr:'Le Bill of Rights interdit au roi de lever l’impôt ou d’entretenir une armée permanente sans le Parlement, et l’Acte d’établissement de 1701 écarte les catholiques du trône, faisant venir d’Allemagne la maison de Hanovre. Le roi s’efface peu à peu derrière un Premier ministre appuyé sur les Communes.' },
      faith:{ zh:'1689 年的《寬容法》容許新教的不從國教者公開禮拜，天主教徒則仍被排除在公職之外。十八世紀衛斯理兄弟發起循道運動，把信仰帶進工人與礦工之間。',
        en:'The Toleration Act of 1689 let Protestant Dissenters worship openly, while Catholics stayed barred from public office. In the eighteenth century John and Charles Wesley’s Methodist movement carried religion to workers and miners.',
        fr:'L’Acte de tolérance de 1689 permet aux dissidents protestants de célébrer leur culte, tandis que les catholiques restent exclus des charges publiques. Au XVIIIᵉ siècle, le méthodisme des frères Wesley porte la foi parmi ouvriers et mineurs.' },
      society:{ zh:'英格蘭銀行與國債制度讓政府能借錢打仗。農業革命提高了糧食產量；十八世紀後半，瓦特改良蒸汽機，紡織工廠與運河遍布英格蘭北部，工業革命由此展開。',
        en:'The Bank of England and the national debt let the state borrow for war. An agricultural revolution raised food output, and in the later eighteenth century James Watt improved the steam engine while textile mills and canals spread across northern England: the Industrial Revolution had begun.',
        fr:'La Banque d’Angleterre et la dette publique permettent à l’État d’emprunter pour la guerre. Une révolution agricole accroît la production, et dans la seconde moitié du XVIIIᵉ siècle James Watt perfectionne la machine à vapeur, tandis que filatures et canaux se multiplient dans le nord de l’Angleterre : la révolution industrielle commence.' },
      culture:{ zh:'洛克的政治哲學，以及休謨與亞當·斯密代表的蘇格蘭啟蒙運動影響深遠，斯密的《國富論》在 1776 年出版。倫敦的咖啡館與報紙培養出公共輿論，約翰生編出第一部權威的英語詞典。',
        en:'Locke’s political philosophy and the Scottish Enlightenment of Hume and Adam Smith had lasting influence; Smith’s Wealth of Nations appeared in 1776. London’s coffee houses and newspapers created public opinion, and Samuel Johnson compiled the first great English dictionary.',
        fr:'La philosophie politique de Locke et les Lumières écossaises de Hume et d’Adam Smith exercent une influence durable ; La Richesse des nations paraît en 1776. Cafés et journaux londoniens font naître l’opinion publique, et Samuel Johnson compile le premier grand dictionnaire anglais.' },
      world:{ zh:'英國與法國在歐洲、北美與印度反覆交戰。七年戰爭後英國取得加拿大並在印度占上風，卻在 1783 年被迫承認美國獨立。拿破崙戰爭中，英國以海權與資金支撐反法同盟，最後在滑鐵盧獲勝。',
        en:'Britain fought France again and again in Europe, North America and India. The Seven Years’ War won it Canada and the upper hand in India, but in 1783 it had to recognise American independence. In the Napoleonic Wars British sea power and money sustained the coalitions until victory at Waterloo.',
        fr:'La Grande-Bretagne affronte la France à maintes reprises en Europe, en Amérique du Nord et en Inde. La guerre de Sept Ans lui donne le Canada et l’avantage en Inde, mais en 1783 elle doit reconnaître l’indépendance américaine. Pendant les guerres napoléoniennes, sa flotte et son argent soutiennent les coalitions jusqu’à Waterloo.' },
    }
  },
  {
    id:'victorian', icon:'🚂', start:1815, end:1901, world:'industrial',
    name:{ zh:'工業時代與維多利亞時代', en:'The Industrial and Victorian Age', fr:'L’ère industrielle et victorienne' },
    summary:{ zh:'英國成為「世界工廠」，鐵路、煤礦與工廠改變了城市與生活。議會一步步擴大選舉權，廢除奴隸制與穀物法，走向自由貿易。維多利亞女王在位六十三年，大英帝國擴張到全球約四分之一的陸地。',
      en:'Britain became the “workshop of the world”, and railways, coal mines and factories transformed towns and lives. Parliament widened the vote step by step, abolished slavery and the Corn Laws, and embraced free trade. Queen Victoria reigned for sixty-three years as the empire grew to cover about a quarter of the world’s land.',
      fr:'La Grande-Bretagne devient « l’atelier du monde » : chemins de fer, mines de charbon et usines transforment villes et modes de vie. Le Parlement élargit le droit de vote pas à pas, abolit l’esclavage et les Corn Laws et adopte le libre-échange. La reine Victoria règne soixante-trois ans, tandis que l’empire s’étend sur environ un quart des terres émergées.' },
    events:[
      { y:1819, zh:'彼得盧屠殺：騎兵衝散要求改革的集會', en:'Peterloo: cavalry charge a rally for reform', fr:'Peterloo : la cavalerie charge un rassemblement réformateur' },
      { y:1825, zh:'斯托克頓至達靈頓鐵路通車', en:'The Stockton and Darlington Railway opens', fr:'Ouverture du chemin de fer Stockton–Darlington' },
      { y:1832, zh:'《改革法案》擴大選舉權', en:'The Great Reform Act widens the vote', fr:'Le Reform Act élargit le droit de vote' },
      { y:1833, zh:'大英帝國廢除奴隸制', en:'Slavery is abolished across the British Empire', fr:'Abolition de l’esclavage dans l’Empire britannique' },
      { y:1846, zh:'廢除穀物法', en:'Repeal of the Corn Laws', fr:'Abrogation des Corn Laws' },
      { y:1851, zh:'倫敦萬國工業博覽會', en:'The Great Exhibition in London', fr:'La Grande Exposition de Londres' },
      { y:1858, zh:'英國王室直接統治印度', en:'The Crown takes direct rule of India', fr:'La Couronne prend le gouvernement direct de l’Inde' },
      { y:1867, zh:'第二次改革法案，城市工人取得投票權', en:'The Second Reform Act gives the vote to urban workers', fr:'Le second Reform Act donne le vote aux ouvriers des villes' },
      { y:1877, zh:'維多利亞宣布為印度女皇', en:'Victoria is proclaimed Empress of India', fr:'Victoria est proclamée impératrice des Indes' },
      { y:1901, zh:'維多利亞女王去世', en:'Death of Queen Victoria', fr:'Mort de la reine Victoria' },
    ],
    themes:{
      state:{ zh:'1832 年的改革法案把選舉權擴大到中產階級，1867 與 1884 年再擴及大部分男性工人，1872 年改採祕密投票。自由黨的格萊斯頓與保守黨的迪斯雷利輪流執政，兩黨制由此成形。',
        en:'The Reform Act of 1832 gave the vote to much of the middle class, those of 1867 and 1884 extended it to most working men, and the secret ballot arrived in 1872. Gladstone’s Liberals and Disraeli’s Conservatives alternated in power, and two-party politics took shape.',
        fr:'Le Reform Act de 1832 accorde le vote à une grande partie des classes moyennes, ceux de 1867 et 1884 l’étendent à la plupart des ouvriers, et le scrutin secret arrive en 1872. Les libéraux de Gladstone et les conservateurs de Disraeli alternent au pouvoir : le bipartisme prend forme.' },
      faith:{ zh:'1829 年天主教徒獲得解放，可以進入議會。福音派推動廢奴、主日學與社會改革；1859 年達爾文出版《物種起源》，引發科學與信仰的激烈辯論。',
        en:'Catholic Emancipation in 1829 let Catholics sit in Parliament. Evangelicals drove the campaigns against slavery and for Sunday schools and social reform, and Darwin’s On the Origin of Species, in 1859, set off a fierce debate between science and faith.',
        fr:'L’émancipation des catholiques, en 1829, leur ouvre le Parlement. Les évangéliques portent l’abolition de l’esclavage, les écoles du dimanche et les réformes sociales, et L’Origine des espèces de Darwin, en 1859, déclenche un vif débat entre science et foi.' },
      society:{ zh:'曼徹斯特等工業城市爆炸性成長，童工、貧民窟與霍亂成為迫切的社會問題，催生了工廠法、公共衛生法與工會。1846 年廢除保護地主的穀物法，英國全面走向自由貿易。',
        en:'Industrial cities such as Manchester grew explosively, and child labour, slums and cholera became pressing problems, prompting Factory Acts, public health laws and trade unions. In 1846 the Corn Laws protecting landowners were repealed, and Britain went over to free trade.',
        fr:'Les villes industrielles comme Manchester connaissent une croissance explosive ; travail des enfants, taudis et choléra suscitent lois sur les fabriques, lois d’hygiène publique et syndicats. En 1846, les Corn Laws qui protégeaient les propriétaires sont abrogées, et le pays passe au libre-échange.' },
      culture:{ zh:'狄更斯的小說揭露工業社會的貧困，勃朗特姊妹、喬治·艾略特與哈代寫出鄉村生活與女性的處境。法拉第與麥克斯威的電磁學研究、達爾文的演化論，讓英國站上科學的最前線。',
        en:'Dickens’s novels exposed the poverty of industrial society, while the Brontës, George Eliot and Hardy wrote of rural life and women’s lot. Faraday and Maxwell’s work on electromagnetism and Darwin’s theory of evolution put Britain at the forefront of science.',
        fr:'Les romans de Dickens dénoncent la misère de la société industrielle, tandis que les sœurs Brontë, George Eliot et Hardy décrivent les campagnes et la condition des femmes. Les travaux de Faraday et Maxwell sur l’électromagnétisme et la théorie de l’évolution de Darwin placent le pays à l’avant-garde de la science.' },
      world:{ zh:'皇家海軍維持著「不列顛治世」：英國在鴉片戰爭中取得香港，1858 年直接統治印度，並在瓜分非洲時取得大片殖民地。愛爾蘭大饑荒（1845–1852）造成約一百萬人死亡、上百萬人移民。',
        en:'The Royal Navy upheld a “Pax Britannica”: Britain took Hong Kong in the Opium War, assumed direct rule of India in 1858 and seized vast territories in the Scramble for Africa. The Great Famine in Ireland (1845–1852) killed about a million people and drove over a million to emigrate.',
        fr:'La Royal Navy assure une « Pax Britannica » : le pays obtient Hong Kong lors de la guerre de l’opium, gouverne directement l’Inde dès 1858 et s’empare de vastes territoires lors du partage de l’Afrique. La Grande Famine irlandaise (1845-1852) fait environ un million de morts et pousse plus d’un million de personnes à émigrer.' },
    }
  },
  {
    id:'worldwars', icon:'🎖️', start:1901, end:1945, world:'worldwar',
    name:{ zh:'兩次世界大戰', en:'The Era of the World Wars', fr:'L’époque des guerres mondiales' },
    summary:{ zh:'二十世紀初英國仍擁有世界最大的帝國，卻面臨德國與美國的挑戰。第一次世界大戰奪走近九十萬英國軍人的生命；戰後女性取得投票權，愛爾蘭南部獨立，經濟陷入長期蕭條。1940 年英國在邱吉爾領導下獨力對抗納粹德國，最後與美蘇一同獲勝，國力卻已大幅消耗。',
      en:'At the start of the century Britain still ruled the largest empire in the world, but faced challengers in Germany and the United States. The First World War killed nearly 900,000 British servicemen; afterwards women won the vote, southern Ireland became independent and the economy sank into long depression. In 1940, under Churchill, Britain stood alone against Nazi Germany, and it ended on the winning side with the United States and the Soviet Union, but drained of its strength.',
      fr:'Au début du siècle, la Grande-Bretagne possède encore le plus vaste empire du monde, mais l’Allemagne et les États-Unis la défient. La Première Guerre mondiale tue près de 900 000 soldats britanniques ; ensuite les femmes obtiennent le vote, le sud de l’Irlande devient indépendant et l’économie s’enlise dans la dépression. En 1940, sous Churchill, le pays tient seul face à l’Allemagne nazie et finit dans le camp des vainqueurs avec les États-Unis et l’URSS, mais épuisé.' },
    events:[
      { y:1903, zh:'潘克斯特創立婦女社會政治聯盟，爭取女性投票權', en:'Emmeline Pankhurst founds the WSPU to win votes for women', fr:'Emmeline Pankhurst fonde la WSPU pour le vote des femmes' },
      { y:1911, by:'H. H. Asquith', zh:'《議會法》限制上議院的權力', en:'The Parliament Act curbs the House of Lords', fr:'Le Parliament Act limite les pouvoirs des Lords' },
      { y:1914, by:'H. H. Asquith', zh:'英國對德宣戰', en:'Britain declares war on Germany', fr:'La Grande-Bretagne déclare la guerre à l’Allemagne' },
      { y:1916, by:'H. H. Asquith', zh:'索姆河戰役；都柏林復活節起義', en:'The Somme; the Easter Rising in Dublin', fr:'La Somme ; l’insurrection de Pâques à Dublin' },
      { y:1918, zh:'三十歲以上女性取得投票權', en:'Women over thirty win the vote', fr:'Les femmes de plus de trente ans obtiennent le vote' },
      { y:1922, zh:'愛爾蘭自由邦成立', en:'The Irish Free State is founded', fr:'Création de l’État libre d’Irlande' },
      { y:1926, zh:'全國大罷工', en:'The General Strike', fr:'La grève générale' },
      { y:1936, zh:'愛德華八世退位', en:'Edward VIII abdicates', fr:'Abdication d’Édouard VIII' },
      { y:1940, zh:'敦克爾克大撤退與不列顛空戰', en:'Dunkirk and the Battle of Britain', fr:'Dunkerque et la bataille d’Angleterre' },
      { y:1945, zh:'歐戰勝利', en:'Victory in Europe', fr:'Victoire en Europe' },
    ],
    themes:{
      state:{ zh:'1911 年的議會法剝奪了上議院否決預算的權力。工黨在 1924 年首次組閣，取代自由黨成為兩大黨之一；兩次大戰期間則由聯合政府領導。1928 年起女性與男性享有相同的投票權。',
        en:'The Parliament Act of 1911 stripped the Lords of their veto over the budget. Labour formed its first government in 1924 and replaced the Liberals as one of the two great parties, while both wars were run by coalitions. From 1928 women voted on the same terms as men.',
        fr:'Le Parliament Act de 1911 retire aux Lords leur veto sur le budget. Les travaillistes forment leur premier gouvernement en 1924 et supplantent les libéraux comme l’un des deux grands partis, tandis que les deux guerres sont conduites par des coalitions. Dès 1928, les femmes votent aux mêmes conditions que les hommes.' },
      faith:{ zh:'上教堂的人持續減少，社會逐漸世俗化。愛爾蘭的分裂大致沿著宗教界線：天主教為主的南部獨立，新教徒占多數的北部六郡留在聯合王國。',
        en:'Church attendance kept falling and society grew more secular. Ireland was partitioned largely along religious lines: the Catholic south became independent, while six mostly Protestant northern counties stayed in the United Kingdom.',
        fr:'La pratique religieuse continue de reculer et la société se sécularise. L’Irlande est partagée en grande partie selon des lignes religieuses : le sud catholique devient indépendant, tandis que six comtés du nord, majoritairement protestants, restent dans le Royaume-Uni.' },
      society:{ zh:'自由黨政府推出養老金與國民保險，是福利國家的雛形。兩次大戰之間，煤礦與造船等傳統產業衰退，1926 年大罷工與 1930 年代的大蕭條讓北方工業區失業嚴重。',
        en:'Liberal governments introduced old-age pensions and national insurance, early foundations of the welfare state. Between the wars the old industries of coal and shipbuilding declined, and the General Strike of 1926 and the Depression of the 1930s left the industrial north with mass unemployment.',
        fr:'Les gouvernements libéraux créent retraites et assurance nationale, premières pierres de l’État-providence. Entre les deux guerres, charbon et construction navale déclinent, et la grève générale de 1926 puis la crise des années 1930 laissent le nord industriel frappé par un chômage de masse.' },
      culture:{ zh:'吳爾芙與艾略特引領現代主義文學；BBC 在 1922 年開播，成為全國共同的聲音。歐文與沙遜等戰爭詩人，記錄了壕溝戰的殘酷。',
        en:'Virginia Woolf and T. S. Eliot led literary modernism, and the BBC, broadcasting from 1922, became a shared national voice. War poets such as Wilfred Owen and Siegfried Sassoon recorded the horror of the trenches.',
        fr:'Virginia Woolf et T. S. Eliot mènent le modernisme littéraire, et la BBC, qui émet dès 1922, devient une voix nationale partagée. Des poètes de guerre comme Wilfred Owen et Siegfried Sassoon témoignent de l’horreur des tranchées.' },
      world:{ zh:'大英帝國在一戰後達到最大範圍，但各自治領日益獨立，1931 年《西敏法令》讓加拿大、澳洲等成為大英國協的平等成員。二戰中英國仰賴美國援助，戰後債台高築，帝國已難以維持。',
        en:'The empire reached its greatest extent after the First World War, but the dominions grew more independent, and the Statute of Westminster in 1931 made Canada, Australia and others equal members of the Commonwealth. In the Second World War Britain relied on American aid, and it emerged deep in debt with an empire it could no longer sustain.',
        fr:'L’empire atteint son extension maximale après la Première Guerre mondiale, mais les dominions s’émancipent, et le statut de Westminster de 1931 fait du Canada, de l’Australie et d’autres des membres égaux du Commonwealth. Pendant la Seconde Guerre mondiale, le pays dépend de l’aide américaine et en sort lourdement endetté, avec un empire qu’il ne peut plus soutenir.' },
    }
  },
  {
    id:'welfare', icon:'🏥', start:1945, end:1979, world:'coldwar',
    name:{ zh:'福利國家與帝國終結', en:'The Welfare State and the End of Empire', fr:'L’État-providence et la fin de l’empire' },
    summary:{ zh:'1945 年工黨大勝，建立國民保健署（NHS），並把煤礦、鐵路等產業收歸國有。印度在 1947 年獨立，其後二十年非洲與亞洲殖民地相繼獨立；1956 年的蘇伊士危機證明英國已不再是超級強權。1973 年英國加入歐洲共同體，七十年代卻陷入通膨與罷工潮。',
      en:'Labour’s landslide in 1945 created the National Health Service and nationalised coal, the railways and other industries. India became independent in 1947 and most colonies in Africa and Asia followed within twenty years, while the Suez Crisis of 1956 showed that Britain was no longer a superpower. Britain joined the European Community in 1973, but the decade sank into inflation and waves of strikes.',
      fr:'La victoire écrasante des travaillistes en 1945 crée le National Health Service et nationalise charbon, chemins de fer et d’autres industries. L’Inde devient indépendante en 1947, et la plupart des colonies d’Afrique et d’Asie suivent en vingt ans, tandis que la crise de Suez, en 1956, montre que le pays n’est plus une superpuissance. Le Royaume-Uni entre dans la Communauté européenne en 1973, mais la décennie s’enlise dans l’inflation et les grèves.' },
    events:[
      { y:1947, zh:'印度與巴基斯坦獨立', en:'India and Pakistan become independent', fr:'Indépendance de l’Inde et du Pakistan' },
      { y:1948, zh:'國民保健署成立；帝國疾風號載來加勒比海移民', en:'The NHS is founded; the Empire Windrush brings Caribbean migrants', fr:'Création du NHS ; l’Empire Windrush amène des immigrés antillais' },
      { y:1953, zh:'伊莉莎白二世加冕', en:'Coronation of Elizabeth II', fr:'Couronnement d’Élisabeth II' },
      { y:1956, zh:'蘇伊士危機', en:'The Suez Crisis', fr:'La crise de Suez' },
      { y:1960, zh:'麥克米倫發表「變革之風」演說', en:'Macmillan’s “Wind of Change” speech', fr:'Discours du « vent du changement » de Macmillan' },
      { y:1969, zh:'英軍進駐北愛爾蘭，北愛動亂擴大', en:'Troops are sent to Northern Ireland as the Troubles escalate', fr:'Envoi de troupes en Irlande du Nord alors que les Troubles s’aggravent' },
      { y:1973, zh:'加入歐洲共同體', en:'Britain joins the European Community', fr:'Le Royaume-Uni entre dans la Communauté européenne' },
      { y:1978, zh:'「不滿之冬」罷工潮', en:'The “Winter of Discontent” strikes', fr:'Les grèves de « l’hiver du mécontentement »' },
    ],
    themes:{
      state:{ zh:'戰後兩大黨形成「共識政治」，都接受混合經濟與福利國家。1969 年投票年齡降為十八歲；蘇格蘭與威爾斯的民族主義開始抬頭。',
        en:'Both main parties accepted a mixed economy and the welfare state in a post-war “consensus”. The voting age fell to eighteen in 1969, and Scottish and Welsh nationalism began to rise.',
        fr:'Les deux grands partis acceptent l’économie mixte et l’État-providence dans un « consensus » d’après-guerre. La majorité électorale passe à dix-huit ans en 1969, et les nationalismes écossais et gallois montent.' },
      faith:{ zh:'社會快速世俗化，1967 年同性性行為在英格蘭與威爾斯除罪化。北愛爾蘭天主教徒爭取民權，與新教效忠派衝突，演變成長達三十年的暴力「動亂」。',
        en:'Society secularised rapidly, and in 1967 homosexual acts were decriminalised in England and Wales. Catholic civil-rights campaigns in Northern Ireland collided with Protestant loyalism and turned into thirty years of violence, the Troubles.',
        fr:'La société se sécularise rapidement, et en 1967 l’homosexualité est dépénalisée en Angleterre et au pays de Galles. Les revendications des catholiques d’Irlande du Nord pour les droits civiques se heurtent au loyalisme protestant et débouchent sur trente ans de violences, les « Troubles ».' },
      society:{ zh:'NHS 讓所有人免費就醫，國宅大量興建。來自加勒比海與南亞的移民改變了城市的面貌；七十年代石油危機後通膨高漲，1978 至 1979 年的「不滿之冬」罷工讓工黨政府垮台。',
        en:'The NHS gave everyone free medical care and council housing was built on a vast scale. Migrants from the Caribbean and South Asia reshaped the cities; after the oil shocks of the 1970s inflation soared, and the strikes of the 1978–79 “Winter of Discontent” brought down the Labour government.',
        fr:'Le NHS offre des soins gratuits à tous et les logements sociaux se multiplient. Les immigrés des Antilles et d’Asie du Sud transforment les villes ; après les chocs pétroliers des années 1970, l’inflation s’envole, et les grèves de « l’hiver du mécontentement » de 1978-1979 font tomber le gouvernement travailliste.' },
      culture:{ zh:'六十年代的「搖擺倫敦」讓英國成為流行文化的中心：披頭四、滾石樂團、迷你裙與 007 電影風靡全球。',
        en:'The “Swinging London” of the sixties made Britain a capital of pop culture: the Beatles, the Rolling Stones, the miniskirt and James Bond films swept the world.',
        fr:'Le « Swinging London » des années 1960 fait du pays une capitale de la culture pop : les Beatles, les Rolling Stones, la minijupe et les films de James Bond conquièrent le monde.' },
      world:{ zh:'英國是北約創始成員與核武國家，與美國維持「特殊關係」。帝國改組為大英國協；英國兩度申請加入歐洲共同體都被法國的戴高樂否決，1973 年才成功加入。',
        en:'Britain was a founding member of NATO and a nuclear power, bound to the United States by a “special relationship”. The empire became the Commonwealth, and two bids to join the European Community were vetoed by de Gaulle before entry finally came in 1973.',
        fr:'Membre fondateur de l’OTAN et puissance nucléaire, le pays entretient une « relation spéciale » avec les États-Unis. L’empire devient le Commonwealth, et deux candidatures à la Communauté européenne se heurtent au veto de De Gaulle avant l’adhésion de 1973.' },
    }
  },
  {
    id:'modern', icon:'🎡', start:1979, end:2026, world:'contemporary',
    name:{ zh:'柴契爾以後的英國', en:'Britain since Thatcher', fr:'Le Royaume-Uni depuis Thatcher' },
    summary:{ zh:'柴契爾推動私有化、削弱工會並解除金融管制，倫敦金融城重新成為全球金融中心。布萊爾的「新工黨」把權力下放給蘇格蘭、威爾斯與北愛爾蘭，並促成北愛和平。2016 年公投決定脫離歐盟，2020 年正式脫歐，英國至今仍在重新尋找自己的位置。',
      en:'Thatcher privatised industries, curbed the unions and deregulated finance, and the City of London became a global financial centre again. Blair’s New Labour devolved power to Scotland, Wales and Northern Ireland and helped bring peace to Northern Ireland. A 2016 referendum chose to leave the European Union, Britain left in 2020, and it is still searching for its place.',
      fr:'Thatcher privatise, affaiblit les syndicats et dérégule la finance, et la City redevient une place financière mondiale. Le New Labour de Blair transfère des pouvoirs à l’Écosse, au pays de Galles et à l’Irlande du Nord et contribue à la paix en Irlande du Nord. Le référendum de 2016 choisit de quitter l’Union européenne, la sortie a lieu en 2020, et le pays cherche encore sa place.' },
    events:[
      { y:1982, zh:'福克蘭戰爭', en:'The Falklands War', fr:'La guerre des Malouines' },
      { y:1984, zh:'礦工大罷工開始', en:'The miners’ strike begins', fr:'Début de la grande grève des mineurs' },
      { y:1997, zh:'香港主權移交；蘇格蘭與威爾斯公投通過地方分權', en:'Hong Kong is handed over; Scotland and Wales vote for devolution', fr:'Rétrocession de Hong Kong ; l’Écosse et le pays de Galles votent la dévolution' },
      { y:1998, zh:'北愛爾蘭《耶穌受難日協議》', en:'The Good Friday Agreement in Northern Ireland', fr:'L’accord du Vendredi saint en Irlande du Nord' },
      { y:2003, zh:'英國參與入侵伊拉克', en:'Britain joins the invasion of Iraq', fr:'Le Royaume-Uni participe à l’invasion de l’Irak' },
      { y:2014, zh:'蘇格蘭獨立公投，55% 選擇留在英國', en:'Scottish independence referendum: 55% vote to stay', fr:'Référendum sur l’indépendance écossaise : 55 % pour rester' },
      { y:2016, by:'David Cameron', zh:'脫歐公投，52% 選擇離開歐盟', en:'Brexit referendum: 52% vote to leave the EU', fr:'Référendum sur le Brexit : 52 % pour quitter l’UE' },
      { y:2020, zh:'英國正式離開歐盟', en:'Britain leaves the European Union', fr:'Le Royaume-Uni quitte l’Union européenne' },
      { y:2022, zh:'伊莉莎白二世去世，查理三世即位', en:'Elizabeth II dies; Charles III becomes king', fr:'Mort d’Élisabeth II ; Charles III devient roi' },
    ],
    themes:{
      state:{ zh:'1999 年蘇格蘭議會、威爾斯議會與北愛爾蘭議會相繼成立，聯合王國從高度中央集權轉向分權。2014 年蘇格蘭獨立公投以 55% 對 45% 留下，但脫歐後獨立議題再度升溫。',
        en:'In 1999 the Scottish Parliament and the Welsh and Northern Irish assemblies opened, and the United Kingdom moved from tight centralisation to devolution. Scotland voted 55 to 45 per cent to stay in 2014, but Brexit revived the independence question.',
        fr:'En 1999 s’ouvrent le Parlement écossais et les assemblées galloise et nord-irlandaise : le Royaume-Uni passe d’une forte centralisation à la dévolution. L’Écosse vote à 55 % contre 45 % pour rester en 2014, mais le Brexit relance la question de l’indépendance.' },
      faith:{ zh:'英國已是歐洲最世俗化的社會之一，自認無宗教信仰的人數逐漸超過基督徒。1998 年的和平協議結束北愛動亂，宗教與身分的分界仍深刻影響當地政治。',
        en:'Britain became one of Europe’s most secular societies, with people of no religion coming to outnumber Christians. The 1998 peace agreement ended the Troubles, though religious and communal lines still shape politics in Northern Ireland.',
        fr:'Le pays devient l’une des sociétés les plus sécularisées d’Europe, les sans-religion finissant par dépasser les chrétiens. L’accord de paix de 1998 met fin aux Troubles, mais les lignes religieuses et communautaires structurent encore la politique en Irlande du Nord.' },
      society:{ zh:'製造業與煤礦大幅萎縮，服務業與金融業成為經濟主力，南北差距擴大。2008 年金融危機後政府推行緊縮政策；2020 年的新冠疫情對 NHS 造成巨大壓力。',
        en:'Manufacturing and coal shrank dramatically, services and finance came to dominate the economy, and the gap between north and south widened. After the 2008 financial crisis governments imposed austerity, and the Covid pandemic of 2020 put the NHS under immense strain.',
        fr:'L’industrie manufacturière et le charbon s’effondrent, les services et la finance dominent l’économie, et l’écart nord-sud se creuse. Après la crise financière de 2008, l’austérité s’impose, et la pandémie de Covid de 2020 met le NHS à rude épreuve.' },
      culture:{ zh:'從龐克、英倫搖滾到《哈利波特》，英國持續輸出流行文化。2012 年倫敦奧運開幕式以 NHS、工業革命與流行音樂講述國家故事，展現新的多元認同。',
        en:'From punk and Britpop to Harry Potter, Britain kept exporting popular culture. The opening ceremony of the 2012 London Olympics told the national story through the NHS, the Industrial Revolution and pop music, showcasing a new, diverse identity.',
        fr:'Du punk à la britpop et à Harry Potter, le pays continue d’exporter sa culture populaire. La cérémonie d’ouverture des Jeux de Londres en 2012 raconte l’histoire nationale par le NHS, la révolution industrielle et la pop, affichant une identité nouvelle et diverse.' },
      world:{ zh:'英國在 1997 年把香港交還中國，大英帝國的時代畫下句點。它追隨美國參與阿富汗與伊拉克戰爭；2020 年離開歐盟後，與歐洲的關係與在世界上的角色，仍在重新協商之中。',
        en:'The handover of Hong Kong in 1997 closed the age of empire. Britain followed the United States into Afghanistan and Iraq, and since leaving the EU in 2020 its relations with Europe and its role in the world are still being renegotiated.',
        fr:'La rétrocession de Hong Kong en 1997 clôt l’ère impériale. Le pays suit les États-Unis en Afghanistan et en Irak, et depuis sa sortie de l’UE en 2020, ses relations avec l’Europe et son rôle dans le monde restent à redéfinir.' },
    }
  },
  ]
},
{
  id:'germany', flag:'flag-de', color:'#d1a640',
  name:{ zh:'德國', en:'Germany', fr:'Allemagne' },
  intro:{ zh:'德國是歐洲中央的「遲到的民族國家」：在一千多年裡，它是數百個諸侯國組成的神聖羅馬帝國，直到 1871 年才統一，又在二十世紀發動兩次世界大戰、經歷分裂與再統一。這裡用十二個時期與五條主題線索，閱讀兩千多年的德國史。',
    en:'Germany is Europe’s “belated nation” at the heart of the continent: for over a thousand years it was a Holy Roman Empire of hundreds of principalities, became a unified state only in 1871, then started two world wars and lived through division and reunification. Twelve periods and five thematic threads take you through more than two thousand years of German history.',
    fr:'L’Allemagne est la « nation tardive » au cœur de l’Europe : pendant plus de mille ans, elle forme un Saint-Empire de centaines de principautés, ne devient un État unifié qu’en 1871, puis déclenche deux guerres mondiales et connaît division et réunification. Douze périodes et cinq fils thématiques parcourent plus de deux mille ans d’histoire allemande.' },
  threads:{
    state:{ intro:{ zh:'從部族與諸侯林立的帝國，到遲來的統一與今天的聯邦制：權力在德國始終是分散的。',
      en:'From tribes and an empire of countless princes to belated unification and today’s federal state: power in Germany has always been spread out.',
      fr:'Des tribus et d’un empire aux princes innombrables à l’unification tardive et à l’État fédéral d’aujourd’hui : en Allemagne, le pouvoir a toujours été dispersé.' } },
    faith:{ name:{ zh:'宗教與教派', en:'Religion & Confession', fr:'Religion et confessions' },
      intro:{ zh:'宗教改革的發源地：新教與天主教的分裂，塑造了德國的地圖、政治與教育。',
        en:'The birthplace of the Reformation: the split between Protestant and Catholic shaped Germany’s map, its politics and its schools.',
        fr:'Berceau de la Réforme : la division entre protestants et catholiques a façonné la carte, la politique et l’enseignement de l’Allemagne.' } },
    society:{ intro:{ zh:'從漢薩商路與行會城市，到工業強國與社會市場經濟；世界第一套社會保險在這裡誕生。',
      en:'From Hanseatic trade routes and guild towns to an industrial powerhouse and the social market economy; the world’s first social insurance was born here.',
      fr:'Des routes de la Hanse et des villes de corporations à la puissance industrielle et à l’économie sociale de marché ; la première assurance sociale du monde est née ici.' } },
    culture:{ intro:{ zh:'「詩人與思想家之國」：從路德的德語聖經、巴哈與康德，到歌德、貝多芬與包浩斯。',
      en:'The “land of poets and thinkers”: from Luther’s German Bible, Bach and Kant to Goethe, Beethoven and the Bauhaus.',
      fr:'Le « pays des poètes et des penseurs » : de la Bible allemande de Luther, de Bach et de Kant à Goethe, Beethoven et le Bauhaus.' } },
    world:{ name:{ zh:'德國與世界', en:'Germany & the World', fr:'L’Allemagne et le monde' },
      intro:{ zh:'位在歐洲正中央：從神聖羅馬帝國、兩次世界大戰的發動者，到面對過去、推動歐洲整合的核心國家。',
        en:'At the very centre of Europe: from the Holy Roman Empire and the instigator of two world wars to a country that confronted its past and became the core of European integration.',
        fr:'Au centre même de l’Europe : du Saint-Empire et de l’instigateur de deux guerres mondiales à un pays qui affronte son passé et devient le cœur de la construction européenne.' } },
  },
  periods:[
  {
    id:'germania', icon:'🌲', start:-113, end:481, world:'roman',
    name:{ zh:'日耳曼部族與羅馬', en:'Germanic Tribes and Rome', fr:'Les peuples germaniques et Rome' },
    summary:{ zh:'萊茵河與多瑙河以北，住著許多彼此競爭的日耳曼部族。羅馬想把邊界推到易北河，卻在西元 9 年的條頓堡森林慘敗，此後以萊茵河、多瑙河與「界牆」為界。萊茵河以西的科隆、特里爾、美因茲成為羅馬城市；五世紀時，日耳曼部族大舉越過邊界，西羅馬帝國隨之瓦解。',
      en:'North of the Rhine and the Danube lived many rival Germanic tribes. Rome tried to push its border to the Elbe but suffered disaster in the Teutoburg Forest in AD 9, and thereafter held the line of the Rhine, the Danube and the limes. West of the Rhine, Cologne, Trier and Mainz became Roman cities; in the fifth century Germanic peoples poured across the frontier and the Western Empire fell apart.',
      fr:'Au nord du Rhin et du Danube vivent de nombreux peuples germaniques rivaux. Rome tente de repousser sa frontière jusqu’à l’Elbe mais subit un désastre dans la forêt de Teutobourg en 9 apr. J.-C. ; elle tient ensuite la ligne du Rhin, du Danube et du limes. À l’ouest du Rhin, Cologne, Trèves et Mayence deviennent des villes romaines ; au Vᵉ siècle, les peuples germaniques franchissent la frontière et l’Empire d’Occident s’effondre.' },
    events:[
      { y:-113, zh:'辛布里人與條頓人擊敗羅馬軍隊', en:'The Cimbri and Teutones defeat a Roman army', fr:'Les Cimbres et les Teutons battent une armée romaine' },
      { y:9,    zh:'條頓堡森林之戰，三個羅馬軍團全軍覆沒', en:'Battle of the Teutoburg Forest: three Roman legions are wiped out', fr:'Bataille de Teutobourg : trois légions romaines anéanties' },
      { y:98,   zh:'塔西佗寫成《日耳曼尼亞志》', en:'Tacitus writes the Germania', fr:'Tacite écrit la Germanie' },
      { y:167,  c:true, zh:'馬科曼尼戰爭爆發', en:'The Marcomannic Wars break out', fr:'Début des guerres marcomanes' },
      { y:260,  c:true, zh:'羅馬放棄萊茵河與多瑙河之間的界牆', en:'Rome abandons the limes between the Rhine and the Danube', fr:'Rome abandonne le limes entre Rhin et Danube' },
      { y:406,  zh:'汪達爾等部族渡過萊茵河', en:'Vandals and other peoples cross the Rhine', fr:'Vandales et autres peuples franchissent le Rhin' },
      { y:476,  zh:'奧多亞塞廢黜西羅馬末代皇帝', en:'Odoacer deposes the last Western Roman emperor', fr:'Odoacre dépose le dernier empereur d’Occident' },
    ],
    themes:{
      state:{ zh:'日耳曼部族沒有國家，由酋長與戰士的集會決定大事，打仗時才推選軍事領袖。羅馬在萊茵河西岸設立上、下日耳曼尼亞兩個行省，以軍團營地為中心治理。',
        en:'The Germanic tribes had no state: chiefs and assemblies of warriors decided great matters, and war leaders were chosen only for campaigns. Rome set up the provinces of Upper and Lower Germania west of the Rhine, governed from legionary bases.',
        fr:'Les peuples germaniques n’ont pas d’État : chefs et assemblées de guerriers décident des affaires importantes, et l’on n’élit un chef de guerre qu’en campagne. Rome crée à l’ouest du Rhin les provinces de Germanie supérieure et inférieure, administrées depuis les camps légionnaires.' },
      faith:{ zh:'日耳曼人崇拜沃坦（奧丁）、多納爾（索爾）等神祇，在聖林中獻祭。萊茵河畔的羅馬城市則有神廟，四世紀起特里爾與科隆已有主教。',
        en:'The Germanic peoples worshipped gods such as Wodan (Odin) and Donar (Thor) and made offerings in sacred groves. The Roman cities on the Rhine had temples, and by the fourth century Trier and Cologne had bishops.',
        fr:'Les Germains vénèrent des dieux comme Wodan (Odin) et Donar (Thor) et font des offrandes dans des bois sacrés. Les villes romaines du Rhin ont leurs temples, et dès le IVᵉ siècle Trèves et Cologne ont des évêques.' },
      society:{ zh:'部族以農耕與畜牧為生，住在散落的村落。羅馬的萊茵河城市則有道路、浴場與葡萄園，摩澤爾河谷的葡萄酒傳統就是從羅馬時代開始的。',
        en:'The tribes lived by farming and herding in scattered villages. The Roman Rhineland had roads, baths and vineyards, and the wine tradition of the Moselle valley goes back to Roman times.',
        fr:'Les tribus vivent de l’agriculture et de l’élevage dans des villages dispersés. La Rhénanie romaine a ses routes, ses thermes et ses vignobles, et la tradition viticole de la Moselle remonte à l’époque romaine.' },
      culture:{ zh:'日耳曼人沒有留下太多文字，最主要的描述來自羅馬人塔西佗。四世紀，主教烏菲拉把聖經譯成哥德語，是最早的日耳曼語文獻。',
        en:'The Germanic peoples left little writing, and our main account comes from the Roman Tacitus. In the fourth century Bishop Ulfilas translated the Bible into Gothic, the earliest substantial text in a Germanic language.',
        fr:'Les Germains laissent peu d’écrits, et notre principale source est le Romain Tacite. Au IVᵉ siècle, l’évêque Wulfila traduit la Bible en gotique, le plus ancien texte important dans une langue germanique.' },
      world:{ zh:'日耳曼人與羅馬之間有戰爭，也有貿易與僱傭：許多日耳曼人在羅馬軍中服役。民族大遷徙時，哥德人、汪達爾人、法蘭克人等越過邊界，在帝國的廢墟上建立新的王國。',
        en:'Germans and Romans fought, traded and hired each other: many Germans served in the Roman army. In the great migrations Goths, Vandals, Franks and others crossed the frontier and built new kingdoms on the ruins of the empire.',
        fr:'Germains et Romains se combattent, commercent et se louent mutuellement : beaucoup de Germains servent dans l’armée romaine. Lors des grandes migrations, Goths, Vandales, Francs et d’autres franchissent la frontière et fondent de nouveaux royaumes sur les ruines de l’Empire.' },
    }
  },
  {
    id:'franks', icon:'👑', start:481, end:962, world:'medieval',
    name:{ zh:'法蘭克王國與東法蘭克', en:'The Franks and East Francia', fr:'Les Francs et la Francie orientale' },
    summary:{ zh:'法蘭克人把今日德國西部與南部納入王國，查理曼又征服薩克森，第一次把大部分德語地區統一在同一位君主之下。843 年帝國三分，東法蘭克王國成為德國的前身；加洛林家族斷絕後，諸侯推選薩克森公爵亨利為王。',
      en:'The Franks drew what is now western and southern Germany into their kingdom, and Charlemagne conquered Saxony, uniting most German-speaking lands under one ruler for the first time. In 843 the empire was divided in three, and East Francia became the forerunner of Germany; when the Carolingian line died out, the dukes elected Henry of Saxony king.',
      fr:'Les Francs intègrent l’ouest et le sud de l’Allemagne actuelle à leur royaume, et Charlemagne conquiert la Saxe, réunissant pour la première fois la plupart des pays de langue allemande sous un même souverain. En 843, l’empire est partagé en trois, et la Francie orientale devient l’ancêtre de l’Allemagne ; à l’extinction des Carolingiens, les ducs élisent roi Henri de Saxe.' },
    events:[
      { y:496, c:true, zh:'克洛維擊敗阿勒曼尼人', en:'Clovis defeats the Alamanni', fr:'Clovis bat les Alamans' },
      { y:723, zh:'聖卜尼法斯砍倒多納爾神的聖橡樹', en:'Saint Boniface fells the sacred oak of Donar', fr:'Saint Boniface abat le chêne sacré de Donar' },
      { y:772, zh:'查理曼開始征服薩克森', en:'Charlemagne begins the conquest of Saxony', fr:'Charlemagne commence la conquête de la Saxe' },
      { y:800, zh:'查理曼在羅馬加冕為皇帝', en:'Charlemagne is crowned emperor in Rome', fr:'Charlemagne est couronné empereur à Rome' },
      { y:843, zh:'《凡爾登條約》，東法蘭克王國成立', en:'Treaty of Verdun: East Francia is created', fr:'Traité de Verdun : naissance de la Francie orientale' },
      { y:911, zh:'加洛林家族斷絕，諸侯推選康拉德一世', en:'The Carolingian line ends; the dukes elect Conrad I', fr:'Fin des Carolingiens ; les ducs élisent Conrad Iᵉʳ' },
      { y:919, zh:'薩克森公爵亨利一世當選國王', en:'Henry I, Duke of Saxony, is elected king', fr:'Henri Iᵉʳ, duc de Saxe, est élu roi' },
      { y:955, zh:'萊希菲爾德之戰，擊退馬札爾人', en:'Battle of Lechfeld: the Magyars are defeated', fr:'Bataille du Lechfeld : défaite des Magyars' },
    ],
    themes:{
      state:{ zh:'查理曼派伯爵管理各地，並派「欽差」巡察。帝國分裂後，東法蘭克的權力落在薩克森、法蘭克尼亞、巴伐利亞、施瓦本等大公國手中，國王由諸侯推選，這個傳統一直延續到帝國結束。',
        en:'Charlemagne governed through counts and sent royal envoys to inspect them. After the empire split, power in East Francia lay with the great duchies of Saxony, Franconia, Bavaria and Swabia, and the king was elected by the princes, a tradition that lasted until the end of the empire.',
        fr:'Charlemagne gouverne par des comtes et envoie des missi dominici les contrôler. Après le partage, le pouvoir en Francie orientale revient aux grands duchés de Saxe, de Franconie, de Bavière et de Souabe, et le roi est élu par les princes, tradition qui durera jusqu’à la fin de l’Empire.' },
      faith:{ zh:'英格蘭傳教士卜尼法斯被稱為「德國人的使徒」，他在黑森與圖林根傳教、建立主教區與富爾達修道院。查理曼則以戰爭強迫薩克森人受洗。',
        en:'The English missionary Boniface, called the “Apostle of the Germans”, preached in Hesse and Thuringia and founded bishoprics and the abbey of Fulda. Charlemagne forced baptism on the Saxons by war.',
        fr:'Le missionnaire anglais Boniface, « l’apôtre des Germains », prêche en Hesse et en Thuringe et fonde des évêchés et l’abbaye de Fulda. Charlemagne impose le baptême aux Saxons par la guerre.' },
      society:{ zh:'莊園經濟成為主流，大多數農民依附於修道院與貴族的土地。修道院同時是農業、手工業與學問的中心。',
        en:'The manorial economy prevailed, and most peasants depended on the lands of monasteries and nobles. Monasteries were also centres of farming, crafts and learning.',
        fr:'L’économie domaniale domine, et la plupart des paysans dépendent des terres des monastères et des nobles. Les monastères sont aussi des centres d’agriculture, d’artisanat et de savoir.' },
      culture:{ zh:'查理曼在亞琛的宮廷推動「加洛林文藝復興」，整理拉丁文獻並發展出清晰的小寫字體。842 年的《斯特拉斯堡誓言》同時用古高地德語與古法語寫成，是兩種語言分道揚鑣的見證。',
        en:'Charlemagne’s court at Aachen led the “Carolingian Renaissance”, copying Latin texts in a new clear minuscule script. The Oaths of Strasbourg of 842 were written in both Old High German and Old French, a witness to the two languages going their separate ways.',
        fr:'La cour de Charlemagne à Aix-la-Chapelle porte la « renaissance carolingienne », recopiant les textes latins dans une nouvelle minuscule lisible. Les serments de Strasbourg de 842, rédigés en vieux haut allemand et en ancien français, témoignent de la séparation des deux langues.' },
      world:{ zh:'東法蘭克夾在西邊的西法蘭克與東邊的斯拉夫人、馬札爾人之間。955 年奧托一世在萊希菲爾德擊敗馬札爾人，結束了他們數十年的劫掠。',
        en:'East Francia lay between West Francia and the Slavs and Magyars to the east. In 955 Otto I defeated the Magyars at the Lechfeld, ending decades of their raids.',
        fr:'La Francie orientale se trouve entre la Francie occidentale et, à l’est, les Slaves et les Magyars. En 955, Otton Iᵉʳ bat les Magyars au Lechfeld, mettant fin à des décennies de raids.' },
    }
  },
  {
    id:'hre', icon:'🦅', start:962, end:1250, world:'medieval',
    name:{ zh:'神聖羅馬帝國的盛期', en:'The High Medieval Empire', fr:'Le Saint-Empire à son apogée' },
    summary:{ zh:'奧托一世在 962 年加冕為皇帝，德意志國王從此也是羅馬皇帝。奧托、薩利安與霍亨斯陶芬三個王朝試圖統治德意志與義大利，卻與教宗爆發「敘任權之爭」。腓特烈一世「紅鬍子」與腓特烈二世是最有名的皇帝，但霍亨斯陶芬家族滅亡後，帝國的中央權力從此衰落。',
      en:'Otto I was crowned emperor in 962, and from then on the German king was also the Roman emperor. The Ottonian, Salian and Staufer dynasties tried to rule both Germany and Italy and clashed with the papacy in the Investiture Controversy. Frederick I “Barbarossa” and Frederick II were the most famous emperors, but after the Staufer fell the empire’s central power never recovered.',
      fr:'Otton Iᵉʳ est couronné empereur en 962, et désormais le roi allemand est aussi empereur romain. Les dynasties ottonienne, salienne et Hohenstaufen tentent de régner sur l’Allemagne et l’Italie et s’opposent à la papauté dans la querelle des Investitures. Frédéric Barberousse et Frédéric II sont les empereurs les plus célèbres, mais après la chute des Hohenstaufen le pouvoir central ne se relève pas.' },
    events:[
      { y:962,  zh:'奧托一世在羅馬加冕為皇帝', en:'Otto I is crowned emperor in Rome', fr:'Otton Iᵉʳ est couronné empereur à Rome' },
      { y:1077, zh:'卡諾莎之行：亨利四世向教宗悔罪', en:'The walk to Canossa: Henry IV does penance before the Pope', fr:'Canossa : Henri IV fait pénitence devant le pape' },
      { y:1122, zh:'《沃姆斯協定》結束敘任權之爭', en:'The Concordat of Worms ends the Investiture Controversy', fr:'Le concordat de Worms met fin à la querelle des Investitures' },
      { y:1152, zh:'腓特烈一世「紅鬍子」當選國王', en:'Frederick I “Barbarossa” is elected king', fr:'Frédéric Barberousse est élu roi' },
      { y:1190, zh:'紅鬍子在十字軍途中溺死', en:'Barbarossa drowns on crusade', fr:'Barberousse se noie pendant la croisade' },
      { y:1226, zh:'腓特烈二世授權條頓騎士團征服普魯士', en:'Frederick II authorises the Teutonic Order to conquer Prussia', fr:'Frédéric II autorise l’ordre Teutonique à conquérir la Prusse' },
      { y:1250, zh:'腓特烈二世去世，帝國進入「大空位時期」', en:'Frederick II dies and the empire drifts into the Interregnum', fr:'Mort de Frédéric II : l’Empire entre dans le Grand Interrègne' },
    ],
    themes:{
      state:{ zh:'皇帝依靠主教與修道院長治理，因此需要掌握他們的任命權，這正是與教宗衝突的根源。為了打義大利戰爭，皇帝不斷把權利讓給諸侯，德意志越來越像諸侯的聯合體。',
        en:'Emperors ruled through bishops and abbots and so needed to control their appointment, the root of the clash with the papacy. To fund wars in Italy they kept granting rights to the princes, and Germany grew ever more a federation of principalities.',
        fr:'Les empereurs gouvernent par les évêques et les abbés et doivent donc contrôler leur nomination, source du conflit avec la papauté. Pour financer les guerres d’Italie, ils cèdent sans cesse des droits aux princes, et l’Allemagne devient de plus en plus une fédération de principautés.' },
      faith:{ zh:'敘任權之爭的高潮是 1077 年，亨利四世冒雪赤足在卡諾莎城堡外等了三天，求教宗撤銷絕罰。賓根的希德嘉是修道院長、作曲家與自然學者，是這個時代最傑出的女性之一。',
        en:'The Investiture Controversy peaked in 1077, when Henry IV stood barefoot in the snow outside Canossa for three days begging the Pope to lift his excommunication. Hildegard of Bingen, abbess, composer and naturalist, was one of the outstanding women of the age.',
        fr:'La querelle des Investitures culmine en 1077, quand Henri IV attend pieds nus dans la neige devant Canossa pendant trois jours pour obtenir la levée de son excommunication. Hildegarde de Bingen, abbesse, compositrice et naturaliste, est l’une des femmes les plus remarquables de son temps.' },
      society:{ zh:'人口成長帶動「東向殖民」，德意志農民與市民遷往易北河以東的斯拉夫地區。城市興起並取得特許權，俗話說「城市的空氣使人自由」：農奴在城裡住滿一年零一天就能獲得自由。',
        en:'Population growth drove the “eastward settlement” of German peasants and townsfolk into Slavic lands beyond the Elbe. Towns rose and won charters, and the saying went that “town air makes you free”: a serf who lived in a town for a year and a day gained his freedom.',
        fr:'La croissance démographique pousse paysans et bourgeois allemands à s’installer en terres slaves au-delà de l’Elbe. Les villes se multiplient et obtiennent des chartes, et l’on dit que « l’air de la ville rend libre » : un serf qui y vit un an et un jour devient libre.' },
      culture:{ zh:'施派爾、沃姆斯、美因茲的羅馬式大教堂拔地而起。中古高地德語的史詩《尼伯龍根之歌》與吟遊詩人瓦爾特的抒情詩，是德語文學最早的高峰。',
        en:'The Romanesque cathedrals of Speyer, Worms and Mainz rose. The Middle High German epic, the Nibelungenlied, and the love songs of Walther von der Vogelweide were the first peaks of German literature.',
        fr:'Les cathédrales romanes de Spire, Worms et Mayence s’élèvent. L’épopée en moyen haut allemand du Nibelungenlied et les chansons de Walther von der Vogelweide sont les premiers sommets de la littérature allemande.' },
      world:{ zh:'皇帝的目光始終在義大利，與教宗和義大利城市反覆交戰。紅鬍子與腓特烈二世都參加十字軍，條頓騎士團則在波羅的海沿岸建立自己的國家。',
        en:'The emperors’ eyes were always on Italy, where they fought the popes and the Italian cities again and again. Barbarossa and Frederick II both went on crusade, and the Teutonic Order carved out its own state on the Baltic coast.',
        fr:'Le regard des empereurs reste tourné vers l’Italie, où ils combattent sans cesse papes et cités italiennes. Barberousse et Frédéric II partent en croisade, et l’ordre Teutonique se taille un État sur la côte balte.' },
    }
  },
  {
    id:'latemedieval', icon:'⚓', start:1250, end:1517, world:'renaissance_exploration',
    name:{ zh:'中世紀晚期：諸侯、漢薩與印刷術', en:'The Late Middle Ages: Princes, Hansa and Print', fr:'La fin du Moyen Âge : princes, Hanse et imprimerie' },
    summary:{ zh:'大空位時期之後，哈布斯堡、盧森堡與維特爾斯巴赫家族輪流擔任國王。1356 年的《金璽詔書》確立由七位選帝侯選出國王。北方的漢薩同盟控制波羅的海貿易，南方的奧格斯堡、紐倫堡富甲一方；十五世紀中葉，古騰堡在美因茲發明活字印刷，改變了整個歐洲。',
      en:'After the Interregnum, the Habsburg, Luxembourg and Wittelsbach families took turns on the throne. The Golden Bull of 1356 fixed that seven prince-electors would choose the king. In the north the Hanseatic League ruled Baltic trade, while Augsburg and Nuremberg in the south grew rich; in the mid-fifteenth century Gutenberg’s movable type, in Mainz, transformed all of Europe.',
      fr:'Après l’Interrègne, les Habsbourg, les Luxembourg et les Wittelsbach se succèdent sur le trône. La Bulle d’or de 1356 confie l’élection du roi à sept princes-électeurs. Au nord, la Hanse domine le commerce de la Baltique, tandis qu’Augsbourg et Nuremberg s’enrichissent au sud ; au milieu du XVᵉ siècle, l’imprimerie à caractères mobiles de Gutenberg, à Mayence, transforme toute l’Europe.' },
    events:[
      { y:1273, zh:'哈布斯堡的魯道夫當選國王，大空位時期結束', en:'Rudolf of Habsburg is elected king, ending the Interregnum', fr:'Rodolphe de Habsbourg est élu roi : fin de l’Interrègne' },
      { y:1348, zh:'黑死病來襲；查理四世在布拉格創辦帝國第一所大學', en:'The Black Death strikes; Charles IV founds the empire’s first university in Prague', fr:'La peste noire frappe ; Charles IV fonde à Prague la première université de l’Empire' },
      { y:1356, zh:'《金璽詔書》；漢薩城市召開第一次全體大會', en:'The Golden Bull; the first general diet of the Hanseatic towns', fr:'La Bulle d’or ; première diète générale des villes hanséatiques' },
      { y:1415, zh:'康士坦茲公會議燒死揚·胡斯', en:'The Council of Constance burns Jan Hus', fr:'Le concile de Constance fait brûler Jan Hus' },
      { y:1455, c:true, zh:'古騰堡聖經印成', en:'The Gutenberg Bible is printed', fr:'Impression de la Bible de Gutenberg' },
      { y:1495, zh:'沃姆斯帝國議會宣布「永久和平」，禁止私戰', en:'The Diet of Worms proclaims the “Perpetual Peace”, outlawing private feuds', fr:'La diète de Worms proclame la « paix perpétuelle » et interdit les guerres privées' },
    ],
    themes:{
      state:{ zh:'《金璽詔書》讓美因茲、科隆、特里爾三位大主教與四位世俗諸侯成為選帝侯，國王的權力依賴他們的支持。帝國議會逐漸成形，但帝國仍是數百個諸侯國、主教領地與自由城市的拼圖。',
        en:'The Golden Bull made the archbishops of Mainz, Cologne and Trier and four lay princes the electors, and the king depended on their support. The Imperial Diet took shape, but the empire remained a patchwork of hundreds of principalities, prince-bishoprics and free cities.',
        fr:'La Bulle d’or fait des archevêques de Mayence, Cologne et Trèves et de quatre princes laïcs les électeurs, dont dépend le roi. La diète d’Empire prend forme, mais l’Empire reste une mosaïque de centaines de principautés, de principautés ecclésiastiques et de villes libres.' },
      faith:{ zh:'教會內部要求改革的聲音越來越大。波希米亞的胡斯批評教會腐敗，被康士坦茲公會議以異端罪燒死，引發長年的胡斯戰爭。贖罪券的買賣則讓不少人不滿。',
        en:'Calls for reform within the Church grew louder. In Bohemia Jan Hus attacked clerical corruption and was burned as a heretic by the Council of Constance, sparking years of Hussite wars. The sale of indulgences angered many.',
        fr:'Les appels à la réforme de l’Église se font plus pressants. En Bohême, Jan Hus dénonce la corruption du clergé et est brûlé comme hérétique par le concile de Constance, ce qui déclenche des années de guerres hussites. Le commerce des indulgences en irrite beaucoup.' },
      society:{ zh:'漢薩同盟以呂北克為首，串連近兩百個城市，壟斷北海與波羅的海的鯡魚、木材、毛皮與穀物貿易。南德的富格爾家族成為全歐洲最富有的銀行家，借錢給皇帝與教宗。',
        en:'The Hanseatic League, led by Lübeck, linked up to some two hundred towns and dominated the North Sea and Baltic trade in herring, timber, furs and grain. In the south the Fugger family became Europe’s richest bankers, lending to emperors and popes.',
        fr:'La Hanse, menée par Lübeck, relie jusqu’à quelque deux cents villes et domine le commerce du hareng, du bois, des fourrures et du blé en mer du Nord et en Baltique. Au sud, les Fugger deviennent les banquiers les plus riches d’Europe et prêtent aux empereurs et aux papes.' },
      culture:{ zh:'古騰堡的活字印刷讓書籍變得便宜，幾十年內歐洲印出數百萬冊書。紐倫堡的杜勒把義大利文藝復興帶進德意志，他的木刻與銅版畫因印刷而傳遍歐洲。',
        en:'Gutenberg’s movable type made books cheap, and within decades millions of volumes had been printed across Europe. Albrecht Dürer of Nuremberg brought the Italian Renaissance north, and printing spread his woodcuts and engravings across Europe.',
        fr:'Les caractères mobiles de Gutenberg rendent les livres bon marché, et en quelques décennies des millions de volumes sont imprimés en Europe. Albrecht Dürer, de Nuremberg, apporte la Renaissance italienne au nord, et l’imprimerie diffuse ses gravures dans toute l’Europe.' },
      world:{ zh:'哈布斯堡家族透過聯姻迅速擴張，馬克西米連一世娶勃艮第的瑪麗，孫子查理五世更繼承了西班牙與其美洲殖民地。俗話說：「讓別人去打仗吧，幸運的奧地利，你去結婚。」',
        en:'The Habsburgs expanded through marriage: Maximilian I wed Mary of Burgundy, and his grandson Charles V inherited Spain and its American colonies too. As the saying went: “Let others wage war; you, happy Austria, marry.”',
        fr:'Les Habsbourg s’étendent par les mariages : Maximilien Iᵉʳ épouse Marie de Bourgogne, et son petit-fils Charles Quint hérite aussi de l’Espagne et de ses colonies d’Amérique. Comme le dit l’adage : « Que les autres fassent la guerre ; toi, heureuse Autriche, marie-toi. »' },
    }
  },
  {
    id:'reformation', icon:'📜', start:1517, end:1648, world:'reformation',
    name:{ zh:'宗教改革與三十年戰爭', en:'Reformation and the Thirty Years’ War', fr:'La Réforme et la guerre de Trente Ans' },
    summary:{ zh:'1517 年路德在威登堡發表《九十五條論綱》，宗教改革迅速擴散，德意志分裂成新教與天主教兩個陣營。1555 年的《奧格斯堡和約》讓各諸侯自行決定領地的宗教，暫時維持和平。1618 年衝突再起，三十年戰爭讓德意志部分地區失去三分之一以上的人口，1648 年的《西發里亞和約》重畫了歐洲秩序。',
      en:'In 1517 Luther published his Ninety-five Theses in Wittenberg; the Reformation spread fast and Germany split into Protestant and Catholic camps. The Peace of Augsburg in 1555 let each prince choose his territory’s faith and kept a fragile peace. Conflict broke out again in 1618, and the Thirty Years’ War cost parts of Germany more than a third of their people before the Peace of Westphalia in 1648 redrew the European order.',
      fr:'En 1517, Luther publie ses quatre-vingt-quinze thèses à Wittenberg ; la Réforme se répand vite et l’Allemagne se divise en camps protestant et catholique. La paix d’Augsbourg de 1555 laisse chaque prince choisir la religion de son territoire et maintient une paix fragile. Le conflit reprend en 1618, et la guerre de Trente Ans coûte à certaines régions plus d’un tiers de leur population avant que les traités de Westphalie de 1648 ne redessinent l’ordre européen.' },
    events:[
      { y:1517, zh:'路德發表《九十五條論綱》', en:'Luther publishes the Ninety-five Theses', fr:'Luther publie les quatre-vingt-quinze thèses' },
      { y:1521, zh:'沃姆斯帝國議會：路德拒絕撤回主張，遭帝國放逐', en:'Diet of Worms: Luther refuses to recant and is outlawed', fr:'Diète de Worms : Luther refuse de se rétracter et est mis au ban de l’Empire' },
      { y:1525, zh:'德意志農民戰爭', en:'The German Peasants’ War', fr:'La guerre des Paysans' },
      { y:1555, zh:'《奧格斯堡和約》：「誰的領地，信誰的宗教」', en:'Peace of Augsburg: “whose realm, his religion”', fr:'Paix d’Augsbourg : « tel prince, telle religion »' },
      { y:1618, zh:'布拉格擲窗事件，三十年戰爭爆發', en:'The Defenestration of Prague starts the Thirty Years’ War', fr:'La défenestration de Prague déclenche la guerre de Trente Ans' },
      { y:1631, zh:'馬德堡遭屠城', en:'The sack of Magdeburg', fr:'Le sac de Magdebourg' },
      { y:1632, by:'Gustavus Adolphus', zh:'呂岑會戰，瑞典國王古斯塔夫二世陣亡', en:'Battle of Lützen: King Gustavus Adolphus of Sweden is killed', fr:'Bataille de Lützen : le roi Gustave-Adolphe de Suède est tué' },
      { y:1648, zh:'《西發里亞和約》', en:'The Peace of Westphalia', fr:'Les traités de Westphalie' },
    ],
    themes:{
      state:{ zh:'宗教改革讓諸侯掌握了領地內的教會與財產，權力更大。《西發里亞和約》承認諸侯幾乎完全的主權，可以自行結盟，皇帝的權力只剩名義。',
        en:'The Reformation gave princes control over the churches and church property in their lands and made them stronger still. The Peace of Westphalia recognised their near-complete sovereignty, including the right to make alliances, leaving the emperor’s power largely nominal.',
        fr:'La Réforme donne aux princes le contrôle des églises et de leurs biens et renforce encore leur pouvoir. Les traités de Westphalie leur reconnaissent une souveraineté presque complète, y compris le droit de conclure des alliances, et le pouvoir de l’empereur devient largement nominal.' },
      faith:{ zh:'路德主張「因信稱義」與「唯獨聖經」，否定教宗的權威。改革很快分裂成路德宗、喀爾文宗等派別；天主教則以特利騰大公會議與耶穌會反擊。德意志從此成為新舊教並存的國家，北方多新教，南方與萊茵地區多天主教。',
        en:'Luther taught justification by faith alone and scripture alone, rejecting the Pope’s authority. The Reformation soon split into Lutheran, Calvinist and other branches, while Catholicism struck back with the Council of Trent and the Jesuits. Germany became a land of two confessions, mostly Protestant in the north and Catholic in the south and the Rhineland.',
        fr:'Luther enseigne le salut par la foi seule et l’Écriture seule, et rejette l’autorité du pape. La Réforme se divise vite en luthériens, calvinistes et autres, tandis que le catholicisme riposte avec le concile de Trente et les jésuites. L’Allemagne devient un pays bi-confessionnel, plutôt protestant au nord, catholique au sud et en Rhénanie.' },
      society:{ zh:'1525 年農民引用聖經要求廢除農奴制，起義被諸侯血腥鎮壓，約七萬人喪生，路德也站在諸侯那邊。三十年戰爭帶來屠殺、飢荒與瘟疫，德意志的人口和經濟花了將近一百年才恢復。',
        en:'In 1525 peasants cited the Bible to demand the end of serfdom; the princes crushed the revolt in blood, killing some 70,000, and Luther sided with them. The Thirty Years’ War brought massacre, famine and plague, and Germany’s population and economy took nearly a century to recover.',
        fr:'En 1525, des paysans invoquent la Bible pour exiger la fin du servage ; les princes écrasent la révolte dans le sang, faisant quelque 70 000 morts, et Luther se range de leur côté. La guerre de Trente Ans apporte massacres, famines et épidémies, et il faut près d’un siècle à l’Allemagne pour s’en remettre.' },
      culture:{ zh:'路德把聖經譯成德文，又藉印刷術廣為流傳，為現代標準德語打下基礎。他也寫了許多讚美詩，讓會眾用母語唱歌，影響了日後巴哈的音樂。',
        en:'Luther translated the Bible into German and printing spread it everywhere, laying the foundation of modern standard German. He also wrote hymns for congregations to sing in their own tongue, a tradition that would shape Bach’s music.',
        fr:'Luther traduit la Bible en allemand, et l’imprimerie la diffuse partout, jetant les bases de l’allemand standard moderne. Il écrit aussi des cantiques que les fidèles chantent dans leur langue, tradition qui marquera la musique de Bach.' },
      world:{ zh:'皇帝查理五世同時統治西班牙、尼德蘭與美洲，卻無法阻止宗教改革。三十年戰爭從宗教衝突演變成歐洲列強的戰場，瑞典與法國的軍隊在德意志土地上作戰，和約讓瑞士與荷蘭正式脫離帝國。',
        en:'Emperor Charles V ruled Spain, the Netherlands and the Americas but could not stop the Reformation. The Thirty Years’ War grew from a religious conflict into a battle of the European powers, with Swedish and French armies fighting on German soil, and the peace formally released Switzerland and the Dutch Republic from the empire.',
        fr:'L’empereur Charles Quint règne sur l’Espagne, les Pays-Bas et les Amériques mais ne peut arrêter la Réforme. La guerre de Trente Ans passe du conflit religieux à l’affrontement des puissances européennes, les armées suédoises et françaises combattant sur le sol allemand, et la paix détache formellement la Suisse et les Provinces-Unies de l’Empire.' },
    }
  },
  {
    id:'prussia', icon:'🎼', start:1648, end:1806, world:'enlightenment_revolution',
    name:{ zh:'普魯士崛起與啟蒙時代', en:'The Rise of Prussia and the Enlightenment', fr:'L’essor de la Prusse et les Lumières' },
    summary:{ zh:'戰後的帝國由數百個邦國組成，奧地利的哈布斯堡與新興的普魯士成為兩強。普魯士以軍隊與效率著稱，腓特烈大帝奪下西里西亞，讓普魯士躋身歐洲強權。這也是巴哈、康德、歌德的時代。1806 年，在拿破崙的壓力下，存在了近千年的神聖羅馬帝國宣告解散。',
      en:'After the war the empire was a patchwork of hundreds of states, with Habsburg Austria and the rising kingdom of Prussia as the two great powers. Prussia, known for its army and its efficiency, won Silesia under Frederick the Great and joined the ranks of the European powers. It was also the age of Bach, Kant and Goethe. In 1806, under pressure from Napoleon, the Holy Roman Empire was dissolved after almost a thousand years.',
      fr:'Après la guerre, l’Empire est une mosaïque de centaines d’États, dominée par l’Autriche des Habsbourg et la Prusse montante. La Prusse, réputée pour son armée et son efficacité, conquiert la Silésie sous Frédéric le Grand et rejoint les grandes puissances. C’est aussi l’époque de Bach, de Kant et de Goethe. En 1806, sous la pression de Napoléon, le Saint-Empire est dissous après près de mille ans.' },
    events:[
      { y:1685, zh:'《波茨坦敕令》：普魯士接納法國胡格諾難民', en:'Edict of Potsdam: Prussia welcomes Huguenot refugees from France', fr:'Édit de Potsdam : la Prusse accueille les huguenots français' },
      { y:1701, zh:'普魯士王國成立', en:'The Kingdom of Prussia is proclaimed', fr:'Proclamation du royaume de Prusse' },
      { y:1740, zh:'腓特烈二世即位，入侵西里西亞', en:'Frederick II takes the throne and invades Silesia', fr:'Frédéric II monte sur le trône et envahit la Silésie' },
      { y:1756, zh:'七年戰爭爆發', en:'The Seven Years’ War begins', fr:'Début de la guerre de Sept Ans' },
      { y:1781, zh:'康德出版《純粹理性批判》', en:'Kant publishes the Critique of Pure Reason', fr:'Kant publie la Critique de la raison pure' },
      { y:1803, by:'Francis II', zh:'帝國代表重組：多數教會領地與自由城市被併入大邦', en:'The Imperial Recess absorbs most church lands and free cities into larger states', fr:'Le recès d’Empire intègre la plupart des terres d’Église et des villes libres aux grands États' },
      { y:1806, by:'Francis II', zh:'神聖羅馬帝國解散', en:'The Holy Roman Empire is dissolved', fr:'Dissolution du Saint-Empire' },
    ],
    themes:{
      state:{ zh:'各邦君主仿效路易十四建立專制統治與常備軍。普魯士的「士兵國王」把國家預算大多投入軍隊，人說普魯士「不是一個擁有軍隊的國家，而是一支擁有國家的軍隊」。腓特烈大帝則自稱「國家的第一僕人」，推行開明專制。',
        en:'German rulers copied Louis XIV, building absolutist states and standing armies. Prussia’s “Soldier King” poured most of the budget into the army, and it was said that Prussia was “not a state with an army but an army with a state”. Frederick the Great called himself “the first servant of the state” and practised enlightened absolutism.',
        fr:'Les princes allemands imitent Louis XIV et bâtissent États absolutistes et armées permanentes. Le « Roi-Sergent » de Prusse consacre l’essentiel du budget à l’armée, et l’on dit que la Prusse n’est « pas un État doté d’une armée, mais une armée dotée d’un État ». Frédéric le Grand se dit « premier serviteur de l’État » et pratique le despotisme éclairé.' },
      faith:{ zh:'普魯士國王信奉喀爾文宗，人民多屬路德宗，國家因此奉行宗教寬容，接納法國的胡格諾派與其他難民。虔敬主義強調個人的內心信仰與社會慈善，在哈勒創辦了孤兒院與學校。',
        en:'Prussia’s kings were Calvinist and most of their subjects Lutheran, so the state practised religious toleration and welcomed French Huguenots and other refugees. Pietism stressed inner faith and charity, founding orphanages and schools in Halle.',
        fr:'Les rois de Prusse sont calvinistes et la plupart de leurs sujets luthériens : l’État pratique donc la tolérance et accueille huguenots français et autres réfugiés. Le piétisme met l’accent sur la foi intérieure et la charité, fondant orphelinats et écoles à Halle.' },
      society:{ zh:'易北河以東的容克貴族在大莊園上役使農奴，也是普魯士軍官團的來源。腓特烈大帝推廣種植馬鈴薯以對抗饑荒，普魯士在 1763 年推行義務教育的法令。',
        en:'East of the Elbe the Junker nobility worked great estates with serf labour and supplied Prussia’s officer corps. Frederick the Great promoted the potato against famine, and Prussia decreed compulsory schooling in 1763.',
        fr:'À l’est de l’Elbe, les junkers exploitent de grands domaines avec des serfs et fournissent le corps des officiers prussiens. Frédéric le Grand encourage la pomme de terre contre la famine, et la Prusse décrète l’instruction obligatoire en 1763.' },
      culture:{ zh:'巴哈在萊比錫寫下大量教會音樂，韓德爾、莫札特與年輕的貝多芬都出自德語世界。康德回答「什麼是啟蒙」：「要有勇氣運用你自己的理智。」歌德與席勒在威瑪開創德國古典文學。',
        en:'Bach wrote much of his church music in Leipzig, and Handel, Mozart and the young Beethoven all came from the German-speaking world. Kant answered the question “What is Enlightenment?” with “Have the courage to use your own understanding.” Goethe and Schiller founded Weimar Classicism.',
        fr:'Bach compose à Leipzig une grande partie de sa musique sacrée, et Haendel, Mozart et le jeune Beethoven viennent tous du monde germanophone. À la question « Qu’est-ce que les Lumières ? », Kant répond : « Aie le courage de te servir de ton propre entendement. » Goethe et Schiller fondent le classicisme de Weimar.' },
      world:{ zh:'1683 年鄂圖曼軍隊第二次圍攻維也納被擊退，哈布斯堡隨後向東南擴張。普魯士與奧地利為了西里西亞三度交戰，兩強的競爭從此主導德意志政治一百多年。法國大革命戰爭中，萊茵河左岸被法國併吞。',
        en:'The Ottoman second siege of Vienna was beaten off in 1683, and the Habsburgs then expanded south-east. Prussia and Austria fought three wars over Silesia, and their rivalry would dominate German politics for more than a century. In the French Revolutionary Wars the left bank of the Rhine was annexed by France.',
        fr:'Le second siège ottoman de Vienne est repoussé en 1683, et les Habsbourg s’étendent ensuite vers le sud-est. La Prusse et l’Autriche se livrent trois guerres pour la Silésie, et leur rivalité domine la politique allemande pendant plus d’un siècle. Pendant les guerres de la Révolution, la rive gauche du Rhin est annexée par la France.' },
    }
  },
  {
    id:'unification', icon:'⚙️', start:1806, end:1871, world:'industrial',
    name:{ zh:'從拿破崙到統一', en:'From Napoleon to Unification', fr:'De Napoléon à l’unification' },
    summary:{ zh:'拿破崙擊敗普魯士、重畫德意志地圖，反而激起德意志民族主義。拿破崙垮台後成立鬆散的德意志邦聯，1834 年的關稅同盟則先在經濟上統一了大部分邦國。1848 年革命想建立自由統一的德國卻失敗；最後由俾斯麥以「鐵與血」，經過三場戰爭完成統一。',
      en:'Napoleon crushed Prussia and redrew the map of Germany, stirring German nationalism in the process. After his fall a loose German Confederation was set up, and the Customs Union of 1834 united most states economically first. The revolution of 1848 tried and failed to create a free and united Germany; in the end Bismarck achieved unification by “iron and blood” through three wars.',
      fr:'Napoléon écrase la Prusse et redessine la carte de l’Allemagne, éveillant au passage le nationalisme allemand. Après sa chute naît une Confédération germanique lâche, et l’union douanière de 1834 unifie d’abord économiquement la plupart des États. La révolution de 1848 tente en vain de créer une Allemagne libre et unie ; c’est finalement Bismarck qui réalise l’unité « par le fer et par le sang », au prix de trois guerres.' },
    events:[
      { y:1806, zh:'耶拿會戰，普魯士被拿破崙擊潰', en:'Battle of Jena: Napoleon crushes Prussia', fr:'Bataille d’Iéna : Napoléon écrase la Prusse' },
      { y:1813, zh:'萊比錫「民族會戰」擊敗拿破崙', en:'The “Battle of the Nations” at Leipzig defeats Napoleon', fr:'La « bataille des Nations » à Leipzig bat Napoléon' },
      { y:1815, zh:'維也納會議成立德意志邦聯', en:'The Congress of Vienna creates the German Confederation', fr:'Le congrès de Vienne crée la Confédération germanique' },
      { y:1834, zh:'德意志關稅同盟成立', en:'The German Customs Union (Zollverein) is founded', fr:'Création de l’union douanière allemande (Zollverein)' },
      { y:1835, zh:'第一條德國鐵路：紐倫堡至菲爾特', en:'Germany’s first railway: Nuremberg to Fürth', fr:'Premier chemin de fer allemand : Nuremberg–Fürth' },
      { y:1848, zh:'三月革命，法蘭克福國民議會召開', en:'March Revolution: the Frankfurt National Assembly meets', fr:'Révolution de Mars : réunion du Parlement de Francfort' },
      { y:1862, zh:'俾斯麥出任普魯士首相，發表「鐵與血」演說', en:'Bismarck becomes Prussian minister-president and gives his “iron and blood” speech', fr:'Bismarck devient ministre-président de Prusse et prononce son discours « le fer et le sang »' },
      { y:1866, zh:'普奧戰爭，奧地利被排除在德意志之外', en:'Austro-Prussian War: Austria is shut out of Germany', fr:'Guerre austro-prussienne : l’Autriche est exclue de l’Allemagne' },
      { y:1870, zh:'普法戰爭爆發', en:'The Franco-Prussian War breaks out', fr:'Début de la guerre franco-prussienne' },
    ],
    themes:{
      state:{ zh:'拿破崙把三百多個邦國合併成約四十個，德意志邦聯則由奧地利主導。1848 年法蘭克福議會制定憲法，想請普魯士國王當德意志皇帝，卻被他拒絕。俾斯麥改用戰爭：先打丹麥，再打奧地利，最後打法國。',
        en:'Napoleon merged some three hundred states into about forty, and the German Confederation was led by Austria. In 1848 the Frankfurt Parliament drafted a constitution and offered the imperial crown to the King of Prussia, who refused it. Bismarck turned to war instead: first Denmark, then Austria, finally France.',
        fr:'Napoléon fusionne quelque trois cents États en une quarantaine, et la Confédération germanique est dominée par l’Autriche. En 1848, le Parlement de Francfort rédige une constitution et offre la couronne impériale au roi de Prusse, qui la refuse. Bismarck choisit la guerre : contre le Danemark, puis l’Autriche, enfin la France.' },
      faith:{ zh:'1817 年宗教改革三百週年時，普魯士把路德宗與喀爾文宗合併為聯合教會。天主教在南德與萊茵地區仍有強大影響，這也是普魯士主導統一時的一條暗線。',
        en:'For the Reformation’s three-hundredth anniversary in 1817, Prussia merged its Lutheran and Calvinist churches into a single Union church. Catholicism remained strong in the south and the Rhineland, a hidden fault line under Prussian-led unification.',
        fr:'Pour le tricentenaire de la Réforme, en 1817, la Prusse fusionne ses Églises luthérienne et réformée en une Église unie. Le catholicisme reste fort au sud et en Rhénanie, ligne de fracture cachée sous l’unification menée par la Prusse.' },
      society:{ zh:'普魯士在 1807 年後廢除農奴制，推行城市自治與軍事改革。關稅同盟與鐵路帶動工業化，魯爾區的煤與鋼迅速成長；1840 年代的饑荒則讓大批德國人移民美國。',
        en:'From 1807 Prussia abolished serfdom and reformed town government and the army. The Customs Union and the railways drove industrialisation, and coal and steel boomed in the Ruhr; the hungry 1840s sent huge numbers of Germans emigrating to America.',
        fr:'À partir de 1807, la Prusse abolit le servage et réforme les villes et l’armée. L’union douanière et le chemin de fer stimulent l’industrialisation, et le charbon et l’acier de la Ruhr explosent ; les famines des années 1840 poussent de très nombreux Allemands à émigrer en Amérique.' },
      culture:{ zh:'浪漫主義興起：格林兄弟蒐集民間童話，黑格爾的哲學、貝多芬晚期與舒伯特的音樂都在此時。洪堡德創辦柏林大學，結合教學與研究的模式影響了全世界的大學。',
        en:'Romanticism flourished: the Brothers Grimm collected folk tales, and this was the age of Hegel’s philosophy and the music of late Beethoven and Schubert. Wilhelm von Humboldt founded the University of Berlin, whose union of teaching and research became a model for universities worldwide.',
        fr:'Le romantisme s’épanouit : les frères Grimm recueillent les contes populaires, et c’est l’époque de la philosophie de Hegel et de la musique du dernier Beethoven et de Schubert. Wilhelm von Humboldt fonde l’université de Berlin, dont l’alliance de l’enseignement et de la recherche devient un modèle mondial.' },
      world:{ zh:'德意志的統一改變了歐洲的權力平衡。普法戰爭中法國戰敗，割讓亞爾薩斯與洛林，為日後的仇恨埋下種子。',
        en:'German unification upset the European balance of power. France, defeated in the Franco-Prussian War, had to give up Alsace and Lorraine, sowing the seeds of later enmity.',
        fr:'L’unification allemande bouleverse l’équilibre européen. La France, vaincue en 1870, doit céder l’Alsace et la Lorraine, semant les germes d’une hostilité durable.' },
    }
  },
  {
    id:'kaiserreich', icon:'🏭', start:1871, end:1918, world:'industrial',
    name:{ zh:'德意志帝國', en:'The German Empire', fr:'L’Empire allemand' },
    summary:{ zh:'1871 年德意志帝國在凡爾賽宮鏡廳宣告成立，普魯士國王成為德意志皇帝。帝國迅速成為歐洲工業與科學的強國，俾斯麥一面打壓天主教會與社會主義者，一面建立世界第一套社會保險。威廉二世罷黜俾斯麥後追求「陽光下的地盤」，最後把德國帶進第一次世界大戰，帝國在戰敗中崩潰。',
      en:'The German Empire was proclaimed in the Hall of Mirrors at Versailles in 1871, with the King of Prussia as German Emperor. It quickly became Europe’s industrial and scientific powerhouse; Bismarck fought the Catholic Church and the socialists while creating the world’s first social insurance. After dismissing Bismarck, Wilhelm II sought a “place in the sun” and led Germany into the First World War, in whose defeat the empire collapsed.',
      fr:'L’Empire allemand est proclamé en 1871 dans la galerie des Glaces de Versailles, le roi de Prusse devenant empereur allemand. Il devient vite la grande puissance industrielle et scientifique de l’Europe ; Bismarck combat l’Église catholique et les socialistes tout en créant la première assurance sociale du monde. Après avoir renvoyé Bismarck, Guillaume II réclame une « place au soleil » et entraîne l’Allemagne dans la Première Guerre mondiale, dans la défaite de laquelle l’Empire s’effondre.' },
    events:[
      { y:1871, zh:'德意志帝國在凡爾賽宮宣告成立', en:'The German Empire is proclaimed at Versailles', fr:'Proclamation de l’Empire allemand à Versailles' },
      { y:1878, zh:'《反社會黨人法》', en:'The Anti-Socialist Laws', fr:'Les lois antisocialistes' },
      { y:1883, zh:'世界第一套強制健康保險', en:'The world’s first compulsory health insurance', fr:'La première assurance maladie obligatoire du monde' },
      { y:1884, zh:'德國開始取得非洲與太平洋殖民地；柏林會議召開', en:'Germany acquires colonies in Africa and the Pacific; the Berlin Conference opens', fr:'L’Allemagne acquiert des colonies en Afrique et dans le Pacifique ; ouverture de la conférence de Berlin' },
      { y:1888, zh:'「三皇之年」，威廉二世即位', en:'The “Year of Three Emperors”: Wilhelm II takes the throne', fr:'L’« année des trois empereurs » : Guillaume II monte sur le trône' },
      { y:1890, zh:'威廉二世罷黜俾斯麥', en:'Wilhelm II dismisses Bismarck', fr:'Guillaume II renvoie Bismarck' },
      { y:1904, zh:'德屬西南非的赫雷羅與納馬族大屠殺', en:'Genocide of the Herero and Nama in German South West Africa', fr:'Génocide des Héréros et des Namas dans le Sud-Ouest africain allemand' },
      { y:1914, zh:'第一次世界大戰爆發', en:'The First World War breaks out', fr:'Début de la Première Guerre mondiale' },
      { y:1918, by:'Wilhelm II', zh:'十一月革命，威廉二世退位，德國投降', en:'November Revolution: Wilhelm II abdicates and Germany surrenders', fr:'Révolution de novembre : Guillaume II abdique et l’Allemagne capitule' },
    ],
    themes:{
      state:{ zh:'帝國是由二十五個邦組成的聯邦，帝國議會由男性普選產生，但宰相只對皇帝負責，軍隊不受議會控制。普魯士在帝國中占了大部分的土地與人口。',
        en:'The empire was a federation of twenty-five states with a Reichstag elected by universal male suffrage, but the chancellor answered only to the emperor and the army escaped parliamentary control. Prussia made up most of its land and people.',
        fr:'L’Empire est une fédération de vingt-cinq États dotée d’un Reichstag élu au suffrage universel masculin, mais le chancelier ne répond qu’à l’empereur et l’armée échappe au contrôle parlementaire. La Prusse représente l’essentiel du territoire et de la population.' },
      faith:{ zh:'俾斯麥發動「文化鬥爭」，限制天主教會的學校與神職人員，數百名神父被捕或流亡，結果反而讓天主教中央黨更強大。猶太人在 1871 年取得完全平等的公民權，反猶主義卻也在此時以新的形式出現。',
        en:'Bismarck’s Kulturkampf curbed Catholic schools and clergy, jailing or exiling hundreds of priests, but only strengthened the Catholic Centre Party. Jews won full civil equality in 1871, yet antisemitism took new forms at the same time.',
        fr:'Le Kulturkampf de Bismarck restreint écoles et clergé catholiques, emprisonnant ou exilant des centaines de prêtres, mais ne fait que renforcer le Zentrum catholique. Les Juifs obtiennent l’égalité civique complète en 1871, mais l’antisémitisme prend au même moment des formes nouvelles.' },
      society:{ zh:'德國在化學、電機與鋼鐵領域超越英國。俾斯麥為了削弱社會主義，在 1880 年代推出健康、意外與老年保險；社會民主黨仍在 1912 年成為帝國議會第一大黨。',
        en:'Germany overtook Britain in chemicals, electrical engineering and steel. To undercut socialism, Bismarck introduced health, accident and old-age insurance in the 1880s; even so, the Social Democrats became the largest party in the Reichstag in 1912.',
        fr:'L’Allemagne dépasse le Royaume-Uni dans la chimie, l’électrotechnique et l’acier. Pour affaiblir le socialisme, Bismarck crée dans les années 1880 les assurances maladie, accidents et vieillesse ; les sociaux-démocrates n’en deviennent pas moins le premier parti du Reichstag en 1912.' },
      culture:{ zh:'德國大學與實驗室領先世界：倫琴發現 X 光，普朗克提出量子理論，愛因斯坦在 1905 年發表相對論。尼采的哲學、華格納的歌劇與佛洛伊德的德語著作，都深刻影響了二十世紀。',
        en:'German universities and laboratories led the world: Röntgen discovered X-rays, Planck proposed quantum theory and Einstein published relativity in 1905. Nietzsche’s philosophy, Wagner’s operas and Freud’s German writings shaped the twentieth century.',
        fr:'Les universités et laboratoires allemands dominent le monde : Röntgen découvre les rayons X, Planck propose la théorie des quanta et Einstein publie la relativité en 1905. La philosophie de Nietzsche, les opéras de Wagner et les écrits de Freud en allemand marquent profondément le XXᵉ siècle.' },
      world:{ zh:'俾斯麥以複雜的同盟體系孤立法國、維持和平。威廉二世卻放棄與俄國的條約，並大建海軍挑戰英國，德國最終與奧匈帝國一起面對英、法、俄三國。1914 年德國入侵比利時，第一次世界大戰全面爆發。',
        en:'Bismarck kept the peace by isolating France within a web of alliances. Wilhelm II dropped the treaty with Russia and built a battle fleet to challenge Britain, leaving Germany and Austria-Hungary facing Britain, France and Russia together. In 1914 Germany invaded Belgium and the First World War engulfed Europe.',
        fr:'Bismarck maintient la paix en isolant la France dans un réseau d’alliances. Guillaume II abandonne le traité avec la Russie et construit une flotte pour défier le Royaume-Uni, si bien que l’Allemagne et l’Autriche-Hongrie se retrouvent face au Royaume-Uni, à la France et à la Russie réunis. En 1914, l’Allemagne envahit la Belgique et la Première Guerre mondiale embrase l’Europe.' },
    }
  },
  {
    id:'weimar', icon:'🎭', start:1918, end:1933, world:'worldwar',
    name:{ zh:'威瑪共和', en:'The Weimar Republic', fr:'La république de Weimar' },
    summary:{ zh:'帝國崩潰後，國民議會在威瑪制定了當時最民主的憲法之一。共和國卻背負戰敗與《凡爾賽條約》的屈辱，左右兩派的暴動與 1923 年的惡性通膨幾乎讓它解體。二十年代中期短暫穩定，柏林成為歐洲的文化之都；1929 年的經濟大恐慌之後，納粹黨迅速壯大。',
      en:'After the empire collapsed, a National Assembly in Weimar drafted one of the most democratic constitutions of its day. Yet the republic carried the stigma of defeat and the Treaty of Versailles, and uprisings from left and right and the hyperinflation of 1923 nearly destroyed it. A brief stability in the mid-twenties made Berlin Europe’s cultural capital; after the Great Depression of 1929, the Nazi Party grew rapidly.',
      fr:'Après l’effondrement de l’Empire, une Assemblée nationale réunie à Weimar rédige l’une des constitutions les plus démocratiques de son temps. Mais la république porte le poids de la défaite et du traité de Versailles, et les soulèvements de gauche et de droite comme l’hyperinflation de 1923 manquent de l’emporter. Une brève stabilité au milieu des années 1920 fait de Berlin la capitale culturelle de l’Europe ; après la crise de 1929, le parti nazi grandit à toute vitesse.' },
    events:[
      { y:1919, zh:'斯巴達克斯起義被鎮壓；威瑪憲法通過；簽署《凡爾賽條約》', en:'The Spartacist uprising is crushed; the Weimar Constitution is adopted; the Treaty of Versailles is signed', fr:'Écrasement de la révolte spartakiste ; adoption de la Constitution de Weimar ; signature du traité de Versailles' },
      { y:1920, zh:'卡普政變失敗', en:'The Kapp Putsch fails', fr:'Échec du putsch de Kapp' },
      { y:1923, zh:'法國占領魯爾區；惡性通膨；希特勒在慕尼黑發動啤酒館政變', en:'France occupies the Ruhr; hyperinflation; Hitler’s Beer Hall Putsch in Munich', fr:'La France occupe la Ruhr ; hyperinflation ; putsch de la Brasserie de Hitler à Munich' },
      { y:1926, by:'Gustav Stresemann', zh:'德國加入國際聯盟', en:'Germany joins the League of Nations', fr:'L’Allemagne entre à la Société des Nations' },
      { y:1929, zh:'經濟大恐慌波及德國', en:'The Great Depression hits Germany', fr:'La Grande Dépression frappe l’Allemagne' },
      { y:1932, by:'Paul von Hindenburg', zh:'納粹黨成為國會第一大黨', en:'The Nazis become the largest party in the Reichstag', fr:'Les nazis deviennent le premier parti du Reichstag' },
    ],
    themes:{
      state:{ zh:'威瑪憲法給了女性投票權，採用比例代表制，但小黨林立，內閣平均不到一年就更換。民選總統擁有緊急命令權，1930 年後政府越來越依賴總統命令統治，而非國會。',
        en:'The Weimar Constitution gave women the vote and used proportional representation, but splinter parties multiplied and cabinets lasted on average less than a year. The elected president held emergency powers, and after 1930 governments ruled more and more by presidential decree rather than through parliament.',
        fr:'La Constitution de Weimar donne le vote aux femmes et adopte la proportionnelle, mais les petits partis se multiplient et les gouvernements durent en moyenne moins d’un an. Le président élu dispose de pouvoirs d’exception, et après 1930 on gouverne de plus en plus par décret présidentiel plutôt que par le Parlement.' },
      faith:{ zh:'憲法宣布政教分離，但兩大教會仍享有徵收教會稅等特權，這個制度沿用至今。柏林的猶太社群在科學、文化與商業界都十分活躍。',
        en:'The constitution separated church and state, yet the two great churches kept privileges such as the church tax, a system still in place today. Berlin’s Jewish community thrived in science, culture and business.',
        fr:'La Constitution sépare l’Église et l’État, mais les deux grandes Églises conservent des privilèges comme l’impôt ecclésiastique, système toujours en vigueur. La communauté juive de Berlin est très active dans les sciences, la culture et les affaires.' },
      society:{ zh:'1923 年一條麵包要價上千億馬克，中產階級的積蓄化為烏有。美國貸款帶來短暫繁榮，但 1929 年後資金撤離，1932 年失業人口超過六百萬。',
        en:'In 1923 a loaf of bread cost hundreds of billions of marks and middle-class savings were wiped out. American loans brought a brief boom, but after 1929 the money was withdrawn and by 1932 more than six million were unemployed.',
        fr:'En 1923, une miche de pain coûte des centaines de milliards de marks et l’épargne des classes moyennes est anéantie. Les prêts américains apportent un bref essor, mais après 1929 les capitaux se retirent et en 1932 on compte plus de six millions de chômeurs.' },
      culture:{ zh:'威瑪文化光芒四射：包浩斯開創現代設計，表現主義電影《大都會》、布萊希特的劇場、湯瑪斯·曼的小說，柏林的卡巴萊與夜生活聞名歐洲。',
        en:'Weimar culture blazed: the Bauhaus invented modern design, alongside the expressionist film Metropolis, Brecht’s theatre, Thomas Mann’s novels, and Berlin cabarets and nightlife famous across Europe.',
        fr:'La culture de Weimar rayonne : le Bauhaus invente le design moderne, aux côtés du film expressionniste Metropolis, du théâtre de Brecht, des romans de Thomas Mann et des cabarets berlinois célèbres dans toute l’Europe.' },
      world:{ zh:'《凡爾賽條約》要求德國承認戰爭責任、割地並支付鉅額賠款，被許多德國人視為「強加的和平」。外交部長施特雷澤曼透過《羅加諾公約》與法國和解，德國重返國際社會。',
        en:'The Treaty of Versailles made Germany accept guilt for the war, cede territory and pay heavy reparations, and many Germans saw it as a “dictated peace”. Foreign Minister Stresemann reconciled with France through the Locarno treaties and brought Germany back into the international community.',
        fr:'Le traité de Versailles impose à l’Allemagne la responsabilité de la guerre, des pertes territoriales et de lourdes réparations, et beaucoup d’Allemands y voient une « paix dictée ». Le ministre des Affaires étrangères Stresemann se réconcilie avec la France par les accords de Locarno et ramène l’Allemagne dans la communauté internationale.' },
    }
  },
  {
    id:'nazi', icon:'🕯️', start:1933, end:1945, world:'worldwar',
    name:{ zh:'納粹德國', en:'Nazi Germany', fr:'L’Allemagne nazie' },
    summary:{ zh:'1933 年希特勒被任命為總理，幾個月內就廢除民主、取締其他政黨。納粹政權迫害猶太人與異議者，1939 年入侵波蘭，引爆第二次世界大戰。戰爭期間，納粹有系統地屠殺了約六百萬名歐洲猶太人，以及大量的羅姆人、身心障礙者與其他受害者。1945 年德國無條件投降，國家淪為廢墟。',
      en:'Hitler was appointed chancellor in 1933 and within months had abolished democracy and banned all other parties. The regime persecuted Jews and opponents, and in 1939 invaded Poland, setting off the Second World War. During the war the Nazis systematically murdered some six million European Jews, along with Roma, disabled people and many other victims. In 1945 Germany surrendered unconditionally, a country in ruins.',
      fr:'Hitler est nommé chancelier en 1933 et, en quelques mois, abolit la démocratie et interdit tous les autres partis. Le régime persécute Juifs et opposants et envahit la Pologne en 1939, déclenchant la Seconde Guerre mondiale. Pendant la guerre, les nazis assassinent systématiquement quelque six millions de Juifs d’Europe, ainsi que des Roms, des personnes handicapées et bien d’autres victimes. En 1945, l’Allemagne capitule sans conditions, un pays en ruines.' },
    events:[
      { y:1933, zh:'希特勒出任總理；國會縱火案；《授權法》通過', en:'Hitler becomes chancellor; the Reichstag fire; the Enabling Act is passed', fr:'Hitler devient chancelier ; incendie du Reichstag ; vote de la loi des pleins pouvoirs' },
      { y:1935, zh:'《紐倫堡法案》剝奪猶太人的公民權', en:'The Nuremberg Laws strip Jews of citizenship', fr:'Les lois de Nuremberg privent les Juifs de la citoyenneté' },
      { y:1936, zh:'柏林奧運；德軍進駐萊茵非軍事區', en:'The Berlin Olympics; troops march into the demilitarised Rhineland', fr:'Jeux olympiques de Berlin ; remilitarisation de la Rhénanie' },
      { y:1938, zh:'併吞奧地利；「水晶之夜」全國性迫害猶太人', en:'Annexation of Austria; the Kristallnacht pogrom', fr:'Annexion de l’Autriche ; pogrom de la Nuit de cristal' },
      { y:1939, zh:'入侵波蘭，第二次世界大戰爆發', en:'Invasion of Poland: the Second World War begins', fr:'Invasion de la Pologne : début de la Seconde Guerre mondiale' },
      { y:1942, zh:'萬湖會議協調「最終解決方案」', en:'The Wannsee Conference coordinates the “Final Solution”', fr:'La conférence de Wannsee coordonne la « solution finale »' },
      { y:1943, zh:'史達林格勒戰敗；白玫瑰成員被處決', en:'Defeat at Stalingrad; members of the White Rose are executed', fr:'Défaite de Stalingrad ; exécution des membres de la Rose blanche' },
      { y:1944, zh:'七二〇刺殺希特勒行動失敗', en:'The 20 July plot to kill Hitler fails', fr:'Échec de l’attentat du 20 juillet contre Hitler' },
      { y:1945, zh:'德國無條件投降', en:'Germany surrenders unconditionally', fr:'L’Allemagne capitule sans conditions' },
    ],
    themes:{
      state:{ zh:'納粹以「一體化」消滅各邦自治、工會與政黨，蓋世太保與親衛隊監控社會，集中營關押政敵。法治被元首的意志取代，國家機器全面服從於種族意識形態與戰爭。',
        en:'Through “coordination” the Nazis abolished the states’ autonomy, the unions and the parties; the Gestapo and the SS policed society and concentration camps held opponents. The rule of law gave way to the Führer’s will, and the whole state served racial ideology and war.',
        fr:'Par la « mise au pas », les nazis suppriment l’autonomie des Länder, les syndicats et les partis ; la Gestapo et la SS surveillent la société et les camps de concentration enferment les opposants. L’État de droit cède la place à la volonté du Führer, et tout l’appareil d’État sert l’idéologie raciale et la guerre.' },
      faith:{ zh:'納粹與梵蒂岡簽訂協定，又扶植親納粹的「德意志基督徒」。潘霍華等人組成「認信教會」抵抗，潘霍華最後在 1945 年被處死。對猶太人的迫害從歧視、剝奪財產，一路升級為種族滅絕。',
        en:'The Nazis signed a concordat with the Vatican and backed the pro-Nazi “German Christians”. Dietrich Bonhoeffer and others formed the Confessing Church in resistance; Bonhoeffer was executed in 1945. The persecution of the Jews escalated from discrimination and dispossession to genocide.',
        fr:'Les nazis signent un concordat avec le Vatican et soutiennent les « Chrétiens allemands » pronazis. Dietrich Bonhoeffer et d’autres forment l’Église confessante pour résister ; Bonhoeffer est exécuté en 1945. La persécution des Juifs passe de la discrimination et de la spoliation au génocide.' },
      society:{ zh:'軍備擴張與公共工程讓失業迅速下降，卻是以債務與掠奪支撐。戰爭期間，數百萬名強迫勞工被押到德國工廠與農場；戰爭末期，盟軍轟炸讓許多城市化為瓦礫。',
        en:'Rearmament and public works brought unemployment down fast, but on debt and plunder. During the war millions of forced labourers were deported to German factories and farms, and by its end Allied bombing had reduced many cities to rubble.',
        fr:'Le réarmement et les grands travaux font vite reculer le chômage, mais au prix de la dette et du pillage. Pendant la guerre, des millions de travailleurs forcés sont déportés dans les usines et les fermes allemandes, et à la fin les bombardements alliés ont réduit de nombreuses villes en ruines.' },
      culture:{ zh:'1933 年納粹在各大學城公開焚書，「頹廢藝術」被沒收或嘲弄展出。愛因斯坦、湯瑪斯·曼、布萊希特等數十萬人流亡海外，德國的科學與藝術元氣大傷。',
        en:'In 1933 the Nazis staged public book burnings in university towns, and “degenerate art” was seized or put on show to be mocked. Hundreds of thousands, including Einstein, Thomas Mann and Brecht, fled into exile, draining German science and art.',
        fr:'En 1933, les nazis organisent des autodafés dans les villes universitaires, et l’« art dégénéré » est saisi ou exposé pour être raillé. Des centaines de milliers de personnes, dont Einstein, Thomas Mann et Brecht, s’exilent, saignant la science et l’art allemands.' },
      world:{ zh:'希特勒撕毀《凡爾賽條約》，先後併吞奧地利與捷克的蘇台德區，再與蘇聯瓜分波蘭。德軍一度占領歐洲大部分地區，1941 年入侵蘇聯後戰局逆轉，1945 年德國被盟軍從東西兩面攻占。',
        en:'Hitler tore up the Treaty of Versailles, annexed Austria and the Czech Sudetenland, then carved up Poland with the Soviet Union. German armies occupied most of Europe, but the tide turned after the 1941 invasion of the Soviet Union, and in 1945 Germany was overrun from east and west.',
        fr:'Hitler déchire le traité de Versailles, annexe l’Autriche et les Sudètes, puis partage la Pologne avec l’URSS. Les armées allemandes occupent la majeure partie de l’Europe, mais le vent tourne après l’invasion de l’URSS en 1941, et en 1945 l’Allemagne est envahie à l’est comme à l’ouest.' },
    }
  },
  {
    id:'divided', icon:'🧱', start:1945, end:1990, world:'coldwar',
    name:{ zh:'分裂的德國', en:'Divided Germany', fr:'L’Allemagne divisée' },
    summary:{ zh:'戰後德國被四國占領，1949 年分裂為西邊的德意志聯邦共和國與東邊的德意志民主共和國。西德在美國援助與社會市場經濟下創造「經濟奇蹟」，融入西方；東德成為蘇聯陣營的一黨專政國家，1961 年築起柏林圍牆。1989 年東德人民和平革命，圍牆倒下，兩德在 1990 年 10 月 3 日統一。',
      en:'After the war Germany was occupied by four powers, and in 1949 it split into the Federal Republic in the west and the German Democratic Republic in the east. West Germany, helped by American aid and the social market economy, achieved an “economic miracle” and joined the West; East Germany became a one-party state in the Soviet bloc and built the Berlin Wall in 1961. In 1989 East Germans made a peaceful revolution, the Wall fell, and the two states were united on 3 October 1990.',
      fr:'Après la guerre, l’Allemagne est occupée par quatre puissances et se divise en 1949 entre la République fédérale à l’ouest et la République démocratique allemande à l’est. La RFA, aidée par les États-Unis et l’économie sociale de marché, connaît un « miracle économique » et s’ancre à l’Ouest ; la RDA devient un État à parti unique du bloc soviétique et construit le mur de Berlin en 1961. En 1989, les Allemands de l’Est font une révolution pacifique, le Mur tombe, et les deux États s’unissent le 3 octobre 1990.' },
    events:[
      { y:1945, zh:'波茨坦會議決定德國的占領與邊界', en:'The Potsdam Conference settles Germany’s occupation and borders', fr:'La conférence de Potsdam règle l’occupation et les frontières de l’Allemagne' },
      { y:1948, zh:'西區幣制改革；蘇聯封鎖柏林，盟軍空運補給', en:'Currency reform in the west; the Soviet blockade of Berlin and the Allied airlift', fr:'Réforme monétaire à l’Ouest ; blocus soviétique de Berlin et pont aérien allié' },
      { y:1949, zh:'西德與東德相繼成立', en:'The Federal Republic and the GDR are founded', fr:'Fondation de la RFA puis de la RDA' },
      { y:1953, zh:'東德六一七起義被蘇聯坦克鎮壓', en:'The 17 June uprising in East Germany is crushed by Soviet tanks', fr:'Le soulèvement du 17 juin en RDA est écrasé par les chars soviétiques' },
      { y:1961, zh:'東德築起柏林圍牆', en:'East Germany builds the Berlin Wall', fr:'La RDA construit le mur de Berlin' },
      { y:1970, zh:'布蘭特在華沙猶太區起義紀念碑前下跪', en:'Willy Brandt kneels at the Warsaw Ghetto memorial', fr:'Willy Brandt s’agenouille devant le mémorial du ghetto de Varsovie' },
      { y:1972, by:'Willy Brandt', zh:'兩德簽訂《基礎條約》，相互承認', en:'The two Germanies sign the Basic Treaty and recognise each other', fr:'Les deux Allemagnes signent le traité fondamental et se reconnaissent' },
      { y:1977, zh:'紅軍派恐怖攻擊的「德國之秋」', en:'The “German Autumn” of Red Army Faction terror', fr:'L’« automne allemand » du terrorisme de la Fraction armée rouge' },
      { y:1989, zh:'和平革命，柏林圍牆倒下', en:'Peaceful revolution: the Berlin Wall falls', fr:'Révolution pacifique : chute du mur de Berlin' },
      { y:1990, zh:'兩德統一', en:'German reunification', fr:'Réunification allemande' },
    ],
    themes:{
      state:{ zh:'西德的《基本法》吸取威瑪的教訓，以聯邦制、憲法法院與「建設性不信任投票」確保政局穩定，首都設在波昂。東德由統一社會黨一黨專政，國家安全部（史塔西）建立起龐大的監控網。',
        en:'West Germany’s Basic Law learned from Weimar, securing stability through federalism, a constitutional court and the “constructive vote of no confidence”, with its capital in Bonn. East Germany was ruled by the Socialist Unity Party alone, and the Stasi built a vast network of surveillance.',
        fr:'La Loi fondamentale de la RFA tire les leçons de Weimar et garantit la stabilité par le fédéralisme, une cour constitutionnelle et la « défiance constructive », avec Bonn pour capitale. La RDA est dirigée par le seul Parti socialiste unifié, et la Stasi tisse un immense réseau de surveillance.' },
      faith:{ zh:'西德的基督教民主聯盟以基督教價值為號召，長期執政。東德壓制教會，但 1980 年代萊比錫尼古拉教堂的「和平祈禱」，成為和平革命的起點。',
        en:'In the west the Christian Democrats, appealing to Christian values, governed for long stretches. The east repressed the churches, but the “prayers for peace” at Leipzig’s St Nicholas Church in the 1980s became the starting point of the peaceful revolution.',
        fr:'À l’Ouest, les chrétiens-démocrates, se réclamant des valeurs chrétiennes, gouvernent longtemps. À l’Est, les Églises sont réprimées, mais les « prières pour la paix » de l’église Saint-Nicolas de Leipzig, dans les années 1980, deviennent le point de départ de la révolution pacifique.' },
      society:{ zh:'西德的社會市場經濟結合自由市場與社會保障，五十年代起經濟高速成長，並從南歐與土耳其招募「客籍勞工」。東德實行計畫經濟，人民有工作與住房，卻長期缺乏消費品，等一輛衛星牌汽車要十幾年。',
        en:'West Germany’s social market economy combined free markets with social protection, grew fast from the fifties and recruited “guest workers” from southern Europe and Turkey. East Germany ran a planned economy with jobs and housing for all but chronic shortages of consumer goods; people waited more than ten years for a Trabant car.',
        fr:'L’économie sociale de marché de la RFA allie marché libre et protection sociale, croît très vite dès les années 1950 et recrute des « travailleurs invités » en Europe du Sud et en Turquie. La RDA pratique l’économie planifiée, avec emploi et logement pour tous mais des pénuries chroniques de biens de consommation ; on attend plus de dix ans une Trabant.' },
      culture:{ zh:'德國人開始「處理過去」：1960 年代的奧許維茲審判與學運，迫使社會正視納粹罪行。葛拉斯、伯爾等作家與法斯賓德等導演，讓戰後德國文化重回世界舞台。',
        en:'Germans began “working through the past”: the Auschwitz trials and the student movement of the sixties forced society to face Nazi crimes. Writers such as Günter Grass and Heinrich Böll and directors such as Fassbinder brought post-war German culture back onto the world stage.',
        fr:'Les Allemands entreprennent le « travail sur le passé » : les procès d’Auschwitz et le mouvement étudiant des années 1960 obligent la société à regarder en face les crimes nazis. Des écrivains comme Günter Grass et Heinrich Böll et des cinéastes comme Fassbinder ramènent la culture allemande sur la scène mondiale.' },
      world:{ zh:'西德加入北約與歐洲共同體，與法國和解成為歐洲整合的核心；東德加入華沙公約。布蘭特的「東方政策」緩和了與東歐的關係，戈巴契夫的改革則讓蘇聯不再出兵鎮壓東德的抗議。',
        en:'West Germany joined NATO and the European Community, and its reconciliation with France became the core of European integration; East Germany joined the Warsaw Pact. Brandt’s Ostpolitik eased relations with the East, and Gorbachev’s reforms meant the Soviet Union no longer sent tanks against East German protests.',
        fr:'La RFA entre dans l’OTAN et la Communauté européenne, et sa réconciliation avec la France devient le cœur de la construction européenne ; la RDA rejoint le pacte de Varsovie. L’Ostpolitik de Brandt détend les relations avec l’Est, et les réformes de Gorbatchev font que l’URSS n’envoie plus de chars contre les manifestants est-allemands.' },
    }
  },
  {
    id:'berlinrepublic', icon:'🏛️', start:1990, end:2026, world:'contemporary',
    name:{ zh:'統一後的德國', en:'Reunified Germany', fr:'L’Allemagne réunifiée' },
    summary:{ zh:'統一後首都遷回柏林，東部經歷劇烈的轉型與失業潮。德國帶頭推動歐元，梅克爾執政十六年，帶領德國度過金融危機、歐債危機與 2015 年的難民潮。2022 年俄羅斯全面入侵烏克蘭後，總理蕭茲宣布「時代轉折」，德國大幅調整國防與能源政策。',
      en:'After reunification the capital moved back to Berlin, and the east went through a wrenching transition and mass unemployment. Germany led the way into the euro, and Angela Merkel governed for sixteen years through the financial crisis, the euro crisis and the refugee influx of 2015. After Russia’s full-scale invasion of Ukraine in 2022, Chancellor Olaf Scholz proclaimed a “turning point of the times”, and Germany overhauled its defence and energy policies.',
      fr:'Après la réunification, la capitale revient à Berlin, et l’Est traverse une transition brutale et un chômage de masse. L’Allemagne entraîne l’Europe vers l’euro, et Angela Merkel gouverne seize ans, traversant la crise financière, la crise de l’euro et l’afflux de réfugiés de 2015. Après l’invasion à grande échelle de l’Ukraine par la Russie en 2022, le chancelier Olaf Scholz proclame un « changement d’époque », et l’Allemagne revoit en profondeur ses politiques de défense et d’énergie.' },
    events:[
      { y:1991, zh:'聯邦議院決定遷都柏林', en:'The Bundestag votes to move the capital to Berlin', fr:'Le Bundestag vote le retour de la capitale à Berlin' },
      { y:1999, zh:'歐元啟用；國會遷入柏林國會大廈', en:'The euro is launched; parliament moves into the Reichstag in Berlin', fr:'Lancement de l’euro ; le Parlement s’installe au Reichstag à Berlin' },
      { y:2003, zh:'施若德推出「2010 議程」改革勞動市場', en:'Schröder launches the Agenda 2010 labour-market reforms', fr:'Schröder lance les réformes du marché du travail de l’Agenda 2010' },
      { y:2011, zh:'福島事故後決定逐步廢除核電', en:'After Fukushima, Germany decides to phase out nuclear power', fr:'Après Fukushima, l’Allemagne décide de sortir du nucléaire' },
      { y:2015, zh:'接納逾百萬難民，梅克爾說「我們做得到」', en:'Over a million refugees arrive; Merkel says “We can do this”', fr:'Plus d’un million de réfugiés arrivent ; Merkel déclare « Nous y arriverons »' },
      { y:2022, zh:'俄羅斯入侵烏克蘭，蕭茲宣布「時代轉折」', en:'Russia invades Ukraine; Scholz proclaims a “Zeitenwende”', fr:'La Russie envahit l’Ukraine ; Scholz proclame la « Zeitenwende »' },
      { y:2023, zh:'最後三座核電廠關閉', en:'The last three nuclear power plants shut down', fr:'Fermeture des trois dernières centrales nucléaires' },
      { y:2025, zh:'提前大選，梅爾茨出任總理', en:'Snap election: Friedrich Merz becomes chancellor', fr:'Élections anticipées : Friedrich Merz devient chancelier' },
    ],
    themes:{
      state:{ zh:'東德五個邦加入聯邦，柏林恢復為首都。德國政治長期由基民盟與社民黨主導，近年綠黨崛起，極右派的德國另類選擇黨也在東部取得大量支持，政黨版圖日益分散。',
        en:'Five eastern states joined the federation and Berlin became the capital again. German politics was long dominated by the Christian Democrats and the Social Democrats; in recent years the Greens have risen, the far-right AfD has won strong support especially in the east, and the party landscape has fragmented.',
        fr:'Cinq Länder de l’Est rejoignent la fédération et Berlin redevient capitale. La politique allemande est longtemps dominée par les chrétiens-démocrates et les sociaux-démocrates ; ces dernières années, les Verts progressent, l’AfD d’extrême droite obtient un fort soutien surtout à l’Est, et le paysage politique se fragmente.' },
      faith:{ zh:'東部是全世界最世俗化的地區之一，大多數人不屬於任何教會；全國的教會成員也逐年減少。穆斯林已是德國第二大宗教群體，猶太社群因前蘇聯移民而重新成長。',
        en:'The east is one of the most secular regions in the world, where most people belong to no church, and church membership is falling nationwide. Muslims are now Germany’s second-largest religious group, and the Jewish community has grown again thanks to immigrants from the former Soviet Union.',
        fr:'L’Est est l’une des régions les plus sécularisées du monde, où la plupart des gens n’appartiennent à aucune Église, et le nombre de fidèles baisse dans tout le pays. Les musulmans forment désormais le deuxième groupe religieux, et la communauté juive a repris de l’ampleur grâce aux immigrés de l’ex-URSS.' },
      society:{ zh:'統一後東部許多工廠關閉，東西部的收入差距至今仍在。德國以汽車與機械出口成為歐洲最大經濟體，但過度依賴俄羅斯天然氣的能源政策，在 2022 年遭受重大考驗。',
        en:'After reunification many eastern factories closed, and an east-west income gap persists to this day. Exports of cars and machinery made Germany Europe’s largest economy, but its energy policy’s heavy reliance on Russian gas was severely tested in 2022.',
        fr:'Après la réunification, de nombreuses usines de l’Est ferment, et l’écart de revenus entre Est et Ouest persiste encore. Les exportations de voitures et de machines font de l’Allemagne la première économie européenne, mais sa forte dépendance au gaz russe est durement éprouvée en 2022.' },
      culture:{ zh:'柏林成為歐洲的藝術與電子音樂之都。歐洲被害猶太人紀念碑等設施，讓「記憶文化」成為德國國家認同的一部分。',
        en:'Berlin became Europe’s capital of art and electronic music. Monuments such as the Memorial to the Murdered Jews of Europe made the “culture of remembrance” part of German national identity.',
        fr:'Berlin devient la capitale européenne de l’art et de la musique électronique. Des lieux comme le Mémorial aux Juifs assassinés d’Europe font de la « culture du souvenir » une part de l’identité nationale allemande.' },
      world:{ zh:'德國是歐盟最重要的成員，在歐債危機中主導救援與撙節政策。長期謹慎的軍事政策在 2022 年轉向：設立千億歐元的國防特別基金，並大量援助烏克蘭。',
        en:'Germany is the EU’s most important member and steered the bail-outs and austerity of the euro crisis. Its long-cautious military policy shifted in 2022 with a hundred-billion-euro special defence fund and large-scale aid to Ukraine.',
        fr:'L’Allemagne est le membre le plus important de l’UE et pilote les plans de sauvetage et l’austérité de la crise de l’euro. Sa politique militaire longtemps prudente change en 2022, avec un fonds spécial de défense de cent milliards d’euros et une aide massive à l’Ukraine.' },
    }
  },
  ]
},
{
  id:'italy', flag:'flag-it', color:'#3f7a4e',
  name:{ zh:'義大利', en:'Italy', fr:'Italie' },
  intro:{ zh:'義大利曾是統治整個地中海的羅馬帝國核心，也是教宗與文藝復興的故鄉，卻在一千多年裡分裂成許多城邦與王國，直到 1861 年才統一。所以義大利人常說自己先是羅馬人、佛羅倫斯人或拿坡里人，然後才是義大利人。這裡用十二個時期與五條主題線索，閱讀這兩千八百年。',
    en:'Italy was the heart of the Roman Empire that ruled the whole Mediterranean, and the home of the papacy and the Renaissance, yet for over a thousand years it was split into city-states and kingdoms and was united only in 1861. That is why Italians often feel Roman, Florentine or Neapolitan first and Italian second. Twelve periods and five thematic threads take you through these 2,800 years.',
    fr:'L’Italie fut le cœur de l’Empire romain qui régnait sur toute la Méditerranée, la patrie de la papauté et de la Renaissance, mais elle resta plus de mille ans divisée en cités et en royaumes et ne fut unifiée qu’en 1861. Voilà pourquoi les Italiens se sentent souvent romains, florentins ou napolitains avant d’être italiens. Douze périodes et cinq fils thématiques parcourent ces 2 800 ans.' },
  threads:{
    state:{ intro:{ zh:'從羅馬帝國到城邦林立，直到 1861 年才統一：義大利的地方認同，至今往往比國家認同更強。',
      en:'From the Roman Empire to a land of city-states, united only in 1861: in Italy local loyalties are often still stronger than national ones.',
      fr:'De l’Empire romain à une mosaïque de cités, unifiée seulement en 1861 : en Italie, l’attachement local reste souvent plus fort que le sentiment national.' } },
    faith:{ name:{ zh:'宗教與教廷', en:'Religion & the Papacy', fr:'Religion et papauté' },
      intro:{ zh:'教宗就住在義大利：天主教會在這裡既是信仰，也是統治者與政治勢力。',
        en:'The Pope lives in Italy: here the Catholic Church has been not only a faith but a ruler and a political power.',
        fr:'Le pape vit en Italie : l’Église catholique y est à la fois une foi, un souverain et une puissance politique.' } },
    society:{ intro:{ zh:'從羅馬的奴隸莊園、中世紀的海上貿易與銀行，到南北差距、移民潮與戰後的「經濟奇蹟」。',
      en:'From Roman slave estates and medieval sea trade and banking to the north-south divide, mass emigration and the post-war “economic miracle”.',
      fr:'Des domaines esclavagistes romains, du commerce maritime et de la banque médiévale à la fracture Nord-Sud, à l’émigration de masse et au « miracle économique » d’après-guerre.' } },
    culture:{ intro:{ zh:'羅馬、文藝復興與巴洛克：義大利一再成為歐洲藝術、建築與思想的源頭。',
      en:'Rome, the Renaissance and the Baroque: again and again Italy has been the source of European art, architecture and thought.',
      fr:'Rome, la Renaissance et le baroque : l’Italie a sans cesse été la source de l’art, de l’architecture et de la pensée européennes.' } },
    world:{ name:{ zh:'義大利與世界', en:'Italy & the World', fr:'L’Italie et le monde' },
      intro:{ zh:'從統治地中海的帝國、被列強爭奪的戰場，到歐洲共同體的創始成員。',
        en:'From an empire ruling the Mediterranean and a battlefield fought over by the great powers to a founding member of the European Community.',
        fr:'D’un empire maître de la Méditerranée et d’un champ de bataille disputé par les puissances à un membre fondateur de la Communauté européenne.' } },
  },
  periods:[
  {
    id:'origins', icon:'🐺', start:-800, end:-27, world:'roman',
    name:{ zh:'伊特拉斯坎與羅馬共和', en:'The Etruscans and the Roman Republic', fr:'Les Étrusques et la République romaine' },
    summary:{ zh:'伊特拉斯坎人在義大利中部建立富裕的城邦，希臘人則在南部與西西里建立殖民城市。台伯河畔的羅馬趕走國王、建立共和，逐步統一義大利半島，又打敗迦太基，成為地中海的霸主。但征服帶來的財富與奴隸撕裂了社會，共和在凱撒與屋大維的內戰中走向終點。',
      en:'The Etruscans built rich city-states in central Italy, while Greeks founded colonies in the south and in Sicily. Rome, on the Tiber, drove out its kings, founded a republic, gradually united the peninsula and defeated Carthage to become master of the Mediterranean. But the wealth and slaves of conquest tore society apart, and the Republic ended in the civil wars of Caesar and Octavian.',
      fr:'Les Étrusques fondent de riches cités en Italie centrale, tandis que les Grecs colonisent le Sud et la Sicile. Rome, sur le Tibre, chasse ses rois, fonde la République, unifie peu à peu la péninsule et bat Carthage pour devenir maîtresse de la Méditerranée. Mais la richesse et les esclaves de la conquête déchirent la société, et la République sombre dans les guerres civiles de César et d’Octave.' },
    events:[
      { y:-753, c:true, zh:'傳說中羅慕路斯建立羅馬', en:'Romulus founds Rome, according to legend', fr:'Fondation légendaire de Rome par Romulus' },
      { y:-509, zh:'趕走末代國王，建立羅馬共和', en:'The last king is expelled and the Republic founded', fr:'Expulsion du dernier roi et fondation de la République' },
      { y:-390, c:true, zh:'高盧人攻陷並劫掠羅馬', en:'The Gauls sack Rome', fr:'Les Gaulois mettent Rome à sac' },
      { y:-264, zh:'第一次布匿戰爭爆發', en:'The First Punic War begins', fr:'Début de la première guerre punique' },
      { y:-218, zh:'漢尼拔率象隊翻越阿爾卑斯山', en:'Hannibal crosses the Alps with his elephants', fr:'Hannibal franchit les Alpes avec ses éléphants' },
      { y:-146, zh:'羅馬摧毀迦太基與科林斯', en:'Rome destroys Carthage and Corinth', fr:'Rome détruit Carthage et Corinthe' },
      { y:-133, zh:'格拉古兄弟的土地改革引發流血衝突', en:'The Gracchi’s land reform ends in bloodshed', fr:'La réforme agraire des Gracques finit dans le sang' },
      { y:-73, zh:'斯巴達克斯領導奴隸起義', en:'Spartacus leads a slave revolt', fr:'Spartacus mène une révolte d’esclaves' },
      { y:-44, zh:'凱撒在 3 月 15 日遇刺', en:'Caesar is assassinated on the Ides of March', fr:'César est assassiné aux ides de mars' },
      { y:-31, zh:'亞克興海戰，屋大維擊敗安東尼與克麗奧佩脫拉', en:'Actium: Octavian defeats Antony and Cleopatra', fr:'Actium : Octave bat Antoine et Cléopâtre' },
    ],
    themes:{
      state:{ zh:'共和由每年選出的兩位執政官、元老院與公民大會共治，並以法律限制任何人長期掌權。征服地中海之後，將軍擁有自己的軍隊，制度再也壓不住個人野心。',
        en:'The Republic was run by two consuls elected each year, the Senate and the citizen assemblies, with laws meant to stop anyone holding power for long. Once the Mediterranean was conquered, generals commanded armies loyal to themselves, and the system could no longer contain personal ambition.',
        fr:'La République est gouvernée par deux consuls élus chaque année, le Sénat et les assemblées de citoyens, avec des lois destinées à empêcher quiconque de garder longtemps le pouvoir. Après la conquête de la Méditerranée, les généraux disposent d’armées fidèles à eux seuls, et le système ne peut plus contenir les ambitions personnelles.' },
      faith:{ zh:'羅馬人吸收了伊特拉斯坎人的占卜與希臘人的神話，朱比特、朱諾等神祇與希臘諸神一一對應。宗教是公共事務，祭司由政治人物擔任。',
        en:'The Romans absorbed Etruscan divination and Greek myth, matching Jupiter, Juno and the other gods with the Greek pantheon. Religion was a public affair, and priesthoods were held by politicians.',
        fr:'Les Romains adoptent la divination étrusque et la mythologie grecque, faisant correspondre Jupiter, Junon et les autres dieux au panthéon grec. La religion est une affaire publique, et les sacerdoces sont tenus par des hommes politiques.' },
      society:{ zh:'貴族與平民之間長期爭奪權利。征服帶來大量奴隸，富人以奴隸經營大莊園，小農破產湧入羅馬城，這是共和晚期動盪的根源。',
        en:'Patricians and plebeians struggled over rights for centuries. Conquest brought vast numbers of slaves; the rich worked great estates with slave labour while ruined smallholders poured into Rome, the root of the late Republic’s turmoil.',
        fr:'Patriciens et plébéiens luttent pendant des siècles pour leurs droits. La conquête amène des esclaves en masse ; les riches exploitent de grands domaines avec cette main-d’œuvre, tandis que les petits paysans ruinés affluent à Rome : c’est la source des troubles de la fin de la République.' },
      culture:{ zh:'羅馬從伊特拉斯坎人學到拱門與城市規劃，從希臘人學到文學與哲學。西塞羅的演說與書信讓拉丁散文達到高峰。',
        en:'Rome learned the arch and town planning from the Etruscans and literature and philosophy from the Greeks. Cicero’s speeches and letters brought Latin prose to its height.',
        fr:'Rome apprend l’arc et l’urbanisme des Étrusques, la littérature et la philosophie des Grecs. Les discours et la correspondance de Cicéron portent la prose latine à son sommet.' },
      world:{ zh:'三次布匿戰爭讓羅馬擊敗北非的迦太基，之後再征服希臘、西班牙、高盧與東方。地中海成了羅馬人口中的「我們的海」。',
        en:'Three Punic Wars brought victory over Carthage in North Africa, followed by the conquest of Greece, Spain, Gaul and the East. The Mediterranean became what the Romans called “our sea”.',
        fr:'Les trois guerres puniques donnent la victoire sur Carthage, puis viennent la conquête de la Grèce, de l’Espagne, de la Gaule et de l’Orient. La Méditerranée devient ce que les Romains appellent « notre mer ».' },
    }
  },
  {
    id:'empire', icon:'🏛️', start:-27, end:476, world:'roman',
    name:{ zh:'羅馬帝國', en:'The Roman Empire', fr:'L’Empire romain' },
    summary:{ zh:'屋大維獲得「奧古斯都」稱號，表面上恢復共和，實際上成為第一位皇帝。接下來兩百年的「羅馬和平」讓帝國從不列顛延伸到美索不達米亞。三世紀起危機不斷，君士坦丁皈依基督教並把首都遷到君士坦丁堡；476 年西羅馬最後一位皇帝被廢，義大利失去了帝國的中心地位。',
      en:'Octavian took the title Augustus and, while claiming to restore the Republic, became the first emperor. The two centuries of the Pax Romana stretched the empire from Britain to Mesopotamia. Crisis set in from the third century; Constantine embraced Christianity and moved the capital to Constantinople, and in 476 the last Western emperor was deposed and Italy lost its place at the empire’s heart.',
      fr:'Octave prend le titre d’Auguste et, sous couvert de restaurer la République, devient le premier empereur. Les deux siècles de la Pax Romana étendent l’Empire de la Bretagne à la Mésopotamie. La crise s’installe au IIIᵉ siècle ; Constantin se tourne vers le christianisme et transfère la capitale à Constantinople, et en 476 le dernier empereur d’Occident est déposé : l’Italie perd sa place au cœur de l’Empire.' },
    events:[
      { y:-27, zh:'屋大維獲得「奧古斯都」稱號，帝國開始', en:'Octavian becomes Augustus: the Empire begins', fr:'Octave devient Auguste : début de l’Empire' },
      { y:64,  zh:'羅馬大火，尼祿迫害基督徒', en:'The Great Fire of Rome; Nero persecutes the Christians', fr:'Grand incendie de Rome ; Néron persécute les chrétiens' },
      { y:79,  zh:'維蘇威火山噴發，掩埋龐貝與赫庫蘭尼姆', en:'Vesuvius erupts and buries Pompeii and Herculaneum', fr:'Le Vésuve ensevelit Pompéi et Herculanum' },
      { y:80,  zh:'羅馬競技場落成', en:'The Colosseum is inaugurated', fr:'Inauguration du Colisée' },
      { y:117, by:'Trajan', zh:'帝國版圖達到最大', en:'The Empire reaches its greatest extent', fr:'L’Empire atteint son extension maximale' },
      { y:313, zh:'《米蘭敕令》寬容基督教', en:'The Edict of Milan tolerates Christianity', fr:'L’édit de Milan tolère le christianisme' },
      { y:330, zh:'首都遷往君士坦丁堡', en:'The capital moves to Constantinople', fr:'La capitale est transférée à Constantinople' },
      { y:410, zh:'西哥德人阿拉里克劫掠羅馬', en:'Alaric’s Visigoths sack Rome', fr:'Les Wisigoths d’Alaric mettent Rome à sac' },
      { y:476, zh:'西羅馬末代皇帝被廢', en:'The last Western emperor is deposed', fr:'Déposition du dernier empereur d’Occident' },
    ],
    themes:{
      state:{ zh:'奧古斯都保留元老院與執政官的名稱，實權卻集中在皇帝與軍隊手中。三世紀五十年間換了二十多位皇帝，戴克里先之後帝國分由多位皇帝共治，最終分成東西兩半。',
        en:'Augustus kept the names of Senate and consuls while concentrating real power in the emperor and the army. In the third century more than twenty emperors came and went in fifty years; after Diocletian the empire was shared among several rulers and finally split into East and West.',
        fr:'Auguste conserve le Sénat et les consuls tout en concentrant le pouvoir réel entre les mains de l’empereur et de l’armée. Au IIIᵉ siècle, plus de vingt empereurs se succèdent en cinquante ans ; après Dioclétien, l’Empire est partagé entre plusieurs souverains, puis scindé en Orient et Occident.' },
      faith:{ zh:'基督教從猶太地區傳到羅馬，彼得與保羅據說都在羅馬殉道。經過數次迫害，313 年獲得寬容，380 年成為國教；羅馬主教逐漸成為西方教會的領袖，也就是後來的教宗。',
        en:'Christianity spread from Judaea to Rome, where Peter and Paul are said to have been martyred. After several persecutions it was tolerated in 313 and made the state religion in 380, and the bishop of Rome gradually became leader of the Western Church: the Pope.',
        fr:'Le christianisme gagne Rome depuis la Judée ; Pierre et Paul y auraient été martyrisés. Après plusieurs persécutions, il est toléré en 313 et devient religion d’État en 380, et l’évêque de Rome devient peu à peu le chef de l’Église d’Occident : le pape.' },
      society:{ zh:'羅馬城在全盛期有約一百萬人口，靠埃及與北非的穀物餵養，皇帝以「麵包與競技」安撫民眾。212 年帝國境內所有自由人都取得羅馬公民權。',
        en:'At its height the city of Rome had around a million people, fed on grain from Egypt and North Africa, and emperors kept them quiet with “bread and circuses”. In 212 every free person in the empire became a Roman citizen.',
        fr:'À son apogée, Rome compte environ un million d’habitants, nourris du blé d’Égypte et d’Afrique du Nord, et les empereurs les apaisent avec « du pain et des jeux ». En 212, tous les hommes libres de l’Empire deviennent citoyens romains.' },
      culture:{ zh:'維吉爾的《埃涅阿斯紀》、奧維德與賀拉斯的詩歌是拉丁文學的黃金時代。混凝土讓羅馬人蓋出萬神殿的大圓頂、輸水道與浴場；羅馬法則成為歐洲法律的基礎。',
        en:'Virgil’s Aeneid and the poetry of Ovid and Horace mark the golden age of Latin literature. Concrete let the Romans raise the Pantheon’s great dome, aqueducts and baths, and Roman law became the foundation of European law.',
        fr:'L’Énéide de Virgile et la poésie d’Ovide et d’Horace marquent l’âge d’or de la littérature latine. Le béton permet aux Romains d’élever la coupole du Panthéon, des aqueducs et des thermes, et le droit romain devient le socle du droit européen.' },
      world:{ zh:'帝國的邊界從哈德良長城延伸到幼發拉底河，羅馬道路與海路把整個地中海連成一個市場。五世紀時，日耳曼部族、匈人與汪達爾人先後入侵義大利。',
        en:'The empire stretched from Hadrian’s Wall to the Euphrates, with roads and sea lanes joining the whole Mediterranean into a single market. In the fifth century Germanic peoples, the Huns and the Vandals invaded Italy in turn.',
        fr:'L’Empire s’étend du mur d’Hadrien à l’Euphrate, et routes et voies maritimes font de la Méditerranée un seul marché. Au Vᵉ siècle, peuples germaniques, Huns et Vandales envahissent tour à tour l’Italie.' },
    }
  },
  {
    id:'earlymedieval', icon:'✝️', start:476, end:1000, world:'medieval',
    name:{ zh:'哥德、倫巴底與教宗國', en:'Goths, Lombards and the Papal States', fr:'Goths, Lombards et États pontificaux' },
    summary:{ zh:'西羅馬滅亡後，東哥德國王狄奧多里克在拉溫納統治義大利。拜占庭的查士丁尼花了近二十年奪回義大利，戰爭卻讓半島殘破；不久倫巴底人入侵，義大利從此分裂。教宗在羅馬逐漸成為世俗統治者，並與法蘭克人結盟，800 年為查理曼加冕。',
      en:'After the fall of the West, the Ostrogothic king Theodoric ruled Italy from Ravenna. Byzantium’s Justinian spent nearly twenty years reconquering it, leaving the peninsula in ruins, and soon the Lombards invaded and Italy was split for good. In Rome the Pope gradually became a worldly ruler, allied with the Franks and crowned Charlemagne in 800.',
      fr:'Après la chute de l’Occident, le roi ostrogoth Théodoric gouverne l’Italie depuis Ravenne. Justinien, à Byzance, met près de vingt ans à la reconquérir, laissant la péninsule ruinée ; bientôt les Lombards envahissent et l’Italie est durablement divisée. À Rome, le pape devient peu à peu un souverain temporel, s’allie aux Francs et couronne Charlemagne en 800.' },
    events:[
      { y:493, zh:'狄奧多里克奪下拉溫納，建立東哥德王國', en:'Theodoric takes Ravenna and founds the Ostrogothic kingdom', fr:'Théodoric prend Ravenne et fonde le royaume ostrogoth' },
      { y:535, zh:'查士丁尼發動哥德戰爭', en:'Justinian launches the Gothic War', fr:'Justinien lance la guerre des Goths' },
      { y:568, zh:'倫巴底人入侵義大利', en:'The Lombards invade Italy', fr:'Les Lombards envahissent l’Italie' },
      { y:590, zh:'額我略一世成為教宗', en:'Gregory the Great becomes Pope', fr:'Grégoire le Grand devient pape' },
      { y:756, zh:'丕平獻土，教宗國誕生', en:'The Donation of Pepin creates the Papal States', fr:'La donation de Pépin crée les États pontificaux' },
      { y:774, zh:'查理曼征服倫巴底王國', en:'Charlemagne conquers the Lombard kingdom', fr:'Charlemagne conquiert le royaume lombard' },
      { y:800, zh:'教宗在聖彼得大教堂為查理曼加冕', en:'The Pope crowns Charlemagne in St Peter’s', fr:'Le pape couronne Charlemagne à Saint-Pierre' },
      { y:827, zh:'阿拉伯人開始征服西西里', en:'The Arabs begin the conquest of Sicily', fr:'Les Arabes commencent la conquête de la Sicile' },
      { y:962, zh:'奧托一世加冕為皇帝，義大利北部併入神聖羅馬帝國', en:'Otto I is crowned emperor and northern Italy joins the Holy Roman Empire', fr:'Otton Iᵉʳ est couronné empereur ; le nord de l’Italie entre dans le Saint-Empire' },
    ],
    themes:{
      state:{ zh:'義大利從此分成三塊：北部與中部的倫巴底王國（後來歸法蘭克與神聖羅馬帝國）、羅馬附近的教宗領地，以及南部與威尼斯等仍屬拜占庭的地區。',
        en:'Italy now fell into three parts: the Lombard kingdom in the north and centre (later Frankish and imperial), the papal lands around Rome, and the south, Venice and other areas still under Byzantium.',
        fr:'L’Italie se divise désormais en trois : le royaume lombard au nord et au centre (puis franc et impérial), les terres pontificales autour de Rome, et le Sud, Venise et d’autres régions restées byzantines.' },
      faith:{ zh:'教宗額我略一世組織救濟、與倫巴底人談判，實際上成為羅馬的統治者，並派人到英格蘭傳教。本篤在卡西諾山創立修道院，他的會規成為西方修道生活的範本。',
        en:'Pope Gregory the Great organised famine relief and negotiated with the Lombards, effectively ruling Rome, and sent missionaries to England. Benedict founded the monastery of Monte Cassino, and his Rule became the model of Western monastic life.',
        fr:'Le pape Grégoire le Grand organise les secours et négocie avec les Lombards, gouvernant de fait Rome, et envoie des missionnaires en Angleterre. Benoît fonde le monastère du Mont-Cassin, et sa règle devient le modèle du monachisme occidental.' },
      society:{ zh:'戰爭、瘟疫與入侵讓城市大幅萎縮，羅馬的人口一度跌到幾萬人。南方的阿拉伯西西里卻引進柑橘、甘蔗與灌溉技術，巴勒莫成為地中海最繁華的城市之一。',
        en:'War, plague and invasion shrank the cities dramatically, and Rome’s population fell for a time to a few tens of thousands. In the south, Arab Sicily brought in citrus, sugar cane and irrigation, and Palermo became one of the richest cities of the Mediterranean.',
        fr:'Guerres, épidémies et invasions vident les villes, et Rome tombe un temps à quelques dizaines de milliers d’habitants. Au sud, la Sicile arabe introduit agrumes, canne à sucre et irrigation, et Palerme devient l’une des villes les plus prospères de la Méditerranée.' },
      culture:{ zh:'拉溫納的拜占庭馬賽克是這個時代最燦爛的藝術。修道院保存並抄寫古典拉丁文獻，拉丁語在民間逐漸演變成各地的方言。',
        en:'The Byzantine mosaics of Ravenna are the most dazzling art of the age. Monasteries preserved and copied classical Latin texts, while everyday Latin slowly turned into local dialects.',
        fr:'Les mosaïques byzantines de Ravenne sont l’art le plus éclatant de l’époque. Les monastères conservent et recopient les textes latins classiques, tandis que le latin parlé se transforme peu à peu en dialectes locaux.' },
      world:{ zh:'義大利成了拜占庭、倫巴底、法蘭克與阿拉伯勢力角力的地方。威尼斯、阿瑪菲等港口在夾縫中與東方貿易，為日後的海上共和國打下基礎。',
        en:'Italy became the ground where Byzantines, Lombards, Franks and Arabs contended. Ports such as Venice and Amalfi traded with the East in the gaps between them, laying the foundations of the maritime republics.',
        fr:'L’Italie devient le terrain où s’affrontent Byzantins, Lombards, Francs et Arabes. Des ports comme Venise et Amalfi commercent avec l’Orient dans les interstices, jetant les bases des républiques maritimes.' },
    }
  },
  {
    id:'communes', icon:'⚓', start:1000, end:1300, world:'medieval',
    name:{ zh:'城市共和與海上強權', en:'City Republics and Sea Powers', fr:'Communes et puissances maritimes' },
    summary:{ zh:'十一世紀起，北義大利的城市擺脫主教與貴族，成立自治的「公社」，彼此競爭也聯合對抗皇帝。威尼斯、熱那亞、比薩等海上共和國控制地中海貿易，從十字軍中獲利。南方則由諾曼人建立西西里王國，後來由腓特烈二世與安茹家族統治。',
      en:'From the eleventh century the towns of northern Italy threw off bishops and nobles to form self-governing communes, rivals to one another yet ready to unite against the emperor. Maritime republics such as Venice, Genoa and Pisa controlled Mediterranean trade and profited from the crusades. In the south the Normans founded the Kingdom of Sicily, later ruled by Frederick II and then the Angevins.',
      fr:'Dès le XIᵉ siècle, les villes du nord de l’Italie s’émancipent des évêques et des nobles pour former des communes autonomes, rivales mais capables de s’unir contre l’empereur. Les républiques maritimes, Venise, Gênes, Pise, contrôlent le commerce méditerranéen et profitent des croisades. Au sud, les Normands fondent le royaume de Sicile, gouverné ensuite par Frédéric II puis par les Angevins.' },
    events:[
      { y:1077, zh:'亨利四世在卡諾莎城堡外向教宗悔罪', en:'Henry IV does penance before the Pope at Canossa', fr:'Henri IV fait pénitence devant le pape à Canossa' },
      { y:1088, zh:'波隆那大學出現，被視為歐洲最古老的大學', en:'The University of Bologna emerges, considered the oldest in Europe', fr:'Naissance de l’université de Bologne, considérée comme la plus ancienne d’Europe' },
      { y:1130, zh:'羅傑二世建立西西里王國', en:'Roger II founds the Kingdom of Sicily', fr:'Roger II fonde le royaume de Sicile' },
      { y:1176, zh:'倫巴底聯盟在萊尼亞諾擊敗紅鬍子', en:'The Lombard League defeats Barbarossa at Legnano', fr:'La Ligue lombarde bat Barberousse à Legnano' },
      { y:1204, by:'Enrico Dandolo', zh:'威尼斯主導第四次十字軍攻陷君士坦丁堡', en:'Venice steers the Fourth Crusade to sack Constantinople', fr:'Venise détourne la quatrième croisade sur Constantinople' },
      { y:1250, zh:'腓特烈二世去世', en:'Death of Frederick II', fr:'Mort de Frédéric II' },
      { y:1282, zh:'西西里晚禱起義推翻安茹統治', en:'The Sicilian Vespers overthrow Angevin rule', fr:'Les Vêpres siciliennes renversent les Angevins' },
    ],
    themes:{
      state:{ zh:'公社由市民選出的執政官治理，後來常請外地人擔任「波德斯塔」以避免派系鬥爭。各城分成支持教宗的「教皇派」與支持皇帝的「皇帝派」，內鬥不斷。',
        en:'Communes were run by consuls elected by the citizens and later often hired an outsider as podestà to stand above the factions. Cities split into Guelphs, who backed the Pope, and Ghibellines, who backed the emperor, and feuding never stopped.',
        fr:'Les communes sont dirigées par des consuls élus, puis souvent par un podestat venu d’ailleurs pour se placer au-dessus des factions. Les villes se divisent entre guelfes, partisans du pape, et gibelins, partisans de l’empereur, et les luttes ne cessent jamais.' },
      faith:{ zh:'教宗與皇帝爭奪至高權威。阿西西的方濟各放棄家產、擁抱貧窮，創立方濟會，深刻影響了一般人的信仰；異端與宗教裁判所也在這個時代出現。',
        en:'Popes and emperors fought over supreme authority. Francis of Assisi gave up his inheritance to embrace poverty and founded the Franciscans, transforming ordinary people’s faith; heresy and the Inquisition also appeared in this age.',
        fr:'Papes et empereurs se disputent l’autorité suprême. François d’Assise renonce à son héritage pour embrasser la pauvreté et fonde les Franciscains, transformant la foi des simples fidèles ; hérésies et Inquisition apparaissent aussi à cette époque.' },
      society:{ zh:'義大利商人發明了複式簿記、匯票與保險，佛羅倫斯的金幣「弗羅林」通行全歐洲。北義城市成為歐洲最富裕、人口最密集的地區之一。',
        en:'Italian merchants developed double-entry bookkeeping, bills of exchange and insurance, and Florence’s gold florin circulated throughout Europe. The towns of northern Italy became one of the richest and most densely populated regions of Europe.',
        fr:'Les marchands italiens mettent au point la comptabilité en partie double, la lettre de change et l’assurance, et le florin d’or de Florence circule dans toute l’Europe. Les villes du Nord deviennent l’une des régions les plus riches et les plus peuplées d’Europe.' },
      culture:{ zh:'波隆那大學以研究羅馬法聞名。腓特烈二世在巴勒莫的宮廷聚集了基督徒、穆斯林與猶太學者，「西西里詩派」率先用義大利方言寫詩。',
        en:'Bologna became famous for the study of Roman law. Frederick II’s court at Palermo gathered Christian, Muslim and Jewish scholars, and the Sicilian School of poets was the first to write in an Italian vernacular.',
        fr:'Bologne devient célèbre pour l’étude du droit romain. La cour de Frédéric II à Palerme réunit savants chrétiens, musulmans et juifs, et l’école sicilienne est la première à écrire des poèmes en langue vulgaire italienne.' },
      world:{ zh:'威尼斯與熱那亞在東地中海與黑海建立商站，馬可·波羅從威尼斯出發前往元朝。十字軍讓義大利港口獲得豐厚的運輸與貿易利潤。',
        en:'Venice and Genoa set up trading posts across the eastern Mediterranean and the Black Sea, and Marco Polo set out from Venice for the Mongol court in China. The crusades brought Italian ports rich profits from transport and trade.',
        fr:'Venise et Gênes fondent des comptoirs en Méditerranée orientale et en mer Noire, et Marco Polo part de Venise vers la cour mongole de Chine. Les croisades rapportent aux ports italiens de gros profits de transport et de commerce.' },
    }
  },
  {
    id:'renaissance', icon:'🎨', start:1300, end:1494, world:'renaissance_exploration',
    name:{ zh:'文藝復興', en:'The Renaissance', fr:'La Renaissance' },
    summary:{ zh:'但丁、佩脫拉克與薄伽丘用義大利文寫作，人文主義者重新研讀古典文獻。黑死病奪走大量人口後，佛羅倫斯在梅迪奇家族的主導下，成為文藝復興的中心。米蘭、威尼斯、佛羅倫斯、教宗國與那不勒斯五強在 1454 年簽訂《洛迪和約》，維持了四十年的均勢。',
      en:'Dante, Petrarch and Boccaccio wrote in Italian, and humanists studied classical texts afresh. After the Black Death took a heavy toll, Florence, led by the Medici, became the centre of the Renaissance. The five powers, Milan, Venice, Florence, the Papal States and Naples, signed the Peace of Lodi in 1454 and kept a balance for forty years.',
      fr:'Dante, Pétrarque et Boccace écrivent en italien, et les humanistes relisent les textes antiques. Après les ravages de la peste noire, Florence, menée par les Médicis, devient le centre de la Renaissance. Les cinq puissances, Milan, Venise, Florence, les États pontificaux et Naples, signent en 1454 la paix de Lodi, qui maintient l’équilibre pendant quarante ans.' },
    events:[
      { y:1309, zh:'教廷遷往亞維農', en:'The papacy moves to Avignon', fr:'La papauté s’installe en Avignon' },
      { y:1321, zh:'但丁完成《神曲》後去世', en:'Dante dies after completing the Divine Comedy', fr:'Dante meurt après avoir achevé la Divine Comédie' },
      { y:1348, zh:'黑死病來襲，佛羅倫斯人口減少過半', en:'The Black Death strikes; Florence loses over half its people', fr:'La peste noire frappe ; Florence perd plus de la moitié de sa population' },
      { y:1378, zh:'佛羅倫斯梳毛工人起義', en:'Revolt of the Ciompi wool workers in Florence', fr:'Révolte des Ciompi à Florence' },
      { y:1434, zh:'科西莫·德·梅迪奇主導佛羅倫斯', en:'Cosimo de’ Medici takes control of Florence', fr:'Cosme de Médicis prend le contrôle de Florence' },
      { y:1436, zh:'布魯內萊斯基的大圓頂完成，主教座堂祝聖', en:'Brunelleschi’s dome is completed and the cathedral consecrated', fr:'Achèvement de la coupole de Brunelleschi et consécration de la cathédrale' },
      { y:1454, zh:'《洛迪和約》建立義大利五強均勢', en:'The Peace of Lodi balances Italy’s five powers', fr:'La paix de Lodi équilibre les cinq puissances italiennes' },
      { y:1478, zh:'帕齊陰謀：梅迪奇兄弟在主教座堂遇刺', en:'The Pazzi conspiracy: the Medici brothers are attacked in the cathedral', fr:'Conjuration des Pazzi : les frères Médicis sont attaqués dans la cathédrale' },
      { y:1492, zh:'「偉大的羅倫佐」去世', en:'Death of Lorenzo the Magnificent', fr:'Mort de Laurent le Magnifique' },
    ],
    themes:{
      state:{ zh:'許多城市共和落入家族或傭兵隊長手中，形成世襲的「領主國」，例如米蘭的維斯康提與斯福爾扎。佛羅倫斯名義上仍是共和，實際由梅迪奇家族以金錢與人脈控制。',
        en:'Many city republics fell to families or mercenary captains and became hereditary lordships, such as the Visconti and Sforza of Milan. Florence remained a republic in name but was controlled by the Medici through money and patronage.',
        fr:'Beaucoup de républiques tombent aux mains de familles ou de condottieri et deviennent des seigneuries héréditaires, comme les Visconti et les Sforza à Milan. Florence reste une république de nom, mais les Médicis la contrôlent par l’argent et la clientèle.' },
      faith:{ zh:'教廷在亞維農住了將近七十年，回到羅馬後又出現兩三位教宗同時並立的大分裂。文藝復興的教宗們熱衷藝術與家族政治，教會的權威與道德受到質疑。',
        en:'The papacy spent nearly seventy years in Avignon, and its return to Rome was followed by the Great Schism, with two or three rival popes at once. Renaissance popes devoted themselves to art and family politics, and the Church’s authority and morals came under question.',
        fr:'La papauté passe près de soixante-dix ans en Avignon, et son retour à Rome est suivi du Grand Schisme, avec deux ou trois papes rivaux. Les papes de la Renaissance se consacrent à l’art et aux intérêts familiaux, et l’autorité morale de l’Église est mise en question.' },
      society:{ zh:'黑死病奪走約三分之一以上的人口。梅迪奇銀行在歐洲各地設立分行，富商以贊助教堂與藝術來展現地位與虔誠。',
        en:'The Black Death killed a third or more of the population. The Medici bank opened branches across Europe, and rich merchants displayed their status and piety by funding churches and art.',
        fr:'La peste noire tue un tiers ou davantage de la population. La banque Médicis ouvre des succursales dans toute l’Europe, et les riches marchands affichent leur rang et leur piété en finançant églises et œuvres d’art.' },
      culture:{ zh:'布魯內萊斯基發明線性透視並蓋出大圓頂，多納太羅、馬薩其奧、波提且利重新發現人體與自然。但丁的《神曲》以托斯卡納方言寫成，奠定了現代義大利語的基礎。',
        en:'Brunelleschi worked out linear perspective and built the great dome, while Donatello, Masaccio and Botticelli rediscovered the human body and nature. Dante’s Divine Comedy, written in Tuscan, laid the foundation of modern Italian.',
        fr:'Brunelleschi met au point la perspective linéaire et bâtit la grande coupole, tandis que Donatello, Masaccio et Botticelli redécouvrent le corps et la nature. La Divine Comédie de Dante, écrite en toscan, fonde l’italien moderne.' },
      world:{ zh:'1453 年君士坦丁堡陷落，拜占庭學者帶著希臘文獻逃到義大利。熱那亞出身的哥倫布在 1492 年為西班牙航向美洲，大西洋航路興起，地中海貿易的重要性開始下降。',
        en:'Constantinople fell in 1453, and Byzantine scholars fled to Italy with Greek manuscripts. The Genoese Columbus sailed to the Americas for Spain in 1492; as Atlantic routes rose, Mediterranean trade began to lose importance.',
        fr:'Constantinople tombe en 1453, et des savants byzantins fuient en Italie avec des manuscrits grecs. Le Génois Colomb atteint l’Amérique pour l’Espagne en 1492 ; avec l’essor des routes atlantiques, le commerce méditerranéen commence à décliner.' },
    }
  },
  {
    id:'italianwars', icon:'⚔️', start:1494, end:1559, world:'reformation',
    name:{ zh:'義大利戰爭與盛期文藝復興', en:'The Italian Wars and the High Renaissance', fr:'Les guerres d’Italie et la haute Renaissance' },
    summary:{ zh:'1494 年法王查理八世入侵，打破了義大利的均勢，法國與西班牙、神聖羅馬帝國在半島上爭戰六十多年。同一時間，達文西、米開朗基羅與拉斐爾創作出最偉大的作品。1527 年羅馬遭皇帝的軍隊洗劫，1559 年的和約讓西班牙成為義大利的主宰。',
      en:'Charles VIII of France invaded in 1494 and shattered the Italian balance, and for over sixty years France, Spain and the Holy Roman Empire fought over the peninsula. At the same time Leonardo, Michelangelo and Raphael produced their greatest work. Rome was sacked by the emperor’s troops in 1527, and the peace of 1559 left Spain master of Italy.',
      fr:'Charles VIII envahit l’Italie en 1494 et brise l’équilibre ; pendant plus de soixante ans, la France, l’Espagne et le Saint-Empire se disputent la péninsule. Au même moment, Léonard, Michel-Ange et Raphaël créent leurs chefs-d’œuvre. Rome est mise à sac par les troupes impériales en 1527, et la paix de 1559 fait de l’Espagne la maîtresse de l’Italie.' },
    events:[
      { y:1494, zh:'法王查理八世入侵義大利，梅迪奇家族被逐出佛羅倫斯', en:'Charles VIII invades Italy; the Medici are driven from Florence', fr:'Charles VIII envahit l’Italie ; les Médicis sont chassés de Florence' },
      { y:1498, zh:'薩佛納羅拉被處以火刑；達文西完成〈最後的晚餐〉', en:'Savonarola is burned; Leonardo completes the Last Supper', fr:'Savonarole est brûlé ; Léonard achève la Cène' },
      { y:1504, zh:'米開朗基羅的〈大衛〉立在佛羅倫斯市政廣場', en:'Michelangelo’s David is set up in Florence’s main square', fr:'Le David de Michel-Ange est installé sur la grand-place de Florence' },
      { y:1508, zh:'米開朗基羅開始畫西斯汀禮拜堂天頂', en:'Michelangelo begins the Sistine Chapel ceiling', fr:'Michel-Ange commence le plafond de la chapelle Sixtine' },
      { y:1513, zh:'馬基維利寫成《君王論》', en:'Machiavelli writes The Prince', fr:'Machiavel écrit Le Prince' },
      { y:1527, zh:'羅馬之劫：帝國軍隊洗劫羅馬', en:'The Sack of Rome by imperial troops', fr:'Le sac de Rome par les troupes impériales' },
      { y:1545, by:'Pope Paul III', zh:'特倫托大公會議開幕', en:'The Council of Trent opens', fr:'Ouverture du concile de Trente' },
      { y:1559, zh:'《卡托-康布雷西和約》，西班牙主宰義大利', en:'The Peace of Cateau-Cambrésis leaves Spain dominant in Italy', fr:'La paix du Cateau-Cambrésis consacre la domination espagnole en Italie' },
    ],
    themes:{
      state:{ zh:'義大利各國無力抵抗外國大軍，只能在法國與西班牙之間選邊。馬基維利從佛羅倫斯的失敗中寫出《君王論》，主張君主必須以現實而非道德來治國。',
        en:'The Italian states could not resist foreign armies and could only choose between France and Spain. From Florence’s failure Machiavelli drew The Prince, arguing that a ruler must govern by realism rather than morality.',
        fr:'Les États italiens, incapables de résister aux armées étrangères, ne peuvent que choisir entre la France et l’Espagne. De l’échec florentin, Machiavel tire Le Prince, qui veut que le prince gouverne selon la réalité plutôt que la morale.' },
      faith:{ zh:'道明會修士薩佛納羅拉在佛羅倫斯焚燒「虛榮之物」，最後被處死。宗教改革在北方爆發後，教宗召開特倫托大公會議，開始反宗教改革，羅馬也設立了宗教裁判所。',
        en:'The Dominican friar Savonarola held his “bonfire of the vanities” in Florence and was finally executed. After the Reformation broke out in the north, the papacy called the Council of Trent and launched the Counter-Reformation, setting up the Roman Inquisition.',
        fr:'Le dominicain Savonarole organise à Florence son « bûcher des vanités » avant d’être exécuté. Après l’éclatement de la Réforme au nord, la papauté convoque le concile de Trente et lance la Contre-Réforme, créant l’Inquisition romaine.' },
      society:{ zh:'戰爭帶來掠奪、梅毒與饑荒，羅馬之劫後城市人口大減。威尼斯在 1516 年把猶太人集中到「隔都」，這個詞從此傳遍世界。',
        en:'The wars brought plunder, syphilis and famine, and Rome’s population collapsed after the Sack. In 1516 Venice confined its Jews to the Ghetto, a word that then spread around the world.',
        fr:'Les guerres apportent pillages, syphilis et famines, et la population de Rome s’effondre après le sac. En 1516, Venise regroupe ses Juifs dans le Ghetto, un mot qui fera le tour du monde.' },
      culture:{ zh:'盛期文藝復興的重心移到羅馬：教宗儒略二世委託米開朗基羅畫西斯汀天頂、拉斐爾畫梵蒂岡的房間，並重建聖彼得大教堂。威尼斯的提香則以色彩聞名。',
        en:'The High Renaissance shifted to Rome: Pope Julius II commissioned Michelangelo’s Sistine ceiling and Raphael’s Vatican rooms and began rebuilding St Peter’s. In Venice Titian made his name with colour.',
        fr:'La haute Renaissance se déplace à Rome : Jules II commande le plafond de la Sixtine à Michel-Ange et les Chambres du Vatican à Raphaël, et lance la reconstruction de Saint-Pierre. À Venise, Titien s’impose par la couleur.' },
      world:{ zh:'義大利成為歐洲列強的戰場。新航路讓葡萄牙與西班牙控制香料與白銀貿易，威尼斯的海上霸權開始面對鄂圖曼帝國的強大壓力。',
        en:'Italy became the battlefield of Europe’s great powers. The new sea routes let Portugal and Spain control the spice and silver trades, and Venice’s sea power came under heavy pressure from the Ottomans.',
        fr:'L’Italie devient le champ de bataille des grandes puissances. Les nouvelles routes maritimes donnent au Portugal et à l’Espagne le commerce des épices et de l’argent, et la puissance navale de Venise subit une forte pression ottomane.' },
    }
  },
  {
    id:'spanish', icon:'⛪', start:1559, end:1796, world:'enlightenment_revolution',
    name:{ zh:'外國統治與巴洛克', en:'Foreign Rule and the Baroque', fr:'Dominations étrangères et baroque' },
    summary:{ zh:'西班牙直接統治米蘭、那不勒斯、西西里與薩丁尼亞，十八世紀又換成奧地利與波旁家族。義大利在經濟上逐漸落後北歐，但羅馬的巴洛克藝術、伽利略的科學與威尼斯、那不勒斯的歌劇仍領先歐洲。北方的薩伏依公國則慢慢壯大，成為日後統一的主角。',
      en:'Spain ruled Milan, Naples, Sicily and Sardinia directly, replaced in the eighteenth century by Austria and the Bourbons. Italy fell behind northern Europe economically, yet Rome’s Baroque art, Galileo’s science and the opera of Venice and Naples still led Europe. In the north the Duchy of Savoy slowly grew, the future protagonist of unification.',
      fr:'L’Espagne gouverne directement Milan, Naples, la Sicile et la Sardaigne, remplacée au XVIIIᵉ siècle par l’Autriche et les Bourbons. L’Italie décroche économiquement par rapport à l’Europe du Nord, mais le baroque romain, la science de Galilée et l’opéra de Venise et de Naples restent à l’avant-garde. Au nord, la Savoie grandit lentement : elle sera l’artisan de l’unité.' },
    events:[
      { y:1571, zh:'勒班陀海戰，基督教聯軍擊敗鄂圖曼艦隊', en:'Battle of Lepanto: a Christian fleet defeats the Ottomans', fr:'Bataille de Lépante : la flotte chrétienne bat les Ottomans' },
      { y:1600, zh:'哲學家布魯諾在羅馬被燒死', en:'The philosopher Giordano Bruno is burned in Rome', fr:'Le philosophe Giordano Bruno est brûlé à Rome' },
      { y:1633, zh:'伽利略被宗教裁判所判罪', en:'Galileo is condemned by the Inquisition', fr:'Galilée est condamné par l’Inquisition' },
      { y:1647, zh:'那不勒斯爆發馬薩尼埃洛起義', en:'Masaniello’s revolt in Naples', fr:'Révolte de Masaniello à Naples' },
      { y:1713, zh:'《烏得勒支和約》，薩伏依公爵成為國王', en:'Peace of Utrecht: the Duke of Savoy becomes a king', fr:'Paix d’Utrecht : le duc de Savoie devient roi' },
      { y:1748, zh:'龐貝考古挖掘開始', en:'Excavations begin at Pompeii', fr:'Début des fouilles de Pompéi' },
      { y:1764, zh:'貝加利亞出版《論犯罪與刑罰》，主張廢除死刑與酷刑', en:'Beccaria publishes On Crimes and Punishments against torture and the death penalty', fr:'Beccaria publie Des délits et des peines contre la torture et la peine de mort' },
    ],
    themes:{
      state:{ zh:'半島大部分由外國王室或其親屬統治，只有威尼斯、熱那亞、教宗國與薩伏依保持獨立。薩伏依在 1720 年取得薩丁尼亞，成為「撒丁尼亞王國」。',
        en:'Most of the peninsula was ruled by foreign dynasties or their relatives; only Venice, Genoa, the Papal States and Savoy remained independent. In 1720 Savoy gained Sardinia and became the Kingdom of Sardinia.',
        fr:'La majeure partie de la péninsule est gouvernée par des dynasties étrangères ou leurs parents ; seules Venise, Gênes, les États pontificaux et la Savoie restent indépendants. En 1720, la Savoie obtient la Sardaigne et devient le royaume de Sardaigne.' },
      faith:{ zh:'反宗教改革嚴格管理思想：宗教裁判所審判布魯諾與伽利略，禁書目錄限制出版。另一方面，教會以華麗的巴洛克教堂與遊行打動信徒。',
        en:'The Counter-Reformation policed ideas strictly: the Inquisition tried Bruno and Galileo, and the Index of Forbidden Books restricted publishing. At the same time the Church moved the faithful with lavish Baroque churches and processions.',
        fr:'La Contre-Réforme surveille étroitement les idées : l’Inquisition juge Bruno et Galilée, et l’Index limite l’édition. Dans le même temps, l’Église touche les fidèles par des églises baroques somptueuses et des processions.' },
      society:{ zh:'大西洋貿易興起後，義大利的紡織與銀行業被英國與荷蘭超越，資金轉向土地。1630 年與 1656 年的瘟疫重創米蘭與那不勒斯；南方的大莊園與貧困問題日益嚴重。',
        en:'With the rise of Atlantic trade, Italian textiles and banking were overtaken by England and the Dutch, and capital moved into land. The plagues of 1630 and 1656 devastated Milan and Naples, and the south’s great estates and poverty deepened.',
        fr:'Avec l’essor du commerce atlantique, le textile et la banque italiens sont dépassés par l’Angleterre et les Provinces-Unies, et les capitaux se replient sur la terre. Les pestes de 1630 et 1656 ravagent Milan et Naples, et les latifundia et la misère du Sud s’aggravent.' },
      culture:{ zh:'貝尼尼與波洛米尼把羅馬打造成巴洛克之都，卡拉瓦喬以明暗對比震撼畫壇。蒙台威爾第開創歌劇，韋瓦第在威尼斯寫下《四季》；十八世紀的壯遊讓歐洲貴族紛紛來義大利學習古典。',
        en:'Bernini and Borromini made Rome the capital of the Baroque, and Caravaggio stunned painting with his light and shadow. Monteverdi pioneered opera and Vivaldi wrote The Four Seasons in Venice; in the eighteenth century the Grand Tour brought Europe’s nobility to Italy to study antiquity.',
        fr:'Le Bernin et Borromini font de Rome la capitale du baroque, et le Caravage bouleverse la peinture par son clair-obscur. Monteverdi invente l’opéra et Vivaldi écrit Les Quatre Saisons à Venise ; au XVIIIᵉ siècle, le Grand Tour amène l’aristocratie européenne en Italie étudier l’Antiquité.' },
      world:{ zh:'威尼斯與西班牙在勒班陀擊敗鄂圖曼艦隊，但威尼斯仍陸續失去塞浦路斯與克里特。義大利的王位在歐洲各王室之間交換，成為王位繼承戰爭中的籌碼。',
        en:'Venice and Spain beat the Ottoman fleet at Lepanto, yet Venice still lost Cyprus and Crete. Italian thrones were traded among Europe’s dynasties as bargaining chips in the wars of succession.',
        fr:'Venise et l’Espagne battent la flotte ottomane à Lépante, mais Venise perd tout de même Chypre et la Crète. Les trônes italiens s’échangent entre dynasties européennes comme monnaie d’échange des guerres de succession.' },
    }
  },
  {
    id:'risorgimento', icon:'🇮🇹', start:1796, end:1861, world:'industrial',
    name:{ zh:'拿破崙與復興運動', en:'Napoleon and the Risorgimento', fr:'Napoléon et le Risorgimento' },
    summary:{ zh:'拿破崙在 1796 年進軍義大利，終結了威尼斯共和國，建立「義大利王國」，也帶來新的法律與民族意識。拿破崙倒台後舊君主復辟，奧地利主導半島。復興運動的三位主角：理想主義的馬志尼、外交家加富爾與遊擊英雄加里波底，最終在 1861 年建立義大利王國。',
      en:'Napoleon marched into Italy in 1796, ended the Venetian Republic and created a “Kingdom of Italy”, bringing new laws and a sense of nationhood. After his fall the old rulers returned and Austria dominated the peninsula. The three heroes of the Risorgimento, the idealist Mazzini, the diplomat Cavour and the guerrilla leader Garibaldi, finally created the Kingdom of Italy in 1861.',
      fr:'Napoléon entre en Italie en 1796, met fin à la République de Venise et crée un « royaume d’Italie », apportant de nouvelles lois et une conscience nationale. Après sa chute, les anciens souverains reviennent et l’Autriche domine la péninsule. Les trois héros du Risorgimento, l’idéaliste Mazzini, le diplomate Cavour et le chef de guérilla Garibaldi, fondent enfin le royaume d’Italie en 1861.' },
    events:[
      { y:1797, zh:'拿破崙終結威尼斯共和國', en:'Napoleon ends the Venetian Republic', fr:'Napoléon met fin à la République de Venise' },
      { y:1805, zh:'拿破崙在米蘭加冕為義大利國王', en:'Napoleon is crowned King of Italy in Milan', fr:'Napoléon est couronné roi d’Italie à Milan' },
      { y:1815, zh:'維也納會議恢復舊君主，奧地利取得倫巴底與威尼托', en:'The Congress of Vienna restores the old rulers; Austria takes Lombardy and Venetia', fr:'Le congrès de Vienne restaure les anciens souverains ; l’Autriche prend la Lombardie et la Vénétie' },
      { y:1831, by:'Giuseppe Mazzini', zh:'馬志尼創立「青年義大利」', en:'Mazzini founds Young Italy', fr:'Mazzini fonde la Jeune Italie' },
      { y:1848, zh:'革命席捲義大利，第一次獨立戰爭', en:'Revolutions sweep Italy; the First War of Independence', fr:'Les révolutions embrasent l’Italie ; première guerre d’indépendance' },
      { y:1849, by:'Giuseppe Mazzini', zh:'羅馬共和國成立，數月後被法軍推翻', en:'The Roman Republic is proclaimed and crushed by French troops months later', fr:'Proclamation de la République romaine, écrasée par les Français quelques mois plus tard' },
      { y:1859, zh:'第二次獨立戰爭，取得倫巴底', en:'The Second War of Independence wins Lombardy', fr:'La deuxième guerre d’indépendance gagne la Lombardie' },
      { y:1860, by:'Giuseppe Garibaldi', zh:'加里波底率「千人隊」征服兩西西里王國', en:'Garibaldi’s Thousand conquer the Kingdom of the Two Sicilies', fr:'Les Mille de Garibaldi conquièrent le royaume des Deux-Siciles' },
      { y:1861, zh:'義大利王國宣告成立', en:'The Kingdom of Italy is proclaimed', fr:'Proclamation du royaume d’Italie' },
    ],
    themes:{
      state:{ zh:'統一是以撒丁尼亞王國吞併其他邦國的方式完成：每一次都以公投追認，憲法沿用薩伏依的《阿爾貝爾蒂諾憲章》，首都先設在杜林。羅馬與威尼斯尚未加入。',
        en:'Unification came as the Kingdom of Sardinia annexed the other states one by one, each time confirmed by plebiscite; Savoy’s Statuto Albertino became the constitution and Turin the first capital. Rome and Venice were not yet included.',
        fr:'L’unité se fait par l’annexion successive des autres États au royaume de Sardaigne, chaque fois ratifiée par plébiscite ; le Statut albertin devient la constitution et Turin la première capitale. Rome et Venise n’en font pas encore partie.' },
      faith:{ zh:'教宗庇護九世起初被視為改革派，1848 年後轉為保守，拒絕任何統一方案。教宗國成為統一最大的障礙，由法軍駐守羅馬保護。',
        en:'Pope Pius IX was at first seen as a reformer but turned conservative after 1848 and rejected every plan for unity. The Papal States became the greatest obstacle to unification, with French troops guarding Rome.',
        fr:'Pie IX passe d’abord pour un réformateur, mais devient conservateur après 1848 et refuse tout projet d’unité. Les États pontificaux deviennent le principal obstacle à l’unification, Rome étant protégée par une garnison française.' },
      society:{ zh:'北義開始修鐵路、發展紡織，南方則以大莊園與農民為主。統一時只有極少數人說標準義大利語，大多數人說各地方言；據說阿澤利奧說過：「我們創造了義大利，現在得創造義大利人。」',
        en:'The north began building railways and textile mills, while the south remained a land of great estates and peasants. At unification only a small minority spoke standard Italian, most people using regional dialects; Massimo d’Azeglio is credited with saying, “We have made Italy, now we must make Italians.”',
        fr:'Le Nord construit chemins de fer et filatures, tandis que le Sud reste un pays de latifundia et de paysans. À l’unification, seule une petite minorité parle l’italien standard ; on prête à Massimo d’Azeglio le mot : « Nous avons fait l’Italie, il faut maintenant faire les Italiens. »' },
      culture:{ zh:'曼佐尼的小說《約婚夫婦》以佛羅倫斯的語言改寫，推動了共同的義大利語。威爾第的歌劇被當成愛國象徵，「VIVA VERDI」也被解讀為「義大利國王維托里奧·埃馬努埃萬歲」。',
        en:'Manzoni rewrote his novel The Betrothed in the language of Florence, promoting a shared Italian. Verdi’s operas became patriotic symbols, and “VIVA VERDI” was read as “Long live Victor Emmanuel, King of Italy”.',
        fr:'Manzoni réécrit Les Fiancés dans la langue de Florence, favorisant un italien commun. Les opéras de Verdi deviennent des symboles patriotiques, et « VIVA VERDI » se lit « Vive Victor-Emmanuel roi d’Italie ».' },
      world:{ zh:'加富爾讓撒丁尼亞參加克里米亞戰爭，換取在國際會議上發言，再與法國的拿破崙三世結盟，以割讓尼斯與薩伏依為代價擊敗奧地利。',
        en:'Cavour sent Sardinian troops to the Crimean War to win a voice at the peace conference, then allied with Napoleon III of France, ceding Nice and Savoy in return for help in defeating Austria.',
        fr:'Cavour envoie des troupes sardes en Crimée pour obtenir voix au chapitre lors de la paix, puis s’allie à Napoléon III, cédant Nice et la Savoie en échange de son aide contre l’Autriche.' },
    }
  },
  {
    id:'liberal', icon:'🚢', start:1861, end:1922, world:'industrial',
    name:{ zh:'自由主義王國', en:'The Liberal Kingdom', fr:'Le royaume libéral' },
    summary:{ zh:'義大利在 1866 年取得威尼斯，1870 年攻下羅馬，完成統一。新國家面對巨大的南北差距，南方的「土匪」叛亂、貧困與高稅率，促使上千萬人移民美洲。二十世紀初北方工業起飛，1915 年義大利加入第一次世界大戰，雖然獲勝，卻付出六十多萬人陣亡的代價，戰後社會陷入動盪。',
      en:'Italy gained Venice in 1866 and took Rome in 1870, completing unification. The new state faced a huge north-south gap; brigandage in the south, poverty and heavy taxes drove more than ten million people to emigrate to the Americas. Northern industry took off in the early twentieth century, and Italy joined the First World War in 1915; it ended on the winning side but with over 600,000 dead, and post-war society was thrown into turmoil.',
      fr:'L’Italie obtient Venise en 1866 et prend Rome en 1870, achevant l’unité. Le nouvel État affronte un énorme écart Nord-Sud ; le brigandage du Sud, la misère et la lourde fiscalité poussent plus de dix millions de personnes à émigrer vers les Amériques. L’industrie du Nord décolle au début du XXᵉ siècle, et l’Italie entre dans la Première Guerre mondiale en 1915 ; victorieuse, elle compte plus de 600 000 morts, et la société d’après-guerre plonge dans le chaos.' },
    events:[
      { y:1866, zh:'第三次獨立戰爭，取得威尼斯', en:'The Third War of Independence brings Venice', fr:'La troisième guerre d’indépendance apporte Venise' },
      { y:1870, zh:'攻破庇亞門，羅馬併入義大利', en:'Troops breach the Porta Pia and Rome joins Italy', fr:'Brèche de la Porta Pia : Rome rejoint l’Italie' },
      { y:1878, zh:'翁貝托一世即位', en:'Umberto I comes to the throne', fr:'Avènement d’Humbert Iᵉʳ' },
      { y:1896, zh:'阿杜瓦之戰，義大利敗給衣索比亞', en:'Battle of Adwa: Italy is defeated by Ethiopia', fr:'Bataille d’Adoua : l’Italie est battue par l’Éthiopie' },
      { y:1900, by:'Umberto I', zh:'翁貝托一世被無政府主義者刺殺', en:'Umberto I is assassinated by an anarchist', fr:'Humbert Iᵉʳ est assassiné par un anarchiste' },
      { y:1911, zh:'義大利入侵利比亞', en:'Italy invades Libya', fr:'L’Italie envahit la Libye' },
      { y:1912, zh:'男性普選', en:'Universal male suffrage', fr:'Suffrage universel masculin' },
      { y:1915, zh:'義大利加入第一次世界大戰', en:'Italy enters the First World War', fr:'L’Italie entre dans la Première Guerre mondiale' },
      { y:1917, zh:'卡波雷托戰役慘敗', en:'Disaster at Caporetto', fr:'Désastre de Caporetto' },
    ],
    themes:{
      state:{ zh:'統一後採高度中央集權，起初只有約百分之二的人有投票權。議會由自由派菁英把持，以「轉型主義」拉攏反對派議員；喬利蒂時代推動社會改革與普選。',
        en:'United Italy was highly centralised, and at first only about two per cent of people could vote. Parliament was run by liberal elites who co-opted opponents through trasformismo; the Giolitti era brought social reforms and universal male suffrage.',
        fr:'L’Italie unie est très centralisée, et au début à peine deux pour cent de la population vote. Le Parlement est tenu par des élites libérales qui récupèrent leurs adversaires par le transformisme ; l’ère Giolitti apporte réformes sociales et suffrage universel masculin.' },
      faith:{ zh:'羅馬被攻下後，教宗自稱「梵蒂岡的囚徒」，拒絕承認義大利，並一度禁止天主教徒參加國家選舉。教會與國家的對立持續了將近六十年。',
        en:'After Rome fell the Pope called himself the “prisoner of the Vatican”, refused to recognise Italy and for a time forbade Catholics to vote in national elections. The quarrel between Church and state lasted nearly sixty years.',
        fr:'Après la prise de Rome, le pape se dit « prisonnier du Vatican », refuse de reconnaître l’Italie et interdit un temps aux catholiques de voter aux élections nationales. Le conflit entre l’Église et l’État dure près de soixante ans.' },
      society:{ zh:'1876 至 1915 年間約有一千四百萬人移民出國，前往美國、阿根廷與巴西。北方米蘭、杜林、熱那亞形成「工業三角」，飛雅特、倍耐力等企業在這時創立。',
        en:'Between 1876 and 1915 some fourteen million people emigrated, to the United States, Argentina and Brazil. In the north Milan, Turin and Genoa formed the “industrial triangle”, and firms such as Fiat and Pirelli were founded.',
        fr:'Entre 1876 et 1915, quelque quatorze millions de personnes émigrent vers les États-Unis, l’Argentine et le Brésil. Au nord, Milan, Turin et Gênes forment le « triangle industriel », et des entreprises comme Fiat et Pirelli voient le jour.' },
      culture:{ zh:'威爾第與普契尼的歌劇風靡全球，蒙特梭利在羅馬開辦第一所「兒童之家」。1909 年馬里內蒂發表〈未來主義宣言〉，歌頌速度、機器與戰爭。',
        en:'The operas of Verdi and Puccini conquered the world, and Maria Montessori opened her first Children’s House in Rome. In 1909 Marinetti issued the Futurist Manifesto, glorifying speed, machines and war.',
        fr:'Les opéras de Verdi et de Puccini conquièrent le monde, et Maria Montessori ouvre à Rome sa première Maison des enfants. En 1909, Marinetti publie le Manifeste du futurisme, qui exalte la vitesse, les machines et la guerre.' },
      world:{ zh:'義大利想成為列強，在東非建立殖民地，卻在阿杜瓦敗給衣索比亞。一戰後雖然取得特倫托與的里雅斯特，民族主義者仍認為這是「殘缺的勝利」，為法西斯主義鋪路。',
        en:'Italy sought great-power status with colonies in East Africa but was defeated by Ethiopia at Adwa. After the First World War it gained Trento and Trieste, yet nationalists called it a “mutilated victory”, paving the way for fascism.',
        fr:'L’Italie veut devenir une grande puissance et se taille des colonies en Afrique de l’Est, mais elle est battue par l’Éthiopie à Adoua. Après 1918, elle obtient Trente et Trieste, mais les nationalistes parlent de « victoire mutilée », ouvrant la voie au fascisme.' },
    }
  },
  {
    id:'fascism', icon:'⬛', start:1922, end:1945, world:'worldwar',
    name:{ zh:'法西斯義大利', en:'Fascist Italy', fr:'L’Italie fasciste' },
    summary:{ zh:'墨索里尼在 1922 年「進軍羅馬」後被國王任命為首相，幾年內建立一黨專政，法西斯主義的名稱就來自義大利。他與教宗和解、侵略衣索比亞，再與希特勒結盟。1943 年盟軍登陸後墨索里尼被推翻，義大利陷入內戰與德軍占領，1945 年抵抗運動與盟軍解放全國。',
      en:'After the 1922 “March on Rome” Mussolini was appointed prime minister by the king and within a few years built a one-party state; the very word fascism comes from Italy. He made peace with the Pope, invaded Ethiopia and allied with Hitler. After the Allied landings of 1943 Mussolini was overthrown, Italy fell into civil war and German occupation, and in 1945 the Resistance and the Allies liberated the country.',
      fr:'Après la « marche sur Rome » de 1922, Mussolini est nommé président du Conseil par le roi et instaure en quelques années un régime de parti unique ; le mot même de fascisme vient d’Italie. Il se réconcilie avec le pape, envahit l’Éthiopie et s’allie à Hitler. Après les débarquements alliés de 1943, Mussolini est renversé, l’Italie sombre dans la guerre civile et l’occupation allemande, et en 1945 la Résistance et les Alliés libèrent le pays.' },
    events:[
      { y:1922, zh:'進軍羅馬，墨索里尼出任首相', en:'The March on Rome: Mussolini becomes prime minister', fr:'Marche sur Rome : Mussolini devient président du Conseil' },
      { y:1924, zh:'社會黨議員馬泰奧蒂遭法西斯分子殺害', en:'The socialist deputy Matteotti is murdered by fascists', fr:'Le député socialiste Matteotti est assassiné par des fascistes' },
      { y:1929, zh:'《拉特朗條約》，梵蒂岡城國成立', en:'The Lateran Treaty creates Vatican City', fr:'Les accords du Latran créent l’État de la Cité du Vatican' },
      { y:1935, zh:'入侵衣索比亞', en:'Italy invades Ethiopia', fr:'L’Italie envahit l’Éthiopie' },
      { y:1938, zh:'頒布種族法，迫害猶太人', en:'The racial laws persecute Jews', fr:'Les lois raciales persécutent les Juifs' },
      { y:1940, zh:'義大利參加第二次世界大戰', en:'Italy enters the Second World War', fr:'L’Italie entre dans la Seconde Guerre mondiale' },
      { y:1943, zh:'盟軍登陸西西里，墨索里尼被推翻，德軍占領北方', en:'The Allies land in Sicily, Mussolini is overthrown and Germany occupies the north', fr:'Débarquement allié en Sicile, chute de Mussolini, occupation allemande du Nord' },
      { y:1945, zh:'4 月 25 日解放，墨索里尼被游擊隊處決', en:'Liberation on 25 April; Mussolini is executed by partisans', fr:'Libération le 25 avril ; Mussolini est exécuté par les partisans' },
    ],
    themes:{
      state:{ zh:'墨索里尼取消其他政黨與自由選舉，以祕密警察與流放壓制反對者，但國王與軍隊仍保有一定權力，這也是他在 1943 年被國王撤職的原因。',
        en:'Mussolini abolished other parties and free elections and used secret police and internal exile against opponents, but the king and the army kept some power, which is why the king could dismiss him in 1943.',
        fr:'Mussolini supprime les autres partis et les élections libres et réprime les opposants par la police secrète et le confino, mais le roi et l’armée gardent une part de pouvoir, ce qui permet au roi de le destituer en 1943.' },
      faith:{ zh:'1929 年的《拉特朗條約》讓教宗承認義大利，梵蒂岡成為獨立國家，天主教成為國教。1938 年的種族法則剝奪猶太人的權利，1943 年後約八千名猶太人被押往集中營。',
        en:'The Lateran Treaty of 1929 saw the Pope recognise Italy, made the Vatican an independent state and Catholicism the state religion. The racial laws of 1938 stripped Jews of their rights, and after 1943 some eight thousand Jews were deported to the camps.',
        fr:'Les accords du Latran de 1929 voient le pape reconnaître l’Italie, font du Vatican un État indépendant et du catholicisme la religion d’État. Les lois raciales de 1938 privent les Juifs de leurs droits, et après 1943 quelque huit mille Juifs sont déportés.' },
      society:{ zh:'法西斯政權以「統合主義」把勞資雙方納入國家組織，推動排乾沼澤、興建公共工程與「穀物之戰」。宣傳把墨索里尼塑造成無所不能的「領袖」。',
        en:'The regime folded employers and workers into state-run corporations and pushed land reclamation, public works and the “Battle for Grain”. Propaganda made Mussolini the all-powerful Duce.',
        fr:'Le régime intègre patrons et ouvriers dans des corporations d’État et lance assèchement des marais, grands travaux et « bataille du blé ». La propagande fait de Mussolini le Duce tout-puissant.' },
      culture:{ zh:'政權建造羅馬的 EUR 新區與大道，以古羅馬為模範宣揚帝國夢。異議知識分子如葛蘭西在獄中寫下《獄中札記》，影響了二十世紀的政治思想。',
        en:'The regime built Rome’s EUR district and grand avenues, using ancient Rome to promote its imperial dream. Dissidents such as Gramsci wrote in prison; his Prison Notebooks shaped twentieth-century political thought.',
        fr:'Le régime construit le quartier de l’EUR et de grandes avenues à Rome, s’appuyant sur la Rome antique pour son rêve impérial. Des opposants comme Gramsci écrivent en prison ; ses Cahiers de prison marquent la pensée politique du XXᵉ siècle.' },
      world:{ zh:'義大利入侵衣索比亞並使用毒氣，又併吞阿爾巴尼亞，與德國結成「軸心」。戰爭中義軍在希臘、北非與蘇聯接連失利，1943 年後抵抗運動與盟軍並肩作戰。',
        en:'Italy invaded Ethiopia, using poison gas, annexed Albania and formed the Axis with Germany. In the war Italian forces suffered defeats in Greece, North Africa and the Soviet Union, and after 1943 the Resistance fought alongside the Allies.',
        fr:'L’Italie envahit l’Éthiopie en utilisant des gaz, annexe l’Albanie et forme l’Axe avec l’Allemagne. Pendant la guerre, ses armées sont battues en Grèce, en Afrique du Nord et en URSS, et après 1943 la Résistance combat aux côtés des Alliés.' },
    }
  },
  {
    id:'firstrepublic', icon:'🛵', start:1945, end:1992, world:'coldwar',
    name:{ zh:'第一共和', en:'The First Republic', fr:'La Première République' },
    summary:{ zh:'1946 年公投廢除君主制，義大利成為共和國。基督教民主黨長期執政，西歐最大的共產黨則是最大的反對黨。五、六十年代的「經濟奇蹟」讓義大利從農業國變成工業強國；七十年代左右翼恐怖主義的「鉛之年代」讓國家陷入不安。',
      en:'A 1946 referendum abolished the monarchy and Italy became a republic. The Christian Democrats governed for decades, with Western Europe’s largest Communist Party as the main opposition. The “economic miracle” of the fifties and sixties turned Italy from a farming country into an industrial power, while the left- and right-wing terrorism of the 1970s, the “Years of Lead”, shook the country.',
      fr:'Le référendum de 1946 abolit la monarchie et l’Italie devient une république. La Démocratie chrétienne gouverne pendant des décennies, face au plus grand parti communiste d’Europe occidentale. Le « miracle économique » des années 1950 et 1960 fait d’un pays agricole une puissance industrielle, tandis que le terrorisme rouge et noir des « années de plomb » ébranle le pays dans les années 1970.' },
    events:[
      { y:1946, zh:'公投廢除君主制，成立共和國', en:'A referendum abolishes the monarchy and creates the Republic', fr:'Un référendum abolit la monarchie et crée la République' },
      { y:1948, zh:'共和國憲法生效', en:'The republican constitution comes into force', fr:'Entrée en vigueur de la Constitution républicaine' },
      { y:1957, zh:'在羅馬簽署《羅馬條約》，成立歐洲經濟共同體', en:'The Treaties of Rome found the European Economic Community', fr:'Les traités de Rome fondent la Communauté économique européenne' },
      { y:1960, zh:'羅馬奧運；費里尼的《生活的甜蜜》上映', en:'The Rome Olympics; Fellini’s La Dolce Vita', fr:'Jeux olympiques de Rome ; La Dolce Vita de Fellini' },
      { y:1978, by:'Aldo Moro', zh:'前總理莫羅被赤軍旅綁架殺害', en:'Former prime minister Aldo Moro is kidnapped and murdered by the Red Brigades', fr:'L’ancien président du Conseil Aldo Moro est enlevé et tué par les Brigades rouges' },
      { y:1986, zh:'巴勒莫的黑手黨「大審判」開庭', en:'The Mafia “maxi-trial” opens in Palermo', fr:'Ouverture du « maxi-procès » de la Mafia à Palerme' },
    ],
    themes:{
      state:{ zh:'憲法採議會制，政府平均每年換一次，但基督教民主黨始終是執政核心。冷戰下共產黨雖然得票率高，卻被排除在中央政府之外。',
        en:'The constitution set up a parliamentary system; governments changed about once a year, but the Christian Democrats were always at the core. In the Cold War the Communists won large votes yet were kept out of national government.',
        fr:'La Constitution instaure un régime parlementaire ; les gouvernements changent environ chaque année, mais la Démocratie chrétienne en reste toujours le cœur. Pendant la guerre froide, les communistes obtiennent beaucoup de voix mais restent exclus du gouvernement.' },
      faith:{ zh:'教會與基督教民主黨關係密切。1962 至 1965 年的梵蒂岡第二次大公會議改革了天主教，彌撒開始使用各地語言；1970 年代義大利以公投通過離婚與墮胎的合法化。',
        en:'The Church was closely tied to the Christian Democrats. The Second Vatican Council of 1962 to 1965 reformed Catholicism and brought Mass in local languages, and in the 1970s Italians legalised divorce and abortion, confirmed by referendums.',
        fr:'L’Église est étroitement liée à la Démocratie chrétienne. Le concile Vatican II, de 1962 à 1965, réforme le catholicisme et introduit la messe en langue vernaculaire, et dans les années 1970 les Italiens légalisent divorce et avortement, confirmés par référendum.' },
      society:{ zh:'數百萬南方人北上到工廠工作，偉士牌機車與飛雅特 500 成為大眾生活的象徵。南方的發展仍然落後，黑手黨與政治、經濟的勾結根深柢固。',
        en:'Millions of southerners moved north to work in the factories, and the Vespa and the Fiat 500 became symbols of everyday life. The south still lagged behind, and the Mafia’s ties to politics and business ran deep.',
        fr:'Des millions de méridionaux montent travailler dans les usines du Nord, et la Vespa et la Fiat 500 deviennent les symboles de la vie quotidienne. Le Sud reste en retard, et les liens de la Mafia avec la politique et l’économie sont profonds.' },
      culture:{ zh:'新寫實主義電影、費里尼、安東尼奧尼與萊昂內的電影影響全世界；卡爾維諾、艾可等作家與義大利設計、時尚在國際上大放異彩。',
        en:'Neorealist cinema and the films of Fellini, Antonioni and Leone influenced the world, while writers such as Calvino and Eco, and Italian design and fashion, won international fame.',
        fr:'Le néoréalisme et les films de Fellini, Antonioni et Leone influencent le monde entier, tandis que des écrivains comme Calvino et Eco, ainsi que le design et la mode italiens, rayonnent internationalement.' },
      world:{ zh:'義大利是北約與歐洲共同體的創始成員，《羅馬條約》就在羅馬簽署。它從戰敗國重新融入西方，並成為歐洲整合的堅定支持者。',
        en:'Italy was a founding member of NATO and the European Community, whose founding treaties were signed in Rome. From defeat it was reintegrated into the West and became a steadfast supporter of European integration.',
        fr:'L’Italie est membre fondateur de l’OTAN et de la Communauté européenne, dont les traités fondateurs sont signés à Rome. De pays vaincu, elle se réintègre à l’Occident et devient un soutien constant de la construction européenne.' },
    }
  },
  {
    id:'secondrepublic', icon:'🍝', start:1992, end:2026, world:'contemporary',
    name:{ zh:'第二共和', en:'The Second Republic', fr:'La Seconde République' },
    summary:{ zh:'1992 年米蘭檢察官揭發「賄賂之都」醜聞，「淨手運動」讓戰後的主要政黨相繼瓦解；同年法官法爾科內與博爾塞利諾遭黑手黨炸死。媒體大亨貝魯斯柯尼主導政壇近二十年，義大利加入歐元，卻長期面臨經濟停滯與高額國債。2022 年梅洛尼成為第一位女總理。',
      en:'In 1992 Milan prosecutors exposed the “Bribesville” scandal, and the Clean Hands investigations brought down the main post-war parties; the same year the judges Falcone and Borsellino were killed by Mafia bombs. The media tycoon Berlusconi dominated politics for nearly twenty years, and Italy joined the euro but has long struggled with stagnation and heavy public debt. In 2022 Giorgia Meloni became the first woman prime minister.',
      fr:'En 1992, les juges de Milan révèlent le scandale « Tangentopoli », et l’opération Mains propres fait tomber les grands partis d’après-guerre ; la même année, les juges Falcone et Borsellino sont tués par des attentats mafieux. Le magnat des médias Berlusconi domine la politique pendant près de vingt ans, et l’Italie entre dans l’euro mais souffre longtemps de stagnation et d’une lourde dette. En 2022, Giorgia Meloni devient la première femme présidente du Conseil.' },
    events:[
      { y:1992, zh:'「淨手運動」揭發政治貪腐；法爾科內與博爾塞利諾遇害', en:'Clean Hands exposes political corruption; Falcone and Borsellino are murdered', fr:'Mains propres révèle la corruption ; Falcone et Borsellino sont assassinés' },
      { y:1994, zh:'貝魯斯柯尼首次出任總理', en:'Berlusconi becomes prime minister for the first time', fr:'Berlusconi devient président du Conseil pour la première fois' },
      { y:1999, zh:'義大利加入歐元區', en:'Italy joins the euro', fr:'L’Italie entre dans la zone euro' },
      { y:2011, zh:'歐債危機中貝魯斯柯尼下台，蒙蒂組成技術官僚政府', en:'In the euro crisis Berlusconi resigns and Monti forms a technocratic government', fr:'Pendant la crise de l’euro, Berlusconi démissionne et Monti forme un gouvernement technique' },
      { y:2020, zh:'義大利成為歐洲第一個全國封城的國家', en:'Italy becomes the first European country to impose a national lockdown', fr:'L’Italie est le premier pays européen à imposer un confinement national' },
      { y:2021, zh:'前歐洲央行行長德拉吉組成聯合政府', en:'Former ECB president Mario Draghi forms a unity government', fr:'L’ancien président de la BCE Mario Draghi forme un gouvernement d’union' },
      { y:2022, zh:'梅洛尼成為第一位女總理', en:'Giorgia Meloni becomes the first woman prime minister', fr:'Giorgia Meloni devient la première femme présidente du Conseil' },
    ],
    themes:{
      state:{ zh:'選舉制度屢次修改，政黨不斷重組，形成中右與中左兩大陣營，後來又出現五星運動等反建制力量。政府更迭依然頻繁，總統常在危機中扮演調停角色。',
        en:'The electoral system was changed again and again and parties kept regrouping into centre-right and centre-left camps, later joined by anti-establishment forces such as the Five Star Movement. Governments still changed often, and the president frequently stepped in to mediate in crises.',
        fr:'Le mode de scrutin change à plusieurs reprises et les partis se recomposent en blocs de centre droit et de centre gauche, rejoints plus tard par des forces antisystème comme le Mouvement 5 étoiles. Les gouvernements changent toujours souvent, et le président joue fréquemment les médiateurs en temps de crise.' },
      faith:{ zh:'天主教在日常生活中的影響逐漸減弱，2016 年承認同性伴侶的民事結合。2013 年本篤十六世辭職，這是近六百年來第一位主動退位的教宗。',
        en:'Catholicism’s hold on daily life weakened, and civil unions for same-sex couples were recognised in 2016. In 2013 Benedict XVI resigned, the first pope to step down in nearly six hundred years.',
        fr:'L’emprise du catholicisme sur la vie quotidienne s’affaiblit, et les unions civiles entre personnes de même sexe sont reconnues en 2016. En 2013, Benoît XVI renonce, premier pape à démissionner depuis près de six siècles.' },
      society:{ zh:'經濟成長長期停滯，國債占國內生產毛額的比例名列歐洲前茅，年輕人大量出國工作。義大利是全世界人口老化最嚴重的國家之一，同時成為地中海難民的主要上岸地。',
        en:'Growth stalled for years, public debt as a share of GDP was among the highest in Europe, and many young people left to work abroad. Italy has one of the oldest populations in the world and has become a main landing point for migrants crossing the Mediterranean.',
        fr:'La croissance stagne pendant des années, la dette publique rapportée au PIB est parmi les plus élevées d’Europe, et beaucoup de jeunes partent travailler à l’étranger. L’Italie a l’une des populations les plus âgées du monde et devient un point d’arrivée majeur des migrants traversant la Méditerranée.' },
      culture:{ zh:'義大利擁有全世界最多的世界遺產之一，觀光業至關重要；威尼斯、佛羅倫斯等城市面臨過度觀光的壓力，威尼斯在 2024 年開始對一日遊客收費。義大利飲食與時尚品牌在全球大受歡迎。',
        en:'Italy has one of the largest numbers of World Heritage sites, and tourism is vital; Venice and Florence struggle with overtourism, and in 2024 Venice began charging day-trippers an entry fee. Italian food and fashion brands are popular worldwide.',
        fr:'L’Italie compte l’un des plus grands nombres de sites du patrimoine mondial, et le tourisme est essentiel ; Venise et Florence souffrent du surtourisme, et Venise fait payer depuis 2024 un droit d’entrée aux visiteurs à la journée. La cuisine et les marques de mode italiennes sont prisées dans le monde entier.' },
      world:{ zh:'義大利是歐元區第三大經濟體，在歐債危機中一度被視為最大的風險。它是地中海移民問題的前線，也是歐盟與北約中立場較為親近大西洋兩岸合作的成員。',
        en:'Italy is the euro area’s third-largest economy and was at one point seen as its biggest risk in the debt crisis. It is on the front line of Mediterranean migration and a firmly Atlanticist member of the EU and NATO.',
        fr:'L’Italie est la troisième économie de la zone euro et fut un temps considérée comme son plus grand risque pendant la crise de la dette. Elle est en première ligne des migrations en Méditerranée et un membre résolument atlantiste de l’UE et de l’OTAN.' },
    }
  },
  ]
},
{
  id:'taiwan', flag:'flag-tw', color:'#c0392b',
  name:{ zh:'台灣', en:'Taiwan', fr:'Taïwan' },
  intro:{ zh:'台灣原本是南島語族原住民的家園。十七世紀起，荷蘭、西班牙、鄭氏、清帝國、日本與中華民國先後統治這座島，每一次政權更替都帶來新的移民、語言與制度。二十世紀後半，台灣從戒嚴走向民主，也在國際處境艱難中發展成全球半導體產業的關鍵。這裡用九個時期與五條主題線索，閱讀台灣的歷史。',
    en:'Taiwan was first the home of Austronesian Indigenous peoples. From the seventeenth century the Dutch, the Spanish, the Zheng regime, the Qing empire, Japan and the Republic of China ruled the island in turn, each change bringing new settlers, languages and institutions. In the later twentieth century Taiwan moved from martial law to democracy and, despite a difficult international position, became central to the world’s semiconductor industry. Nine periods and five thematic threads take you through its history.',
    fr:'Taïwan fut d’abord la terre des peuples autochtones austronésiens. À partir du XVIIᵉ siècle, Hollandais, Espagnols, régime des Zheng, empire Qing, Japon et République de Chine gouvernent tour à tour l’île, chaque changement apportant nouveaux colons, langues et institutions. Dans la seconde moitié du XXᵉ siècle, Taïwan passe de la loi martiale à la démocratie et devient, malgré une situation internationale difficile, un acteur clé des semi-conducteurs mondiaux. Neuf périodes et cinq fils thématiques parcourent son histoire.' },
  threads:{
    state:{ intro:{ zh:'從部落社會，到荷蘭、鄭氏、清、日本與中華民國的統治，再到民主化：台灣是一部統治者不斷更替、自主意識逐漸成形的歷史。',
      en:'From tribal societies through Dutch, Zheng, Qing, Japanese and ROC rule to democratisation: a history of changing rulers and a slowly emerging sense of self-government.',
      fr:'Des sociétés tribales aux dominations hollandaise, Zheng, Qing, japonaise et chinoise, puis à la démocratisation : une histoire de maîtres successifs et d’une conscience d’autonomie qui s’affirme peu à peu.' } },
    faith:{ name:{ zh:'信仰與宗教', en:'Faith & Religion', fr:'Croyances et religions' },
      intro:{ zh:'原住民的祖靈信仰、漢人的媽祖與王爺等民間信仰、基督教與佛教並存，廟宇至今仍是地方社會的中心。',
        en:'Indigenous ancestral beliefs, Han folk religion around Mazu and the royal lords, Christianity and Buddhism coexist, and temples are still the heart of local life.',
        fr:'Croyances ancestrales autochtones, religion populaire han autour de Mazu et des seigneurs royaux, christianisme et bouddhisme coexistent, et les temples restent au cœur de la vie locale.' } },
    society:{ intro:{ zh:'從鹿皮、米與糖的出口，到加工出口區、經濟奇蹟與半導體產業。',
      en:'From exports of deerskins, rice and sugar to export-processing zones, an economic miracle and the semiconductor industry.',
      fr:'Des exportations de peaux de cerf, de riz et de sucre aux zones franches, au miracle économique et aux semi-conducteurs.' } },
    culture:{ intro:{ zh:'原住民族語、台語、客語、華語與日語交織的社會，以及在其中逐漸成形的台灣認同。',
      en:'A society woven from Indigenous languages, Taiwanese Hokkien, Hakka, Mandarin and Japanese, and the Taiwanese identity that took shape within it.',
      fr:'Une société tissée de langues autochtones, de taïwanais, de hakka, de mandarin et de japonais, et l’identité taïwanaise qui s’y est formée.' } },
    world:{ name:{ zh:'台灣與世界', en:'Taiwan & the World', fr:'Taïwan et le monde' },
      intro:{ zh:'位在東亞航路的要衝，台灣一再被大國爭奪，也在冷戰與當代的地緣政治中處於前線。',
        en:'Set on the sea lanes of East Asia, Taiwan has been fought over by great powers again and again, and stands on the front line of Cold War and present-day geopolitics.',
        fr:'Au carrefour des routes maritimes d’Asie orientale, Taïwan a sans cesse été disputée par les grandes puissances et se trouve en première ligne de la guerre froide et de la géopolitique actuelle.' } },
  },
  periods:[
  {
    id:'prehistory', icon:'🏹', start:-30000, end:1624,
    name:{ zh:'原住民與史前台灣', en:'Indigenous and Prehistoric Taiwan', fr:'Taïwan autochtone et préhistorique' },
    summary:{ zh:'台灣最早的人類遺跡可追溯到三萬年前的長濱文化。約六千年前出現的大坌坑文化，被認為與今日原住民族的祖先有關；台灣也常被視為南島語族擴散的起點之一，這個語族後來分布到太平洋與印度洋的許多島嶼。十七世紀以前，島上由眾多部落各自生活，漢人與日本人的海商與漁民只是零星往來。',
      en:'The oldest human traces in Taiwan, the Changbin culture, go back some 30,000 years. The Dapenkeng culture, appearing about 6,000 years ago, is linked to the ancestors of today’s Indigenous peoples, and Taiwan is often seen as a starting point of the Austronesian expansion that later reached islands across the Pacific and Indian Oceans. Before the seventeenth century the island was home to many separate tribes, with only occasional visits by Chinese and Japanese traders and fishermen.',
      fr:'Les plus anciennes traces humaines de Taïwan, la culture de Changbin, remontent à quelque 30 000 ans. La culture de Dapenkeng, apparue il y a environ 6 000 ans, est liée aux ancêtres des peuples autochtones actuels, et Taïwan passe souvent pour un point de départ de l’expansion austronésienne, qui atteindra des îles du Pacifique et de l’océan Indien. Avant le XVIIᵉ siècle, l’île est peuplée de nombreuses tribus distinctes, et marchands et pêcheurs chinois et japonais n’y passent qu’occasionnellement.' },
    events:[
      { y:-30000, c:true, zh:'長濱文化：台灣已知最早的人類活動', en:'The Changbin culture: the earliest known human presence in Taiwan', fr:'Culture de Changbin : la plus ancienne présence humaine connue à Taïwan' },
      { y:-4000, c:true, zh:'大坌坑文化出現，與南島語族祖先有關', en:'The Dapenkeng culture appears, linked to Austronesian ancestors', fr:'Apparition de la culture de Dapenkeng, liée aux ancêtres austronésiens' },
      { y:1582, zh:'葡萄牙船隻在台灣沿岸觸礁，是西方人登陸的最早紀錄之一', en:'A Portuguese ship is wrecked off Taiwan, one of the first recorded European landings', fr:'Un navire portugais fait naufrage au large de Taïwan, l’un des premiers débarquements européens attestés' },
      { y:1603, zh:'陳第隨明軍追剿海盜來台，寫下描述原住民生活的《東番記》', en:'Chen Di, with a Ming expedition against pirates, writes the Dongfan Ji describing Indigenous life', fr:'Chen Di, venu avec une expédition Ming contre les pirates, décrit la vie autochtone dans le Dongfan ji' },
    ],
    themes:{
      state:{ zh:'原住民各族以部落為單位，有頭目、長老會議或年齡階級等不同制度，沒有統一的國家。中部一度出現由多個部落組成的聯盟，荷蘭人稱為「大肚王國」。',
        en:'Indigenous peoples lived in tribes with chiefs, councils of elders or age-grade systems, with no single state. In central Taiwan an alliance of villages, which the Dutch called the Kingdom of Middag, briefly emerged.',
        fr:'Les peuples autochtones vivent en tribus dotées de chefs, de conseils d’anciens ou de classes d’âge, sans État unifié. Au centre de l’île apparaît une alliance de villages que les Hollandais appellent le royaume de Middag.' },
      faith:{ zh:'各族信仰祖靈與自然中的神靈，以祭典維繫社群，例如賽夏族的矮靈祭、阿美族的豐年祭，至今仍在舉行。',
        en:'Each people honoured ancestral spirits and the spirits of nature through ceremonies that held the community together, such as the Saisiyat paSta’ay and the Amis harvest festival, still held today.',
        fr:'Chaque peuple honore les esprits des ancêtres et de la nature par des cérémonies qui soudent la communauté, comme le paSta’ay des Saisiyat ou la fête des moissons des Amis, toujours célébrées.' },
      society:{ zh:'以小米、芋頭種植與狩獵、漁撈為生，平原上有大批梅花鹿，鹿皮後來成為荷蘭時期的重要出口品。',
        en:'People lived on millet and taro, hunting and fishing; great herds of sika deer roamed the plains, and their skins would become a major export under the Dutch.',
        fr:'On vit du millet et du taro, de la chasse et de la pêche ; d’immenses troupeaux de cerfs sika parcourent les plaines, et leurs peaux deviendront une grande exportation sous les Hollandais.' },
      culture:{ zh:'台灣的南島語言分歧極大，語言學家認為這代表語族在台灣停留了很長的時間。各族以口傳神話、編織、雕刻與歌謠傳承文化。',
        en:'Taiwan’s Austronesian languages are extremely diverse, which linguists take as a sign that the family lived here for a very long time. Each people passed on its culture through oral myth, weaving, carving and song.',
        fr:'Les langues austronésiennes de Taïwan sont d’une grande diversité, signe pour les linguistes d’une très longue présence de cette famille dans l’île. Chaque peuple transmet sa culture par les mythes oraux, le tissage, la sculpture et le chant.' },
      world:{ zh:'台灣海峽沿岸是東亞海商與海盜活動的地帶，明代稱台灣為「東番」或「小琉球」，但並未納入版圖。',
        en:'The Taiwan Strait was a zone of East Asian traders and pirates; Ming China called Taiwan “Dongfan” or “Lesser Liuqiu” but never brought it under its rule.',
        fr:'Le détroit de Taïwan est un espace de marchands et de pirates d’Asie orientale ; la Chine des Ming nomme l’île « Dongfan » ou « Petit Liuqiu », sans jamais l’administrer.' },
    }
  },
  {
    id:'dutch', icon:'⛵', start:1624, end:1662, world:'renaissance_exploration',
    name:{ zh:'荷蘭與西班牙時期', en:'The Dutch and Spanish Period', fr:'La période hollandaise et espagnole' },
    summary:{ zh:'荷蘭東印度公司在 1624 年占領台南一帶，興建熱蘭遮城，把台灣當作與中國、日本貿易的轉運站；西班牙人則在 1626 年占領北部的雞籠與淡水，1642 年被荷蘭人逐出。荷蘭人招募福建農民來台開墾，開始了大規模的漢人移民，並向原住民傳教。',
      en:'The Dutch East India Company occupied the Tainan area in 1624 and built Fort Zeelandia, using Taiwan as an entrepôt for trade with China and Japan; the Spanish seized Keelung and Tamsui in the north in 1626 and were driven out by the Dutch in 1642. The Dutch recruited farmers from Fujian, beginning large-scale Han migration, and sent missionaries to the Indigenous peoples.',
      fr:'La Compagnie néerlandaise des Indes orientales occupe la région de Tainan en 1624 et y bâtit le fort Zeelandia, faisant de Taïwan un entrepôt du commerce avec la Chine et le Japon ; les Espagnols s’emparent de Keelung et Tamsui au nord en 1626, avant d’en être chassés par les Hollandais en 1642. Les Hollandais recrutent des paysans du Fujian, amorçant une immigration han massive, et envoient des missionnaires chez les autochtones.' },
    events:[
      { y:1624, zh:'荷蘭東印度公司占領大員（今台南安平），興建熱蘭遮城', en:'The Dutch East India Company occupies Tayouan (Anping, Tainan) and builds Fort Zeelandia', fr:'La VOC occupe Tayouan (Anping, Tainan) et bâtit le fort Zeelandia' },
      { y:1626, zh:'西班牙人占領北部的雞籠', en:'The Spanish occupy Keelung in the north', fr:'Les Espagnols occupent Keelung au nord' },
      { y:1642, zh:'荷蘭人逐出西班牙人，控制北部', en:'The Dutch drive out the Spanish and take the north', fr:'Les Hollandais chassent les Espagnols et prennent le nord' },
      { y:1652, zh:'郭懷一領導漢人農民起事，遭荷蘭人鎮壓', en:'Guo Huaiyi leads a Han peasant revolt, crushed by the Dutch', fr:'Guo Huaiyi mène une révolte paysanne han, écrasée par les Hollandais' },
      { y:1661, zh:'鄭成功率軍登陸鹿耳門，包圍熱蘭遮城', en:'Zheng Chenggong (Koxinga) lands at Luermen and besieges Fort Zeelandia', fr:'Zheng Chenggong (Koxinga) débarque à Luermen et assiège le fort Zeelandia' },
      { y:1662, zh:'荷蘭人投降，撤離台灣', en:'The Dutch surrender and leave Taiwan', fr:'Les Hollandais capitulent et quittent Taïwan' },
    ],
    themes:{
      state:{ zh:'荷蘭東印度公司是一家商業公司，在台灣設長官管理，透過「地方會議」讓各部落承認公司的統治，並向漢人收取人頭稅與各種稅金。',
        en:'The Dutch East India Company was a trading company that governed through a governor at Zeelandia; it made the villages acknowledge its rule at “Landdag” assemblies and taxed Han settlers through a poll tax and other levies.',
        fr:'La VOC, compagnie de commerce, gouverne par un gouverneur résidant à Zeelandia ; elle fait reconnaître son autorité aux villages lors d’assemblées (Landdag) et taxe les colons han par une capitation et d’autres impôts.' },
      faith:{ zh:'荷蘭傳教士在西拉雅等平埔族間傳播基督教，並用羅馬字拼寫族語，形成「新港文書」，這種書寫方式在荷蘭人離開後仍沿用了一百多年。',
        en:'Dutch missionaries spread Christianity among plains peoples such as the Siraya and wrote their languages in the Latin alphabet; this writing, seen in the “Sinkan manuscripts”, remained in use for more than a century after the Dutch left.',
        fr:'Les missionnaires hollandais évangélisent les peuples des plaines comme les Siraya et transcrivent leurs langues en alphabet latin ; cette écriture, visible dans les « manuscrits de Sinkan », reste en usage plus d’un siècle après le départ des Hollandais.' },
      society:{ zh:'荷蘭人出口鹿皮到日本、蔗糖到波斯與日本，並轉運中國的絲與瓷器。漢人移民開墾土地種植稻米與甘蔗，鹿群因過度捕獵而大幅減少。',
        en:'The Dutch exported deerskins to Japan and sugar to Persia and Japan, and shipped on Chinese silk and porcelain. Han settlers cleared land for rice and sugar cane, while overhunting sharply reduced the deer herds.',
        fr:'Les Hollandais exportent les peaux de cerf vers le Japon et le sucre vers la Perse et le Japon, et réexpédient soie et porcelaine chinoises. Les colons han défrichent pour le riz et la canne, tandis que la chasse intensive décime les cerfs.' },
      culture:{ zh:'荷蘭人留下的城堡、地圖與公司日誌，是研究十七世紀台灣最重要的史料。',
        en:'The forts, maps and company journals left by the Dutch are the most important sources for seventeenth-century Taiwan.',
        fr:'Forts, cartes et journaux de la Compagnie laissés par les Hollandais sont les sources essentielles sur la Taïwan du XVIIᵉ siècle.' },
      world:{ zh:'台灣被捲入荷蘭、西班牙、葡萄牙與日本在東亞的海上競爭，成為全球貿易網絡中的一個節點。',
        en:'Taiwan was drawn into the maritime rivalry of the Dutch, Spanish, Portuguese and Japanese in East Asia and became a node in a global trading network.',
        fr:'Taïwan est prise dans la rivalité maritime des Hollandais, des Espagnols, des Portugais et des Japonais en Asie orientale, et devient un nœud du commerce mondial.' },
    }
  },
  {
    id:'tungning', icon:'🏯', start:1662, end:1683, world:'reformation',
    name:{ zh:'鄭氏東寧時期', en:'The Kingdom of Tungning (Zheng regime)', fr:'Le royaume de Tungning (régime des Zheng)' },
    summary:{ zh:'鄭成功是海商之子、母親是日本人，以「反清復明」為號召，奪下台灣作為根據地，但登陸隔年就去世。兒子鄭經改稱東寧，在陳永華輔佐下設官制、建孔廟、推行屯田。鄭氏政權維持了二十一年，1683 年清朝的施琅在澎湖擊敗鄭軍，鄭克塽投降。',
      en:'Zheng Chenggong, son of a maritime trader and a Japanese mother, took Taiwan as a base for his cause of restoring the Ming against the Qing, but died the year after landing. His son Zheng Jing renamed the realm Tungning and, with Chen Yonghua’s help, set up an administration, built a Confucian temple and settled soldiers on the land. The regime lasted twenty-one years until the Qing admiral Shi Lang defeated it at Penghu in 1683 and Zheng Keshuang surrendered.',
      fr:'Zheng Chenggong, fils d’un marchand maritime et d’une mère japonaise, prend Taïwan comme base pour sa cause, restaurer les Ming contre les Qing, mais meurt l’année suivant son débarquement. Son fils Zheng Jing rebaptise le royaume Tungning et, aidé de Chen Yonghua, crée une administration, bâtit un temple de Confucius et installe des colonies militaires. Le régime dure vingt et un ans, jusqu’à la victoire de l’amiral Qing Shi Lang à Penghu en 1683 et la reddition de Zheng Keshuang.' },
    events:[
      { y:1662, zh:'鄭成功去世，鄭經繼位', en:'Zheng Chenggong dies and Zheng Jing succeeds him', fr:'Mort de Zheng Chenggong ; Zheng Jing lui succède' },
      { y:1666, by:'Chen Yonghua', zh:'台南孔廟落成，稱「全臺首學」', en:'The Confucius Temple of Tainan, “Taiwan’s first school”, is completed', fr:'Achèvement du temple de Confucius de Tainan, « première école de Taïwan »' },
      { y:1683, zh:'澎湖海戰，鄭克塽降清', en:'Battle of Penghu: Zheng Keshuang surrenders to the Qing', fr:'Bataille de Penghu : Zheng Keshuang se rend aux Qing' },
    ],
    themes:{
      state:{ zh:'鄭氏在台灣建立承天府與天興、萬年兩縣，是台灣第一個由漢人建立的政權，但仍奉明朝正朔。',
        en:'The Zhengs created Chengtian prefecture with two counties, the first Han Chinese government in Taiwan, though it still used the Ming calendar.',
        fr:'Les Zheng créent la préfecture de Chengtian et deux districts : premier gouvernement han à Taïwan, qui garde toutefois le calendrier des Ming.' },
      faith:{ zh:'隨軍民而來的閩南信仰在台灣扎根，鄭成功本人死後也被民間奉祀為「開台聖王」。',
        en:'The folk religion of southern Fujian took root with the soldiers and settlers, and Zheng Chenggong himself was later worshipped as the “Sage King who opened Taiwan”.',
        fr:'La religion populaire du sud du Fujian s’enracine avec soldats et colons, et Zheng Chenggong est lui-même vénéré après sa mort comme le « roi saint qui ouvrit Taïwan ».' },
      society:{ zh:'軍隊屯田開墾，今天台南、高雄許多叫「營」、「鎮」的地名就源自鄭氏軍屯。鄭氏也延續與日本、東南亞的貿易。',
        en:'Soldiers farmed the land, and many place names in Tainan and Kaohsiung ending in “camp” or “garrison” come from these military colonies. The Zhengs also kept up trade with Japan and Southeast Asia.',
        fr:'Les soldats cultivent la terre, et nombre de toponymes de Tainan et Kaohsiung en « camp » ou « garnison » viennent de ces colonies militaires. Les Zheng poursuivent le commerce avec le Japon et l’Asie du Sud-Est.' },
      culture:{ zh:'孔廟與科舉式的教育制度引入台灣，儒學從此成為漢人社會的重要基礎。',
        en:'The Confucian temple and examination-style schooling came to Taiwan, making Confucian learning a foundation of Han society.',
        fr:'Le temple de Confucius et un enseignement de type mandarinal arrivent à Taïwan, faisant du confucianisme un fondement de la société han.' },
      world:{ zh:'清朝為了切斷鄭氏的補給實施「遷界令」，強迫沿海居民內遷，東亞海上貿易受到重創。',
        en:'To cut off the Zhengs’ supplies the Qing ordered the coastal evacuation, forcing coastal populations inland and badly damaging East Asian sea trade.',
        fr:'Pour couper les Zheng de leurs ravitaillements, les Qing ordonnent l’évacuation des côtes, repoussant les populations vers l’intérieur et frappant durement le commerce maritime.' },
    }
  },
  {
    id:'qing', icon:'🐉', start:1683, end:1895, world:'industrial',
    name:{ zh:'清領時期', en:'Qing Rule', fr:'La domination Qing' },
    summary:{ zh:'清朝起初只是為了防範台灣成為反清基地才將它納入版圖，長期限制移民。即便如此，大批福建與廣東移民仍渡海而來，開墾西部平原，械鬥與民變頻繁，有「三年一小反、五年一大亂」之說。十九世紀後半台灣開港通商，茶、糖、樟腦出口興盛；日本與法國先後進犯後，清朝在 1885 年把台灣升格為行省，劉銘傳推動鐵路與電報等現代化建設。',
      en:'The Qing annexed Taiwan mainly to stop it becoming a base for rebels, and long restricted migration. Even so, great numbers of settlers crossed from Fujian and Guangdong to clear the western plains, and feuds and uprisings were so frequent that people spoke of “a small revolt every three years, a big rebellion every five”. In the later nineteenth century Taiwan’s ports were opened and tea, sugar and camphor exports boomed; after attacks by Japan and France, the Qing made Taiwan a province in 1885, and Liu Mingchuan built railways and telegraphs.',
      fr:'Les Qing annexent Taïwan surtout pour l’empêcher de redevenir une base rebelle, et restreignent longtemps l’immigration. De nombreux colons du Fujian et du Guangdong traversent pourtant pour défricher les plaines de l’ouest, et rixes et révoltes sont si fréquentes qu’on parle d’« une petite révolte tous les trois ans, une grande tous les cinq ». Dans la seconde moitié du XIXᵉ siècle, l’ouverture des ports fait prospérer thé, sucre et camphre ; après les attaques du Japon et de la France, les Qing font de Taïwan une province en 1885, et Liu Mingchuan construit chemins de fer et télégraphe.' },
    events:[
      { y:1684, zh:'設台灣府，隸屬福建省', en:'Taiwan prefecture is created under Fujian province', fr:'Création de la préfecture de Taïwan, rattachée au Fujian' },
      { y:1721, zh:'朱一貴事件', en:'The Zhu Yigui uprising', fr:'Révolte de Zhu Yigui' },
      { y:1786, by:'Lin Shuangwen', zh:'林爽文事件，清朝耗時一年多才平定', en:'The Lin Shuangwen rebellion, which took the Qing more than a year to put down', fr:'Révolte de Lin Shuangwen, que les Qing mettent plus d’un an à réprimer' },
      { y:1860, zh:'依《天津條約》，台灣陸續開港通商', en:'Under the Treaty of Tianjin, Taiwan’s ports open to foreign trade', fr:'En vertu du traité de Tianjin, les ports de Taïwan s’ouvrent au commerce étranger' },
      { y:1872, zh:'加拿大傳教士馬偕抵達淡水', en:'The Canadian missionary George Leslie Mackay arrives in Tamsui', fr:'Le missionnaire canadien George Leslie Mackay arrive à Tamsui' },
      { y:1874, zh:'牡丹社事件，日本出兵恆春半島', en:'The Mudan incident: Japan sends troops to the Hengchun peninsula', fr:'Incident de Mudan : le Japon envoie des troupes dans la péninsule de Hengchun' },
      { y:1884, zh:'清法戰爭，法軍進攻基隆與淡水', en:'Sino-French War: French forces attack Keelung and Tamsui', fr:'Guerre franco-chinoise : les Français attaquent Keelung et Tamsui' },
      { y:1885, zh:'台灣建省，劉銘傳出任首任巡撫', en:'Taiwan becomes a province with Liu Mingchuan as first governor', fr:'Taïwan devient une province, Liu Mingchuan premier gouverneur' },
      { y:1891, zh:'基隆至台北的鐵路通車', en:'The Keelung–Taipei railway opens', fr:'Ouverture du chemin de fer Keelung–Taipei' },
    ],
    themes:{
      state:{ zh:'清朝起初對台灣採消極治理，劃定「番界」禁止漢人越界進入原住民地區；牡丹社事件後才改採積極的「開山撫番」政策，並在 1885 年建省。',
        en:'At first the Qing governed Taiwan passively, drawing a boundary to keep Han settlers out of Indigenous lands; only after the Mudan incident did it adopt an active policy of “opening the mountains and pacifying the aborigines”, making Taiwan a province in 1885.',
        fr:'Les Qing administrent d’abord Taïwan a minima, traçant une frontière interdisant aux Han les terres autochtones ; après l’incident de Mudan seulement, ils adoptent une politique active d’« ouverture des montagnes », et font de Taïwan une province en 1885.' },
      faith:{ zh:'移民帶來媽祖、王爺、三山國王等信仰，廟宇同時是宗族與地方社會的中心。北部的馬偕與南部的長老教會傳教士，也開設醫院與學校。',
        en:'Settlers brought the cults of Mazu, the royal lords and the Three Mountain Kings, and temples became centres of clan and local life. Presbyterian missionaries, Mackay in the north and others in the south, opened hospitals and schools.',
        fr:'Les colons apportent les cultes de Mazu, des seigneurs royaux et des rois des trois montagnes, et les temples deviennent le centre de la vie des clans et des villages. Les missionnaires presbytériens, Mackay au nord et d’autres au sud, ouvrent hôpitaux et écoles.' },
      society:{ zh:'漢人移民以閩南與客家為主，彼此常因爭奪土地與水源而械鬥；平埔族的土地逐漸流失。開港後，北部的茶與樟腦、南部的糖成為主要出口，經濟重心逐漸北移。',
        en:'Han settlers were mostly Hokkien and Hakka, who often fought over land and water, while the plains peoples steadily lost their land. After the ports opened, tea and camphor in the north and sugar in the south became the main exports, and the economic centre shifted north.',
        fr:'Les colons han, surtout hoklo et hakka, se battent souvent pour la terre et l’eau, tandis que les peuples des plaines perdent peu à peu leurs terres. Après l’ouverture des ports, thé et camphre au nord, sucre au sud deviennent les principales exportations, et le centre économique se déplace vers le nord.' },
      culture:{ zh:'書院與科舉在各地發展，「一府二鹿三艋舺」描述了台南、鹿港與萬華的繁華。民間戲曲、廟宇建築與節慶逐漸形成台灣漢人社會的樣貌。',
        en:'Academies and the civil examinations spread, and the saying “first the prefecture, second Lukang, third Monga” captured the prosperity of Tainan, Lukang and Wanhua. Folk opera, temple architecture and festivals shaped Taiwan’s Han society.',
        fr:'Académies et examens se développent, et le dicton « d’abord la préfecture, ensuite Lukang, puis Monga » résume la prospérité de Tainan, Lukang et Wanhua. Opéra populaire, architecture des temples et fêtes façonnent la société han de Taïwan.' },
      world:{ zh:'十九世紀列強的目光落到台灣：英美商人進駐開港城市，日本在 1874 年出兵，法國在 1884 年進攻北部並占領澎湖。',
        en:'In the nineteenth century the powers turned their eyes on Taiwan: British and American merchants settled in the treaty ports, Japan sent troops in 1874, and France attacked the north and occupied Penghu in 1884–85.',
        fr:'Au XIXᵉ siècle, les puissances s’intéressent à Taïwan : marchands britanniques et américains s’installent dans les ports ouverts, le Japon envoie des troupes en 1874, et la France attaque le nord et occupe Penghu en 1884-1885.' },
    }
  },
  {
    id:'japanese', icon:'🌸', start:1895, end:1945, world:'worldwar',
    name:{ zh:'日治時期', en:'Japanese Rule', fr:'La période japonaise' },
    summary:{ zh:'甲午戰爭後清朝依《馬關條約》把台灣割讓給日本。台灣士紳短暫成立「台灣民主國」，日軍花了數個月才平定各地的抵抗。日本以總督府統治五十年，建設鐵路、港口、水利與公共衛生，推行教育與戶口調查，也以軍警嚴厲鎮壓反抗。1920 年代台灣人發起議會設置請願與文化運動；1930 年的霧社事件震驚日本；戰爭時期則推行皇民化運動。',
      en:'After the Sino-Japanese War the Qing ceded Taiwan to Japan by the Treaty of Shimonoseki. Local gentry briefly proclaimed a Republic of Formosa, and it took Japanese troops months to crush resistance. Japan ruled for fifty years through a Governor-General, building railways, ports, irrigation and public health, spreading schooling and household registration, and suppressing resistance with soldiers and police. In the 1920s Taiwanese petitioned for a parliament and launched a cultural movement; the Wushe uprising of 1930 shocked Japan, and in wartime the Kōminka movement sought to turn Taiwanese into loyal imperial subjects.',
      fr:'Après la guerre sino-japonaise, les Qing cèdent Taïwan au Japon par le traité de Shimonoseki. Des notables proclament brièvement une République de Formose, et les troupes japonaises mettent des mois à briser la résistance. Le Japon gouverne cinquante ans par un gouverneur général, construisant chemins de fer, ports, irrigation et santé publique, développant l’école et l’état civil, et réprimant la résistance par l’armée et la police. Dans les années 1920, les Taïwanais réclament un parlement et lancent un mouvement culturel ; le soulèvement de Wushe, en 1930, choque le Japon, et la guerre amène la politique de « japonisation » (kōminka).' },
    events:[
      { y:1895, zh:'《馬關條約》割讓台灣；台灣民主國與乙未戰爭', en:'Treaty of Shimonoseki cedes Taiwan; the Republic of Formosa and the war of resistance', fr:'Le traité de Shimonoseki cède Taïwan ; République de Formose et guerre de résistance' },
      { y:1908, zh:'縱貫鐵路全線通車', en:'The north–south railway is completed', fr:'Achèvement de la ligne ferroviaire nord-sud' },
      { y:1915, zh:'西來庵事件，最後一次大規模武裝抗日', en:'The Tapani incident, the last large armed uprising against Japan', fr:'Incident de Tapani, dernier grand soulèvement armé contre le Japon' },
      { y:1921, zh:'台灣文化協會成立，議會設置請願運動展開', en:'The Taiwanese Cultural Association is founded and petitions for a parliament begin', fr:'Fondation de l’Association culturelle taïwanaise et début des pétitions pour un parlement' },
      { y:1930, zh:'霧社事件；嘉南大圳完工', en:'The Wushe uprising; the Chianan irrigation system is completed', fr:'Soulèvement de Wushe ; achèvement du canal de Chianan' },
      { y:1937, zh:'中日戰爭爆發，皇民化運動展開', en:'The Sino-Japanese War begins and the Kōminka movement is launched', fr:'Début de la guerre sino-japonaise et lancement de la japonisation' },
      { y:1945, zh:'日本戰敗投降', en:'Japan surrenders', fr:'Capitulation du Japon' },
    ],
    themes:{
      state:{ zh:'台灣總督握有行政、立法與軍事大權，警察深入每個村落。日本把台灣當作殖民地治理，台灣人在政治上始終沒有平等的權利，1935 年才有部分地方議員選舉。',
        en:'The Governor-General held executive, legislative and military power, and the police reached into every village. Taiwan was governed as a colony and Taiwanese never had equal political rights; limited local elections came only in 1935.',
        fr:'Le gouverneur général détient les pouvoirs exécutif, législatif et militaire, et la police est présente dans chaque village. Taïwan est administrée en colonie, et les Taïwanais n’obtiennent jamais l’égalité politique ; des élections locales limitées n’arrivent qu’en 1935.' },
      faith:{ zh:'日本引進神社與佛教宗派，皇民化時期推動參拜神社、整理寺廟，但民間信仰仍頑強延續。',
        en:'Japan introduced Shinto shrines and Japanese Buddhist sects, and during the Kōminka period pushed shrine worship and the consolidation of temples, yet folk religion endured.',
        fr:'Le Japon introduit sanctuaires shintō et écoles bouddhiques japonaises, et pousse pendant la japonisation au culte des sanctuaires et à la fermeture de temples, mais la religion populaire résiste.' },
      society:{ zh:'糖業、米作與水利讓台灣成為日本的糧倉，嘉南大圳灌溉了廣大的嘉南平原。現代學校、醫療與衛生制度普及，也引進標準時間、度量衡與戶口制度。',
        en:'Sugar, rice and irrigation made Taiwan Japan’s granary, and the Chianan canal watered the great Chianan plain. Modern schools, medicine and public health spread, along with standard time, weights and measures and household registration.',
        fr:'Le sucre, le riz et l’irrigation font de Taïwan le grenier du Japon, et le canal de Chianan irrigue la grande plaine du même nom. Écoles, médecine et hygiène modernes se diffusent, avec l’heure standard, les poids et mesures et l’état civil.' },
      culture:{ zh:'蔣渭水、林獻堂等人推動文化啟蒙，台灣新文學與美術運動興起，如賴和的小說、陳澄波的油畫。日語成為知識分子的共同語言。',
        en:'Chiang Wei-shui, Lin Hsien-tang and others led a cultural awakening, and new Taiwanese literature and art flourished, from Lai Ho’s fiction to Chen Cheng-po’s oil paintings. Japanese became the shared language of the educated.',
        fr:'Chiang Wei-shui, Lin Hsien-tang et d’autres mènent un éveil culturel, et la nouvelle littérature et l’art taïwanais s’épanouissent, des récits de Lai Ho aux toiles de Chen Cheng-po. Le japonais devient la langue commune des élites.' },
      world:{ zh:'台灣是日本「南進」的基地；二戰期間約二十萬台灣人被徵召為軍人與軍屬，城市遭盟軍轟炸。',
        en:'Taiwan was the base for Japan’s southward expansion; in the Second World War some 200,000 Taiwanese were enlisted as soldiers or auxiliaries, and Allied bombing struck the cities.',
        fr:'Taïwan sert de base à l’expansion japonaise vers le sud ; pendant la guerre, quelque 200 000 Taïwanais sont enrôlés comme soldats ou auxiliaires, et les villes sont bombardées par les Alliés.' },
    }
  },
  {
    id:'postwar', icon:'🕯️', start:1945, end:1949, world:'coldwar',
    name:{ zh:'戰後接收與二二八', en:'Takeover and the 228 Incident', fr:'La reprise de l’après-guerre et l’incident 228' },
    summary:{ zh:'日本投降後，中華民國政府依盟軍命令接管台灣，由陳儀出任行政長官。接收官員貪腐、物價飛漲、失業嚴重，台灣人原本的期待很快轉為失望。1947 年 2 月 27 日台北查緝私菸引發衝突，隔天演變成全島的抗爭，國民政府從中國調派軍隊鎮壓，數以萬計的人遇害或失蹤，許多台灣菁英在事件中喪生。',
      en:'After Japan’s surrender the Republic of China took over Taiwan under Allied orders, with Chen Yi as governor. Corrupt officials, soaring prices and unemployment quickly turned Taiwanese hopes into disillusion. On 27 February 1947 a clash over contraband cigarettes in Taipei turned the next day into island-wide protests; the Nationalist government sent troops from China to crush them, and tens of thousands were killed or disappeared, among them much of Taiwan’s elite.',
      fr:'Après la capitulation japonaise, la République de Chine prend le contrôle de Taïwan sur ordre des Alliés, avec Chen Yi pour gouverneur. Corruption, flambée des prix et chômage changent vite les espoirs en désillusion. Le 27 février 1947, un incident autour de cigarettes de contrebande à Taipei déclenche le lendemain une révolte dans toute l’île ; le gouvernement nationaliste envoie des troupes de Chine pour l’écraser, et des dizaines de milliers de personnes sont tuées ou disparaissent, dont une grande partie de l’élite taïwanaise.' },
    events:[
      { y:1945, zh:'10 月 25 日中華民國政府在台北舉行受降典禮', en:'On 25 October the ROC holds the surrender ceremony in Taipei', fr:'Le 25 octobre, la République de Chine reçoit la reddition japonaise à Taipei' },
      { y:1947, zh:'二二八事件', en:'The 228 Incident', fr:'L’incident du 28 février (228)' },
      { y:1949, zh:'台灣省實施戒嚴；新台幣以四萬舊台幣換一元發行；中華民國政府遷台', en:'Martial law is declared; the New Taiwan dollar replaces the old at 40,000 to 1; the ROC government moves to Taiwan', fr:'Proclamation de la loi martiale ; le nouveau dollar taïwanais remplace l’ancien à raison de 40 000 pour 1 ; le gouvernement de la République de Chine s’installe à Taïwan' },
    ],
    themes:{
      state:{ zh:'行政長官公署集行政、立法、司法與軍事大權於一身，比日治時期的總督還集中，台灣人被排除在主要職位之外。二二八後改設台灣省政府。',
        en:'The governor’s office combined executive, legislative, judicial and military power, even more concentrated than under the Japanese, and Taiwanese were shut out of senior posts. After 228 it was replaced by a provincial government.',
        fr:'Le bureau du gouverneur réunit pouvoirs exécutif, législatif, judiciaire et militaire, plus concentrés encore que sous les Japonais, et les Taïwanais sont écartés des postes importants. Après le 228, il est remplacé par un gouvernement provincial.' },
      faith:{ zh:'日本神社被拆除或改建為忠烈祠，民間信仰則在戰後重新活躍。',
        en:'Japanese shrines were torn down or turned into martyrs’ shrines, while folk religion revived after the war.',
        fr:'Les sanctuaires shintō sont détruits ou transformés en sanctuaires des martyrs, tandis que la religion populaire reprend vigueur.' },
      society:{ zh:'米糖被大量運往中國支援內戰，造成物資短缺與惡性通膨，1949 年的幣制改革才使物價逐漸穩定。',
        en:'Rice and sugar were shipped to China to support the civil war, causing shortages and hyperinflation, which only the 1949 currency reform brought under control.',
        fr:'Riz et sucre sont expédiés en Chine pour soutenir la guerre civile, provoquant pénuries et hyperinflation, que seule la réforme monétaire de 1949 jugule.' },
      culture:{ zh:'政府禁用日語、推行國語，許多以日文寫作的知識分子一夕之間失去發聲的語言。',
        en:'The government banned Japanese and imposed Mandarin, and many intellectuals who wrote in Japanese lost their language of expression overnight.',
        fr:'Le gouvernement interdit le japonais et impose le mandarin, et de nombreux intellectuels qui écrivaient en japonais perdent du jour au lendemain leur langue d’expression.' },
      world:{ zh:'國共內戰中國民黨節節敗退，1949 年中華人民共和國成立，中華民國政府與約一百萬軍民撤退到台灣。',
        en:'The Nationalists lost the civil war in China; the People’s Republic was proclaimed in 1949, and the ROC government retreated to Taiwan with around a million soldiers and civilians.',
        fr:'Les nationalistes perdent la guerre civile ; la République populaire est proclamée en 1949, et le gouvernement de la République de Chine se replie à Taïwan avec environ un million de soldats et de civils.' },
    }
  },
  {
    id:'martiallaw', icon:'🏭', start:1949, end:1987, world:'coldwar',
    name:{ zh:'戒嚴、白色恐怖與經濟奇蹟', en:'Martial Law, White Terror and the Economic Miracle', fr:'Loi martiale, Terreur blanche et miracle économique' },
    summary:{ zh:'國民黨政府以「動員戡亂」為名實施長達三十八年的戒嚴，凍結憲政、禁止組黨與限制言論，白色恐怖時期有大量政治犯被捕、處決或囚禁在綠島。韓戰爆發後美國協防台灣，提供援助。台灣先後推動土地改革、出口導向工業化與十大建設，締造「經濟奇蹟」。1971 年中華民國失去聯合國席位，1979 年美國與中華人民共和國建交，黨外運動則在美麗島事件後持續壯大。',
      en:'Under the banner of “mobilisation against communist rebellion”, the Nationalist government imposed thirty-eight years of martial law, suspending constitutional rule, banning new parties and curbing speech; during the White Terror many political prisoners were arrested, executed or held on Green Island. After the Korean War broke out the United States defended Taiwan and provided aid. Land reform, export-led industrialisation and the Ten Major Construction Projects produced an “economic miracle”. The ROC lost its UN seat in 1971, the United States recognised the People’s Republic in 1979, and the opposition “tangwai” movement kept growing after the Formosa Incident.',
      fr:'Au nom de la « mobilisation contre la rébellion communiste », le gouvernement nationaliste impose trente-huit ans de loi martiale, suspendant la Constitution, interdisant les nouveaux partis et restreignant la parole ; pendant la Terreur blanche, de nombreux prisonniers politiques sont arrêtés, exécutés ou détenus sur l’île Verte. Après le début de la guerre de Corée, les États-Unis protègent Taïwan et lui apportent leur aide. Réforme agraire, industrialisation tournée vers l’exportation et dix grands chantiers produisent un « miracle économique ». La République de Chine perd son siège à l’ONU en 1971, les États-Unis reconnaissent la République populaire en 1979, et l’opposition dite tangwai grandit après l’incident de Formose.' },
    events:[
      { y:1953, zh:'實施「耕者有其田」土地改革', en:'The “land to the tiller” reform', fr:'Réforme agraire « la terre à ceux qui la cultivent »' },
      { y:1958, zh:'八二三砲戰', en:'The Second Taiwan Strait Crisis (823 bombardment of Kinmen)', fr:'Deuxième crise du détroit (bombardement de Kinmen du 23 août)' },
      { y:1960, by:'Lei Chen', zh:'雷震因籌組反對黨被捕', en:'Lei Chen is arrested for trying to found an opposition party', fr:'Lei Chen est arrêté pour avoir voulu fonder un parti d’opposition' },
      { y:1966, zh:'高雄設立亞洲第一個加工出口區', en:'Asia’s first export-processing zone opens in Kaohsiung', fr:'Première zone franche d’exportation d’Asie à Kaohsiung' },
      { y:1971, zh:'聯合國大會第 2758 號決議，中華民國失去聯合國席位', en:'UN Resolution 2758: the ROC loses its UN seat', fr:'Résolution 2758 de l’ONU : la République de Chine perd son siège' },
      { y:1974, zh:'十大建設展開', en:'The Ten Major Construction Projects begin', fr:'Lancement des dix grands chantiers' },
      { y:1977, zh:'中壢事件', en:'The Zhongli Incident', fr:'L’incident de Zhongli' },
      { y:1979, zh:'美國與中華人民共和國建交、通過《台灣關係法》；美麗島事件', en:'The US recognises the PRC and passes the Taiwan Relations Act; the Formosa Incident', fr:'Les États-Unis reconnaissent la RPC et adoptent le Taiwan Relations Act ; incident de Formose' },
      { y:1980, by:'Sun Yun-suan', zh:'新竹科學園區成立', en:'Hsinchu Science Park is founded', fr:'Création du parc scientifique de Hsinchu' },
      { y:1986, zh:'民主進步黨成立', en:'The Democratic Progressive Party is founded', fr:'Fondation du Parti démocrate progressiste' },
      { y:1987, zh:'7 月 15 日解除戒嚴', en:'Martial law is lifted on 15 July', fr:'Levée de la loi martiale le 15 juillet' },
    ],
    themes:{
      state:{ zh:'《動員戡亂時期臨時條款》讓總統不受任期限制，1947 年在中國選出的國會議員長期不改選，被稱為「萬年國會」。地方選舉雖然舉行，但國民黨一黨獨大。',
        en:'The Temporary Provisions for the period of mobilisation freed the president from term limits, and members of parliament elected in China in 1947 stayed in office without re-election, the “ten-thousand-year parliament”. Local elections were held, but the KMT dominated as a single party.',
        fr:'Les dispositions temporaires de la période de mobilisation affranchissent le président de toute limite de mandats, et les parlementaires élus en Chine en 1947 siègent sans réélection : c’est le « parlement de dix mille ans ». Des élections locales ont lieu, mais le KMT règne en parti dominant.' },
      faith:{ zh:'長老教會在 1977 年發表《人權宣言》，主張台灣成為「新而獨立的國家」，成為少數公開挑戰政府的團體。佛教團體在經濟成長中大幅擴張。',
        en:'The Presbyterian Church issued a Declaration on Human Rights in 1977 calling for Taiwan to become “a new and independent country”, one of the few groups openly to challenge the government. Buddhist organisations grew greatly with the economy.',
        fr:'L’Église presbytérienne publie en 1977 une Déclaration sur les droits de l’homme appelant Taïwan à devenir « un pays nouveau et indépendant », l’un des rares groupes à défier ouvertement le pouvoir. Les organisations bouddhistes se développent fortement avec l’économie.' },
      society:{ zh:'台灣以中小企業與代工出口快速成長，從農業社會轉型為工業社會，所得分配相對平均。1980 年代起資訊電子產業崛起，台積電在 1987 年成立。',
        en:'Small and medium firms and contract manufacturing for export drove rapid growth, turning a farming society into an industrial one with relatively even incomes. From the 1980s the electronics industry rose, and TSMC was founded in 1987.',
        fr:'PME et sous-traitance pour l’exportation portent une croissance rapide, qui transforme une société agricole en société industrielle aux revenus relativement égalitaires. L’électronique décolle dans les années 1980, et TSMC est fondé en 1987.' },
      culture:{ zh:'國語政策限制台語、客語與原住民族語在學校與媒體的使用。1970 年代的鄉土文學論戰與校園民歌運動，開始把目光轉回台灣本土。',
        en:'Language policy restricted Taiwanese, Hakka and Indigenous languages in schools and the media. The nativist literature debate and the campus folk song movement of the 1970s began to turn attention back to Taiwan itself.',
        fr:'La politique linguistique restreint le taïwanais, le hakka et les langues autochtones à l’école et dans les médias. Le débat sur la littérature du terroir et le mouvement des chansons de campus, dans les années 1970, recentrent l’attention sur Taïwan.' },
      world:{ zh:'冷戰中台灣是美國在西太平洋防線的一環。1971 年退出聯合國後邦交國大幅減少，1979 年美國改與北京建交，但透過《台灣關係法》維持非官方關係與對台軍售。',
        en:'In the Cold War Taiwan was part of the American defence line in the western Pacific. After leaving the UN in 1971 it lost most of its diplomatic allies, and in 1979 the United States switched recognition to Beijing while keeping unofficial ties and arms sales under the Taiwan Relations Act.',
        fr:'Pendant la guerre froide, Taïwan fait partie de la ligne de défense américaine dans le Pacifique occidental. Après la sortie de l’ONU en 1971, elle perd la plupart de ses alliés diplomatiques, et en 1979 les États-Unis reconnaissent Pékin tout en maintenant, par le Taiwan Relations Act, des liens officieux et des ventes d’armes.' },
    }
  },
  {
    id:'democratization', icon:'🗳️', start:1987, end:2000, world:'contemporary',
    name:{ zh:'民主化', en:'Democratisation', fr:'La démocratisation' },
    summary:{ zh:'解嚴之後，報禁與黨禁解除，蔣經國去世後由台灣出生的李登輝繼任總統。1990 年野百合學運要求國會改革，隨後終止動員戡亂時期、國會全面改選、修正言論入罪的刑法一百條。1996 年台灣舉行第一次總統直選，中國以飛彈試射施壓。這段沒有大規模流血的轉型，常被稱為「寧靜革命」。',
      en:'After martial law was lifted, the bans on new newspapers and parties ended, and on Chiang Ching-kuo’s death the Taiwan-born Lee Teng-hui became president. In 1990 the Wild Lily student movement demanded parliamentary reform; the period of mobilisation was ended, parliament was fully re-elected and Article 100 of the Criminal Code, which criminalised speech, was amended. In 1996 Taiwan held its first direct presidential election as China fired missiles in warning. This largely bloodless transition is often called the “quiet revolution”.',
      fr:'Après la levée de la loi martiale, les interdictions de nouveaux journaux et partis tombent, et à la mort de Chiang Ching-kuo, Lee Teng-hui, né à Taïwan, devient président. En 1990, le mouvement étudiant du Lys sauvage exige la réforme du Parlement ; la période de mobilisation prend fin, le Parlement est entièrement réélu et l’article 100 du Code pénal, qui criminalisait la parole, est amendé. En 1996, Taïwan élit pour la première fois son président au suffrage direct, malgré les tirs de missiles chinois. Cette transition largement pacifique est souvent appelée la « révolution tranquille ».' },
    events:[
      { y:1988, zh:'解除報禁；蔣經國去世，李登輝繼任', en:'The ban on new newspapers ends; Chiang Ching-kuo dies and Lee Teng-hui succeeds him', fr:'Fin de l’interdiction des nouveaux journaux ; mort de Chiang Ching-kuo, Lee Teng-hui lui succède' },
      { y:1990, zh:'野百合學運', en:'The Wild Lily student movement', fr:'Le mouvement du Lys sauvage' },
      { y:1991, zh:'終止動員戡亂時期；國民大會全面改選', en:'The period of mobilisation ends; the National Assembly is fully re-elected', fr:'Fin de la période de mobilisation ; réélection intégrale de l’Assemblée nationale' },
      { y:1992, zh:'修正刑法一百條；立法院全面改選', en:'Article 100 of the Criminal Code is amended; the Legislative Yuan is fully re-elected', fr:'Amendement de l’article 100 du Code pénal ; réélection intégrale du Yuan législatif' },
      { y:1995, zh:'全民健康保險開辦', en:'National Health Insurance begins', fr:'Lancement de l’assurance maladie universelle' },
      { y:1996, zh:'第一次總統直選；台海飛彈危機', en:'The first direct presidential election; the Taiwan Strait missile crisis', fr:'Première élection présidentielle directe ; crise des missiles dans le détroit' },
      { y:1999, zh:'九二一大地震', en:'The 921 earthquake', fr:'Le séisme du 21 septembre (921)' },
    ],
    themes:{
      state:{ zh:'七次修憲把台灣從威權體制轉為民主：總統改由人民直選，國會全面改選，台灣省被精簡。這些改革大多在國民黨主導下、與反對黨協商完成。',
        en:'Seven constitutional amendments turned an authoritarian system into a democracy: the president was directly elected, parliament fully re-elected and the Taiwan provincial government streamlined. Most reforms were negotiated by the KMT with the opposition.',
        fr:'Sept révisions constitutionnelles transforment le régime autoritaire en démocratie : élection directe du président, réélection intégrale du Parlement, réduction du gouvernement provincial. La plupart des réformes sont négociées par le KMT avec l’opposition.' },
      faith:{ zh:'宗教自由全面落實，慈濟、佛光山、法鼓山等佛教團體在救災與社會服務中扮演重要角色，九二一地震時尤其明顯。',
        en:'Full religious freedom arrived, and Buddhist organisations such as Tzu Chi, Fo Guang Shan and Dharma Drum Mountain played a major role in disaster relief and social services, especially after the 921 earthquake.',
        fr:'La liberté religieuse est pleinement établie, et des organisations bouddhistes comme Tzu Chi, Fo Guang Shan ou Dharma Drum jouent un grand rôle dans les secours et l’action sociale, notamment après le séisme de 1999.' },
      society:{ zh:'社會運動蓬勃發展：勞工、環保、原住民正名與農民運動相繼出現。全民健保在 1995 年開辦。產業逐漸外移到中國大陸，國內轉向高科技與服務業。',
        en:'Social movements flourished: labour, environmental, Indigenous rights and farmers’ movements all emerged, and National Health Insurance began in 1995. Manufacturing increasingly moved to mainland China while Taiwan shifted to high technology and services.',
        fr:'Les mouvements sociaux s’épanouissent : ouvriers, écologistes, autochtones et paysans se mobilisent, et l’assurance maladie universelle est créée en 1995. L’industrie se délocalise de plus en plus en Chine continentale, Taïwan se tournant vers la haute technologie et les services.' },
      culture:{ zh:'台灣史、台語與本土文化重新受到重視，原住民族正名運動讓「山胞」改稱「原住民」。電影、出版與媒體百花齊放。',
        en:'Taiwanese history, language and local culture regained their place, and the Indigenous rights movement replaced the term “mountain compatriots” with “Indigenous peoples”. Film, publishing and the media blossomed.',
        fr:'L’histoire, la langue et la culture locales de Taïwan retrouvent leur place, et le mouvement autochtone fait remplacer le terme de « compatriotes des montagnes » par celui de « peuples autochtones ». Cinéma, édition et médias foisonnent.' },
      world:{ zh:'台灣以「務實外交」爭取國際空間，也開放赴大陸探親，兩岸民間交流迅速增加；1996 年中國以飛彈試射威嚇總統選舉，美國派出航空母艦戰鬥群。',
        en:'Taiwan pursued “pragmatic diplomacy” for international space and opened family visits to the mainland, and cross-strait exchanges grew fast; in 1996 China fired missiles to intimidate the presidential election and the United States sent carrier groups.',
        fr:'Taïwan mène une « diplomatie pragmatique » pour gagner de l’espace international et autorise les visites familiales sur le continent, et les échanges entre les deux rives s’intensifient ; en 1996, la Chine tire des missiles pour intimider l’élection, et les États-Unis envoient des porte-avions.' },
    }
  },
  {
    id:'contemporary', icon:'💻', start:2000, end:2026, world:'contemporary',
    name:{ zh:'政黨輪替以後', en:'After the Transfers of Power', fr:'Après les alternances' },
    summary:{ zh:'2000 年民進黨的陳水扁當選總統，完成第一次政黨輪替。此後國民黨與民進黨輪流執政，兩岸關係與國家認同成為政治的主要分歧。2014 年太陽花學運反對兩岸服貿協議；2016 年蔡英文成為第一位女性總統，2019 年台灣成為亞洲第一個同性婚姻合法化的國家。2024 年賴清德當選總統，但國會由在野黨掌握多數。',
      en:'In 2000 the DPP’s Chen Shui-bian won the presidency, the first transfer of power between parties. Since then the KMT and the DPP have alternated in power, with cross-strait relations and national identity as the main political divide. In 2014 the Sunflower Movement opposed a cross-strait services trade pact; in 2016 Tsai Ing-wen became the first woman president, and in 2019 Taiwan became the first country in Asia to legalise same-sex marriage. Lai Ching-te won the presidency in 2024, but the opposition holds a majority in parliament.',
      fr:'En 2000, Chen Shui-bian, du DPP, remporte la présidentielle : première alternance. Depuis, le KMT et le DPP alternent au pouvoir, les relations avec la Chine et l’identité nationale constituant le principal clivage. En 2014, le mouvement des Tournesols s’oppose à un accord sur les services avec la Chine ; en 2016, Tsai Ing-wen devient la première présidente, et en 2019 Taïwan est le premier pays d’Asie à légaliser le mariage homosexuel. Lai Ching-te est élu président en 2024, mais l’opposition est majoritaire au Parlement.' },
    events:[
      { y:2000, zh:'陳水扁當選，第一次政黨輪替', en:'Chen Shui-bian is elected: the first transfer of power', fr:'Élection de Chen Shui-bian : première alternance' },
      { y:2004, zh:'三一九槍擊案，陳水扁連任', en:'The 3-19 shooting; Chen Shui-bian is re-elected', fr:'Attentat du 19 mars ; réélection de Chen Shui-bian' },
      { y:2008, zh:'馬英九當選，第二次政黨輪替', en:'Ma Ying-jeou is elected: the second transfer of power', fr:'Élection de Ma Ying-jeou : deuxième alternance' },
      { y:2010, zh:'兩岸簽署《經濟合作架構協議》（ECFA）', en:'The cross-strait Economic Cooperation Framework Agreement (ECFA) is signed', fr:'Signature de l’accord-cadre de coopération économique (ECFA) avec la Chine' },
      { y:2014, zh:'太陽花學運占領立法院', en:'The Sunflower Movement occupies the Legislative Yuan', fr:'Le mouvement des Tournesols occupe le Yuan législatif' },
      { y:2016, zh:'蔡英文當選第一位女性總統', en:'Tsai Ing-wen is elected the first woman president', fr:'Tsai Ing-wen est élue première présidente' },
      { y:2019, zh:'同性婚姻合法化，亞洲第一', en:'Same-sex marriage is legalised, a first in Asia', fr:'Légalisation du mariage homosexuel, une première en Asie' },
      { y:2024, zh:'賴清德當選總統，國會無任何政黨過半', en:'Lai Ching-te is elected president; no party holds a majority in parliament', fr:'Lai Ching-te est élu président ; aucun parti n’est majoritaire au Parlement' },
      { y:2025, zh:'大規模罷免立委投票，全數未通過', en:'A wave of recall votes against legislators all fail', fr:'Une vague de référendums révocatoires contre des députés échoue entièrement' },
    ],
    themes:{
      state:{ zh:'總統與國會選舉定期舉行，2005 年修憲改為單一選區兩票制、國會席次減半為 113 席。三次政黨輪替顯示民主已經鞏固，但國會與總統分屬不同陣營時，朝野對立相當激烈。',
        en:'Presidential and parliamentary elections are held regularly; a 2005 amendment introduced single-member districts with two votes and halved parliament to 113 seats. Three transfers of power show democracy is consolidated, though conflict is fierce when president and parliament belong to opposing camps.',
        fr:'Présidentielles et législatives se tiennent régulièrement ; une révision de 2005 instaure des circonscriptions uninominales à deux voix et réduit le Parlement de moitié, à 113 sièges. Trois alternances montrent une démocratie consolidée, mais l’affrontement est vif quand président et Parlement appartiennent à des camps opposés.' },
      faith:{ zh:'台灣被認為是宗教多元程度最高的社會之一，媽祖遶境等廟會活動吸引數十萬人參與；同性婚姻合法化過程中，宗教團體與社會運動之間也曾激烈辯論。',
        en:'Taiwan is counted among the world’s most religiously diverse societies, and temple processions such as Mazu’s pilgrimage draw hundreds of thousands; the legalisation of same-sex marriage brought fierce debate between religious groups and social movements.',
        fr:'Taïwan compte parmi les sociétés les plus diverses au monde sur le plan religieux, et les processions comme celle de Mazu attirent des centaines de milliers de fidèles ; la légalisation du mariage homosexuel a suscité de vifs débats entre groupes religieux et mouvements sociaux.' },
      society:{ zh:'台積電等半導體企業成為全球供應鏈的關鍵，台灣生產了世界上大部分最先進的晶片。社會則面臨少子化、高齡化、低薪與高房價等挑戰。',
        en:'Semiconductor firms such as TSMC became critical to global supply chains, and Taiwan makes most of the world’s most advanced chips. Society faces a very low birth rate, rapid ageing, low wages and high housing costs.',
        fr:'Les fondeurs de semi-conducteurs comme TSMC deviennent essentiels aux chaînes d’approvisionnement mondiales, et Taïwan produit la majeure partie des puces les plus avancées du monde. La société affronte une natalité très faible, un vieillissement rapide, des salaires bas et des logements chers.' },
      culture:{ zh:'台灣人認同持續上升，國家語言發展法讓原住民族語、台語、客語等都成為國家語言。台灣電影、流行音樂與飲食文化在華語世界與國際上都有影響力。',
        en:'Taiwanese identity has kept rising, and the National Languages Development Act recognised Indigenous languages, Taiwanese, Hakka and others as national languages. Taiwanese film, pop music and food have influence across the Chinese-speaking world and beyond.',
        fr:'L’identité taïwanaise ne cesse de progresser, et la loi sur le développement des langues nationales reconnaît langues autochtones, taïwanais, hakka et autres comme langues nationales. Cinéma, musique pop et gastronomie taïwanais rayonnent dans le monde sinophone et au-delà.' },
      world:{ zh:'中國對台灣的軍事與外交壓力日增，邦交國持續減少；台灣則以半導體與民主價值深化與美、日、歐洲的關係，台海和平成為國際關注的焦點。',
        en:'China has stepped up military and diplomatic pressure, and Taiwan’s diplomatic allies keep dwindling; Taiwan has deepened ties with the United States, Japan and Europe through semiconductors and shared democratic values, and peace in the Taiwan Strait has become a global concern.',
        fr:'La Chine accroît sa pression militaire et diplomatique, et les alliés diplomatiques de Taïwan se raréfient ; Taïwan resserre ses liens avec les États-Unis, le Japon et l’Europe grâce aux semi-conducteurs et aux valeurs démocratiques, et la paix dans le détroit devient un enjeu mondial.' },
    }
  },
  ]
},
{
  id:'china', flag:'flag-cn', color:'#c0392b',
  name:{ zh:'中國', en:'China', fr:'Chine' },
  intro:{ zh:'中國是世界上延續最久的文明之一。從商周的青銅禮器、秦漢的統一帝國、唐宋的繁華，到明清的專制與閉關，王朝在「分久必合、合久必分」之間更替。十九世紀起，中國在列強衝擊下走過帝制崩潰、民國、戰爭與革命，1949 年後的中華人民共和國又經歷了文革的動盪與改革開放後的快速崛起。這裡用十三個時期與五條主題線索，閱讀這段三千多年的歷史。',
    en:'China is one of the world’s longest-lasting civilisations. From the ritual bronzes of Shang and Zhou, the unified empire of Qin and Han and the splendour of Tang and Song to the autocracy and seclusion of Ming and Qing, dynasties rose and fell in a rhythm of union and division. From the nineteenth century, under the pressure of the Western powers and Japan, China went through the fall of the empire, the Republic, war and revolution, and after 1949 the People’s Republic lived through the turmoil of the Cultural Revolution and a rapid rise after reform and opening. Thirteen periods and five thematic threads cover more than three thousand years.',
    fr:'La Chine est l’une des plus anciennes civilisations continues du monde. Des bronzes rituels des Shang et des Zhou à l’empire unifié des Qin et des Han, de la splendeur des Tang et des Song à l’autocratie et à la fermeture des Ming et des Qing, les dynasties se succèdent au rythme de l’union et de la division. À partir du XIXᵉ siècle, sous la pression des puissances occidentales et du Japon, la Chine traverse la chute de l’empire, la République, la guerre et la révolution ; après 1949, la République populaire connaît les convulsions de la Révolution culturelle puis un essor rapide avec la réforme et l’ouverture. Treize périodes et cinq fils thématiques parcourent plus de trois mille ans.' },
  threads:{
    state:{ intro:{ zh:'從封建諸侯到中央集權的郡縣與科舉官僚，再到黨國體制：中國的政治一再在統一與分裂之間擺盪。',
      en:'From feudal lords to centralised commanderies, examination-recruited bureaucrats and finally the party-state: Chinese politics has swung again and again between unity and division.',
      fr:'Des seigneurs féodaux aux commanderies centralisées, aux mandarins recrutés par concours, puis au parti-État : la politique chinoise oscille sans cesse entre unité et division.' } },
    faith:{ name:{ zh:'思想與信仰', en:'Thought & Belief', fr:'Pensée et croyances' },
      intro:{ zh:'祖先崇拜、儒家、道家與外來的佛教交融成中國的精神世界；近代又有基督教、馬克思主義與民族主義的衝擊。',
        en:'Ancestor worship, Confucianism, Daoism and Buddhism from abroad blended into China’s spiritual world; modern times brought the shocks of Christianity, Marxism and nationalism.',
        fr:'Culte des ancêtres, confucianisme, taoïsme et bouddhisme venu de l’étranger forment le monde spirituel chinois ; l’époque moderne apporte le choc du christianisme, du marxisme et du nationalisme.' } },
    society:{ intro:{ zh:'以農立國的帝國，靠運河、絲綢、瓷器與茶葉連結世界；二十世紀後半從計畫經濟轉向「世界工廠」。',
      en:'An agrarian empire linked to the world by canals, silk, porcelain and tea; in the later twentieth century it moved from a planned economy to become the “workshop of the world”.',
      fr:'Un empire agraire relié au monde par les canaux, la soie, la porcelaine et le thé ; à la fin du XXᵉ siècle, il passe de l’économie planifiée à « l’atelier du monde ».' } },
    culture:{ intro:{ zh:'漢字、詩詞、書畫與四大發明，以及歷代對經典的反覆詮釋。',
      en:'Chinese characters, poetry, calligraphy and painting, the great inventions, and the endless reinterpretation of the classics.',
      fr:'L’écriture chinoise, la poésie, la calligraphie et la peinture, les grandes inventions et la relecture sans fin des classiques.' } },
    world:{ name:{ zh:'中國與世界', en:'China & the World', fr:'La Chine et le monde' },
      intro:{ zh:'從朝貢體系與絲綢之路，到鴉片戰爭的屈辱，再到今日的大國競爭。',
        en:'From the tribute system and the Silk Roads to the humiliation of the Opium Wars and today’s great-power rivalry.',
        fr:'Du système tributaire et des routes de la soie à l’humiliation des guerres de l’opium et à la rivalité des grandes puissances aujourd’hui.' } },
  },
  periods:[
  {
    id:'shangzhou', icon:'🏺', start:-1600, end:-771, world:'egypt',
    name:{ zh:'商與西周', en:'Shang and Western Zhou', fr:'Les Shang et les Zhou de l’Ouest' },
    summary:{ zh:'傳說中的夏朝之後，商朝是第一個有文字紀錄證實的王朝，留下大量甲骨文與青銅器。約前 1046 年周武王在牧野之戰滅商，以「天命」解釋政權更替，並實行分封制，把土地分給宗室與功臣建立諸侯國。前 771 年犬戎攻破鎬京，周室東遷，西周結束。',
      en:'After the legendary Xia, the Shang is the first dynasty confirmed by written records, leaving vast numbers of oracle bones and bronzes. Around 1046 BC King Wu of Zhou overthrew the Shang at the Battle of Muye, justifying the change by the “Mandate of Heaven”, and divided the land among kinsmen and allies as feudal states. In 771 BC the Quanrong sacked the capital Haojing and the Zhou court moved east, ending the Western Zhou.',
      fr:'Après la légendaire dynastie Xia, les Shang sont la première dynastie attestée par l’écrit, laissant d’innombrables os oraculaires et bronzes. Vers 1046 av. J.-C., le roi Wu des Zhou renverse les Shang à la bataille de Muye, justifiant ce changement par le « mandat du Ciel », et partage la terre entre parents et alliés en fiefs. En 771 av. J.-C., les Quanrong saccagent la capitale Haojing, et la cour des Zhou part vers l’est : fin des Zhou de l’Ouest.' },
    events:[
      { y:-1300, c:true, zh:'盤庚遷都於殷（今河南安陽）', en:'King Pangeng moves the capital to Yin (Anyang)', fr:'Le roi Pangeng installe la capitale à Yin (Anyang)' },
      { y:-1046, c:true, zh:'牧野之戰，周滅商', en:'Battle of Muye: Zhou overthrows Shang', fr:'Bataille de Muye : les Zhou renversent les Shang' },
      { y:-841, zh:'國人暴動，共和行政；中國歷史有確切紀年的開始', en:'Revolt in the capital and the Gonghe regency, the start of exact Chinese chronology', fr:'Révolte de la capitale et régence Gonghe, début de la chronologie chinoise exacte' },
      { y:-771, zh:'犬戎攻破鎬京，周幽王被殺', en:'The Quanrong sack Haojing and kill King You', fr:'Les Quanrong saccagent Haojing et tuent le roi You' },
    ],
    themes:{
      state:{ zh:'商王以占卜決定國事，周則以宗法與分封建立秩序：天子之下有諸侯，各自統治封國，透過血緣與禮制維繫。', en:'Shang kings governed by divination; the Zhou built order through lineage and enfeoffment, with the Son of Heaven above feudal lords bound by kinship and ritual.', fr:'Les rois Shang gouvernent par la divination ; les Zhou fondent l’ordre sur le lignage et l’inféodation, le Fils du Ciel dominant des seigneurs liés par la parenté et les rites.' },
      faith:{ zh:'商人崇拜「帝」與祖先，用牛骨龜甲占卜；周人提出「天命靡常，惟德是輔」，統治的正當性取決於德行。', en:'The Shang worshipped Di and their ancestors and divined with bones and shells; the Zhou held that Heaven’s mandate is not fixed but goes to the virtuous.', fr:'Les Shang vénèrent Di et les ancêtres et pratiquent la divination sur os et carapaces ; les Zhou affirment que le mandat du Ciel n’est pas acquis mais revient aux vertueux.' },
      society:{ zh:'黃河流域的粟作農業與青銅鑄造發達，貴族使用大型青銅禮器，殉葬與人牲在商代相當普遍。', en:'Millet farming along the Yellow River and bronze casting flourished; nobles used great ritual bronzes, and human sacrifice was common under the Shang.', fr:'Culture du millet le long du fleuve Jaune et fonte du bronze prospèrent ; les nobles usent de grands bronzes rituels, et les sacrifices humains sont courants sous les Shang.' },
      culture:{ zh:'甲骨文是今日漢字的直接祖先；《詩經》中最早的篇章與「周禮」的傳統都源自這個時代。', en:'Oracle-bone script is the direct ancestor of today’s characters; the earliest poems of the Book of Songs and the Zhou ritual tradition date from this age.', fr:'L’écriture oraculaire est l’ancêtre direct des caractères actuels ; les plus anciens poèmes du Livre des Odes et la tradition rituelle des Zhou datent de cette époque.' },
      world:{ zh:'商周與周邊的游牧與農耕部族時戰時和，「華夏」與「夷狄」的區分逐漸成形。', en:'Shang and Zhou alternately fought and traded with neighbouring nomadic and farming peoples, and the distinction between “Huaxia” and “barbarians” took shape.', fr:'Shang et Zhou combattent ou commercent tour à tour avec les peuples voisins, et la distinction entre « Huaxia » et « barbares » se forme.' },
    }
  },
  {
    id:'warring', icon:'⚔️', start:-770, end:-221, world:'greek',
    name:{ zh:'春秋戰國', en:'Spring and Autumn and Warring States', fr:'Printemps et Automnes, Royaumes combattants' },
    summary:{ zh:'周室東遷後王權衰落，諸侯互相兼併。春秋時期齊桓公、晉文公等霸主「尊王攘夷」；戰國時期七雄並立，各國變法圖強，戰爭規模越來越大。思想上則是百家爭鳴：孔子、老子、墨子、孟子、莊子、韓非都在這個時代。最後秦國憑商鞅變法累積的國力，在前 221 年統一天下。',
      en:'After the move east, royal power faded and the feudal states swallowed one another. In the Spring and Autumn period hegemons such as Duke Huan of Qi led the states “in the king’s name”; in the Warring States seven kingdoms competed through reforms and ever larger wars. It was also the age of the Hundred Schools: Confucius, Laozi, Mozi, Mencius, Zhuangzi and Han Fei. Qin, strengthened by Shang Yang’s reforms, finally unified the realm in 221 BC.',
      fr:'Après le transfert vers l’est, le pouvoir royal décline et les fiefs s’absorbent les uns les autres. Aux Printemps et Automnes, des hégémons comme le duc Huan de Qi dominent « au nom du roi » ; aux Royaumes combattants, sept États rivalisent par des réformes et des guerres toujours plus vastes. C’est aussi l’âge des Cent Écoles : Confucius, Laozi, Mozi, Mencius, Zhuangzi, Han Fei. Le Qin, renforcé par les réformes de Shang Yang, unifie le pays en 221 av. J.-C.' },
    events:[
      { y:-679, zh:'齊桓公成為第一位霸主', en:'Duke Huan of Qi becomes the first hegemon', fr:'Le duc Huan de Qi devient le premier hégémon' },
      { y:-551, zh:'孔子出生', en:'Confucius is born', fr:'Naissance de Confucius' },
      { y:-453, zh:'三家分晉，戰國時代開始', en:'Jin is partitioned by three families: the Warring States begin', fr:'Partage de Jin entre trois familles : début des Royaumes combattants' },
      { y:-356, zh:'商鞅在秦國變法', en:'Shang Yang’s reforms in Qin', fr:'Réformes de Shang Yang au Qin' },
      { y:-260, zh:'長平之戰，秦大敗趙', en:'Battle of Changping: Qin crushes Zhao', fr:'Bataille de Changping : Qin écrase Zhao' },
      { y:-221, zh:'秦滅齊，統一六國', en:'Qin conquers Qi and unifies the six states', fr:'Qin conquiert Qi et unifie les six royaumes' },
    ],
    themes:{
      state:{ zh:'分封制逐漸被郡縣制取代，國君直接任命官員；法家主張以嚴刑峻法、獎勵耕戰來富國強兵。', en:'Enfeoffment gave way to centrally appointed officials in counties; Legalists urged harsh laws and rewards for farming and fighting to enrich and strengthen the state.', fr:'L’inféodation recule devant des districts administrés par des fonctionnaires nommés ; les légistes prônent des lois sévères et la récompense des paysans et des soldats.' },
      faith:{ zh:'儒家講仁與禮，道家講自然無為，墨家講兼愛非攻，陰陽家與法家也各有主張，奠定了中國思想的基本格局。', en:'Confucians taught humaneness and ritual, Daoists naturalness and non-action, Mohists universal love and opposition to aggressive war; together with the Yin-Yang and Legalist schools they set the framework of Chinese thought.', fr:'Les confucéens enseignent l’humanité et les rites, les taoïstes le naturel et le non-agir, les moïstes l’amour universel et le refus de la guerre offensive ; avec les écoles du yin-yang et des légistes, ils posent le cadre de la pensée chinoise.' },
      society:{ zh:'鐵器與牛耕普及，井田制瓦解，土地可以買賣；商業城市興起，出現鑄幣。', en:'Iron tools and ox-ploughs spread, the old well-field system broke down and land could be bought and sold; commercial cities and coinage appeared.', fr:'Outils de fer et labour à bœufs se diffusent, l’ancien système des champs carrés disparaît et la terre devient vendable ; villes marchandes et monnaies apparaissent.' },
      culture:{ zh:'《論語》、《道德經》、《孟子》、《莊子》、《孫子兵法》等經典成書；屈原寫下《楚辭》。', en:'Classics such as the Analects, the Daodejing, Mencius, Zhuangzi and Sunzi’s Art of War were compiled, and Qu Yuan wrote the Songs of Chu.', fr:'Entretiens, Daodejing, Mencius, Zhuangzi et Art de la guerre de Sunzi sont compilés, et Qu Yuan écrit les Chants de Chu.' },
      world:{ zh:'北方諸國修築長城防禦游牧民族；趙武靈王推行「胡服騎射」學習游牧騎兵。', en:'Northern states built walls against the nomads, and King Wuling of Zhao adopted nomad dress and mounted archery.', fr:'Les États du nord bâtissent des murs contre les nomades, et le roi Wuling de Zhao adopte le costume et l’archerie montée des nomades.' },
    }
  },
  {
    id:'qinhan', icon:'🏯', start:-221, end:220, world:'qin_han',
    name:{ zh:'秦漢', en:'Qin and Han', fr:'Les Qin et les Han' },
    summary:{ zh:'秦始皇建立第一個中央集權帝國，統一文字、度量衡與貨幣，修築長城，卻因暴政在十五年內滅亡。劉邦建立的漢朝延續四百年，漢武帝獨尊儒術、北擊匈奴、派張騫通西域；中間經王莽篡位而分為西漢與東漢。東漢末年外戚與宦官爭權，黃巾之亂後群雄割據，漢朝名存實亡。',
      en:'The First Emperor of Qin created the first centralised empire, standardising script, weights and measures and coinage and building the Great Wall, but his harsh rule collapsed within fifteen years. The Han, founded by Liu Bang, lasted four centuries: Emperor Wu made Confucianism state orthodoxy, fought the Xiongnu and sent Zhang Qian to Central Asia; Wang Mang’s usurpation split it into Western and Eastern Han. In the late Eastern Han, consort clans and eunuchs fought for power, and after the Yellow Turban rebellion warlords divided the empire.',
      fr:'Le Premier Empereur des Qin crée le premier empire centralisé, unifie l’écriture, les poids et mesures et la monnaie et bâtit la Grande Muraille, mais son régime brutal s’effondre en quinze ans. Les Han, fondés par Liu Bang, durent quatre siècles : l’empereur Wu fait du confucianisme l’orthodoxie d’État, combat les Xiongnu et envoie Zhang Qian en Asie centrale ; l’usurpation de Wang Mang sépare Han occidentaux et orientaux. À la fin des Han orientaux, clans des impératrices et eunuques se disputent le pouvoir, et après la révolte des Turbans jaunes les seigneurs de guerre se partagent l’empire.' },
    events:[
      { y:-221, zh:'秦始皇稱帝，推行郡縣制', en:'The First Emperor takes the imperial title and imposes commanderies', fr:'Le Premier Empereur prend le titre impérial et impose les commanderies' },
      { y:-213, zh:'焚書；隔年坑儒', en:'Burning of the books; scholars buried the next year', fr:'Autodafé des livres ; lettrés enterrés l’année suivante' },
      { y:-209, zh:'陳勝、吳廣起義', en:'Chen Sheng and Wu Guang rise in revolt', fr:'Révolte de Chen Sheng et Wu Guang' },
      { y:-202, zh:'劉邦擊敗項羽，建立漢朝', en:'Liu Bang defeats Xiang Yu and founds the Han', fr:'Liu Bang bat Xiang Yu et fonde les Han' },
      { y:-138, zh:'張騫出使西域', en:'Zhang Qian sets out for the Western Regions', fr:'Zhang Qian part pour les Régions de l’Ouest' },
      { y:-91, c:true, zh:'司馬遷完成《史記》', en:'Sima Qian completes the Records of the Grand Historian', fr:'Sima Qian achève les Mémoires historiques' },
      { y:9, zh:'王莽篡漢，建立新朝', en:'Wang Mang usurps the throne and founds the Xin', fr:'Wang Mang usurpe le trône et fonde les Xin' },
      { y:25, zh:'劉秀建立東漢', en:'Liu Xiu founds the Eastern Han', fr:'Liu Xiu fonde les Han orientaux' },
      { y:105, zh:'蔡倫改良造紙術', en:'Cai Lun improves papermaking', fr:'Cai Lun perfectionne la fabrication du papier' },
      { y:184, zh:'黃巾之亂', en:'The Yellow Turban rebellion', fr:'Révolte des Turbans jaunes' },
      { y:208, zh:'赤壁之戰', en:'Battle of Red Cliffs', fr:'Bataille de la Falaise rouge' },
    ],
    themes:{
      state:{ zh:'皇帝制度、郡縣制與官僚體系從此延續兩千年；漢代以察舉制選拔官員，「外儒內法」成為帝國統治的基調。', en:'The imperial system, commanderies and bureaucracy endured for two thousand years; the Han recruited officials by recommendation, and “Confucian outside, Legalist inside” became the keynote of imperial rule.', fr:'Le système impérial, les commanderies et la bureaucratie durent deux mille ans ; les Han recrutent par recommandation, et « confucéen au-dehors, légiste au-dedans » devient le ton du gouvernement impérial.' },
      faith:{ zh:'董仲舒結合儒學與陰陽五行，提出天人感應；東漢時佛教從西域傳入，道教也在民間成形。', en:'Dong Zhongshu fused Confucianism with Yin-Yang and the Five Phases into a theory of correspondence between Heaven and man; Buddhism arrived from Central Asia under the Eastern Han, and religious Daoism took shape.', fr:'Dong Zhongshu fusionne confucianisme, yin-yang et cinq phases en une théorie des correspondances entre Ciel et homme ; le bouddhisme arrive d’Asie centrale sous les Han orientaux, et le taoïsme religieux prend forme.' },
      society:{ zh:'鹽鐵官營、修築道路與運河，人口在西漢末年達到約六千萬；豪強地主勢力逐漸坐大。', en:'Salt and iron became state monopolies, roads and canals were built, and the population reached about sixty million by the end of the Western Han, while powerful landed clans grew.', fr:'Sel et fer deviennent monopoles d’État, routes et canaux se construisent, la population atteint environ soixante millions à la fin des Han occidentaux, tandis que les grands clans terriens s’affirment.' },
      culture:{ zh:'司馬遷《史記》開創紀傳體史書；漢賦、隸書與造紙術發展，「漢人」、「漢字」的名稱都來自這個朝代。', en:'Sima Qian’s Records created the biographical form of history; Han rhapsodies, clerical script and paper developed, and the very words for Chinese people and characters, “Han”, come from this dynasty.', fr:'Les Mémoires de Sima Qian inventent l’histoire en biographies ; poèmes fu, écriture des scribes et papier se développent, et les mots « Han » pour le peuple et l’écriture chinois viennent de cette dynastie.' },
      world:{ zh:'漢武帝反擊匈奴並開通河西走廊，絲綢之路連結中國與中亞、羅馬，中國的影響也擴及朝鮮與越南北部。', en:'Emperor Wu struck back at the Xiongnu and opened the Hexi Corridor; the Silk Road linked China with Central Asia and Rome, and Chinese influence reached Korea and northern Vietnam.', fr:'L’empereur Wu riposte aux Xiongnu et ouvre le corridor du Hexi ; la route de la soie relie la Chine à l’Asie centrale et à Rome, et l’influence chinoise atteint la Corée et le nord du Vietnam.' },
    }
  },
  {
    id:'division', icon:'🏹', start:220, end:589, world:'roman',
    name:{ zh:'三國兩晉南北朝', en:'Three Kingdoms to Northern and Southern Dynasties', fr:'Des Trois Royaumes aux dynasties du Nord et du Sud' },
    summary:{ zh:'漢朝滅亡後魏、蜀、吳三國鼎立，西晉短暫統一後因八王之亂而崩潰，北方游牧民族紛紛建國，晉室與大批士族南渡，形成南北對峙近三百年。北方的北魏孝文帝推行漢化，南方則在宋、齊、梁、陳之間更替。這是政治分裂的時代，卻也是民族融合、佛教興盛與江南開發的時代。',
      en:'After the Han fell, the Three Kingdoms of Wei, Shu and Wu divided China. The Western Jin briefly reunified it before collapsing in the War of the Eight Princes; nomadic peoples founded states in the north while the Jin court and great families fled south, beginning almost three centuries of north–south division. In the north Emperor Xiaowen of Northern Wei promoted sinicisation, while the south passed through the Song, Qi, Liang and Chen. An age of political division, it was also one of ethnic fusion, flourishing Buddhism and the development of the Yangzi delta.',
      fr:'Après la chute des Han, les Trois Royaumes de Wei, Shu et Wu se partagent la Chine. Les Jin de l’Ouest la réunifient brièvement avant de s’effondrer dans la guerre des Huit Princes ; des peuples nomades fondent des États au nord tandis que la cour Jin et les grandes familles fuient au sud, ouvrant près de trois siècles de division. Au nord, l’empereur Xiaowen des Wei du Nord promeut la sinisation ; au sud se succèdent Song, Qi, Liang et Chen. Âge de division politique, c’est aussi celui du métissage des peuples, de l’essor du bouddhisme et de la mise en valeur du bas Yangzi.' },
    events:[
      { y:220, zh:'曹丕代漢稱帝，三國時代開始', en:'Cao Pi ends the Han and becomes emperor of Wei', fr:'Cao Pi met fin aux Han et devient empereur de Wei' },
      { y:280, zh:'西晉滅吳，短暫統一', en:'Western Jin conquers Wu and briefly reunifies China', fr:'Les Jin de l’Ouest conquièrent Wu et réunifient brièvement la Chine' },
      { y:311, zh:'永嘉之亂，匈奴攻破洛陽', en:'The Yongjia disaster: the Xiongnu sack Luoyang', fr:'Désastre de Yongjia : les Xiongnu saccagent Luoyang' },
      { y:383, zh:'淝水之戰，東晉擊敗前秦', en:'Battle of the Fei River: Eastern Jin defeats Former Qin', fr:'Bataille de la Fei : les Jin de l’Est battent les Qin antérieurs' },
      { y:494, zh:'北魏孝文帝遷都洛陽，推行漢化', en:'Emperor Xiaowen moves the Northern Wei capital to Luoyang and promotes sinicisation', fr:'L’empereur Xiaowen transfère la capitale des Wei du Nord à Luoyang et promeut la sinisation' },
    ],
    themes:{
      state:{ zh:'九品中正制讓官位被門閥士族壟斷，「上品無寒門，下品無勢族」。北朝的均田制與府兵制，後來被隋唐繼承。', en:'The nine-rank system let great clans monopolise office: “no humble family in the upper ranks, no great family in the lower”. The equal-field and militia systems of the north were later inherited by Sui and Tang.', fr:'Le système des neuf rangs livre les charges aux grands clans : « pas de famille modeste en haut, pas de grande famille en bas ». Les systèmes du nord, terres égales et milices, seront repris par les Sui et les Tang.' },
      faith:{ zh:'佛教大盛，雲岡、龍門石窟開鑿，南朝「四百八十寺」；士人崇尚玄學與清談。', en:'Buddhism flourished: the Yungang and Longmen caves were carved and the south boasted “four hundred and eighty temples”; scholars favoured Neo-Daoist “dark learning” and pure conversation.', fr:'Le bouddhisme s’épanouit : grottes de Yungang et Longmen, « quatre cent quatre-vingts temples » au sud ; les lettrés cultivent la « science du mystère » et la conversation pure.' },
      society:{ zh:'北方戰亂使人口大量南遷，江南逐漸開發成富庶地區；莊園經濟與依附農民增加。', en:'War drove masses south, and the lower Yangzi became a rich region; manorial estates and dependent peasants spread.', fr:'Les guerres poussent des foules vers le sud, et le bas Yangzi devient une région riche ; grands domaines et paysans dépendants se multiplient.' },
      culture:{ zh:'王羲之的書法、陶淵明的田園詩、顧愷之的繪畫與《世說新語》，展現了士族的審美與個性。', en:'Wang Xizhi’s calligraphy, Tao Yuanming’s pastoral poems, Gu Kaizhi’s painting and A New Account of Tales of the World show the taste and individuality of the aristocracy.', fr:'La calligraphie de Wang Xizhi, la poésie champêtre de Tao Yuanming, la peinture de Gu Kaizhi et le Shishuo xinyu montrent le goût et l’individualité de l’aristocratie.' },
      world:{ zh:'匈奴、鮮卑、羯、氐、羌等民族入主中原，最後與漢人融合；法顯西行到印度取經。', en:'Xiongnu, Xianbei, Jie, Di and Qiang peoples ruled the north and in time merged with the Han; the monk Faxian travelled to India for scriptures.', fr:'Xiongnu, Xianbei, Jie, Di et Qiang dominent le nord et se fondent peu à peu dans les Han ; le moine Faxian part chercher les écritures en Inde.' },
    }
  },
  {
    id:'suitang', icon:'🐎', start:589, end:907, world:'tang_song',
    name:{ zh:'隋唐', en:'Sui and Tang', fr:'Les Sui et les Tang' },
    summary:{ zh:'隋朝在 589 年重新統一中國，開鑿大運河、創立科舉，卻因過度役使民力而二世而亡。唐朝在太宗「貞觀之治」與玄宗「開元盛世」時達到顛峰，長安是當時世界上最大的城市之一，武則天更成為中國唯一的女皇帝。755 年安史之亂後唐朝由盛轉衰，藩鎮割據，最後在黃巢之亂後滅亡。',
      en:'The Sui reunified China in 589, dug the Grand Canal and created the civil examinations, but exhausted the people and fell under its second emperor. The Tang peaked under Taizong’s Zhenguan reign and Xuanzong’s Kaiyuan era; Chang’an was among the largest cities in the world, and Wu Zetian became China’s only empress regnant. After the An Lushan rebellion of 755 the Tang declined, regional military governors gained autonomy, and the dynasty fell after Huang Chao’s rebellion.',
      fr:'Les Sui réunifient la Chine en 589, creusent le Grand Canal et créent les examens, mais épuisent le peuple et tombent dès le deuxième empereur. Les Tang culminent sous l’ère Zhenguan de Taizong et l’ère Kaiyuan de Xuanzong ; Chang’an est l’une des plus grandes villes du monde, et Wu Zetian devient la seule impératrice régnante de Chine. Après la révolte d’An Lushan en 755, les Tang déclinent, les gouverneurs militaires s’émancipent, et la dynastie tombe après la révolte de Huang Chao.' },
    events:[
      { y:605, zh:'開鑿大運河；科舉制度建立', en:'The Grand Canal is dug; the civil examinations are created', fr:'Creusement du Grand Canal ; création des examens' },
      { y:618, zh:'李淵建立唐朝', en:'Li Yuan founds the Tang', fr:'Li Yuan fonde les Tang' },
      { y:626, zh:'玄武門之變，李世民即位', en:'The Xuanwu Gate incident; Li Shimin takes the throne', fr:'Incident de la porte Xuanwu ; Li Shimin monte sur le trône' },
      { y:645, zh:'玄奘從印度取經歸來', en:'Xuanzang returns from India with the scriptures', fr:'Xuanzang revient d’Inde avec les écritures' },
      { y:690, zh:'武則天稱帝，改國號為周', en:'Wu Zetian proclaims herself emperor of Zhou', fr:'Wu Zetian se proclame empereur des Zhou' },
      { y:751, zh:'怛羅斯之戰，唐軍敗於阿拉伯', en:'Battle of Talas: the Tang lose to the Abbasids', fr:'Bataille de Talas : les Tang battus par les Abbassides' },
      { y:755, zh:'安史之亂爆發', en:'The An Lushan rebellion breaks out', fr:'Début de la révolte d’An Lushan' },
      { y:845, zh:'會昌滅佛', en:'The Huichang persecution of Buddhism', fr:'Persécution du bouddhisme de l’ère Huichang' },
      { y:875, zh:'黃巢之亂', en:'Huang Chao’s rebellion', fr:'Révolte de Huang Chao' },
      { y:907, zh:'朱溫篡唐，五代開始', en:'Zhu Wen ends the Tang: the Five Dynasties begin', fr:'Zhu Wen renverse les Tang : début des Cinq Dynasties' },
    ],
    themes:{
      state:{ zh:'三省六部制分工明確，科舉讓寒門子弟有機會入仕；唐代律令成為東亞各國的範本。', en:'The Three Departments and Six Ministries divided government clearly, and the examinations opened office to humbler men; Tang law codes became the model for East Asia.', fr:'Les Trois Départements et Six Ministères structurent l’État, et les examens ouvrent les charges aux familles modestes ; les codes Tang servent de modèle à l’Asie orientale.' },
      faith:{ zh:'佛教各宗派興盛，禪宗、淨土宗本土化；景教、祆教、摩尼教與伊斯蘭教也傳入長安。', en:'Buddhist schools flourished and Chan and Pure Land became thoroughly Chinese; Nestorian Christianity, Zoroastrianism, Manichaeism and Islam also reached Chang’an.', fr:'Les écoles bouddhiques prospèrent, Chan et Terre pure se sinisent ; nestorianisme, zoroastrisme, manichéisme et islam atteignent aussi Chang’an.' },
      society:{ zh:'大運河連結南北，均田制與租庸調制在安史之亂後瓦解，改行兩稅法。', en:'The Grand Canal linked north and south; the equal-field and tax systems collapsed after An Lushan and were replaced by the two-tax system.', fr:'Le Grand Canal relie nord et sud ; terres égales et impôts en nature s’effondrent après An Lushan, remplacés par le système des deux impôts.' },
      culture:{ zh:'唐詩是中國詩歌的高峰：李白、杜甫、王維、白居易；顏真卿的書法與吳道子的繪畫也影響深遠。', en:'Tang poetry is the summit of Chinese verse: Li Bai, Du Fu, Wang Wei, Bai Juyi; Yan Zhenqing’s calligraphy and Wu Daozi’s painting also left a deep mark.', fr:'La poésie Tang est le sommet de la poésie chinoise : Li Bai, Du Fu, Wang Wei, Bai Juyi ; la calligraphie de Yan Zhenqing et la peinture de Wu Daozi marquent aussi profondément.' },
      world:{ zh:'唐朝被稱為「天可汗」，日本派遣遣唐使學習制度與文化；文成公主入藏，絲路貿易繁盛。', en:'Tang emperors were hailed as “Heavenly Khan”; Japan sent embassies to learn its institutions and culture, Princess Wencheng married into Tibet, and Silk Road trade boomed.', fr:'Les empereurs Tang sont salués « Khan céleste » ; le Japon envoie des ambassades apprendre institutions et culture, la princesse Wencheng épouse le roi du Tibet, et le commerce de la soie prospère.' },
    }
  },
  {
    id:'song', icon:'🖌️', start:907, end:1279, world:'tang_song',
    name:{ zh:'五代與宋', en:'Five Dynasties and Song', fr:'Les Cinq Dynasties et les Song' },
    summary:{ zh:'唐亡後北方五個短命王朝更替，南方十國並立。960 年趙匡胤陳橋兵變建立宋朝，以「重文輕武」防止軍人奪權。宋朝經濟與文化極為繁榮，卻長期受遼、西夏與金的軍事壓力：1127 年靖康之變後失去北方，南宋以杭州為都，最後在 1279 年崖山海戰中被蒙古所滅。',
      en:'After the Tang, five short-lived dynasties followed one another in the north while ten kingdoms shared the south. In 960 Zhao Kuangyin seized power and founded the Song, favouring civil officials over generals to prevent coups. Song China was extraordinarily prosperous and cultured but under constant military pressure from the Liao, Western Xia and Jin; after the Jingkang disaster of 1127 it lost the north, ruled from Hangzhou as the Southern Song, and was finally destroyed by the Mongols at the naval battle of Yamen in 1279.',
      fr:'Après les Tang, cinq dynasties éphémères se succèdent au nord et dix royaumes se partagent le sud. En 960, Zhao Kuangyin fonde les Song et privilégie les lettrés sur les militaires pour prévenir les coups d’État. La Chine des Song est d’une prospérité et d’un raffinement extraordinaires, mais subit la pression militaire des Liao, des Xia et des Jin ; après la catastrophe de Jingkang en 1127, elle perd le nord, gouverne depuis Hangzhou sous les Song du Sud, puis est anéantie par les Mongols à la bataille navale de Yamen en 1279.' },
    events:[
      { y:960, zh:'陳橋兵變，宋朝建立', en:'The Chenqiao mutiny: the Song is founded', fr:'Mutinerie de Chenqiao : fondation des Song' },
      { y:1005, zh:'宋遼簽訂澶淵之盟', en:'The Treaty of Chanyuan between Song and Liao', fr:'Traité de Chanyuan entre Song et Liao' },
      { y:1069, zh:'王安石變法', en:'Wang Anshi’s reforms', fr:'Réformes de Wang Anshi' },
      { y:1127, zh:'靖康之變，北宋滅亡，南宋建立', en:'The Jingkang disaster ends the Northern Song; the Southern Song begins', fr:'Catastrophe de Jingkang : fin des Song du Nord, début des Song du Sud' },
      { y:1142, by:'Yue Fei', zh:'岳飛被殺，宋金和議', en:'Yue Fei is executed and peace is made with the Jin', fr:'Exécution de Yue Fei et paix avec les Jin' },
      { y:1279, zh:'崖山海戰，南宋滅亡', en:'Battle of Yamen: the end of the Southern Song', fr:'Bataille de Yamen : fin des Song du Sud' },
    ],
    themes:{
      state:{ zh:'科舉大幅擴大，士大夫成為統治階層，皇帝與文官「共治天下」；但冗官、冗兵與財政負擔日益沉重。', en:'The examinations expanded greatly and scholar-officials became the ruling class, “sharing rule” with the emperor; but swollen ranks of officials and soldiers weighed ever more on finances.', fr:'Les examens s’élargissent, les lettrés-fonctionnaires deviennent la classe dirigeante et « gouvernent avec » l’empereur ; mais pléthore de fonctionnaires et de soldats pèse de plus en plus sur les finances.' },
      faith:{ zh:'周敦頤、程顥、程頤到朱熹發展出理學，把儒學與宇宙論結合，成為之後七百年的官方正統。', en:'From Zhou Dunyi and the Cheng brothers to Zhu Xi, Neo-Confucianism united ethics and cosmology and became official orthodoxy for the next seven centuries.', fr:'De Zhou Dunyi et des frères Cheng à Zhu Xi, le néo-confucianisme unit éthique et cosmologie et devient l’orthodoxie officielle pour sept siècles.' },
      society:{ zh:'占城稻、商業城市、紙幣「交子」與海外貿易興盛，開封與杭州人口都超過百萬。', en:'Champa rice, commercial cities, the first paper money (jiaozi) and overseas trade flourished, and Kaifeng and Hangzhou each passed a million people.', fr:'Riz de Champa, villes marchandes, premier papier-monnaie (jiaozi) et commerce maritime prospèrent, et Kaifeng comme Hangzhou dépassent le million d’habitants.' },
      culture:{ zh:'活字印刷、火藥與指南針廣泛應用；宋詞、蘇軾、李清照、山水畫與〈清明上河圖〉代表了宋代的文化高峰。', en:'Movable type, gunpowder and the compass came into wide use; ci lyrics, Su Shi, Li Qingzhao, landscape painting and Along the River during the Qingming Festival mark the cultural summit of the Song.', fr:'Caractères mobiles, poudre et boussole se répandent ; poèmes ci, Su Shi, Li Qingzhao, peinture de paysage et Le Jour de Qingming au bord de la rivière marquent l’apogée culturel des Song.' },
      world:{ zh:'契丹的遼、党項的西夏與女真的金先後與宋對峙，宋以「歲幣」換取和平；泉州成為國際大港。', en:'The Khitan Liao, Tangut Xia and Jurchen Jin confronted the Song in turn, and the Song bought peace with annual payments; Quanzhou became a great international port.', fr:'Liao khitans, Xia tangoutes et Jin jürchen affrontent tour à tour les Song, qui achètent la paix par des tributs annuels ; Quanzhou devient un grand port international.' },
    }
  },
  {
    id:'yuan', icon:'🐎', start:1271, end:1368, world:'mongol',
    name:{ zh:'元朝', en:'The Yuan Dynasty', fr:'La dynastie Yuan' },
    summary:{ zh:'成吉思汗統一蒙古後，蒙古帝國橫掃歐亞。忽必烈在 1271 年定國號為元，以大都（今北京）為首都，1279 年滅南宋，中國第一次被游牧民族完全統治。元朝實行族群分等，漢人地位低落；中後期政局動盪、紙幣濫發、黃河氾濫，終於爆發紅巾軍起義，1368 年朱元璋攻入大都，元朝退回草原。',
      en:'After Genghis Khan united the Mongols, their empire swept across Eurasia. Kublai Khan proclaimed the Yuan dynasty in 1271 with its capital at Dadu (Beijing) and destroyed the Southern Song in 1279, the first time all of China was ruled by a steppe people. The Yuan ranked its subjects by ethnicity, leaving the Han at the bottom; later decades brought political turmoil, runaway paper money and Yellow River floods, and the Red Turban rebellion followed. In 1368 Zhu Yuanzhang took Dadu and the Yuan retreated to the steppe.',
      fr:'Après l’unification des Mongols par Gengis Khan, leur empire balaie l’Eurasie. Kubilai proclame la dynastie Yuan en 1271, avec Dadu (Pékin) pour capitale, et anéantit les Song du Sud en 1279 : pour la première fois, toute la Chine est gouvernée par un peuple des steppes. Les Yuan classent leurs sujets par origine, reléguant les Han au bas de l’échelle ; troubles politiques, inflation du papier-monnaie et crues du fleuve Jaune mènent à la révolte des Turbans rouges. En 1368, Zhu Yuanzhang prend Dadu et les Yuan se replient dans la steppe.' },
    events:[
      { y:1271, zh:'忽必烈定國號為元', en:'Kublai Khan proclaims the Yuan dynasty', fr:'Kubilai proclame la dynastie Yuan' },
      { y:1275, zh:'馬可·波羅抵達元朝（依其遊記）', en:'Marco Polo reaches the Yuan court (by his own account)', fr:'Marco Polo arrive à la cour Yuan (selon son récit)' },
      { y:1281, zh:'第二次東征日本失敗', en:'The second invasion of Japan fails', fr:'Échec de la seconde invasion du Japon' },
      { y:1351, zh:'紅巾軍起義', en:'The Red Turban rebellion', fr:'Révolte des Turbans rouges' },
      { y:1368, zh:'明軍攻入大都，元帝北逃', en:'Ming troops take Dadu and the Yuan emperor flees north', fr:'Les Ming prennent Dadu et l’empereur Yuan fuit au nord' },
    ],
    themes:{
      state:{ zh:'設中書省與行省，奠定今日省級行政區的雛形；人分蒙古、色目、漢人、南人四等，科舉長期停辦。', en:'The Secretariat and branch secretariats laid the basis of today’s provinces; subjects were ranked Mongols, Semu, Han and Southerners, and the examinations were long suspended.', fr:'Le Secrétariat et ses antennes provinciales préfigurent les provinces actuelles ; les sujets sont classés en Mongols, Semu, Han et Méridionaux, et les examens longtemps suspendus.' },
      faith:{ zh:'蒙古統治者對宗教寬容，藏傳佛教受到尊崇，八思巴被封為帝師；伊斯蘭教與基督教也有發展。', en:'The Mongol rulers were tolerant of religion; Tibetan Buddhism was honoured and Phags-pa made Imperial Preceptor, while Islam and Christianity also grew.', fr:'Les souverains mongols sont tolérants ; le bouddhisme tibétain est honoré et Phags-pa nommé précepteur impérial, tandis qu’islam et christianisme progressent.' },
      society:{ zh:'驛站與運河貫通歐亞，大都是國際城市；紙幣「中統鈔」通行，但後期濫發造成通膨。', en:'Relay stations and canals spanned Eurasia and Dadu was an international city; paper money circulated widely, but later over-issue caused inflation.', fr:'Relais de poste et canaux traversent l’Eurasie, et Dadu est une ville internationale ; le papier-monnaie circule largement, mais son émission excessive cause l’inflation.' },
      culture:{ zh:'讀書人仕途受阻，轉而創作雜劇與散曲，關漢卿《竇娥冤》、王實甫《西廂記》是代表；黃公望等畫家開啟文人畫高峰。', en:'Barred from office, scholars turned to drama and songs: Guan Hanqing’s Injustice to Dou E and Wang Shifu’s Romance of the Western Chamber; painters such as Huang Gongwang raised literati painting to a peak.', fr:'Écartés des charges, les lettrés se tournent vers le théâtre et la chanson : Le Ressentiment de Dou E de Guan Hanqing, L’Histoire du pavillon d’Occident de Wang Shifu ; des peintres comme Huang Gongwang portent la peinture lettrée à son sommet.' },
      world:{ zh:'蒙古帝國讓歐亞交流空前頻繁：伊斯蘭的天文與醫學傳入中國，中國的印刷與火藥知識傳往西方；黑死病也可能沿著這些路線擴散。', en:'The Mongol empire brought unprecedented exchange across Eurasia: Islamic astronomy and medicine reached China, Chinese printing and gunpowder travelled west, and the Black Death may have spread along the same routes.', fr:'L’empire mongol entraîne des échanges inédits en Eurasie : astronomie et médecine islamiques gagnent la Chine, imprimerie et poudre chinoises partent vers l’ouest, et la peste noire a pu emprunter les mêmes routes.' },
    }
  },
  {
    id:'ming', icon:'🏮', start:1368, end:1644, world:'renaissance_exploration',
    name:{ zh:'明朝', en:'The Ming Dynasty', fr:'La dynastie Ming' },
    summary:{ zh:'出身貧農的朱元璋建立明朝，廢除宰相，加強皇權。明成祖朱棣奪位後遷都北京、興建紫禁城，派鄭和七下西洋。明朝中期以後實施海禁，修築今日所見的長城，對抗蒙古與倭寇；張居正改革一度振興國勢，但晚明宦官專權、黨爭激烈，又逢小冰期饑荒，李自成在 1644 年攻破北京，崇禎皇帝自縊，清軍隨即入關。',
      en:'Zhu Yuanzhang, born a poor peasant, founded the Ming, abolished the post of chancellor and concentrated power in the throne. His son Zhu Di seized the throne, moved the capital to Beijing, built the Forbidden City and sent Zheng He on seven voyages to the western ocean. Later the Ming banned private sea trade and built the Great Wall we see today against Mongols and pirates; Zhang Juzheng’s reforms briefly revived the state, but eunuch power, factional strife and famine in the Little Ice Age brought rebellion. Li Zicheng took Beijing in 1644, the Chongzhen Emperor hanged himself, and the Qing marched through the passes.',
      fr:'Zhu Yuanzhang, né paysan pauvre, fonde les Ming, supprime la charge de chancelier et concentre le pouvoir. Son fils Zhu Di usurpe le trône, transfère la capitale à Pékin, bâtit la Cité interdite et envoie Zheng He en sept expéditions vers l’océan occidental. Ensuite les Ming interdisent le commerce maritime privé et construisent la Grande Muraille actuelle contre Mongols et pirates ; les réformes de Zhang Juzheng redressent un temps l’État, mais pouvoir des eunuques, luttes de factions et famines du petit âge glaciaire mènent à la révolte. Li Zicheng prend Pékin en 1644, l’empereur Chongzhen se pend, et les Qing franchissent les passes.' },
    events:[
      { y:1368, zh:'朱元璋在南京稱帝', en:'Zhu Yuanzhang proclaims himself emperor in Nanjing', fr:'Zhu Yuanzhang se proclame empereur à Nankin' },
      { y:1405, by:'Zheng He', zh:'鄭和第一次下西洋', en:'Zheng He’s first voyage', fr:'Premier voyage de Zheng He' },
      { y:1421, zh:'正式遷都北京', en:'The capital officially moves to Beijing', fr:'La capitale est officiellement transférée à Pékin' },
      { y:1449, zh:'土木堡之變，明英宗被蒙古俘虜', en:'The Tumu crisis: the Zhengtong Emperor is captured by the Oirats', fr:'Crise de Tumu : l’empereur Zhengtong est capturé par les Oïrats' },
      { y:1557, zh:'葡萄牙人取得澳門居留權', en:'The Portuguese settle in Macau', fr:'Les Portugais s’installent à Macao' },
      { y:1582, zh:'張居正去世；利瑪竇抵達澳門', en:'Zhang Juzheng dies; Matteo Ricci arrives in Macau', fr:'Mort de Zhang Juzheng ; Matteo Ricci arrive à Macao' },
      { y:1592, zh:'萬曆朝鮮之役，援朝抗日', en:'The Imjin War: Ming troops help Korea against Japan', fr:'Guerre d’Imjin : les Ming aident la Corée contre le Japon' },
      { y:1644, zh:'李自成攻破北京，崇禎自縊', en:'Li Zicheng takes Beijing and the Chongzhen Emperor hangs himself', fr:'Li Zicheng prend Pékin et l’empereur Chongzhen se pend' },
    ],
    themes:{
      state:{ zh:'廢宰相後由內閣協助皇帝，錦衣衛與東廠負責監控；八股文科舉選拔官員。', en:'With the chancellorship abolished, Grand Secretaries assisted the emperor, while the Embroidered Uniform Guard and Eastern Depot spied on officials; examinations used the rigid eight-legged essay.', fr:'Sans chancelier, des grands secrétaires assistent l’empereur, tandis que la Garde en uniforme brodé et le Dépôt de l’Est surveillent les fonctionnaires ; les examens imposent la dissertation en huit parties.' },
      faith:{ zh:'王陽明提出「心即理」與「知行合一」，挑戰朱熹理學；利瑪竇等耶穌會士以西方科學向士大夫傳教。', en:'Wang Yangming taught that “the mind is principle” and the unity of knowledge and action, challenging Zhu Xi; Jesuits such as Matteo Ricci approached scholars through Western science.', fr:'Wang Yangming enseigne que « l’esprit est le principe » et l’unité du savoir et de l’action, défiant Zhu Xi ; des jésuites comme Matteo Ricci approchent les lettrés par la science occidentale.' },
      society:{ zh:'美洲白銀經由菲律賓大量流入，一條鞭法以銀納稅；江南的絲織與景德鎮瓷器遠銷海外，市民文化興起。', en:'American silver poured in via the Philippines and the Single Whip reform let taxes be paid in silver; Jiangnan silks and Jingdezhen porcelain were exported worldwide, and urban culture flourished.', fr:'L’argent américain afflue par les Philippines et la réforme du « fouet unique » permet de payer l’impôt en argent ; soieries du Jiangnan et porcelaines de Jingdezhen s’exportent partout, et la culture urbaine s’épanouit.' },
      culture:{ zh:'《三國演義》、《水滸傳》、《西遊記》與《金瓶梅》等長篇小說成書；《本草綱目》與《天工開物》記錄了醫藥與技術。', en:'The great novels, Romance of the Three Kingdoms, Water Margin, Journey to the West and The Plum in the Golden Vase, took shape; the Compendium of Materia Medica and The Exploitation of the Works of Nature recorded medicine and technology.', fr:'Les grands romans, Les Trois Royaumes, Au bord de l’eau, La Pérégrination vers l’Ouest et Fleur en fiole d’or, prennent forme ; le Bencao gangmu et le Tiangong kaiwu consignent médecine et techniques.' },
      world:{ zh:'鄭和船隊遠達東非，但之後明朝轉向內斂；倭寇與葡萄牙、荷蘭商人在沿海活動，女真在東北崛起。', en:'Zheng He’s fleets reached East Africa, but the Ming then turned inward; pirates and Portuguese and Dutch traders worked the coasts, and the Jurchens rose in the north-east.', fr:'Les flottes de Zheng He atteignent l’Afrique de l’Est, puis les Ming se replient ; pirates et marchands portugais et hollandais fréquentent les côtes, et les Jürchen montent au nord-est.' },
    }
  },
  {
    id:'qing', icon:'🐉', start:1644, end:1912, world:'industrial',
    name:{ zh:'清朝', en:'The Qing Dynasty', fr:'La dynastie Qing' },
    summary:{ zh:'滿洲人建立的清朝入關後統一中國，康熙、雍正、乾隆三朝擴張版圖，奠定今日中國疆域的基礎。十九世紀人口壓力與吏治敗壞引發內亂，兩次鴉片戰爭讓中國被迫開放通商、割讓香港；太平天國戰爭造成數千萬人死亡。洋務運動與戊戌變法未能挽救危局，甲午戰敗與八國聯軍後清廷推行新政，但 1911 年武昌起義爆發，隔年宣統皇帝退位，兩千多年的帝制結束。',
      en:'The Manchu Qing conquered China after 1644, and under Kangxi, Yongzheng and Qianlong expanded the empire to roughly the borders of today’s China. In the nineteenth century population pressure and corrupt government bred rebellion, two Opium Wars forced China open and cost it Hong Kong, and the Taiping war killed tens of millions. The Self-Strengthening Movement and the Hundred Days’ Reform failed to stem the crisis; after defeat by Japan and the Boxer intervention the court attempted reforms, but the Wuchang uprising broke out in 1911 and the Xuantong Emperor abdicated the next year, ending two thousand years of imperial rule.',
      fr:'Les Qing mandchous conquièrent la Chine après 1644 et, sous Kangxi, Yongzheng et Qianlong, étendent l’empire à peu près aux frontières actuelles. Au XIXᵉ siècle, pression démographique et corruption suscitent des révoltes, deux guerres de l’opium ouvrent la Chine de force et lui coûtent Hong Kong, et la guerre des Taiping fait des dizaines de millions de morts. Le mouvement d’auto-renforcement et la réforme des Cent Jours échouent ; après la défaite face au Japon et l’intervention contre les Boxers, la cour tente des réformes, mais le soulèvement de Wuchang éclate en 1911 et l’empereur Xuantong abdique l’année suivante, mettant fin à deux mille ans d’empire.' },
    events:[
      { y:1644, zh:'清軍入關，定都北京', en:'The Qing enter China and make Beijing their capital', fr:'Les Qing entrent en Chine et s’installent à Pékin' },
      { y:1681, zh:'平定三藩之亂', en:'The Revolt of the Three Feudatories is crushed', fr:'Écrasement de la révolte des Trois Feudataires' },
      { y:1689, zh:'與俄國簽訂《尼布楚條約》', en:'Treaty of Nerchinsk with Russia', fr:'Traité de Nertchinsk avec la Russie' },
      { y:1759, zh:'平定準噶爾與回部，設新疆', en:'Conquest of Dzungaria and the Tarim basin: Xinjiang', fr:'Conquête de la Dzoungarie et du Tarim : le Xinjiang' },
      { y:1793, zh:'英國馬戛爾尼使團來華', en:'The British Macartney embassy', fr:'Ambassade britannique de Macartney' },
      { y:1842, zh:'鴉片戰爭後簽訂《南京條約》，割讓香港', en:'After the Opium War, the Treaty of Nanjing cedes Hong Kong', fr:'Après la guerre de l’opium, le traité de Nankin cède Hong Kong' },
      { y:1851, by:'Hong Xiuquan', zh:'太平天國起事', en:'The Taiping rebellion begins', fr:'Début de la révolte des Taiping' },
      { y:1860, zh:'英法聯軍火燒圓明園', en:'Anglo-French troops burn the Old Summer Palace', fr:'Les troupes franco-britanniques incendient le Palais d’été' },
      { y:1895, zh:'甲午戰敗，簽訂《馬關條約》', en:'Defeat by Japan and the Treaty of Shimonoseki', fr:'Défaite face au Japon et traité de Shimonoseki' },
      { y:1898, by:'The Guangxu Emperor', zh:'戊戌變法百日而終', en:'The Hundred Days’ Reform ends after a hundred days', fr:'La réforme des Cent Jours échoue' },
      { y:1900, zh:'義和團事件與八國聯軍', en:'The Boxer uprising and the Eight-Nation Alliance', fr:'Révolte des Boxers et intervention des huit puissances' },
      { y:1905, zh:'廢除科舉', en:'The civil examinations are abolished', fr:'Abolition des examens impériaux' },
      { y:1911, zh:'武昌起義', en:'The Wuchang uprising', fr:'Soulèvement de Wuchang' },
    ],
    themes:{
      state:{ zh:'清朝沿用明制，又設軍機處強化皇權，以滿漢並用的方式統治；對蒙古、西藏與新疆則透過理藩院與宗教領袖間接治理。', en:'The Qing kept the Ming system, added the Grand Council to strengthen the throne and shared office between Manchus and Han; Mongolia, Tibet and Xinjiang were governed indirectly through the Court of Colonial Affairs and religious leaders.', fr:'Les Qing gardent le système Ming, ajoutent le Grand Conseil pour renforcer le trône et partagent les charges entre Mandchous et Han ; Mongolie, Tibet et Xinjiang sont gouvernés indirectement par le Lifanyuan et les chefs religieux.' },
      faith:{ zh:'朝廷尊崇理學，也扶持藏傳佛教；太平天國以自創的拜上帝教起事，義和團則以「扶清滅洋」仇視基督教。', en:'The court upheld Neo-Confucianism and patronised Tibetan Buddhism; the Taipings rose under their own Christian-inspired faith, while the Boxers attacked Christianity in the name of “support the Qing, destroy the foreign”.', fr:'La cour soutient le néo-confucianisme et le bouddhisme tibétain ; les Taiping se soulèvent au nom d’une foi d’inspiration chrétienne, et les Boxers attaquent le christianisme pour « soutenir les Qing, détruire l’étranger ».' },
      society:{ zh:'玉米、番薯等美洲作物讓人口從一億多增加到四億；茶葉與絲綢出口換回白銀，鴉片走私卻讓白銀外流。', en:'American crops such as maize and sweet potato helped the population grow from about 150 million to 400 million; tea and silk exports brought in silver, but opium smuggling drained it away.', fr:'Maïs et patate douce américains font passer la population d’environ 150 millions à 400 millions ; thé et soie font entrer l’argent, que la contrebande d’opium fait ressortir.' },
      culture:{ zh:'《四庫全書》編纂的同時大興文字獄；曹雪芹《紅樓夢》是古典小說的巔峰；京劇在北京成形。', en:'The Complete Library of the Four Treasuries was compiled amid literary inquisitions; Cao Xueqin’s Dream of the Red Chamber crowned the classical novel, and Peking opera took shape.', fr:'La Bibliothèque complète des quatre trésors est compilée en pleine inquisition littéraire ; Le Rêve dans le pavillon rouge de Cao Xueqin couronne le roman classique, et l’opéra de Pékin prend forme.' },
      world:{ zh:'從廣州一口通商到被迫簽訂一連串不平等條約，中國失去香港、台灣與大片東北領土，朝貢體系瓦解。', en:'From the single port of Canton to a string of unequal treaties, China lost Hong Kong, Taiwan and vast lands in the north-east, and the tribute system collapsed.', fr:'Du port unique de Canton à une série de traités inégaux, la Chine perd Hong Kong, Taïwan et d’immenses territoires au nord-est, et le système tributaire s’effondre.' },
    }
  },
  {
    id:'republic', icon:'🎌', start:1912, end:1949, world:'worldwar',
    name:{ zh:'中華民國時期', en:'The Republic of China', fr:'La République de Chine' },
    summary:{ zh:'1912 年中華民國成立，孫中山讓位給袁世凱，袁卻試圖稱帝，死後中國陷入軍閥割據。1919 年五四運動帶來新文化與民族主義，國民黨與共產黨先合作北伐，再於 1927 年分裂。蔣介石建立南京國民政府，共產黨則轉入農村，經長征到達陝北。1937 年日本全面侵華，八年抗戰後國共內戰再起，1949 年共產黨取得大陸，國民政府撤退到台灣。',
      en:'The Republic of China was founded in 1912; Sun Yat-sen gave way to Yuan Shikai, who tried to make himself emperor, and after his death China fell to the warlords. The May Fourth Movement of 1919 brought new culture and nationalism; the Nationalists and Communists first allied for the Northern Expedition and then split in 1927. Chiang Kai-shek set up the Nanjing government while the Communists took to the countryside and, after the Long March, reached northern Shaanxi. Japan launched full-scale invasion in 1937; after eight years of war the civil war resumed, and in 1949 the Communists won the mainland and the Nationalist government retreated to Taiwan.',
      fr:'La République de Chine naît en 1912 ; Sun Yat-sen cède la place à Yuan Shikai, qui tente de se faire empereur, et à sa mort la Chine tombe aux mains des seigneurs de guerre. Le mouvement du 4 mai 1919 apporte une nouvelle culture et le nationalisme ; nationalistes et communistes s’allient pour l’expédition du Nord puis rompent en 1927. Tchang Kaï-chek installe le gouvernement de Nankin, tandis que les communistes gagnent les campagnes et, après la Longue Marche, le nord du Shaanxi. Le Japon envahit la Chine en 1937 ; après huit ans de guerre, la guerre civile reprend, et en 1949 les communistes l’emportent sur le continent, le gouvernement nationaliste se repliant à Taïwan.' },
    events:[
      { y:1912, by:'Sun Yat-sen', zh:'中華民國成立；清帝退位', en:'The Republic is founded; the Qing emperor abdicates', fr:'Fondation de la République ; abdication de l’empereur Qing' },
      { y:1916, zh:'袁世凱稱帝失敗後去世，軍閥時代開始', en:'Yuan Shikai dies after his failed monarchy: the warlord era begins', fr:'Mort de Yuan Shikai après l’échec de sa monarchie : début de l’ère des seigneurs de guerre' },
      { y:1919, zh:'五四運動', en:'The May Fourth Movement', fr:'Le mouvement du 4 mai' },
      { y:1921, zh:'中國共產黨在上海成立', en:'The Chinese Communist Party is founded in Shanghai', fr:'Fondation du Parti communiste chinois à Shanghai' },
      { y:1927, zh:'四一二事件，國共分裂', en:'The April 12 purge splits Nationalists and Communists', fr:'La purge du 12 avril sépare nationalistes et communistes' },
      { y:1934, zh:'紅軍開始長征', en:'The Red Army begins the Long March', fr:'L’Armée rouge entame la Longue Marche' },
      { y:1937, zh:'盧溝橋事變，全面抗戰；南京大屠殺', en:'The Marco Polo Bridge incident and full-scale war; the Nanjing Massacre', fr:'Incident du pont Marco Polo et guerre totale ; massacre de Nankin' },
      { y:1945, zh:'日本投降', en:'Japan surrenders', fr:'Capitulation du Japon' },
      { y:1949, zh:'國民政府撤退到台灣', en:'The Nationalist government retreats to Taiwan', fr:'Le gouvernement nationaliste se replie à Taïwan' },
    ],
    themes:{
      state:{ zh:'從共和到軍閥割據，再到國民黨「以黨治國」的訓政體制；共產黨則在根據地建立自己的政權。', en:'From republic to warlordism, then the KMT’s “tutelage” under one-party rule, while the Communists built their own state in their base areas.', fr:'De la république aux seigneurs de guerre, puis à la « tutelle » du KMT en parti unique, tandis que les communistes bâtissent leur propre pouvoir dans leurs bases.' },
      faith:{ zh:'新文化運動喊出「打倒孔家店」，提倡民主與科學；馬克思主義與三民主義成為兩大政治信仰。', en:'The New Culture Movement cried “down with the Confucian shop” and championed democracy and science; Marxism and the Three Principles of the People became the two great political creeds.', fr:'Le mouvement de la Nouvelle Culture lance « à bas la boutique de Confucius » et prône démocratie et science ; marxisme et Trois Principes du peuple deviennent les deux grandes croyances politiques.' },
      society:{ zh:'上海等通商口岸工業化與都市化，但農村貧困、戰亂不斷；抗戰後期的惡性通膨嚴重打擊國民政府。', en:'Treaty ports such as Shanghai industrialised and urbanised, but the countryside stayed poor and war-torn; late-war hyperinflation gravely weakened the Nationalists.', fr:'Les ports ouverts comme Shanghai s’industrialisent et s’urbanisent, mais les campagnes restent pauvres et ravagées ; l’hyperinflation de fin de guerre affaiblit gravement les nationalistes.' },
      culture:{ zh:'胡適提倡白話文，魯迅寫下〈狂人日記〉與〈阿Q正傳〉；上海成為電影、出版與流行音樂的中心。', en:'Hu Shi championed the vernacular and Lu Xun wrote A Madman’s Diary and The True Story of Ah Q; Shanghai became the centre of film, publishing and popular music.', fr:'Hu Shi défend la langue vernaculaire, et Lu Xun écrit Le Journal d’un fou et La Véritable Histoire d’Ah Q ; Shanghai devient le centre du cinéma, de l’édition et de la musique populaire.' },
      world:{ zh:'日本從二十一條、九一八事變到全面侵華，中國成為二戰的主要戰場之一，也成為聯合國安理會常任理事國。', en:'From the Twenty-One Demands and the Mukden Incident to full-scale invasion, Japan made China a major theatre of the Second World War, and China became a permanent member of the UN Security Council.', fr:'Des Vingt et Une Demandes à l’incident de Moukden puis à l’invasion totale, le Japon fait de la Chine un théâtre majeur de la Seconde Guerre mondiale, et la Chine devient membre permanent du Conseil de sécurité.' },
    }
  },
  {
    id:'mao', icon:'⭐', start:1949, end:1976, world:'coldwar',
    name:{ zh:'毛澤東時代', en:'The Mao Era', fr:'L’ère de Mao' },
    summary:{ zh:'1949 年 10 月 1 日毛澤東宣布中華人民共和國成立。土地改革、韓戰與社會主義改造之後，反右運動壓制了知識分子；大躍進與人民公社造成大饑荒，數千萬人死亡。1966 年毛澤東發動文化大革命，紅衛兵批鬥、破四舊，社會陷入十年動亂。1972 年尼克森訪華，中美關係解凍；1976 年毛澤東去世，「四人幫」隨即被捕。',
      en:'On 1 October 1949 Mao Zedong proclaimed the People’s Republic of China. Land reform, the Korean War and the socialist transformation were followed by the Anti-Rightist Campaign against intellectuals; the Great Leap Forward and the people’s communes caused a famine that killed tens of millions. In 1966 Mao launched the Cultural Revolution, and Red Guards’ struggle sessions and attacks on the “Four Olds” plunged society into a decade of chaos. Nixon’s visit in 1972 thawed Sino-American relations; Mao died in 1976 and the Gang of Four was arrested soon after.',
      fr:'Le 1ᵉʳ octobre 1949, Mao Zedong proclame la République populaire de Chine. Réforme agraire, guerre de Corée et transformation socialiste sont suivies de la campagne antidroitière contre les intellectuels ; le Grand Bond en avant et les communes populaires provoquent une famine qui tue des dizaines de millions de personnes. En 1966, Mao lance la Révolution culturelle : séances de lutte des Gardes rouges et destruction des « Quatre Vieilleries » plongent le pays dans dix ans de chaos. La visite de Nixon en 1972 dégèle les relations sino-américaines ; Mao meurt en 1976 et la Bande des Quatre est arrêtée peu après.' },
    events:[
      { y:1949, zh:'中華人民共和國成立', en:'The People’s Republic of China is founded', fr:'Fondation de la République populaire de Chine' },
      { y:1950, zh:'土地改革；參加韓戰', en:'Land reform; China enters the Korean War', fr:'Réforme agraire ; la Chine entre dans la guerre de Corée' },
      { y:1957, zh:'反右運動', en:'The Anti-Rightist Campaign', fr:'La campagne antidroitière' },
      { y:1958, zh:'大躍進與人民公社', en:'The Great Leap Forward and the people’s communes', fr:'Le Grand Bond en avant et les communes populaires' },
      { y:1959, zh:'大饑荒開始（至 1961 年）；達賴喇嘛流亡印度', en:'The great famine begins (until 1961); the Dalai Lama flees to India', fr:'Début de la grande famine (jusqu’en 1961) ; le dalaï-lama s’exile en Inde' },
      { y:1964, zh:'第一顆原子彈試爆成功', en:'China’s first atomic bomb test', fr:'Premier essai nucléaire chinois' },
      { y:1966, zh:'文化大革命開始', en:'The Cultural Revolution begins', fr:'Début de la Révolution culturelle' },
      { y:1971, by:'Lin Biao', zh:'林彪事件；取得聯合國席位', en:'The Lin Biao affair; the PRC takes the UN seat', fr:'Affaire Lin Biao ; la RPC obtient le siège à l’ONU' },
      { y:1972, zh:'尼克森訪華', en:'Nixon visits China', fr:'Visite de Nixon en Chine' },
      { y:1976, zh:'周恩來、毛澤東去世；唐山大地震；四人幫被捕', en:'Zhou Enlai and Mao die; the Tangshan earthquake; the Gang of Four is arrested', fr:'Mort de Zhou Enlai et de Mao ; séisme de Tangshan ; arrestation de la Bande des Quatre' },
    ],
    themes:{
      state:{ zh:'中國共產黨一黨執政，以群眾運動推動政策；毛澤東的個人崇拜在文革時達到頂點。', en:'The Communist Party ruled alone and drove policy through mass campaigns; the cult of Mao peaked in the Cultural Revolution.', fr:'Le Parti communiste gouverne seul et impose ses politiques par des campagnes de masse ; le culte de Mao culmine pendant la Révolution culturelle.' },
      faith:{ zh:'宗教受到嚴格控制，文革時寺廟、教堂與文物大量被毀；毛澤東思想成為事實上的國家信仰。', en:'Religion was tightly controlled, and temples, churches and relics were widely destroyed in the Cultural Revolution; Mao Zedong Thought became a de facto state faith.', fr:'La religion est étroitement contrôlée, et temples, églises et vestiges sont massivement détruits pendant la Révolution culturelle ; la pensée Mao Zedong devient une foi d’État de fait.' },
      society:{ zh:'計畫經濟、農業集體化與戶籍制度把城鄉分隔；工業化以重工業為主，生活水準長期停滯。', en:'Planning, collectivised farming and household registration divided city from country; industrialisation focused on heavy industry and living standards long stagnated.', fr:'Planification, collectivisation et livret de résidence séparent villes et campagnes ; l’industrialisation privilégie l’industrie lourde, et le niveau de vie stagne longtemps.' },
      culture:{ zh:'推行簡體字與普通話；文藝必須「為工農兵服務」，文革時只剩八個樣板戲。', en:'Simplified characters and Putonghua were promoted; art had to “serve workers, peasants and soldiers”, and in the Cultural Revolution only eight model operas were allowed.', fr:'Caractères simplifiés et putonghua sont imposés ; l’art doit « servir les ouvriers, paysans et soldats », et pendant la Révolution culturelle ne restent que huit opéras modèles.' },
      world:{ zh:'先與蘇聯結盟，1960 年代中蘇交惡；1970 年代轉向與美國和解，取代中華民國在聯合國的席位。', en:'First allied with the Soviet Union, China split with Moscow in the 1960s, then turned to rapprochement with the United States in the 1970s and took the ROC’s seat at the UN.', fr:'D’abord alliée à l’URSS, la Chine rompt avec Moscou dans les années 1960, puis se rapproche des États-Unis dans les années 1970 et prend le siège de la République de Chine à l’ONU.' },
    }
  },
  {
    id:'reform', icon:'🏗️', start:1976, end:2012, world:'contemporary',
    name:{ zh:'改革開放', en:'Reform and Opening', fr:'La réforme et l’ouverture' },
    summary:{ zh:'1978 年十一屆三中全會後，鄧小平主導改革開放：農村實行家庭聯產承包責任制，沿海設立經濟特區，引進外資。1989 年天安門廣場的學生運動在 6 月 4 日遭軍隊鎮壓，政治改革停滯；1992 年鄧小平南巡後經濟改革加速。香港與澳門先後回歸，2001 年加入世界貿易組織，中國成為「世界工廠」，2008 年舉辦北京奧運，2010 年經濟規模超越日本成為世界第二。',
      en:'After the Third Plenum of 1978, Deng Xiaoping led reform and opening: the household responsibility system in the countryside, special economic zones on the coast and foreign investment. The student movement in Tiananmen Square was crushed by the army on 4 June 1989 and political reform stalled; after Deng’s southern tour in 1992 economic reform accelerated. Hong Kong and Macau returned to Chinese sovereignty, China joined the WTO in 2001 and became the “workshop of the world”, hosted the Beijing Olympics in 2008 and in 2010 overtook Japan as the world’s second-largest economy.',
      fr:'Après le 3ᵉ plénum de 1978, Deng Xiaoping lance la réforme et l’ouverture : responsabilité des ménages dans les campagnes, zones économiques spéciales sur la côte, investissements étrangers. Le mouvement étudiant de la place Tian’anmen est écrasé par l’armée le 4 juin 1989, et la réforme politique s’arrête ; après la tournée dans le Sud de Deng en 1992, la réforme économique s’accélère. Hong Kong et Macao reviennent à la Chine, la Chine entre à l’OMC en 2001 et devient « l’atelier du monde », accueille les Jeux de Pékin en 2008 et dépasse le Japon en 2010 comme deuxième économie mondiale.' },
    events:[
      { y:1978, zh:'十一屆三中全會，改革開放開始', en:'The Third Plenum launches reform and opening', fr:'Le 3ᵉ plénum lance la réforme et l’ouverture' },
      { y:1980, zh:'設立深圳等經濟特區；一胎化政策全面推行', en:'Special economic zones such as Shenzhen; the one-child policy is enforced nationwide', fr:'Zones économiques spéciales comme Shenzhen ; politique de l’enfant unique généralisée' },
      { y:1989, by:'Zhao Ziyang', zh:'六四天安門事件', en:'The Tiananmen Square crackdown of 4 June', fr:'La répression de Tian’anmen du 4 juin' },
      { y:1992, by:'Deng Xiaoping', zh:'鄧小平南巡', en:'Deng Xiaoping’s southern tour', fr:'Tournée de Deng Xiaoping dans le Sud' },
      { y:1997, zh:'鄧小平去世；香港回歸', en:'Deng dies; Hong Kong returns to China', fr:'Mort de Deng ; rétrocession de Hong Kong' },
      { y:1999, zh:'澳門回歸', en:'Macau returns to China', fr:'Rétrocession de Macao' },
      { y:2001, zh:'加入世界貿易組織', en:'China joins the WTO', fr:'Entrée de la Chine à l’OMC' },
      { y:2008, zh:'汶川大地震；北京奧運', en:'The Wenchuan earthquake; the Beijing Olympics', fr:'Séisme du Wenchuan ; Jeux olympiques de Pékin' },
      { y:2010, zh:'經濟規模超越日本，世界第二', en:'China overtakes Japan as the second-largest economy', fr:'La Chine dépasse le Japon et devient la deuxième économie' },
    ],
    themes:{
      state:{ zh:'在「堅持四項基本原則」下維持共產黨領導，同時推動幹部年輕化與集體領導，最高領導人設有任期。', en:'Party rule was upheld under the Four Cardinal Principles, while cadres were rejuvenated and collective leadership and term limits for top leaders introduced.', fr:'La direction du Parti est maintenue au nom des Quatre Principes cardinaux, tandis que les cadres se rajeunissent et qu’apparaissent direction collective et limites de mandat.' },
      faith:{ zh:'宗教活動有限度地恢復，佛教、道教與基督教信徒增加；1999 年起法輪功遭到取締。', en:'Religious life partially revived and Buddhist, Daoist and Christian believers grew in number; Falun Gong was banned from 1999.', fr:'La vie religieuse renaît en partie, et bouddhistes, taoïstes et chrétiens se multiplient ; le Falun Gong est interdit à partir de 1999.' },
      society:{ zh:'數億人脫離貧困，上億農民工湧入沿海城市；國企改革造成大量下崗，貧富差距與環境污染加劇。', en:'Hundreds of millions escaped poverty and over a hundred million migrant workers poured into coastal cities; state-firm reforms laid off millions, and inequality and pollution worsened.', fr:'Des centaines de millions de personnes sortent de la pauvreté et plus de cent millions de travailleurs migrants affluent vers les villes côtières ; la réforme des entreprises d’État licencie des millions de personnes, et inégalités et pollution s’aggravent.' },
      culture:{ zh:'恢復高考，「傷痕文學」與第五代導演（張藝謀、陳凱歌）崛起，港台流行文化大量流入。', en:'University entrance exams resumed; “scar literature” and the Fifth Generation of film-makers (Zhang Yimou, Chen Kaige) emerged, and Hong Kong and Taiwanese pop culture flooded in.', fr:'Le concours d’entrée à l’université est rétabli ; la « littérature des cicatrices » et la cinquième génération de cinéastes (Zhang Yimou, Chen Kaige) émergent, et la culture pop de Hong Kong et de Taïwan déferle.' },
      world:{ zh:'1979 年與美國建交，「韜光養晦」的外交方針下融入全球經濟，以「一國兩制」收回香港與澳門。', en:'China established relations with the United States in 1979 and, under the low-profile policy of “hiding one’s strength”, joined the global economy and recovered Hong Kong and Macau under “one country, two systems”.', fr:'La Chine établit des relations avec les États-Unis en 1979 et, selon la ligne discrète de « cacher ses forces », s’intègre à l’économie mondiale et récupère Hong Kong et Macao selon « un pays, deux systèmes ».' },
    }
  },
  {
    id:'xi', icon:'🚄', start:2012, end:2026, world:'contemporary',
    name:{ zh:'習近平時代', en:'The Xi Jinping Era', fr:'L’ère de Xi Jinping' },
    summary:{ zh:'2012 年習近平接任中共總書記，以大規模反腐鞏固權力，2018 年修憲取消國家主席任期限制，2022 年開始第三個任期。對外提出「一帶一路」，對內強化黨對社會、經濟與網路的控制；新疆的拘押營、香港《國安法》與對台軍事壓力引發國際批評。新冠疫情期間實施長達近三年的「清零」政策。近年則面臨房地產危機、人口開始減少與中美科技競爭。',
      en:'Xi Jinping became Party general secretary in 2012, consolidating power through a sweeping anti-corruption drive; a 2018 constitutional amendment removed the presidential term limit, and he began a third term in 2022. Abroad he launched the Belt and Road Initiative; at home he tightened Party control over society, the economy and the internet. Detention camps in Xinjiang, Hong Kong’s National Security Law and military pressure on Taiwan drew international criticism, and a “zero-Covid” policy lasted almost three years. China now faces a property crisis, a shrinking population and technological rivalry with the United States.',
      fr:'Xi Jinping devient secrétaire général du Parti en 2012 et consolide son pouvoir par une vaste campagne anticorruption ; une révision constitutionnelle supprime en 2018 la limite des mandats présidentiels, et il entame un troisième mandat en 2022. À l’extérieur, il lance les « nouvelles routes de la soie » ; à l’intérieur, il renforce le contrôle du Parti sur la société, l’économie et Internet. Camps du Xinjiang, loi sur la sécurité nationale à Hong Kong et pression militaire sur Taïwan suscitent les critiques internationales, et la politique « zéro Covid » dure près de trois ans. La Chine affronte aujourd’hui une crise immobilière, une population en déclin et la rivalité technologique avec les États-Unis.' },
    events:[
      { y:2012, zh:'習近平成為中共總書記', en:'Xi Jinping becomes general secretary', fr:'Xi Jinping devient secrétaire général' },
      { y:2013, zh:'提出「一帶一路」', en:'The Belt and Road Initiative is announced', fr:'Lancement des nouvelles routes de la soie' },
      { y:2015, zh:'結束一胎化，改為全面二孩', en:'The one-child policy ends; two children allowed', fr:'Fin de l’enfant unique ; deux enfants autorisés' },
      { y:2018, zh:'修憲取消國家主席任期限制', en:'The constitution drops presidential term limits', fr:'La Constitution supprime la limite des mandats présidentiels' },
      { y:2019, zh:'香港反修例運動', en:'Hong Kong’s anti-extradition protests', fr:'Manifestations contre la loi d’extradition à Hong Kong' },
      { y:2020, zh:'新冠疫情爆發；香港《國安法》', en:'The Covid-19 outbreak; Hong Kong’s National Security Law', fr:'Épidémie de Covid-19 ; loi sur la sécurité nationale à Hong Kong' },
      { y:2022, zh:'習近平第三個任期；清零政策結束', en:'Xi begins a third term; zero-Covid ends', fr:'Troisième mandat de Xi ; fin du zéro Covid' },
      { y:2023, zh:'人口連續第二年減少，印度人口超越中國', en:'The population falls for a second year and India overtakes China', fr:'La population baisse pour la deuxième année ; l’Inde dépasse la Chine' },
    ],
    themes:{
      state:{ zh:'權力重新集中於最高領導人，「習近平新時代中國特色社會主義思想」寫入黨章與憲法，監察與數位監控擴大。', en:'Power was re-centralised around the top leader; Xi Jinping Thought was written into the Party charter and the constitution, and supervision and digital surveillance expanded.', fr:'Le pouvoir se recentre sur le dirigeant suprême ; la pensée de Xi Jinping entre dans les statuts du Parti et la Constitution, et la surveillance, notamment numérique, s’étend.' },
      faith:{ zh:'推動「宗教中國化」，加強對教會、清真寺與藏傳佛教寺院的管控；傳統文化與儒家被重新強調。', en:'The “sinicisation of religion” tightened control over churches, mosques and Tibetan monasteries, while traditional culture and Confucianism were re-emphasised.', fr:'La « sinisation des religions » renforce le contrôle des églises, mosquées et monastères tibétains, tandis que culture traditionnelle et confucianisme sont remis en avant.' },
      society:{ zh:'高鐵網絡、電子支付與電動車領先全球；但房地產泡沫破裂、青年失業與人口老化成為重大挑戰。', en:'China leads the world in high-speed rail, mobile payments and electric vehicles, but the bursting property bubble, youth unemployment and an ageing population are major challenges.', fr:'La Chine mène le monde en trains à grande vitesse, paiement mobile et voitures électriques, mais l’éclatement de la bulle immobilière, le chômage des jeunes et le vieillissement pèsent lourdement.' },
      culture:{ zh:'網路文學、短影音與國產遊戲蓬勃發展，但審查更加嚴格；「國潮」帶動傳統元素的流行。', en:'Online fiction, short video and home-grown games boom under tighter censorship, while the “guochao” trend makes traditional motifs fashionable.', fr:'Littérature en ligne, vidéos courtes et jeux nationaux prospèrent sous une censure plus stricte, et la vogue « guochao » remet les motifs traditionnels à la mode.' },
      world:{ zh:'中美貿易戰與科技競爭升高，南海與台海情勢緊張；中國在全球南方擴大影響力，與俄羅斯關係密切。', en:'Trade war and technological rivalry with the United States intensified, tensions rose in the South China Sea and the Taiwan Strait, and China expanded its influence in the Global South and drew close to Russia.', fr:'Guerre commerciale et rivalité technologique avec les États-Unis s’intensifient, les tensions montent en mer de Chine méridionale et dans le détroit de Taïwan, et la Chine étend son influence dans le Sud global et se rapproche de la Russie.' },
    }
  },
  ]
},
{
  id:'usa', flag:'flag-us', color:'#34508f',
  name:{ zh:'美國', en:'United States', fr:'États-Unis' },
  intro:{ zh:'美國是一個以理念建立的國家：1776 年的《獨立宣言》宣稱「人人生而平等」，但同一個國家長期容許奴隸制度，並一路向西奪取原住民的土地。從十三個殖民地、南北戰爭、工業化與移民潮，到二十世紀成為超級強國，美國的歷史一直在理想與現實之間拉扯。這裡用九個時期與五條主題線索，閱讀美國的歷史。',
    en:'The United States was founded on an idea: in 1776 the Declaration of Independence proclaimed that “all men are created equal”, yet the same nation long tolerated slavery and seized Indigenous land as it moved west. From thirteen colonies through the Civil War, industrialisation and mass immigration to superpower status in the twentieth century, American history has been a tug of war between ideals and reality. Nine periods and five thematic threads take you through it.',
    fr:'Les États-Unis sont nés d’une idée : en 1776, la Déclaration d’indépendance proclame que « tous les hommes sont créés égaux », mais la même nation tolère longtemps l’esclavage et s’empare des terres autochtones en avançant vers l’ouest. Des treize colonies à la guerre de Sécession, à l’industrialisation et aux grandes vagues d’immigration, puis au statut de superpuissance au XXᵉ siècle, l’histoire américaine oscille entre idéal et réalité. Neuf périodes et cinq fils thématiques la parcourent.' },
  threads:{
    state:{ intro:{ zh:'從殖民地議會與聯邦憲法，到總統權力擴張與聯邦與州之間的拉扯。', en:'From colonial assemblies and the federal Constitution to the growth of presidential power and the tug of war between Washington and the states.', fr:'Des assemblées coloniales et de la Constitution fédérale à l’essor du pouvoir présidentiel et aux tensions entre Washington et les États.' } },
    faith:{ name:{ zh:'宗教與信仰', en:'Religion & Belief', fr:'Religion et croyances' },
      intro:{ zh:'清教徒的「山上之城」、宗教大覺醒、政教分離，以及宗教在政治中的持續影響。', en:'The Puritans’ “city upon a hill”, the Great Awakenings, separation of church and state, and religion’s lasting weight in politics.', fr:'La « cité sur la colline » des puritains, les Grands Réveils, la séparation de l’Église et de l’État, et le poids durable de la religion en politique.' } },
    society:{ intro:{ zh:'奴隸制度與種族問題、移民、工業化與消費社會。', en:'Slavery and race, immigration, industrialisation and the consumer society.', fr:'Esclavage et question raciale, immigration, industrialisation et société de consommation.' } },
    culture:{ intro:{ zh:'從《白鯨記》、爵士樂到好萊塢與網路，美國文化如何影響全世界。', en:'From Moby-Dick and jazz to Hollywood and the internet: how American culture shaped the world.', fr:'De Moby Dick et du jazz à Hollywood et Internet : comment la culture américaine a marqué le monde.' } },
    world:{ name:{ zh:'美國與世界', en:'America & the World', fr:'L’Amérique et le monde' },
      intro:{ zh:'從孤立主義與門羅主義，到兩次世界大戰、冷戰與反恐戰爭。', en:'From isolationism and the Monroe Doctrine to two world wars, the Cold War and the war on terror.', fr:'De l’isolationnisme et de la doctrine Monroe aux deux guerres mondiales, à la guerre froide et à la guerre contre le terrorisme.' } },
  },
  periods:[
  {
    id:'native', icon:'🪶', start:-15000, end:1607,
    name:{ zh:'原住民與歐洲人的到來', en:'Native America and the Arrival of Europeans', fr:'L’Amérique autochtone et l’arrivée des Européens' },
    summary:{ zh:'至少一萬五千年前，人類從亞洲經白令陸橋或沿海岸進入美洲。北美洲發展出多樣的文化：西南部的普韋布洛人建造崖居，密西西比河流域的卡霍基亞在十二世紀是人口上萬的城市，東北部的易洛魁聯盟以聯邦式議會處理部落事務。1492 年哥倫布抵達美洲後，西班牙人進入佛羅里達與西南部，歐洲帶來的天花等疾病讓原住民人口大幅減少。',
      en:'At least fifteen thousand years ago, people came from Asia over the Bering land bridge or along the coast. North America developed diverse cultures: the Ancestral Puebloans built cliff dwellings in the Southwest, Cahokia on the Mississippi was a city of over ten thousand in the twelfth century, and the Iroquois Confederacy in the north-east managed tribal affairs through a federal council. After Columbus reached the Americas in 1492, the Spanish entered Florida and the Southwest, and European diseases such as smallpox devastated Native populations.',
      fr:'Il y a au moins quinze mille ans, des hommes arrivent d’Asie par le pont terrestre de Béring ou le long des côtes. L’Amérique du Nord développe des cultures variées : les Ancestral Puebloans bâtissent des habitations troglodytiques dans le Sud-Ouest, Cahokia, sur le Mississippi, compte plus de dix mille habitants au XIIᵉ siècle, et la Confédération iroquoise gère les affaires des tribus par un conseil fédéral. Après l’arrivée de Colomb en 1492, les Espagnols pénètrent en Floride et dans le Sud-Ouest, et les maladies européennes comme la variole déciment les autochtones.' },
    events:[
      { y:-15000, c:true, zh:'人類從亞洲進入美洲', en:'People reach the Americas from Asia', fr:'Des hommes arrivent d’Asie en Amérique' },
      { y:1050, c:true, zh:'卡霍基亞城達到鼎盛', en:'Cahokia reaches its peak', fr:'Cahokia à son apogée' },
      { y:1492, zh:'哥倫布抵達加勒比海', en:'Columbus reaches the Caribbean', fr:'Colomb atteint les Caraïbes' },
      { y:1565, zh:'西班牙人建立聖奧古斯丁，今美國境內最古老的歐洲人城市', en:'The Spanish found St Augustine, the oldest European city in the present US', fr:'Les Espagnols fondent Saint Augustine, la plus ancienne ville européenne des actuels États-Unis' },
      { y:1585, zh:'英國人在羅阿諾克建立殖民地，後來神祕消失', en:'The English found the Roanoke colony, which mysteriously vanishes', fr:'Les Anglais fondent la colonie de Roanoke, qui disparaît mystérieusement' },
    ],
    themes:{
      state:{ zh:'原住民各族有不同的政治組織：易洛魁聯盟由五個（後來六個）民族組成聯盟議會，影響了部分殖民者對聯邦制度的想像。', en:'Native peoples had varied political forms: the Iroquois Confederacy joined five, later six, nations in a council that shaped some colonists’ ideas of federation.', fr:'Les peuples autochtones ont des formes politiques variées : la Confédération iroquoise réunit cinq, puis six nations dans un conseil qui inspire à certains colons l’idée fédérale.' },
      faith:{ zh:'原住民信仰重視自然與靈性的連結，各族有不同的儀式；西班牙傳教士則在西南部建立傳教站。', en:'Native religions stressed bonds between people, nature and the spirits, with diverse rituals; Spanish missionaries founded missions in the Southwest.', fr:'Les religions autochtones mettent l’accent sur le lien entre humains, nature et esprits ; les missionnaires espagnols fondent des missions dans le Sud-Ouest.' },
      society:{ zh:'玉米、豆類與南瓜「三姊妹」農作支撐了許多社會；大平原上的民族以狩獵野牛為生，馬匹則要到西班牙人引進後才普及。', en:'The “Three Sisters” of maize, beans and squash sustained many societies; Plains peoples hunted bison, and horses spread only after the Spanish brought them.', fr:'Les « trois sœurs », maïs, haricot et courge, nourrissent de nombreuses sociétés ; les peuples des Plaines chassent le bison, et le cheval ne se répand qu’après son introduction par les Espagnols.' },
      culture:{ zh:'各族以口傳故事、圖騰柱、陶器、編織與土丘建築傳承文化，今日美國仍有五百多個聯邦承認的部落。', en:'Peoples passed on culture through oral stories, totem poles, pottery, weaving and earthworks; today the US has more than five hundred federally recognised tribes.', fr:'Récits oraux, mâts totémiques, poterie, tissage et tertres transmettent les cultures ; les États-Unis comptent aujourd’hui plus de cinq cents tribus reconnues par l’État fédéral.' },
      world:{ zh:'哥倫布交換讓美洲的玉米、馬鈴薯傳到世界，歐洲的馬、牛與疾病進入美洲，改變了兩個大陸。', en:'The Columbian Exchange carried maize and potatoes to the world and brought European horses, cattle and diseases to the Americas, transforming both continents.', fr:'L’échange colombien répand maïs et pomme de terre dans le monde et apporte en Amérique chevaux, bétail et maladies d’Europe, transformant les deux continents.' },
    }
  },
  {
    id:'colonial', icon:'⛪', start:1607, end:1763, world:'renaissance_exploration',
    name:{ zh:'英屬殖民地', en:'The British Colonies', fr:'Les colonies britanniques' },
    summary:{ zh:'1607 年英國人在維吉尼亞建立詹姆斯敦，靠菸草出口存活下來；1620 年清教徒搭五月花號抵達普利茅斯，之後麻薩諸塞成為清教徒的「山上之城」。到十八世紀中葉，大西洋沿岸已有十三個殖民地，各有民選議會。南方的種植園大量使用非洲奴隸。英法兩國在北美爭奪殖民地，1754 年爆發法國印第安戰爭，英國獲勝，但也欠下大筆債務。',
      en:'In 1607 the English founded Jamestown in Virginia, which survived by exporting tobacco; in 1620 the Pilgrims arrived at Plymouth on the Mayflower, and Massachusetts became the Puritans’ “city upon a hill”. By the mid-eighteenth century thirteen colonies lined the Atlantic coast, each with an elected assembly, while Southern plantations relied heavily on enslaved Africans. Britain and France fought for North America, and in 1754 the French and Indian War broke out; Britain won but was left deep in debt.',
      fr:'En 1607, les Anglais fondent Jamestown en Virginie, qui survit grâce au tabac ; en 1620, les Pères pèlerins débarquent du Mayflower à Plymouth, et le Massachusetts devient la « cité sur la colline » des puritains. Au milieu du XVIIIᵉ siècle, treize colonies bordent l’Atlantique, chacune avec son assemblée élue, tandis que les plantations du Sud reposent sur les esclaves africains. Britanniques et Français se disputent l’Amérique du Nord ; la guerre de la Conquête éclate en 1754, et la Grande-Bretagne l’emporte, mais lourdement endettée.' },
    events:[
      { y:1607, zh:'詹姆斯敦建立', en:'Jamestown is founded', fr:'Fondation de Jamestown' },
      { y:1619, zh:'維吉尼亞議會首次開會；第一批非洲人被運到維吉尼亞', en:'Virginia’s assembly first meets; the first Africans are brought to Virginia', fr:'Première réunion de l’assemblée de Virginie ; premiers Africains amenés en Virginie' },
      { y:1620, zh:'五月花號抵達普利茅斯', en:'The Mayflower reaches Plymouth', fr:'Le Mayflower arrive à Plymouth' },
      { y:1636, zh:'哈佛學院創立', en:'Harvard College is founded', fr:'Fondation du Harvard College' },
      { y:1664, zh:'英國奪取荷蘭的新阿姆斯特丹，改名紐約', en:'England takes New Amsterdam from the Dutch and renames it New York', fr:'L’Angleterre prend la Nouvelle-Amsterdam aux Hollandais et la rebaptise New York' },
      { y:1692, zh:'塞勒姆女巫審判', en:'The Salem witch trials', fr:'Les procès des sorcières de Salem' },
      { y:1754, zh:'法國印第安戰爭爆發', en:'The French and Indian War begins', fr:'Début de la guerre de la Conquête' },
      { y:1763, zh:'《巴黎條約》，法國失去北美殖民地', en:'Treaty of Paris: France loses its North American empire', fr:'Traité de Paris : la France perd l’Amérique du Nord' },
    ],
    themes:{
      state:{ zh:'各殖民地有總督與民選議會，享有相當程度的自治；英國長期採取「有益的忽視」，少干預殖民地內政。', en:'Each colony had a governor and an elected assembly with substantial self-rule; Britain long practised “salutary neglect”, interfering little in colonial affairs.', fr:'Chaque colonie a un gouverneur et une assemblée élue jouissant d’une large autonomie ; Londres pratique longtemps une « négligence salutaire ».' },
      faith:{ zh:'清教徒、貴格會、天主教徒在不同殖民地落腳；1730 年代的第一次大覺醒運動掀起宗教熱潮。', en:'Puritans, Quakers and Catholics settled in different colonies; the First Great Awakening of the 1730s stirred religious fervour.', fr:'Puritains, quakers et catholiques s’installent dans différentes colonies ; le Premier Grand Réveil des années 1730 suscite une ferveur religieuse.' },
      society:{ zh:'北方以小農、漁業與商業為主，南方以菸草、稻米與靛藍種植園為主；奴隸制度在法律上逐步確立。', en:'The North relied on small farms, fishing and trade, the South on tobacco, rice and indigo plantations; slavery was gradually fixed in law.', fr:'Le Nord vit de petites fermes, de pêche et de commerce, le Sud de plantations de tabac, de riz et d’indigo ; l’esclavage s’inscrit peu à peu dans la loi.' },
      culture:{ zh:'印刷業與報紙發展，富蘭克林的《窮理查年鑑》廣受歡迎，啟蒙思想在殖民地知識分子間流傳。', en:'Printing and newspapers spread, Franklin’s Poor Richard’s Almanack was a hit, and Enlightenment ideas circulated among colonial thinkers.', fr:'L’imprimerie et la presse se développent, l’Almanach du pauvre Richard de Franklin connaît un grand succès, et les Lumières circulent parmi les lettrés coloniaux.' },
      world:{ zh:'殖民地是大西洋三角貿易的一環：糖、菸草、奴隸與製成品在歐洲、非洲與美洲之間流動。', en:'The colonies were part of the Atlantic triangular trade, with sugar, tobacco, enslaved people and manufactured goods moving between Europe, Africa and America.', fr:'Les colonies participent au commerce triangulaire atlantique : sucre, tabac, esclaves et produits manufacturés circulent entre Europe, Afrique et Amérique.' },
    }
  },
  {
    id:'revolution', icon:'🔔', start:1763, end:1801, world:'enlightenment_revolution',
    name:{ zh:'獨立革命與建國', en:'Revolution and Founding', fr:'La Révolution et la fondation' },
    summary:{ zh:'英國為了償還戰債向殖民地課稅，殖民地人民以「無代表，不納稅」抗議。1773 年波士頓茶黨事件後衝突升高，1775 年在列星頓與康科德開火，隔年大陸會議通過《獨立宣言》。在法國援助下，華盛頓率領的大陸軍最終在約克鎮迫使英軍投降。1787 年制憲會議寫下聯邦憲法，華盛頓成為第一任總統，聯邦黨與民主共和黨的對立也隨之出現。',
      en:'To pay its war debts Britain taxed the colonies, which protested “no taxation without representation”. After the Boston Tea Party of 1773 tensions escalated; shots were fired at Lexington and Concord in 1775, and the next year the Continental Congress adopted the Declaration of Independence. With French help, Washington’s Continental Army forced the British to surrender at Yorktown. The 1787 Constitutional Convention wrote the federal Constitution, Washington became the first president, and the rivalry of Federalists and Democratic-Republicans followed.',
      fr:'Pour payer ses dettes de guerre, Londres taxe les colonies, qui protestent : « pas d’imposition sans représentation ». Après la Boston Tea Party de 1773, la tension monte ; on se bat à Lexington et Concord en 1775, et l’année suivante le Congrès continental adopte la Déclaration d’indépendance. Avec l’aide française, l’Armée continentale de Washington contraint les Britanniques à capituler à Yorktown. La convention de 1787 rédige la Constitution fédérale, Washington devient le premier président, et la rivalité des fédéralistes et des républicains-démocrates s’installe.' },
    events:[
      { y:1765, zh:'《印花稅法》引發抗議', en:'The Stamp Act provokes protests', fr:'Le Stamp Act provoque des protestations' },
      { y:1770, zh:'波士頓屠殺', en:'The Boston Massacre', fr:'Le massacre de Boston' },
      { y:1773, zh:'波士頓茶黨事件', en:'The Boston Tea Party', fr:'La Boston Tea Party' },
      { y:1775, zh:'列星頓與康科德之戰', en:'The battles of Lexington and Concord', fr:'Batailles de Lexington et Concord' },
      { y:1776, by:'Thomas Jefferson', zh:'7 月 4 日通過《獨立宣言》', en:'The Declaration of Independence is adopted on 4 July', fr:'Adoption de la Déclaration d’indépendance le 4 juillet' },
      { y:1781, zh:'約克鎮戰役，英軍投降', en:'Yorktown: the British surrender', fr:'Yorktown : capitulation britannique' },
      { y:1787, by:'James Madison', zh:'制憲會議', en:'The Constitutional Convention', fr:'La Convention constitutionnelle' },
      { y:1789, zh:'華盛頓就任第一任總統', en:'Washington becomes the first president', fr:'Washington devient le premier président' },
      { y:1791, zh:'《權利法案》生效', en:'The Bill of Rights takes effect', fr:'Entrée en vigueur de la Déclaration des droits' },
    ],
    themes:{
      state:{ zh:'《邦聯條例》下的中央政府太弱，制憲會議改採三權分立與聯邦制，並以「大妥協」設計參眾兩院。', en:'Government under the Articles of Confederation was too weak, so the Convention adopted separation of powers and federalism, with the Great Compromise creating a Senate and a House.', fr:'Le gouvernement des Articles de la Confédération étant trop faible, la Convention adopte séparation des pouvoirs et fédéralisme, le Grand Compromis créant un Sénat et une Chambre.' },
      faith:{ zh:'憲法第一修正案禁止國會設立國教並保障宗教自由，許多開國元勳是自然神論者。', en:'The First Amendment barred Congress from establishing a religion and guaranteed free exercise; many Founders were deists.', fr:'Le premier amendement interdit au Congrès d’établir une religion et garantit la liberté de culte ; de nombreux fondateurs sont déistes.' },
      society:{ zh:'《獨立宣言》宣稱人人平等，但憲法以「五分之三條款」計算奴隸人口，奴隸制度被保留下來。', en:'The Declaration proclaimed equality, but the Constitution counted enslaved people as three-fifths of a person, preserving slavery.', fr:'La Déclaration proclame l’égalité, mais la Constitution compte les esclaves pour trois cinquièmes de personne, préservant l’esclavage.' },
      culture:{ zh:'潘恩的《常識》與漢彌爾頓、麥迪遜的《聯邦黨人文集》塑造了共和國的政治語言。', en:'Paine’s Common Sense and the Federalist Papers of Hamilton and Madison shaped the political language of the republic.', fr:'Le Sens commun de Paine et les Federalist Papers de Hamilton et Madison façonnent le langage politique de la république.' },
      world:{ zh:'法國的援助是勝利的關鍵，美國革命也鼓舞了法國大革命與拉丁美洲的獨立運動。', en:'French aid was key to victory, and the American Revolution inspired the French Revolution and Latin American independence.', fr:'L’aide française est décisive, et la Révolution américaine inspire la Révolution française et les indépendances latino-américaines.' },
    }
  },
  {
    id:'expansion', icon:'🐂', start:1801, end:1861, world:'industrial',
    name:{ zh:'西進擴張與南北分裂', en:'Westward Expansion and Sectional Crisis', fr:'L’expansion vers l’ouest et la crise sectionnelle' },
    summary:{ zh:'傑佛遜在 1803 年向法國買下路易斯安那，國土倍增；1812 年與英國再戰。傑克森時代擴大白人男性的投票權，卻也以《印第安人遷移法》強迫原住民走上「淚之路」。美墨戰爭後美國取得加州與西南部，「昭昭天命」成為擴張的口號。但新領土是否允許奴隸制度，讓南北衝突不斷升高，1860 年林肯當選後南方各州開始脫離聯邦。',
      en:'In 1803 Jefferson bought Louisiana from France, doubling the country, and war with Britain followed in 1812. The Jacksonian era widened voting rights for white men but forced Native peoples onto the “Trail of Tears” under the Indian Removal Act. The Mexican War brought California and the Southwest, and “Manifest Destiny” became the slogan of expansion. Yet whether new territories would allow slavery set North against South, and after Lincoln’s election in 1860 Southern states began to secede.',
      fr:'En 1803, Jefferson achète la Louisiane à la France, doublant le territoire, puis vient la guerre de 1812 contre la Grande-Bretagne. L’ère jacksonienne élargit le droit de vote des hommes blancs mais impose aux autochtones la « Piste des larmes » avec l’Indian Removal Act. La guerre contre le Mexique apporte la Californie et le Sud-Ouest, et la « Destinée manifeste » devient le mot d’ordre de l’expansion. Mais la question de l’esclavage dans les nouveaux territoires oppose Nord et Sud, et après l’élection de Lincoln en 1860, les États du Sud font sécession.' },
    events:[
      { y:1803, zh:'路易斯安那購地', en:'The Louisiana Purchase', fr:'L’achat de la Louisiane' },
      { y:1812, zh:'1812 年戰爭，英軍隔年焚燒華盛頓', en:'The War of 1812; British troops burn Washington in 1814', fr:'Guerre de 1812 ; les Britanniques incendient Washington en 1814' },
      { y:1823, zh:'門羅主義', en:'The Monroe Doctrine', fr:'La doctrine Monroe' },
      { y:1830, zh:'《印第安人遷移法》', en:'The Indian Removal Act', fr:'L’Indian Removal Act' },
      { y:1838, zh:'切羅基人的淚之路', en:'The Cherokee Trail of Tears', fr:'La Piste des larmes des Cherokees' },
      { y:1848, zh:'美墨戰爭結束，取得加州；加州淘金熱開始', en:'The Mexican War ends with California ceded; the Gold Rush begins', fr:'Fin de la guerre contre le Mexique et cession de la Californie ; début de la ruée vers l’or' },
      { y:1857, zh:'最高法院「德雷德·史考特案」判決', en:'The Dred Scott decision', fr:'L’arrêt Dred Scott' },
      { y:1860, zh:'林肯當選；南卡羅來納脫離聯邦', en:'Lincoln is elected; South Carolina secedes', fr:'Élection de Lincoln ; la Caroline du Sud fait sécession' },
    ],
    themes:{
      state:{ zh:'最高法院在「馬伯利訴麥迪遜案」確立司法審查權；州權與聯邦權的爭論越來越激烈。', en:'In Marbury v. Madison the Supreme Court established judicial review, and the struggle between states’ rights and federal power grew fiercer.', fr:'Avec Marbury v. Madison, la Cour suprême établit le contrôle de constitutionnalité, et la querelle entre droits des États et pouvoir fédéral s’envenime.' },
      faith:{ zh:'第二次大覺醒帶動禁酒、廢奴與教育改革運動；摩門教在這個時期創立並遷往猶他。', en:'The Second Great Awakening fed temperance, abolitionist and educational reform movements; the Mormon church was founded and moved to Utah.', fr:'Le Second Grand Réveil nourrit les mouvements de tempérance, d’abolition et de réforme scolaire ; l’Église mormone naît et part pour l’Utah.' },
      society:{ zh:'軋棉機讓棉花種植園與奴隸人口大增；北方則出現紡織工廠、運河與鐵路，愛爾蘭與德國移民大量湧入。', en:'The cotton gin made cotton plantations and the enslaved population soar, while the North built textile mills, canals and railways and absorbed many Irish and German immigrants.', fr:'L’égreneuse à coton fait exploser les plantations et la population esclave, tandis que le Nord construit filatures, canaux et chemins de fer et accueille Irlandais et Allemands.' },
      culture:{ zh:'愛默生、梭羅的超驗主義，梅爾維爾的《白鯨記》，以及《湯姆叔叔的小屋》激起北方的廢奴情緒。', en:'The Transcendentalism of Emerson and Thoreau, Melville’s Moby-Dick, and Uncle Tom’s Cabin, which stirred abolitionist feeling in the North.', fr:'Le transcendantalisme d’Emerson et Thoreau, Moby Dick de Melville et La Case de l’oncle Tom, qui enflamme l’abolitionnisme au Nord.' },
      world:{ zh:'門羅主義宣告歐洲不得干涉美洲；1853 年培里艦隊打開日本門戶。', en:'The Monroe Doctrine warned Europe off the Americas, and in 1853 Perry’s squadron forced Japan open.', fr:'La doctrine Monroe tient l’Europe à l’écart des Amériques, et en 1853 l’escadre de Perry force l’ouverture du Japon.' },
    }
  },
  {
    id:'civilwar', icon:'⚔️', start:1861, end:1877, world:'industrial',
    name:{ zh:'南北戰爭與重建', en:'Civil War and Reconstruction', fr:'La guerre de Sécession et la Reconstruction' },
    summary:{ zh:'1861 年南方邦聯砲擊桑特堡，內戰爆發。林肯在 1863 年發布《解放奴隸宣言》，同年聯邦軍在蓋茨堡獲勝。1865 年南軍投降，林肯幾天後遇刺。約六十萬到七十五萬人死於戰爭。戰後的重建時期通過第十三、十四、十五修正案，廢除奴隸制並賦予黑人公民權與投票權，但 1877 年聯邦軍撤出南方後，南方白人以種族隔離法與暴力剝奪了黑人的權利。',
      en:'In 1861 the Confederacy fired on Fort Sumter and civil war began. Lincoln issued the Emancipation Proclamation in 1863, the year of the Union victory at Gettysburg. The South surrendered in 1865 and Lincoln was assassinated days later; some 600,000 to 750,000 died. Reconstruction passed the Thirteenth, Fourteenth and Fifteenth Amendments, abolishing slavery and giving Black Americans citizenship and the vote, but after federal troops left the South in 1877, white Southerners stripped those rights away through segregation laws and violence.',
      fr:'En 1861, la Confédération bombarde Fort Sumter : c’est la guerre civile. Lincoln proclame l’émancipation en 1863, l’année de la victoire nordiste de Gettysburg. Le Sud capitule en 1865, et Lincoln est assassiné quelques jours plus tard ; la guerre fait de 600 000 à 750 000 morts. La Reconstruction adopte les 13ᵉ, 14ᵉ et 15ᵉ amendements, abolissant l’esclavage et accordant citoyenneté et droit de vote aux Noirs, mais après le départ des troupes fédérales en 1877, les Blancs du Sud les en privent par la ségrégation et la violence.' },
    events:[
      { y:1861, zh:'桑特堡之戰，內戰爆發', en:'Fort Sumter: the war begins', fr:'Fort Sumter : début de la guerre' },
      { y:1863, zh:'《解放奴隸宣言》；蓋茨堡戰役與蓋茨堡演說', en:'Emancipation Proclamation; Gettysburg and the Gettysburg Address', fr:'Proclamation d’émancipation ; Gettysburg et son discours' },
      { y:1865, by:'Abraham Lincoln', zh:'南軍投降；林肯遇刺；第十三修正案廢除奴隸制', en:'Confederate surrender; Lincoln assassinated; the Thirteenth Amendment abolishes slavery', fr:'Capitulation sudiste ; assassinat de Lincoln ; le 13ᵉ amendement abolit l’esclavage' },
      { y:1868, zh:'第十四修正案；詹森總統彈劾案', en:'The Fourteenth Amendment; President Johnson is impeached', fr:'Le 14ᵉ amendement ; mise en accusation du président Johnson' },
      { y:1869, zh:'橫貫大陸鐵路完工', en:'The transcontinental railroad is completed', fr:'Achèvement du chemin de fer transcontinental' },
      { y:1877, zh:'1877 年妥協，重建結束', en:'The Compromise of 1877 ends Reconstruction', fr:'Le compromis de 1877 met fin à la Reconstruction' },
    ],
    themes:{
      state:{ zh:'戰爭確立聯邦不可分裂，聯邦政府的權力大幅擴張，第十四修正案的平等保護條款成為日後民權訴訟的基礎。', en:'The war settled that the Union was indivisible and greatly enlarged federal power; the Fourteenth Amendment’s equal protection clause became the basis of later civil rights cases.', fr:'La guerre établit l’indivisibilité de l’Union et accroît fortement le pouvoir fédéral ; la clause d’égale protection du 14ᵉ amendement fonde les futurs procès pour les droits civiques.' },
      faith:{ zh:'南北教會都用聖經為自己的立場辯護；黑人教會在戰後成為社區與政治組織的核心。', en:'Churches North and South used the Bible to justify their causes; after the war Black churches became the heart of community and political life.', fr:'Églises du Nord et du Sud invoquent la Bible pour justifier leur cause ; après la guerre, les Églises noires deviennent le cœur de la vie communautaire et politique.' },
      society:{ zh:'約四百萬奴隸獲得自由，但大多成為佃農，被困在債務之中；三K黨在南方以恐怖手段打壓黑人。', en:'About four million enslaved people were freed, but most became sharecroppers trapped in debt, while the Ku Klux Klan terrorised Black Southerners.', fr:'Environ quatre millions d’esclaves sont libérés, mais la plupart deviennent métayers endettés, tandis que le Ku Klux Klan terrorise les Noirs du Sud.' },
      culture:{ zh:'戰地攝影首次讓大眾看到戰爭的真實面貌；林肯的蓋茨堡演說成為美國最著名的演說之一。', en:'War photography showed the public the reality of battle for the first time, and the Gettysburg Address became one of the most famous speeches in American history.', fr:'La photographie de guerre montre pour la première fois au public la réalité des combats, et le discours de Gettysburg devient l’un des plus célèbres de l’histoire américaine.' },
      world:{ zh:'英法一度考慮承認南方邦聯，但解放奴隸宣言讓歐洲輿論轉向北方；1867 年美國向俄國買下阿拉斯加。', en:'Britain and France considered recognising the Confederacy, but emancipation swung European opinion to the North; in 1867 the US bought Alaska from Russia.', fr:'Londres et Paris envisagent de reconnaître la Confédération, mais l’émancipation retourne l’opinion européenne en faveur du Nord ; en 1867, les États-Unis achètent l’Alaska à la Russie.' },
    }
  },
  {
    id:'gilded', icon:'🏭', start:1877, end:1917, world:'industrial',
    name:{ zh:'鍍金時代與進步時代', en:'The Gilded Age and the Progressive Era', fr:'L’Âge doré et l’ère progressiste' },
    summary:{ zh:'鐵路、鋼鐵與石油讓美國在十九世紀末成為世界最大的工業國，卡內基、洛克斐勒等大亨累積巨大財富，數千萬移民從歐洲湧入。貧富懸殊與政治腐敗引發勞工運動與民粹運動，二十世紀初的進步主義者推動反托拉斯法、食品安全與婦女投票權。對外，美國在美西戰爭中取得菲律賓、波多黎各與關島，開始成為海外強權。',
      en:'Railways, steel and oil made the United States the world’s largest industrial economy by the end of the nineteenth century; tycoons such as Carnegie and Rockefeller amassed vast fortunes, and tens of millions of immigrants arrived from Europe. Inequality and corruption fuelled labour and Populist movements, and early twentieth-century Progressives pushed antitrust laws, food safety and votes for women. Abroad, the Spanish–American War brought the Philippines, Puerto Rico and Guam, and the US became an overseas power.',
      fr:'Chemins de fer, acier et pétrole font des États-Unis la première puissance industrielle du monde à la fin du XIXᵉ siècle ; des magnats comme Carnegie et Rockefeller accumulent d’immenses fortunes, et des dizaines de millions d’immigrants arrivent d’Europe. Inégalités et corruption nourrissent les mouvements ouvriers et populistes, et les progressistes du début du XXᵉ siècle imposent lois antitrust, sécurité alimentaire et vote des femmes. À l’extérieur, la guerre hispano-américaine apporte les Philippines, Porto Rico et Guam : les États-Unis deviennent une puissance outre-mer.' },
    events:[
      { y:1882, zh:'《排華法案》', en:'The Chinese Exclusion Act', fr:'Le Chinese Exclusion Act' },
      { y:1886, zh:'自由女神像落成；芝加哥乾草市場事件', en:'The Statue of Liberty is dedicated; the Haymarket affair in Chicago', fr:'Inauguration de la statue de la Liberté ; affaire de Haymarket à Chicago' },
      { y:1890, zh:'傷膝河大屠殺；《謝爾曼反托拉斯法》', en:'Wounded Knee massacre; the Sherman Antitrust Act', fr:'Massacre de Wounded Knee ; loi antitrust Sherman' },
      { y:1892, zh:'艾利斯島移民站啟用', en:'Ellis Island immigration station opens', fr:'Ouverture de la station d’immigration d’Ellis Island' },
      { y:1896, zh:'「普萊西訴弗格森案」確立「隔離但平等」', en:'Plessy v. Ferguson upholds “separate but equal”', fr:'Plessy v. Ferguson consacre « séparés mais égaux »' },
      { y:1898, zh:'美西戰爭；併吞夏威夷', en:'The Spanish–American War; Hawaii is annexed', fr:'Guerre hispano-américaine ; annexion d’Hawaï' },
      { y:1903, zh:'萊特兄弟首次動力飛行', en:'The Wright brothers’ first powered flight', fr:'Premier vol motorisé des frères Wright' },
      { y:1908, zh:'福特 T 型車上市', en:'The Ford Model T goes on sale', fr:'Lancement de la Ford T' },
      { y:1914, zh:'巴拿馬運河通航', en:'The Panama Canal opens', fr:'Ouverture du canal de Panama' },
    ],
    themes:{
      state:{ zh:'兩黨政治被大企業與政治機器操控；進步時代通過所得稅、參議員直選與禁酒等修憲。', en:'Big business and urban political machines dominated both parties; the Progressive Era brought amendments for an income tax, direct election of senators and Prohibition.', fr:'Grandes entreprises et machines politiques dominent les deux partis ; l’ère progressiste adopte des amendements sur l’impôt sur le revenu, l’élection directe des sénateurs et la prohibition.' },
      faith:{ zh:'新移民帶來大量天主教徒與猶太教徒；「社會福音」運動主張以信仰改善社會問題。', en:'New immigrants brought large numbers of Catholics and Jews, and the Social Gospel movement sought to apply faith to social problems.', fr:'Les nouveaux immigrants amènent de nombreux catholiques et juifs, et le Social Gospel veut appliquer la foi aux problèmes sociaux.' },
      society:{ zh:'城市快速成長，貧民窟、童工與工廠災害嚴重；西部的邊疆在 1890 年宣告消失，平原原住民被迫進入保留區。', en:'Cities grew fast, with slums, child labour and factory disasters; the frontier was declared closed in 1890, and Plains peoples were confined to reservations.', fr:'Les villes grandissent vite, avec taudis, travail des enfants et catastrophes industrielles ; la frontière est déclarée close en 1890, et les peuples des Plaines sont confinés dans des réserves.' },
      culture:{ zh:'馬克·吐溫諷刺鍍金時代，愛迪生發明電燈與留聲機，摩天大樓在芝加哥與紐約出現，爵士樂在紐奧良萌芽。', en:'Mark Twain satirised the Gilded Age, Edison invented the electric light and the phonograph, skyscrapers rose in Chicago and New York, and jazz was born in New Orleans.', fr:'Mark Twain raille l’Âge doré, Edison invente l’ampoule et le phonographe, les gratte-ciel s’élèvent à Chicago et New York, et le jazz naît à La Nouvelle-Orléans.' },
      world:{ zh:'老羅斯福以「大棒外交」介入加勒比海，美國提出對華「門戶開放」政策，並興建巴拿馬運河。', en:'Theodore Roosevelt’s “big stick” diplomacy intervened in the Caribbean, the US proclaimed an “Open Door” in China and built the Panama Canal.', fr:'La diplomatie du « gros bâton » de Theodore Roosevelt intervient dans les Caraïbes, les États-Unis proclament la « porte ouverte » en Chine et construisent le canal de Panama.' },
    }
  },
  {
    id:'wars', icon:'🎖️', start:1917, end:1945, world:'worldwar',
    name:{ zh:'兩次大戰與大蕭條', en:'World Wars and the Great Depression', fr:'Guerres mondiales et Grande Dépression' },
    summary:{ zh:'1917 年美國參加第一次世界大戰，戰後威爾遜提出國際聯盟，參議院卻拒絕加入。1920 年代經濟繁榮、爵士樂與禁酒並存，婦女取得投票權。1929 年股市崩盤引發大蕭條，失業率高達四分之一，小羅斯福以「新政」擴大政府角色。1941 年日本偷襲珍珠港，美國參加第二次世界大戰，以工業實力成為「民主的兵工廠」，最後在 1945 年對日本投下兩顆原子彈。',
      en:'The US entered the First World War in 1917; afterwards Wilson proposed the League of Nations, but the Senate refused to join. The 1920s combined prosperity, jazz and Prohibition, and women won the vote. The 1929 crash brought the Great Depression, with unemployment reaching a quarter of the workforce, and Franklin Roosevelt’s New Deal expanded the role of government. After Japan attacked Pearl Harbor in 1941, the US entered the Second World War as the “arsenal of democracy” and in 1945 dropped two atomic bombs on Japan.',
      fr:'Les États-Unis entrent dans la Première Guerre mondiale en 1917 ; Wilson propose ensuite la Société des Nations, mais le Sénat refuse d’y adhérer. Les années 1920 mêlent prospérité, jazz et prohibition, et les femmes obtiennent le droit de vote. Le krach de 1929 ouvre la Grande Dépression, avec un quart de chômeurs, et le New Deal de Franklin Roosevelt élargit le rôle de l’État. Après l’attaque japonaise de Pearl Harbor en 1941, les États-Unis entrent dans la Seconde Guerre mondiale comme « arsenal de la démocratie » et larguent en 1945 deux bombes atomiques sur le Japon.' },
    events:[
      { y:1917, zh:'美國對德宣戰', en:'The US declares war on Germany', fr:'Les États-Unis déclarent la guerre à l’Allemagne' },
      { y:1920, zh:'第十九修正案賦予婦女投票權；禁酒令生效', en:'The Nineteenth Amendment gives women the vote; Prohibition takes effect', fr:'Le 19ᵉ amendement donne le vote aux femmes ; la prohibition entre en vigueur' },
      { y:1929, zh:'華爾街股市崩盤', en:'The Wall Street Crash', fr:'Le krach de Wall Street' },
      { y:1933, zh:'小羅斯福推行新政；禁酒令廢除', en:'Roosevelt launches the New Deal; Prohibition is repealed', fr:'Roosevelt lance le New Deal ; abrogation de la prohibition' },
      { y:1935, zh:'《社會安全法》', en:'The Social Security Act', fr:'Le Social Security Act' },
      { y:1941, zh:'珍珠港事件，美國參戰', en:'Pearl Harbor: the US enters the war', fr:'Pearl Harbor : les États-Unis entrent en guerre' },
      { y:1942, zh:'日裔美國人被強制拘禁', en:'Japanese Americans are forcibly interned', fr:'Internement forcé des Américains d’origine japonaise' },
      { y:1944, zh:'諾曼第登陸', en:'The D-Day landings in Normandy', fr:'Le débarquement de Normandie' },
      { y:1945, zh:'廣島與長崎原子彈；二戰結束；聯合國成立', en:'Hiroshima and Nagasaki; the war ends; the United Nations is founded', fr:'Hiroshima et Nagasaki ; fin de la guerre ; création de l’ONU' },
    ],
    themes:{
      state:{ zh:'新政建立社會安全、勞工保護與金融監管，聯邦政府的角色從此大幅擴大；小羅斯福連任四屆。', en:'The New Deal created Social Security, labour protections and financial regulation, permanently enlarging the federal government; Roosevelt won four terms.', fr:'Le New Deal crée la sécurité sociale, la protection du travail et la régulation financière, élargissant durablement l’État fédéral ; Roosevelt est élu quatre fois.' },
      faith:{ zh:'基要主義與現代主義對立，1925 年的「猴子審判」爭論學校能否教授演化論。', en:'Fundamentalists clashed with modernists, and the 1925 “Monkey Trial” fought over teaching evolution in schools.', fr:'Fondamentalistes et modernistes s’opposent, et le « procès du singe » de 1925 porte sur l’enseignement de l’évolution à l’école.' },
      society:{ zh:'黑人「大遷徙」從南方移往北方城市；沙塵暴讓大平原的農民流離失所；戰時婦女大量投入工廠。', en:'The Great Migration took Black Southerners to Northern cities, the Dust Bowl uprooted Plains farmers, and women poured into wartime factories.', fr:'La Grande Migration mène les Noirs du Sud vers les villes du Nord, le Dust Bowl déracine les fermiers des Plaines, et les femmes affluent dans les usines de guerre.' },
      culture:{ zh:'哈林文藝復興、爵士時代與費茲傑羅的《大亨小傳》；好萊塢電影與廣播成為大眾娛樂。', en:'The Harlem Renaissance, the Jazz Age and Fitzgerald’s The Great Gatsby; Hollywood films and radio became mass entertainment.', fr:'La Renaissance de Harlem, l’âge du jazz et Gatsby le Magnifique de Fitzgerald ; cinéma hollywoodien et radio deviennent des divertissements de masse.' },
      world:{ zh:'一戰後回到孤立主義，二戰後成為世界兩大強權之一，主導建立聯合國與布列頓森林體系。', en:'Isolationist after the First World War, the US emerged from the Second as one of two superpowers, leading the creation of the UN and the Bretton Woods system.', fr:'Isolationnistes après 1918, les États-Unis sortent de la Seconde Guerre mondiale comme l’une des deux superpuissances et mènent la création de l’ONU et du système de Bretton Woods.' },
    }
  },
  {
    id:'coldwar', icon:'🚀', start:1945, end:1991, world:'coldwar',
    name:{ zh:'冷戰與民權運動', en:'Cold War and Civil Rights', fr:'Guerre froide et droits civiques' },
    summary:{ zh:'二戰後美國與蘇聯展開冷戰：馬歇爾計畫援助西歐、成立北約、參加韓戰與越戰，國內則有麥卡錫主義的反共清查。戰後經濟繁榮造就郊區化的中產階級。1954 年最高法院判決學校種族隔離違憲，金恩博士領導的民權運動促成 1964 年《民權法》與 1965 年《投票權法》。越戰、水門案與石油危機讓社會陷入分裂與不信任；雷根時代重振保守主義，1991 年蘇聯解體，冷戰結束。',
      en:'After 1945 the US and the Soviet Union waged the Cold War: the Marshall Plan for Western Europe, NATO, the Korean and Vietnam Wars, and at home McCarthyite anti-communist purges. Post-war prosperity built a suburban middle class. In 1954 the Supreme Court struck down school segregation, and the civil rights movement led by Martin Luther King Jr. won the Civil Rights Act of 1964 and the Voting Rights Act of 1965. Vietnam, Watergate and the oil shocks left a divided and distrustful society; the Reagan years revived conservatism, and the Soviet Union collapsed in 1991, ending the Cold War.',
      fr:'Après 1945, les États-Unis et l’URSS se livrent à la guerre froide : plan Marshall pour l’Europe occidentale, OTAN, guerres de Corée et du Vietnam, et à l’intérieur la chasse aux communistes du maccarthysme. La prospérité d’après-guerre crée une classe moyenne des banlieues. En 1954, la Cour suprême déclare la ségrégation scolaire inconstitutionnelle, et le mouvement des droits civiques mené par Martin Luther King obtient le Civil Rights Act de 1964 et le Voting Rights Act de 1965. Vietnam, Watergate et chocs pétroliers laissent une société divisée et méfiante ; les années Reagan relancent le conservatisme, et l’URSS s’effondre en 1991, mettant fin à la guerre froide.' },
    events:[
      { y:1947, zh:'杜魯門主義；馬歇爾計畫', en:'The Truman Doctrine; the Marshall Plan', fr:'Doctrine Truman ; plan Marshall' },
      { y:1950, zh:'韓戰爆發；麥卡錫主義', en:'The Korean War; McCarthyism', fr:'Guerre de Corée ; maccarthysme' },
      { y:1954, zh:'「布朗訴教育局案」判決學校隔離違憲', en:'Brown v. Board of Education outlaws school segregation', fr:'Brown v. Board of Education interdit la ségrégation scolaire' },
      { y:1955, by:'Martin Luther King Jr.', zh:'蒙哥馬利公車抵制運動', en:'The Montgomery bus boycott', fr:'Le boycott des bus de Montgomery' },
      { y:1962, zh:'古巴飛彈危機', en:'The Cuban Missile Crisis', fr:'La crise des missiles de Cuba' },
      { y:1963, by:'John F. Kennedy', zh:'華盛頓大遊行與「我有一個夢」；甘迺迪遇刺', en:'The March on Washington and “I Have a Dream”; Kennedy is assassinated', fr:'La marche sur Washington et « I Have a Dream » ; assassinat de Kennedy' },
      { y:1964, zh:'《民權法》', en:'The Civil Rights Act', fr:'Le Civil Rights Act' },
      { y:1968, by:'Martin Luther King Jr.', zh:'金恩博士與羅伯特·甘迺迪遇刺', en:'Martin Luther King Jr. and Robert Kennedy are assassinated', fr:'Assassinats de Martin Luther King et Robert Kennedy' },
      { y:1969, zh:'阿波羅 11 號登月', en:'Apollo 11 lands on the Moon', fr:'Apollo 11 se pose sur la Lune' },
      { y:1974, by:'Richard Nixon', zh:'尼克森因水門案辭職', en:'Nixon resigns over Watergate', fr:'Nixon démissionne après le Watergate' },
      { y:1975, zh:'西貢陷落，越戰結束', en:'Saigon falls: the Vietnam War ends', fr:'Chute de Saïgon : fin de la guerre du Vietnam' },
      { y:1989, zh:'柏林圍牆倒塌', en:'The Berlin Wall falls', fr:'Chute du mur de Berlin' },
      { y:1991, zh:'波斯灣戰爭；蘇聯解體', en:'The Gulf War; the Soviet Union dissolves', fr:'Guerre du Golfe ; dissolution de l’URSS' },
    ],
    themes:{
      state:{ zh:'詹森的「大社會」計畫推出聯邦醫療保險與反貧窮政策；水門案後國會加強對總統權力的監督。', en:'Johnson’s Great Society created Medicare and anti-poverty programmes; after Watergate, Congress tightened its oversight of presidential power.', fr:'La Grande Société de Johnson crée Medicare et des programmes contre la pauvreté ; après le Watergate, le Congrès renforce son contrôle du pouvoir présidentiel.' },
      faith:{ zh:'黑人教會是民權運動的核心；1970 年代後福音派基督徒成為共和黨的重要支持力量。', en:'Black churches were the backbone of the civil rights movement; from the 1970s evangelical Christians became a key Republican constituency.', fr:'Les Églises noires sont l’épine dorsale du mouvement des droits civiques ; à partir des années 1970, les évangéliques deviennent un pilier du Parti républicain.' },
      society:{ zh:'嬰兒潮、州際公路與郊區住宅改變了生活方式；女權、反戰、同志與環保運動在 1960 年代後興起。', en:'The baby boom, interstate highways and suburban housing changed how people lived; feminist, anti-war, gay rights and environmental movements rose from the 1960s.', fr:'Baby-boom, autoroutes inter-États et pavillons de banlieue changent les modes de vie ; féminisme, pacifisme, mouvement gay et écologie s’affirment à partir des années 1960.' },
      culture:{ zh:'電視普及，搖滾樂從貓王到披頭四入侵，好萊塢與流行文化席捲全球；矽谷在 1970 年代興起個人電腦。', en:'Television spread, rock’n’roll ran from Elvis to the British Invasion, Hollywood and pop culture swept the globe, and Silicon Valley launched the personal computer in the 1970s.', fr:'La télévision se répand, le rock va d’Elvis à l’invasion britannique, Hollywood et la culture pop conquièrent le monde, et la Silicon Valley lance l’ordinateur personnel dans les années 1970.' },
      world:{ zh:'圍堵共產主義的政策讓美國捲入韓戰與越戰；尼克森訪華與美蘇緩和，最後雷根與戈巴契夫談判裁軍。', en:'Containment drew the US into Korea and Vietnam; Nixon’s opening to China and détente followed, and finally Reagan and Gorbachev negotiated disarmament.', fr:'L’endiguement entraîne les États-Unis en Corée et au Vietnam ; viennent l’ouverture de Nixon à la Chine et la détente, puis les négociations de désarmement entre Reagan et Gorbatchev.' },
    }
  },
  {
    id:'contemporary', icon:'🗽', start:1991, end:2026, world:'contemporary',
    name:{ zh:'冷戰之後', en:'After the Cold War', fr:'Après la guerre froide' },
    summary:{ zh:'冷戰結束後美國成為唯一的超級強國，1990 年代網路經濟帶來繁榮。2001 年九一一恐怖攻擊後，美國發動阿富汗與伊拉克戰爭。2008 年金融海嘯重創經濟，同年歐巴馬成為第一位黑人總統。政治在二十一世紀日益兩極化：川普在 2016 年當選，2021 年支持者衝進國會大廈；新冠疫情造成上百萬人死亡。2024 年川普再度當選，2025 年開始第二個任期。',
      en:'After the Cold War the US was the sole superpower, and the internet economy brought boom times in the 1990s. After the terrorist attacks of 11 September 2001 it went to war in Afghanistan and Iraq. The 2008 financial crisis hit the economy hard, and that same year Barack Obama became the first Black president. Politics grew ever more polarised: Donald Trump won in 2016, his supporters stormed the Capitol in 2021, and Covid-19 killed more than a million Americans. Trump won again in 2024 and began a second term in 2025.',
      fr:'Après la guerre froide, les États-Unis sont la seule superpuissance, et l’économie d’Internet apporte la prospérité des années 1990. Après les attentats du 11 septembre 2001, ils entrent en guerre en Afghanistan et en Irak. La crise financière de 2008 frappe durement l’économie, et la même année Barack Obama devient le premier président noir. La vie politique se polarise : Donald Trump est élu en 2016, ses partisans envahissent le Capitole en 2021, et le Covid-19 fait plus d’un million de morts. Trump est réélu en 2024 et entame un second mandat en 2025.' },
    events:[
      { y:1994, zh:'北美自由貿易協定生效', en:'NAFTA takes effect', fr:'Entrée en vigueur de l’ALENA' },
      { y:1998, zh:'柯林頓遭眾議院彈劾', en:'Clinton is impeached by the House', fr:'Clinton mis en accusation par la Chambre' },
      { y:2001, zh:'九一一恐怖攻擊；阿富汗戰爭', en:'The 9/11 attacks; the war in Afghanistan', fr:'Attentats du 11 septembre ; guerre d’Afghanistan' },
      { y:2003, zh:'伊拉克戰爭', en:'The Iraq War', fr:'La guerre d’Irak' },
      { y:2005, zh:'卡崔娜颶風重創紐奧良', en:'Hurricane Katrina devastates New Orleans', fr:'L’ouragan Katrina dévaste La Nouvelle-Orléans' },
      { y:2008, zh:'金融海嘯；歐巴馬當選', en:'The financial crisis; Obama is elected', fr:'Crise financière ; élection d’Obama' },
      { y:2015, zh:'最高法院承認同性婚姻', en:'The Supreme Court recognises same-sex marriage', fr:'La Cour suprême reconnaît le mariage homosexuel' },
      { y:2016, zh:'川普當選', en:'Trump is elected', fr:'Élection de Trump' },
      { y:2020, zh:'新冠疫情；佛洛伊德之死引發全國抗議', en:'Covid-19; George Floyd’s murder sparks nationwide protests', fr:'Covid-19 ; la mort de George Floyd provoque des manifestations nationales' },
      { y:2021, by:'Donald Trump', zh:'1 月 6 日國會大廈遭衝擊；撤出阿富汗', en:'The 6 January storming of the Capitol; withdrawal from Afghanistan', fr:'Assaut du Capitole le 6 janvier ; retrait d’Afghanistan' },
      { y:2022, zh:'最高法院推翻「羅訴韋德案」', en:'The Supreme Court overturns Roe v. Wade', fr:'La Cour suprême annule Roe v. Wade' },
      { y:2025, zh:'川普第二任期開始，大幅提高關稅', en:'Trump’s second term begins with sweeping tariffs', fr:'Début du second mandat de Trump, avec de vastes droits de douane' },
    ],
    themes:{
      state:{ zh:'兩黨極化加劇，國會常陷入僵局，總統越來越依賴行政命令；最高法院在墮胎、槍枝與總統權力等議題上作出重大判決。', en:'Polarisation deepened, Congress was often gridlocked and presidents relied more on executive orders; the Supreme Court issued landmark rulings on abortion, guns and presidential power.', fr:'La polarisation s’aggrave, le Congrès est souvent bloqué et les présidents gouvernent par décrets ; la Cour suprême rend des arrêts majeurs sur l’avortement, les armes et les pouvoirs présidentiels.' },
      faith:{ zh:'無宗教信仰者比例快速上升，同時福音派在政治上的影響力仍然很大。', en:'The share of Americans with no religion rose fast, while evangelicals kept great political influence.', fr:'La part des Américains sans religion augmente vite, tandis que les évangéliques gardent une grande influence politique.' },
      society:{ zh:'科技巨頭崛起，製造業外移，貧富差距擴大；移民、槍枝暴力與鴉片類藥物危機是長期爭議。', en:'Tech giants rose, manufacturing moved abroad and inequality widened; immigration, gun violence and the opioid crisis remain fierce controversies.', fr:'Les géants de la tech s’imposent, l’industrie se délocalise et les inégalités se creusent ; immigration, violence armée et crise des opioïdes restent des sujets brûlants.' },
      culture:{ zh:'網路、智慧型手機與社群媒體改變了人們獲取資訊的方式，串流平台與 AI 重塑娛樂與工作。', en:'The internet, smartphones and social media changed how people get information, and streaming and AI are reshaping entertainment and work.', fr:'Internet, smartphones et réseaux sociaux transforment l’accès à l’information, et le streaming et l’IA redéfinissent loisirs et travail.' },
      world:{ zh:'從單極霸權到反恐戰爭，再到與中國的戰略競爭；美國對盟友、貿易與烏克蘭戰爭的立場在不同政府間大幅擺盪。', en:'From unipolar dominance to the war on terror and strategic rivalry with China, US positions on allies, trade and the war in Ukraine have swung sharply between administrations.', fr:'De l’hégémonie unipolaire à la guerre contre le terrorisme puis à la rivalité stratégique avec la Chine, les positions américaines sur les alliés, le commerce et la guerre en Ukraine varient fortement d’une administration à l’autre.' },
    }
  },
  ]
},
{
  id:'japan', flag:'flag-jp', color:'#c0392b',
  name:{ zh:'日本', en:'Japan', fr:'Japon' },
  intro:{ zh:'日本位在歐亞大陸東側的島嶼上，一方面不斷吸收來自中國、朝鮮半島與西方的文化，一方面又把它們改造成獨特的樣貌。天皇家族延續至今，但實際掌權者在貴族、武士、軍人與政黨之間幾度更替。從繩文土器、平安王朝的物語、武士的幕府、江戶的鎖國，到明治維新後的急速現代化、戰爭的毀滅與戰後的經濟奇蹟，這裡用十二個時期與五條主題線索，閱讀日本的歷史。',
    en:'Japan lies on islands off the eastern edge of Eurasia, constantly absorbing culture from China, Korea and the West while reshaping it into something its own. The imperial house has endured to this day, but real power passed between aristocrats, warriors, soldiers and parties. From Jōmon pottery, Heian court tales, warrior shogunates and Edo seclusion to the rapid modernisation after the Meiji Restoration, the devastation of war and the post-war economic miracle, twelve periods and five thematic threads take you through its history.',
    fr:'Le Japon, archipel au large de l’Eurasie orientale, n’a cessé d’absorber la culture de la Chine, de la Corée et de l’Occident tout en la transformant à sa manière. La maison impériale perdure jusqu’à aujourd’hui, mais le pouvoir réel passe tour à tour aux aristocrates, aux guerriers, aux militaires et aux partis. Des poteries Jōmon, des récits de la cour de Heian, des shogunats guerriers et de la fermeture d’Edo à la modernisation fulgurante de l’ère Meiji, à la catastrophe de la guerre et au miracle économique d’après-guerre, douze périodes et cinq fils thématiques parcourent son histoire.' },
  threads:{
    state:{ intro:{ zh:'從大和王權、律令國家與攝關政治，到武士的幕府、明治的天皇制國家與戰後的象徵天皇制。', en:'From the Yamato kingship, the ritsuryō state and regents’ rule to warrior shogunates, the Meiji imperial state and the post-war symbolic monarchy.', fr:'De la royauté de Yamato, de l’État des codes et du gouvernement des régents aux shogunats guerriers, à l’État impérial de Meiji et à la monarchie symbolique d’après-guerre.' } },
    faith:{ name:{ zh:'神道與佛教', en:'Shinto & Buddhism', fr:'Shintō et bouddhisme' },
      intro:{ zh:'本土的神道與外來的佛教長期融合，「神佛習合」直到明治時代才被強制分離。', en:'Native Shinto and imported Buddhism blended for over a thousand years until the Meiji government forcibly separated them.', fr:'Le shintō autochtone et le bouddhisme importé se mêlent pendant plus de mille ans, jusqu’à leur séparation forcée par le gouvernement Meiji.' } },
    society:{ intro:{ zh:'稻作、莊園與武士的土地支配，江戶的町人經濟，到工業化與戰後的高度成長。', en:'Rice farming, estates and warrior landholding, the merchant economy of Edo, industrialisation and post-war high growth.', fr:'Riziculture, domaines et seigneurie guerrière, économie marchande d’Edo, industrialisation et haute croissance d’après-guerre.' } },
    culture:{ intro:{ zh:'假名文字、物語與和歌、能劇與茶道、浮世繪與歌舞伎，到動漫與電玩。', en:'Kana script, tales and waka poetry, Noh and the tea ceremony, ukiyo-e and kabuki, and finally anime and video games.', fr:'Les kana, les récits et la poésie waka, le nô et la cérémonie du thé, l’ukiyo-e et le kabuki, puis l’anime et le jeu vidéo.' } },
    world:{ name:{ zh:'日本與世界', en:'Japan & the World', fr:'Le Japon et le monde' },
      intro:{ zh:'遣唐使、蒙古來襲、南蠻貿易與鎖國、黑船開國、帝國擴張，以及戰後的美日同盟。', en:'Embassies to Tang China, the Mongol invasions, Portuguese trade and seclusion, the Black Ships, imperial expansion and the post-war US alliance.', fr:'Ambassades auprès des Tang, invasions mongoles, commerce avec les Portugais et fermeture, navires noirs, expansion impériale et alliance américaine d’après-guerre.' } },
  },
  periods:[
  {
    id:'jomon', icon:'🏺', start:-14000, end:250,
    name:{ zh:'繩文與彌生', en:'Jōmon and Yayoi', fr:'Jōmon et Yayoi' },
    summary:{ zh:'繩文人以狩獵、採集與漁撈為生，製作了世界上最古老的一批陶器，表面有繩索壓出的紋路，因此得名。約西元前十世紀起，來自大陸與朝鮮半島的移民帶來水稻耕作與金屬器，進入彌生時代，出現環濠聚落與「國」之間的戰爭。中國史書記載倭國女王卑彌呼在三世紀遣使到魏國。',
      en:'The Jōmon people lived by hunting, gathering and fishing and made some of the oldest pottery in the world, named after its cord-marked patterns. From around the tenth century BC migrants from the continent and Korea brought wet-rice farming and metal tools, opening the Yayoi period of moated villages and wars between small “countries”. Chinese chronicles record that Queen Himiko of Wa sent envoys to the Wei court in the third century.',
      fr:'Les Jōmon vivent de chasse, de cueillette et de pêche et fabriquent certaines des plus anciennes poteries du monde, nommées d’après leurs motifs imprimés à la corde. À partir du Xᵉ siècle av. J.-C. environ, des migrants du continent et de Corée apportent la riziculture inondée et le métal : c’est la période Yayoi, avec ses villages fossoyés et ses guerres entre petits « pays ». Les chroniques chinoises rapportent que la reine Himiko de Wa envoie des émissaires à la cour des Wei au IIIᵉ siècle.' },
    events:[
      { y:-14000, c:true, zh:'繩文土器出現', en:'Jōmon pottery appears', fr:'Apparition de la poterie Jōmon' },
      { y:-3900, c:true, zh:'三內丸山聚落興盛', en:'The Sannai-Maruyama settlement flourishes', fr:'Essor du village de Sannai-Maruyama' },
      { y:-900, c:true, zh:'水稻耕作傳入九州北部', en:'Wet-rice farming reaches northern Kyushu', fr:'La riziculture atteint le nord de Kyushu' },
      { y:57, zh:'倭奴國王遣使東漢，獲賜金印', en:'The king of Na sends an envoy to Han China and receives a gold seal', fr:'Le roi de Na envoie un émissaire aux Han et reçoit un sceau d’or' },
      { y:239, zh:'卑彌呼遣使魏國，受封「親魏倭王」', en:'Himiko sends envoys to Wei and is named “Queen of Wa, Friend of Wei”', fr:'Himiko envoie des émissaires aux Wei et reçoit le titre de « reine de Wa, amie des Wei »' },
    ],
    themes:{
      state:{ zh:'彌生時代各地出現稱為「國」的小政治體互相征戰，卑彌呼統領的邪馬台國是三十多國的盟主，位置至今仍有九州說與近畿說之爭。', en:'In the Yayoi period small polities called “countries” fought one another; Himiko’s Yamatai led some thirty of them, and whether it lay in Kyushu or the Kinai is still debated.', fr:'À l’époque Yayoi, de petites entités appelées « pays » se combattent ; le Yamatai de Himiko en fédère une trentaine, et sa localisation, Kyushu ou Kinai, reste débattue.' },
      faith:{ zh:'繩文人製作土偶，可能用於祈求豐饒與治病；卑彌呼以「鬼道」通靈治國，是早期的巫術王權。', en:'Jōmon people made clay dogū figurines, perhaps for fertility and healing rites; Himiko ruled through spirit mediumship, an early shamanic kingship.', fr:'Les Jōmon façonnent des figurines dogū, peut-être pour des rites de fécondité ou de guérison ; Himiko gouverne par la médiumnité, une royauté chamanique.' },
      society:{ zh:'繩文時代長達一萬年以上，以定居的狩獵採集聚落為特色；彌生的稻作帶來剩餘糧食、貧富差距與戰爭。', en:'The Jōmon period lasted over ten thousand years, with settled hunter-gatherer villages; Yayoi rice farming brought surplus, inequality and war.', fr:'La période Jōmon dure plus de dix mille ans, avec des villages sédentaires de chasseurs-cueilleurs ; la riziculture Yayoi apporte surplus, inégalités et guerres.' },
      culture:{ zh:'火焰型土器造型繁複，被岡本太郎等藝術家視為日本美的原點之一；彌生則有銅鐸與銅矛。', en:'Flame-style Jōmon pots, intricate and bold, were hailed by artists such as Okamoto Tarō as one origin of Japanese beauty; Yayoi produced bronze bells and spears.', fr:'Les poteries Jōmon « à flammes », d’une audace extraordinaire, sont saluées par des artistes comme Okamoto Tarō comme une source de la beauté japonaise ; Yayoi produit cloches et lances de bronze.' },
      world:{ zh:'日本最早的文字紀錄出自中國史書，《漢書》、《魏志倭人傳》描述了倭人的風俗。', en:'The earliest written records of Japan come from Chinese histories, such as the account of the Wa in the Records of Wei.', fr:'Les premières mentions écrites du Japon viennent des histoires chinoises, comme le récit des Wa dans les Chroniques des Wei.' },
    }
  },
  {
    id:'asuka', icon:'⛩️', start:250, end:710, world:'qin_han',
    name:{ zh:'古墳與飛鳥', en:'Kofun and Asuka', fr:'Kofun et Asuka' },
    summary:{ zh:'三世紀後半起，近畿的大和政權興建巨大的前方後圓墳，逐漸統合各地豪族。六世紀佛教從百濟傳入，蘇我氏與物部氏為此相爭。聖德太子制定十七條憲法、派遣遣隋使；645 年中大兄皇子與中臣鎌足剷除蘇我氏，展開大化革新，仿效唐朝建立中央集權的律令國家，「日本」與「天皇」的稱號也在這個時期確立。',
      en:'From the late third century the Yamato kingship in the Kinai built huge keyhole-shaped tombs and gradually brought regional clans under its sway. Buddhism arrived from Paekche in the sixth century, dividing the Soga and Mononobe clans. Prince Shōtoku issued the Seventeen-Article Constitution and sent embassies to Sui China; in 645 Prince Naka no Ōe and Nakatomi no Kamatari destroyed the Soga and launched the Taika Reform, building a centralised state on the Tang model. The names “Nihon” and “tennō” (emperor) took hold in this period.',
      fr:'À partir de la fin du IIIᵉ siècle, la royauté de Yamato, dans le Kinai, édifie d’immenses tumulus en trou de serrure et soumet peu à peu les clans régionaux. Le bouddhisme arrive de Paekche au VIᵉ siècle et divise les clans Soga et Mononobe. Le prince Shōtoku promulgue la Constitution en dix-sept articles et envoie des ambassades chez les Sui ; en 645, le prince Naka no Ōe et Nakatomi no Kamatari éliminent les Soga et lancent la réforme de Taika, bâtissant un État centralisé sur le modèle Tang. Les noms « Nihon » et « tennō » s’imposent alors.' },
    events:[
      { y:400, c:true, zh:'大仙陵古墳（傳仁德天皇陵）建造', en:'The Daisen Kofun, attributed to Emperor Nintoku, is built', fr:'Construction du kofun de Daisen, attribué à l’empereur Nintoku' },
      { y:538, zh:'佛教從百濟傳入（一說 552 年）', en:'Buddhism arrives from Paekche (or 552)', fr:'Le bouddhisme arrive de Paekche (ou 552)' },
      { y:604, by:'Prince Shōtoku', zh:'聖德太子制定十七條憲法', en:'Prince Shōtoku’s Seventeen-Article Constitution', fr:'La Constitution en dix-sept articles du prince Shōtoku' },
      { y:607, zh:'小野妹子出使隋朝；法隆寺創建', en:'Ono no Imoko’s embassy to Sui; Hōryū-ji is founded', fr:'Ambassade d’Ono no Imoko chez les Sui ; fondation du Hōryū-ji' },
      { y:645, zh:'乙巳之變與大化革新', en:'The Isshi incident and the Taika Reform', fr:'L’incident d’Isshi et la réforme de Taika' },
      { y:663, zh:'白村江之戰，敗於唐與新羅聯軍', en:'Battle of Baekgang: defeat by Tang and Silla', fr:'Bataille de Baekgang : défaite face aux Tang et au Silla' },
      { y:672, zh:'壬申之亂，天武天皇即位', en:'The Jinshin War brings Emperor Tenmu to power', fr:'La guerre de Jinshin porte l’empereur Tenmu au pouvoir' },
      { y:701, zh:'《大寶律令》頒布', en:'The Taihō Code is promulgated', fr:'Promulgation du code Taihō' },
    ],
    themes:{
      state:{ zh:'大和的大王透過氏姓制度統治豪族；大化革新後實施公地公民、戶籍與班田收授，模仿唐朝的律令制。', en:'Yamato’s great kings ruled the clans through the uji-kabane system; after the Taika Reform land and people were declared public, with registers and land allotment copied from Tang law.', fr:'Les grands rois de Yamato gouvernent les clans par le système uji-kabane ; après la réforme de Taika, terres et gens deviennent publics, avec registres et lotissements copiés des codes Tang.' },
      faith:{ zh:'崇佛的蘇我氏擊敗排佛的物部氏，佛教得到朝廷保護；神社祭祀也逐漸制度化。', en:'The pro-Buddhist Soga defeated the anti-Buddhist Mononobe and the court embraced Buddhism, while shrine worship was gradually institutionalised.', fr:'Les Soga, favorables au bouddhisme, battent les Mononobe hostiles, et la cour adopte le bouddhisme, tandis que le culte des sanctuaires s’institutionnalise.' },
      society:{ zh:'渡來人帶來漢字、紡織、土木與須惠器等技術，在朝廷中擔任文書與技術工作。', en:'Immigrants from the continent brought Chinese writing, weaving, engineering and Sue stoneware, serving the court as scribes and technicians.', fr:'Des immigrés du continent apportent l’écriture chinoise, le tissage, le génie civil et la céramique Sue, et servent la cour comme scribes et techniciens.' },
      culture:{ zh:'法隆寺是世界現存最古老的木造建築群之一，飛鳥時代的佛像帶有北魏與百濟的風格。', en:'Hōryū-ji includes some of the oldest surviving wooden buildings in the world, and Asuka Buddhas show Northern Wei and Paekche styles.', fr:'Le Hōryū-ji compte parmi les plus anciens bâtiments en bois du monde, et les bouddhas d’Asuka reflètent les styles des Wei du Nord et de Paekche.' },
      world:{ zh:'日本與百濟結盟，在白村江戰敗後退出朝鮮半島，轉而在國內修築山城並加速律令國家的建設。', en:'Allied with Paekche, Japan withdrew from Korea after Baekgang, building fortresses at home and accelerating its state-building.', fr:'Allié de Paekche, le Japon se retire de Corée après Baekgang, construit des forteresses et accélère la construction de l’État.' },
    }
  },
  {
    id:'nara', icon:'🦌', start:710, end:794, world:'tang_song',
    name:{ zh:'奈良時代', en:'The Nara Period', fr:'L’époque de Nara' },
    summary:{ zh:'710 年遷都平城京（奈良），城市仿照唐朝長安規劃。朝廷編纂《古事記》與《日本書紀》，確立天皇家族的神話與歷史。聖武天皇在天花流行與政變不斷中，以佛教鎮護國家，興建東大寺大佛與各地國分寺。但佛教勢力過度介入政治，僧人道鏡甚至一度覬覦皇位，促使桓武天皇遷都。',
      en:'In 710 the capital moved to Heijō-kyō (Nara), laid out on the model of Tang Chang’an. The court compiled the Kojiki and Nihon Shoki, fixing the myths and history of the imperial line. Amid smallpox epidemics and repeated coups, Emperor Shōmu turned to Buddhism to protect the state, building the Great Buddha of Tōdai-ji and provincial temples throughout the land. But Buddhist clergy grew too involved in politics, and the monk Dōkyō even reached for the throne, prompting Emperor Kanmu to move the capital.',
      fr:'En 710, la capitale s’installe à Heijō-kyō (Nara), tracée sur le modèle de Chang’an. La cour compile le Kojiki et le Nihon shoki, fixant mythes et histoire de la lignée impériale. Face aux épidémies de variole et aux coups d’État, l’empereur Shōmu se tourne vers le bouddhisme pour protéger l’État, érigeant le Grand Bouddha du Tōdai-ji et des temples provinciaux. Mais le clergé se mêle trop de politique, le moine Dōkyō visant même le trône, ce qui pousse l’empereur Kanmu à déménager la capitale.' },
    events:[
      { y:710, zh:'遷都平城京', en:'The capital moves to Heijō-kyō (Nara)', fr:'La capitale s’installe à Heijō-kyō (Nara)' },
      { y:712, zh:'《古事記》成書', en:'The Kojiki is completed', fr:'Achèvement du Kojiki' },
      { y:720, zh:'《日本書紀》成書', en:'The Nihon Shoki is completed', fr:'Achèvement du Nihon shoki' },
      { y:737, zh:'天花大流行，藤原四兄弟病逝', en:'A smallpox epidemic kills the four Fujiwara brothers', fr:'Une épidémie de variole emporte les quatre frères Fujiwara' },
      { y:743, zh:'墾田永年私財法，允許新墾地永久私有', en:'Newly cleared land may be held privately in perpetuity', fr:'Les terres nouvellement défrichées deviennent propriété privée perpétuelle' },
      { y:752, by:'Emperor Shōmu', zh:'東大寺大佛開眼供養', en:'The eye-opening ceremony of the Great Buddha at Tōdai-ji', fr:'Cérémonie d’ouverture des yeux du Grand Bouddha du Tōdai-ji' },
      { y:754, zh:'唐僧鑑真抵達奈良', en:'The Chinese monk Jianzhen (Ganjin) arrives in Nara', fr:'Le moine chinois Jianzhen (Ganjin) arrive à Nara' },
    ],
    themes:{
      state:{ zh:'律令國家運作的高峰，但貴族之間的權力鬥爭激烈，藤原氏開始崛起。墾田永年私財法則為日後的莊園制埋下伏筆。', en:'The height of the ritsuryō state, but aristocratic power struggles were fierce and the Fujiwara began to rise; the law on private ownership of new fields sowed the seeds of the estate system.', fr:'L’apogée de l’État des codes, mais les luttes aristocratiques sont vives et les Fujiwara s’élèvent ; la loi sur la propriété des nouvelles terres prépare le système des domaines.' },
      faith:{ zh:'佛教成為「鎮護國家」的工具，國分寺與國分尼寺遍布各國；鑑真東渡六次才成功，傳入正式的戒律。', en:'Buddhism became a tool for protecting the state, with official temples in every province; Jianzhen succeeded on his sixth attempt to cross and brought formal monastic ordination.', fr:'Le bouddhisme devient un instrument de protection de l’État, avec des temples officiels dans chaque province ; Jianzhen réussit sa traversée à la sixième tentative et apporte l’ordination régulière.' },
      society:{ zh:'農民負擔租庸調與兵役，不少人逃離戶籍地；興建大佛動員了數十萬人力。', en:'Peasants bore taxes in rice, cloth and labour plus military service, and many fled their registered homes; building the Great Buddha mobilised hundreds of thousands of workers.', fr:'Les paysans supportent impôts en riz, tissu et corvées et le service militaire, et beaucoup fuient ; la construction du Grand Bouddha mobilise des centaines de milliers de personnes.' },
      culture:{ zh:'《萬葉集》收錄四千五百多首和歌，作者從天皇到戍邊士兵；正倉院保存了經由絲路傳來的珍寶。', en:'The Man’yōshū gathered over 4,500 poems by authors from emperors to frontier guards; the Shōsōin preserves treasures that came along the Silk Road.', fr:'Le Man’yōshū rassemble plus de 4 500 poèmes, des empereurs aux gardes-frontières ; le Shōsōin conserve des trésors venus par la route de la soie.' },
      world:{ zh:'遣唐使帶回唐朝的制度、佛經與工藝品，阿倍仲麻呂在唐朝任官，留在長安終老。', en:'Embassies to Tang China brought back institutions, sutras and crafts; Abe no Nakamaro served the Tang court and died in Chang’an.', fr:'Les ambassades chez les Tang rapportent institutions, sutras et objets d’art ; Abe no Nakamaro sert la cour Tang et meurt à Chang’an.' },
    }
  },
  {
    id:'heian', icon:'🌸', start:794, end:1185, world:'tang_song',
    name:{ zh:'平安時代', en:'The Heian Period', fr:'L’époque de Heian' },
    summary:{ zh:'794 年桓武天皇遷都平安京（京都），此後千年京都都是天皇所在。藤原氏透過把女兒嫁給天皇，以攝政與關白的身分掌握朝政，藤原道長時達到頂峰。894 年停止遣唐使後，假名文字與「國風文化」興起，紫式部寫下《源氏物語》。十一世紀末起上皇主導的院政興起，地方武士勢力壯大，平氏與源氏的爭霸最後以源平合戰中平家滅亡告終。',
      en:'In 794 Emperor Kanmu moved the capital to Heian-kyō (Kyoto), where emperors would live for a thousand years. The Fujiwara married their daughters to emperors and ruled as regents, peaking under Fujiwara no Michinaga. After embassies to China ended in 894, kana script and a native “national culture” flourished, and Murasaki Shikibu wrote The Tale of Genji. From the late eleventh century retired emperors ruled through cloistered government, provincial warriors grew strong, and the rivalry of the Taira and Minamoto ended with the destruction of the Taira in the Genpei War.',
      fr:'En 794, l’empereur Kanmu installe la capitale à Heian-kyō (Kyoto), où les empereurs vivront mille ans. Les Fujiwara marient leurs filles aux empereurs et gouvernent comme régents, culminant avec Fujiwara no Michinaga. Après la fin des ambassades en Chine en 894, les kana et une « culture nationale » s’épanouissent, et Murasaki Shikibu écrit le Dit du Genji. À partir de la fin du XIᵉ siècle, les empereurs retirés gouvernent depuis leur cloître, les guerriers provinciaux se renforcent, et la rivalité des Taira et des Minamoto s’achève par l’anéantissement des Taira dans la guerre de Genpei.' },
    events:[
      { y:794, zh:'遷都平安京', en:'The capital moves to Heian-kyō (Kyoto)', fr:'La capitale s’installe à Heian-kyō (Kyoto)' },
      { y:805, by:'Kūkai', zh:'最澄、空海從唐朝回國，開創天台宗與真言宗', en:'Saichō and Kūkai return from China to found the Tendai and Shingon schools', fr:'Saichō et Kūkai rentrent de Chine et fondent les écoles Tendai et Shingon' },
      { y:894, zh:'菅原道真建議停止遣唐使', en:'Sugawara no Michizane recommends ending the embassies to China', fr:'Sugawara no Michizane recommande la fin des ambassades en Chine' },
      { y:939, zh:'平將門之亂', en:'Taira no Masakado’s revolt', fr:'Révolte de Taira no Masakado' },
      { y:1008, c:true, by:'Murasaki Shikibu', zh:'《源氏物語》流傳宮中', en:'The Tale of Genji circulates at court', fr:'Le Dit du Genji circule à la cour' },
      { y:1053, zh:'平等院鳳凰堂落成', en:'The Phoenix Hall of Byōdō-in is completed', fr:'Achèvement du pavillon du Phénix du Byōdō-in' },
      { y:1086, zh:'白河上皇開始院政', en:'Retired Emperor Shirakawa begins cloistered rule', fr:'L’empereur retiré Shirakawa inaugure le gouvernement cloîtré' },
      { y:1167, zh:'平清盛就任太政大臣', en:'Taira no Kiyomori becomes Chancellor of the Realm', fr:'Taira no Kiyomori devient grand chancelier' },
      { y:1185, zh:'壇之浦之戰，平家滅亡', en:'Battle of Dan-no-ura: the Taira are destroyed', fr:'Bataille de Dan-no-ura : anéantissement des Taira' },
    ],
    themes:{
      state:{ zh:'攝關政治與院政先後主導朝廷，律令制逐漸形骸化；地方政治交給國司承包，莊園大量增加。', en:'Regents and then retired emperors dominated the court and the codes became a shell; provincial governors farmed out their posts, and private estates multiplied.', fr:'Régents puis empereurs retirés dominent la cour et les codes deviennent une coquille vide ; les gouverneurs afferment leurs provinces, et les domaines privés se multiplient.' },
      faith:{ zh:'密教的加持祈禱盛行；末法思想讓淨土信仰流行，貴族紛紛興建阿彌陀堂。', en:'Esoteric Buddhist rituals flourished; belief that the Dharma had entered its final age spread Pure Land devotion, and nobles built Amida halls.', fr:'Les rituels du bouddhisme ésotérique prospèrent ; la croyance en la fin de la Loi répand la dévotion de la Terre pure, et les nobles bâtissent des pavillons d’Amida.' },
      society:{ zh:'莊園由貴族與寺社領有，地方豪族為保護土地而武裝，形成武士團。', en:'Estates were held by nobles, temples and shrines, and local strongmen armed themselves to protect their land, forming warrior bands.', fr:'Les domaines appartiennent aux nobles, temples et sanctuaires, et les notables locaux s’arment pour protéger leurs terres, formant des bandes de guerriers.' },
      culture:{ zh:'平假名讓女性作家大放異彩：紫式部的《源氏物語》與清少納言的《枕草子》；大和繪與寢殿造建築也在此時成形。', en:'Hiragana let women writers shine: Murasaki Shikibu’s Tale of Genji and Sei Shōnagon’s Pillow Book; yamato-e painting and shinden-style architecture took shape.', fr:'Les hiragana permettent aux femmes écrivains de briller : le Dit du Genji de Murasaki Shikibu et les Notes de chevet de Sei Shōnagon ; la peinture yamato-e et l’architecture shinden prennent forme.' },
      world:{ zh:'停止官方遣使後，與宋朝的民間貿易仍很興盛，平清盛修築大輪田泊推動日宋貿易。', en:'After official embassies ended, private trade with Song China thrived, and Taira no Kiyomori developed the port of Ōwada to promote it.', fr:'Après la fin des ambassades officielles, le commerce privé avec les Song prospère, et Taira no Kiyomori aménage le port d’Ōwada pour le développer.' },
    }
  },
  {
    id:'kamakura', icon:'🏹', start:1185, end:1333, world:'mongol',
    name:{ zh:'鎌倉時代', en:'The Kamakura Period', fr:'L’époque de Kamakura' },
    summary:{ zh:'源賴朝在鎌倉建立第一個武家政權，1192 年受封征夷大將軍，與京都朝廷形成二元體制。賴朝死後，妻子北條政子的娘家北條氏以「執權」掌握實權，1221 年承久之亂擊敗後鳥羽上皇，確立武家的優勢。1274 年與 1281 年兩次擊退蒙古軍，但恩賞不足讓御家人不滿，後醍醐天皇聯合足利尊氏等人，在 1333 年推翻鎌倉幕府。',
      en:'Minamoto no Yoritomo founded the first warrior government at Kamakura and was named shogun in 1192, sharing power with the Kyoto court. After his death the Hōjō, family of his widow Hōjō Masako, ruled as regents; in 1221 they crushed Retired Emperor Go-Toba in the Jōkyū War, confirming warrior supremacy. They repelled the Mongols in 1274 and 1281, but the lack of rewards angered their vassals, and Emperor Go-Daigo, allied with Ashikaga Takauji and others, overthrew the shogunate in 1333.',
      fr:'Minamoto no Yoritomo fonde le premier gouvernement guerrier à Kamakura et reçoit le titre de shogun en 1192, partageant le pouvoir avec la cour de Kyoto. Après sa mort, les Hōjō, famille de sa veuve Hōjō Masako, gouvernent comme régents ; en 1221, ils écrasent l’empereur retiré Go-Toba lors de la guerre de Jōkyū, confirmant la suprématie guerrière. Ils repoussent les Mongols en 1274 et 1281, mais le manque de récompenses irrite leurs vassaux, et l’empereur Go-Daigo, allié à Ashikaga Takauji, renverse le shogunat en 1333.' },
    events:[
      { y:1185, zh:'源賴朝獲准設置守護與地頭', en:'Yoritomo is authorised to appoint military governors and stewards', fr:'Yoritomo obtient le droit de nommer gouverneurs militaires et intendants' },
      { y:1192, zh:'源賴朝受封征夷大將軍', en:'Yoritomo is named shogun', fr:'Yoritomo est nommé shogun' },
      { y:1221, zh:'承久之亂', en:'The Jōkyū War', fr:'La guerre de Jōkyū' },
      { y:1232, zh:'《御成敗式目》，第一部武家法典', en:'The Goseibai Shikimoku, the first warrior law code', fr:'Le Goseibai shikimoku, premier code guerrier' },
      { y:1274, zh:'文永之役，蒙古第一次來襲', en:'The first Mongol invasion (Bun’ei)', fr:'Première invasion mongole (Bun’ei)' },
      { y:1281, zh:'弘安之役，蒙古艦隊遇颱風潰敗', en:'The second Mongol invasion fails in a typhoon (Kōan)', fr:'Seconde invasion mongole, brisée par un typhon (Kōan)' },
      { y:1333, zh:'鎌倉幕府滅亡', en:'The Kamakura shogunate falls', fr:'Chute du shogunat de Kamakura' },
    ],
    themes:{
      state:{ zh:'將軍與御家人之間以「御恩與奉公」結成主從關係；守護與地頭讓幕府的力量深入地方。', en:'Shogun and vassals were bound by “favour and service”; military governors and stewards carried shogunal power into the provinces.', fr:'Shogun et vassaux sont liés par « faveur et service » ; gouverneurs militaires et intendants portent le pouvoir du shogunat dans les provinces.' },
      faith:{ zh:'法然、親鸞、日蓮、道元等人創立淨土宗、淨土真宗、日蓮宗與曹洞宗，佛教走向庶民；禪宗受到武士喜愛。', en:'Hōnen, Shinran, Nichiren and Dōgen founded the Pure Land, True Pure Land, Nichiren and Sōtō schools, bringing Buddhism to ordinary people; Zen appealed to warriors.', fr:'Hōnen, Shinran, Nichiren et Dōgen fondent les écoles de la Terre pure, de la Vraie Terre pure, Nichiren et Sōtō, portant le bouddhisme au peuple ; le zen séduit les guerriers.' },
      society:{ zh:'二毛作與定期市集出現，宋錢流通；分割繼承讓御家人的領地越來越小，生活陷入困頓。', en:'Double cropping and periodic markets appeared and Song coins circulated; divided inheritance shrank vassals’ holdings and impoverished them.', fr:'Double récolte et marchés périodiques apparaissent, et les monnaies Song circulent ; l’héritage partagé réduit les fiefs des vassaux et les appauvrit.' },
      culture:{ zh:'運慶、快慶的寫實雕刻，如東大寺南大門的金剛力士像；《平家物語》由琵琶法師傳唱，開頭是「祇園精舍之鐘聲，有諸行無常之響」。', en:'Unkei and Kaikei carved realistic sculpture such as the guardian kings of Tōdai-ji’s Great South Gate; blind minstrels chanted The Tale of the Heike, which opens with the bell of Gion echoing the impermanence of all things.', fr:'Unkei et Kaikei sculptent des œuvres réalistes comme les gardiens de la grande porte sud du Tōdai-ji ; des moines aveugles psalmodient le Dit des Heike, qui s’ouvre sur la cloche de Gion et l’impermanence de toutes choses.' },
      world:{ zh:'忽必烈兩次派兵來襲，日本以石壘防禦並遇上暴風雨，「神風」的說法由此而生。', en:'Kublai Khan sent two invasion fleets; Japan held stone walls along the coast and storms wrecked the invaders, giving rise to the idea of the “divine wind”, kamikaze.', fr:'Kubilai envoie deux flottes d’invasion ; le Japon tient des murs de pierre côtiers et les tempêtes détruisent les envahisseurs, d’où l’idée du « vent divin », kamikaze.' },
    }
  },
  {
    id:'muromachi', icon:'🍵', start:1333, end:1573, world:'renaissance_exploration',
    name:{ zh:'室町與戰國', en:'Muromachi and the Warring States', fr:'Muromachi et l’époque Sengoku' },
    summary:{ zh:'後醍醐天皇的建武新政只維持兩年多，足利尊氏擁立另一位天皇，在京都室町開設幕府，朝廷分裂為南北朝近六十年。第三代將軍足利義滿統一南北朝，與明朝展開勘合貿易，金閣寺是這個時代的象徵。1467 年應仁之亂讓京都化為焦土，幕府權威崩潰，各地「戰國大名」以下剋上的方式興起，互相征戰一百多年。',
      en:'Emperor Go-Daigo’s Kenmu Restoration lasted barely two years before Ashikaga Takauji set up a rival emperor and his own shogunate in Kyoto’s Muromachi district, splitting the court into Northern and Southern lines for nearly sixty years. The third shogun Yoshimitsu reunited the courts and opened official trade with Ming China; the Golden Pavilion is the emblem of his age. The Ōnin War of 1467 burned Kyoto and shattered shogunal authority, and regional “Sengoku daimyō”, often upstarts who toppled their masters, fought one another for over a century.',
      fr:'La restauration de Kenmu de l’empereur Go-Daigo dure à peine deux ans : Ashikaga Takauji installe un empereur rival et son propre shogunat dans le quartier de Muromachi, à Kyoto, et la cour se divise entre lignées du Nord et du Sud pendant près de soixante ans. Le troisième shogun Yoshimitsu réunifie la cour et ouvre le commerce officiel avec les Ming ; le Pavillon d’or symbolise son époque. La guerre d’Ōnin, en 1467, réduit Kyoto en cendres et ruine l’autorité du shogunat, et les seigneurs de l’époque Sengoku, souvent parvenus ayant renversé leurs maîtres, s’affrontent pendant plus d’un siècle.' },
    events:[
      { y:1336, zh:'南北朝分立', en:'The Northern and Southern Courts split', fr:'Division entre cours du Nord et du Sud' },
      { y:1338, zh:'足利尊氏受封征夷大將軍', en:'Ashikaga Takauji is named shogun', fr:'Ashikaga Takauji est nommé shogun' },
      { y:1392, zh:'南北朝統一', en:'The two courts are reunited', fr:'Réunification des deux cours' },
      { y:1397, zh:'金閣寺建造', en:'The Golden Pavilion is built', fr:'Construction du Pavillon d’or' },
      { y:1404, zh:'勘合貿易開始', en:'Official tally trade with Ming China begins', fr:'Début du commerce officiel avec les Ming' },
      { y:1467, zh:'應仁之亂爆發', en:'The Ōnin War breaks out', fr:'Début de la guerre d’Ōnin' },
      { y:1543, zh:'葡萄牙人漂流到種子島，傳入火繩槍', en:'Portuguese castaways bring firearms to Tanegashima', fr:'Des naufragés portugais apportent les armes à feu à Tanegashima' },
      { y:1549, zh:'方濟·沙勿略抵達鹿兒島傳教', en:'Francis Xavier arrives in Kagoshima', fr:'François Xavier arrive à Kagoshima' },
      { y:1560, zh:'桶狹間之戰，織田信長擊敗今川義元', en:'Battle of Okehazama: Oda Nobunaga defeats Imagawa Yoshimoto', fr:'Bataille d’Okehazama : Oda Nobunaga bat Imagawa Yoshimoto' },
    ],
    themes:{
      state:{ zh:'守護大名在各地坐大，應仁之亂後由戰國大名以分國法與檢地直接控制領國，天皇與將軍形同虛設。', en:'Provincial military governors grew into regional lords; after the Ōnin War Sengoku daimyō ruled their domains directly with their own laws and land surveys, leaving emperor and shogun as figureheads.', fr:'Les gouverneurs militaires deviennent des seigneurs régionaux ; après Ōnin, les daimyō gouvernent directement leurs domaines par leurs propres lois et cadastres, l’empereur et le shogun n’étant plus que des figurants.' },
      faith:{ zh:'淨土真宗的一向一揆在加賀建立「百姓持有之國」近百年；基督教在九州迅速傳播，出現吉利支丹大名。', en:'Ikkō leagues of the True Pure Land sect ruled Kaga as a “province held by peasants” for nearly a century; Christianity spread fast in Kyushu, and some daimyō converted.', fr:'Les ligues Ikkō de la Vraie Terre pure gouvernent le Kaga comme une « province tenue par les paysans » pendant près d’un siècle ; le christianisme se répand à Kyushu, et des daimyō se convertissent.' },
      society:{ zh:'農村結成自治的「惣村」，土一揆要求免除債務；堺等港市由商人自治，城下町興起。', en:'Villages formed self-governing communes and peasant leagues demanded debt cancellation; port cities such as Sakai were run by merchants, and castle towns grew.', fr:'Les villages forment des communes autonomes et des ligues paysannes exigent l’annulation des dettes ; des ports comme Sakai sont gouvernés par les marchands, et les villes-châteaux se développent.' },
      culture:{ zh:'觀阿彌、世阿彌完成能劇；銀閣寺代表的東山文化孕育了書院造、枯山水、茶道與花道等日本傳統的原型。', en:'Kan’ami and Zeami perfected Noh; the Higashiyama culture of the Silver Pavilion gave rise to shoin architecture, dry gardens, the tea ceremony and flower arranging, prototypes of Japanese tradition.', fr:'Kan’ami et Zeami portent le nô à sa perfection ; la culture de Higashiyama, autour du Pavillon d’argent, donne naissance à l’architecture shoin, aux jardins secs, à la cérémonie du thé et à l’ikebana.' },
      world:{ zh:'倭寇橫行於東亞海域；歐洲人帶來火槍與基督教，南蠻貿易讓九州港口繁榮。', en:'Wakō pirates roamed East Asian seas; Europeans brought guns and Christianity, and the “Southern Barbarian” trade enriched Kyushu’s ports.', fr:'Les pirates wakō écument les mers d’Asie orientale ; les Européens apportent armes à feu et christianisme, et le commerce avec les « barbares du Sud » enrichit les ports de Kyushu.' },
    }
  },
  {
    id:'azuchi', icon:'🏯', start:1568, end:1603, world:'reformation',
    name:{ zh:'安土桃山', en:'Azuchi-Momoyama', fr:'Azuchi-Momoyama' },
    summary:{ zh:'織田信長以「天下布武」為目標，擁立足利義昭進入京都，再將他放逐，結束室町幕府；他火燒比叡山、以鐵砲在長篠擊敗武田騎兵，卻在 1582 年本能寺之變中被家臣明智光秀所殺。豐臣秀吉繼承霸業，以太閤檢地與刀狩確立兵農分離，1590 年統一日本，之後兩度出兵朝鮮失敗。秀吉死後，德川家康在 1600 年關原之戰取得天下。',
      en:'Oda Nobunaga, aiming to “rule the realm by force”, escorted Ashikaga Yoshiaki into Kyoto and later exiled him, ending the Muromachi shogunate; he burned Mount Hiei and used massed guns to defeat the Takeda cavalry at Nagashino, but was killed by his vassal Akechi Mitsuhide in the Honnō-ji Incident of 1582. Toyotomi Hideyoshi took over, separating warriors from peasants through land surveys and sword hunts, unified Japan in 1590 and then twice invaded Korea in vain. After his death Tokugawa Ieyasu won the realm at Sekigahara in 1600.',
      fr:'Oda Nobunaga, qui veut « gouverner le pays par les armes », escorte Ashikaga Yoshiaki à Kyoto puis l’exile, mettant fin au shogunat de Muromachi ; il incendie le mont Hiei et écrase la cavalerie Takeda par ses arquebusiers à Nagashino, mais est tué par son vassal Akechi Mitsuhide lors de l’incident du Honnō-ji en 1582. Toyotomi Hideyoshi prend la relève, sépare guerriers et paysans par le cadastre et la « chasse aux sabres », unifie le Japon en 1590 puis envahit deux fois la Corée sans succès. Après sa mort, Tokugawa Ieyasu remporte le pays à Sekigahara en 1600.' },
    events:[
      { y:1568, zh:'織田信長上洛', en:'Nobunaga marches into Kyoto', fr:'Nobunaga entre à Kyoto' },
      { y:1571, zh:'火燒比叡山延曆寺', en:'Nobunaga burns Enryaku-ji on Mount Hiei', fr:'Nobunaga incendie l’Enryaku-ji du mont Hiei' },
      { y:1573, zh:'放逐足利義昭，室町幕府滅亡', en:'Yoshiaki is exiled: the end of the Muromachi shogunate', fr:'Exil de Yoshiaki : fin du shogunat de Muromachi' },
      { y:1575, zh:'長篠之戰', en:'Battle of Nagashino', fr:'Bataille de Nagashino' },
      { y:1582, by:'Oda Nobunaga', zh:'本能寺之變；山崎之戰', en:'The Honnō-ji Incident; Battle of Yamazaki', fr:'Incident du Honnō-ji ; bataille de Yamazaki' },
      { y:1588, zh:'刀狩令', en:'The Sword Hunt edict', fr:'Édit de la chasse aux sabres' },
      { y:1590, zh:'豐臣秀吉統一全國', en:'Hideyoshi completes unification', fr:'Hideyoshi achève l’unification' },
      { y:1592, zh:'出兵朝鮮（文祿之役）', en:'The invasion of Korea (Imjin War)', fr:'Invasion de la Corée (guerre d’Imjin)' },
      { y:1600, zh:'關原之戰', en:'Battle of Sekigahara', fr:'Bataille de Sekigahara' },
    ],
    themes:{
      state:{ zh:'信長、秀吉、家康三人相繼完成統一；秀吉以關白與太閤身分統治，太閤檢地以石高衡量土地。', en:'Nobunaga, Hideyoshi and Ieyasu completed unification in turn; Hideyoshi ruled as regent and his surveys measured land by its rice yield in koku.', fr:'Nobunaga, Hideyoshi et Ieyasu achèvent tour à tour l’unification ; Hideyoshi gouverne comme régent, et ses cadastres mesurent la terre en koku de riz.' },
      faith:{ zh:'信長打壓佛教勢力、優待傳教士；秀吉在 1587 年發布伴天連追放令，1597 年在長崎處決二十六位殉教者。', en:'Nobunaga crushed militant Buddhism and favoured missionaries; Hideyoshi ordered missionaries out in 1587 and executed twenty-six martyrs in Nagasaki in 1597.', fr:'Nobunaga écrase le bouddhisme militant et favorise les missionnaires ; Hideyoshi ordonne leur expulsion en 1587 et fait exécuter vingt-six martyrs à Nagasaki en 1597.' },
      society:{ zh:'樂市樂座打破行會壟斷，兵農分離讓武士集中居住在城下町，身分制度逐漸固定。', en:'Free markets broke guild monopolies, and the separation of warriors and farmers gathered samurai in castle towns, fixing the status order.', fr:'Les marchés libres brisent les monopoles des guildes, et la séparation des guerriers et des paysans regroupe les samouraïs dans les villes-châteaux, figeant les statuts.' },
      culture:{ zh:'豪華的天守閣與金碧障壁畫（狩野永德）代表桃山文化；千利休則以簡素的「侘茶」完成茶道。', en:'Grand castle keeps and gold-leaf screen paintings by Kanō Eitoku define Momoyama culture, while Sen no Rikyū perfected the austere wabi tea ceremony.', fr:'Donjons grandioses et paravents à fond d’or de Kanō Eitoku définissent la culture Momoyama, tandis que Sen no Rikyū perfectionne la cérémonie du thé dépouillée, wabi.' },
      world:{ zh:'秀吉兩度侵略朝鮮，遭到李舜臣水軍與明朝援軍抵抗，戰爭給朝鮮半島帶來巨大破壞。', en:'Hideyoshi’s two invasions of Korea met Admiral Yi Sun-sin’s navy and Ming armies, devastating the peninsula.', fr:'Les deux invasions de Hideyoshi se heurtent à la flotte de l’amiral Yi Sun-sin et aux armées Ming, et dévastent la péninsule.' },
    }
  },
  {
    id:'edo', icon:'🎎', start:1603, end:1868, world:'enlightenment_revolution',
    name:{ zh:'江戶時代', en:'The Edo Period', fr:'L’époque d’Edo' },
    summary:{ zh:'德川家康在 1603 年開設江戶幕府，1615 年大坂夏之陣消滅豐臣家。幕府以參勤交代控制各藩，禁止基督教並實施「鎖國」，只透過長崎與荷蘭、中國貿易。兩百多年的和平中，江戶成為百萬人口的大都市，町人文化興盛。十九世紀饑荒與外國船隻頻繁出現，1853 年培里的黑船抵達浦賀，幕府被迫開國，最後在倒幕運動中將政權奉還天皇。',
      en:'Tokugawa Ieyasu founded the Edo shogunate in 1603 and destroyed the Toyotomi at Osaka in 1615. The shogunate controlled the domains through alternate attendance in Edo, banned Christianity and closed the country, trading only with the Dutch and Chinese at Nagasaki. In more than two centuries of peace Edo grew into a city of a million and urban merchant culture flourished. In the nineteenth century famines and foreign ships multiplied; in 1853 Perry’s Black Ships arrived at Uraga, the shogunate was forced to open the country, and in the end it returned power to the emperor.',
      fr:'Tokugawa Ieyasu fonde le shogunat d’Edo en 1603 et anéantit les Toyotomi à Osaka en 1615. Le shogunat contrôle les fiefs par la résidence alternée à Edo, interdit le christianisme et ferme le pays, ne commerçant qu’avec les Hollandais et les Chinois à Nagasaki. En plus de deux siècles de paix, Edo devient une ville d’un million d’habitants et la culture marchande s’épanouit. Au XIXᵉ siècle, famines et navires étrangers se multiplient ; en 1853, les navires noirs de Perry arrivent à Uraga, le shogunat doit ouvrir le pays et finit par remettre le pouvoir à l’empereur.' },
    events:[
      { y:1603, zh:'德川家康受封將軍，開設江戶幕府', en:'Ieyasu is named shogun and founds the Edo shogunate', fr:'Ieyasu devient shogun et fonde le shogunat d’Edo' },
      { y:1615, zh:'大坂夏之陣，豐臣家滅亡；武家諸法度', en:'Summer Siege of Osaka ends the Toyotomi; laws for the military houses', fr:'Siège d’été d’Osaka et fin des Toyotomi ; lois des maisons militaires' },
      { y:1635, zh:'制度化參勤交代', en:'Alternate attendance is formalised', fr:'Institutionnalisation de la résidence alternée' },
      { y:1637, zh:'島原之亂', en:'The Shimabara Rebellion', fr:'La révolte de Shimabara' },
      { y:1639, zh:'禁止葡萄牙船來航，鎖國體制完成', en:'Portuguese ships are banned: seclusion is complete', fr:'Interdiction des navires portugais : la fermeture est complète' },
      { y:1657, zh:'明曆大火燒毀江戶大半', en:'The Great Meireki Fire destroys most of Edo', fr:'Le grand incendie de Meireki ravage Edo' },
      { y:1702, zh:'赤穗浪士為主君復仇', en:'The forty-seven rōnin of Akō avenge their lord', fr:'Les quarante-sept rōnin d’Akō vengent leur seigneur' },
      { y:1716, zh:'德川吉宗推行享保改革', en:'Tokugawa Yoshimune’s Kyōhō reforms', fr:'Réformes de Kyōhō de Tokugawa Yoshimune' },
      { y:1782, zh:'天明大饑荒（至 1788 年）', en:'The Great Tenmei Famine (to 1788)', fr:'La grande famine de Tenmei (jusqu’en 1788)' },
      { y:1853, zh:'培里率黑船來航', en:'Perry’s Black Ships arrive', fr:'Arrivée des navires noirs de Perry' },
      { y:1867, zh:'大政奉還', en:'The shogun returns power to the emperor', fr:'Le shogun restitue le pouvoir à l’empereur' },
    ],
    themes:{
      state:{ zh:'幕藩體制：將軍直轄約四分之一土地，其餘由兩百六十多個藩自治；大名每隔一年要到江戶居住，妻兒留在江戶作人質。', en:'Under the bakuhan system the shogun held about a quarter of the land and some 260 domains governed the rest; daimyō lived in Edo every other year and left their families there as hostages.', fr:'Sous le système bakuhan, le shogun tient environ un quart des terres et quelque 260 fiefs gouvernent le reste ; les daimyō résident à Edo une année sur deux et y laissent leur famille en otage.' },
      faith:{ zh:'寺請制度要求每戶登記於佛寺以證明不是基督徒；朱子學成為官方學問，國學則回頭研究《古事記》，為尊王思想鋪路。', en:'Every household had to register with a Buddhist temple to prove it was not Christian; Neo-Confucianism became official learning, while National Learning returned to the Kojiki and paved the way for reverence of the emperor.', fr:'Chaque foyer doit s’inscrire dans un temple bouddhique pour prouver qu’il n’est pas chrétien ; le néo-confucianisme devient doctrine officielle, tandis que les études nationales reviennent au Kojiki et préparent le culte de l’empereur.' },
      society:{ zh:'士農工商的身分秩序下，商人實際上越來越富有；大坂被稱為「天下的廚房」，五街道與航運網絡連結全國。', en:'Within the four-class order merchants grew ever richer; Osaka was “the kitchen of the realm”, and the Five Routes and coastal shipping linked the country.', fr:'Dans l’ordre des quatre états, les marchands s’enrichissent toujours plus ; Osaka est « la cuisine du pays », et les Cinq Routes et le cabotage relient le territoire.' },
      culture:{ zh:'元祿時代有松尾芭蕉的俳句、井原西鶴的小說與近松門左衛門的淨瑠璃；化政時代的浮世繪（北齋、廣重）與歌舞伎深受庶民喜愛。', en:'The Genroku era produced Bashō’s haiku, Saikaku’s fiction and Chikamatsu’s puppet plays; the later Bunka-Bunsei era brought the ukiyo-e of Hokusai and Hiroshige and popular kabuki.', fr:'L’ère Genroku voit les haïkus de Bashō, les récits de Saikaku et les pièces de marionnettes de Chikamatsu ; l’ère Bunka-Bunsei apporte les estampes de Hokusai et Hiroshige et le kabuki populaire.' },
      world:{ zh:'透過長崎出島接觸西方學問，「蘭學」發展出解剖學與天文學；十九世紀俄、英、美船隻接連出現，幕府最後簽訂不平等條約開港。', en:'Through Dejima in Nagasaki, “Dutch learning” brought Western anatomy and astronomy; in the nineteenth century Russian, British and American ships appeared, and the shogunate finally signed unequal treaties opening its ports.', fr:'Par Dejima, à Nagasaki, les « études hollandaises » apportent anatomie et astronomie occidentales ; au XIXᵉ siècle, navires russes, britanniques et américains se succèdent, et le shogunat signe finalement des traités inégaux ouvrant ses ports.' },
    }
  },
  {
    id:'meiji', icon:'🚂', start:1868, end:1926, world:'industrial',
    name:{ zh:'明治與大正', en:'Meiji and Taishō', fr:'Meiji et Taishō' },
    summary:{ zh:'明治維新以「富國強兵」、「殖產興業」為口號，廢藩置縣、廢除身分制度、實施徵兵與義務教育，派遣岩倉使節團考察歐美。1889 年頒布亞洲第一部近代憲法。日本在甲午戰爭與日俄戰爭中獲勝，取得台灣與朝鮮，成為列強之一。大正時代政黨政治與「大正民主」興起，普選法通過，但 1923 年關東大地震重創東京。',
      en:'The Meiji Restoration pursued “rich country, strong army” and industrial development: domains were replaced by prefectures, status distinctions abolished, conscription and compulsory schooling introduced, and the Iwakura Mission sent to study Europe and America. In 1889 Japan adopted Asia’s first modern constitution. Victories over China and Russia brought Taiwan and Korea and made Japan a great power. The Taishō era saw party government and “Taishō democracy”, including universal male suffrage, but the Great Kantō Earthquake of 1923 devastated Tokyo.',
      fr:'La restauration Meiji poursuit « pays riche, armée forte » et le développement industriel : les fiefs deviennent préfectures, les statuts sont abolis, conscription et école obligatoire instaurées, et la mission Iwakura part étudier l’Europe et l’Amérique. En 1889, le Japon adopte la première constitution moderne d’Asie. Ses victoires sur la Chine et la Russie lui apportent Taïwan et la Corée et en font une grande puissance. L’ère Taishō voit le gouvernement des partis et la « démocratie Taishō », dont le suffrage universel masculin, mais le grand séisme du Kantō de 1923 dévaste Tokyo.' },
    events:[
      { y:1868, zh:'明治維新；五箇條御誓文；江戶改稱東京', en:'The Meiji Restoration; the Charter Oath; Edo is renamed Tokyo', fr:'Restauration Meiji ; serment en cinq articles ; Edo devient Tokyo' },
      { y:1871, zh:'廢藩置縣；岩倉使節團出發', en:'Domains abolished for prefectures; the Iwakura Mission departs', fr:'Abolition des fiefs au profit des préfectures ; départ de la mission Iwakura' },
      { y:1872, zh:'新橋至橫濱鐵路通車；學制頒布', en:'The Shinbashi–Yokohama railway opens; the education system is established', fr:'Ouverture de la ligne Shinbashi–Yokohama ; création du système scolaire' },
      { y:1877, by:'Saigō Takamori', zh:'西南戰爭，西鄉隆盛敗亡', en:'The Satsuma Rebellion: Saigō Takamori is defeated', fr:'Rébellion de Satsuma : défaite de Saigō Takamori' },
      { y:1889, zh:'《大日本帝國憲法》頒布', en:'The Meiji Constitution is promulgated', fr:'Promulgation de la Constitution Meiji' },
      { y:1895, zh:'甲午戰爭勝利，取得台灣', en:'Victory over China; Taiwan is acquired', fr:'Victoire sur la Chine ; acquisition de Taïwan' },
      { y:1905, zh:'日俄戰爭勝利', en:'Victory in the Russo-Japanese War', fr:'Victoire dans la guerre russo-japonaise' },
      { y:1910, zh:'併吞朝鮮', en:'Annexation of Korea', fr:'Annexion de la Corée' },
      { y:1923, zh:'關東大地震', en:'The Great Kantō Earthquake', fr:'Le grand séisme du Kantō' },
      { y:1925, zh:'普通選舉法與治安維持法', en:'The Universal Suffrage Law and the Peace Preservation Law', fr:'Loi sur le suffrage universel et loi de préservation de la paix' },
    ],
    themes:{
      state:{ zh:'薩摩、長州出身的「元老」主導政府，伊藤博文起草憲法並成為首任首相；天皇被塑造成神聖不可侵犯的國家中心。', en:'Elder statesmen from Satsuma and Chōshū ran the government; Itō Hirobumi drafted the constitution and became the first prime minister, and the emperor was made the sacred, inviolable centre of the state.', fr:'Les « anciens » de Satsuma et de Chōshū dirigent l’État ; Itō Hirobumi rédige la Constitution et devient le premier Premier ministre, et l’empereur devient le centre sacré et inviolable de la nation.' },
      faith:{ zh:'神佛分離令引發廢佛毀釋，神道被改造成「國家神道」；1873 年解除基督教禁令。', en:'The separation of Shinto and Buddhism sparked attacks on temples, and Shinto was remade as State Shinto; the ban on Christianity was lifted in 1873.', fr:'La séparation du shintō et du bouddhisme provoque des destructions de temples, et le shintō devient shintō d’État ; l’interdiction du christianisme est levée en 1873.' },
      society:{ zh:'富岡製絲廠等官營工廠帶動工業化，財閥形成；武士失去俸祿，不滿者發動士族叛亂。', en:'State factories such as the Tomioka silk mill drove industrialisation and the zaibatsu emerged; samurai lost their stipends, and the discontented rose in rebellion.', fr:'Des usines d’État comme la filature de Tomioka lancent l’industrialisation et les zaibatsu apparaissent ; les samouraïs perdent leurs pensions, et les mécontents se révoltent.' },
      culture:{ zh:'「文明開化」帶來洋服、牛肉鍋與陽曆；夏目漱石、森鷗外開創近代文學，福澤諭吉提倡獨立自尊。', en:'“Civilisation and enlightenment” brought Western dress, beef hotpot and the solar calendar; Natsume Sōseki and Mori Ōgai founded modern literature, and Fukuzawa Yukichi preached independence of mind.', fr:'« Civilisation et lumières » apportent vêtements occidentaux, fondue de bœuf et calendrier solaire ; Natsume Sōseki et Mori Ōgai fondent la littérature moderne, et Fukuzawa Yukichi prône l’indépendance d’esprit.' },
      world:{ zh:'日本修改不平等條約、擊敗清朝與俄國，殖民台灣與朝鮮；一戰時趁機取得德國在山東與太平洋的權益。', en:'Japan revised the unequal treaties, defeated China and Russia, colonised Taiwan and Korea, and in the First World War seized Germany’s rights in Shandong and the Pacific.', fr:'Le Japon révise les traités inégaux, bat la Chine et la Russie, colonise Taïwan et la Corée, et s’empare pendant la Première Guerre mondiale des droits allemands au Shandong et dans le Pacifique.' },
    }
  },
  {
    id:'showawar', icon:'🎖️', start:1926, end:1945, world:'worldwar',
    name:{ zh:'昭和前期與戰爭', en:'Early Shōwa and the War', fr:'Le début de Shōwa et la guerre' },
    summary:{ zh:'昭和初年的金融恐慌與世界大蕭條重創農村，軍部與右翼勢力抬頭。1931 年關東軍發動九一八事變占領中國東北，日本退出國際聯盟；五一五事件與二二六事件讓政黨政治終結。1937 年全面侵華，1941 年偷襲珍珠港，戰線擴大到東南亞與太平洋。戰爭後期本土遭到大規模空襲，沖繩成為戰場，廣島與長崎遭原子彈轟炸，1945 年 8 月 15 日天皇廣播宣布投降。',
      en:'The financial panic of the late 1920s and the Great Depression devastated the countryside, and the military and the far right gained ground. In 1931 the Kwantung Army staged the Mukden Incident and seized Manchuria, and Japan left the League of Nations; the assassinations of 15 May 1932 and the mutiny of 26 February 1936 ended party government. Japan launched full-scale war on China in 1937 and attacked Pearl Harbor in 1941, spreading the war across Southeast Asia and the Pacific. In the final stage the home islands were heavily bombed, Okinawa became a battlefield, and Hiroshima and Nagasaki were destroyed by atomic bombs; on 15 August 1945 the emperor announced surrender by radio.',
      fr:'La panique financière de la fin des années 1920 et la Grande Dépression ruinent les campagnes, et l’armée et l’extrême droite progressent. En 1931, l’armée du Guandong provoque l’incident de Moukden et s’empare de la Mandchourie, et le Japon quitte la SDN ; l’assassinat du 15 mai 1932 et la mutinerie du 26 février 1936 mettent fin au gouvernement des partis. Le Japon lance la guerre totale contre la Chine en 1937 et attaque Pearl Harbor en 1941, étendant la guerre à l’Asie du Sud-Est et au Pacifique. À la fin, l’archipel est massivement bombardé, Okinawa devient un champ de bataille, Hiroshima et Nagasaki sont détruites par la bombe atomique ; le 15 août 1945, l’empereur annonce la capitulation à la radio.' },
    events:[
      { y:1927, zh:'昭和金融恐慌', en:'The Shōwa financial crisis', fr:'La crise financière de Shōwa' },
      { y:1931, zh:'九一八事變', en:'The Mukden Incident', fr:'L’incident de Moukden' },
      { y:1932, by:'Inukai Tsuyoshi', zh:'五一五事件，首相犬養毅遇刺', en:'The 15 May Incident: Prime Minister Inukai is assassinated', fr:'Incident du 15 mai : assassinat du Premier ministre Inukai' },
      { y:1933, zh:'退出國際聯盟', en:'Japan leaves the League of Nations', fr:'Le Japon quitte la SDN' },
      { y:1936, zh:'二二六事件', en:'The 26 February Incident', fr:'L’incident du 26 février' },
      { y:1937, zh:'中日戰爭全面爆發', en:'Full-scale war with China begins', fr:'Début de la guerre totale contre la Chine' },
      { y:1940, zh:'德義日三國同盟；大政翼贊會成立', en:'The Tripartite Pact; the Imperial Rule Assistance Association', fr:'Pacte tripartite ; Association de soutien à l’autorité impériale' },
      { y:1941, zh:'偷襲珍珠港，太平洋戰爭爆發', en:'Pearl Harbor and the Pacific War', fr:'Pearl Harbor et la guerre du Pacifique' },
      { y:1942, zh:'中途島海戰失利', en:'Defeat at Midway', fr:'Défaite de Midway' },
      { y:1945, zh:'東京大空襲；沖繩戰；原子彈；投降', en:'Firebombing of Tokyo; Okinawa; the atomic bombs; surrender', fr:'Bombardement de Tokyo ; Okinawa ; bombes atomiques ; capitulation' },
    ],
    themes:{
      state:{ zh:'軍部以「統帥權獨立」擺脫內閣控制，政黨被解散併入大政翼贊會，國家總動員法讓政府全面統制經濟與社會。', en:'The military escaped cabinet control by invoking the “independence of supreme command”; parties were dissolved into the Imperial Rule Assistance Association, and the National Mobilisation Law placed economy and society under state control.', fr:'L’armée échappe au cabinet en invoquant « l’indépendance du commandement suprême » ; les partis sont dissous dans l’Association de soutien, et la loi de mobilisation nationale place économie et société sous contrôle de l’État.' },
      faith:{ zh:'國家神道與天皇崇拜被推到極致，學校每天向天皇照片敬禮；殖民地也被要求參拜神社。', en:'State Shinto and emperor worship reached their extreme, with daily bows to the imperial portrait in schools; colonies were made to worship at shrines.', fr:'Shintō d’État et culte de l’empereur atteignent leur paroxysme, avec saluts quotidiens au portrait impérial dans les écoles ; les colonies doivent vénérer les sanctuaires.' },
      society:{ zh:'農村貧困讓有些家庭賣女兒，青年寄望軍隊與移民滿洲；戰爭後期糧食配給、學生出征與疏散兒童成為日常。', en:'Rural poverty drove some families to sell daughters, and young men looked to the army and to settling in Manchuria; late in the war rationing, student conscription and evacuated children were everyday life.', fr:'La misère rurale pousse des familles à vendre leurs filles, et les jeunes se tournent vers l’armée et la colonisation de la Mandchourie ; à la fin de la guerre, rationnement, mobilisation des étudiants et enfants évacués font le quotidien.' },
      culture:{ zh:'川端康成、谷崎潤一郎持續創作，但言論審查日益嚴格，許多作家被動員從事戰爭宣傳。', en:'Kawabata and Tanizaki kept writing, but censorship tightened and many writers were mobilised for war propaganda.', fr:'Kawabata et Tanizaki continuent d’écrire, mais la censure se resserre et de nombreux écrivains sont mobilisés pour la propagande.' },
      world:{ zh:'以「大東亞共榮圈」為名侵略亞洲各地，造成南京大屠殺、強徵勞工與慰安婦等嚴重戰爭罪行，至今仍影響日本與鄰國的關係。', en:'Under the banner of a “Greater East Asia Co-Prosperity Sphere” Japan invaded much of Asia, committing grave crimes such as the Nanjing Massacre, forced labour and the “comfort women” system, which still weigh on relations with its neighbours.', fr:'Sous la bannière d’une « sphère de coprospérité de la Grande Asie orientale », le Japon envahit une grande partie de l’Asie, commettant des crimes graves comme le massacre de Nankin, le travail forcé et le système des « femmes de réconfort », qui pèsent encore sur ses relations avec ses voisins.' },
    }
  },
  {
    id:'postwar', icon:'🚄', start:1945, end:1989, world:'coldwar',
    name:{ zh:'戰後與高度成長', en:'Occupation and High Growth', fr:'L’occupation et la haute croissance' },
    summary:{ zh:'麥克阿瑟領導的盟軍占領日本，推動非軍事化與民主化：天皇發表「人間宣言」，1947 年施行和平憲法，解散財閥、實施農地改革與婦女參政。1951 年簽訂舊金山和約與美日安保條約，隔年恢復主權。1955 年自民黨成立後長期執政，日本在 1960 年代以年均約一成的速度成長，舉辦東京奧運、開通新幹線，1968 年成為世界第二大經濟體。1980 年代後期則出現股市與地價狂飆的泡沫經濟。',
      en:'The Allied occupation under MacArthur pursued demilitarisation and democratisation: the emperor renounced his divinity, a pacifist constitution took effect in 1947, the zaibatsu were broken up, land reform carried out and women given the vote. The San Francisco Peace Treaty and the US–Japan Security Treaty were signed in 1951 and sovereignty restored the next year. The Liberal Democratic Party, founded in 1955, governed for decades; in the 1960s the economy grew about ten per cent a year, Tokyo hosted the Olympics and opened the Shinkansen, and in 1968 Japan became the world’s second-largest economy. The late 1980s brought a bubble in stocks and land prices.',
      fr:'L’occupation alliée dirigée par MacArthur poursuit démilitarisation et démocratisation : l’empereur renonce à sa divinité, une constitution pacifiste entre en vigueur en 1947, les zaibatsu sont démantelés, une réforme agraire menée et les femmes obtiennent le vote. Le traité de San Francisco et le traité de sécurité nippo-américain sont signés en 1951, et la souveraineté rétablie l’année suivante. Le Parti libéral-démocrate, fondé en 1955, gouverne pendant des décennies ; dans les années 1960, la croissance atteint environ 10 % par an, Tokyo accueille les Jeux et inaugure le Shinkansen, et en 1968 le Japon devient la deuxième économie mondiale. La fin des années 1980 voit une bulle boursière et foncière.' },
    events:[
      { y:1946, by:'Douglas MacArthur', zh:'天皇人間宣言；東京審判開始', en:'The emperor renounces divinity; the Tokyo Trials begin', fr:'L’empereur renonce à sa divinité ; début du procès de Tokyo' },
      { y:1947, zh:'《日本國憲法》施行', en:'The Constitution of Japan takes effect', fr:'Entrée en vigueur de la Constitution du Japon' },
      { y:1951, zh:'舊金山和約與美日安保條約', en:'The San Francisco Peace Treaty and the Security Treaty', fr:'Traité de San Francisco et traité de sécurité' },
      { y:1955, zh:'自由民主黨成立，「五五年體制」開始', en:'The LDP is formed: the “1955 system” begins', fr:'Fondation du PLD : début du « système de 1955 »' },
      { y:1956, zh:'加入聯合國', en:'Japan joins the United Nations', fr:'Le Japon entre à l’ONU' },
      { y:1960, zh:'反安保鬥爭；池田內閣提出所得倍增計畫', en:'Mass protests against the Security Treaty; Ikeda’s income-doubling plan', fr:'Manifestations contre le traité de sécurité ; plan de doublement des revenus d’Ikeda' },
      { y:1964, by:'Ikeda Hayato', zh:'東京奧運；東海道新幹線通車', en:'The Tokyo Olympics; the Tōkaidō Shinkansen opens', fr:'Jeux de Tokyo ; ouverture du Shinkansen du Tōkaidō' },
      { y:1970, zh:'大阪萬國博覽會', en:'Expo ’70 in Osaka', fr:'L’Exposition universelle d’Osaka' },
      { y:1972, zh:'沖繩歸還；中日建交', en:'Okinawa is returned; relations with China are established', fr:'Restitution d’Okinawa ; relations avec la Chine' },
      { y:1985, zh:'廣場協議，日圓大幅升值', en:'The Plaza Accord drives up the yen', fr:'Les accords du Plaza font monter le yen' },
    ],
    themes:{
      state:{ zh:'新憲法規定天皇是「國家的象徵」，第九條放棄戰爭；自民黨的派閥政治與官僚主導主導了戰後政局。', en:'The new constitution made the emperor “the symbol of the State” and Article 9 renounced war; LDP factions and powerful bureaucrats dominated post-war politics.', fr:'La nouvelle constitution fait de l’empereur « le symbole de l’État » et l’article 9 renonce à la guerre ; factions du PLD et hauts fonctionnaires dominent la vie politique.' },
      faith:{ zh:'政教分離，國家神道被廢除；創價學會等新興宗教快速成長，並組成公明黨參與政治。', en:'Religion and state were separated and State Shinto abolished; new religions such as Sōka Gakkai grew fast and founded the Kōmeitō party.', fr:'Religion et État sont séparés et le shintō d’État aboli ; de nouvelles religions comme la Sōka Gakkai croissent vite et fondent le parti Kōmeitō.' },
      society:{ zh:'終身雇用與年功序列成為大企業的特色，電視、洗衣機與冰箱「三種神器」走入家庭；水俁病等公害引發環保運動。', en:'Lifetime employment and seniority pay marked big companies, and the “three sacred treasures” of TV, washing machine and fridge entered homes; pollution diseases such as Minamata sparked environmental movements.', fr:'Emploi à vie et salaire à l’ancienneté marquent les grandes entreprises, et les « trois trésors sacrés », télévision, lave-linge et réfrigérateur, entrent dans les foyers ; les maladies de la pollution comme celle de Minamata suscitent le mouvement écologiste.' },
      culture:{ zh:'黑澤明的電影、手塚治虫的漫畫、哥吉拉與後來的任天堂，川端康成在 1968 年獲得諾貝爾文學獎。', en:'Kurosawa’s films, Tezuka Osamu’s manga, Godzilla and later Nintendo; Kawabata Yasunari won the Nobel Prize in Literature in 1968.', fr:'Les films de Kurosawa, les mangas de Tezuka Osamu, Godzilla puis Nintendo ; Kawabata Yasunari reçoit le prix Nobel de littérature en 1968.' },
      world:{ zh:'在美國保護下專注經濟，以汽車與電子產品席捲全球市場，1980 年代與美國發生貿易摩擦。', en:'Under US protection Japan focused on the economy, conquering world markets with cars and electronics, which led to trade friction with the United States in the 1980s.', fr:'Sous la protection américaine, le Japon se concentre sur l’économie et conquiert les marchés mondiaux avec ses voitures et son électronique, d’où des frictions commerciales avec les États-Unis dans les années 1980.' },
    }
  },
  {
    id:'heisei', icon:'🗼', start:1989, end:2026, world:'contemporary',
    name:{ zh:'平成與令和', en:'Heisei and Reiwa', fr:'Heisei et Reiwa' },
    summary:{ zh:'1990 年代初泡沫經濟破滅，日本進入「失落的三十年」：通貨緊縮、銀行危機與非正規雇用增加。1995 年阪神大地震與地鐵沙林毒氣事件動搖社會的安全感；2011 年東日本大地震與福島核災造成近兩萬人死亡或失蹤。安倍晉三以「安倍經濟學」與安保法制成為任期最長的首相，2022 年遇刺身亡。2019 年德仁天皇即位，改元令和；2025 年高市早苗成為第一位女性首相。',
      en:'The bubble burst in the early 1990s and Japan entered its “lost decades” of deflation, banking crises and the spread of insecure employment. The Kobe earthquake and the Tokyo subway sarin attack of 1995 shook the country’s sense of safety, and the 2011 Tōhoku earthquake, tsunami and Fukushima nuclear disaster left nearly twenty thousand dead or missing. Abe Shinzō became the longest-serving prime minister with “Abenomics” and new security laws, and was assassinated in 2022. Emperor Naruhito acceded in 2019, opening the Reiwa era, and in 2025 Takaichi Sanae became the first woman prime minister.',
      fr:'La bulle éclate au début des années 1990, et le Japon entre dans ses « décennies perdues » : déflation, crises bancaires et essor de l’emploi précaire. Le séisme de Kobe et l’attentat au sarin du métro de Tokyo en 1995 ébranlent le sentiment de sécurité, et le séisme, le tsunami et la catastrophe nucléaire de Fukushima en 2011 font près de vingt mille morts et disparus. Abe Shinzō devient le Premier ministre resté le plus longtemps en poste avec les « Abenomics » et de nouvelles lois de sécurité, avant d’être assassiné en 2022. L’empereur Naruhito monte sur le trône en 2019, ouvrant l’ère Reiwa, et en 2025 Takaichi Sanae devient la première femme Première ministre.' },
    events:[
      { y:1989, zh:'昭和天皇駕崩，改元平成；日經指數創歷史高點', en:'Emperor Shōwa dies and Heisei begins; the Nikkei hits a record high', fr:'Mort de l’empereur Shōwa et début de Heisei ; le Nikkei atteint un record' },
      { y:1993, zh:'自民黨下台，細川非自民聯合政府成立', en:'The LDP loses power to Hosokawa’s coalition', fr:'Le PLD perd le pouvoir au profit de la coalition Hosokawa' },
      { y:1995, zh:'阪神大地震；地鐵沙林毒氣事件', en:'The Kobe earthquake; the sarin attack on the Tokyo subway', fr:'Séisme de Kobe ; attentat au sarin dans le métro de Tokyo' },
      { y:2009, zh:'民主黨贏得大選，政黨輪替', en:'The Democratic Party wins power', fr:'Le Parti démocrate arrive au pouvoir' },
      { y:2011, zh:'東日本大地震與福島核災', en:'The Great East Japan Earthquake and Fukushima', fr:'Le grand séisme de l’Est du Japon et Fukushima' },
      { y:2012, zh:'安倍晉三重返首相', en:'Abe Shinzō returns as prime minister', fr:'Retour d’Abe Shinzō au poste de Premier ministre' },
      { y:2019, zh:'德仁天皇即位，改元令和', en:'Emperor Naruhito accedes: the Reiwa era begins', fr:'Avènement de l’empereur Naruhito : début de Reiwa' },
      { y:2021, by:'Suga Yoshihide', zh:'延期一年的東京奧運在無觀眾下舉行', en:'The postponed Tokyo Olympics are held without spectators', fr:'Les Jeux de Tokyo, reportés, ont lieu sans spectateurs' },
      { y:2022, zh:'安倍晉三在奈良遇刺', en:'Abe Shinzō is assassinated in Nara', fr:'Abe Shinzō est assassiné à Nara' },
      { y:2025, zh:'大阪關西萬博；高市早苗成為首位女性首相', en:'Expo 2025 in Osaka; Takaichi Sanae becomes the first woman prime minister', fr:'Exposition universelle d’Osaka ; Takaichi Sanae devient la première femme Première ministre' },
    ],
    themes:{
      state:{ zh:'1994 年選舉制度改為小選區比例代表並立制，政黨重組頻繁；首相更替快速，安倍與小泉是少數長期政權。', en:'In 1994 the electoral system changed to single-member districts plus proportional representation, and parties reshuffled often; prime ministers came and went quickly, with Koizumi and Abe the rare long-lasting ones.', fr:'En 1994, le mode de scrutin devient mixte, uninominal et proportionnel, et les partis se recomposent souvent ; les Premiers ministres se succèdent vite, Koizumi et Abe faisant figure d’exceptions durables.' },
      faith:{ zh:'奧姆真理教事件讓社會對新興宗教充滿戒心；安倍遇刺後，統一教與政界的關係成為重大爭議。', en:'The Aum Shinrikyō attack made society wary of new religions, and after Abe’s assassination the Unification Church’s ties to politicians became a major scandal.', fr:'L’attentat d’Aum Shinrikyō rend la société méfiante envers les nouvelles religions, et après l’assassinat d’Abe les liens de l’Église de l’Unification avec les politiques font scandale.' },
      society:{ zh:'少子高齡化與人口減少是最大挑戰，人口在 2008 年左右達到高峰後開始下降；外國勞工與觀光客大幅增加。', en:'An ageing, shrinking population is the greatest challenge, with population falling since peaking around 2008; foreign workers and tourists have increased greatly.', fr:'Le vieillissement et le déclin démographique sont le principal défi, la population reculant depuis son pic vers 2008 ; travailleurs étrangers et touristes se multiplient.' },
      culture:{ zh:'宮崎駿的動畫、村上春樹的小說、電玩與「酷日本」流行文化風靡全球，和食在 2013 年列入無形文化遺產。', en:'Miyazaki’s films, Murakami’s novels, video games and “Cool Japan” pop culture swept the world, and washoku cuisine joined UNESCO’s intangible heritage list in 2013.', fr:'Les films de Miyazaki, les romans de Murakami, les jeux vidéo et la culture pop « Cool Japan » conquièrent le monde, et la cuisine washoku entre au patrimoine immatériel de l’UNESCO en 2013.' },
      world:{ zh:'自衛隊開始參與海外維和，2015 年安保法制允許有限度的集體自衛權；面對中國崛起與北韓核武，日本強化美日同盟並大幅增加國防預算。', en:'The Self-Defence Forces joined UN peacekeeping, and 2015 security laws allowed limited collective self-defence; facing China’s rise and North Korean nuclear weapons, Japan strengthened the US alliance and sharply increased defence spending.', fr:'Les Forces d’autodéfense participent au maintien de la paix, et les lois de 2015 autorisent une légitime défense collective limitée ; face à la Chine et aux armes nucléaires nord-coréennes, le Japon renforce l’alliance américaine et augmente fortement son budget de défense.' },
    }
  },
  ]
},
];

const CX_UI = {
  zh:{ tab:'國別史', head:'國別史', sub:'挑一個國家，沿著「時代」與「主題」兩條軸線閱讀它的歷史。',
       more:'更多國家陸續加入', linear:'線性敘事', linearDesc:'依時代順序閱讀，每個時期附上五個主題切面。',
       thematic:'主題敘事', thematicDesc:'挑一條主題線索，看它如何貫穿每個時代。',
       events:'關鍵事件', facets:'主題切面', trivia:'小知識．在哪裡看得到', where:'在地圖上查看', rulers:'統治者與領導人', chron:'統治者與大事', power:'誰掌權', turn:'轉折', stagesOpen:'展開全部', stagesClose:'收合全部', seeWorld:'在世界時間軸中查看', toPeriod:'回到這個時期', now:'至今',
       ptFarL:'極左', ptL:'左派', ptC:'中間', ptR:'右派', ptFarR:'極右', ptRoots:'前身與演變', ptLeaders:'代表人物', ptPres:'出身的總統', ptNow:'現況', ptHist:'歷史政黨', ptSpec:'政治光譜（點選政黨看介紹）',
       follow:'沿這條主題讀下去', periods:'個時期', c:'約 ',
       cities:'城市地圖', citiesDesc:'點選地圖上的城市，看它的歷史與旅遊時值得看的地方。', cityTl:'城市年表', citySee:'旅遊時看這些', cityMap:'城市地圖', cityNone:'這個國家的城市還在整理中。' },
  en:{ tab:'Countries', head:'Country Histories', sub:'Pick a country and read its history along two axes: time and theme.',
       more:'More countries coming', linear:'Linear', linearDesc:'Read period by period, each with five thematic facets.',
       thematic:'Thematic', thematicDesc:'Follow one theme as it runs through every period.',
       events:'Key events', facets:'Thematic facets', trivia:'Did you know? Where to see it', where:'Open on the map', rulers:'Rulers and leaders', chron:'Rulers and key events', power:'Who held power', turn:'Turning point', stagesOpen:'Expand all', stagesClose:'Collapse all', seeWorld:'See in the world timeline', toPeriod:'Back to this period', now:'present',
       ptFarL:'Far left', ptL:'Left', ptC:'Centre', ptR:'Right', ptFarR:'Far right', ptRoots:'Origins and lineage', ptLeaders:'Key figures', ptPres:'Presidents', ptNow:'Today', ptHist:'Historical party', ptSpec:'The political spectrum (tap a party to read about it)',
       follow:'Follow this theme', periods:'periods', c:'c. ',
       cities:'City map', citiesDesc:'Tap a city on the map to read its history and what to see when you visit.', cityTl:'City timeline', citySee:'What to see', cityMap:'City map', cityNone:'Cities for this country are on the way.' },
  fr:{ tab:'Par pays', head:'Histoires nationales', sub:'Choisissez un pays et lisez son histoire selon deux axes : le temps et les thèmes.',
       more:'D’autres pays à venir', linear:'Récit linéaire', linearDesc:'Lire période par période, chacune avec cinq angles thématiques.',
       thematic:'Récit thématique', thematicDesc:'Suivre un thème à travers toutes les périodes.',
       events:'Événements clés', facets:'Angles thématiques', trivia:'Le saviez-vous ? Où le voir', where:'Voir sur la carte', rulers:'Souverains et dirigeants', chron:'Souverains et événements clés', power:'Qui détient le pouvoir', turn:'Tournant', stagesOpen:'Tout déplier', stagesClose:'Tout replier', seeWorld:'Voir dans la frise mondiale', toPeriod:'Revenir à cette période', now:'aujourd’hui',
       ptFarL:'Extrême gauche', ptL:'Gauche', ptC:'Centre', ptR:'Droite', ptFarR:'Extrême droite', ptRoots:'Origines et filiation', ptLeaders:'Figures', ptPres:'Présidents issus du parti', ptNow:'Aujourd’hui', ptHist:'Parti historique', ptSpec:'L’échiquier politique (touchez un parti pour le découvrir)',
       follow:'Suivre ce thème', periods:'périodes', c:'v. ',
       cities:'Carte des villes', citiesDesc:'Touchez une ville sur la carte pour lire son histoire et ce qu’il faut y voir.', cityTl:'Chronologie de la ville', citySee:'À voir sur place', cityMap:'Carte des villes', cityNone:'Les villes de ce pays arrivent bientôt.' },
};

/* ─── state ─── */
const CX_KEY = 'wh_country_view';
let cx = { country:'france', mode:'linear', theme:'state', city:'' };
try {
  const s = JSON.parse(localStorage.getItem(CX_KEY) || 'null');
  if (s && typeof s === 'object') cx = Object.assign(cx, s);
} catch (e) { /* storage unavailable */ }
if (!COUNTRIES.some(c => c.id === cx.country)) cx.country = COUNTRIES[0].id;
if (!CX_THEMES.some(t => t.id === cx.theme)) cx.theme = CX_THEMES[0].id;
if (['linear', 'thematic', 'cities'].indexOf(cx.mode) < 0) cx.mode = 'linear';
function cxSave() { try { localStorage.setItem(CX_KEY, JSON.stringify(cx)); } catch (e) {} }

function cxU(k) { return (CX_UI[LANG] || CX_UI.zh)[k]; }
function cxYear(y, approx) {
  const pre = approx ? cxU('c') : '';
  if (y < 0) {
    if (LANG === 'en') return pre + Math.abs(y) + ' BC';
    if (LANG === 'fr') return pre + Math.abs(y) + ' av. J.-C.';
    return pre + '前 ' + Math.abs(y);
  }
  return pre + y;
}
function cxRange(p) { return fmtYear(p.start) + ' — ' + fmtYear(p.end); }
/* a theme as the current country tells it: a country may rename a thread or
   rewrite its intro through `threads` (e.g. “France & the World” → “Britain & the World”) */
function cxTheme(id) {
  const base = CX_THEMES.find(t => t.id === id);
  const c = COUNTRIES.find(k => k.id === cx.country);
  const o = c && c.threads && c.threads[id];
  return o ? Object.assign({}, base, o) : base;
}
function cxThemes() { return CX_THEMES.map(t => cxTheme(t.id)); }

/* a date written for the reader's language: 14 July 1789, 1789年7月14日, 14 juillet 1789 */
function cxDate(s) {
  const p = s.split('-').map(Number);
  const loc = { zh:'zh-TW', en:'en-GB', fr:'fr-FR' }[LANG] || 'zh-TW';
  const o = { year:'numeric', timeZone:'UTC' };
  if (p[1]) o.month = 'long';
  if (p[2]) o.day = 'numeric';
  return new Intl.DateTimeFormat(loc, o).format(new Date(Date.UTC(p[0], (p[1] || 1) - 1, p[2] || 1)));
}

/* one period read in finer stages, each folded open on demand */
function cxStages(pid) {
  const data = ((typeof CX_STAGES !== 'undefined' && CX_STAGES[cx.country]) || {})[pid];
  if (!data) return '';
  const L = Math.max(0, ['zh', 'en', 'fr'].indexOf(LANG));
  return '<div class="cx-stages"><div class="cx-label cx-stages-h"><span>' + T(data.title) + '</span>'
    + '<button class="cx-link cx-st-all" onclick="cxToggleStages(\'' + pid + '\')">' + cxU('stagesOpen') + '</button></div>'
    + data.list.map((s, i) =>
        '<details class="cx-stage"><summary><span class="cx-st-n">' + (i + 1) + '</span>'
        + '<span class="cx-st-t">' + T(s.name) + '</span>'
        + '<span class="cx-st-y">' + cxDate(s.a) + ' – ' + (s.b ? cxDate(s.b) : cxU('now')) + '</span></summary>'
        + '<div class="cx-st-body">'
        + '<div class="cx-st-power"><b>' + cxU('power') + '</b>' + T(s.power) + '</div>'
        + '<p>' + T(s.summary) + '</p>'
        + '<ul class="cx-ev cx-st-ev">' + s.ev.map(e =>
            '<li><span class="cx-ev-y">' + cxDate(e[0]) + '</span><span>' + e[1][L] + '</span></li>').join('') + '</ul>'
        + (s.turn ? '<div class="cx-st-turn"><b>' + cxU('turn') + '</b>' + T(s.turn) + '</div>' : '')
        + '</div></details>').join('')
    + '</div>';
}
function cxToggleStages(pid) {
  const root = document.getElementById('cx-p-' + pid);
  if (!root) return;
  const ds = [...root.querySelectorAll('details.cx-stage')];
  const open = ds.some(d => !d.open);
  ds.forEach(d => { d.open = open; });
  const b = root.querySelector('.cx-st-all');
  if (b) b.textContent = cxU(open ? 'stagesClose' : 'stagesOpen');
}

/* who ruled in this period, and what they did */
function cxRulers(pid) {
  const list = ((typeof CX_RULERS !== 'undefined' && CX_RULERS[cx.country]) || {})[pid] || [];
  if (!list.length) return '';
  const L = ['zh', 'en', 'fr'].indexOf(LANG) < 0 ? 0 : ['zh', 'en', 'fr'].indexOf(LANG);
  return '<div class="cx-label">' + cxU('rulers') + '</div><ul class="cx-rulers">'
    + list.map(r => {
        const yrs = r[0] === r[1] ? cxYear(r[0]) : cxYear(r[0]) + '–' + (r[1] >= 2026 ? fmtYear(r[1]) : cxYear(r[1]));
        return '<li><span class="cx-ru-y">' + yrs + '</span><div><b>' + r[2][L] + '</b><p>' + r[3][L] + '</p></div></li>';
      }).join('') + '</ul>';
}

/* rulers and key events woven into one chronology: each event sits under
   whoever ruled when it happened. On overlaps the most recent accession wins;
   a ruler marked { side:true } (a king of Scotland beside the English line)
   only hosts events no main ruler covers, and an event may name its host with
   `by` (the ruler's English name) where the year alone is ambiguous.
   Events outside every reign stand on their own, in date order. */
function cxChron(p) {
  const rulers = (((typeof CX_RULERS !== 'undefined' && CX_RULERS[cx.country]) || {})[p.id] || [])
    .map((r, i) => ({ r, i, ev: [] }));
  const L = ['zh', 'en', 'fr'].indexOf(LANG) < 0 ? 0 : ['zh', 'en', 'fr'].indexOf(LANG);
  const evLi = e => '<li><span class="cx-ev-y">' + cxYear(e.y, e.c) + '</span><span>' + (e[LANG] || e.zh) + '</span></li>';
  const loose = [];
  [...p.events].sort((x, y) => x.y - y.y).forEach(e => {
    let host = e.by ? rulers.find(x => x.r[2][1] === e.by) || null : null;
    if (!host) {
      const inReign = rulers.filter(x => e.y >= x.r[0] && e.y <= x.r[1]);
      const main = inReign.filter(x => !(x.r[4] && x.r[4].side));
      (main.length ? main : inReign).forEach(x => { if (!host || x.r[0] >= host.r[0]) host = x; });
    }
    (host ? host.ev : loose).push(e);
  });
  if (!rulers.length) return '<div class="cx-label">' + cxU('events') + '</div><ul class="cx-ev">' + loose.map(evLi).join('') + '</ul>';
  const items = rulers.map(x => ({ y: x.r[0], o: 0, i: x.i, x }))
    .concat(loose.map((e, i) => ({ y: e.y, o: 1, i, e })))
    .sort((a, b) => a.y - b.y || a.o - b.o || a.i - b.i);
  return '<div class="cx-label">' + cxU('chron') + '</div><ul class="cx-rulers cx-chron">'
    + items.map(it => {
        if (it.e) return '<li class="cx-ch-ev"><span class="cx-ru-y">' + cxYear(it.e.y, it.e.c) + '</span><div><span>' + (it.e[LANG] || it.e.zh) + '</span></div></li>';
        const r = it.x.r;
        const yrs = r[0] === r[1] ? cxYear(r[0]) : cxYear(r[0]) + '–' + (r[1] >= 2026 ? fmtYear(r[1]) : cxYear(r[1]));
        return '<li><span class="cx-ru-y">' + yrs + '</span><div><b>' + r[2][L] + '</b><p>' + r[3][L] + '</p>'
          + (it.x.ev.length ? '<ul class="cx-ev cx-ch-sub">' + it.x.ev.map(evLi).join('') + '</ul>' : '')
          + '</div></li>';
      }).join('') + '</ul>';
}

/* political parties of one period: a left-right spectrum with a dot per
   party (staggered into rows so labels do not collide), then a card each */
function cxParties(pid) {
  const d = typeof CX_PARTIES !== 'undefined' && CX_PARTIES[cx.country];
  if (!d || d.period !== pid) return '';
  const list = [...d.list].sort((a, b) => a.pos - b.pos);
  const x = p => (p.pos + 3) / 6 * 100;
  const rows = [];
  const dots = list.map(p => {
    let r = rows.findIndex(last => x(p) - last > 13);
    if (r < 0) { r = rows.length; rows.push(0); }
    rows[r] = x(p);
    return '<button class="cx-pt-dot' + (p.hist ? ' hist' : '') + '" style="left:' + x(p).toFixed(1) + '%;top:' + (r * 30) + 'px;--pc:' + p.color + '"'
      + ' onclick="document.getElementById(\'cx-pt-' + p.id + '\').scrollIntoView({behavior:\'smooth\',block:\'center\'})" title="' + T(p.name) + '">' + p.abbr + '</button>';
  }).join('');
  const axis = (d.axis || ['ptFarL', 'ptL', 'ptC', 'ptR', 'ptFarR']).map(k => '<span>' + (typeof k === 'string' ? cxU(k) : T(k)) + '</span>').join('');
  const row = (k, v, label) => v ? '<dt>' + (label ? T(label) : cxU(k)) + '</dt><dd>' + T(v) + '</dd>' : '';
  const cards = list.map(p =>
    '<article class="cx-pt' + (p.hist ? ' hist' : '') + '" id="cx-pt-' + p.id + '" style="--pc:' + p.color + '">'
    + '<header><span class="cx-pt-abbr">' + p.abbr + '</span><div><h4>' + T(p.name) + '</h4>'
    + '<div class="cx-pt-meta">' + p.years + ' · ' + T(p.lean) + (p.hist ? ' · ' + cxU('ptHist') : '') + '</div></div></header>'
    + '<p>' + T(p.text) + '</p>'
    + '<dl>' + row('ptRoots', p.roots) + row('ptLeaders', p.leaders) + row('ptPres', p.pres, d.presLabel) + row('ptNow', p.now) + '</dl>'
    + '</article>').join('');
  return '<div class="cx-label">' + T(d.title) + '</div>'
    + '<p class="cx-pt-intro">' + T(d.intro) + '</p>'
    + (d.noSpec ? '' : '<div class="cx-pt-spec-l">' + (d.spec ? T(d.spec) : cxU('ptSpec')) + '</div>'
    + '<div class="cx-pt-spec"><div class="cx-pt-dots" style="height:' + (rows.length * 30 + 6) + 'px">' + dots + '</div>'
    + '<div class="cx-pt-bar"' + (d.bar ? ' style="background:' + d.bar + '"' : '') + '></div><div class="cx-pt-axis">' + axis + '</div></div>')
    + '<div class="cx-pt-grid">' + cards + '</div>';
}

/* place spectrum labels in rows using their real rendered widths, so that
   long labels (CDU/CSU, UDF・MoDem) never overlap on narrow screens */
function cxLayoutParties() {
  document.querySelectorAll('.cx-pt-dots').forEach(box => {
    const W = box.clientWidth, ends = [];
    box.querySelectorAll('.cx-pt-dot').forEach(dot => {
      const c = parseFloat(dot.style.left) / 100 * W, w = dot.offsetWidth;
      let r = ends.findIndex(e => e + 6 < c - w / 2);
      if (r < 0) { r = ends.length; ends.push(0); }
      ends[r] = c + w / 2;
      dot.style.top = (r * 30) + 'px';
    });
    box.style.height = (ends.length * 30 + 6) + 'px';
  });
}
window.addEventListener('resize', () => requestAnimationFrame(cxLayoutParties));

/* little-known facts, each tagged with the place where you can still see the thing */
function cxTrivia(pid, themeId) {
  const all = ((typeof CX_TRIVIA !== 'undefined' && CX_TRIVIA[cx.country]) || {})[pid] || [];
  const list = themeId ? all.filter(x => x.theme === themeId) : all;
  if (!list.length) return '';
  return '<div class="cx-label">' + cxU('trivia') + '</div><div class="cx-trivia">'
    + list.map(x => {
        const th = cxTheme(x.theme);
        const url = x.q ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(x.q) : '';
        const at = T(x.at);
        return '<div class="cx-tv" style="--tc:' + th.color + '">'
          + '<div class="cx-tv-h"><span class="cx-tv-ic">' + x.icon + '</span>' + T(x.title) + '</div>'
          + (themeId ? '' : '<div class="cx-tv-tag">' + T(th.name) + '</div>')
          + '<p>' + T(x.text) + '</p>'
          + (url
              ? '<a class="cx-where" href="' + url + '" target="_blank" rel="noopener noreferrer" title="' + cxU('where') + '">📍 ' + at + '<span class="cx-where-go">' + cxU('where') + ' ↗</span></a>'
              : '<div class="cx-where plain">📍 ' + at + '</div>')
          + '</div>';
      }).join('') + '</div>';
}

/* ─── render ─── */
function renderCountries() {
  const box = document.getElementById('view-countries');
  if (!box) return;
  const tab = document.querySelector('#vtab-countries .vt-txt');
  if (tab) tab.textContent = cxU('tab');

  const c = COUNTRIES.find(k => k.id === cx.country);
  const P = c.periods;

  let html =
    '<div id="mvx-head">'
    + '<div class="orn"><div class="l"></div><span class="g">✦</span><div class="r"></div></div>'
    + '<h2>' + cxU('head') + '</h2>'
    + '<p>' + cxU('sub') + '</p>'
    + '</div>';

  /* country filter */
  html += '<div class="cx-countries">'
    + COUNTRIES.map(k =>
        '<button class="chip' + (k.id === cx.country ? ' active' : '') + '" onclick="cxSet({country:\'' + k.id + '\'})"'
        + ' aria-pressed="' + (k.id === cx.country) + '">'
        + '<span class="cx-flag ' + k.flag + '"></span>' + T(k.name) + '</button>').join('')
    + '<span class="cx-more">' + cxU('more') + '</span></div>';

  /* intro */
  html += '<section class="cx-intro">'
    + '<div class="cx-intro-head"><span class="cx-flag big ' + c.flag + '"></span>'
    + '<div><h3>' + T(c.name) + '</h3><div class="cx-yrs">' + fmtYear(P[0].start) + ' — ' + fmtYear(P[P.length - 1].end)
    + ' · ' + P.length + ' ' + cxU('periods') + '</div></div></div>'
    + '<p>' + T(c.intro) + '</p></section>';

  /* the linear spine: one segment per period */
  html += '<div class="cx-strip" role="list">'
    + P.map((p, i) =>
        '<button class="cx-seg" role="listitem" onclick="cxGoPeriod(\'' + p.id + '\')" title="' + T(p.name) + '">'
        + '<span class="cx-seg-ic">' + p.icon + '</span>'
        + '<span class="cx-seg-y">' + cxYear(p.start) + '</span></button>').join('')
    + '</div>';

  /* narrative mode */
  html += '<div class="cx-modes" role="tablist">'
    + ['linear', 'thematic', 'cities'].map(m =>
        '<button class="cx-mode' + (cx.mode === m ? ' active' : '') + '" role="tab" aria-selected="' + (cx.mode === m) + '"'
        + ' onclick="cxSet({mode:\'' + m + '\'})">'
        + '<span class="cx-mode-t">' + ({ linear:'↓ ', thematic:'⇢ ', cities:'⌖ ' })[m] + cxU(m) + '</span>'
        + '<span class="cx-mode-d">' + cxU(m + 'Desc') + '</span></button>').join('')
    + '</div>';

  html += cx.mode === 'linear' ? cxLinear(P) : cx.mode === 'thematic' ? cxThematic(P) : cxCities(c, P);
  box.innerHTML = html;
  requestAnimationFrame(cxLayoutParties);
}

function cxLinear(P) {
  return '<div class="cx-tl">' + P.map(p =>
    '<section class="cx-period" id="cx-p-' + p.id + '">'
    + '<div class="cx-node">' + p.icon + '</div>'
    + '<div class="cx-card">'
    + '<div class="cx-yrs">' + cxRange(p) + '</div>'
    + '<h3>' + T(p.name) + '</h3>'
    + '<p class="cx-sum">' + T(p.summary) + '</p>'
    + cxStages(p.id)
    + cxChron(p)
    + cxParties(p.id)
    + '<div class="cx-label">' + cxU('facets') + '</div>'
    + '<div class="cx-facets">' + cxThemes().map(t =>
        '<div class="cx-facet" style="--tc:' + t.color + '">'
        + '<button class="cx-facet-h" onclick="cxSet({mode:\'thematic\',theme:\'' + t.id + '\'},\'' + p.id + '\')" title="' + cxU('follow') + '">'
        + '<span>' + t.icon + '</span>' + T(t.name) + '<span class="cx-arr">⇢</span></button>'
        + '<p>' + T(p.themes[t.id]) + '</p></div>').join('') + '</div>'
    + cxTrivia(p.id, null)
    + (p.world ? '<button class="cx-link" onclick="goHist(\'' + p.world + '\')">◷ ' + cxU('seeWorld') + '</button>' : '')
    + '</div></section>').join('') + '</div>';
}

function cxThematic(P) {
  const th = cxTheme(cx.theme);
  return '<div class="cx-themes">' + cxThemes().map(t =>
      '<button class="chip' + (t.id === cx.theme ? ' active' : '') + '" onclick="cxSet({theme:\'' + t.id + '\'})"'
      + ' aria-pressed="' + (t.id === cx.theme) + '">'
      + '<span class="dot" style="background:' + t.color + '"></span>' + t.icon + ' ' + T(t.name) + '</button>').join('')
    + '</div>'
    + '<div class="cx-theme-intro" style="--tc:' + th.color + '"><span class="cx-theme-ic">' + th.icon + '</span>'
    + '<div><h3>' + T(th.name) + '</h3><p>' + T(th.intro) + '</p></div></div>'
    + '<div class="cx-tl thematic" style="--tc:' + th.color + '">' + P.map(p =>
        '<section class="cx-period" id="cx-p-' + p.id + '">'
        + '<div class="cx-node">' + p.icon + '</div>'
        + '<div class="cx-card slim">'
        + '<div class="cx-yrs">' + cxRange(p) + ' · ' + T(p.name) + '</div>'
        + '<p>' + T(p.themes[th.id]) + '</p>'
        + (th.id === 'state' ? cxRulers(p.id) : '')
        + cxTrivia(p.id, th.id)
        + '<button class="cx-link" onclick="cxSet({mode:\'linear\'},\'' + p.id + '\')">↑ ' + cxU('toPeriod') + '</button>'
        + '</div></section>').join('') + '</div>';
}

/* the city map: an outline of the country with a pin per city, and a panel
   with the chosen city's story, its timeline (each line linked back to the
   national period) and the places worth seeing on a visit */
function cxCities(c, P) {
  const list = (typeof CX_CITIES !== 'undefined' && CX_CITIES[c.id]) || [];
  const map = typeof CX_MAPS !== 'undefined' && CX_MAPS[c.id];
  if (!list.length || !map) return '<p class="cx-city-none">' + cxU('cityNone') + '</p>';
  const city = list.find(k => k.id === cx.city) || list[0];
  const [x0, y0, x1, y1] = map.box;
  const cos = Math.cos((y0 + y1) / 2 * Math.PI / 180), sc = map.w / ((x1 - x0) * cos);
  const pt = ([lon, lat]) => [(lon - x0) * cos * sc, (y1 - lat) * sc];
  const per = id => P.find(p => p.id === id);
  const go = id => 'cxSet({city:\'' + id + '\'})';
  const lab = { r:[12, 5, 'start'], l:[-12, 5, 'end'], t:[0, -13, 'middle'], b:[0, 23, 'middle'], tl:[-8, -12, 'end'], bl:[-9, 19, 'end'], br:[9, 19, 'start'] };

  const pins = list.map(k => {
    const [x, y] = pt(k.ll).map(v => Math.round(v * 10) / 10);
    const [dx, dy, anchor] = lab[k.lab] || lab.r;
    return '<g class="cx-pin' + (k === city ? ' active' : '') + '" tabindex="0" role="button" aria-label="' + T(k.name) + '"'
      + ' onclick="' + go(k.id) + '" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();' + go(k.id) + '}">'
      + '<circle class="cx-pin-halo" cx="' + x + '" cy="' + y + '" r="15"/>'
      + '<circle class="cx-pin-dot" cx="' + x + '" cy="' + y + '" r="6"/>'
      + '<text x="' + (x + dx) + '" y="' + (y + dy) + '" text-anchor="' + anchor + '">' + T(k.name) + '</text></g>';
  }).join('');

  const mapBox = '<div class="cx-map-box">'
    + '<svg class="cx-map" viewBox="0 0 ' + map.w + ' ' + map.h + '" role="group" aria-label="' + cxU('cityMap') + ' · ' + T(c.name) + '">'
    + '<defs><clipPath id="cx-clip-' + c.id + '"><rect width="' + map.w + '" height="' + map.h + '" rx="6"/></clipPath></defs>'
    + '<g clip-path="url(#cx-clip-' + c.id + ')"><path class="cx-map-o" d="' + map.others + '"/><path class="cx-map-l" d="' + map.land + '"/></g>' + pins + '</svg>'
    + '<div class="cx-city-chips">' + list.map(k =>
        '<button class="chip' + (k === city ? ' active' : '') + '" aria-pressed="' + (k === city) + '" onclick="' + go(k.id) + '">' + T(k.name) + '</button>').join('')
    + '</div></div>';

  const tl = '<div class="cx-label">' + cxU('cityTl') + '</div><ul class="cx-ctl">' + city.tl.map(e => {
      const p = per(e.p);
      return '<li><span class="cx-ev-y">' + cxYear(e.y, e.c) + '</span><span class="cx-ctl-t">' + (e[LANG] || e.zh) + '</span>'
        + (p ? '<button class="cx-ctl-p" onclick="cxSet({mode:\'linear\'},\'' + p.id + '\')" title="' + cxU('toPeriod') + '">' + p.icon + ' ' + T(p.name) + '</button>' : '')
        + '</li>';
    }).join('') + '</ul>';

  const see = '<div class="cx-label">' + cxU('citySee') + '</div><div class="cx-trivia cx-see">' + city.see.map(x => {
      const p = per(x.p);
      const url = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(x.q);
      return '<div class="cx-tv" style="--tc:#c9a85c">'
        + '<div class="cx-tv-h"><span class="cx-tv-ic">' + x.icon + '</span>' + T(x.n) + '</div>'
        + (p ? '<div class="cx-tv-tag">' + p.icon + ' ' + T(p.name) + '</div>' : '')
        + '<p>' + (x[LANG] || x.zh) + '</p>'
        + '<a class="cx-where" href="' + url + '" target="_blank" rel="noopener noreferrer">📍 ' + T(x.n) + '<span class="cx-where-go">' + cxU('where') + ' ↗</span></a>'
        + '</div>';
    }).join('') + '</div>';

  return '<div class="cx-cities">' + mapBox
    + '<section class="cx-city" id="cx-city-panel">'
    + '<div class="cx-city-head"><h3>' + T(city.name) + '</h3><div class="cx-city-tag">' + T(city.tag) + '</div></div>'
    + '<p class="cx-city-intro">' + T(city.intro) + '</p>'
    + tl + see + '</section></div>';
}

/* change state, re-render, and optionally bring one period into view */
function cxSet(patch, focusPeriod) {
  const modeChanged = patch.mode && patch.mode !== cx.mode;
  Object.assign(cx, patch);
  cxSave();
  const box = document.getElementById('view-countries');
  const keep = box.getBoundingClientRect().top;
  renderCountries();
  if (focusPeriod) cxScrollTo(focusPeriod);
  else if (patch.city && window.innerWidth < 900) {
    const panel = document.getElementById('cx-city-panel');
    if (panel) panel.scrollIntoView({ behavior:'smooth', block:'start' });
  }
  else if (modeChanged || patch.theme) {
    const modes = box.querySelector('.cx-modes');
    if (modes && modes.getBoundingClientRect().top < 0) modes.scrollIntoView({ block:'start' });
  } else window.scrollBy(0, box.getBoundingClientRect().top - keep);
}
function cxGoPeriod(id) {
  if (cx.mode !== 'linear') cxSet({ mode:'linear' }, id);
  else cxScrollTo(id);
}
function cxScrollTo(id) {
  const el = document.getElementById('cx-p-' + id);
  if (!el) return;
  el.scrollIntoView({ behavior:'smooth', block:'start' });
  el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
}

renderCountries();
