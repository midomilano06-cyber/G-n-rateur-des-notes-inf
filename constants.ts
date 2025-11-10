import type { SectionData, PainField, Option, PainState, FormState, LayoutSettings, ScenarioCategory, OfflineFAQ } from './types';

export const initialPainState: PainState = {
  p: [], q: [], r: [], site: '', s: '', t: [], u: [], medicament: '', interventionsNonPharma: []
};

export const defaultLayoutSettings: LayoutSettings = {
  lineHeight: 2.03,
  fontSize: 10.5,
  textTopPosition: 7.3,
  textLeftPosition: 1.5,
  textBlockWidth: 18.5,
  letterSpacing: 0,
  fontWeight: 700,
  fontFamily: 'courier',
  isOfflineQueueEnabled: true, // Default to true
};

export const fontOptions: { value: string, label: string }[] = [
    { value: 'courier', label: 'Courier' },
    { value: 'helvetica', label: 'Helvetica' },
    { value: 'times', label: 'Times New Roman' },
];

export const complexityOptions: Option[] = [
    { value: 'Simple', label: 'Simple (pour patient/étudiant)' },
    { value: 'Détaillé', label: 'Détaillé (pour professionnel)' },
];

export const offlineAssistantData: OfflineFAQ[] = [
  {
    keywords: ['hypoglycémie', 'hypo', 'sucre bas', 'glycémie basse', 'étourdissement diabète', 'faiblesse sucre'],
    answer: `L'hypoglycémie correspond à un faible taux de sucre sanguin (généralement < 4.0 mmol/L). Les symptômes fréquents incluent : tremblements, sueurs, confusion, pâleur et anxiété.\n\nInterventions d'urgence :\n- Patient conscient : Administrer 15g de glucides rapides (ex: 150ml de jus de fruit, 3 sachets de sucre, comprimés de glucose).\n- Patient inconscient ou incapable d'avaler : Administrer du glucagon (IM/SC) ou du dextrose IV selon le protocole.\n\nIl est crucial de recontrôler la glycémie 15 minutes après l'intervention.`
  },
  {
    keywords: ['hyperglycémie', 'hyper', 'sucre élevé', 'glycémie haute', 'soif intense diabète'],
    answer: `L'hyperglycémie est un taux de sucre sanguin élevé (souvent > 11.0 mmol/L à jeun). Les symptômes incluent : polyurie (uriner souvent), polydipsie (soif intense), fatigue et vision floue.\n\nLes causes peuvent être un dosage d'insuline insuffisant, une alimentation excessive en glucides, le stress ou une infection.\n\nL'intervention principale est l'administration d'insuline à action rapide selon l'échelle mobile prescrite. Il faut également encourager l'hydratation.`
  },
  {
    keywords: ['différence hypo hyper', 'différence hyper hypo', 'comparer hypoglycémie hyperglycémie'],
    answer: `**Hypoglycémie (pas assez de sucre)**\n- Cause: Trop d'insuline, jeûne, exercice intense.\n- Symptômes: Apparition rapide (tremblements, sueurs, faim, confusion).\n- Risque: Coma hypoglycémique.\n\n**Hyperglycémie (trop de sucre)**\n- Cause: Pas assez d'insuline, alimentation, stress, infection.\n- Symptômes: Apparition lente (soif, urines fréquentes, fatigue).\n- Risque: Acidocétose diabétique (ACD), état hyperosmolaire (EHH).`
  },
  {
    keywords: ['signes vitaux', 'sv normaux', 'normes signes vitaux', 'tension', 'pouls', 'fréquence respiratoire', 'température', 'saturation', 'valeurs normales sv', 'ta normale'],
    answer: `Les valeurs normales des signes vitaux pour un adulte au repos sont approximativement :\n- **Pression artérielle (TA)** : Systolique 90-120 mmHg / Diastolique 60-80 mmHg.\n- **Fréquence cardiaque (Pouls)** : 60-100 battements par minute.\n- **Fréquence respiratoire (FR)** : 12-20 respirations par minute.\n- **Température** : 36.5°C - 37.5°C.\n- **Saturation en oxygène (SpO2)** : ≥ 95% en air ambiant.\n\nCes valeurs peuvent varier selon l'âge, la condition physique et la situation clinique du patient.`
  },
  {
    keywords: ['chute', 'tombé', 'tombe', 'patient au sol', 'évaluation chute'],
    answer: `Procédure en cas de chute :\n1. **Évaluer le patient** sur place avant de le mobiliser. Vérifier l'état de conscience, la présence de douleur, de déformation des membres ou de plaie.\n2. **Prendre les signes vitaux**.\n3. **Ne pas mobiliser** si une fracture (notamment de la hanche) ou une blessure à la tête/colonne est suspectée. Appeler de l'aide.\n4. **Si le patient peut être mobilisé en toute sécurité**, utiliser un lève-personne ou une technique appropriée avec assistance.\n5. **Aviser le médecin** et la famille.\n6. **Documenter** l'événement en détail dans le dossier du patient (heure, lieu, évaluation, interventions).`
  },
  {
    keywords: ['avc', 'stroke', 'fast', 'vite', 'signes avc', 'accident vasculaire cérébral', 'facial droop', 'arm weakness'],
    answer: `Les signes d'un AVC peuvent être reconnus avec l'acronyme VITE :\n- **V**isage : Le visage est-il affaissé d'un côté ?\n- **I**ncapacité : Pouvez-vous lever les deux bras normalement ?\n- **T**rouble de la parole : Avez-vous de la difficulté à parler ?\n- **E**xtrême urgence : Si l'un de ces signes est présent, appelez immédiatement le 911 ou le code d'urgence de l'établissement.\n\nIl est crucial d'agir rapidement pour minimiser les séquelles.`
  },
  {
    keywords: ['douleur thoracique', 'idm', 'infarctus', 'crise cardiaque', 'angor', 'douleur poitrine', 'sca', 'syndrome coronarien aigu'],
    answer: `Une douleur thoracique d'apparition soudaine peut indiquer un syndrome coronarien aigu (SCA) ou un infarctus du myocarde (IDM).\n\nSignes et symptômes à surveiller :\n- Douleur constrictive, écrasante, "en étau".\n- Irradiation vers le bras gauche, la mâchoire, le dos.\n- Dyspnée, sueurs (diaphorèse), nausées, pâleur.\n\nInterventions immédiates :\n1. Cesser toute activité et mettre le patient au repos complet.\n2. Alerter immédiatement le médecin et/ou l'équipe d'intervention rapide.\n3. Administrer de l'oxygène si la saturation est basse.\n4. Préparer pour un ECG 12 dérivations.\n5. Administrer les médicaments selon la prescription médicale (ex: nitroglycérine, aspirine, morphine).`
  },
  {
    keywords: ['convulsion', 'crise convulsive', 'épilepsie', 'épileptique', 'crise tonico-clonique'],
    answer: `Pendant une crise convulsive, la priorité est la sécurité du patient.\n\nActions pendant la crise :\n- Noter l'heure de début.\n- Protéger la tête du patient avec un coussin ou un vêtement.\n- Dégager l'espace autour du patient.\n- Desserrer les vêtements serrés (col, ceinture).\n- NE PAS retenir les mouvements. NE RIEN mettre dans la bouche.\n\nActions après la crise (phase post-critique) :\n- Mettre le patient en position latérale de sécurité (PLS) pour libérer les voies respiratoires.\n- Surveiller les signes vitaux et l'état de conscience.\n- Rester avec le patient jusqu'à ce qu'il soit pleinement conscient et réorienté.`
  },
  {
    keywords: ['anaphylaxie', 'choc anaphylactique', 'réaction allergique sévère', 'allergie grave', 'epipen'],
    answer: `L'anaphylaxie est une réaction allergique grave et rapide qui peut être mortelle.\n\nSignes à reconnaître :\n- **Respiratoires** : difficulté à respirer, toux, sibilances, enflure de la gorge.\n- **Cutanés** : urticaire généralisée, rougeur, démangeaisons, œdème du visage/lèvres (angioœdème).\n- **Cardiovasculaires** : chute de pression, tachycardie, étourdissements, perte de conscience.\n\nInterventions d'urgence :\n1. Appeler à l'aide IMMÉDIATEMENT (équipe d'urgence).\n2. Administrer de l'épinéphrine (ex: EpiPen) selon le protocole.\n3. Maintenir les voies respiratoires ouvertes; administrer de l'oxygène.\n4. Allonger le patient avec les jambes surélevées s'il est hypotendu.`
  },
  {
    keywords: ['sepsis', 'septicémie', 'infection grave', 'choc septique', 'infection sang', 'sirs'],
    answer: `Le sepsis est une réponse inflammatoire généralisée du corps à une infection. Une reconnaissance précoce est vitale.\n\nCritères de suspicion (simplifiés) :\n- Source d'infection suspectée ou confirmée.\n- ET au moins deux des signes suivants (SIRS) :\n  - Température > 38°C ou < 36°C.\n  - Fréquence cardiaque > 90/min.\n  - Fréquence respiratoire > 20/min.\n  - Altération de l'état de conscience (confusion, léthargie).\n\nSi le sepsis est suspecté, aviser le médecin rapidement pour initier le "bundle sepsis": prélèvement de lactates, hémocultures, et administration d'antibiotiques à large spectre.`
  },
  {
    keywords: ['10 bons', 'dix bons', 'règles administration médicament', 'sécurité médicament', '5 bons', 'règle médicament', 'droits administration'],
    answer: `La règle des "10 Bons" vise à sécuriser l'administration des médicaments.\n1. **Bon patient** : Vérifier l'identité (bracelet, nom, date de naissance).\n2. **Bon médicament** : Vérifier le nom du médicament.\n3. **Bonne dose** : Vérifier le dosage prescrit.\n4. **Bonne voie** : Voie orale, IV, IM, etc.\n5. **Bon moment** : Respecter l'horaire prescrit.\n6. **Bonne surveillance** : Surveiller les effets attendus et indésirables.\n7. **Bonne documentation** : Noter l'administration immédiatement.\n8. **Bonne information au patient** : Expliquer le but du médicament.\n9. **Bon droit de refuser** : Respecter et documenter le refus du patient.\n10. **Bonne évaluation** : Évaluer la condition du patient avant et après.`
  },
  {
    keywords: ['glasgow', 'gcs', 'échelle coma', 'score de glasgow', 'évaluation neurologique'],
    answer: `L'échelle de coma de Glasgow (GCS) évalue l'état de conscience sur un score de 3 à 15.\n\nElle se base sur trois réponses :\n- **Ouverture des yeux (Y)** : /4 (Spontanée, à la demande, à la douleur, aucune).\n- **Réponse verbale (V)** : /5 (Orientée, confuse, inappropriée, incompréhensible, aucune).\n- **Réponse motrice (M)** : /6 (Obéit, localise la douleur, retrait, flexion anormale, extension, aucune).\n\nScore total = Y + V + M. Un score de 15 est normal. Un score ≤ 8 est généralement considéré comme un coma.`
  },
  {
    keywords: ['transfusion', 'réaction transfusionnelle', 'sang', 'culot globulaire', 'fièvre transfusion'],
    answer: `Une réaction transfusionnelle est une urgence. Les signes incluent : fièvre, frissons, douleur lombaire, dyspnée, tachycardie, hypotension, urticaire.\n\nInterventions immédiates :\n1. **ARRÊTER la transfusion IMMÉDIATEMENT**.\n2. **Garder la voie veineuse** perméable avec une solution saline normale (NaCl 0.9%).\n3. **Aviser le médecin** et la banque de sang.\n4. **Vérifier les signes vitaux** fréquemment (toutes les 5-15 minutes).\n5. **Vérifier l'identité** du patient et la concordance avec le produit sanguin.\n6. **Ne pas jeter la poche de sang**; elle doit être retournée à la banque de sang pour analyse.`
  },
  {
    keywords: ['hypertension', 'crise hypertensive', 'pression artérielle élevée', 'ta très haute', 'urgence hypertensive'],
    answer: `Une crise hypertensive (TA > 180/120 mmHg) est une urgence si elle est accompagnée de signes de dommages aux organes (ex: douleur thoracique, céphalée intense, confusion, vision floue, dyspnée).\n\nConduite à tenir :\n1. **Mettre le patient au repos** en position semi-assise.\n2. **Mesurer la TA aux deux bras**.\n3. **Aviser le médecin** immédiatement.\n4. **Installer un moniteur cardiaque** et surveiller les signes vitaux de près.\n5. **Préparer l'administration d'antihypertenseurs IV** selon la prescription.\n6. **Évaluer l'état neurologique** et surveiller les signes de surcharge liquidienne.`
  },
  {
    keywords: ['dka', 'acd', 'acidocétose', 'diabète', 'cétone', 'hyperglycémie sévère', 'haleine fruitée', 'kussmaul'],
    answer: `L'acidocétose diabétique (ACD) est une complication aiguë du diabète, principalement de type 1.\n\nSignes et symptômes clés :\n- **Hyperglycémie** (> 14 mmol/L).\n- **Acidose métabolique** (pH < 7.3, Bicarbonates < 15).\n- **Présence de cétones** dans le sang et l'urine.\n- **Symptômes** : Respiration de Kussmaul (rapide et profonde), haleine fruitée (odeur d'acétone), déshydratation sévère, douleurs abdominales.\n\nPriorités de traitement :\n1. **Correction de la déshydratation** par fluidothérapie IV agressive (NaCl 0.9%).\n2. **Réduction de l'hyperglycémie** par perfusion d'insuline régulière IV.\n3. **Correction des déséquilibres électrolytiques** (surtout le potassium, qui chute avec l'insulinothérapie).`
  },
  {
    keywords: ['bruits pulmonaires', 'auscultation', 'crépitants', 'sibilants', 'ronchis', 'stridor', 'sons pulmonaires'],
    answer: `Guide rapide d'auscultation pulmonaire :\n- **Crépitants (Râles)** : Bruits fins, courts, comme des cheveux frottés. Indiquent la présence de liquide dans les alvéoles (ex: OAP, pneumonie).\n- **Sibilants** : Bruits musicaux, sifflants, surtout à l'expiration. Indiquent un rétrécissement des bronches (ex: asthme, MPOC).\n- **Ronchis** : Bruits graves, ronflants. Indiquent des sécrétions dans les grosses bronches. Peuvent disparaître après la toux.\n- **Stridor** : Bruit aigu et intense à l'inspiration. Indique une obstruction des voies aériennes supérieures (larynx, trachée). C'est une urgence.`
  },
  {
    keywords: ['insuline', 'rapide', 'lente', 'humalog', 'lantus', 'nph', 'début action insuline', 'pic insuline', 'régulière', 'courte'],
    answer: `Délais d'action approximatifs des insulines :\n- **Action ultra-rapide (Lispro/Humalog, Aspart/Novorapid)** :\n  - Début : 10-15 min\n  - Pic : 1-2 h\n  - Durée : 3-5 h\n- **Action rapide (Régulière/Humulin R)** :\n  - Début : 30 min\n  - Pic : 2-3 h\n  - Durée : 6-8 h\n- **Action intermédiaire (NPH/Humulin N)** :\n  - Début : 1-3 h\n  - Pic : 5-8 h\n  - Durée : jusqu'à 18 h\n- **Action lente (Glargine/Lantus, Détémir/Levemir)** :\n  - Début : 1.5 h\n  - Pic : Pas de pic prononcé\n  - Durée : 24 h`
  },
  {
    keywords: ['antidote', 'naloxone', 'narcan', 'opioïde', 'flumazénil', 'anexate', 'benzodiazépine', 'surdose', 'tylenol', 'acétaminophène'],
    answer: `Liste d'antidotes courants :\n- **Opioïdes** (ex: morphine, fentanyl, hydromorphone) :\n  - Antidote : **Naloxone (Narcan)**\n- **Benzodiazépines** (ex: lorazépam/Ativan, diazépam/Valium) :\n  - Antidote : **Flumazénil (Anexate)**\n- **Acétaminophène (Tylenol)** :\n  - Antidote : **N-acétylcystéine (Mucomyst)**\n- **Héparine** :\n  - Antidote : **Sulfate de protamine**\n- **Warfarine (Coumadin)** :\n  - Antidote : **Vitamine K**`
  },
  {
    keywords: ['calcul débit', 'gouttes par minute', 'gtt/min', 'calcul dose', 'perfusion manuelle'],
    answer: `Formule pour le calcul de débit en gouttes par minute (gtt/min) pour une perfusion manuelle :\n\n**(Volume total en mL / Temps total en minutes) * Facteur d'égouttement (gtt/mL) = Débit (gtt/min)**\n\n- Le **facteur d'égouttement** est indiqué sur l'emballage de la tubulure (ex: 10, 15, 20 ou 60 gtt/mL).\n\n**Exemple** : Perfuser 1000 mL de NaCl 0.9% sur 8 heures avec une tubulure de 15 gtt/mL.\n- Temps en minutes : 8 heures * 60 = 480 minutes.\n- Calcul : (1000 mL / 480 min) * 15 gtt/mL = 31.25\n- Réponse : Régler le débit à environ **31 gtt/min**.`
  },
  {
    keywords: ['abréviations', 'acronymes', 'sigles', 'liste abréviations', 'terminologie', 'jargon médical', 'npo', 'stat', 'bid', 'tid', 'qid', 'prn', 'po', 'iv', 'im', 'sc', 'sv', 'ta', 'fc', 'fr', 'spo2', 'avc', 'idm', 'ic', 'mpoc', 'hta', 'rx', 'ecg', 'fmar', 'npr', 'd/c', 'chsld', 'die', 'hs', 'ac', 'pc', 'sl', 'ir', 'gtts', 'dx', 'eeg', 'fsc', 'db', 'ira', 'irc', 'pt', 'ergo', 'clsc'],
    answer: `**Abréviations Médicales Courantes (Québec)**\n\n` +
      `**Directives & Fréquence :**\n` +
      `- **STAT** : Immédiatement\n` +
      `- **PRN** : Au besoin\n` +
      `- **NPO** : Rien par la bouche (Nil Per Os)\n` +
      `- **BID** : Deux fois par jour\n` +
      `- **TID** : Trois fois par jour\n` +
      `- **QID** : Quatre fois par jour\n` +
      `- **Die** : Une fois par jour\n` +
      `- **HS** : Au coucher (Hora Somni)\n` +
      `- **AC** : Avant les repas (Ante Cibum)\n` +
      `- **PC** : Après les repas (Post Cibum)\n\n` +
      `**Voies d'Administration :**\n` +
      `- **PO** : Per Os (par la bouche)\n` +
      `- **IV** : Intraveineux\n` +
      `- **IM** : Intramusculaire\n` +
      `- **SC / s/c** : Sous-cutané\n` +
      `- **SL** : Sublingual\n` +
      `- **IR** : Intra-rectal\n` +
      `- **Gtts** : Gouttes\n\n` +
      `**Signes Vitaux & Évaluations :**\n` +
      `- **SV** : Signes Vitaux\n` +
      `- **TA** : Tension Artérielle\n` +
      `- **FC** : Fréquence Cardiaque\n` +
      `- **FR** : Fréquence Respiratoire\n` +
      `- **SpO2** : Saturation en oxygène\n` +
      `- **Dx** : Diagnostic\n` +
      `- **Rx** : Rayon X / Radiographie\n` +
      `- **ECG / EKG** : Électrocardiogramme\n` +
      `- **EEG** : Électroencéphalogramme\n` +
      `- **FSC** : Formule Sanguine Complète\n\n` +
      `**Conditions & Diagnostics :**\n` +
      `- **AVC** : Accident Vasculaire Cérébral\n` +
      `- **IDM** : Infarctus du Myocarde\n` +
      `- **IC** : Insuffisance Cardiaque\n` +
      `- **MPOC** : Maladie Pulmonaire Obstructive Chronique\n` +
      `- **HTA** : Hypertension Artérielle\n` +
      `- **DB** : Diabète\n` +
      `- **IRA** : Insuffisance Rénale Aiguë\n` +
      `- **IRC** : Insuffisance Rénale Chronique\n\n` +
      `**Procédures & Documents :**\n` +
      `- **FMAR** : Feuille d'Administration des Médicaments\n` +
      `- **PT** : Physiothérapie\n` +
      `- **Ergo** : Ergothérapie\n\n` +
      `**Statut & Organisation :**\n` +
      `- **NPR** : Ne Pas Réanimer\n` +
      `- **D/C** : Congé (Discharge)\n` +
      `- **CHSLD** : Centre d'Hébergement et de Soins de Longue Durée\n` +
      `- **CLSC** : Centre Local de Services Communautaires`
  }
];


