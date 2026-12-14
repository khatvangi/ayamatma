// Citations checked against a source text on 2026-12-14.
// g = wording and verse number found in the GRETIL e-text of the work itself
// b = quoted, with this reference, in Bhagavatpāda's Brahma Sūtra Bhāṣya (GRETIL e-text)
// s = found in the SuttaCentral Pali root text
// d = in the vedic_concept_genealogy research database
const VSRC = {
  g: ["checked against the text", "Wording and verse number found in the GRETIL e-text of this work."],
  b: ["checked in Bhagavatpāda's citation", "Quoted with this reference in the Brahma Sūtra Bhāṣya of Bhagavatpāda (GRETIL e-text). The e-text of the work itself was not available to me."],
  s: ["checked against the Pali", "Found in the SuttaCentral root text of this sutta."],
  d: ["checked in database", "Checked against a source edition in the research database."]
};
const VER = [
 // Vedic side
 ["RV 1.164","g"],["RV 10.13.1","g"],["RV 10.121","g"],["RV 10.71.2","g"],["RV 10.136","g"],["RV 7.86","g"],["RV 10.129","g"],["RV 10.14.8","g"],
 ["RV 10.154.2","g"],["RV 10.90","g"],["RV 1.11.4","g"],["RV 10.16.3","g"],["RV 1.22.18","g"],["RV 5.81.1","g"],["RV 7.59.12","g"],["RV 6.47.18","g"],
 ["RV 10.190.1","g"],["RV 4.23.9","g"],
 ["AV 12.1.12","g"],["AV 11.4","g"],["AV 11.5","g"],["AV 19.53","g"],["AV 15","g"],["AV 10.8.43","g"],
 ["ŚB 6.1.3.8","g"],["ŚB 2.3.1","g"],["ŚB 1.1.1.12","g"],["ŚB 10.5.1.4","g"],
 ["BU 4.4.19","g"],["BU 3.7.3","g"],["BU 4.3.22","g"],["BU 3.6.1","g"],["BU 1.4.3","g"],["BU 4.4.5","g"],["BU 4.4.7","g"],["BU 3.2.13","g"],["BU 4.3.10","g"],
 ["BU 1.4.10","g"],["BU 1.4.14","g"],["BU 1.3.28","g"],["BU 4.4.3","g"],["BU 2.4.12","g"],
 ["BU 2.1.20","b"],["BU 3.9.26","b"],["BU 3.5.1","b"],["BU 2.4.5","b"],
 ["ChU 3.16.1","g"],["ChU 3.17.4","g"],["ChU 3.14.1","b"],["ChU 6.2.2","b"],["ChU 6.5.4","b"],["ChU 6.8.7","b"],["ChU 5.10.7","b"],["ChU 1.1.1","b"],
 ["TU 2.1.1","g"],["TU 2.7","b"],["TU 3.2","b"],["Īśā 2","g"],["Kena 2.3","b"],["MuU 1.1.4","b"],
 ["Kaṭha 2.23","g"],["Kaṭha 1.20","g"],["Kaṭha 6.11","g"],["Kaṭha 3.7","g"],["Kaṭha Up. 3.10","g"],
 ["Śvet. 2.5","g"],["Śvet. 1.8","g"],["Śvet. 6.19","g"],["Śvet. 1.2","g"],["Śvet. 4.10","g"],["Śvet. 2.8","g"],
 // School side
 ["Brahma Sūtra 1.1.2","g"],["Brahma Sūtra 2.3.43","g"],["Brahma Sūtra 2.1.14","g"],["Brahma Sūtra Bhāṣya 1.1.1","g"],["Brahma Sūtra Bhāṣya 3.3.53","g"],
 ["Sāṃkhya Kārikā","g"],["Yoga Sūtra","g"],["Nyāya Sūtra 1.2.1","g"],["Nyāya Sūtra 1.1.3","g"],["Vaiśeṣika Sūtra 1.1.5","g"],["Vaiśeṣika Sūtra 4.1.1","b"],
 ["Pāśupata Sūtra 1.1","g"],["Mahābhāṣya, Paspaśāhnika","g"],["Pratyabhijñāhṛdayam","g"],["Bhagavad Gītā 18.66","g"],["Stotraratna 22","g"],
 ["Mūlamadhyamakakārikā","g"],["Viṃśatikā","g"],["Kāraṇḍavyūha","g"],
 ["SN 22.59","s"],["SN 56.11","s"],["SN 12.1","s"],["DN 2","s"],["Sutta Nipāta 5.7","s"],
 ["Tattvārtha Sūtra 8.2","d"]
].map(([k,v])=>[new RegExp(k.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"(?![0-9])"),v]);
const verOf = loc => { const r = loc && VER.find(v => v[0].test(loc)); return r ? r[1] : null; };
