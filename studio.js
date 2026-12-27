const studio=(()=>{
const sections=[
['enquetes','Tableau d’enquête','Déplace les indices et relie-les en justifiant chaque rapprochement.','elbaf.webp'],
['enigmes','Mystères ouverts','Retrouve les premières traces, les contradictions et les questions en suspens.',968],
['symboles','Atelier des symboles','Superpose deux motifs et annote leurs ressemblances.','lore/harley-1.webp'],
['lunes','La Lune et les peuples du ciel','Lis les mini-aventures des couvertures avec les indices d’Elbaf.','lore/moon-3.webp'],
['sciences','Laboratoire','Remonte des inventions de Vegapunk aux technologies disparues.',1097],
['familles','Arbre des familles','Explore les lignées, les adoptions et les héritages.',489],
['affrontements','Combats','Reconstitue les affrontements et leurs conséquences.',1071],
['factions','Organisations','Identifie les responsables, les anciens membres et les opérations.',957],
['gazette','Journal du monde','Compare ce que le monde apprend avec ce qui se joue en coulisses.',485],
['indices','Indices et révélations','Revois le premier indice avant de déplier sa résolution.',194],
['primes','Avis de recherche','Compare les primes et les changements de l’équipage.',1],
['carnet','Carnet et favoris','Enregistre des pages et garde une trace de tes propres recherches.',37],
['communaute','Communauté','Propose une théorie, apporte un indice ou signale une erreur.',381],
['chapitres','Manga et lecture','Lis tes tomes, explore les extraits et retrouve un chapitre en français.',967],
['lecture','Lecture et spoilers','Choisis ta progression et adapte l’affichage.',4],
['atelier','Explorer les nouveautés','Choisis un sujet ou un outil de recherche.',321]]
sections.forEach(([s,n,t])=>{links.push(s);labels10.push(n);nav.push(n);tips10.push(t)})
groups10.unshift(['Enquêter',[24,25,26,27,28,33]],['Parcourir le monde',[29,30,31,32,34,37]],['Mon espace',[35,36,38,39]])
const get=(k,d)=>cache9('v11'+k,d),save=(k,d)=>keep9('v11'+k,d),safe=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x])),btn=(label,fn)=>`<button class="pill" data-do="${fn}">${safe(label)}</button>`,goTo=(i,a=0,t=labels10[i])=>entry(safe(t),into(i,a)),image=p=>typeof p==='number'?imgEp(p)||'sea.webp':p,photo=(p,n)=>picture(image(p),safe(n)),root=()=>$('lab11'),put=s=>{root().innerHTML=s},card=(i,a,t,p,tag,d)=>motif(safe(t),into(i,a),image(p),safe(tag),safe(d)),select=(id,arr,at=0)=>`<select id="${id}" aria-label="${safe(arr[at]||'Sélection')}">${arr.map((x,i)=>`<option value=${i} ${i==at?'selected':''}>${safe(x)}</option>`).join('')}</select>`
const rows=s=>s.trim().split('\n').map(l=>l.split('|')),actions={},register=(k,fn)=>actions[k]=fn,who11=n=>personId(n)<0?safe(n):goTo(21,personId(n)+1,n),source11=c=>`<div class="refs11">${cite8(c)} ${goTo(37,+c.split(',')[0],'En contexte')}</div>`
let limit=get('limit',null),saved=get('saved',[]),journal=get('notes',{}),drawer=false
const openApp='https://github.com/N3O3000/OnePiece-Atlas',ext=(url,label)=>`<a class=ext11 href="${safe(url)}" target="_blank" rel="noopener noreferrer">${safe(label)} ↗</a>`
function list11(data,i,draw){
 if(currentArg&&data[currentArg-1]){put(`<div class=shortcuts>${goTo(i,0,'← Tous les dossiers')}${goTo(i,currentArg%data.length+1,'Suivant →')}</div>${draw(data[currentArg-1],currentArg-1)}`);return}
 put(`<div class=tools><input id=q11 type=search placeholder="Filtrer par nom, indice, chapitre…" aria-label="Filtrer les dossiers"><span id=cnt11></span></div><div id=res11></div>`)
 const render=()=>{let q=norm($('q11').value),hits=data.flatMap(([n,p,t,d,...r],j)=>norm([n,t,d,...r].join(' ')).includes(q)?[card(i,j+1,n,/^\d+$/.test(p)?+p:p,t,d)]:[])
 $('cnt11').textContent=hits.length+' / '+data.length;$('res11').innerHTML=hits.length?cardsOf(hits):'Aucun résultat pour cette recherche.'}
 $('q11').oninput=render;render()
}
const mysteries=rows(`Le D. et la lettre de Lili|1119|Le nom|La famille qui refuse Marie Joie portait-elle déjà le D. ?|Au chevet de Law, Rosinante rapporte la peur que les nobles transmettent à leurs enfants. Devant Imu, Cobra prononce le nom de Lili. Deux témoins font apparaître la même initiale des deux côtés de la frontière sociale.|Saul appartient à une lignée de géants. Une explication limitée aux fondateurs humains doit aussi rendre compte de sa famille.|Un nom daté d’avant la guerre départagerait héritage et surnom de bannissement.|154,392,764,1085|17,1
Le rêve de Luffy|1088|Le rêve|Que veut-il accomplir une fois devenu roi ?|Ace et Sabo entendent la phrase. Les équipages de Roger et de Luffy réagissent par le rire, la stupeur ou une objection pratique. Yamato la reconnaît grâce au journal d’Oden.|Luffy parle du titre de roi comme d’une condition favorable. La fête mondiale reste une proposition de lecteurs.|Qui pourrait participer à ce projet et pourquoi faut-il la liberté du roi des pirates ?|585,966,1000,1060|22,43
Le trésor de Marie Joie|885|Le pouvoir|À quoi Doflamingo voulait-il employer le fruit de Law ?|L’ancien noble associe le secret de la capitale à la possibilité d’exercer un pouvoir exceptionnel. Le fruit permet de déplacer les personnalités et comporte une opération qui coûte la vie au praticien.|Le récit ne désigne pas le bénéficiaire de l’opération. Le grand chapeau et ce trésor pourraient être distincts.|Identifier le geste précis que Doflamingo demandait à son opérateur.|761,762,906|2,2
Le chapeau géant|885|Un objet|Pourquoi conserver ce couvre-chef dans le froid ?|Imu traverse la chambre avec des avis de recherche. Le changement d’échelle fait penser à un ancien propriétaire immense. Le chapeau confié par Shanks circule, celui-ci reste sous clef.|Une ressemblance de forme ne constitue ni une filiation ni une preuve de taille exacte.|Une scène où le premier propriétaire porte ce chapeau relierait les deux époques.|1,906,908|22,1
Les fruits du démon|1096|Le vivant|Comment un désir pourrait-il devenir une faculté transmissible ?|Vegapunk propose de lire les fruits comme des futurs possibles de l’humanité. Les copies de laboratoire montrent qu’on peut reproduire certains effets en partant du vivant.|Reproduire un pouvoir existant ne raconte pas la création du premier fruit. Le scientifique présente une hypothèse.|Distinguer ce qui est copié dans un corps et ce qui réapparaît après la mort.|385,676,1069,1070|28,3
La constitution de Teach|485|Deux pouvoirs|Quel obstacle physique a-t-il surmonté ?|Les apprentis de Roger l’observent pendant une trêve. À Marineford, Marco attire l’attention sur son corps. La toile noire cache le moment crucial.|Le sommeil, le fruit des Ténèbres et la constitution sont trois pistes différentes. Aucun témoin ne décrit toute l’opération.|Comparer avec une tentative de transfert menée sans le pouvoir des ténèbres.|440,577,966|1,10
La Voix de toute chose|967|L’écoute|Pourquoi certains entendent-ils sans pouvoir répondre ?|Roger perçoit la présence des pierres et a pourtant besoin d’Oden. À Zou, Luffy et Momonosuke entendent Zunesha. Un seul peut lui donner un ordre efficace.|On confond facilement écoute, traduction et commandement. Shirahoshi dialogue avec les Rois des Mers dans un cadre encore différent.|Un témoin capable des trois gestes permettrait de comprendre la limite de chaque don.|507,648,821,967|22,30
La quatrième pierre rouge|968|Navigation|Qui a déplacé le repère de la forêt marine ?|Deux pierres figurent dans le voyage de Roger. Robin trouve encore les excuses de Joy Boy. Plus tard, les pirates évoquent l’homme marqué par les flammes et un navire noir.|La rumeur recueillie à Hachinosu ne constitue pas un relevé de position.|Trouver un témoin du déplacement ou une copie datée de la pierre.|628,967,1056,1081|19,8
La peine de Zunesha|770|La mémoire|Quel crime justifie une marche aussi longue ?|Un ordre ancien empêche l’éléphant de riposter librement. Son souvenir du rythme de Joy Boy établit un lien personnel avec le conflit.|Le regret exprimé devant un compagnon disparu ne livre ni le juge ni la faute.|Pourquoi reconnaître le droit de commander à Momonosuke ?|821,1040,1043|22,40
Red Line|400|Le relief|Quelle partie de la géographie précède le conflit ?|La route des équipages impose une descente sous la capitale. Les récits sur les Lunariens situent une population ancienne au sommet. Vegapunk décrit des terres submergées.|Une montée des eaux modifie la côte sans forcément créer la montagne. La destruction future de Red Line reste conjecturale.|Une carte antérieure à la montée des eaux permettrait une comparaison.|496,1023,1115|6,28
Les Lunariens|1062|Survivants|Que cherchait le Gouvernement chez les semblables de King ?|Le recrutement d’Alber dans le laboratoire et les traits des Séraphins forment une chaîne d’indices. Zoro comprend la différence entre les phases de vitesse et de résistance.|Le lien entre une flamme corporelle et une centrale énergétique demeure spéculatif.|Une mesure de transfert de cette énergie changerait la portée de l’expérience.|1035,1077,1138|20,9
La mission de Noah|569|Le déluge|Qui doit monter à bord et à quel moment ?|Les Rois des Mers arrêtent la chute du navire. Ils parlent de sa réparation et de l’attente d’un jour précis. Près de là, Robin découvre des excuses.|La fresque comporte une arche, mais aucune inscription ne permet de lire son nom.|Qui peut réparer la coque et quelle promesse demande une telle capacité de transport ?|647,648,649,1138|20,18`)
const moon=rows(`Le départ pour la terre sans fin|collection/maxim.webp|Après Skypiea|La destination d’Ener devient le décor d’un deuxième récit.|Au lieu de revenir à Birka, sa patrie détruite, Ener poursuit son voyage au-dessus des nuages. L’or conducteur, les mécanismes de l’arche et sa foudre forment un ensemble dont il est à la fois pilote et source. La série de couvertures des chapitres 428 à 474 raconte la suite en dehors des pages principales. Ces numéros renvoient au manga.|Relève les pales et la forme de la coque avant d’ouvrir le repère 16. Le zigzag pourrait aussi figurer une décharge naturelle.|277,298,428|16
Les petits soldats de Tsukimi|lore/moon-3.webp|Les automates|Pourquoi des créatures mécaniques venues de la mer bleue se trouvent-elles sur la Lune ?|Des petits soldats ont quitté la Terre pour venger leur créateur. Celui-ci observait la Lune quand une explosion l’a surpris pendant son repas. Leur rencontre avec Ener met en présence deux lignées de machines. Les compagnons de Tsukimi ont traversé le ciel. D’autres dormaient déjà dans la cité.|Comparer leurs visages et les uniformes des figures peintes. Le récit ne documente pas une transmission directe des plans à Tsukimi.|433,448,469,470|13
La cité souterraine de Birka|lore/moon-4.webp|L’électricité|Une décharge rallume un système beaucoup plus ancien que son visiteur.|Après l’affrontement avec les pirates de l’espace, l’électricité d’Ener remet en activité la ville et ses habitants mécaniques. La scène inverse la destruction de Skypiea qu’il préparait. La même énergie permet de réveiller une civilisation. Le nom de la cité rappelle celui de sa patrie céleste.|L’énergie qui réveille Emet obéit-elle au même principe ? L’image du réveil se répète, la cause reste différente.|468,469,470,471,1122|26
Le départ des peuples ailés|lore/moon-4.webp|Les fresques|Des ressources épuisées peuvent expliquer un exode sans raconter toute l’histoire des ailes.|Les peintures racontent la fabrication des automates puis le départ de leurs créateurs vers le monde bleu. Les coiffes rappellent celles de plusieurs peuples du ciel. Les Shandias possèdent aussi une histoire terrestre. Leurs ancêtres défendaient Shandora avant que le courant n’emporte la cité.|Superpose la peinture et les ailes du repère 20. Une similitude anatomique n’identifie pas la date de migration.|292,471,472,473|20
Deux Minks sous un seul ciel|collection/sulongi1.webp|Le Sulong|L’astre fournit ici une condition de transformation observable.|Carrot doit regarder la pleine lune et contrôler son état. La fatigue devient un enjeu tactique. À Wano, un nuage peut donc changer le rapport de force. Bepo obtient ensuite un effet apparenté grâce à une préparation de Chopper. Ces différences aident à lire les deux silhouettes animales sans les confondre.|Leur identification comme Minks appartient à la théorie de l’auteur de l’Atlas. Les deux postures peuvent aussi correspondre à deux individus.|888,889,1026,1081|10
Le globe d’Ohara et les noms de Wano|1097|Astronomie|Comment reconnaître une donnée astronomique dans une œuvre symbolique ?|Le modèle de la bibliothèque montre plusieurs corps. Une maquette sans légende ne donne ni orbites exactes ni nombre de lunes actuelles. À Wano, plusieurs noms de familles contiennent le caractère de la lune. Les emblèmes du croissant servent aussi de signes de reconnaissance politiques.|Le ciel du Harley associe plusieurs figures à des phases lunaires. Séparer modèle, nom et emblème évite de les compter trois fois comme preuve d’un même événement.|391,920,1138|15`)
const science=rows(`La Mother Flame|1096|Énergie|Réacteur → échantillon dérobé → arme réactivée|York fait parvenir une fraction de la production aux autorités. Le message de Vegapunk rattache son invention au désastre de Lulusia. Le moyen d’alimenter l’arme est distinct du mécanisme qui frappe depuis le ciel.|1060,1115,1116
Les archives du vivant|1097|MADS|Cellule → facteur de lignée → modification|Judge et Vegapunk isolent un support de l’information du vivant. La dispersion de MADS débouche sur plusieurs projets. Les enfants de Judge reçoivent des modifications avant la naissance. Les soldats de Germa sont produits en série.|840,852,1072
Le sang vert|1096|Séraphins|Porteur → facteur de lignée → Green Blood|Les Séraphins reproduisent des facultés de type Paramecia grâce à un fluide artificiel. Leur apparence associe les anciens Corsaires à des traits lunariens. Séparer pouvoir copié et résistance héritée permet de comprendre pourquoi deux adversaires peuvent craindre la même attaque.|1059,1070,1077
Deux dragons|1076|Zoans|Kaido → prélèvement → fruit de Momonosuke|Le dragon rose produit des nuages capables de déplacer une île. Vegapunk considère la couleur comme un échec. La comparaison avec les SMILE montre combien le mot échec change de sens selon les laboratoires.|685,1007,1049,1067
Le prix des SMILE|1015|Caesar|SAD → usine de Dressrosa → Gifters|Le trafic traverse trois territoires. Les sujets qui échouent perdent l’expression ordinaire de leurs émotions. À Ebisu, le rire des habitants transforme la lecture de la mort de Yasuie. Détruire l’usine coupe les livraisons sans rendre leur liberté aux victimes.|698,738,943
Les enfants de Punk Hazard|1097|Gigantification|Stimulants → croissance → dépendance|Caesar utilise les bonbons pour faire revenir les enfants. Chopper doit traiter à la fois la toxicité et le manque. La taille obtenue ne suffit pas à démontrer la création durable de géants.|664,668,688
Les ordres des Pacifistas|1136|Robotique|Kuma → modèles de série → chaîne de commandement|Le visage reproduit a une signification différente pour chaque camp. Vegapunk a laissé à Bonney une priorité sur les unités à l’apparence de son père. Cette exception transforme une relation familiale en avantage tactique.|511,1100,1106
Emet et le nœud|1153|Technologie antique|Rythme → réveil → décision → libération du Haki|Le géant de fer s’est déjà manifesté deux siècles auparavant. À Egghead, il distingue Luffy de son ami disparu. L’énergie du mouvement et le Haki conservé sont deux problèmes techniques séparés.|1065,1067,1122
Les Dials et Maxim|collection/maxim.webp|Ingénierie céleste|Phénomène → stockage → restitution|Les coquillages conservent le son, le vent ou un impact. Les usages de Wiper montrent que la restitution peut blesser son utilisateur. Les mécanismes de secours de Maxim permettent de voler même lorsque le pilote est occupé.|240,276,280
Les objets animés|37|Zoans|Objet → fruit animal → comportement|Lassoo conserve sa fonction de fusil et se comporte en chien. Funkfreed alterne entre éléphant et épée. L’œuvre montre le résultat et garde le procédé d’incorporation hors champ.|184,400
Pluton|collection/pluton.webp|Armes antiques|Plans → contre-mesure → destruction des plans|Franky brûle ce qui permettrait de construire une riposte, après avoir choisi de croire Robin. À Wano les murs retiennent les eaux au-dessus du vieux pays. Leur ouverture libérerait aussi l’arme existante.|399,1053,1055
Poséidon et Uranus|569|Armes antiques|Voix → réponse collective → déplacement de Noah|Poséidon est une personne capable de mobiliser les Rois des Mers. Uranus est nommé parmi les trois armes. Le rapprochement avec l’attaque aérienne reste à vérifier et ne peut reposer uniquement sur le nom céleste.|647,649,650,1116`)