// Nouvelles constantes pour la section Admission détaillée
export const admissionBaseOptions: Option[] = [
    { value: 'Bracelet d\'identification vérifié et conforme', label: 'Bracelet d\'identification vérifié' },
    { value: 'Allergies vérifiées et signalées au dossier', label: 'Allergies vérifiées' },
    { value: 'Enseignement sur le fonctionnement de l\'unité et l\'appel infirmier effectué', label: 'Enseignement patient effectué' },
    { value: 'Évaluation initiale de la douleur effectuée', label: 'Évaluation douleur initiale' },
];
export const orientationOptions: Option[] = [
    { value: 'Temps', label: 'Temps' },
    { value: 'Lieu', label: 'Lieu' },
    { value: 'Personne', label: 'Personne' },
];
export const autonomieOptions: Option[] = [
    { value: 'Autonome', label: 'Autonome' },
    { value: 'Aide x 1', label: 'Aide x 1' },
    { value: 'Aide x 2', label: 'Aide x 2' },
    { value: 'Aide totale', label: 'Aide totale' },
];
export const accesVeineuxGaugeOptions: Option[] = [
    { value: '#18', label: '#18' },
    { value: '#20', label: '#20' },
    { value: '#22', label: '#22' },
    { value: '#24', label: '#24' },
];
export const drainsOptions: Option[] = [
    { value: 'Jackson-Pratt (JP)', label: 'Jackson-Pratt (JP)' },
    { value: 'Hemovac', label: 'Hemovac' },
    { value: 'Penrose', label: 'Penrose' },
    { value: 'Drain thoracique', label: 'Drain thoracique' },
    { value: 'Pigtail', label: 'Pigtail' },
];
export const sondesOptions: Option[] = [
    { value: 'Sonde urinaire (Foley)', label: 'Sonde urinaire (Foley)' },
    { value: 'Sonde naso-gastrique (SNG)', label: 'Sonde naso-gastrique (SNG)' },
    { value: 'Sonde de gastrostomie (PEG)', label: 'Sonde de gastrostomie (PEG)' },
    { value: 'Étui pénien', label: 'Étui pénien' },
];
export const siteMembreOptions: Option[] = [
    { value: 'bras droit (BD)', label: 'Bras droit (BD)' },
    { value: 'bras gauche (BG)', label: 'Bras gauche (BG)' },
    { value: 'avant-bras droit (ABD)', label: 'Avant-bras droit (ABD)' },
    { value: 'avant-bras gauche (ABG)', label: 'Avant-bras gauche (ABG)' },
];


