export const links = {
  notice: 'https://uppbpb.gov.in/FilesUploaded/Notice/1-%20Application%20Form%20Vigyapti%20Dated-04.12.20261e36f29e-6d40-44e1-afef-f0d3ddc6d69f.pdf',
  board: 'https://uppbpb.gov.in/Home/Notice',
  result: 'https://uppbpb.gov.in/FilesUploaded/Notice/14-07-2026%20UPSI2025%20VIGYPTI944a5675-a3d4-4ac6-a52f-f476f72e81c1.pdf',
  paper: 'https://examabhyas.in/exam/up-police-si/previous-year-paper/',
  news: 'https://newsonair.gov.in/',
  up: 'https://up.gov.in/en',
  evidence: 'https://www.mdpi.com/2076-328X/15/6/771',
}

export const reading = [
  ['UPPRPB syllabus', 'Official · Appendix 1, pp. 28–29', `${links.notice}#page=28`],
  ['Previous paper', 'ExamAbhyas · Unofficial, March 2026', links.paper],
  ['India Code', 'Read the Constitution, BNS and BNSS', 'https://indiacode.gov.in/'],
  ['NCERT textbooks', 'Hindi, maths and social science', 'https://ncert.nic.in/textbook.php'],
  ['News on AIR', 'Daily national and world news', links.news],
  ['Uttar Pradesh', 'State government · Districts and schemes', links.up],
]

export type Note = [title: string, concept: string, exercise: string]
export type Subject = 'hindi' | 'law' | 'maths' | 'reasoning'

