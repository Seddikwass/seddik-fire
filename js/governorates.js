// The 24 governorates of Tunisia (lat/lon of the chef-lieu, for the in-game map)
export const GOVS = [
  { fr: 'Tunis', ar: 'تونس', region: 'Nord-Est', lat: 36.80, lon: 10.18, lieux: 'Médina (UNESCO), mosquée Zitouna, avenue Habib-Bourguiba, Carthage, Sidi Bou Saïd', plat: 'Lablabi et fricassé', fait: 'Capitale du pays et plus grande ville.' },
  { fr: 'Ariana', ar: 'أريانة', region: 'Nord-Est', lat: 36.86, lon: 10.19, lieux: 'Jardins de roses, plage de Raoued, Ennasr', plat: 'Eau de rose et pâtisseries', fait: 'Surnommée la ville des roses, avec sa fête des roses au printemps.' },
  { fr: 'Ben Arous', ar: 'بن عروس', region: 'Nord-Est', lat: 36.75, lon: 10.23, lieux: 'Djebel Boukornine, Hammam-Lif, Radès', plat: 'Kafteji', fait: 'Pôle industriel au pied du Boukornine aux deux cornes.' },
  { fr: 'Manouba', ar: 'منوبة', region: 'Nord-Est', lat: 36.81, lon: 10.10, lieux: 'Palais beylicaux, Djedeida, Tebourba', plat: 'Couscous aux légumes', fait: 'Terre agricole de la vallée de la Medjerda.' },
  { fr: 'Nabeul', ar: 'نابل', region: 'Nord-Est', lat: 36.45, lon: 10.73, lieux: 'Hammamet, Cap Bon, Kélibia, Kerkouane (UNESCO)', plat: 'Harissa et agrumes', fait: 'Capitale de la poterie et de la fleur d’oranger.' },
  { fr: 'Zaghouan', ar: 'زغوان', region: 'Nord-Est', lat: 36.40, lon: 10.14, lieux: 'Temple des Eaux, aqueduc romain, Djebel Zaghouan', plat: 'Kaak warka', fait: 'Son aqueduc alimentait Carthage sur 130 km.' },
  { fr: 'Bizerte', ar: 'بنزرت', region: 'Nord-Est', lat: 37.27, lon: 9.87, lieux: 'Vieux port, Cap Blanc, lac Ichkeul (UNESCO)', plat: 'Poisson grillé', fait: 'Le Cap Blanc est la pointe la plus au nord de l’Afrique.' },
  { fr: 'Béja', ar: 'باجة', region: 'Nord-Ouest', lat: 36.73, lon: 9.18, lieux: 'Dougga (UNESCO), Testour, Téboursouk', plat: 'Pain et blé du Nord', fait: 'Le grenier à blé de la Tunisie.' },
  { fr: 'Jendouba', ar: 'جندوبة', region: 'Nord-Ouest', lat: 36.50, lon: 8.78, lieux: 'Tabarka, Aïn Draham, Bulla Regia', plat: 'Miel et châtaignes de Kroumirie', fait: 'Forêts de chênes-lièges et corail de Tabarka.' },
  { fr: 'Le Kef', ar: 'الكاف', region: 'Nord-Ouest', lat: 36.17, lon: 8.71, lieux: 'Kasbah, Table de Jugurtha, Dar El Kousse', plat: 'Osbane', fait: 'Ville perchée à 780 m, ancienne Sicca Veneria.' },
  { fr: 'Siliana', ar: 'سليانة', region: 'Nord-Ouest', lat: 36.08, lon: 9.37, lieux: 'Makthar, barrage de Siliana, Djebel Bargou', plat: 'Mermez', fait: 'Ruines romaines de Mactaris au milieu des champs.' },
  { fr: 'Sousse', ar: 'سوسة', region: 'Centre-Est', lat: 35.83, lon: 10.64, lieux: 'Médina (UNESCO), Ribat, Port El Kantaoui', plat: 'Mloukhia', fait: 'Surnommée la perle du Sahel.' },
  { fr: 'Monastir', ar: 'المنستير', region: 'Centre-Est', lat: 35.77, lon: 10.83, lieux: 'Ribat de Harthema, mausolée Bourguiba, marina', plat: 'Couscous au poisson', fait: 'Ville natale de Habib Bourguiba.' },
  { fr: 'Mahdia', ar: 'المهدية', region: 'Centre-Est', lat: 35.50, lon: 11.06, lieux: 'Skifa Kahla, amphithéâtre d’El Jem (UNESCO), Cap Afrique', plat: 'Tajine mahdoui', fait: 'El Jem et ses gladiateurs : le plus grand amphithéâtre romain d’Afrique.' },
  { fr: 'Sfax', ar: 'صفاقس', region: 'Centre-Est', lat: 34.74, lon: 10.76, lieux: 'Médina et remparts, îles Kerkennah, Thyna', plat: 'Charmoula et poisson', fait: 'Deuxième ville du pays, capitale de l’olivier.' },
  { fr: 'Kairouan', ar: 'القيروان', region: 'Centre-Ouest', lat: 35.68, lon: 10.10, lieux: 'Grande Mosquée (UNESCO), bassins des Aghlabides', plat: 'Makroudh', fait: 'Ville sainte, célèbre pour ses tapis.' },
  { fr: 'Kasserine', ar: 'القصرين', region: 'Centre-Ouest', lat: 35.17, lon: 8.83, lieux: 'Sbeïtla (Sufetula), Djebel Chambi', plat: 'Kesra et chorba frik', fait: 'Le Chambi est le plus haut sommet du pays (1 544 m).' },
  { fr: 'Sidi Bouzid', ar: 'سيدي بوزيد', region: 'Centre-Ouest', lat: 35.04, lon: 9.48, lieux: 'Plaines agricoles, Regueb, Meknassy', plat: 'Fruits et légumes du Centre', fait: 'Point de départ de la révolution du 17 décembre 2010.' },
  { fr: 'Gabès', ar: 'قابس', region: 'Sud-Est', lat: 33.88, lon: 10.10, lieux: 'Oasis littorale, Matmata et ses maisons troglodytes', plat: 'Henné et grenades', fait: 'Seule oasis au bord de la mer en Méditerranée.' },
  { fr: 'Médenine', ar: 'مدنين', region: 'Sud-Est', lat: 33.35, lon: 10.50, lieux: 'Djerba, Houmt Souk, El Ghriba, Zarzis, ksour', plat: 'Riz djerbien', fait: 'Djerba, la plus grande île d’Afrique du Nord.' },
  { fr: 'Tataouine', ar: 'تطاوين', region: 'Sud-Est', lat: 32.93, lon: 10.45, lieux: 'Ksar Ouled Soltane, Chenini, Douiret', plat: 'Cornes de gazelle', fait: 'Ses ksour de greniers berbères sont uniques au monde.' },
  { fr: 'Gafsa', ar: 'قفصة', region: 'Sud-Ouest', lat: 34.43, lon: 8.78, lieux: 'Piscines romaines, oasis, bassin minier', plat: 'Pistaches et figues', fait: 'Capitale du phosphate.' },
  { fr: 'Tozeur', ar: 'توزر', region: 'Sud-Ouest', lat: 33.92, lon: 8.13, lieux: 'Chott el-Jérid, Chebika, Nefta, Ong Jmel', plat: 'Dattes deglet nour', fait: 'Architecture en briques et palmeraie géante.' },
  { fr: 'Kébili', ar: 'قبلي', region: 'Sud-Ouest', lat: 33.70, lon: 8.97, lieux: 'Douz, dunes du Grand Erg, Ksar Ghilane', plat: 'Mtabga et dattes', fait: 'Douz est la porte du Sahara et son festival.' },
];
// Approximate outline of the country (lat, lon)
export const OUTLINE = [
  [37.34, 9.76], [37.22, 10.2], [36.95, 10.32], [37.08, 11.05], [36.45, 10.82], [36.0, 10.55], [35.7, 10.95], [35.25, 11.12], [34.8, 10.85], [34.35, 10.25],
  [33.88, 10.12], [33.6, 10.45], [33.18, 11.15], [32.92, 11.55], [32.4, 11.5], [31.75, 10.35], [30.9, 10.25], [30.24, 9.55], [31.4, 9.05], [32.15, 8.35],
  [32.9, 7.85], [33.4, 7.55], [34.15, 7.8], [34.85, 8.25], [35.6, 8.3], [36.35, 8.25], [36.95, 8.6], [37.15, 9.2],
];