export const finDeVieOptions: Option[] = [
    { value: 'Pauses respiratoires', label: 'Pauses respiratoires' },
    { value: 'Râles terminaux (sécrétions audibles)', label: 'Râles terminaux (sécrétions audibles)' },
    { value: 'Cyanose ou marbrures des extrémités', label: 'Cyanose ou marbrures des extrémités' },
    { value: 'Altération de l\'état de conscience', label: 'Altération de l\'état de conscience' },
    { value: 'Diminution des apports oraux', label: 'Diminution des apports oraux' },
    { value: 'Agitation ou confusion', label: 'Agitation ou confusion' },
    { value: 'Incapacité à bouger', label: 'Incapacité à bouger' },
    { value: 'Incontinence urinaire ou fécale', label: 'Incontinence urinaire ou fécale' },
    { value: 'Douleur incontrôlée', label: 'Douleur incontrôlée' },
    { value: 'Retrait social / Perte d\'intérêt', label: 'Retrait social / Perte d\'intérêt' },
    { value: 'Œdème périphérique', label: 'Œdème périphérique' },
    { value: 'Autre (à préciser)', label: 'Autre (à préciser)' }, // Added "Other" option
];

// New constant for non-pharmacological pain interventions
export const painNonPharmaInterventions: Option[] = [
    { value: 'Positionnement confortable', label: 'Positionnement confortable' },
    { value: 'Application de chaud/froid', label: 'Application de chaud/froid' },
    { value: 'Massage léger', label: 'Massage léger' },
    { value: 'Techniques de relaxation (respiration, imagerie)', label: 'Techniques de relaxation (respiration, imagerie)' },
    { value: 'Distraction (musique, télévision, conversation)', label: 'Distraction (musique, télévision, conversation)' },
    { value: 'Présence rassurante', label: 'Présence rassurante' },
    { value: 'Réduction des stimuli environnementaux (lumière, bruit)', label: 'Réduction des stimuli environnementaux (lumière, bruit)' },
];