export const subjects: { id: Subject; name: string; title: string; notes: Note[] }[] = [
  {
    id: 'hindi', name: 'General Hindi', title: 'सामान्य हिन्दी',
    notes: [
      ['पर्यायवाची और विलोम', 'नीर, जल और वारि पर्यायवाची हैं। “उत्कर्ष” का विलोम “अपकर्ष” है। अर्थ के साथ शब्द का प्रयोग भी याद रखें।', 'आकाश, कमल और अग्नि के तीन-तीन पर्याय लिखें। उन्नति, स्थायी और कृत्रिम के विलोम बिना देखे लिखें।'],
      ['सन्धि, समास और शब्द रचना', 'सन्धि में वर्ण बदलते हैं: विद्या + आलय = विद्यालय। समास में पद जुड़ते हैं: राजपुत्र = राजा का पुत्र (तत्पुरुष)। उपसर्ग पहले और प्रत्यय बाद में जुड़ते हैं।', 'महोत्सव, नीलकमल, माता-पिता और यथाशक्ति को अलग करें। हर शब्द के लिए सन्धि या समास का भेद बताएँ।'],
      ['वाक्य शुद्धि और व्याकरण', 'पहले कर्ता, कर्म और क्रिया खोजें, फिर लिंग, वचन, कारक और काल मिलाएँ। “सीमा ने कहानी पढ़ी” में क्रिया “कहानी” के अनुसार है।', 'दस वाक्यों में सर्वनाम, विशेषण और अव्यय पहचानें। पाँच वाक्यों का वाच्य बदलें और विराम चिह्न जाँचें।'],
      ['तत्सम, तद्भव और मुहावरे', 'अग्नि से आग और दन्त से दाँत बने हैं। “आँखों का तारा” का अर्थ बहुत प्रिय व्यक्ति है। लोकोक्ति स्वतंत्र कथन होती है, जैसे “जहाँ चाह वहाँ राह”।', 'पाँच तत्सम-तद्भव जोड़े लिखें। तीन मुहावरों का वाक्य में प्रयोग करें और “कल” के अलग-अलग अर्थ लिखें।'],
      ['अपठित बोध और शब्द चयन', 'पहले प्रश्न पढ़ें। फिर अनुच्छेद में मुख्य विचार, कारण और निष्कर्ष चिन्हित करें। उत्तर में वही अर्थ चुनें जो पाठ से सिद्ध हो।', 'एक समाचार को 60 शब्दों में लिखें। पाँच प्रश्न बनाएँ। अगली बार मूल पाठ देखे बिना उत्तर दें।'],
      ['साहित्य, रस और अलंकार', 'उपमा में “सा” या “जैसे” से तुलना होती है; रूपक में सीधा आरोप होता है। वीर रस का स्थायी भाव उत्साह है। दोहे के चरणों में क्रमशः 13 और 11 मात्राएँ होती हैं।', 'कवि, रचना और पुरस्कार की तालिका बनाएँ। कबीर, तुलसीदास, महादेवी वर्मा और प्रेमचंद से शुरू करें। भारतीय भाषाओं की सूची भी दोहराएँ।'],
    ],
  },
  {
    id: 'law', name: 'Law & GK', title: 'Basic law, Constitution & general knowledge',
    notes: [
      ['Fundamental rights & duties', 'Part III covers rights, Part IV directive principles and Part IVA duties. Link equality to Article 14, life and personal liberty to 21, and constitutional remedies to 32.', 'Draw three columns from memory. Add five examples to each, then compare with the Constitution on India Code.'],
      ['BNS & BNSS essentials', 'The Bharatiya Nyaya Sanhita defines offences and punishments. The Bharatiya Nagarik Suraksha Sanhita governs criminal procedure. For information about cognizable offences, start with BNSS section 173.', 'Read the current bare Acts. Pair three offences with their ingredients, then trace the procedural steps separately. Check dates before using older IPC or CrPC questions.'],
      ['Rights, safety & special laws', 'Organise special laws by protected interest: POCSO for children, the SC/ST Prevention of Atrocities Act for protected communities, and RTI for access to public records. A POCSO child is under 18.', 'Build an Act–purpose–authority grid. Add protections for women, human rights, traffic, wildlife, environment, corruption, IT, national security and revenue laws.'],
      ['Government & elections', 'Separate the lawmaker, executive and court. The Seventh Schedule divides legislative subjects across Union, State and Concurrent lists. Police and public order are State List subjects.', 'Sketch a bill’s passage. Compare Parliament with the state legislature, and the Election Commission with a State Election Commission. Add local government, services and landmark cases.'],
      ['UP history & geography', 'Anchor revision on a blank map. Mark the Gomti at Lucknow, the Ganga and Yamuna at Prayagraj, and Meerut for the 1857 uprising. Tie districts to industries, crops and festivals.', 'Place ten districts and five rivers from memory. Add freedom movement events, revenue and police administration, education, neighbouring states and trade routes.'],
      ['Science, economy & current affairs', 'A good news note answers who, what, where, when and why. Separate a budget allocation from actual spending, and GDP growth from a change in the price level.', 'Read one state and one national release. Create five dated questions. Rotate health, agriculture, FDI, environment, geography, computer basics and world affairs.'],
    ],
  },
  {
    id: 'maths', name: 'Numerical ability', title: 'Numerical & mental ability',
    notes: [
      ['Number systems & fractions', 'Reduce before multiplying: 18/24 = 3/4 = 0.75. For two positive integers, their product equals HCF × LCM. For 12 and 18, that is 6 × 36.', 'Convert 1/8, 3/5, 7/20 and 5/16 to decimals and percentages. Practise ten simplifications using the order of operations.'],
      ['Ratio, averages & partnership', 'For a 3:5 split, divide the total by eight and multiply by each share. Weight partnership shares by capital × time. For averages, rebuild the total first.', 'Divide 960 in the ratio 3:5. Then change the second partner’s investment period from 12 to 6 months and split the same profit again.'],
      ['Percentage, profit & discount', 'A 20% rise followed by a 20% fall gives 1.2 × 0.8 = 0.96 of the original. Profit uses cost price as base; discount uses marked price.', 'Start at ₹800 cost, mark up 25%, then discount 10%. Find the selling price and profit percentage. Repeat with new values.'],
      ['Simple & compound interest', 'Simple interest = P × r × t / 100 for r percent per year. Annual compounding uses amount = P(1 + r/100)ᵗ. Subtract the principal to get interest.', 'Compare both methods for ₹5,000 at 10% for two years. Explain why the ₹50 difference comes from interest on interest.'],
      ['Time, work & distance', 'For jobs taking 6 and 12 days, the combined daily rate is 1/6 + 1/12 = 1/4. For travel use distance = speed × time. Multiply km/h by 5/18 for m/s.', 'Find the time for two workers taking 12 and 18 days alone. Then convert 54 km/h to m/s and time a 300 m journey.'],
      ['Mensuration, tables & graphs', 'Lengths scale linearly, areas by the square and volumes by the cube. In a graph, first check units and the baseline. A rise from 40 to 50 is 25%, not 10%.', 'Sketch a cylinder and write its volume and total surface area. Build a five-row table and test totals, ratios, averages and percentage changes.'],
    ],
  },
  {
    id: 'reasoning', name: 'Reasoning', title: 'Mental aptitude, IQ & reasoning',
    notes: [
      ['Series & analogies', 'Check differences, ratios and alternating terms before trying a complex rule. In 3, 6, 11, 18 the gaps are 3, 5, 7, so the next term is 27.', 'Solve five number and five letter series. For each analogy, say the relationship in words before reading the choices.'],
      ['Alphabet & coding', 'Write A = 1 through Z = 26. Opposite letters sum to 27. A fixed +2 shift turns MAP into OCR. Check the same rule against every letter.', 'Encode five words using shifts and reversals. Test word formation by crossing out used letters, including duplicates.'],
      ['Direction & relationships', 'Plot north as positive y and east as positive x. Cancel opposite movements. For family trees, draw generations on separate lines and never infer an unstated gender.', 'Sketch five routes with turns. For five relations, translate each phrase from the named person outward before checking the options.'],
      ['Venn diagrams & logic', 'Draw “all” as containment and “some” as an actual overlap. All A are B and some B are C does not establish that any A are C.', 'Use small circles to disprove three invalid conclusions. Separate a necessary inference from a merely possible statement.'],
      ['Order, clocks & spatial reasoning', 'In a single row with distinct ranks, total = position from left + position from right − 1. A clock’s minute hand moves 6° per minute; its hour hand moves 0.5°.', 'Make two seating diagrams. Practise reflected letters, rotations, calendar offsets and finding the smaller angle at 3:30.'],
      ['Observation & judgement', 'Separate observed facts from assumptions. Test whether an argument supports the exact claim, not just the topic. For decisions, compare the evidence, urgency and stated constraints.', 'Read a short report, cover it, and reconstruct its sequence. Classify each conclusion as supported, contradicted or unknown.'],
    ],
  },
]
