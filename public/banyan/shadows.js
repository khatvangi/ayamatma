// Conceptual shadows: where a school's signature idea already stands in the Vedic corpus,
// whether or not the school's own word for it is used there.
// [doctrine, stratum (sam|bra|ara|upa|null), locator, Sanskrit, how the shadow falls, strength 3 clear · 2 partial · 1 faint · 0 none found, late?]
// late = the Upaniṣad cited is usually dated after the Buddha, so priority is open.
const STRENGTH = { 3: "clear", 2: "partial", 1: "faint", 0: "none found" };
const SH = {
veda: [
 ["One reality behind the many", "sam", "RV 1.164.46", "ekaṃ sad viprā bahudhā vadanti", "'What is one, the wise call by many names.' The Vedānta question is already asked in the hymns.", 3],
 ["Difference and identity together", "upa", "BU 2.1.20", "yathorṇanābhis tantunoccaret yathāgneḥ kṣudrā visphuliṅgāḥ", "The spider and its thread, the fire and its sparks: the world comes out of the self and is not other than it.", 3]],
advaita: [
 ["Non-duality", "upa", "BU 4.4.19", "neha nānāsti kiñcana", "'There is no plurality here at all.'", 3],
 ["Two levels of knowing", "upa", "MuU 1.1.4", "dve vidye veditavye … parā caivāparā ca", "A higher and a lower knowledge.", 3]],
vishi: [["World and souls as God's body", "upa", "BU 3.7.3", "yasya pṛthivī śarīram", "'Whose body is the earth', who rules it from within.", 3]],
dvaita: [["Soul and Lord stay two", "sam", "RV 1.164.20", "dvā suparṇā sayujā sakhāyā", "Two birds, companions, on one tree: one eats the fruit, the other looks on.", 3]],
shuddha: [["The world is Brahman, and real", "upa", "ChU 3.14.1", "sarvaṃ khalv idaṃ brahma", "'All this is Brahman.' No māyā is needed.", 3]],
acintya: [["God as rasa, relish", "upa", "TU 2.7", "raso vai saḥ", "'He is rasa.' The root text of the theology of devotion as taste.", 3]],
neov: [["One truth, many paths; every person divine", "upa", "Śvet. 2.5 = RV 10.13.1", "śṛṇvantu viśve amṛtasya putrāḥ", "'Hear, all you children of immortality.' The Upaniṣad takes the verse over from the hymn. Vivekananda's chosen text.", 2]],
beyond: [
 ["Truth is not reached through scripture or teaching", "upa", "Kaṭha 2.23", "nāyam ātmā pravacanena labhyo na medhayā na bahunā śrutena", "'Not by instruction, not by intellect, not by much learning.'", 3],
 ["Beyond the Veda itself", "upa", "BU 4.3.22", "atra … vedā avedāḥ", "'There the Vedas are no Vedas.' The trunk points past itself.", 3]],
reform: [["One formless God", "sam", "RV 10.121", "kasmai devāya haviṣā vidhema", "The hymn to the one Lord of all that is. Read by the reformers as Vedic monotheism.", 2]],
hnat: [["The land as mother", "sam", "AV 12.1.12", "mātā bhūmiḥ putro ahaṃ pṛthivyāḥ", "'Earth is the mother, I am her son.'", 3]],

mima: [["The act has an unseen, stored result", "bra", "ŚB 6.2.2.27", "kṛtaṃ lokaṃ puruṣo 'bhijāyate", "'A man is born into the world he has made.' Mīmāṃsā is this layer explaining itself.", 3]],
prabh: [["Act because it is enjoined", "upa", "Īśā 2", "kurvann eveha karmāṇi jijīviṣec chataṃ samāḥ", "'Doing works here, one should wish to live a hundred years.'", 2]],
vyak: [
 ["Language analysed", "sam", "TS 6.4.7.3", "tām indro madhyato 'vakramya vyākarot", "Indra steps into the middle of speech and 'separates it out' (vyākarot): the word vyākaraṇa itself.", 3],
 ["Speech refined by the wise", "sam", "RV 10.71.2", "saktum iva titaunā punanto … vācam akrata", "'As grain is sifted through a sieve, the wise made speech with the mind.'", 3]],
sankhya: [
 ["A witness apart from nature", "sam", "RV 1.164.20", "anaśnann anyo abhi cākaśīti", "Of the two birds, one eats and 'the other looks on without eating'.", 3],
 ["Three guṇas", "upa", "ChU 6.4.1", "rohitaṃ … śuklaṃ … kṛṣṇam", "Everything is three forms: red, white, black. AV 10.8.43 already says 'covered by three guṇas'.", 3],
 ["The effect is already in the cause", "upa", "ChU 6.2.2", "katham asataḥ saj jāyeta", "'How could what is come from what is not?'", 3]],
yoga: [
 ["The silent ascetic", "sam", "RV 10.136", "munayo vātaraśanāḥ", "The long-haired muni, wind-girdled, who rides the wind.", 2],
 ["Breath as the lord of life", "sam", "AV 11.4", "prāṇāya namo yasya sarvam idaṃ vaśe", "'Homage to Breath, in whose power is all this.' AV 15 has the Vrātya standing a year and counting his breaths.", 2]],
nyaya: [
 ["Formal debate with rules and a prize", "upa", "BU 3.6.1", "mā te mūrdhā vyapaptat", "Janaka's court: questions in turn, and a limit past which 'your head will fall off'.", 3],
 ["Dialectic as a named science", "upa", "ChU 7.1.2", "vākovākyam", "Nārada lists 'dialogue and counter-dialogue' among the sciences he has learned.", 2],
 ["A list of means of knowing", "ara", "TĀ 1.2.1", "smṛtiḥ pratyakṣam aitihyam anumānaḥ", "Memory, perception, tradition, inference.", 2]],
vaish: [
 ["The unseen minute thing that makes the visible", "upa", "ChU 6.12.2", "etasya vai somyaiṣo 'ṇimna evaṃ mahān nyagrodhas tiṣṭhati", "'From this minuteness (aṇiman) you cannot see, this great banyan stands.' A subtle essence, not yet an atom.", 2],
 ["Five elements in order", "upa", "TU 2.1.1", "ākāśād vāyuḥ vāyor agniḥ agner āpaḥ adbhyaḥ pṛthivī", "Space, air, fire, water, earth.", 3]],

pashu: [
 ["Rudra, lord of the bound creatures", "sam", "VS 16.17", "paśūnāṃ pataye namaḥ", "'Homage to the lord of creatures (paśu-pati)': the school's name, in the Śatarudrīya.", 3],
 ["The wandering Rudra-ascetic", "sam", "AV 15", "", "The Vrātya book: an outsider ascetic identified with Rudra.", 2]],
vira: [["Every trade is the Lord's", "sam", "VS 16.27", "takṣabhyo rathakārebhyaś ca vo namaḥ", "The Śatarudrīya bows to Rudra as carpenters, potters, smiths. A shadow of 'work is worship'.", 1],
 ["The liṅga worn on the body", null, "", "", "No Vedic shadow found.", 0]],
siddhanta: [["Lord, soul and bond", "upa", "Śvet. 1.8", "jñātvā devaṃ mucyate sarvapāśaiḥ", "'Knowing God, one is freed from all bonds (pāśa).' Pati, paśu, pāśa in one line.", 3]],
cittar: [["The adept who shares the god's poison", "sam", "RV 10.136.7", "keśī viṣasya pātreṇa yad rudreṇāpibat saha", "'The long-haired one drank from the cup of poison with Rudra.'", 2]],
kashmir: [
 ["The One becomes two for delight", "upa", "BU 1.4.3", "sa vai naiva reme … sa dvitīyam aicchat", "'He had no delight; he desired a second.'", 3],
 ["Four levels of speech", "sam", "RV 1.164.45", "catvāri vāk parimitā padāni", "Three hidden, one spoken. The school reads its four levels of the Word here.", 3]],
kaumara: [["The divine boy", "bra", "ŚB 6.1.3.8–18", "kumāra", "A boy (Kumāra) is born, cries, and is given eight names: Rudra, Śarva, Paśupati …", 2]],
bhakti: [
 ["Grace: the self chooses whom it will", "upa", "Kaṭha 2.23", "yam evaiṣa vṛṇute tena labhyaḥ", "'Only the one it chooses can win it.'", 3],
 ["Personal confession to a personal God", "sam", "RV 7.86", "", "Vasiṣṭha to Varuṇa: 'What was my great offence?' RV 1.1.9: 'Be to us as a father to his son.'", 3]],
sikh: [
 ["Meditation on the Name", "upa", "ChU 7.1.5", "nāmopāssva", "'Meditate on Name.'", 2],
 ["The One, before form", "sam", "RV 10.129.2", "ānīd avātaṃ svadhayā tad ekam", "'That One breathed, windless, by its own power.'", 2]],

jain: [
 ["Deeds stored up as a thing that waits for you", "sam", "RV 10.14.8", "saṃ gacchasva … iṣṭāpūrtena parame vyoman", "The dead man is told: 'unite with what you have sacrificed and given, in the highest heaven.' Merit as a deposit.", 2],
 ["Life in every plant and tree", "upa", "ChU 6.11.1", "jīvenātmanānuprabhūtaḥ … tiṣṭhati", "The tree stands 'pervaded by the living self (jīva)'; a branch the jīva leaves dries up.", 3],
 ["What you harm will harm you", "bra", "ŚB 11.6.1", "", "Bhṛgu's journey: in the other world he sees the animals and trees that men cut up here cutting up men.", 3],
 ["Austerity carries one beyond", "sam", "RV 10.154.2", "tapasā ye anādhṛṣyāḥ tapasā ye svar yayuḥ", "'Those who by tapas became unassailable, who by tapas went to heaven.'", 2],
 ["Truth has many sides", "sam", "RV 1.164.46", "ekaṃ sad viprā bahudhā vadanti", "One reality, spoken of in many ways.", 1]],
digambara: [["The naked ascetic", "sam", "RV 10.136.2", "munayo vātaraśanāḥ", "'The munis, girdled with wind.' Jain tradition cites this verse.", 2]],
thera: [
 ["Not-self", "upa", "BU 3.9.26", "sa eṣa neti nety ātmā", "The self is reached only by 'not this, not this'. The Buddha applies the same negation to everything and stops there.", 2],
 ["Desire is the root", "upa", "BU 4.4.5–7", "kāmamaya evāyaṃ puruṣaḥ … yadā sarve pramucyante kāmāḥ", "'A person is made of desire'; 'when all desires are let go, the mortal becomes immortal.'", 3],
 ["A causal chain with no maker", "sam", "RV 10.129.4", "kāmas tad agre sam avartatādhi manaso retaḥ", "'Desire came upon it first, the first seed of mind.' Jurewicz reads dependent arising as an answer to this cosmogony.", 2],
 ["Leaving home to live on alms", "upa", "BU 3.5.1", "vyutthāyātha bhikṣācaryaṃ caranti", "They give up the wish for sons, wealth and worlds, and 'live as beggars': the word bhikkhu. The line returns at BU 4.4.22.", 3],
 ["Release as a fire gone out", "upa", "Śvet. 6.19", "dagdhendhanam ivānalam", "'Like a fire whose fuel is burnt.'", 2, 1]],
pudgala: [["Who is it that goes on?", "upa", "BU 3.2.13", "kvāyaṃ tadā puruṣo bhavati", "'Where then is the person?' The same question, asked of Yājñavalkya.", 3]],
mahasan: [["A being mostly beyond the world", "sam", "RV 10.90.3", "pādo 'sya viśvā bhūtāni tripād asyāmṛtaṃ divi", "'One quarter of him is all beings; three quarters are immortal in heaven.'", 1]],
sarva: [["All dharmas exist in three times", null, "", "", "No Vedic shadow found.", 0]],
sautr: [["Only the moment exists", null, "", "", "No Vedic shadow found.", 0]],
madhy: [
 ["Neither is nor is not", "sam", "RV 10.129.1", "nāsad āsīn no sad āsīt tadānīm", "'There was neither non-being nor being then.' The negation of both poles.", 2],
 ["Two truths", "upa", "MuU 1.1.4", "dve vidye … parā caivāparā ca", "A higher and a lower knowledge.", 2, 1]],
yogacara: [["The mind makes its world", "upa", "BU 4.3.10", "na tatra rathā … atha rathān rathayogān pathaḥ sṛjate", "In dream 'there are no chariots there; he creates chariots, teams and roads.'", 2]],
pramana: [["Perception and inference as a pair", "ara", "TĀ 1.2.1", "pratyakṣam … anumānaḥ", "Both are named in the list of four.", 1]],
vajra: [
 ["The fire offering", "bra", "ŚB 2.3.1", "agnihotra", "The daily offering into fire. Vajrayāna keeps the rite.", 3],
 ["The spoken formula has power", "sam", "Atharvaveda, throughout", "", "Mantras that heal, bind and protect.", 3],
 ["Becoming the deity", "upa", "BU 1.4.10", "ya evaṃ vedāhaṃ brahmāsmīti sa idaṃ sarvaṃ bhavati", "'Who knows I am Brahman becomes this all; even the gods cannot prevent it.'", 2]],
renjian: [["A this-worldly Buddhism", null, "", "", "None of its own. It stands on the Mahāyāna limb.", 0]],
navayana: [["Dhamma as social equality", null, "", "", "None claimed. The school refuses the tie.", 0]],

carvaka: [
 ["The body is the self", "upa", "ChU 8.8.4–5", "asurāṇāṃ hy eṣopaniṣat", "Virocana goes home satisfied that the body is the self. The text records the view and calls it 'the doctrine of the asuras'.", 3],
 ["Mind is made of matter", "upa", "ChU 6.5.4", "annamayaṃ hi somya manaḥ", "'Mind is made of food.' Uddālaka proves it by fasting his son for fifteen days.", 3],
 ["Doubt about any afterlife", "upa", "Kaṭha 1.20", "astīty eke nāyam astīti caike", "'Some say he exists after death, some say he does not.'", 3, 1]],
ajivika: [
 ["Fate as the cause of all", "upa", "Śvet. 1.2", "kālaḥ svabhāvo niyatir yadṛcchā", "Time, own-nature, fate (niyati), chance: listed as rival causes, to be set aside.", 2, 1],
 ["Time drives everything", "sam", "AV 19.53", "kālo aśvo vahati saptaraśmiḥ", "'Time, the horse with seven reins, carries all.'", 2]],
ajnana: [
 ["Who really knows?", "sam", "RV 10.129.6–7", "ko addhā veda ka iha pra vocat", "'Who truly knows, who here can say?' Even the overseer in highest heaven 'perhaps does not know'.", 3],
 ["Not known by those who know it", "upa", "Kena 2.3", "avijñātaṃ vijānatām", "'It is not understood by those who understand.'", 2]],

sufi: [["Unity of being", null, "", "", "None in its origin. Dārā Shukoh later argued it meets the Upaniṣads.", 0]],
ratio: [["Reason over revelation", null, "", "", "None in its origin. Its Indian advocates point to the Cārvāka shadows.", 0]],
modac: [["Academic method", null, "", "", "None.", 0]]
};

