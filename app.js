const people=`Monkey D. Luffy|Capitaine • Hito Hito no Mi, modèle Nika (Gomu Gomu)|Le Gear Second accélère sa circulation. Le Third gonfle ses os, le Fourth combine muscles gonflés et Haki en Boundman, Tankman ou Snakeman. Le Fifth donne à son corps blanc et à son environnement une élasticité extraordinaire.
Roronoa Zoro|Sabreur • Santoryu|Il manie trois sabres, dont un entre les dents. Asura donne l’apparence de neuf lames. Avec Enma, il apprend à libérer son Haki des rois dans ses attaques.
Nami|Navigatrice • Clima-Tact|Ses bulles de chaleur et de froid modifient la météo locale. Zeus loge dans son arme et peut infléchir la trajectoire de ses éclairs.
Usopp|Tireur • Kabuto|Sous le masque de Sogeking ou à visage découvert, il tire de très loin. Ses Pop Greens font surgir des plantes géantes et son Haki de l’observation repère les présences éloignées.
Sanji|Cuisinier • Jambe noire|Diable Jambe enflamme ses coups de pied. Son exosquelette éveillé et son Haki lui permettent de supporter les flammes bleues d’Ifrit Jambe.
Tony Tony Chopper|Médecin • Hito Hito no Mi|Brain Point favorise l’analyse, Heavy Point la force et Walk Point la course. Guard Point déploie sa fourrure. Une Rumble Ball lui donne accès au gigantesque Monster Point.
Nico Robin|Archéologue • Hana Hana no Mi|Elle fait éclore des membres à distance et peut en assembler des milliers. Gigante Fleur crée un double colossal et Demonio Fleur lui donne une silhouette ailée.
Franky|Charpentier • Cyborg|Son corps fonctionne au cola. Il utilise un rayon laser et peut piloter le Franky Shogun, un robot blindé formé de deux véhicules.
Brook|Musicien • Yomi Yomi no Mi|Revenu à la vie sous forme de squelette, il projette son âme hors de son corps et transmet le froid de l’au-delà à sa lame.
Jinbe|Timonier • Karaté des Hommes-Poissons|Il transmet ses coups par l’eau, jusque dans le corps de ses adversaires. En mer, il projette des courants entiers.
Trafalgar Law|Chirurgien • Ope Ope no Mi|Dans sa ROOM il échange la position de deux cibles. Avec K-ROOM, son éveil étend ce pouvoir à son épée pour frapper de l’intérieur.
Kaido|Empereur • Uo Uo no Mi, modèle Seiryu|Sa forme de dragon azur vole sur des nuages de flammes. Sa forme hybride conserve ses écailles et lui permet de manier sa massue.`.split('\n').map(x=>x.split('|'))
const fruit=`Hito Hito no Mi, modèle Nika|Zoan mythique · Luffy|Connu comme le Gomu Gomu no Mi. Le corps devient élastique. L’éveil libère le Gear Fifth.
Bara Bara no Mi|Paramecia · Baggy|Le corps se sépare en morceaux qui flottent autour des pieds, restés au sol.
Sube Sube no Mi|Paramecia · Alvida|La peau lisse fait glisser les attaques.
Moku Moku no Mi|Logia · Smoker|Transforme le corps en fumée et permet de capturer des adversaires.
Suna Suna no Mi|Logia · Crocodile|Contrôle le sable et absorbe l’humidité au contact de la main.
Mera Mera no Mi|Logia · Ace puis Sabo|Le porteur devient du feu, crée des flammes et les dirige.
Hito Hito no Mi|Zoan · Chopper|Confère au renne une intelligence humaine et des formes humaines et hybrides.
Hana Hana no Mi|Paramecia · Robin|Fait pousser des parties de son corps sur les surfaces visibles.
Goro Goro no Mi|Logia · Ener|Le porteur se transforme en électricité et déclenche la foudre.
Hie Hie no Mi|Logia · Kuzan|Transforme le corps en glace et gèle même la surface de la mer.
Neko Neko no Mi, modèle léopard|Zoan · Lucci|Transformation complète ou hybride en léopard, rapide et puissant.
Yomi Yomi no Mi|Paramecia · Brook|Offre une seconde vie et permet à l’âme de quitter le corps.
Kage Kage no Mi|Paramecia · Moria|Détache des ombres et les implante dans des cadavres.
Nikyu Nikyu no Mi|Paramecia · Kuma|Les coussinets des paumes repoussent la matière, l’air et même la douleur.
Pika Pika no Mi|Logia · Kizaru|Transforme le corps en lumière et produit des tirs laser.
Gura Gura no Mi|Paramecia · Barbe Blanche puis Barbe Noire|Provoque de violentes vibrations et des séismes.
Yami Yami no Mi|Logia · Barbe Noire|Attire la matière et neutralise les pouvoirs des autres fruits par contact.
Ope Ope no Mi|Paramecia · Law|Crée un espace opératoire pour déplacer et découper des cibles sans les tuer.
Ito Ito no Mi|Paramecia · Doflamingo|Crée des fils tranchants capables de contrôler des corps.
Soru Soru no Mi|Paramecia · Big Mom|Insuffle des fragments d’âme à des objets qui deviennent des Homies.
Mochi Mochi no Mi|Paramecia spécial · Katakuri|Produit et modèle du mochi collant. Le corps peut lui aussi se déformer.
Uo Uo no Mi, modèle Seiryu|Zoan mythique · Kaido|Transforme son porteur en dragon azur capable de souffler du feu.
Tori Tori no Mi, modèle phénix|Zoan mythique · Marco|Les flammes bleues du phénix régénèrent les blessures.`.split('\n').map(x=>x.split('|'))
const past=[['Le Siècle oublié','Environ 900 à 800 ans avant le présent','Joy Boy vit à cette époque. La guerre qui oppose le royaume antique à vingt royaumes précède la fondation du Gouvernement mondial. Les Ponéglyphes en gardent la trace.'],['Le voyage de Roger','Environ 25 ans avant le présent','Grâce à Oden, Roger déchiffre les indications des Road Ponéglyphes. Son équipage atteint la dernière île et lui donne le nom de Laugh Tale.'],['La grande ère de la piraterie','24 ans avant le présent','Sur l’échafaud de Loguetown, Roger invite le monde à chercher son trésor.'],['La chute d’Ohara','22 ans avant le présent','La Marine détruit l’île des archéologues. Saul permet à Robin de fuir.']]
let idx=0
const pad=i=>String(i+1).padStart(2,'0'), icon=d=>'<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>',book=icon('M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21'),mapIcon=icon('M2 5L9 2L15 5L22 2V19L15 22L9 19L2 22ZM9 2V19M15 5V22')
function show(title,html){content.innerHTML='<h2>'+title+'</h2>'+html;modal.showModal();modal.scrollTop=0}
modal.onclick=e=>{if(e.target===modal)modal.close()}