const fights=rows(`Zoro et Mihawk|24|Baratie|La mesure d’un écart|Roronoa Zoro,Dracule Mihawk|Zoro défie le détenteur du titre qu’il convoite. Mihawk arrête ses trois lames avec un poignard, puis sort Yoru pour répondre à sa résolution.|Deux sabres brisés et une plaie au torse. Le Wado Ichimonji reste intact. Le futur maître a désormais une raison de retenir le nom du vaincu.|51,52,597
Luffy et Crocodile|126|Alabasta|Comment toucher le sable ?|Monkey D. Luffy,Crocodile|Après la défaite du désert, Luffy utilise de l’eau pour rendre le sable tangible. La réserve est fragile. Sous le palais, le sang de ses propres poings remplit ce rôle.|Le crochet empoisonné menace encore Luffy après la victoire. Robin fournit l’antidote. Le retour de la pluie permet enfin à la voix de Vivi de porter.|178,200,209
Luffy et Ener|192|Skypiea|Un isolant contre la foudre|Monkey D. Luffy,Enel|Le corps de Luffy résiste aux décharges. Ener conserve son Mantra, son arme et la chaleur de l’or. Il immobilise le bras du pirate dans une masse métallique.|Nami rend la poursuite possible. L’or devient le poids du coup final et la cloche transmet à Cricket la preuve que sa recherche avait un sens.|279,297,298
Luffy et Lucci|309|Enies Lobby|Gagner le temps de fuir|Monkey D. Luffy,Rob Lucci|Le Gear Second accélère les assauts. Le Gear Third permet un coup massif mais réduit temporairement Luffy. Le Rokuogan atteint son corps en profondeur.|Usopp retire son masque et rappelle Luffy au combat. Le Jet Gatling arrête Lucci mais le capitaine ne peut plus rejoindre les autres seul. Le Merry devient indispensable.|421,427,428
Ace et Teach|325|Banaro|La poursuite change de cible|Portgas D. Ace,Marshall D. Teach|Teach propose une alliance puis révèle sa prochaine cible. Le contact avec sa main neutralise la protection du feu. Ace attaque à distance et les deux adversaires finissent par étendre leurs pouvoirs à toute l’île.|La capture d’Ace conduit aux événements d’Impel Down. La dernière image de leur duel ne suffit pas à raconter sa livraison à la Marine.|440,441,523
Luffy et Doflamingo|733|Dressrosa|Dix minutes sans Haki|Monkey D. Luffy,Donquixote Doflamingo|Law a déjà infligé de graves lésions internes. Doflamingo utilise ses fils pour les maintenir. Boundman combine compression du caoutchouc et Haki. Le temps de récupération ouvre une brèche.|Les gladiateurs et les habitants protègent Luffy. Le King Kong Gun met fin au combat et la cage disparaît. La durée compte autant que la puissance.|781,784,786,790
Luffy et Katakuri|870|Monde des miroirs|Lire le futur sous pression|Monkey D. Luffy,Charlotte Katakuri|La concentration permet à Katakuri d’anticiper les attaques. Flampe fausse le duel et Luffy est transpercé. En découvrant l’intervention, Katakuri s’inflige une blessure au flanc.|Snakeman oblige Katakuri à répondre à des trajectoires qui accélèrent et changent de direction. Après la chute, Luffy couvre son visage. Le geste répond à la honte exploitée par Flampe.|883,893,895,896
Zoro et King|1062|Onigashima|Observer la flamme|Roronoa Zoro,King|Enma tire à elle plus de Haki que Zoro ne veut en libérer. Il accepte cette exigence et remarque que King privilégie la vitesse lorsque la flamme disparaît.|La victoire repose sur une fenêtre de vulnérabilité. À Egghead, le même indice permet aux combattants de comprendre les Séraphins.|1033,1035,1077
Luffy et Kaido|1076|Wano|Qui a encore la force de tenir ?|Monkey D. Luffy,Kaidou|Après plusieurs affrontements, une intervention du CP0 interrompt le choc décisif. Le rythme du cœur change. L’éveil donne à Luffy une liberté nouvelle pour déformer son environnement.|Le dernier choc exige que Momonosuke déplace Onigashima. La chute de Kaido donne un sens concret à la promesse de nourrir les habitants.|1042,1044,1049
Law et Teach|1093|Winner|Se battre pour les relevés|Trafalgar D. Water Law,Marshall D. Teach|Doc Q impose une maladie que Law repousse grâce au Haki. Le Heart combat dans l’eau et Law utilise son éveil pour atteindre Teach. L’attraction des ténèbres menace de réduire la distance.|La fin du duel reste en partie hors champ. Le Polar Tang est perdu. La transformation de Bepo permet une évacuation en mer.|1063,1064,1081
Garp et Kuzan|1122|Hachinosu|Une leçon au milieu du sauvetage|Monkey D. Garp,Kuzan|Garp doit dégager une issue pour les prisonniers. Shiryu le blesse en utilisant Koby comme appât. Les souvenirs de navires frappés à mains nues donnent un passé commun à leurs coups.|Koby brise le bras de pierre de Pizarro. Le navire peut sortir de la zone. La réussite de l’évacuation a un prix pour le vice-amiral resté sur l’île.|1081,1087,1088`)
const news=rows(`La Marine sauve Alabasta|126|Après la pluie|Une victoire attribuée aux officiers Smoker et Tashigi|Le pouvoir veut décorer les deux marins. Smoker refuse le mérite de la chute de Crocodile. Luffy a battu le Corsaire sous le palais pendant que Vivi cherchait à interrompre la guerre. Donner la victoire aux marins évite de reconnaître qu’un pirate a réparé une faute du système.|210,212|1
Le héros de God Valley|957|Archives de la Marine|Garp a mis fin à la menace des Rocks|Le récit de Sengoku réintroduit Roger. Le retour en arrière ajoute encore une distinction entre délivrer Xebec de son emprise et le tuer. Trois récits peuvent désigner le même vainqueur en taisant des acteurs différents.|957,1165,1166|8
Doflamingo abandonne son titre|733|Édition rectifiée|Un Corsaire quitte ses fonctions et le trône de Dressrosa|Law avait conditionné son échange à cette démission. Le démenti intervient quand son équipage allié est déjà engagé. En faisant circuler une nouvelle fausse, Doflamingo a rendu la presse elle-même utile à son opération.|700,705,712|0
Un cinquième empereur ?|889|Après la Tea Party|Morgans fait de Luffy le cerveau d’une alliance|Le plan d’assassinat vient de Bege. Luffy veut retrouver son cuisinier. Le récit publié rassemble les forces présentes sous une seule autorité et transforme une fuite collective en victoire stratégique.|857,903|0
Sabo accusé de régicide|1119|Rêverie|Le roi Cobra est mort et sa fille a disparu|Le lecteur découvre que Sabo a tenté d’extraire Cobra de la salle du trône. Wapol emprunte une issue avec Vivi. L’accusation détourne le regard du secret dont le roi a été témoin.|1054,1085,1086|11
Baggy commande Cross Guild|1087|Nouveau Monde|Deux anciens Corsaires apparaissent sous les ordres du clown|L’affiche donne à Baggy une place centrale. Crocodile est pourtant venu recouvrer une dette et a proposé une alliance à Mihawk. Tous deux comprennent ensuite l’intérêt de laisser le visage public attirer les regards.|1056,1058|0
Egghead sous le contrôle de Luffy|1097|Édition de Morgans|Un empereur aurait pris Vegapunk en otage|Morgans construit une manchette qui promet de vendre. Vivi conteste cette interprétation. La demande de départ émane du scientifique lui-même. Le journal transforme une tentative d’exfiltration en enlèvement.|1067,1074|0`)
const groups=rows(`Gouvernement mondial|28|Les souverains → la Rêverie → les institutions|Le trône vide exprime l’égalité officielle. L’audience de Cobra montre le lieu où s’arrête ce principe.|908,1085|Nerona Imu,Nefertari Cobra
Cinq Doyens|28|Imu → Doyens → ordres aux agents|À Egghead, Saturn occupe un rang supérieur dans la hiérarchie des Pacifistas. Un titre politique devient un moyen de commander sur le champ de bataille.|1073,1106,1125|Nerona Imu,Figarland Garling
Chevaliers Divins|28|Noblesse → justice interne|Le jugement de Mjosgard révèle que même la noblesse possède une instance de sanction. L’expédition à Elbaf en montre la capacité d’intervention extérieure.|1086,1137|Figarland Garling,Figarland Shamrock
Marine|22|Amiral en chef → amiraux → vice-amiraux|Sengoku propose Kuzan. Le duel de Punk Hazard porte Sakazuki au sommet et laisse une trace permanente sur l’île.|594,650|Sengoku,Sakazuki,Kuzan
SWORD|39|Unité spéciale → mission de Hachinosu|Kuzan explique pourquoi Koby est un otage compliqué à négocier. L’autonomie opérationnelle s’accompagne d’un risque d’abandon.|956,1080|Koby,X Drake
CP9|17|Cipher Pol → infiltration → unité de combat|La couverture des charpentiers donne accès à Iceburg. L’objectif réel concerne les plans de Pluton.|343,346,399|Rob Lucci,Kaku
CP0|30|Nobles mondiaux → agents masqués|Les anciens du CP9 réapparaissent dans une autre structure. À Egghead leurs instructions visent le scientifique qui a équipé le Gouvernement.|712,1062|Rob Lucci,Kaku
Armée révolutionnaire|46|Dragon → Sabo → commandants régionaux|La perte de Baltigo déplace le quartier général. La destruction des réserves de Marie Joie prolonge la libération de Kuma.|904,1083|Monkey D. Dragon,Sabo
Rocks|39|Xebec → capitaines réunis|Les rivalités internes survivent au pavillon. Après God Valley plusieurs membres constituent leurs propres puissances.|957,1155,1166|Rocks D. Xebec,Edward Newgate
Roger|6|Roger → Rayleigh → équipage|Oden rejoint le dernier voyage pour un an. Shanks et Baggy manquent la dernière île. Le groupe est dissous avant l’exécution.|966,967,968|Gol D. Roger,Silvers Rayleigh
Cross Guild|22|Alliance → façade publique → primes sur les marins|Crocodile et Mihawk conservent une marge de décision derrière l’image du clown. Les primes inversent la relation entre les chasseurs et la Marine.|1056,1058,1082|Buggy,Crocodile,Dracule Mihawk
Grande flotte|25|Sept équipages → serment libre|Luffy refuse de devenir le supérieur de ses alliés. Le serment existe pourtant parce que les équipages choisissent eux-mêmes de lui prêter secours.|800|Monkey D. Luffy,Bartolomeo,Cavendish
Empereurs|29|Territoires → protection → tribut|L’île des Hommes-Poissons passe de la protection de Newgate à celle de Big Mom. Les nouvelles affiches après Wano constatent un autre changement d’équilibre.|650,1053|Edward Newgate,Charlotte Linlin,Kaidou,Shanks,Marshall D. Teach,Buggy,Monkey D. Luffy
Pègre|25|Courtier → intermédiaires → acheteurs|Le trafic de SAD relie Caesar, Joker et les clients de Wano. La prise du port souterrain renseigne les révolutionnaires sur les conflits alimentés à distance.|690,744,803|Donquixote Doflamingo,Caesar Clown,Kaidou
Grands Corsaires|20|Accord avec le Gouvernement → abolition|Les rois d’Alabasta et de Dressrosa ont connu le coût de cette délégation de pouvoir. La Rêverie abolit le système et ses anciens bénéficiaires deviennent des cibles.|956,1059|Boa Hancock,Dracule Mihawk,Buggy,Bartholomew Kuma`)
const bounty=rows(`Monkey D. Luffy|30 → 100 → 300 → 400 → 500 → 1 500 → 3 000|Arlong, Alabasta, Enies Lobby, guerre au sommet, Dressrosa, Whole Cake, Wano
Roronoa Zoro|60 → 120 → 320 → 1 111|Alabasta, Enies Lobby, Dressrosa, Wano
Nami|16 → 66 → 366|Enies Lobby, Dressrosa, Wano
Usopp|30 → 200 → 500|Sogeking à Enies Lobby, God Usopp à Dressrosa, Wano
Sanji|77 → 177 → 330 → 1 032|Enies Lobby, Dressrosa, Whole Cake, Wano
Tony Tony Chopper|0,00005 → 0,0001 → 0,001|50, 100 puis 1 000 berrys pour celui que la Marine prend pour une mascotte
Nico Robin|79 → 80 → 130 → 930|Ohara, Enies Lobby, Dressrosa, Wano
Franky|44 → 94 → 394|Enies Lobby, Dressrosa, Wano
Brook|33 → 83 → 383|Équipage Rumbar, Dressrosa, Wano
Jinbe|76 → 250 → 438 → 1 100|Pirates du Soleil, statut de Corsaire, retour à la piraterie, Wano`)
const echoes=threads.map(([t,e,a,b,c,d])=>[t,imgEp(+e.split(',')[0])||face(d.split(',')[0])||'sea.webp','Ép. '+e.split(',')[0]+' → '+e.split(',').at(-1),a,c,e,d])
const scanner=()=>`<div class=shortcuts>${goTo(24)}${goTo(26)}${goTo(35)}</div>`
const split=(p,t,b)=>`<div class=spread11><div>${evidence(image(/^\d+$/.test(p)?+p:p),t)}</div><div>${b}</div></div>`
function shelf(i){
 let arr=({25:mysteries,27:moon,28:science,30:fights,32:news,33:echoes})[i]
 list11(arr,i,([t,p,k,d,a,b,c,f,g],j)=>{
 const title=`<h2>${t}</h2><p class=lead>${d}</p>`
 if(i===32)return `<div class="paper8 gaz11"><small>WORLD ECONOMY NEWS PAPER · ÉDITION DE L’ATLAS</small><h2>${t}</h2>${photo(+p,t)}<b>${k} · Titre reconstitué</b><p>${d}</p><details><summary>Les faits derrière la une</summary><p>${a}</p>${cite8(b)}</details></div>${goTo(1,+c,'Situer dans la chronologie')}`
 if(i===33)return title+split(p,t,`<div class=label>${k}</div><p>Regarde le premier passage avant d’ouvrir la suite.</p>${chipsEp(b.split(',')[0])}<details class=hint10><summary>Découvrir le rapprochement</summary><p>${a}</p>${chipsEp(b)}${portraits(c.split(','))}<p>Cette lecture rétrospective ne préjuge pas du moment où Oda a conçu la révélation.</p>${goTo(12,j+1,'Dossier original')}</details>`)
 let body=i===25?`<h3>Les indices</h3><p>${a}</p><h3>Ce qui résiste</h3><p>${b}</p><h3>Le test</h3><p>${c}</p>${source11(f)}${goTo(...g.split(',').map(Number),'Poursuivre la piste')}`:i===30?`${portraits(a.split(','))}<h3>Le tournant tactique</h3><p>${b}</p><h3>Le prix de la victoire</h3><p>${c}</p>${chipsEp(p)}${source11(f)}${goTo(30,0,'Comparer les combattants')}`:i===28?`<p>${a}</p>${source11(b)}${goTo(27)}${goTo(11)}`:`<p>${a}</p><h3>À vérifier</h3><p>${b}</p>${source11(c)}${linkMark10(+f,false)}${goTo(26,3,'Superposer les fresques')}`
 return title+split(p,t,body)+scanner()
 })
 if(i===30&&!currentArg)compareFight()
}
function compareFight(){
 const names=[...new Set(fights.flatMap(v=>v[4].split(',')))]
 root().insertAdjacentHTML('afterbegin',`<div class=box11><h2>Comparer deux combattants</h2><div class=tools>${select('left11',names,2)}${select('right11',names,0)}</div><div class=cols11 id=duel11></div></div>`)
 function draw(){$('duel11').innerHTML=['left11','right11'].map(id=>{let n=names[+$(id).value];return `<div>${who11(n)}<p>${life.get(n)?.[2]||cast[personId(n)]?.[6]||''}</p>${fights.map(([t,p,k,d,a,b],j)=>a.split(',').includes(n)?`<details><summary>${t}</summary><p>${b}</p>${goTo(30,j+1,'Voir le combat')}</details>`:'').join('')}</div>`}).join('')}
 $('left11').onchange=$('right11').onchange=draw;draw()
}

