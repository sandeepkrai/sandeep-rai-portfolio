import type { Subject } from './curriculum'

type Item = [prompt: string, choices: [string, string, string, string], answer: number, explanation: string]

// Keep IDs stable for saved mistakes: append questions within each section.
const bank: Record<Subject, Item[]> = {
  hindi: [
    ['“पावक” किसका पर्यायवाची है?', ['जल', 'अग्नि', 'वायु', 'आकाश'], 1, 'पावक, अनल और वह्नि अग्नि के पर्यायवाची हैं।'],
    ['“कृतज्ञ” का विलोम शब्द क्या है?', ['कृतार्थ', 'अकृत', 'कृतघ्न', 'अनभिज्ञ'], 2, 'कृतज्ञ उपकार मानता है, कृतघ्न उपकार नहीं मानता।'],
    ['“महोत्सव” में कौन-सी सन्धि है?', ['गुण', 'वृद्धि', 'यण', 'व्यंजन'], 0, 'महा + उत्सव में आ और उ मिलकर ओ बनते हैं। यह गुण सन्धि है।'],
    ['“माता-पिता” में कौन-सा समास है?', ['द्विगु', 'कर्मधारय', 'तत्पुरुष', 'द्वन्द्व'], 3, 'माता और पिता दोनों पद प्रधान हैं। इनके बीच “और” का लोप हुआ है।'],
    ['शुद्ध वाक्य चुनिए।', ['आप कहाँ जा रहे हो?', 'आप कहाँ जा रहे हैं?', 'आप कहाँ जाता है?', 'आप कहाँ जाते हो?'], 1, 'मानक हिन्दी में आदरसूचक “आप” के साथ “हैं” का प्रयोग होता है।'],
    ['“बच्चे धीरे-धीरे चले।” में “धीरे-धीरे” क्या है?', ['संज्ञा', 'विशेषण', 'क्रिया-विशेषण', 'सर्वनाम'], 2, 'यह “चले” क्रिया की रीति बता रहा है।'],
    ['“दाँत” का तत्सम रूप क्या है?', ['दन्त', 'दंश', 'दन्ती', 'दाढ़'], 0, 'दन्त संस्कृत का मूल रूप है, दाँत उसका तद्भव रूप है।'],
    ['“दाल न गलना” का अर्थ क्या है?', ['भोजन न मिलना', 'देर करना', 'चुप रहना', 'युक्ति सफल न होना'], 3, 'मुहावरे का अर्थ है कि किसी की चाल या कोशिश काम न आई।'],
    ['जो कम बोलता हो, उसे क्या कहते हैं?', ['वाचाल', 'मितभाषी', 'बहुभाषी', 'मूक'], 1, 'मित का अर्थ सीमित है। मितभाषी बहुत कम या नपा-तुला बोलता है।'],
    ['“असफलता” में प्रत्यय क्या है?', ['अ', 'फल', 'ता', 'सफल'], 2, 'अ + सफल + ता में “अ” उपसर्ग और “ता” भाववाचक संज्ञा बनाने वाला प्रत्यय है।'],
    ['“गोदान” के रचनाकार कौन हैं?', ['प्रेमचंद', 'जयशंकर प्रसाद', 'रामधारी सिंह दिनकर', 'मैथिलीशरण गुप्त'], 0, 'गोदान प्रेमचंद का उपन्यास है। होरी इसका प्रमुख पात्र है।'],
    ['“उसका मुख चाँद के समान है।” में कौन-सा अलंकार है?', ['अनुप्रास', 'रूपक', 'यमक', 'उपमा'], 3, '“के समान” से मुख की तुलना चाँद से की गई है।'],
  ],
  law: [
    ['Which Article guarantees equality before the law in India?', ['Article 12', 'Article 19', 'Article 14', 'Article 32'], 2, 'Article 14 provides equality before the law and equal protection of the laws. Article 32 concerns remedies.'],
    ['Fundamental Duties appear in which part of the Constitution?', ['Part III', 'Part IVA', 'Part IV', 'Part V'], 1, 'Part IVA contains Article 51A. Part IV deals with Directive Principles of State Policy.'],
    ['Which 2023 law principally governs criminal procedure in India?', ['BNS', 'Bharatiya Sakshya Adhiniyam', 'RTI Act', 'BNSS'], 3, 'The Bharatiya Nagarik Suraksha Sanhita covers procedure. The BNS defines offences and punishments.'],
    ['Which BNSS section deals with information in cognizable cases?', ['173', '144', '21', '302'], 0, 'BNSS section 173 covers information in cognizable cases. Check the current text, not old CrPC numbering.'],
    ['Under section 2 of POCSO, a child is a person below what age?', ['14 years', '16 years', '18 years', '21 years'], 2, 'Section 2(1)(d) of the 2012 Act defines a child as any person below 18 years.'],
    ['Which constitutional body supervises elections to the Lok Sabha?', ['UPSC', 'Election Commission of India', 'Finance Commission', 'State Election Commission'], 1, 'Article 324 gives this responsibility to the Election Commission of India. State commissions oversee local elections.'],
    ['In the Seventh Schedule, “Police” is an entry in which list?', ['State List', 'Union List', 'Concurrent List', 'Residuary powers'], 0, 'Police is State List entry 2, subject to Union List entry 2A.'],
    ['Which amendment gave constitutional status to Panchayats?', ['42nd', '44th', '74th', '73rd'], 3, 'The 73rd Amendment added Part IX on Panchayats. The 74th concerns municipalities.'],
    ['Lucknow lies on the banks of which river?', ['Yamuna', 'Gomti', 'Betwa', 'Rapti'], 1, 'The Gomti passes through Lucknow and eventually joins the Ganga.'],
    ['The uprising of 10 May 1857 began in which city?', ['Kanpur', 'Jhansi', 'Meerut', 'Bareilly'], 2, 'The sepoys in Meerut rose on 10 May before moving towards Delhi.'],
    ['Which vitamin is produced in skin exposed to UVB light?', ['Vitamin B12', 'Vitamin C', 'Vitamin K', 'Vitamin D'], 3, 'UVB initiates the production of vitamin D3 from a precursor in the skin.'],
    ['Which gas makes up the largest share of dry air by volume?', ['Nitrogen', 'Oxygen', 'Carbon dioxide', 'Argon'], 0, 'Dry air is approximately 78% nitrogen and 21% oxygen by volume.'],
  ],
  maths: [
    ['What is the LCM of 18 and 24?', ['48', '72', '96', '144'], 1, 'HCF = 6. The LCM is 18 × 24 ÷ 6 = 72.'],
    ['What is 5/8 expressed as a percentage?', ['58%', '60%', '65%', '62.5%'], 3, '5 ÷ 8 = 0.625. Multiply by 100 to express it as 62.5%.'],
    ['A sum of ₹840 is split in the ratio 3:4. What is the smaller share?', ['₹360', '₹420', '₹280', '₹480'], 0, 'There are seven parts of ₹120 each. The smaller share is 3 × ₹120.'],
    ['The average of five scores is 32. Removing one score leaves an average of 30. What was removed?', ['30', '34', '40', '42'], 2, 'Original total = 5 × 32 = 160. Remaining total = 4 × 30 = 120. The difference is 40.'],
    ['A price rises by 25% and then falls by 20%. What is the net change?', ['5% rise', 'No change', '5% fall', '10% rise'], 1, 'Use a base of 100. It rises to 125, then loses 25, returning to 100.'],
    ['An item costs ₹800 and sells for ₹920. What is the profit percentage?', ['12%', '13%', '15%', '20%'], 2, 'Profit is ₹120. Divide by the cost price of ₹800 and multiply by 100.'],
    ['What is the simple interest on ₹6,000 at 8% per year for 18 months?', ['₹720', '₹480', '₹960', '₹840'], 0, '18 months = 1.5 years. Interest = 6,000 × 0.08 × 1.5.'],
    ['₹2,000 earns 10% a year, compounded annually. What is the interest after two years?', ['₹400', '₹440', '₹220', '₹420'], 3, 'The amount is 2,000 × 1.1² = ₹2,420. Subtract ₹2,000 to find interest.'],
    ['A and B finish a job alone in 12 and 18 days respectively. How long together?', ['6 days', '7.2 days', '9 days', '15 days'], 1, 'Daily rates add to 3/36 + 2/36 = 5/36. One job takes 36/5 days.'],
    ['A train at 54 km/h passes a pole in 12 seconds. How long is the train?', ['120 m', '150 m', '216 m', '180 m'], 3, '54 × 5/18 = 15 m/s. At a fixed pole the train covers its own length, 15 × 12 m.'],
    ['A square’s side increases by 10%. By how much does its area increase?', ['10%', '20%', '21%', '11%'], 2, 'Area changes by a factor of 1.1² = 1.21, a gain of 21%.'],
    ['A district records 450 applications in June and 540 in July. What is the percentage rise?', ['20%', '16.67%', '18%', '25%'], 0, 'The increase of 90 is measured against the June base: 90/450 = 0.2.'],
  ],
  reasoning: [
    ['Find the next number: 4, 9, 16, 25, 36, …', ['42', '45', '49', '54'], 2, 'These are consecutive squares from 2² to 6². The next term is 7².'],
    ['Choose the next term: 2, 6, 12, 20, 30, …', ['42', '36', '40', '44'], 0, 'The differences increase by two: 4, 6, 8, 10, then 12.'],
    ['If each letter shifts forward two places, how is LUCK written?', ['NWDM', 'MVDL', 'NVEK', 'NWEM'], 3, 'L → N, U → W, C → E and K → M.'],
    ['With A paired with Z, B with Y and so on, which letter pairs with H?', ['R', 'S', 'T', 'U'], 1, 'Opposite positions sum to 27. H is 8th, so its partner is 19th: S.'],
    ['A walker goes 6 km east, then 8 km north. What is the straight-line distance from the start?', ['10 km', '14 km', '12 km', '7 km'], 0, 'The legs are perpendicular. The hypotenuse is √(36 + 64) = 10 km.'],
    ['Mira is the sister of Ravi’s father. How is Mira related to Ravi?', ['Mother', 'Cousin', 'Paternal aunt', 'Maternal aunt'], 2, 'Start at Ravi, move up to his father, then across to his father’s sister.'],
    ['All poets are readers. Some poets are teachers. What must follow?', ['All teachers are poets', 'Some teachers are readers', 'No readers teach', 'All readers teach'], 1, 'The poets who teach must also be readers. No statement about every teacher follows.'],
    ['Of 60 students, 35 like tea, 30 like coffee and 12 like both. How many like neither?', ['5', '12', '17', '7'], 3, '35 + 30 − 12 = 53 like at least one. The remaining 7 like neither.'],
    ['Asha is 13th from the left and 18th from the right. How many people are in the row?', ['29', '31', '30', '32'], 2, 'Add the positions and subtract one because Asha was counted twice.'],
    ['What is the smaller angle between clock hands at 3:30?', ['75°', '90°', '60°', '105°'], 0, 'The minute hand is at 180°. The hour hand is at 90° + 15° = 105°. The gap is 75°.'],
    ['Which is the odd one out by number of dimensions?', ['Triangle', 'Square', 'Pentagon', 'Cube'], 3, 'A cube is a three-dimensional solid, while the others are plane figures.'],
    ['If the library opens, the flag is raised. The flag is raised. What can be concluded about opening?', ['It opened', 'It cannot be determined', 'It stayed closed', 'It closed early'], 1, 'The rule says opening implies a raised flag, not the reverse. There may be other reasons for raising it.'],
  ],
}

export const questions = Object.entries(bank).flatMap(([subject, items]) =>
  items.map(([prompt, choices, answer, explanation], index) => ({
    id: `${subject}-${index}`, subject, prompt, choices, answer, explanation,
  })),
)
export type Question = (typeof questions)[number]