export const painFieldsData: PainField[] = [
    {
      id: 'p',
      label: 'P – Provoquée par / Palliative (ce qui améliore ou aggrave)',
      type: 'checkbox',
      options: [
        { value: 'Mouvement', label: 'Mouvement' },
        { value: 'Repos', label: 'Repos' },
        { value: 'Stress', label: 'Stress' },
        { value: 'Alimentation', label: 'Alimentation' },
        { value: 'Boissons', label: 'Boissons' },
        { value: 'Médicaments', label: 'Médicaments' },
        { value: 'Chaleur', label: 'Chaleur' },
        { value: 'Froid', label: 'Froid' },
        { value: 'Aucun facteur identifié', label: 'Aucun facteur identifié' },
      ],
    },
    {
      id: 'q',
      label: 'Q – Qualité (comment la douleur est ressentie)',
      type: 'checkbox',
      options: [
        { value: 'Constrictive', label: 'Constrictive' },
        { value: 'Piquante', label: 'Piquante' },
        { value: 'Brûlante', label: 'Brûlante' },
        { value: 'Écrasante', label: 'Écrasante' },
        { value: 'Lancinante', label: 'Lancinante' },
        { value: 'Coupante', label: 'Coupante' },
        { value: 'Tiraillement', label: 'Tiraillement' },
        { value: 'Battante', label: 'Battante' },
        { value: 'Sourde', label: 'Sourde' },
        { value: 'Électrique', label: 'Électrique' },
      ],
    },
    {
      id: 'r',
      label: 'R – Région / Irradiation (où se situe la douleur et si elle s\'étend)',
      type: 'checkbox',
      options: [
        { value: 'Localisée', label: 'Localisée' },
        { value: 'Irradiante', label: 'Irradiante' },
        { value: 'Diffuse', label: 'Diffuse' },
      ],
    },
    {
      id: 's',
      label: 'S – Sévérité (intensité de la douleur sur une échelle de 0 à 10)',
      type: 'radio',
      options: [
        { value: '0 - Aucune douleur', label: '0 - Aucune douleur' },
        { value: '1-3 - Douleur légère', label: '1-3 - Douleur légère' },
        { value: '4-6 - Douleur modérée', label: '4-6 - Douleur modérée' },
        { value: '7-10 - Douleur sévère', label: '7-10 - Douleur sévère' },
      ],
    },
    {
      id: 't',
      label: 'T – Temps (depuis quand, durée, fréquence)',
      type: 'checkbox',
      options: [
        { value: 'Constante', label: 'Constante' },
        { value: 'Intermittente', label: 'Intermittente' },
        { value: 'Aiguë (soudaine)', label: 'Aiguë (soudaine)' },
        { value: 'Chronique (longue durée)', label: 'Chronique (longue durée)' },
      ],
    },
    {
        id: 'u',
        label: 'U - Impact / Compréhension (ce que le patient en comprend, impact sur les activités)',
        type: 'checkbox',
        options: [
            { value: 'Impact sur le sommeil', label: 'Impact sur le sommeil' },
            { value: 'Impact sur l\'appétit', label: 'Impact sur l\'appétit' },
            { value: 'Impact sur l\'humeur', label: 'Impact sur l\'humeur' },
            { value: 'Impact sur les activités quotidiennes', label: 'Impact sur les activités quotidiennes' },
            { value: 'Patient exprime de l\'anxiété/détresse', label: 'Patient exprime de l\'anxiété/détresse' },
            { value: 'Patient semble résigné/découragé', label: 'Patient semble résigné/découragé' },
            { value: 'Comprend la nature de sa douleur', label: 'Comprend la nature de sa douleur' },
            { value: 'Demande des informations supplémentaires', label: 'Demande des informations supplémentaires' },
            { value: 'Ne peut pas décrire l\'impact', label: 'Ne peut pas décrire l\'impact' },
        ],
    },
];