const levels=['Confirmé','Indice visuel','Rapprochement','Théorie','À découvrir'],colors=['#55dac4','#70b8ff','#ffc45c','#ff7870','#d3cfe8']
const starting=()=>({nodes:['Soleil capturé','Étoiles','Machinerie','Mother Flame','Lulusia','Océan','Noah','Maxim','Lune','Lunariens','King','Minks'].map((name,i)=>({name,x:30+(i%4)*253,y:30+Math.floor(i/4)*205,pic:['elbaf.webp','elbaf.webp','elbaf.webp',1096,1089,1153,569,'collection/maxim.webp','lore/moon-4.webp','lore/lunarians-0.webp',1062,'collection/sulongi1.webp'][i],link:[[20,4],[20,17],[20,26],[28,1],[1,11],[33,23],[25,12],[27,1],[27,4],[25,11],[30,8],[20,10]][i]})),edges:[
 [0,1,3,'Le soleil aurait été fractionné ou remplacé par des étoiles. Le mur ne précise pas ce transfert.'],[1,2,1,'Aux repères 17 et 26, le même dessin rayonnant passe de la barque aux roues.'],[2,3,3,'La machine ancienne aurait fourni une énergie dont la Mother Flame serait le substitut.'],[3,4,0,'Vegapunk relie la part volée de sa création à la réactivation de l’arme. Chapitre 1116.'],[4,5,0,'Après la disparition de Lulusia, le niveau mondial monte d’un mètre. Chapitre 1089.'],[5,6,2,'Une arche adaptée à une population entière serait utile lors de la montée des eaux. Sa mission exacte manque.'],[6,7,3,'Deux arches, deux milieux et une opération commune de sauvetage ? Maxim est une construction récente.'],[7,8,0,'Ener atteint la Lune après Skypiea. Mini-aventures à partir du chapitre 428.'],[8,9,4,'Aucune scène ne montre King ou ses ancêtres quittant la Lune.'],[9,10,0,'Le passé de King permet de reconnaître les attributs lunariens. Chapitre 1035.'],[8,11,0,'La pleine lune déclenche le Sulong de Carrot. Chapitre 888.'],[10,2,3,'Extraire l’énergie d’un Lunarien reste une piste sans démonstration.']]})