// Idea-shadows for the word tracer: where the idea stands before the word does.
const CONCEPT_SHADOWS = {
 karma: [["RV 10.14.8", "iṣṭāpūrtena parame vyoman", "No word 'karma': what you sacrificed and gave waits for you in heaven."],
         ["ŚB 6.2.2.27", "kṛtaṃ lokaṃ puruṣo 'bhijāyate", "'A man is born into the world he has made.'"],
         ["RV 10.190.1", "ṛtaṃ ca satyaṃ ca", "Ṛta: an order in which acts have fixed consequences."]],
 samsara: [["ŚB 10.5.1.4", "sa punarmṛtyum apajayati", "'He conquers re-death.' The Brāhmaṇa fears dying again in the other world. Dying again comes before being born again."],
           ["RV 10.16.3", "apo vā gaccha … oṣadhīṣu prati tiṣṭhā śarīraiḥ", "The dead are sent to the waters, to the plants."]],
 atman: [["RV 1.164.4", "bhūmyā asur asṛg ātmā kva svit", "'Earth's breath, blood, self: where is it?' The question before the doctrine."]],
 ahimsa: [["ŚB 11.6.1", "", "Bhṛgu sees the eaten eating the eaters in the next world."],
          ["VS 16.3", "mā hiṃsīḥ puruṣaṃ jagat", "'Do not harm man or beast.' A prayer to Rudra."]],
 moksha: [["RV 10.136.3", "", "The muni who mounts the winds: a body left behind."]],
 yoga: [["RV 10.136", "", "The keśin: the ascetic before the word yoga."], ["AV 15", "", "The Vrātya, standing a year, his breaths counted."]],
 tapas: [["AV 11.5", "", "The brahmacārin fills the worlds by his tapas."]],
 dharma: [["RV 4.23.9", "ṛtasya dṛḷhā dharuṇāni santi", "'Firm are the foundations of ṛta.' Order before the word dharma narrows to duty."]],
 pramana: [["BU 3.6.1", "mā te mūrdhā vyapaptat", "Debate with rules and a limit."]]
};