export const sectionsData: SectionData[] = [
  {
    id: 'position',
    title: 'Position du patient',
    type: 'checkbox',
    options: [
      { value: 'Décubitus dorsal', label: 'Décubitus dorsal' },
      { value: 'Décubitus latéral droit', label: 'Décubitus latéral droit' },
      { value: 'Décubitus latéral gauche', label: 'Décubitus latéral gauche' },
      { value: 'Semi-Fowler', label: 'Semi-Fowler' },
      { value: 'Fowler', label: 'Fowler' },
      { value: 'Assis au fauteuil', label: 'Assis au fauteuil' },
      { value: 'Ambulatoire', label: 'Ambulatoire' },
    ],
  },
  {
    id: 'etatEveil',
    title: 'État d\'éveil',
    type: 'radio',
    options: [
      { value: 'Éveillé et alerte', label: 'Éveillé et alerte' },
      { value: 'Léthargique', label: 'Léthargique' },
      { value: 'Somnolent', label: 'Somnolent' },
      { value: 'Obnubilé', label: 'Obnubilé' },
      { value: 'Stuporeux', label: 'Stuporeux' },
      { value: 'Comateux', label: 'Comateux' },
    ],
  },
  {
    id: 'signesVitaux',
    title: 'Signes vitaux',
    type: 'radio',
    options: [
        { value: 'Stable', label: 'Stable' },
        { value: 'Instable', label: 'Instable' },
        { value: 'Dans les limites normales', label: 'Dans les limites normales' },
        { value: 'Voir feuille spéciale', label: 'Voir feuille spéciale' },
    ],
  },
  {
    id: 'signesNeuro',
    title: 'Signes neurologiques',
    type: 'radio',
    options: [
        { value: 'Pupilles isocores et réactives', label: 'Pupilles isocores et réactives' },
        { value: 'Diminution état de conscience', label: 'Diminution état de conscience' },
        { value: 'Mouvements anormaux', label: 'Mouvements anormaux' },
        { value: 'Faiblesse/paralysie', label: 'Faiblesse/paralysie' },
        { value: 'Céphalées', label: 'Céphalées' },
        { value: 'Vertiges', label: 'Vertiges' },
        { value: 'Voir feuille spéciale', label: 'Voir feuille spéciale' },
    ],
  },
  {
    id: 'respiratoire',
    title: 'Respiratoire',
    type: 'checkbox',
    options: [
      { value: 'Respiration régulière et facile', label: 'Respiration régulière et facile' },
      { value: 'Toux présente', label: 'Toux présente' },
      { value: 'Sécrétions abondantes', label: 'Sécrétions abondantes' },
      { value: 'Dyspnée', label: 'Dyspnée' },
      { value: 'Utilisation d’O₂', label: 'Utilisation d’O₂' },
      { value: 'Sons pulmonaires anormaux (crépitants, sibilants)', label: 'Sons pulmonaires anormaux' },
    ],
    hasIntervention: true,
    interventions: [
      { value: 'Aspiration des sécrétions', label: 'Aspiration des sécrétions' },
      { value: 'Exercices de respiration profonde', label: 'Exercices de respiration profonde' },
      { value: 'Positionnement pour optimiser la respiration', label: 'Positionnement pour optimiser la respiration' },
      { value: 'Enseignement sur spirométrie incitative', label: 'Enseignement sur spirométrie incitative' },
    ]
  },
  {
    id: 'digestif',
    title: 'Digestif',
    type: 'checkbox',
    options: [
      { value: 'Abdomen souple et non douloureux', label: 'Abdomen souple et non douloureux' },
      { value: 'Bruits intestinaux présents', label: 'Bruits intestinaux présents' },
      { value: 'Nausées', label: 'Nausées' },
      { value: 'Vomissements', label: 'Vomissements' },
      { value: 'Distension abdominale', label: 'Distension abdominale' },
      { value: 'Diarrhée', label: 'Diarrhée' },
      { value: 'Constipation', label: 'Constipation' },
      { value: 'Appétit diminué', label: 'Appétit diminué' },
      { value: 'Appétit normal', label: 'Appétit normal' },
    ],
    hasIntervention: true,
    interventions: [
      { value: 'Surveillance des apports/éliminations', label: 'Surveillance des apports/éliminations' },
      { value: 'Administration d\'antiémétiques', label: 'Administration d\'antiémétiques' },
      { value: 'Mesures de confort (positionnement, compresses)', label: 'Mesures de confort (positionnement, compresses)' },
      { value: 'Enseignement diététique', label: 'Enseignement diététique' },
    ]
  },
  {
    id: 'urinaire',
    title: 'Urinaire',
    type: 'checkbox',
    options: [
      { value: 'Mictions régulières et sans douleur', label: 'Mictions régulières et sans douleur' },
      { value: 'Dysurie', label: 'Dysurie' },
      { value: 'Hématurie', label: 'Hématurie' },
      { value: 'Rétention urinaire', label: 'Rétention urinaire' },
      { value: 'Incontinence urinaire', label: 'Incontinence urinaire' },
      { value: 'Oligurie', label: 'Oligurie' },
      { value: 'Polyurie', label: 'Polyurie' },
    ],
    hasIntervention: true,
    interventions: [
      { value: 'Surveillance des apports/éliminations', label: 'Surveillance des apports/éliminations' },
      { value: 'Hygiène périnéale', label: 'Hygiène périnéale' },
      { value: 'Aide à la miction (positionnement, intimité)', label: 'Aide à la miction (positionnement, intimité)' },
    ]
  },
  {
    id: 'tegumentaire',
    title: 'Tégumentaire',
    type: 'checkbox',
    options: [
      { value: 'Peau intacte et propre', label: 'Peau intacte et propre' },
      { value: 'Rougeur', label: 'Rougeur' },
      { value: 'Oedème', label: 'Oedème' },
      { value: 'Peau sèche', label: 'Peau sèche' },
      { value: 'Lésion (décrire)', label: 'Lésion (décrire)' },
      { value: 'Diaphorèse', label: 'Diaphorèse' },
      { value: 'Chaleur / froideur', label: 'Chaleur / froideur' },
    ],
    hasIntervention: true,
    interventions: [
      { value: 'Changement de position aux 2h', label: 'Changement de position aux 2h' },
      { value: 'Application de crème/onguent', label: 'Application de crème/onguent' },
      { value: 'Pansement refait (décrire)', label: 'Pansement refait (décrire)' },
      { value: 'Soins d\'hygiène', label: 'Soins d\'hygiène' },
    ]
  },
  {
    id: 'geriatrie',
    title: 'Gériatrie',
    type: 'checkbox',
    options: [
      { value: 'Chutes récentes', label: 'Chutes récentes' },
      { value: 'Délirium', label: 'Délirium' },
      { value: 'Démence', label: 'Démence' },
      { value: 'Incontinence urinaire/fécale', label: 'Incontinence urinaire/fécale' },
      { value: 'Problèmes de vision/audition', label: 'Problèmes de vision/audition' },
      { value: 'Risque de dénutrition', label: 'Risque de dénutrition' },
      { value: 'Risque d\'escarres', label: 'Risque d\'escarres' },
    ],
  },
  {
    id: 'finDeVie',
    title: 'Fin de vie / Soins palliatifs',
    type: 'checkbox',
    options: finDeVieOptions, // Uses the separate finDeVieOptions constant
    hasOtherField: true,
  },
  {
    id: 'observations',
    title: 'Observations générales',
    type: 'checkbox',
    options: [
      { value: 'Patient calme et confortable', label: 'Patient calme et confortable' },
      { value: 'Anxiété', label: 'Anxiété' },
      { value: 'Agitation', label: 'Agitation' },
      { value: 'Tristesse / Humeur dépressive', label: 'Tristesse / Humeur dépressive' },
      { value: 'Colère / Irritabilité', label: 'Colère / Irritabilité' },
      { value: 'Sollicitations fréquentes', label: 'Sollicitations fréquentes' },
      { value: 'Aide à l\'alimentation', label: 'Aide à l\'alimentation' },
      { value: 'Repos au lit', label: 'Repos au lit' },
      { value: 'Participation aux soins', label: 'Participation aux soins' },
      { value: 'Refus de soins', label: 'Refus de soins' },
      { value: 'Plaintes exprimées (non douloureuses)', label: 'Plaintes exprimées (non douloureuses)' },
    ],
  },
  {
    id: 'visites',
    title: 'Visites',
    type: 'radio',
    options: [
      { value: 'Visite de la famille', label: 'Visite de la famille' },
      { value: 'Visite du médecin', label: 'Visite du médecin' },
      { value: 'Aucune visite', label: 'Aucune visite' },
    ],
  },
];