let boards=get('boards',{'Le soleil volé':starting()}),boardName=get('bn','Le soleil volé'),zoom=1,selected=0
function board(){
 const b=boards[boardName]||Object.values(boards)[0],ns=b.nodes,es=b.edges,names=ns.map(v=>v.name),keys=Object.keys(boards),links=es.map(([a,c,l])=>names[a]+' → '+names[c]+' · '+levels[l])
 const saveB=()=>save('boards',boards)
 put(`<div class=tools>${select('whichB',keys,keys.indexOf(boardName))}<button class=pill id=newB>Nouveau tableau</button><button class=pill id=smaller>−</button><button class=pill id=larger>+</button><button class=pill id=fitB>Vue entière</button></div>
 <div class=legend11>${levels.map((x,j)=>`<span style="color:${colors[j]}">● ${x}</span>`).join('')}</div>
 <div class=scroll11 id=viewB><div id=sizeB><div id=cork11><svg width=1300 height=950 id=wires11></svg>${ns.map(({name,pic,x,y},i)=>`<button class=node11 style="left:${x}px;top:${y}px" data-index="${i}">${photo(pic||'sea.webp',name)}<b>${safe(name)}</b></button>`).join('')}</div></div></div>
 <div class=box11 id=infoB></div>
 <div class=cols11><form id=addN><h3>Ajouter un indice</h3><input required maxlength=60 id=nodeName placeholder="Titre de l’indice"><textarea maxlength=1800 id=nodeMemo placeholder="Observation et référence"></textarea>${select('nodePic',['Carte',...marks.map(v=>v[2]),...readings.map(v=>v[1])])}<button class=pill>Épingler</button></form>
 <form id=addE><h3>Relier deux indices</h3>${select('fromB',names)}${select('toB',names,1)}${select('levB',levels)}<textarea id=whyB required maxlength=1800 placeholder="Quelle est la preuve ou la question ?"></textarea><button class=pill>Créer le lien</button></form></div>
 <p class=caption>Les positions et les liens sont enregistrés sur cet appareil. Utilise le carnet pour exporter tes recherches.</p>${goTo(35)}`)
 const cork=$('cork11'),nodes=[...cork.querySelectorAll('.node11')]
 function scale(){cork.style.transform='scale('+zoom+')';$('sizeB').style.width=1300*zoom+'px';$('sizeB').style.height=950*zoom+'px'}
 function paint(){$('wires11').innerHTML=es.map(([a,c,l],j)=>{let x=ns[a].x+86,y=ns[a].y+57,u=ns[c].x+86,v=ns[c].y+57;return `<g data-wire="${j}"><path d="M${x} ${y}L${u} ${v}" stroke="${colors[l]}" stroke-width="${j===selected?6:3}" ${l>1?'stroke-dasharray="9 5"':''}/><circle cx="${(x+u)/2}" cy="${(y+v)/2}" r="14" fill="${colors[l]}"/><text x="${(x+u)/2}" y="${(y+v)/2+5}" fill="#122636" text-anchor="middle">${j+1}</text></g>`}).join('')}
 function edge(j){selected=j;paint();$('infoB').innerHTML=es.length?select('edgeB',links,j)+`<p>${safe(es[j][3])}</p><button id=delE class=pill>Retirer cette liaison</button>`:'Ajoute deux indices et relie-les.';if(es.length){$('edgeB').onchange=e=>edge(+e.target.value);$('delE').onclick=()=>{es.splice(j,1);saveB();selected=0;board()}}}
 function inspect(i){let a=ns[i];$('fromB').value=i;$('infoB').innerHTML=`<h3>${safe(a.name)}</h3><p>${safe(a.memo||'Choisis un lien pour lire son explication.')}</p>${a.link?goTo(...a.link,'Ouvrir le dossier'):''}${es.map(([x,y],j)=>x===i||y===i?`<button class=pill data-wire="${j}">${safe(links[j])}</button>`:'').join('')}<button id=delN class=pill>Retirer l’indice</button>`
 $('delN').onclick=()=>{if(!confirm('Retirer cet indice et ses liaisons ?'))return;ns.splice(i,1);b.edges=es.filter(([x,y])=>x!==i&&y!==i).map(([x,y,l,r])=>[x-(x>i),y-(y>i),l,r]);selected=0;saveB();board()}}
 nodes.forEach((el,i)=>{el.onclick=()=>inspect(i);el.onpointerdown=e=>{let {x,y}=ns[i];el.setPointerCapture(e.pointerId);el.onpointermove=t=>{let n=ns[i];n.x=Math.min(1120,Math.max(0,x+(t.clientX-e.clientX)/zoom));n.y=Math.min(820,Math.max(0,y+(t.clientY-e.clientY)/zoom));el.style.left=n.x+'px';el.style.top=n.y+'px';paint()};el.onlostpointercapture=()=>{el.onpointermove=null;saveB()}}})
 $('wires11').onclick=$('infoB').onclick=e=>{let a=e.target.closest('[data-wire]');if(a)edge(+a.dataset.wire)}
 $('whichB').onchange=e=>{boardName=keys[+e.target.value];save('bn',boardName);selected=0;board()}
 $('newB').onclick=()=>{let t=prompt('Nom du tableau')?.trim().slice(0,55);if(!t||t in boards)return;boardName=t;boards[t]={nodes:[],edges:[]};saveB();save('bn',t);selected=0;board()}
 $('addN').onsubmit=e=>{e.preventDefault();let i=+$('nodePic').value,j=i-27,n=ns.length;ns.push({name:$('nodeName').value,memo:$('nodeMemo').value,pic:i>26?readings[j][6]:i?'elbaf.webp':'sea.webp',link:i>26?[22,j+1]:i?[20,i]:null,x:(n%6)*205+20,y:Math.floor(n/6)%5*172+20});saveB();board();$('viewB').scrollTop=ns[n].y*zoom;$('viewB').scrollLeft=ns[n].x*zoom}
 $('addE').onsubmit=e=>{e.preventDefault();let a=+$('fromB').value,c=+$('toB').value;if(a===c)return alert('Choisis deux indices différents.');selected=es.push([a,c,+$('levB').value,$('whyB').value])-1;saveB();board()}
 $('smaller').onclick=()=>{zoom=Math.max(.22,zoom-.2);scale()};$('larger').onclick=()=>{zoom=Math.min(2,zoom+.2);scale()};$('fitB').onclick=()=>{zoom=$('viewB').clientWidth/1300;scale()};scale();edge(Math.min(selected,es.length-1))
}
const motifs=[['Mur d’Elbaf','elbaf.webp'],...marks.map(([x,y,n])=>[n,'elbaf.webp',x,y]),['Birka · la cité','lore/moon-3.webp'],['Birka · l’exode','lore/moon-4.webp'],['Nika','lore/nika-1.webp'],['Le Sulong','collection/sulongi1.webp'],['Maxim','collection/maxim.webp'],['Lunariens','lore/lunarians-0.webp'],['Shandias','lore/shandia-0.webp'],['La spirale du fruit','collection/gomu-gomu-no-mii15.webp'],['Le chapeau',image(4)],['Le Sunny',image(321)],['La cloche',image(194)],['Shirahoshi',face('Shirahoshi')],['Le soleil des pirates',image(568)],['Le croissant de Wano',image(1015)]]
function symbols(a){
 const pairs=[[8,25],[10,12],[14,21],[0,28],[16,31],[9,32],[17,26],[7,38],[20,33]],names=motifs.map(x=>x[0]),[l,r]=pairs[a]||pairs[0]
 put(`<div class=shortcuts>${pairs.map(([x,y],j)=>goTo(26,j,names[x]+' / '+names[y])).join('')}</div><div class=tools>${select('motA',names,l)}${select('motB',names,r)}</div><div class=cols11 id=pairS></div>
 <div class=box11><h2>Superposition</h2><p>Règle les deux cadrages et touche l’image pour entourer un indice.</p><div id=overlay11><canvas width=960 height=500 id=canvas11></canvas></div>
 <label>Opacité du second motif <input type=range id=opacity11 value=50></label>${['Zoom','Horizontal','Vertical'].map((x,i)=>`<label>${x} <input id=shift${i} type=range min="${i?-480:20}" max="${i?480:300}" value="${i?0:100}"></label>`).join('')}<button class=pill id=resetS>Réinitialiser</button> <a class=pill id=downloadS download="comparaison.png">Enregistrer l’image</a></div>`)
 let pics=[],dots=[]
 const canvas=$('canvas11'),ctx=canvas.getContext('2d')
 function draw(){ctx.clearRect(0,0,960,500);pics.forEach(([im,x,y],j)=>{if(!im.naturalWidth)return;let z=(x?4:1)*Math.min(960/im.width,500/im.height)*(j?+$('shift0').value/100:1);ctx.globalAlpha=j?+$('opacity11').value/100:1;ctx.drawImage(im,480-im.width*z*(x||50)/100+(j?+$('shift1').value:0),250-im.height*z*(y||50)/100+(j?+$('shift2').value:0),im.width*z,im.height*z)});ctx.globalAlpha=1;ctx.strokeStyle='#f33';ctx.lineWidth=5;for(let [x,y] of dots){ctx.beginPath();ctx.arc(x,y,39,0,Math.PI*2);ctx.stroke()}}
 function load(){dots=[];pics=[];$('pairS').innerHTML=['motA','motB'].map(id=>{let i=+$(id).value,[t,p,x,y]=motifs[i],im=new Image();pics.push([im,x,y]);im.onload=draw;im.src=p;return `<div>${x?`<div class=detailCrop style="background-position:${x}% ${y}%"></div>${linkMark10(i,false)}<p>${marks[i-1][3]}</p>`:evidence(p,t)}</div>`}).join('')}
 $('motA').onchange=$('motB').onchange=load;load()
 ;['opacity11','shift0','shift1','shift2'].forEach(id=>$(id).oninput=draw)
 canvas.onclick=e=>{let b=canvas.getBoundingClientRect();dots.push([(e.clientX-b.left)*960/b.width,(e.clientY-b.top)*500/b.height]);draw()}
 $('resetS').onclick=()=>{dots=[];['opacity11','shift0','shift1','shift2'].forEach(id=>$(id).value=$(id).defaultValue);draw()};$('downloadS').onclick=e=>e.target.href=canvas.toDataURL()
}
function family(a){
 const people=[...new Set([...families.flatMap(v=>(v[0]+','+v[1]).split(',')),...social.flatMap(v=>v[1].split(','))])].sort()
 const n=cast[a-1]?.[0]||'Monkey D. Luffy',chip=p=>personId(p)<0?safe(p):`<button class="relative11 ${p===n?'chosen11':''}" onclick="route(29,${personId(p)+1})">${photo(face(p),p)}${safe(p)}</button>`
 let net=new Set([n])
 for(let pass=0;pass<6;pass++)families.forEach(([s,k])=>{let all=(s+','+k).split(',');if(all.some(x=>net.has(x)))all.forEach(x=>net.add(x))})
 put(`<div class=tools>${select('familyPick',people,people.indexOf(n))}${who11(n)}${goTo(3,0,'Tous les personnages')}</div><div class=shortcuts>${['Nefertari Vivi','Shanks','Charlotte Linlin','Sanji','Monkey D. Luffy','Kouzuki Oden','Donquixote Doflamingo','Marshall D. Teach'].map(chip).join('')}</div><h2>Ascendance et descendance</h2>${families.filter(([s,k])=>s.split(',').some(x=>net.has(x))).map(([s,k,r])=>`<div class="box11 tree11">${s.split(',').map(chip).join('')}<div>│<br>▼</div>${k.split(',').map(chip).join('')}<p>Source · ${r}</p></div>`).join('')||'<p>Aucune filiation documentée dans cet arbre.</p>'}
 <h2>Liens choisis et collatéraux</h2>${social.filter(v=>v[1].split(',').some(x=>net.has(x))).map(([t,s,r])=>`<div class=box11><h3>${t} · ${r}</h3>${s.split(',').map(chip).join('')}</div>`).join('')||'Aucun lien supplémentaire recensé.'}<details class=hint10><summary>Hypothèses de transmission · liens en pointillés</summary><div class=dashed11>${chip('Joy Boy')} · héritage supposé de volonté · ${chip('Monkey D. Luffy')}</div>${goTo(17,1,'Le D. chez plusieurs peuples')}</details>`)
 $('familyPick').onchange=e=>route(29,personId(people[+e.target.value])+1)
}
function factions(a){
 let names=[...new Set([...groups.map(v=>v[0]),...clubs.flatMap(v=>v.map(t=>t[0]))])]
 function draw(){let name=names[+$('grpPick').value],row=groups.find(g=>g[0]===name),members=[[],[]]
 clubs.forEach((list,j)=>list.forEach(([k,past])=>{if(k===name)members[+!!past].push(j)}))
 $('org11').innerHTML=`<h2>${name}</h2>${arbres16(name,names)}${row?`<div class=box11>${row[2].split(' → ').map(x=>'<strong>'+x+'</strong>').join(' → ')}<p>${row[3]}</p>${source11(row[4])}${row[5].split(',').map(who11).join('')}${goTo(6,+row[1],'Lieu associé')}</div>`:''}${members.map((arr,k)=>arr.length?`<h3>${k?'Anciens liens':'Membres et associés'} · ${arr.length}</h3>${people8(arr)}`:'').join('')}`}
 put(`<div class=tools>${select('grpPick',names,a)}${goTo(29)}</div><div class=shortcuts>${groups.map(([n],i)=>btn(n,'grp'+i)).join('')}</div><div id=org11></div>`)
 groups.forEach((v,i)=>register('grp'+i,()=>route(31,i)));$('grpPick').onchange=e=>route(31,+e.target.value);draw()
}
function posters(){
 put(`<p>Jalons jusqu’au chapitre 1058, en millions de berrys. Une prime reflète aussi la menace politique perçue.</p><div class=posters11>${bounty.map(([n,p,d],i)=>`<div><strong>WANTED</strong>${photo(face(n),n)}<h3>${n}</h3><b>${p}</b><p>${d}</p>${goTo(15,order.indexOf(n)+1,'Évolution')}${who11(n)}</div>`).join('')}</div>`)
}

