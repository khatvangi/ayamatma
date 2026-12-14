// The other half of each shadow: the school's own text, and the reasoning that connects the two.
// Aligned by index with SH[school] in shadows.js.
// [kind of link, school-side locator, original, English, why this counts]
const KINDS = {
  cited: ["Cited", "The school itself quotes this Vedic passage."],
  named: ["Named", "The school names the Vedic source or practice it is answering."],
  words: ["Same words", "The same technical term stands in both texts."],
  image: ["Same image", "The same picture or example is used for the same point."],
  argument: ["Same argument", "The same reasoning, question or structure, in different words."],
  rite: ["Same rite", "The practice itself is carried over."],
  analogy: ["Analogy", "A resemblance only. No contact is shown."]
};
const PR = {
veda: [
 ["argument", "Brahma Sūtra 1.1.2", "janmādy asya yataḥ", "'That from which this world has its birth and the rest.'", "The Sūtra's second aphorism defines Brahman as the single source of everything. That is the hymn's 'one reality' turned into a definition. The commentators ground the aphorism in Taittirīya 3.1; the hymn is the older statement of the same claim."],
 ["argument", "Brahma Sūtra 2.3.43", "aṃśo nānāvyapadeśāt", "'A part, because difference is also taught.'", "The Sūtra calls the soul a 'part' of Brahman: different and not different. The Upaniṣad's sparks from one fire are the standard illustration the commentators give for this aphorism."]],
advaita: [
 ["cited", "Brahma Sūtra 2.1.14, with Bhagavatpāda's bhāṣya", "tadananyatvam ārambhaṇaśabdādibhyaḥ", "'The effect is not other than the cause.'", "Bhagavatpāda quotes 'neha nānāsti kiñcana' under this aphorism to prove non-duality. He offers the doctrine as a reading of this line."],
 ["cited", "Bhagavatpāda's bhāṣya on Muṇḍaka 1.1.4–5", "", "The lower knowledge is the Vedas and their limbs; the higher is that by which the Imperishable is reached.", "Bhagavatpāda presents Advaita's two levels of truth as this Upaniṣad's two knowledges."]],
vishi: [["cited", "Rāmānuja, Śrī Bhāṣya 1.1.1; Vedārthasaṅgraha", "", "All souls and all matter are the body of the Lord, who is their inner self.", "Rāmānuja builds the body-and-self relation on this section of the Bṛhadāraṇyaka (the Antaryāmi Brāhmaṇa) and quotes it at length."]],
dvaita: [["cited", "Madhva, Viṣṇutattvavinirṇaya", "", "Soul and Lord are forever distinct; difference is real.", "Madhva quotes the two-birds verse as scripture for real difference: two beings, one tree, two different relations to the fruit."]],
shuddha: [["cited", "Vallabha, Tattvārthadīpanibandha 1", "", "The world is Brahman's real self-unfolding, without any change in Brahman.", "Vallabha takes 'all this is Brahman' literally and rejects māyā as an extra principle. The text is his stated ground."]],
acintya: [["cited", "Jīva Gosvāmin, Prītisandarbha; Rūpa, Bhaktirasāmṛtasindhu", "", "The highest end is the relish (rasa) of love for Kṛṣṇa.", "The Gauḍīya theologians quote 'raso vai saḥ' as the scriptural warrant for treating devotion as rasa."]],
neov: [["cited", "Vivekananda, Chicago, 19 September 1893", "", "'Hear, ye children of immortal bliss! … Children of immortal bliss, what a sweet, what a hopeful name.'", "Vivekananda quotes this verse in his paper on Hinduism at the Parliament of Religions and builds his teaching of human divinity on it."]],
beyond: [
 ["argument", "J. Krishnamurti, Ommen, 3 August 1929", "", "'Truth is a pathless land.'", "The claim that no teaching, authority or learning delivers truth is made in the Kaṭha in nearly the same terms. Krishnamurti did not cite it."],
 ["argument", "Ramana Maharshi, Nāṉ Yār (Who am I?)", "", "Once the scriptures' point is grasped, endless reading is useless; the self is found by inquiry.", "The Upaniṣad says the Vedas cease to be Vedas in the state it describes. These teachers take it at its word."]],
reform: [["cited", "Dayananda Sarasvati, Satyārth Prakāś ch. 7", "", "The Veda teaches one God without form; the many names are names of the One.", "The reformers argue from Vedic hymns such as this one and RV 1.164.46 that monotheism is the original teaching."]],
hnat: [["image", "Bankimchandra, 'Vande Mātaram' (Ānandamaṭh, 1882)", "vande mātaram", "'I bow to thee, Mother.'", "The land addressed as mother, and the people as her children: the Atharvaveda's Earth hymn has the same address in a single line."]],

mima: [["argument", "Śabara on Mīmāṃsā Sūtra 2.1.5", "apūrvaṃ punar asti yata ārambhaḥ śiṣyate", "'There is an apūrva, since the undertaking is enjoined.'", "The rite ends today and heaven comes later, so something unseen must carry the result. The Brāhmaṇa already says a man is born into the world his acts have made. Mīmāṃsā names the carrier."]],
prabh: [["argument", "Prabhākara, Bṛhatī (on niyoga)", "", "What moves one to act is the injunction itself, the sense of 'this is to be done', not desire for the fruit.", "The Īśā's bare 'doing works here' is the nearest Vedic statement of action for its own sake. A partial shadow."]],
vyak: [
 ["words", "Patañjali, Mahābhāṣya, Paspaśāhnika", "rakṣohāgamalaghvasandehāḥ prayojanam", "'The purposes are: protection [of the Veda], adaptation, the tradition, brevity, freedom from doubt.'", "The Saṃhitā says Indra 'vy-ā-karot' speech: the verb from which vyākaraṇa, 'grammar', is formed. Patañjali opens his work by stating that grammar exists first to protect the Veda."],
 ["cited", "Patañjali, Mahābhāṣya, Paspaśāhnika", "saktum iva titaunā punantaḥ", "He quotes the verse.", "Patañjali cites this Ṛgvedic verse in his introduction as a description of what grammarians do."]],
sankhya: [
 ["image", "Sāṃkhya Kārikā 19", "sākṣitvam asya puruṣasya … draṣṭṛtvam akartṛbhāvaś ca", "'The puruṣa is a witness … a seer, and not an agent.'", "One bird eats; the other only watches. The Kārikā defines puruṣa the same way. He witnesses. He does not act and he does not enjoy."],
 ["argument", "Sāṃkhya Kārikā 13", "sattvaṃ laghu prakāśakam … calaṃ ca rajaḥ, guru varaṇakam eva tamaḥ", "'Sattva is light and illuminating, rajas mobile, tamas heavy and covering.'", "A triad that composes every object: white, red and black in the Upaniṣad; sattva, rajas and tamas in the Kārikā. Śvetāśvatara 4.5 gives the unborn female the same three colours, and the Atharvaveda already uses the word guṇa."],
 ["argument", "Sāṃkhya Kārikā 9", "asadakaraṇāt … satkāryam", "'Because what is not cannot be produced … the effect exists [in its cause].'", "The Kārikā's first reason is Uddālaka's question turned into an argument."]],
yoga: [
 ["argument", "Yoga Sūtra 1.2", "yogaś cittavṛttinirodhaḥ", "'Yoga is the stilling of the movements of the mind.'", "The hymn shows a silent, long-haired ascetic outside the sacrifice. The sūtra gives his method. The man is there before the system."],
 ["argument", "Yoga Sūtra 2.49", "śvāsapraśvāsayor gativicchedaḥ prāṇāyāmaḥ", "'Prāṇāyāma is the interruption of the flow of in-breath and out-breath.'", "Breath as the master power of life is an Atharvan theme; breath-control as discipline follows from it."]],
nyaya: [
 ["argument", "Nyāya Sūtra 1.2.1", "pramāṇatarkasādhanopālambhaḥ … pakṣapratipakṣaparigraho vādaḥ", "'Debate is the taking up of a thesis and a counter-thesis, with proof and refutation by means of knowledge and reasoning.'", "Janaka's court already has turns, a stake and a point of defeat. Nyāya's 'points of defeat' (nigrahasthāna) codify what happens to the one whose head 'falls off'."],
 ["words", "Vātsyāyana, Nyāyabhāṣya 1.1.1", "", "Nyāya is the science of investigation (ānvīkṣikī).", "The Upaniṣad lists a named discipline of dialogue among the sciences. Nyāya claims to be that discipline grown up."],
 ["words", "Nyāya Sūtra 1.1.3", "pratyakṣānumānopamānaśabdāḥ pramāṇāni", "'Perception, inference, comparison and testimony are the means of knowledge.'", "Two of the Āraṇyaka's four terms (pratyakṣa, anumāna) are Nyāya's own first two, in the same words."]],
vaish: [
 ["image", "Vaiśeṣika Sūtra 4.1.1", "sad akāraṇavan nityam", "'What exists and has no cause is eternal.'", "The definition of the atom. Uddālaka's unseen 'minuteness' inside the banyan seed is the same move: the visible great thing rests on an invisible small one. Uddālaka means an essence. The particle is the school's own step."],
 ["words", "Vaiśeṣika Sūtra 1.1.5", "pṛthivy āpas tejo vāyur ākāśaṃ kālo dig ātmā mana iti dravyāṇi", "'Earth, water, fire, air, space, time, direction, self and mind are the substances.' (1.1.4 in Candrānanda's text)", "The same five, in the same names, as the Taittirīya's order of emanation."]],

pashu: [
 ["words", "Pāśupata Sūtra 1.1", "athātaḥ paśupateḥ pāśupataṃ yogavidhiṃ vyākhyāsyāmaḥ", "'Now we shall explain the Pāśupata union and rite of Paśupati.'", "The school's name and its God's title are in the Śatarudrīya litany word for word."],
 ["argument", "Pāśupata Sūtra 3", "", "The ascetic should wander, court dishonour and act as if mad.", "The Vrātya of the Atharvaveda is the same figure: a wandering ascetic outside ordinary society, identified with Rudra."]],
vira: [
 ["analogy", "Basavaṇṇa, vacana", "kāyakavē kailāsa", "'Work itself is Kailāsa.'", "A resemblance only. The litany finds Rudra in every craftsman; Basava finds worship in every craft."],
 null],
siddhanta: [["words", "Tirumantiram 115", "pati pacu pācam eṉap pakar mūṉṟil", "'Of the three called Lord, soul and bond …'", "All three technical terms of the system stand together in one line of the Śvetāśvatara: deva (the Lord), the one who is freed, and pāśa."]],
cittar: [["image", "Tamil Siddha tradition (Tirumūlar and after)", "", "The adept perfects the body and shares the powers of Śiva.", "The long-haired one who drinks poison at Rudra's side is the earliest picture of that adept."]],
kashmir: [
 ["argument", "Kṣemarāja, Pratyabhijñāhṛdayam 1–2", "citiḥ svatantrā viśvasiddhihetuḥ", "'Free consciousness is the cause of the universe'; 'by her own will she unfolds it on her own screen.'", "Creation as the free self-expression of one consciousness, for delight, is how the Bṛhadāraṇyaka tells it."],
 ["cited", "Bhartṛhari and the Kashmir Śaiva authors", "parā · paśyantī · madhyamā · vaikharī", "The four levels of speech.", "The doctrine of four levels of the Word is read out of this verse: three quarters hidden, one spoken."]],
kaumara: [["image", "Skanda Purāṇa; Tirumurukāṟṟuppaṭai", "", "Skanda-Kumāra, the divine youth, son of Śiva.", "The Brāhmaṇa has a divine boy called Kumāra who receives Rudra's names. The Tamil Murugan is a second root."]],
bhakti: [
 ["argument", "Bhagavad Gītā 18.66", "sarvadharmān parityajya mām ekaṃ śaraṇaṃ vraja", "'Give up all duties and come to me alone for refuge.'", "The Lord chooses whom he frees. The seeker's effort does not decide it. Rāmānuja quotes this Kaṭha line for grace in the Śrī Bhāṣya."],
 ["argument", "Yāmuna, Stotraratna 22", "na dharmaniṣṭho 'smi na cātmavedī na bhaktimān", "'I am not firm in dharma, I do not know the self, I have no devotion …'", "The devotee's confession of unworthiness before a personal God is the form of Vasiṣṭha's hymn to Varuṇa."]],
sikh: [
 ["words", "Japjī, opening (Guru Granth Sāhib p. 1)", "ik oaṅkār sat nām", "'One Oaṅkār, whose Name is Truth.'", "Meditation on the Name is taught as a practice in the Chāndogya, and the syllable Oṁ opens the Sikh creed."],
 ["image", "Guru Nānak, Mārū Solhe (Guru Granth Sāhib p. 1035)", "arbad narbad dhundhūkārā", "'For countless ages there was only darkness: no earth, no sky, only the infinite Will.'", "Nānak's hymn of the time before creation runs through the same negations as the Nāsadīya: no earth, no sky, no day or night, the One alone."]],

jain: [
 ["argument", "Tattvārtha Sūtra 8.2", "sakaṣāyatvāj jīvaḥ karmaṇo yogyān pudgalān ādatte sa bandhaḥ", "'Because of passion the soul takes in matter fit to become karma. That is bondage.'", "In the hymn, what one has done is a store that waits to be rejoined. The Jain sūtra makes the store literal matter. Only a partial shadow. The hymn's store is merit kept in heaven. The sūtra's is a substance stuck to the soul."],
 ["argument", "Ācārāṅga Sūtra 1.1.5", "", "Plants, like us, are born, grow, are hurt when cut, and die.", "Uddālaka uses jīva for the life that pervades a tree and leaves a dying branch. That plants are ensouled is the first premise of Jain ethics."],
 ["argument", "Ācārāṅga Sūtra 1.5.5", "tumaṃ si nāma sa cceva jaṃ haṃtavvaṃ ti mannasi", "'You are that which you intend to kill.'", "Bhṛgu sees the eater eaten. The Jain line draws the conclusion the Brāhmaṇa stops short of: do not harm at all."],
 ["words", "Tattvārtha Sūtra 9.3", "tapasā nirjarā ca", "'By austerity, the wearing away [of karma] also.'", "Tapas as the power that carries one beyond the world is Ṛgvedic. Jainism gives it a mechanism."],
 ["analogy", "Tattvārtha Sūtra 1.6", "pramāṇanayair adhigamaḥ", "'Knowledge comes through the means of knowing and through standpoints.'", "The hymn says the one real is spoken of in many ways. The Jain doctrine of standpoints makes a logic of that. It is a resemblance. The Jains do not cite the hymn."]],
digambara: [["named", "Bhāgavata Purāṇa 5.3.20; Jinasena, Ādipurāṇa", "vātaraśanānāṃ śramaṇānām ṛṣīṇām", "'… of the wind-girdled śramaṇa sages'", "Later tradition, Jain and Purāṇic, identifies Ṛṣabha's naked ascetics with the hymn's 'wind-girdled' munis by that word."]],
thera: [
 ["argument", "Anattalakkhaṇa Sutta, SN 22.59", "netaṃ mama, nesohamasmi, na meso attā", "'This is not mine, this I am not, this is not my self.'", "Yājñavalkya reaches the self by denying it of everything. The Buddha runs the same denial through body, feeling, perception, formations and consciousness, and affirms nothing behind them. The method is the same. Yājñavalkya ends at the self. The Buddha ends with nothing affirmed."],
 ["argument", "Dhammacakkappavattana Sutta, SN 56.11", "yāyaṃ taṇhā ponobbhavikā", "'It is this craving, which leads to renewed existence.'", "Desire as what makes a person and binds him to return, and the ending of desire as release: the second and third noble truths state what BU 4.4.5–7 states."],
 ["argument", "Nidāna Saṃyutta, SN 12.1", "avijjāpaccayā, bhikkhave, saṅkhārā …", "'With ignorance as condition, formations …'", "The hymn gives creation as a sequence in which desire arises and becomes the seed of mind, with no creator named. Dependent arising is such a sequence, turned from cosmos to person."],
 ["words", "Sāmaññaphala Sutta, DN 2", "agārasmā anagāriyaṃ pabbajati", "'He goes forth from home into homelessness.'", "The Upaniṣad's renouncers 'bhikṣācaryaṃ caranti'. The Buddhist monk is called bhikkhu, from the same word."],
 ["image", "Sutta Nipāta 5.7 (Upasīva)", "accī yathā vātavegena khittā atthaṃ paleti", "'As a flame blown out by the wind goes to rest and cannot be reckoned …'", "The same picture for the same thing. The Śvetāśvatara is usually dated after the Buddha, so I claim a shared image here and no more."]],
pudgala: [["argument", "Kathāvatthu 1.1; Bhārahāra Sutta, SN 22.22", "puggalo upalabbhati", "'The person is found [as a real and ultimate fact].'", "Ārtabhāga asks where the person is once every part has dispersed. The Personalists ask the same of the five aggregates and answer: there is a bearer of the burden."]],
mahasan: [["analogy", "Mahāvastu", "", "The Buddhas are beyond the world; their ordinary life is a show for the world's sake.", "A being mostly hidden, with only a fraction manifest. A resemblance only."]],
sarva: [null], sautr: [null],
madhy: [
 ["argument", "Mūlamadhyamakakārikā 15.10", "astīti śāśvatagrāho nāstīty ucchedadarśanam", "'\"It is\" is grasping at permanence; \"it is not\" is the view of annihilation.'", "The hymn opens by refusing both 'being' and 'non-being'. Nāgārjuna's middle is defined by the same double refusal."],
 ["argument", "Mūlamadhyamakakārikā 24.8", "dve satye samupāśritya buddhānāṃ dharmadeśanā", "'The Buddhas teach the Dharma relying on two truths.'", "Two tiers of knowing, a conventional and an ultimate. The Muṇḍaka is usually dated after the Buddha, so priority is open."]],
yogacara: [["image", "Vasubandhu, Viṃśatikā 1–3", "vijñaptimātram evedam", "'All this is nothing but representation', as in a dream.", "Vasubandhu's first proof is the dream, where things appear with no object. Yājñavalkya's dreamer who 'creates chariots and roads' is that example."]],
pramana: [["words", "Dignāga, Pramāṇasamuccaya 1.2", "pratyakṣam anumānaṃ ca pramāṇe", "'Perception and inference are the two means of knowledge.'", "Faint: the two terms are in the Āraṇyaka's list, but the theory is not."]],
vajra: [
 ["rite", "Mahāvairocana Sūtra, chapter on homa", "", "Outer homa is the fire offering; inner homa burns the passions. The chapter lists the Vedic fires by name.", "The rite is kept, with ladle, hearth and offerings, and the text gives its own Vedic lineage before reinterpreting it."],
 ["rite", "Kāraṇḍavyūha Sūtra", "oṃ maṇi padme hūṃ", "The six-syllable mantra.", "A spoken formula with power of its own, opening with Oṁ: the Atharvan premise, kept whole."],
 ["argument", "Sādhana liturgy", "svabhāvaśuddho 'ham", "'I am pure by nature', said before arising as the deity.", "The practitioner becomes what he knows himself to be. The Upaniṣad says the same of one who knows 'I am Brahman'."]],
renjian: [null], navayana: [null],

carvaka: [
 ["argument", "Reported by Bhagavatpāda, Brahma Sūtra Bhāṣya 1.1.1", "dehamātraṃ caitanyaviśiṣṭam ātmeti prākṛtā janā laukāyatikāś ca pratipannāḥ", "'Ordinary people and the Lokāyatikas hold that the self is just the body qualified by consciousness.'", "The Upaniṣad records this position, puts it in Virocana's mouth, and names it. The view was known and rejected inside the Veda before it was a school."],
 ["argument", "Reported by Bhagavatpāda, Brahma Sūtra Bhāṣya 3.3.53", "tebhyaś caitanyaṃ madaśaktivad vijñānam", "'Consciousness comes from the elements, like the power to intoxicate.'", "Uddālaka says mind is made of food and proves it by starving the mind of his son. The materialist keeps the premise and drops the self."],
 ["argument", "Verse quoted in Sarvadarśanasaṃgraha", "bhasmībhūtasya dehasya punarāgamanaṃ kutaḥ", "'Once the body is ash, how could it come back?'", "Naciketas says people dispute whether the dead exist. The Kaṭha is usually dated after the Buddha. It shows the doubt was a known position. It does not show when the doubt began."]],
ajivika: [
 ["words", "Makkhali Gosāla in DN 2", "niyatisaṅgatibhāvapariṇatā", "'[Beings are] changed by fate, chance and nature.'", "The word niyati appears in the Upaniṣad's list of rival causes. The Śvetāśvatara is late. It shows the view being answered and says nothing of where the view began."],
 ["argument", "Makkhali Gosāla in DN 2", "seyyathāpi nāma suttaguḷe khitte nibbeṭhiyamānameva paleti", "'As a ball of string, thrown, runs out just as far as it unwinds …'", "Everything unrolls in its own time, whatever one does. The Atharvan hymns to Time make Time the driver of all."]],
ajnana: [
 ["argument", "Sañjaya Belaṭṭhiputta in DN 2", "evantipi me no, tathātipi me no, aññathātipi me no", "'I do not say it is so; I do not say it is thus; I do not say it is otherwise.'", "The hymn ends its account of creation by doubting that anyone, even the highest overseer, knows. Sañjaya makes a rule of that doubt."],
 ["argument", "Sañjaya Belaṭṭhiputta in DN 2", "", "He declines every one of the four alternatives.", "The Kena says it is not understood by those who claim to understand. Only a partial shadow. The Kena doubts in order to point beyond. Sañjaya stops at the doubt."]],
sufi: [null], ratio: [null], modac: [null]
};