export const scenariosData: ScenarioCategory[] = [
    {
        title: 'Routine & Événements',
        scenarios: [
            {
                label: 'Admission Standard',
                state: {
                    admissionCheckboxes: ['Bracelet d\'identification vérifié et conforme', 'Allergies vérifiées et signalées au dossier', 'Enseignement sur le fonctionnement de l\'unité et l\'appel infirmier effectué', 'Évaluation initiale de la douleur effectuée'],
                    orientation: ['Temps', 'Lieu', 'Personne'],
                    autonomie: 'Autonome',
                    effetsPersonnels: 'Lunettes, prothèses dentaires',
                    accesVeineux: true,
                    accesVeineux_gauge: '#20',
                    accesVeineux_site: 'avant-bras gauche (ABG)',
                    piccLine: false,
                    drains: [],
                    sondes: [],
                    etatEveil: 'Éveillé et alerte',
                    signesVitaux: 'Stable',
                    signesNeuro: 'Pupilles isocores et réactives',
                    respiratoire: ['Respiration régulière et facile'],
                    digestif: ['Abdomen souple et non douloureux', 'Bruits intestinaux présents', 'Appétit normal'],
                    urinaire: ['Mictions régulières et sans douleur'],
                    tegumentaire: ['Peau intacte et propre'],
                    geriatrie: [],
                    observations: ['Patient calme et confortable'],
                    visites: 'Aucune visite',
                }
            },
            {
                label: 'Post-Op (Stable)',
                state: {
                    admissionCheckboxes: [],
                    orientation: ['Temps', 'Lieu', 'Personne'],
                    autonomie: 'Aide x 1',
                    effetsPersonnels: '',
                    accesVeineux: true,
                    accesVeineux_gauge: '#18',
                    accesVeineux_site: 'bras droit (BD)',
                    piccLine: false,
                    drains: ['Jackson-Pratt (JP)'],
                    sondes: [],
                    position: ['Décubitus dorsal'],
                    etatEveil: 'Éveillé et alerte',
                    signesVitaux: 'Stable',
                    signesNeuro: 'Pupilles isocores et réactives',
                    respiratoire: ['Respiration régulière et facile', 'Toux présente'],
                    respiratoire_interventions: ['Exercices de respiration profonde'],
                    digestif: ['Abdomen souple et non douloureux', 'Bruits intestinaux présents', 'Nausées'],
                    digestif_medicament: 'Ondansétron 4mg IV PRN',
                    urinaire: ['Mictions régulières et sans douleur'],
                    tegumentaire: ['Lésion (décrire)'],
                    tegumentaire_interventions: ['Pansement refait (décrire)'],
                    douleur: {
                        ...initialPainState,
                        s: '4-6 - Douleur modérée',
                        medicament: 'Morphine 2mg IV à 14h00',
                    },
                    observations: ['Patient calme et confortable'],
                    visites: 'Visite de la famille',
                }
            },
            {
                label: 'Routine (Stable)',
                state: {
                    admissionCheckboxes: [],
                    orientation: ['Temps', 'Lieu', 'Personne'],
                    autonomie: 'Autonome',
                    effetsPersonnels: '',
                    accesVeineux: false,
                    piccLine: false,
                    drains: [],
                    sondes: [],
                    position: ['Assis au fauteuil'],
                    etatEveil: 'Éveillé et alerte',
                    signesVitaux: 'Dans les limites normales',
                    signesNeuro: 'Pupilles isocores et réactives',
                    respiratoire: ['Respiration régulière et facile'],
                    digestif: ['Abdomen souple et non douloureux', 'Bruits intestinaux présents', 'Appétit normal'],
                    urinaire: ['Mictions régulières et sans douleur'],
                    tegumentaire: ['Peau intacte et propre'],
                    geriatrie: [],
                    finDeVie: [],
                    observations: ['Patient calme et confortable'],
                    visites: 'Aucune visite',
                    particularites: '',
                    douleur: initialPainState,
                }
            },
            {
                label: 'Transfert vers une autre unité',
                state: {
                    particularites: 'Patient transféré à l\'unité de [Nom de l\'unité] pour [Raison du transfert]. Rapport complet transmis à l\'infirmière réceptrice. Patient stable durant le transport.',
                    signesVitaux: 'Stable',
                    etatEveil: 'Éveillé et alerte',
                    observations: ['Patient calme et confortable'],
                }
            },
            {
                label: 'Congé du patient',
                state: {
                    particularites: 'Congé du patient. Enseignement de départ effectué concernant [médication, soins, suivi]. Le patient a verbalisé sa compréhension. A quitté l\'unité accompagné de [famille/ami].',
                    signesVitaux: 'Stable',
                    autonomie: 'Autonome',
                    observations: ['Participation aux soins'],
                }
            },
        ],
    },
    {
        title: 'Suivis Spécifiques',
        scenarios: [
            {
                label: 'Douleur chronique exacerbée',
                state: {
                    douleur: {
                        p: ['Mouvement'], q: ['Lancinante', 'Sourde'], r: ['Localisée'], site: 'Région lombaire', s: '7-10 - Douleur sévère', t: ['Constante', 'Chronique (longue durée)'], u: ['Impact sur les activités quotidiennes', 'Patient exprime de l\'anxiété/détresse'], medicament: 'Hydromorphone 2mg PO PRN', interventionsNonPharma: ['Application de chaud/froid', 'Techniques de relaxation (respiration, imagerie)']
                    },
                    observations: ['Anxiété', 'Sollicitations fréquentes'],
                    etatEveil: 'Éveillé et alerte',
                    signesVitaux: 'Stable',
                }
            },
            {
                label: 'Insuffisance Respiratoire (O₂)',
                state: {
                    respiratoire: ['Dyspnée', 'Utilisation d’O₂', 'Sons pulmonaires anormaux (crépitants, sibilants)'],
                    respiratoire_o2_litres: '3',
                    respiratoire_medicament: 'Salbutamol 2.5mg nébulisation',
                    respiratoire_interventions: ['Positionnement pour optimiser la respiration'],
                    signesVitaux: 'Instable',
                    etatEveil: 'Léthargique',
                    observations: ['Anxiété'],
                }
            },
            {
                label: 'Problèmes digestifs (Nausées/Vomissements)',
                state: {
                    digestif: ['Nausées', 'Vomissements', 'Appétit diminué'],
                    digestif_medicament: 'Ondansétron 4mg IV',
                    digestif_interventions: ['Surveillance des apports/éliminations', 'Mesures de confort (positionnement, compresses)'],
                    observations: ['Patient exprime de l\'anxiété/détresse'],
                }
            },
            {
                label: 'Surveillance Glycémique',
                state: {
                    particularites: 'Glycémie capillaire à [Heure] : [Valeur] mmol/L. Administration de [X] unités d\'insuline [Type] selon le protocole.',
                    digestif: ['Appétit normal'],
                    signesNeuro: 'Pupilles isocores et réactives',
                    observations: ['Patient calme et confortable'],
                }
            },
            {
                label: 'Soin de Plaie Complexe',
                state: {
                    tegumentaire: ['Lésion (décrire)'],
                    tegumentaire_interventions: ['Pansement refait (décrire)'],
                    particularites: 'Pansement de la plaie [Site de la plaie] refait selon protocole. Aspect de la plaie : [description]. Patient a toléré la procédure sans douleur significative.',
                    douleur: {
                        ...initialPainState,
                        s: '1-3 - Douleur légère',
                    },
                }
            },
        ],
    },
    {
        title: 'Alertes & Situations Aiguës',
        scenarios: [
            {
                label: 'Chute du patient',
                state: {
                    geriatrie: ['Chutes récentes'],
                    particularites: 'Patient retrouvé au sol près du lit. Pas de perte de conscience apparente. Signes vitaux stables post-chute. Examen physique sans lésion visible immédiate. Informé le médecin traitant. Surveillance accrue mise en place.',
                    observations: ['Agitation', 'Anxiété'],
                    etatEveil: 'Éveillé et alerte',
                    signesNeuro: 'Pupilles isocores et réactives',
                    signesVitaux: 'Stable',
                }
            },
            {
                label: 'Changement aigu état de conscience',
                state: {
                    etatEveil: 'Obnubilé',
                    signesNeuro: 'Diminution état de conscience',
                    signesVitaux: 'Instable',
                    particularites: 'Changement soudain de l\'état de conscience. Patient répond difficilement aux commandes. Patient répond difficilement aux commandes. Pupilles réactives mais lentes. Avis médical urgent demandé. Préparation pour imagerie cérébrale.',
                }
            },
            {
                label: 'Épisode d\'Hypotension',
                state: {
                    signesVitaux: 'Instable',
                    particularites: 'Épisode d\'hypotension avec une TA à [valeur] à [heure]. Patient a rapporté des étourdissements. Position de Trendelenburg adoptée et médecin avisé. Bolus de [fluide] IV débuté. TA subséquente à [valeur].',
                    signesNeuro: 'Vertiges',
                    etatEveil: 'Léthargique',
                }
            },
            {
                label: 'Réaction Allergique Légère',
                state: {
                    tegumentaire: ['Rougeur'],
                    particularites: 'Patient a développé une éruption cutanée prurigineuse après l\'administration de [Médicament]. Médecin avisé. Administration de diphenhydramine 25mg PO. Surveillance accrue des signes vitaux et respiratoires.',
                    respiratoire: ['Respiration régulière et facile'],
                    observations: ['Anxiété'],
                }
            },
        ],
    },
    {
        title: 'Soins Palliatifs',
        scenarios: [
            {
                label: 'Symptômes de fin de vie (standard)',
                state: {
                    finDeVie: ['Pauses respiratoires', 'Râles terminaux (sécrétions audibles)', 'Diminution des apports oraux', 'Altération de l\'état de conscience'],
                    observations: ['Patient calme et confortable'],
                    particularites: 'Patient en soins de confort. Administration de morphine sc pour confort respiratoire.',
                    etatEveil: 'Somnolent',
                }
            },
            {
                label: 'Symptômes de fin de vie (avec agitation)',
                state: {
                    finDeVie: ['Agitation ou confusion', 'Râles terminaux (sécrétions audibles)', 'Incapacité à bouger'],
                    observations: ['Agitation', 'Anxiété'],
                    particularites: 'Patient agité, désorienté. Mesures de confort intensifiées. Avis médical pour ajustement de la sédation.',
                    etatEveil: 'Obnubilé',
                }
            },
            {
                label: 'Soutien à la famille',
                state: {
                    finDeVie: ['Retrait social / Perte d\'intérêt'],
                    observations: ['Visite de la famille'],
                    particularites: 'Longue discussion avec la famille concernant l\'évolution de l\'état du patient et le plan de soins de confort. Soutien émotionnel offert. La famille exprime sa compréhension et son accord avec l\'approche palliative.',
                }
            },
        ],
    },
];