function map(){
 const periods=['Avant la guerre','Siècle oublié','Après la submersion','Époque de Rocks','Voyage de Roger','Aujourd’hui']
 const sets=[
 ['Pierres','#8b2560',[12,14,23,26,27,29]],
 ['Armes antiques','#e35e14',[12,14,16,23,29]],
 ['Empereurs','#b8322b',[27,29,39,44,23]],
 ['Marine et Gouvernement','#194a9d',[1,17,21,22,28,30]],
 ['Royaumes membres · exemples','#6b4094',[12,11,25,23,43]],
 ['Commerce et trafics','#c08d0f',[24,25,29]],
 ['Civilisations et vestiges','#26633c',[13,14,29,31,34,40]],
 ['Ciel et profondeurs','#236b8d',[14,23]],
 ['Roger','#d92530',[14,16,23,29,26]],
 ['Rocks · points connus','#402845',[28,39,35]],
 ['Révolutionnaires','#108952',[38,34,43,46,28]],
 ['Roger et Garp · God Valley','#492864',[35,22]]]
 const intro=['Hypothèse de relief avant la montée des eaux. Les noms modernes servent uniquement de repères.','Shandora, Wano et la forêt marine donnent trois points de comparaison. Les fronts restent inconnus.','Le monde a perdu des terres. Le relief de chaque île reste inconnu.','La Rêverie, Hachinosu et God Valley jalonnent le parcours de Xebec.','Étapes documentées du dernier voyage. La position de Laugh Tale reste inconnue.','Les couches recensent des lieux associés aux sujets, y compris d’anciens territoires.']
 $('ocean').insertAdjacentHTML('beforebegin',`<div class=box11><div class=tools>${select('epoch11',periods,5)}<label>Niveau relatif <output id=depth11></output><input type=range id=water11 min=-200 max=0 value=0 step=5></label></div><p id=tide11></p><details open><summary>Couches et trajets</summary><div class=layer11>${sets.map(([n,c],i)=>`<label><input id=layer${i} type=checkbox> ${n}</label>`).join('')}</div></details><div id=key11></div><p class=caption>Simulation illustrative · les contours utilisent un relief inventé. Les lignes relient des lieux associés et ne donnent ni coordonnées réelles ni frontières officielles.</p></div>`)
 let svg=$('board').querySelector('svg')
 svg.querySelector('rect[width="1600"]').insertAdjacentHTML('afterend','<g id=land11></g>')
 svg.insertAdjacentHTML('beforeend','<g id=routes11></g>')
 function tide(){let z=-$('water11').value/200;$('depth11').textContent=' '+$('water11').value+' m';$('land11').innerHTML=ports.map(([,s,x,y],i)=>!+x||[14,18,26,28,37].includes(i)?'':`<ellipse cx="${x}" cy="${y}" rx="${z*(54+i%7*14)}" ry="${z*(31+i%5*11)}" fill="#b9bb74" opacity=".66" transform="rotate(${(i%9)*9-36} ${x} ${y})"/>`).join('')}
 function redraw(){let html='',key='';sets.forEach(([n,c,ids],i)=>{if(!$('layer'+i).checked)return
 if(i===5||i>=8)html+=`<polyline points="${ids.map(j=>ports[j].slice(2,4).join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="5" stroke-dasharray="10 5"/>`
 html+=ids.map(j=>`<circle cx="${ports[j][2]}" cy="${ports[j][3]}" r="${19+(i%5)*6}" stroke="${c}" fill="none" stroke-width="5"/>`).join('')
 key+=`<div style="border-left:6px solid ${c};padding-left:12px;margin:12px 0"><b>${n}</b> ${ids.map(j=>entry(ports[j][0],'focusPlace('+j+',true)')).join('')}</div>`})
 $('key11').innerHTML=key;$('routes11').innerHTML=html}
 function era(){let j=+$('epoch11').value;$('tide11').textContent=intro[j];$('water11').value=[-200,-100,0,0,0,0][j];sets.forEach((v,i)=>$('layer'+i).checked=[[6],[0,1],[6,7],[9,11],[8],[]][j].includes(i));$('trace').checked=j===5;$('trace').onchange();tide();redraw()}
 $('epoch11').onchange=era;$('water11').oninput=tide;sets.forEach((v,i)=>$('layer'+i).onchange=redraw);era()
}
const bookmark=()=>[current,currentArg],same=(a,b)=>a[0]===b[0]&&a[1]===b[1],key11=(i,a)=>links[i]+'/'+a
function bookmarks(){
 let date=bookmark(),star=$('star11')
 if(!star)return
 star.textContent=saved.some(x=>same(x,date))?'★ Enregistré':'☆ Enregistrer'
 star.onclick=()=>{saved=saved.some(x=>same(x,date))?saved.filter(x=>!same(x,date)):[[...date,document.title.split(' · Atlas')[0]],...saved];save('saved',saved);bookmarks()}
 $('memo11').onclick=()=>note(date)
}
function note([i,a]){
 let key=key11(i,a)
 show('Carnet · '+labels10[i],`<p>Cette note est privée et reste dans ce navigateur.</p><textarea id=memoText maxlength=10000 rows=10>${safe(journal[key]||'')}</textarea><button class=pill id=write11>Enregistrer</button>${goTo(35)}`)
 $('write11').onclick=()=>{let t=$('memoText').value.trim();if(t)journal[key]=t;else delete journal[key];save('notes',journal);modal.close();if(current===35)notebook()}
}
function notebook(){
 put(`<div class=box11><h2>Mes réponses</h2><p>Les réponses au questionnaire ont leur propre téléchargement. Tu peux reprendre au premier sujet laissé en attente.</p>${goTo(41,40,'Reprendre le questionnaire')}</div><div class=box11><h2>Favoris</h2>${saved.map(([i,a,t],k)=>`<p><a href="#${key11(i,a)}">${safe(t)} · ${labels10[i]}</a> ${btn('Retirer','rm'+k)}</p>`).join('')||'Choisis ☆ Enregistrer sur une page.'}
 ${[...saved9].map(j=>goTo(22,j,readings[j-1][1])).join('')}<h2>Notes personnelles</h2>${Object.entries(journal).map(([k,v],i)=>`<h3><a href="#${k}">${k}</a></h3><p class=memo11>${safe(v)}</p>${btn('Modifier','edit'+i)}`).join('')||'Utilise le bouton Prendre une note pendant ta lecture.'}
 <h3>Tableaux</h3>${Object.keys(boards).map((v,i)=>btn(v,'board'+i)).join('')}</div>
 <div class=box11><h2>Transférer sur un autre appareil</h2><p>L’export contient tes notes privées, tes tableaux et tes favoris. Conserve-le dans un dossier personnel. L’import fusionne les favoris et reprend les notes et tableaux du même nom.</p>
 <a class=pill id=export11 download="atlas-carnet.json">Exporter mon carnet</a><label>Importer <input id=import11 type=file accept=".json"></label><p id=err11></p></div>`)
 saved.forEach((v,i)=>register('rm'+i,()=>{saved.splice(i,1);save('saved',saved);notebook()}))
 Object.keys(boards).forEach((v,i)=>register('board'+i,()=>{boardName=v;save('bn',v);route(24)}))
 Object.keys(journal).forEach((k,i)=>register('edit'+i,()=>{let [s,a]=k.split('/');note([links.indexOf(s),+a])}))
 $('export11').href='data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify({version:1,saved,journal,boards,citations:[...saved9]}))
 $('import11').onchange=async e=>{try{
 const file=e.target.files[0];if(file.size>5000000)throw Error()
 let data=JSON.parse(await file.text()),ok=t=>typeof t==='string'&&t.length<=10000,idx=(i,n)=>Number.isInteger(i)&&i>=0&&i<n,valid=([i,a])=>idx(i,links.length)&&idx(a,bounds()[i])
 if(data.version!==1||!data.saved.every(v=>Array.isArray(v)&&valid(v)&&ok(v[2]))||!data.citations.every(j=>idx(j-1,readings.length))||!Object.entries(data.journal).every(([k,v])=>{let [n,a]=k.split('/');return ok(v)&&valid([links.indexOf(n),+a])&&k===n+'/'+Number(a)}))throw Error()
 for(let [name,b] of Object.entries(data.boards)){
 if(!ok(name)||name in Object.prototype||!b.nodes.every(v=>ok(v.name)&&ok(v.memo??'')&&Number.isFinite(v.x)&&Number.isFinite(v.y)&&(!v.link||Array.isArray(v.link)&&v.link.length===2&&valid(v.link))&&(idx(v.pic,1200)||starting().nodes.map(x=>x.pic).includes(v.pic)||v.pic==='sea.webp'))||!b.edges.every(([x,y,l,t])=>idx(x,b.nodes.length)&&idx(y,b.nodes.length)&&idx(l,5)&&ok(t)))throw Error()}
 if(!confirm('Fusionner les favoris et importer ces recherches ?'))return
 saved=[...saved,...data.saved.filter(v=>!saved.some(x=>same(x,v)))];saved9=new Set([...saved9,...data.citations]);keep9('fav',[...saved9]);journal={...journal,...data.journal};boards={...boards,...data.boards};save('boards',boards);save('notes',journal);save('saved',saved);notebook()
 }catch{$('err11').textContent='Import impossible. Vérifie le format de ton export Atlas.'}}
}
const chapterForm=['Résumé','Nouveaux personnages et techniques','Repères historiques et biographies à actualiser','Mystères résolus ou ouverts','Théories renforcées ou contredites','Sources et pages à vérifier']
const issues=openApp+'/issues'
function propose(kind,chapter=''){
 let fields=chapter?chapterForm:['Mon observation','Pourquoi ce lien ?','Chapitres, épisodes ou pages','Objections ou corrections']
 show(kind,`<p>Prépare ta contribution, puis relis-la sur GitHub avant de la publier publiquement. Aucun envoi automatique.</p><form id=proposal11><input id=proposalTitle required maxlength=95 placeholder="Titre" value="${chapter?'Chapitre '+Number(chapter):''}">${fields.map((t,i)=>`<label>${t}<textarea id=prop${i} maxlength=420 ${i===0?'required':''}></textarea></label>`).join('')}<button class=pill>Relire sur GitHub ↗</button></form>`)
 $('proposal11').onsubmit=e=>{e.preventDefault();let body=fields.map((t,i)=>'### '+t+'\n'+$('prop'+i).value).join('\n\n');window.open(issues+'/new?'+new URLSearchParams({title:'['+kind+'] '+$('proposalTitle').value,body}),'_blank','noopener')}
}
function forum(chapter=false){
 put(`<div class=box11><h2>Le bureau des lecteurs</h2><p>Ton compte GitHub sert de profil public. Les contributions s’ouvrent dans Issues. Réponds dans le fil ou vote avec une réaction 👍. Les brouillons de ton carnet restent privés.</p>
 <div class=shortcuts>${ext('https://github.com/signup','Créer un compte GitHub')} ${ext('https://github.com/settings/profile','Mon profil')} ${ext(issues,'Toutes les discussions')} ${btn('Proposer une théorie','theory')}${btn('Partager un indice','hint')}${btn('Signaler une erreur','bug')}</div></div>
 <h2>Contributions validées</h2><div id=feed11>Lecture du registre…</div>
 <details class=hint10><summary>Modération et suivi des théories</summary><p>Les propositions sur GitHub sont publiques dès leur envoi. Seuls les responsables du dépôt peuvent leur attribuer le label atlas-valide pour les afficher ici. Les labels confirmee et contredite conservent le verdict. Fermer une discussion conserve son historique. Retirer atlas-valide la masque de l’Atlas.</p>${ext(issues+'/labels','Gérer les labels')} ${ext(issues+'?q=is%3Aissue+no%3Alabel','À examiner')} ${ext(issues+'?q=is%3Aissue+label%3Aconfirmee','Confirmées')} ${ext(issues+'?q=is%3Aissue+label%3Acontredite','Contredites')}</details>`)
 feed($('feed11'))
}
async function feed(el,n=0){
 try{let res=await fetch('https://api.github.com/repos/N3O3000/OnePiece-Atlas/issues?state=all&labels=atlas-valide&per_page=100',{credentials:'omit',referrerPolicy:'no-referrer'});if(!res.ok)throw Error()
 let records=(await res.json()).filter(x=>!x.pull_request&&Number.isInteger(x.number)&&(!n||x.title.includes('Chapitre '+n)))
 el.innerHTML=records.map(x=>`<div class=box11>${ext(issues+'/'+x.number,x.title)}<p>${safe(x.user.login)} · ${safe(x.labels.map(l=>l.name).join(' · '))} · 👍 ${Number(x.reactions?.['+1']||0)} · ${Number(x.comments)} réponses</p><p class=memo11>${safe((x.body||'').slice(0,2500))}</p></div>`).join('')||'Aucune contribution validée dans les 100 derniers fils retenus.'
 }catch{el.innerHTML=ext(issues+'?q=label%3Aatlas-valide','Consulter le registre sur GitHub')}
}
function chapters11(n){
 let data=[...readings.map(([s,t,p,ja,fr,u,e,c],j)=>[c,22,j+1,t]),...words.map((v,j)=>[v[3],18,j+1,v[1]+' · '+v[2]]),...ideas.map((v,j)=>[v[7],17,j+1,v[1]]),...marks.map((v,j)=>[v[5],20,j+1,v[2]]),...fights.map((v,j)=>[v[7],30,j+1,v[0]]),...mysteries.map((v,j)=>[v[7],25,j+1,v[0]]),...science.map((v,j)=>[v[5],28,j+1,v[0]]),...moon.map((v,j)=>[v[6],27,j+1,v[0]]),...news.map((v,j)=>[v[5],32,j+1,v[0]])]
 let found=data.filter(v=>v[0].split(',').includes(String(n))),events=dates.filter(v=>v[4].split(/,| · /).some(r=>{let [a,b]=r.split('–').map(Number);return n>=a&&n<=(b||a)}))
 put(`${atlas15.chapter(n)}<form class=tools id=ch11><input type=number min=1 max=9999 id=num11 placeholder="Numéro du chapitre" required value="${n||''}"><button class=pill>Rechercher</button>${[1,434,967,1085,1116,1138,1201].map(x=>goTo(37,x,'Ch. '+x)).join('')}</form>
 <div class=box11>${n?`<h2>Chapitre ${n}</h2>${events.map(v=>'<h3>'+v[2]+'</h3><p>'+v[3]+'</p>').join('')}${found.map(([c,i,j,t])=>goTo(i,j,labels10[i]+' · '+t)).join('')||(!events.length?'Aucune notice locale pour ce numéro.':'')}<div id=updates11></div>${btn('Proposer une mise à jour','chapter')} ${goTo(36)}`:`<h2>Index de lecture</h2><p>Explore les renvois de la version actuelle, jusqu’au chapitre 1201. Les nouvelles contributions sont relues avant affichage sur le site.</p>${[...new Set(data.flatMap(v=>v[0].split(',').map(Number)).filter(Boolean))].sort((a,b)=>b-a).map(x=>goTo(37,x,String(x))).join('')}`}</div>`)
 $('ch11').onsubmit=e=>{e.preventDefault();route(37,+$('num11').value)}
 if(n){register('chapter',()=>propose('Mise à jour',n));feed($('updates11'),n)}
}