// Source texts online. Only links the genealogy project has already checked, plus SuttaCentral's stable sutta addresses.
const SRC = [
 [/^RV /, "GRETIL, Ṛgveda (Aufrecht)", "https://gretil.sub.uni-goettingen.de/gretil/corpustei/transformations/html/sa_Rgveda-edAufrecht.htm"],
 [/^AV /, "GRETIL, Atharvaveda (Śaunaka)", "https://gretil.sub.uni-goettingen.de/gretil/1_sanskr/1_veda/1_sam/avs___u.htm"],
 [/^BU 3\./, "GRETIL, Bṛhadāraṇyaka 3", "https://gretil.sub.uni-goettingen.de/gretil/1_sanskr/1_veda/4_upa/brupsb3u.htm"],
 [/^BU 4\./, "GRETIL, Bṛhadāraṇyaka 4", "https://gretil.sub.uni-goettingen.de/gretil/1_sanskr/1_veda/4_upa/brupsb4u.htm"],
 [/SN 22\.59/, "SuttaCentral", "https://suttacentral.net/sn22.59"],
 [/SN 56\.11/, "SuttaCentral", "https://suttacentral.net/sn56.11"],
 [/SN 12\.1/, "SuttaCentral", "https://suttacentral.net/sn12.1"],
 [/SN 22\.22/, "SuttaCentral", "https://suttacentral.net/sn22.22"],
 [/DN 2/, "SuttaCentral", "https://suttacentral.net/dn2"],
 [/Sutta Nipāta 5\.7/, "SuttaCentral", "https://suttacentral.net/snp5.7"],
 [/Tattvārtha Sūtra 8/, "Indike / SARIT", "https://indike.org/pramana/in.jaina.anuyoga.phil.tattva.tattvartha.tattvarthasutra.8"]
];
const IN_DB = ["BU 3.2.13", "Tattvārtha Sūtra 8.2"];