// Chapitre 2 : chaque gouvernorat devient une ville jouable, construite comme Gabès
// mais avec son style (zone), sa mer, son lac ou son chott, et son monument.
const V = {
  Tunis: ['tunis', 'nord', 'mer', 'minaret'], Ariana: ['ariana', 'nord', 'mer', 'roses'], 'Ben Arous': ['ben-arous', 'nord', 'mer', 'minaret'],
  Manouba: ['manouba', 'nord', 'lac', 'minaret'], Nabeul: ['nabeul', 'nord', 'mer', 'jarre'], Zaghouan: ['zaghouan', 'nord', 'lac', 'temple'],
  Bizerte: ['bizerte', 'nord', 'mer', 'ribat'], 'Béja': ['beja', 'nordouest', 'lac', 'temple'], Jendouba: ['jendouba', 'nordouest', 'mer', 'ribat'],
  'Le Kef': ['le-kef', 'nordouest', 'lac', 'ribat'], Siliana: ['siliana', 'nordouest', 'lac', 'temple'], Sousse: ['sousse', 'sahel', 'mer', 'ribat'],
  Monastir: ['monastir', 'sahel', 'mer', 'ribat'], Mahdia: ['mahdia', 'sahel', 'mer', 'amphi'], Sfax: ['sfax', 'sahel', 'mer', 'ribat'],
  Kairouan: ['kairouan', 'centre', 'lac', 'minaret'], Kasserine: ['kasserine', 'centre', 'lac', 'temple'], 'Sidi Bouzid': ['sidi-bouzid', 'centre', 'lac', 'charrette'],
  'Gabès': ['gabes', 'sud', 'mer', 'oasis'], 'Médenine': ['medenine', 'sud', 'mer', 'ksar'], Tataouine: ['tataouine', 'sud', 'chott', 'ksar'],
  Gafsa: ['gafsa', 'sud', 'chott', 'oasis'], Tozeur: ['tozeur', 'sud', 'chott', 'oasis'], 'Kébili': ['kebili', 'sud', 'chott', 'oasis'],
};
for (const g of GOVS) { const [id, zone, water, lm] = V[g.fr]; Object.assign(g, { id, zone, water, lm, name: g.fr }); }
// La ville de Seddik : Gabès, la seule oasis au bord de la mer (identifiant interne « zarga » gardé pour les sauvegardes)
export const ZARGA = { id: 'zarga', fr: 'Gabès', name: 'Gabès', ar: 'قابس', zone: 'zarga', water: 'mer', lm: 'clock', region: 'Sud-Est' };
// Les régions de Gabès : des cartes jouables à part entière, chacune avec son ambiance (comme les régions de GTA 6)
export const REGIONS = [
  { id: 'chenini', fr: 'Oasis de Chenini', name: 'Chenini', ar: 'واحة شنني', icon: '🌴', zone: 'oasis', water: 'mer', lm: 'oasis', region: 'Gabès', lat: 33.87, lon: 10.06,
    lieux: 'Palmeraie à trois étages (palmiers, grenadiers, légumes), canaux d’irrigation, barrage romain', plat: 'Dattes, grenades et henné', fait: 'Sous les palmiers poussent les grenadiers, et sous les grenadiers les légumes : l’oasis a trois étages.', tag: 'Palmeraie et canaux' },
  { id: 'matmata', fr: 'Matmata', name: 'Matmata', ar: 'مطماطة', icon: '🏜️', zone: 'troglo', water: 'chott', lm: 'ksar', region: 'Gabès', lat: 33.54, lon: 9.97,
    lieux: 'Maisons troglodytes creusées autour de cours rondes, montagnes ocre, ksour', plat: 'Pain tabouna et huile d’olive', fait: 'Les familles berbères vivent dans des cours rondes creusées sous terre : il y fait frais même en plein été.', tag: 'Troglodytes et montagnes' },
  { id: 'chott', fr: 'Chott el Fejej', name: 'El Fejej', ar: 'شط الفجيج', icon: '🧂', zone: 'desert', water: 'chott', lm: 'charrette', region: 'Gabès', lat: 33.90, lon: 9.55,
    lieux: 'Lac salé à perte de vue, mirages, piste vers Kébili et Douz', plat: 'Thé à la menthe et pignons', fait: 'Le chott est un lac de sel : l’été, il devient une immense plaine blanche où les mirages dansent.', tag: 'Désert de sel et vitesse' },
];
export const villeById = (id) => (id && id !== 'zarga' && id !== 'gabes' && (GOVS.find((g) => g.id === id) || REGIONS.find((g) => g.id === id))) || ZARGA;
export const MONUMENTS = { minaret: 'Grand minaret', roses: 'Jardin des roses', jarre: 'La grande jarre', temple: 'Temple romain', ribat: 'Le Ribat', amphi: 'L’amphithéâtre', oasis: 'L’oasis', ksar: 'Le ksar', charrette: 'Place du 17-Décembre' };