const safeScenes=rows(`1|4|Fuchsia|Shanks confie son chapeau à Luffy. Pour le rendre, le garçon devra d’abord prendre la mer.
6|3|Shells Town|Luffy et Zoro quittent la base. Kobby choisit la Marine.
41|17|Le Merry|Usopp quitte son village et rejoint ses nouveaux compagnons.
52|24|Le serment|Zoro mesure la distance qui le sépare de Mihawk et fait une promesse à son capitaine.
68|30|Baratie|Sanji quitte Zeff pour chercher All Blue.
81|37|Cocoyashi|Nami finit par demander de l’aide. Luffy pose son chapeau sur sa tête.
100|53|Loguetown|Une tempête accompagne le départ des pirates vers Grand Line.
105|63|Le cap des Jumeaux|Luffy dessine un pavillon sur Laboon et lui promet un autre duel.
153|91|Drum|Chopper voit les cerisiers fleurir dans la neige.
216|129|Un salut silencieux|Vivi demande à ses amis si elle sera encore des leurs. Ils lèvent le bras.
225|147|Les rêves|À Mock Town, un inconnu défend le droit de rêver.
298|193|La cloche|Le son de la cloche rejoint la mer bleue.
398|278|Le choix de Robin|Robin dit enfin vouloir continuer le voyage.
430|312|Les adieux|Le Merry arrive au terme de sa dernière traversée.
441|325|Banaro|Ace affronte Teach pour protéger son frère.
489|381|Le musicien|Brook découvre que Laboon attend toujours.
513|405|La séparation|Les compagnons disparaissent un par un devant Luffy.
574|483|Le dernier geste|Ace protège Luffy du coup de Sakazuki.
597|516|L’entraînement|Rayleigh présente les bases du Haki à Luffy.
649|569|La voix|Robin découvre le lien entre la princesse sirène et Poséidon.
790|733|Dressrosa|La cage disparaît après la chute de Doflamingo.
818|770|Zou|Les pierres rouges indiquent comment chercher la dernière île.
896|871|Le miroir|Le duel face à Katakuri prend fin.
967|968|Le nom de l’île|Roger baptise Laugh Tale.
1044|1071|Les tambours|Luffy découvre le Gear Fifth.
1066|1097|Ohara|Shaka révèle le sauvetage des livres.
1085|1119|Le message|Cobra confie à Sabo le secret de sa famille.
1102|1136|Les souvenirs|Bonney comprend le sacrifice de Kuma.
1122|1153|Emet|Le robot utilise la force que Joy Boy avait gardée pour lui.
1133|1164|Elbaf|Robin retrouve Saul.`)
let install=null
function prefs(){
 document.body.classList.toggle('day11',get('light',false))
 document.body.classList.toggle('quiet11',get('read',false))
 document.body.classList.toggle('safe11',!!limit)
}
function guard(){
 put(`<div class=box11><h2>Confort de lecture</h2>${btn(get('light',false)?'Thème nuit':'Thème parchemin','light')} ${btn(get('read',false)?'Affichage normal':'Lecture sans distractions','read')} ${install?btn('Installer l’Atlas','install'):''}
 <p>Pour installer l’Atlas, utilise aussi l’option « Ajouter à l’écran d’accueil » ou « Installer » du navigateur si elle est disponible. Les dossiers locaux déjà chargés peuvent être relus hors connexion.</p></div>
 <div class=box11><h2>Lecture protégée</h2><p>Le mode protégé remplace l’accès libre par une sélection de scènes sans images ultérieures. Les notices complètes, le moteur général et les discussions sont masqués jusqu’à sa désactivation.</p>
 <form id=protect11 class=tools>${select('mode11',['Chapitre lu','Épisode vu'],limit?.mode||0)}<input type=number min=1 max=9999 id=cut11 required placeholder="Dernier numéro" value="${limit?.n||''}"><button class=pill>Limiter la lecture</button></form>
 ${limit?btn('Désactiver et ouvrir tout le site','off'):''}<div id=protected11></div></div>`)
 $('protect11').onsubmit=e=>{e.preventDefault();limit={mode:+$('mode11').value,n:+$('cut11').value};save('limit',limit);route(38)}
 if(limit)$('protected11').innerHTML=`<h3>${limit.mode?'Épisode':'Chapitre'} ${limit.n} · sélection disponible</h3>`+safeScenes.filter(v=>+v[limit.mode]<=limit.n).reverse().map(([c,e,n,d])=>`<details><summary>Ch. ${c} · Ép. ${e} · ${n}</summary><p>${d}</p></details>`).join('')
}
function index11(){return cardsOf(sections.slice(0,-1).map(([s,t,d,p],i)=>card(24+i,0,t,p,'Atlas · '+(i+1),d)))}
const quick11=()=>`<div class=quick11>${[24,25,26,6,30,32,35,38,39].map(i=>goTo(i)).join('')}</div>`
function page(i,a){
 if(i===42)return lectures13.page(a)
 if(i===40)return compass12.hub(a)
 if(i===41)return compass12.interview(a)
 pages.innerHTML=`<div class="reading lab11"><h1>${labels10[i]}</h1><p class=lead>${tips10[i]}</p><div id=lab11></div></div>`
 if(i===24)return board()
 if(i===26)return symbols(a)
 if(i===29)return family(a)
 if(i===31)return factions(a)
 if(i===34)return posters()
 if(i===35)return notebook()
 if(i===36)return forum()
 if(i===37)return chapters11(a)
 if(i===38)return guard()
 if(i===39)return put(index11())
 shelf(i)
}
function moreSearch(add){
 textes15.liens.forEach((v,j)=>add(threads[j][0],into(12,j+1),'Liens entre épisodes',v.join(' ')))
 lectures13.entries.forEach(e=>add(e.title,into(42,e.id),'Théorie de lecteur',e.fact+' '+e.reading+' '+textes15.notes[e.id-1].join(' ')))
 for(let [i,list] of [[25,mysteries],[27,moon],[28,science],[30,fights],[31,groups],[32,news],[33,echoes]])list.forEach((v,j)=>add(v[0],into(i,j+(i===31?0:1)),labels10[i],v.slice(2).join(' ')))
}
let bounds12
function bounds(){return bounds12??=[track.length,13,12,cast.length+1,1,1,48,21,18,6,71,46,25,11,4,order.length+1,6,ideas.length+1,words.length+1,rocks.length+1,marks.length+1,cast.length+1,readings.length+1,1,1,mysteries.length+1,9,moon.length+1,science.length+1,cast.length+1,fights.length+1,new Set([...groups.map(v=>v[0]),...clubs.flatMap(v=>v.map(t=>t[0]))]).size,news.length+1,echoes.length+1,1,1,1,10000,1,1,4,41,lectures13.entries.length+1]}
register('light',()=>{save('light',!get('light',false));prefs();guard()})
register('read',()=>{save('read',!get('read',false));prefs();guard()})
register('off',()=>{limit=null;save('limit',null);route(23)})
register('theory',()=>propose('Théorie'));register('hint',()=>propose('Indice'));register('bug',()=>propose('Correction'))
register('install',()=>install?.prompt())
function init(){
 prefs()
 document.addEventListener('click',e=>{let k=e.target.closest('[data-do]')?.dataset.do;if(k&&Object.hasOwn(actions,k))actions[k]()})
 window.addEventListener('beforeinstallprompt',e=>{install=e;if(current===38)guard()})
 if(location.protocol==='https:'&&'serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{})
 
 modal.addEventListener('close',()=>modal.classList.remove('side11'))
 document.addEventListener('keydown',e=>{if(!limit&&e.key==='/'&&!modal.open&&!['INPUT','TEXTAREA','SELECT'].includes(e.target.tagName)){e.preventDefault();searchAll()}})
}
function after(i,a){
 document.querySelectorAll('header nav button').forEach((el,k)=>el.classList.toggle('here12',k===(i===23?0:1+(i===40?a:compass12.owner(i)))))

 prefs()
 if(![23,40,41].includes(i)&&!limit){
 $('crumb10').querySelector('.actions12menu')?.remove()
 $('crumb10').insertAdjacentHTML('beforeend',`<details class=actions12menu><summary>Mes outils</summary><div class=navtools11><button id=star11>☆</button><button id=memo11>Prendre une note</button>${goTo(35)}${goTo(38)}</div></details>`)
 bookmarks()
 }
 if(i===6)map()
 if(i===23){
 let q=$('mainSearch10')
 q.insertAdjacentHTML('afterend','<div id=matches11 hidden></div>')
 q.oninput=()=>{let x=norm(q.value),m=$('matches11');m.hidden=!x;if(!x)return
 let names=cast.flatMap(([n,,,,,p],j)=>norm(n+' '+(aliases[n]||'')).includes(x)?[`<button type=button onclick="route(21,${j+1})">${photo(p,n)} ${safe(n)}</button>`]:[]).slice(0,4)
 let section=labels10.flatMap((n,j)=>norm(n).includes(x)?[`<button type=button onclick="route(${j})">${n}</button>`]:[]).slice(0,2)
 m.innerHTML=section.join('')+names.join('')+'<button type=submit>Tous les résultats →</button>'}
 q.onkeydown=e=>{if(e.key==='Escape')$('matches11').hidden=true}
 }
}
return {bookmarks,init,page,after,moreSearch,bounds,quick11,locked:()=>!!limit}
})()
const compass12=(()=>{
const paths=[
['Suivre l’histoire','stills/967.webp','Choisis une escale, un événement du passé ou un épisode.','Deux dates peuvent appartenir à la même scène. La première indique quand les faits se produisent dans le monde de One Piece. La seconde indique quand le lecteur les découvre. Pour suivre Luffy, commence par son voyage. Pour reconstituer le passé de Roger, ouvre plutôt l’histoire du monde.',[['Récit et chronologie',0,1,7],['Comprendre une scène',12,33,30,32],['Retrouver une parole',18,22,13]]],
['Explorer le monde','sea.webp','Retrouve une île, un personnage, un pouvoir ou un objet.','Choisis un point de départ. Sur une île, demande-toi qui gouverne et qui y vivait avant. Pour un personnage, distingue sa famille, son équipage et les personnes dont il poursuit le rêve. Tu peux aussi partir d’un objet et suivre ses propriétaires successifs.',[['Lieux et habitants',6,5,8,10],['Personnages et alliances',3,21,29,31,34],['Pouvoirs et équipement',4,15,16,11,28]]],
['Enquêter','elbaf.webp','Examine la fresque, les pierres et les théories sur le D.','Commence par une question précise, puis cherche une scène qui pourrait contredire ton idée. Par exemple, si la machine de la fresque alimente une arme, où le dessin montre-t-il le passage de l’énergie entre les deux ? Garde séparés le détail visible, le récit d’un témoin et ta propre interprétation.',[['Les grandes énigmes',42,20,2,17],['Textes et civilisations',19,27,9,25],['Comparer les indices',26,24]]],
['Mes outils','stills/194.webp','Retrouve tes écrits, tes réglages et les contributions.','Les notes et les réponses aux questions restent dans ton navigateur. Tu peux les relire et les télécharger. Pour présenter une idée publiquement, passe par la communauté.',[['Espace personnel',35,41,38],['Participer',36,37],['Tous les dossiers',14,39]]]]
const texts=`0|Pourquoi s’arrêter ici ?|Chaque escale change ce que l’équipage est capable de faire. Au Baratie, Luffy cherche un cuisinier. Pour comprendre pourquoi Sanji hésite à partir, il faut aussi regarder ce qu’il doit à Zeff. Le même départ peut ainsi résoudre un problème à bord et ouvrir une vieille blessure à terre.|Quelle escale a changé le rôle d’un membre à bord ? Quel départ aurait pu ne jamais avoir lieu, et pourquoi ?
1|Comment dater un souvenir ?|La rencontre entre Shanks et Teach dont témoigne la cicatrice appartient au passé. La scène où Shanks met Barbe Blanche en garde montre surtout ce que cette blessure signifie pour lui bien plus tard. Le témoignage donne un ordre entre les événements, sans fournir à lui seul un jour précis.|Quel événement mal daté veux-tu situer en priorité ? Quels faits certains placerais-tu juste avant et juste après ?
2|Pourquoi le vide compte-t-il ?|Imagine deux archives séparées par un siècle manquant. D’un côté subsistent des traces d’une civilisation. De l’autre, une institution a le pouvoir d’interdire les recherches. Entre les deux, il faut encore expliquer la guerre, le sort des vaincus et le choix de ceux qui ont confié leur mémoire à la pierre.|Qui aurait eu intérêt à conserver une trace de la guerre ? Que craignait-on que les générations suivantes découvrent ?
3|Par quel personnage commencer ?|Entre dans le récit par une décision. Robin choisit de protéger ses proches en s’éloignant d’eux. Pour comprendre ce choix, reviens à Ohara, puis regarde ce qui change à Enies Lobby quand ses amis refusent de la laisser partir. La fiche sert à retrouver les témoins de chaque étape.|Quel personnage secondaire mérite une biographie plus longue ? Quelle scène révèle le mieux sa motivation ?
4|À qui appartient la technique ?|Un fruit transmet une capacité. Le combattant invente un usage adapté à son corps et à son expérience. Avec le pouvoir de séparation de Baggy, par exemple, résister aux lames et déplacer des parties de son corps répondent à deux problèmes différents. Cherche aussi ce que l’adversaire peut encore atteindre.|Quel fruit est sous-estimé selon toi ? Dans quelle situation un autre porteur l’utiliserait-il différemment ?
5|Une île, plusieurs histoires|À Alabasta, le manque d’eau touche la population avant que les habitants comprennent les manœuvres politiques qui l’aggravent. Pour lire une fiche de pays, suis d’abord une ressource comme l’eau, puis regarde qui en contrôle l’accès et sur qui retombent les soupçons.|De quel pays voudrais-tu raconter la vie quotidienne ? Qui y gagne ou y perd après le passage des pirates ?
6|Comment lire la carte ?|Red Line coupe la route maritime de Grand Line, bordée par les Calm Belts. Pour comprendre le passage vers le Nouveau Monde, compare le trajet autorisé au-dessus du continent et la plongée vers l’île des Hommes-Poissons. La carte schématise les trajets. Le relief du curseur marin est une simulation inventée.|Quel trajet te paraît difficile à comprendre ? Quelles étapes et quels obstacles voudrais-tu pouvoir suivre sur la carte ?
7|Que chercher dans un épisode ?|Repère la personne qui détient une information au début, puis celle qui la possède à la fin. Un spectateur peut avoir vu une trahison pendant que l’équipage continue à faire confiance au traître. Ce décalage explique parfois plusieurs épisodes de décisions apparemment absurdes.|Quel épisode veux-tu revoir scène par scène ? Quelle information y passe facilement inaperçue ?
8|Comment présenter un peuple ?|Distingue les particularités physiques, les traditions et les choix politiques. Chez les Minks, le Sulong aide à comprendre l’importance de la pleine lune. Le refus de livrer Raizo raconte autre chose, une fidélité collective dont il faut rechercher l’origine dans les liens avec Wa.|Pourquoi vois-tu deux Minks sur la fresque aux repères 10 et 12 ? Que représente chacun selon toi ?
9|Le trésor et le bon moment|Le rire de Roger et le constat que son équipage est arrivé trop tôt posent deux questions différentes. Une explication du One Piece devrait rendre compte de la réaction des voyageurs et dire ce qui empêchait d’agir immédiatement. Essaie de faire fonctionner ton idée avec ces deux contraintes.|Que trouve-t-on physiquement à Laugh Tale selon toi ? Pourquoi Roger aurait-il ri, et que manquait-il à son époque ?
10|Comment distinguer les créatures ?|À Little Garden, les dinosaures renseignent sur l’isolement de l’île. À Impel Down, la présence d’une bête à un étage précis invite à étudier le rôle que la prison lui impose. À Punk Hazard, il faut également rechercher les traces d’intervention scientifique. L’apparence seule ne suffit pas à classer un spécimen.|Quelle bête de Little Garden, d’Impel Down ou d’un laboratoire manque de détails ? Quel comportement faut-il illustrer ?
11|Pourquoi suivre les objets ?|Un chapeau prêté crée une promesse de retrouvailles. Des plans transmis de maître à élève confient une responsabilité à ceux qui les conservent. Pour chaque objet, distingue son usage immédiat, la personne qui le transmet et les conditions dans lesquelles il pourrait être rendu ou détruit.|Quel objet pourrait devenir décisif à la fin ? Qui doit le posséder, savoir l’utiliser ou y renoncer ?
12|Pourquoi rapprocher deux épisodes ?|Quand une vieille promesse est racontée par une seconde personne, demande-toi ce qu’elle ajoute. Laboon donne d’abord un visage à l’attente. Le passé de Brook explique ensuite ce que le retour aurait coûté à ceux qui étaient partis. Relire la première rencontre transforme la promesse de Luffy.|Quelles scènes éloignées voudrais-tu mettre côte à côte ? Quel détail de la seconde change le sens de la première ?
13|Qui parle exactement ?|Une parole d’un personnage exprime ce qu’il sait, croit ou veut faire croire. Une réponse signée par Oda dans un SBS appartient à un autre contexte. Pour retrouver sa portée, conserve la question du lecteur, le tome et le ton de la réponse, surtout quand elle contient une plaisanterie.|Quelle déclaration d’Oda aimerais-tu retrouver ? Te souviens-tu du support ou de la question qui lui était posée ?
14|Trouver le bon dossier|Si tu connais un nom, commence par la recherche. Si tu as seulement un souvenir visuel, ouvre une collection illustrée. Pour un mystère dont tu ignores le nom, choisis une scène et note les personnages présents, les objets visibles et la question qui reste ouverte.|Que tapes-tu spontanément quand tu arrives ici ? Quelle page cherches-tu encore trop longtemps ?
15|Qu’est-ce qui a changé ?|Pour chaque transformation, identifie le problème que la précédente ne résolvait pas. Compare ensuite la vitesse, la portée, la durée et les effets sur le corps. Deux formes peuvent coexister parce que l’une économise les forces nécessaires pour utiliser l’autre au moment décisif.|Quelles formes veux-tu comparer en images ? Quelle limite du pouvoir est essentielle à tes yeux ?
16|À quoi tient la valeur d’une lame ?|Une lame peut avoir un grade renommé et une importance intime très différente. Pour Zoro, Wadō Ichimonji porte la mémoire de Kuina. Une comparaison utile suit aussi la façon dont le sabreur apprend à maîtriser une arme et les moments où il refuse de s’en séparer.|Quelle lame a l’histoire la plus intrigante ? Quel lien fais-tu entre son forgeron, ses porteurs et sa maîtrise ?
17|La piste des D.échus|Dans cette hypothèse, renoncer à vivre au sommet serait devenu un signe d’infériorité aux yeux des vainqueurs. La famille de Lili fournit le point de départ. La difficulté consiste à expliquer comment une décision politique aurait pu laisser la même initiale dans des lignées aux ambitions opposées. Le jeu de mots français donne un titre à la théorie. Il ne prouve pas l’origine du D.|Le D. était-il un nom choisi, une insulte imposée ou un signe plus ancien ? Comment expliquerais-tu Teach dans cette lecture ?
18|Que sait le témoin ?|Quand un personnage raconte la vie de Roger, situe d’abord sa rencontre avec lui. Un membre de son équipage peut décrire une traversée à laquelle il a participé. Un adversaire aura parfois mieux vu ses choix au combat. Le point de vue indique les limites du témoignage.|Quel témoignage sur Roger ou Joy Boy te paraît incomplet ? Qu’est-ce que son auteur pourrait ignorer ou dissimuler ?
19|Comment suivre une inscription ?|Commence par distinguer la pierre, son emplacement et le message qu’un lecteur en rapporte. À Skypiea, le texte ancien et la trace laissée par le passage de Roger se côtoient. Les attribuer à la même époque effacerait justement ce que ce lieu raconte de deux voyages séparés.|Quelle pierre veux-tu traiter en premier ? Quel rapprochement fais-tu entre son emplacement, ses gardiens et son contenu ?
20|Comment lire les deux côtés de l’arbre ?|Essaie de suivre les étoiles jusqu’aux engrenages à droite, puis regarde le soleil dans la main de la créature à gauche. Le lien entre les scènes dépend d’une hypothèse sur le sens du temps. L’arbre pourrait séparer deux époques ou simplement deux lieux. Cherche le détail qui permettrait de choisir.|Quel indice donne le sens de lecture de la fresque ? Que signifie pour toi le motif commun au bouclier et à la voile ?
21|Reconstruire une vie|Une biographie peut commencer longtemps avant la première apparition. Pour un personnage comme Brook, la période passée seul en mer éclaire autant ses habitudes que son histoire avec les Rumbar Pirates. Cherche les périodes où le récit saute plusieurs années et distingue les conséquences visibles de ce qu’on ignore encore.|Quelle période de la vie d’un personnage veux-tu approfondir ? Quelle rencontre explique le mieux ce qu’il est devenu ?
22|Comment interpréter une phrase ?|Note à qui elle est adressée et ce que cette personne croit à cet instant. Une promesse faite en privé change de portée si elle est répétée devant un équipage. Deux traductions peuvent aussi privilégier des nuances différentes. Reviens à la scène avant de fonder une théorie sur un mot.|Quelle phrase te revient en tête ? Qui la prononce, devant qui, et quel mot te semble décisif ?
23|Comment veux-tu parcourir l’Atlas ?|L’histoire suit les événements, le monde rassemble les fiches et les enquêtes permettent de confronter les indices. Si tu souhaites éviter les révélations, fixe ta limite de lecture avant de parcourir les dossiers.|Qu’est-ce qui t’a donné envie de créer ce site ? Que devrait comprendre un nouveau visiteur dès sa première minute ?
24|Comment construire une enquête ?|Commence avec deux indices et écris une seule raison de les relier. Pour passer de la machine aux étoiles à la Mother Flame, il faut supposer qu’elles remplissent une fonction comparable. Ajoute ensuite ce qui fragilise cette idée. Le dessin ne nomme aucune source d’énergie.|Quelle liaison te semble la plus solide dans le tableau du soleil volé ? Quelle autre retirerais-tu si une seule observation changeait ?
25|Comment reconnaître une bonne piste ?|Pour le rêve de Luffy, essaie de prédire les réactions des personnes qui l’entendent. Une idée qui paraît à la fois enfantine, immense et difficile à réaliser expliquerait des réactions différentes. Il reste à justifier pourquoi devenir roi des pirates aiderait à la réaliser.|Comment Luffy formulerait-il son rêve selon toi ? En quoi aurait-il besoin de devenir roi pour le réaliser ?
26|Comparer sans forcer la ressemblance|Le bouclier et la voile offrent un bon test. Observe d’abord le nombre de points et leur disposition. Superpose ensuite les images en gardant les proportions. Si le rapprochement exige de masquer plusieurs détails, envisage deux motifs voisins plutôt qu’un emblème identique.|Quels symboles comparerais-tu ensuite ? Quelle différence pourrait invalider le rapprochement ?
27|Que relie vraiment la Lune ?|La destination d’Ener, les automates et la transformation des Minks donnent trois raisons de regarder vers le ciel. Chacune apporte une information différente sur un lieu, un savoir technique ou un phénomène biologique. Leur coexistence laisse ouverte la question d’une origine commune.|Quel lien précis vois-tu entre Ener, les Minks et les peuples ailés ? Que devrait révéler un retour d’Ener ?
28|D’où vient l’énergie ?|Sépare l’appareil, son alimentation et la personne qui peut l’activer. Pour la Mother Flame, demande-toi ce que permet un échantillon et ce qu’exigerait une utilisation répétée. Cette distinction permet d’imaginer pourquoi une puissance politique voudrait préserver une installation tout en faisant taire des chercheurs.|Que fait la machine du repère 26 selon toi ? D’où viennent les étoiles, qui les transporte et que deviennent-elles ?
29|Quelle famille regarder ?|Luffy, Ace et Sabo choisissent de devenir frères. Leur engagement permet de suivre une transmission qui ne passe pas par le sang. Dans un arbre, garde séparées la filiation, l’éducation et les promesses. Un même personnage peut appartenir à plusieurs de ces histoires.|Quelle lignée reste la plus difficile à reconstituer ? Quels liens choisis ont autant de poids que la parenté ?
30|À quel moment le combat bascule-t-il ?|Dans l’affrontement entre Law et Teach, regarde d’abord où se déroule la bataille et ce que savent faire les équipages en mer. Puis compare ce que chacun risque de perdre au-delà du duel. Une défaite peut changer le trajet d’une information aussi bien que celui d’un navire.|Quel combat voudrais-tu décortiquer étape par étape ? Quelle décision, aide extérieure ou particularité du terrain a changé l’issue ?
31|Qui décide, qui agit ?|Un ordre donné à Marie Joie peut être appliqué très loin par une personne qui n’en connaît qu’une partie. Remonte de l’action visible à son exécutant, puis à son commanditaire. Regarde ensuite ce que l’Armée révolutionnaire tente de changer dans cette chaîne.|Quelle opération des révolutionnaires veux-tu approfondir ? Selon toi, quel était le véritable objectif et qui en a bénéficié ?
32|Comment lire la une ?|À Alabasta, compare le rôle des pirates dans la défaite de Crocodile à la reconnaissance accordée à la Marine. Imagine ce qu’un lecteur vivant sur une île lointaine déduirait de cette version. Les unes de cette rubrique sont des reconstitutions éditoriales et se lisent avec le récit des faits.|Quelle nouvelle a le plus déformé la réalité ? Comment raconterais-tu la même scène du point de vue d’un habitant ?
33|L’indice était-il déjà lisible ?|Reviens à la première scène sans utiliser les révélations ultérieures. Écris deux explications possibles, puis ajoute la seconde scène. Si elle en élimine une, tu tiens une piste utile. Cette méthode laisse ouverte la question du moment où Oda a conçu le rapprochement.|Quel détail as-tu remarqué seulement en relisant le manga ? Quelles scènes faut-il montrer pour que le lecteur comprenne ?
34|Que mesure une prime ?|Robin intéresse le pouvoir parce qu’elle peut lire des inscriptions interdites. Une personne peut donc devenir une cible pour ce qu’elle sait. Pour interpréter une nouvelle affiche, commence par chercher ce que les autorités viennent d’apprendre et ce qu’elles veulent faire croire au public.|Quelle prime te semble la plus politique ? Quel événement explique son montant ou le choix de la photographie ?
35|Retrouver une idée|Conserve la scène de départ, ton interprétation et une question en suspens dans la même note. Reviens ensuite à la fiche quand une nouvelle révélation paraît. Tes réponses au questionnaire ont leur propre téléchargement, distinct de la sauvegarde du carnet.|Que voudrais-tu retrouver en reprenant une enquête après plusieurs semaines ? Comment classes-tu tes recherches ?
36|Comment partager une théorie ?|Une bonne contribution commence par une scène que les autres lecteurs peuvent retrouver. Indique ensuite ce que tu en déduis et ce qui te ferait changer d’avis. Une publication sur GitHub est publique dès son envoi. La modération détermine quelles contributions apparaissent aussi dans l’Atlas.|Quels critères proposerais-tu pour publier une théorie sur le site ? Comment présenter les désaccords entre lecteurs ?
37|Qu’est-ce qu’un chapitre change ?|Distingue une information entièrement nouvelle de la confirmation d’une piste plus ancienne. Liste les dossiers touchés, puis précise la phrase qui devrait évoluer dans chacun. Une révélation sur une personne peut modifier en même temps sa biographie, une date et le statut d’une théorie.|Quel chapitre faut-il examiner en priorité ? Quelles pages faudrait-il modifier ensemble et pour quelle raison ?
38|Lire à ton rythme|Le mode protégé limite la consultation à une sélection de scènes. Renseigne ton dernier numéro lu ou vu pour éviter les informations ultérieures. Tu peux revenir à l’accès complet quand tu le souhaites.|Où en es-tu dans le manga ou l’anime ? Quels types de révélations veux-tu éviter, y compris dans les images ?
39|Choisir un outil|Pour comparer deux dessins, ouvre l’atelier des symboles. Pour expliquer le chemin qui mène d’un dessin à une théorie, utilise le tableau d’enquête. Garde une trace des objections dans ton carnet afin de pouvoir les reprendre quand un chapitre paraît.|Quel outil te sert le plus ? Quelle action demande encore trop de clics ?`.split('\n').map(l=>l.split('|'))
const order=[23,20,17,9,25,...Array.from({length:40},(_,i)=>i).filter(i=>![23,20,17,9,25].includes(i))]
const owner=i=>paths.findIndex(p=>p[4].some(v=>v.slice(1).includes(i)))
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const btn=(i,t,a=0)=>`<button onclick="route(${i},${a})">${t}</button>`
const cards=()=>`<div class="starts10 home12">${paths.slice(0,3).map(([name,img,d],j)=>btn(40,picture(img,'')+'<div><strong>'+name+' <span>→</span></strong><p>'+d+'</p></div>',j)).join('')}</div>`
const handy=()=>`<div class=hand12>${btn(38,'Éviter les spoilers')}${btn(35,'Mon carnet')}${btn(41,'Donner mon avis',40)}<button onclick="sources()">Sources et méthode</button></div>`
function menu(){
 if(studio.locked())return route(38)
 show('Sommaire',`<div class=menu12>${btn(37,'Manga et scans')}${btn(37,'La lettre de Lili',1200)}${btn(7,'Épisodes en streaming')}${btn(23,'Accueil')}${btn(42,'Carnet de théories')}${btn(0,'Frise du voyage')}<button onclick="searchAll()">Rechercher dans l’Atlas</button>${paths.map(([name,,,,sets],j)=>`<details name="menu12"><summary>${name}</summary>${btn(40,'Présentation du parcours',j)}${sets.map(([title,...ids])=>'<h3>'+title+'</h3>'+ids.map(i=>btn(i,labels10[i])).join('')).join('')}</details>`).join('')}${handy()}</div>`)
 modal.classList.add('side11')
}
function intro(i){
 if(!texts[i]||i===23||studio.locked())return ''
 let [,t,p]=texts[i]
 return `<details class=why12><summary>${t}</summary><p>${p}</p>${btn(41,'Répondre aux questions sur ce sujet →',i)}</details>`
}
function hub(a){
 let [name,img,d,p,sets]=paths[a]
 document.title=name+' · Atlas de Grand Line'
 pages.innerHTML=`<main class=hub12><h1>${name}</h1><p>${p}</p>${sets.map(([title,...ids],j)=>`<details ${j===0?'open':''}><summary>${title}</summary>${ids.map(i=>btn(i,`<strong>${labels10[i]} →</strong><small>${tips10[i]}</small>`)).join('')}</details>`).join('')}${handy()}</main>`
}
const load=i=>cache9('reponse12.'+i,'')
let exportURL12
function interview(a){
 let i=a===40?order.find(j=>!load(j).trim())??23:a, at=order.indexOf(i),[,t,p,q]=texts[i]
 pages.innerHTML=`<main class="hub12 ask12"><h1>Ton avis sur l’Atlas</h1><p>Choisis un sujet et réponds à ton rythme. Tes brouillons restent dans ce navigateur. Pour me les transmettre, télécharge tes réponses et joins le fichier à notre conversation.</p>
 <label for=subject12>Sujet</label> <select id=subject12>${order.map(j=>`<option value=${j} ${i===j?'selected':''}>${labels10[j]}</option>`).join('')}</select> <span id=progress12></span>
 <h2>${t}</h2><p>${p}</p><label for=answer12>${q}</label>
 <textarea id=answer12 rows=9 placeholder="Développe ton idée ici. Tu peux ajouter les références de tes scènes préférées.">${escape(load(i))}</textarea><small role=status id=state12></small>
 <div class=actions12>${btn(41,'← Précédent',order[(at+39)%40])}${btn(41,'Suivant →',order[(at+1)%40])}</div>
 <div class=hand12><a href="data:text/plain," download="mes-reponses-atlas.txt" id=dl12>Télécharger mes réponses</a><button id=copy12>Afficher et copier mes réponses</button>${btn(i,'Voir la rubrique')}${btn(41,'Premier sujet sans réponse',40)}</div></main>`
 $('subject12').onchange=e=>route(41,+e.target.value)
 const refresh=()=>{
 let done=order.filter(j=>load(j).trim())
 $('progress12').textContent=done.length+' / 40 sujets abordés'
 const complete=()=>done.map(j=>labels10[j]+'\n'+texts[j][3]+'\n\n'+load(j)).join('\n\n———\n\n')
 const buildFile=()=>{
 if(exportURL12)URL.revokeObjectURL(exportURL12)
 exportURL12=URL.createObjectURL(new Blob([complete()],{type:'text/plain;charset=utf-8'}))
 $('dl12').href=exportURL12
 }
 if(done.length)buildFile()
 $('copy12').hidden=!done.length
 $('copy12').onclick=()=>{
 show('Mes réponses',`<p>Sélectionne ton texte et copie-le dans la conversation. Tu peux aussi utiliser le bouton ci-dessous.</p><textarea id=memoText readonly rows=12>${escape(complete())}</textarea><button class=pill id=copyAll12>Copier le texte</button><span id=copyState12 role=status></span>`)
 $('memoText').select()
 $('copyAll12').onclick=async()=>{try{await navigator.clipboard.writeText(complete());$('copyState12').textContent=' Texte copié.'}catch{$('memoText').select();$('copyState12').textContent=' Utilise la commande Copier de ton appareil.'}}
 }
 $('dl12').hidden=!done.length
 }
 $('answer12').oninput=e=>{let v=e.target.value;keep9('reponse12.'+i,v);$('state12').textContent=load(i)===v?'Brouillon enregistré sur cet appareil.':'Stockage indisponible. Copie ton texte avant de quitter.';refresh()}
 refresh()
}
function setup(){
 links.push('parcours','questions','lectures')
 labels10.push('Parcours','Donner mon avis');nav.push('Parcours','Donner mon avis')
 tips10.push('Choisis un parcours.','Réponds aux questions et télécharge tes textes.')
 labels10.push('Carnet de théories');nav.push('Carnet de théories');tips10.push('48 fiches sur le voyage de Luffy et des D.échus.')
 document.querySelector('nav').innerHTML=btn(23,'Accueil')+paths.map(([name],j)=>btn(40,['Voyage','Encyclopédie','Enquêtes','Mes outils'][j],j)).join('')
 document.querySelector('.menu10').onclick=menu
}
return {paths,owner,cards,handy,menu,intro,hub,interview,setup}
})()

studio.init()
compass12.setup()

restore()
