import { buildSeedEntry, type SeedTestEntry } from "./types";

const accCh1Topic1 = buildSeedEntry(
  {
    id: "acc12-c1-t1",
    slug: "class-12-accountancy-c1-partnership-deed-act-1932",
    title: "Partnership Basics: Nature, Deed & Partnership Act 1932",
    difficulty: "Beginner",
    durationMinutes: 20,
    description:
      "Topic-wise test covering Section 4 definition, essential features (mutual agency, max 50 partners), Partnership Deed contents, and rules when the deed is silent.",
    topics: [
      "Nature & Features of Partnership",
      "Maximum Limit of Partners",
      "Partnership Deed",
      "Indian Partnership Act 1932 (Silent Deed)",
      "Partner's Duties & Secret Profits",
    ],
    tags: ["Class 12", "Accountancy", "Chapter 1", "Partnership Act 1932", "Topic Test"],
  },
  [
    {
      text: "According to Section 4 of the Indian Partnership Act, 1932, partnership is the relation between persons who have agreed to share the profits of a business carried on by:",
      options: [
        "All partners only",
        "All or any of them acting for all",
        "A registered company",
        "A sleeping partner only",
      ],
      correct: "B",
      topic: "Nature & Features of Partnership",
      explanation:
        "Section 4 defines partnership as 'the relation between persons who have agreed to share the profits of a business carried on by all or any of them acting for all', establishing mutual agency.",
    },
    {
      text: "What is the maximum number of partners in a partnership firm as prescribed by the Central Government under Section 464 of the Companies Act, 2013?",
      options: ["20", "50", "100", "Unlimited"],
      correct: "B",
      topic: "Maximum Limit of Partners",
      explanation:
        "Section 464 of the Companies Act, 2013 empowers the Central Government to prescribe up to 100, and the Central Government has prescribed the maximum number of partners in a firm to be 50.",
    },
    {
      text: "Which feature is considered so essential to partnership that without it there can be NO partnership?",
      options: [
        "Written agreement",
        "Equal capital contribution",
        "Mutual agency",
        "Registration with Registrar of Firms",
      ],
      correct: "C",
      topic: "Nature & Features of Partnership",
      explanation:
        "Mutual agency means each partner is both principal and agent for all other partners. Without mutual agency, no partnership exists.",
    },
    {
      text: "Rohit and Sachin jointly purchase a plot of land without any intention of buying and selling land for profit. They are:",
      options: [
        "Partners in a firm",
        "Co-owners of property, not partners",
        "Active partners",
        "Nominal partners",
      ],
      correct: "B",
      topic: "Nature & Features of Partnership",
      explanation:
        "Mere co-ownership of a property does not amount to partnership unless there is an agreement to carry on a business and share profits.",
    },
    {
      text: "What is the nature of liability of partners for the acts of the firm?",
      options: [
        "Limited to their capital contribution",
        "Jointly and severally unlimited",
        "Limited to profit-sharing ratio",
        "Nil for sleeping partners",
      ],
      correct: "B",
      topic: "Nature & Features of Partnership",
      explanation:
        "Each partner is liable jointly with all other partners and also severally to third parties for all acts of the firm, and this liability is unlimited.",
    },
    {
      text: "In the absence of a Partnership Deed, how are profits and losses shared among partners?",
      options: [
        "In the ratio of their capitals",
        "Equally, irrespective of capital contribution",
        "According to time devoted",
        "In the ratio of loans given",
      ],
      correct: "B",
      topic: "Indian Partnership Act 1932 (Silent Deed)",
      explanation:
        "When the partnership deed is silent on profit-sharing ratio, profits and losses are shared equally by all partners.",
    },
    {
      text: "If the Partnership Deed is silent, what rate of interest is a partner entitled to on a loan advanced by him/her to the firm?",
      options: [
        "No interest",
        "6% per annum",
        "10% per annum",
        "12% per annum",
      ],
      correct: "B",
      topic: "Indian Partnership Act 1932 (Silent Deed)",
      explanation:
        "Under the Indian Partnership Act, 1932, a partner who advances a loan to the firm is entitled to interest @ 6% p.a. even if the deed is silent.",
    },
    {
      text: "Mohan and Shyam are partners without a deed, with capitals Rs. 20,000 and Rs. 50,000 respectively. Mohan is an active partner and claims Rs. 10,000 annual salary, while Shyam claims 6% p.a. interest on capital. Which claim is valid?",
      options: [
        "Both claims are valid",
        "Only Mohan's salary claim is valid",
        "Only Shyam's interest on capital claim is valid",
        "Neither claim is valid",
      ],
      correct: "D",
      topic: "Indian Partnership Act 1932 (Silent Deed)",
      explanation:
        "When the partnership deed is silent, no partner is entitled to salary/remuneration or interest on capital.",
    },
    {
      text: "If the Partnership Deed is silent, interest on partners' drawings is:",
      options: [
        "Charged @ 6% p.a.",
        "Charged @ 10% p.a.",
        "Not charged at all",
        "Charged @ 5% p.a.",
      ],
      correct: "C",
      topic: "Indian Partnership Act 1932 (Silent Deed)",
      explanation:
        "No interest is charged on drawings made by partners if there is no express mention in the Partnership Deed.",
    },
    {
      text: "Can a valid partnership be formed by an oral agreement?",
      options: [
        "No, a written deed is legally mandatory",
        "Yes, an oral agreement is equally valid, though a written deed is preferred to avoid disputes",
        "Only for charitable organisations",
        "Only if capital is below Rs. 50,000",
      ],
      correct: "B",
      topic: "Partnership Deed",
      explanation:
        "The Partnership Act does not require the agreement to be in writing; an oral agreement is equally valid.",
    },
    {
      text: "How can the clauses of a Partnership Deed be altered?",
      options: [
        "By majority vote of partners",
        "By the senior-most partner alone",
        "With the consent of all the partners",
        "Only by a court order",
      ],
      correct: "C",
      topic: "Partnership Deed",
      explanation:
        "Clauses of a Partnership Deed can be altered only with the consent of all the partners.",
    },
    {
      text: "If a partner carries on a business of the same nature as and competing with that of the firm without consent, he/she must:",
      options: [
        "Keep all profits personally",
        "Account for and pay to the firm all profit made in that competing business",
        "Retire immediately",
        "Pay 6% interest only",
      ],
      correct: "B",
      topic: "Partner's Duties & Secret Profits",
      explanation:
        "Subject to contract between partners, any profit earned from a competing business or using firm's property/connection must be accounted for and paid to the firm.",
    },
    {
      text: "If a group of persons join hands solely for a charitable activity without profit motive, is it a partnership?",
      options: [
        "Yes, if there are 2 or more persons",
        "No, sharing profits of a business is essential",
        "Yes, if registered",
        "Only if capital is contributed",
      ],
      correct: "B",
      topic: "Nature & Features of Partnership",
      explanation:
        "Sharing profits (and impliedly losses) of a legal business is essential; charitable activities do not constitute partnership.",
    },
    {
      text: "Interest on a partner's loan to the firm is treated as:",
      options: [
        "An appropriation of profit debited to P&L Appropriation A/c",
        "A charge against profit debited to Profit & Loss Account",
        "A deduction from partner's capital",
        "An asset in the Balance Sheet",
      ],
      correct: "B",
      topic: "Indian Partnership Act 1932 (Silent Deed)",
      explanation:
        "Interest on partner's loan (like manager's commission or rent payable to a partner) is a charge against profits and is debited to the Profit & Loss Account.",
    },
    {
      text: "If a partner earns a personal profit from using the firm's name or property, the Indian Partnership Act, 1932 requires that:",
      options: [
        "He/she may retain 50% of it",
        "He/she must account for the profit and pay it to the firm",
        "It is ignored in firm's books",
        "It is treated as his/her capital",
      ],
      correct: "B",
      topic: "Partner's Duties & Secret Profits",
      explanation:
        "A partner must account for and pay to the firm any personal profit derived from firm property, business connection, or firm name.",
    },
  ]
);

const accCh1Topic2 = buildSeedEntry(
  {
    id: "acc12-c1-t2",
    slug: "class-12-accountancy-c1-capitals-appropriation-ioc-iod",
    title: "Partnership Basics: Capital Methods, P&L Appropriation, IoC & IoD",
    difficulty: "Intermediate",
    durationMinutes: 25,
    description:
      "Topic-wise test covering Fixed vs Fluctuating Capital Accounts, P&L Appropriation Account, Interest on Capital (including insufficient profit), and Interest on Drawings.",
    topics: [
      "Fixed vs Fluctuating Capital Accounts",
      "P&L Appropriation Account",
      "Interest on Capital",
      "Interest on Drawings (Monthly & Quarterly)",
      "Product Method & Unspecified Dates",
    ],
    tags: ["Class 12", "Accountancy", "Chapter 1", "Interest on Capital", "Interest on Drawings"],
  },
  [
    {
      text: "Under the Fixed Capital Method, which account records drawings, interest on drawings, salary, and share of profit?",
      options: [
        "Partner's Capital Account",
        "Partner's Current Account",
        "Profit & Loss Account",
        "Revaluation Account",
      ],
      correct: "B",
      topic: "Fixed vs Fluctuating Capital Accounts",
      explanation:
        "Under the fixed capital method, only opening capital, additional capital, and permanent withdrawal of capital go to Capital A/c; all other adjustments go to Partner's Current A/c.",
    },
    {
      text: "In the absence of any instruction in the question, partners' capital accounts should be prepared using:",
      options: [
        "Fixed Capital Method",
        "Fluctuating Capital Method",
        "Current Account Method only",
        "Loan Account Method",
      ],
      correct: "B",
      topic: "Fixed vs Fluctuating Capital Accounts",
      explanation:
        "NCERT states that in the absence of any instruction, the capital account should be prepared by the fluctuating capital method.",
    },
    {
      text: "Under the Fixed Capital Method, the balance of Partner's Capital Account:",
      options: [
        "Can show either debit or credit balance",
        "Always shows a credit balance (unless permanent withdrawal exceeds capital)",
        "Fluctuates every year with profit",
        "Is never shown in the Balance Sheet",
      ],
      correct: "B",
      topic: "Fixed vs Fluctuating Capital Accounts",
      explanation:
        "Under fixed capital method, Capital Accounts always show a credit balance, whereas Current Accounts may show a debit or credit balance.",
    },
    {
      text: "If the firm incurs a net loss during the year (and interest/salary are appropriations, not charges), what is the treatment of Interest on Capital and Partner's Salary?",
      options: [
        "Allowed in full and loss increases",
        "No interest on capital or salary/remuneration is allowed to partners",
        "Only 6% interest is allowed",
        "Only salary is allowed",
      ],
      correct: "B",
      topic: "P&L Appropriation Account",
      explanation:
        "In case the firm suffers a loss, no interest on capital, salary, or remuneration is allowed to partners (unless explicitly stated as a charge on profit).",
    },
    {
      text: "Anupam and Abhishek have capitals of Rs. 1,50,000 and Rs. 2,00,000. Deed provides 8% p.a. interest on capital (Rs. 12,000 and Rs. 16,000; total Rs. 28,000). If the firm's profit is only Rs. 14,000, how much interest on capital will Anupam and Abhishek receive?",
      options: [
        "Rs. 12,000 and Rs. 16,000",
        "Rs. 6,000 and Rs. 8,000 (in ratio of interest on capital 3:4)",
        "Rs. 7,000 each",
        "Nil",
      ],
      correct: "B",
      topic: "Interest on Capital",
      explanation:
        "When available profit (Rs. 14,000) is less than total interest due (Rs. 28,000), interest is restricted to available profit and distributed in the ratio of interest due (12,000 : 16,000 = 3 : 4), giving Rs. 6,000 and Rs. 8,000.",
    },
    {
      text: "When closing capitals are given (under fluctuating method) and opening capital is needed to calculate interest on capital, the formula for Opening Capital is:",
      options: [
        "Closing Capital - Drawings + Share of Profit + Additional Capital",
        "Closing Capital + Drawings - Share of Profit (credited) - Additional Capital",
        "Closing Capital + Share of Profit - Drawings",
        "Closing Capital - Additional Capital only",
      ],
      correct: "B",
      topic: "Interest on Capital",
      explanation:
        "To work backwards from Closing Capital to Opening Capital, add back Drawings (which were subtracted) and deduct Share of Profit and Additional Capital (which were added).",
    },
    {
      text: "Reena (partner) lets her personal building be used as the firm's godown at Rs. 5,000 per month rent. Profit before rent is Rs. 1,80,000. What is the net profit transferred to P&L Appropriation Account?",
      options: [
        "Rs. 1,80,000",
        "Rs. 1,20,000 (Rent Rs. 60,000 is a charge against profit)",
        "Rs. 1,75,000",
        "Rs. 2,40,000",
      ],
      correct: "B",
      topic: "P&L Appropriation Account",
      explanation:
        "Rent payable to a partner (Rs. 5,000 × 12 = Rs. 60,000) is a business expense (charge against profits), so Rs. 1,80,000 - Rs. 60,000 = Rs. 1,20,000 goes to P&L Appropriation A/c.",
    },
    {
      text: "If a fixed amount is withdrawn by a partner on the FIRST day of every month throughout the year, interest on total drawings is calculated for an average period of:",
      options: ["5.5 months", "6 months", "6.5 months", "7.5 months"],
      correct: "C",
      topic: "Interest on Drawings (Monthly & Quarterly)",
      explanation:
        "Average period = (12 + 1) / 2 = 6.5 months.",
    },
    {
      text: "If a fixed amount is withdrawn on the LAST day of every month throughout the year, interest on total drawings is calculated for an average period of:",
      options: ["5.5 months", "6 months", "6.5 months", "4.5 months"],
      correct: "A",
      topic: "Interest on Drawings (Monthly & Quarterly)",
      explanation:
        "Average period = (11 + 0) / 2 = 5.5 months.",
    },
    {
      text: "Aashish withdrew Rs. 10,000 per month at the MIDDLE of every month during the year. If interest on drawings is 8% p.a., calculate the interest on drawings.",
      options: ["Rs. 5,200", "Rs. 4,800", "Rs. 4,400", "Rs. 9,600"],
      correct: "B",
      topic: "Interest on Drawings (Monthly & Quarterly)",
      explanation:
        "Total drawings = 10,000 × 12 = Rs. 1,20,000. Average period for middle of month = 6 months. Interest = 1,20,000 × 8/100 × 6/12 = Rs. 4,800.",
    },
    {
      text: "Satish withdrew Rs. 30,000 at the BEGINNING of each quarter during the year. What average period (in months) is used on total drawings of Rs. 1,20,000?",
      options: ["4.5 months", "6 months", "6.5 months", "7.5 months"],
      correct: "D",
      topic: "Interest on Drawings (Monthly & Quarterly)",
      explanation:
        "Beginning of each quarter: (12 + 3) / 2 = 7.5 months.",
    },
    {
      text: "If a fixed amount is withdrawn at the END of each quarter, the average period for calculating interest on total annual drawings is:",
      options: ["4.5 months", "5.5 months", "6 months", "7.5 months"],
      correct: "A",
      topic: "Interest on Drawings (Monthly & Quarterly)",
      explanation:
        "End of each quarter: (9 + 0) / 2 = 4.5 months.",
    },
    {
      text: "Shakila withdrew Rs. 60,000 during the year, but dates of withdrawal are NOT specified. Interest on drawings @ 8% p.a. will be:",
      options: ["Rs. 4,800", "Rs. 2,400", "Rs. 2,600", "Nil"],
      correct: "B",
      topic: "Product Method & Unspecified Dates",
      explanation:
        "When dates of withdrawal are not specified, an average period of 6 months is assumed: 60,000 × 8/100 × 6/12 = Rs. 2,400.",
    },
    {
      text: "Under the Product Method for varying drawings at different intervals, Interest on Drawings equals:",
      options: [
        "Total of Products × Rate × (1/12)",
        "Total of Products × Rate × (6/12)",
        "Total Drawings × Rate",
        "Total of Products × Rate",
      ],
      correct: "A",
      topic: "Product Method & Unspecified Dates",
      explanation:
        "Each withdrawal is multiplied by the months remaining till year-end; then Interest = Sum of Products × (Rate/100) × (1/12).",
    },
    {
      text: "Himanshu withdrew Rs. 2,500 at the end of each month for a year. Interest on drawings @ 12% p.a. is:",
      options: ["Rs. 1,950", "Rs. 1,800", "Rs. 1,650", "Rs. 3,600"],
      correct: "C",
      topic: "Interest on Drawings (Monthly & Quarterly)",
      explanation:
        "Total drawings = 2,500 × 12 = Rs. 30,000. Average period = 5.5 months. Interest = 30,000 × 12/100 × 5.5/12 = Rs. 1,650.",
    },
  ]
);

const accCh1Topic3 = buildSeedEntry(
  {
    id: "acc12-c1-t3",
    slug: "class-12-accountancy-c1-guarantee-past-adjustments",
    title: "Partnership Basics: Guarantee of Profit & Past Adjustments",
    difficulty: "Intermediate",
    durationMinutes: 25,
    description:
      "Topic-wise test covering guarantee of minimum profit to a partner (by firm/all or individual partners) and past adjustments via P&L Adjustment A/c or direct entry.",
    topics: [
      "Guarantee of Profit by All Partners",
      "Guarantee by Specific Partner",
      "Guarantee + Minimum Fee Guarantee",
      "Past Adjustments: Omission of IoC / IoD",
      "Retrospective Change in Profit Ratio",
    ],
    tags: ["Class 12", "Accountancy", "Chapter 1", "Guarantee", "Past Adjustments"],
  },
  [
    {
      text: "Ram, Raj and George share profits in 5:3:2. George is guaranteed a minimum profit of Rs. 10,000. Net profit for the year is Rs. 40,000. What is Ram's final share of profit?",
      options: ["Rs. 20,000", "Rs. 18,750", "Rs. 17,500", "Rs. 19,000"],
      correct: "B",
      topic: "Guarantee of Profit by All Partners",
      explanation:
        "Normal shares: Ram 20,000, Raj 12,000, George 8,000. Deficiency of George = 2,000, borne by Ram & Raj in 5:3 (1,250 and 750). Ram gets 20,000 - 1,250 = Rs. 18,750.",
    },
    {
      text: "Pinki, Deepti and Kaku share profits in 5:4:1. Kaku is guaranteed Rs. 5,000, with any deficiency borne by Pinki and Deepti equally. If net profit is Rs. 40,000, how much deficiency does Pinki bear?",
      options: ["Rs. 1,000", "Rs. 500", "Rs. 600", "Nil"],
      correct: "B",
      topic: "Guarantee of Profit by All Partners",
      explanation:
        "Kaku's normal share = 1/10 × 40,000 = Rs. 4,000. Deficiency = 5,000 - 4,000 = Rs. 1,000, borne equally by Pinki and Deepti = Rs. 500 each.",
    },
    {
      text: "Abhay, Siddharth and Kusum share profits in 5:3:2. Kusum is guaranteed Rs. 10,000, and any deficiency is met by Siddharth alone. If profit is Rs. 40,000, Siddharth's final share is:",
      options: ["Rs. 12,000", "Rs. 10,000", "Rs. 11,000", "Rs. 20,000"],
      correct: "B",
      topic: "Guarantee by Specific Partner",
      explanation:
        "Normal shares: Abhay 20,000, Siddharth 12,000, Kusum 8,000. Deficiency of Rs. 2,000 is borne solely by Siddharth, leaving him Rs. 12,000 - 2,000 = Rs. 10,000.",
    },
    {
      text: "In the above question (Abhay, Siddharth, Kusum 5:3:2; Kusum guaranteed Rs. 10,000), if next year's profit is Rs. 60,000, what does Kusum get?",
      options: ["Rs. 10,000", "Rs. 12,000", "Rs. 18,000", "Rs. 30,000"],
      correct: "B",
      topic: "Guarantee by Specific Partner",
      explanation:
        "2/10 of 60,000 = Rs. 12,000, which already exceeds the guaranteed minimum of Rs. 10,000, so Kusum gets Rs. 12,000 with no deficiency.",
    },
    {
      text: "Arun, Boby and Chintu share profits in 2:2:1. Chintu is guaranteed Rs. 60,000 irrespective of profits, deficiency borne by Arun. If profit is Rs. 2,50,000, Arun gets:",
      options: ["Rs. 1,00,000", "Rs. 90,000", "Rs. 80,000", "Rs. 1,10,000"],
      correct: "B",
      topic: "Guarantee by Specific Partner",
      explanation:
        "Normal shares: Arun 1,00,000, Boby 1,00,000, Chintu 50,000. Chintu's deficiency Rs. 10,000 is borne by Arun -> 1,00,000 - 10,000 = Rs. 90,000.",
    },
    {
      text: "Mahesh and Dinesh (2:1) admit Rakesh for 1/10 share with guaranteed minimum Rs. 25,000. Mahesh and Dinesh bear deficiency in 3:2. If profit is Rs. 1,20,000, what is Mahesh's final share?",
      options: ["Rs. 72,000", "Rs. 64,200", "Rs. 30,800", "Rs. 60,000"],
      correct: "B",
      topic: "Guarantee of Profit by All Partners",
      explanation:
        "Rakesh gets 1/10 of 1,20,000 = 12,000; remaining 1,08,000 in 2:1 gives Mahesh 72,000 and Dinesh 36,000. Deficiency = 25,000 - 12,000 = 13,000. Mahesh bears 3/5 × 13,000 = 7,800 -> 72,000 - 7,800 = Rs. 64,200.",
    },
    {
      text: "If a partner guarantees to earn a minimum annual fee of Rs. 6,00,000 for the firm, and actually earns Rs. 3,20,000 when net profit is Rs. 8,60,000, how is the Rs. 2,80,000 fee shortfall treated in P&L Appropriation A/c?",
      options: [
        "Ignored",
        "Debited to that partner's Capital A/c and credited to P&L Appropriation A/c (raising distributable profit to Rs. 11,40,000)",
        "Deducted from net profit",
        "Credited to that partner's Capital A/c",
      ],
      correct: "B",
      topic: "Guarantee + Minimum Fee Guarantee",
      explanation:
        "The shortfall of Rs. 2,80,000 is recovered from the guaranteeing partner (credited on Cr. side of P&L Appropriation A/c as Partner's Capital A/c) before distributing total profits.",
    },
    {
      text: "When errors or omissions (like omitting interest on capital) are discovered after closing final accounts, they can be rectified by:",
      options: [
        "Altering the already closed Balance Sheet with ink",
        "Passing an adjustment entry directly in Partners' Capital/Current Accounts OR via Profit and Loss Adjustment Account",
        "Dissolving the firm",
        "Transferring to Goodwill Account",
      ],
      correct: "B",
      topic: "Past Adjustments: Omission of IoC / IoD",
      explanation:
        "Instead of altering closed accounts, past adjustments are made either via P&L Adjustment A/c or a single net adjustment entry in Partners' Capital/Current Accounts.",
    },
    {
      text: "Rameez and Zaheer are equal partners with capitals Rs. 50,000 and Rs. 1,00,000. Interest on capital @ 6% p.a. (Rs. 3,000 and Rs. 6,000) was omitted before dividing profits equally. What is the single adjustment entry?",
      options: [
        "Zaheer's Capital A/c Dr. 1,500 To Rameez's Capital A/c 1,500",
        "Rameez's Capital A/c Dr. 1,500 To Zaheer's Capital A/c 1,500",
        "Rameez's Capital A/c Dr. 3,000 To Zaheer's Capital A/c 3,000",
        "No adjustment needed",
      ],
      correct: "B",
      topic: "Past Adjustments: Omission of IoC / IoD",
      explanation:
        "Total omitted IoC = Rs. 9,000, which inflated profit shared equally (Rs. 4,500 each Dr.). Rameez should get 3,000 (Cr.) vs 4,500 (Dr.) -> Net Dr. 1,500. Zaheer gets 6,000 (Cr.) vs 4,500 (Dr.) -> Net Cr. 1,500.",
    },
    {
      text: "Azad and Benny are equal partners with fixed capitals Rs. 40,000 and Rs. 80,000. Interest on capital @ 5% p.a. was omitted. What is the adjustment entry?",
      options: [
        "Azad's Current A/c Dr. 1,000 To Benny's Current A/c 1,000",
        "Benny's Current A/c Dr. 1,000 To Azad's Current A/c 1,000",
        "Azad's Capital A/c Dr. 2,000 To Benny's Capital A/c 2,000",
        "No entry",
      ],
      correct: "A",
      topic: "Past Adjustments: Omission of IoC / IoD",
      explanation:
        "Omitted IoC: Azad 2,000, Benny 4,000 (total 6,000; shared equally 3,000 each). Azad net = +2,000 - 3,000 = -1,000 (Dr.); Benny = +4,000 - 3,000 = +1,000 (Cr.). Since capitals are fixed, Current A/cs are used.",
    },
    {
      text: "Gupta and Sarin (3:2) have fixed capitals Rs. 2,00,000 and Rs. 3,00,000. Interest on capital @ 10% p.a. was omitted. What is the net adjustment?",
      options: [
        "Gupta Dr. Rs. 10,000; Sarin Cr. Rs. 10,000",
        "Sarin Dr. Rs. 10,000; Gupta Cr. Rs. 10,000",
        "Gupta Dr. Rs. 20,000; Sarin Cr. Rs. 20,000",
        "No adjustment",
      ],
      correct: "A",
      topic: "Past Adjustments: Omission of IoC / IoD",
      explanation:
        "IoC omitted: Gupta 20,000, Sarin 30,000 (Total 50,000). Wrongly distributed profit in 3:2: Gupta 30,000 (Dr.), Sarin 20,000 (Dr.). Net: Gupta Dr. 10,000; Sarin Cr. 10,000.",
    },
    {
      text: "Nusrat, Sonu and Himesh (5:3:2) omitted Interest on Drawings of Rs. 2,000, Rs. 1,500 and Rs. 1,000 respectively (Total Rs. 4,500). What is the adjustment entry?",
      options: [
        "Sonu Dr. 150, Himesh Dr. 100 To Nusrat 250",
        "Nusrat Dr. 250 To Sonu 150, To Himesh 100",
        "All debited equally",
        "Nusrat Dr. 2,000 To Sonu 1,500",
      ],
      correct: "A",
      topic: "Past Adjustments: Omission of IoC / IoD",
      explanation:
        "IoD to be debited: 2,000, 1,500, 1,000. Additional profit of Rs. 4,500 to be credited in 5:3:2 = 2,250, 1,350, 900. Net: Nusrat Cr. 250; Sonu Dr. 150; Himesh Dr. 100.",
    },
    {
      text: "Harry, Porter and Ali (2:2:1) decide to share profits equally with retrospective effect for the last 3 years. Profits were Rs. 22,000, Rs. 24,000 and Rs. 29,000 (Total Rs. 75,000). What is the single adjustment entry?",
      options: [
        "Harry Dr. 5,000, Porter Dr. 5,000 To Ali 10,000",
        "Ali Dr. 10,000 To Harry 5,000, To Porter 5,000",
        "Harry Dr. 10,000 To Ali 10,000",
        "No adjustment",
      ],
      correct: "A",
      topic: "Retrospective Change in Profit Ratio",
      explanation:
        "Old distribution (2:2:1 of 75,000): 30,000; 30,000; 15,000. New distribution (1:1:1 of 75,000): 25,000 each. Harry and Porter each received 5,000 excess (Dr.), Ali received 10,000 short (Cr.).",
    },
    {
      text: "When partners have FIXED capitals, any past adjustment entry is passed through:",
      options: [
        "Partners' Capital Accounts",
        "Partners' Current Accounts",
        "Partners' Loan Accounts",
        "Bank Account",
      ],
      correct: "B",
      topic: "Past Adjustments: Omission of IoC / IoD",
      explanation:
        "Under fixed capital method, all adjustments are recorded in Partners' Current Accounts.",
    },
    {
      text: "Krishna, Sandeep and Karim (3:2:1) have fixed capitals Rs. 1,20,000, Rs. 90,000 and Rs. 60,000. Interest on capital was credited @ 6% p.a. instead of 5% p.a. The excess 1% interest credited (Rs. 2,700 total) must be:",
      options: [
        "Debited back to partners in 1:1:1",
        "Debited back in capital ratio (Rs. 1,200, Rs. 900, Rs. 600) and credited as profit in 3:2:1 (Rs. 1,350, Rs. 900, Rs. 450)",
        "Ignored",
        "Written off to Goodwill",
      ],
      correct: "B",
      topic: "Past Adjustments: Omission of IoC / IoD",
      explanation:
        "Excess 1% IoC (1,200, 900, 600) is reversed (Dr.) and the resulting Rs. 2,700 profit is credited in 3:2:1 (1,350, 900, 450), giving Karim Dr. 150 and Krishna Cr. 150.",
    },
  ]
);

const accCh1Chapter = buildSeedEntry(
  {
    id: "acc12-c1-ch",
    slug: "class-12-accountancy-c1-complete-chapter-test",
    title: "Chapter 1 Complete Test: Accounting for Partnership: Basic Concepts",
    difficulty: "Intermediate",
    durationMinutes: 40,
    description:
      "Comprehensive 25-question test covering Partnership Act 1932, Fixed/Fluctuating Capitals, P&L Appropriation, IoC, IoD, Guarantee of Profit, and Past Adjustments.",
    topics: [
      "Partnership Act 1932",
      "Capital Accounts",
      "P&L Appropriation & IoC",
      "Interest on Drawings",
      "Guarantee & Past Adjustments",
    ],
    tags: ["Class 12", "Accountancy", "Chapter 1", "Chapter Test", "Partnership Basics"],
  },
  [
    {
      text: "Minimum and maximum number of partners in a partnership firm (as per Central Govt. rules under Sec 464 of Companies Act 2013) are:",
      options: ["2 and 20", "2 and 50", "2 and 100", "1 and 50"],
      correct: "B",
      topic: "Partnership Act 1932",
      explanation:
        "Minimum is 2; maximum prescribed by Central Government is 50 (upper ceiling in Act is 100).",
    },
    {
      text: "In the absence of a Partnership Deed, which of the following is TRUE?",
      options: [
        "Interest on capital is allowed @ 6% p.a.",
        "Interest on drawings is charged @ 6% p.a.",
        "Interest on partner's loan is allowed @ 6% p.a.",
        "Active partner gets salary",
      ],
      correct: "C",
      topic: "Partnership Act 1932",
      explanation:
        "When the deed is silent, only interest on partner's loan @ 6% p.a. is allowed; profits are shared equally; no IoC, IoD, or salary is given.",
    },
    {
      text: "Harshad and Dhiman (no deed) contributed Rs. 4,00,000 and Rs. 1,00,000. Harshad gave a loan of Rs. 1,00,000 on Oct 1, 2019. Profit before loan interest for year ending March 31, 2020 is Rs. 1,80,000. What is Harshad's share of divisible profit?",
      options: ["Rs. 1,44,000", "Rs. 88,500", "Rs. 90,000", "Rs. 87,000"],
      correct: "B",
      topic: "Partnership Act 1932",
      explanation:
        "Interest on Harshad's loan for 6 months = 1,00,000 × 6/100 × 6/12 = Rs. 3,000. Divisible profit = 1,80,000 - 3,000 = Rs. 1,77,000, shared equally = Rs. 88,500 each.",
    },
    {
      text: "Under Fixed Capital Method, where does a debit balance of Partner's Current Account appear in the Balance Sheet?",
      options: [
        "Liabilities side",
        "Assets side",
        "Deducted from Capital",
        "P&L Appropriation A/c",
      ],
      correct: "B",
      topic: "Capital Accounts",
      explanation:
        "Credit balances of Current Accounts appear on the Liabilities side, while debit balances appear on the Assets side.",
    },
    {
      text: "Under which two circumstances is a Fixed Capital Account balance changed?",
      options: [
        "Salary and Drawings",
        "Introduction of fresh/additional capital and permanent withdrawal of capital",
        "Interest on capital and profit",
        "Interest on drawings and loss",
      ],
      correct: "B",
      topic: "Capital Accounts",
      explanation:
        "Fixed capital changes only upon addition of capital or permanent withdrawal of capital.",
    },
    {
      text: "Profit & Loss Appropriation Account is:",
      options: [
        "A real account",
        "A personal account",
        "An extension of Profit & Loss Account (nominal account)",
        "A Balance Sheet item",
      ],
      correct: "C",
      topic: "P&L Appropriation & IoC",
      explanation:
        "P&L Appropriation Account is an extension of the Profit & Loss Account showing how net profit is appropriated among partners.",
    },
    {
      text: "Lokesh and Azad (3:2) have capitals Rs. 50,000 and Rs. 30,000 (IoC @ 6% p.a.). Azad gets salary Rs. 2,500 p.a. Profit before IoC but AFTER charging Azad's salary is Rs. 12,500. A 5% provision for manager's commission is to be made on profit (Rs. 15,000). What is divisible profit?",
      options: ["Rs. 6,950", "Rs. 7,200", "Rs. 7,700", "Rs. 10,000"],
      correct: "A",
      topic: "P&L Appropriation & IoC",
      explanation:
        "True net profit before Azad's salary = 12,500 + 2,500 = 15,000. Manager's commission (5% of 15,000) = 750. Net profit = 14,250. Less Azad's salary (2,500) and IoC (3,000 + 1,800 = 4,800) = Rs. 6,950.",
    },
    {
      text: "Priya and Kajal (5:3) have fixed capitals Rs. 6,00,000 and Rs. 8,00,000. Profit is Rs. 1,26,000 and deed allows IoC @ 12% p.a. (Rs. 72,000 and Rs. 96,000; total Rs. 1,68,000). How much IoC will Priya and Kajal get?",
      options: [
        "Rs. 72,000 and Rs. 96,000",
        "Rs. 54,000 and Rs. 72,000",
        "Rs. 63,000 each",
        "Nil",
      ],
      correct: "B",
      topic: "P&L Appropriation & IoC",
      explanation:
        "Available profit Rs. 1,26,000 is less than total IoC Rs. 1,68,000, so profit is distributed in the ratio of IoC (72,000 : 96,000 = 3 : 4) -> Priya Rs. 54,000, Kajal Rs. 72,000.",
    },
    {
      text: "Sunflower and Pink Rose start on April 1, 2019 with capitals Rs. 2,50,000 and Rs. 1,50,000. On Oct 1, 2019 they make capitals Rs. 2,00,000 each. IoC @ 10% p.a. for Sunflower is:",
      options: ["Rs. 25,000", "Rs. 22,500", "Rs. 20,000", "Rs. 17,500"],
      correct: "B",
      topic: "P&L Appropriation & IoC",
      explanation:
        "Sunflower: 2,50,000 × 10% × 6/12 (= 12,500) + 2,00,000 × 10% × 6/12 (= 10,000) = Rs. 22,500.",
    },
    {
      text: "On March 31, 2017 after closing books, Mountain, Hill and Rock (1:1:1? Wait: closing capitals 4,00,000, 3,00,000, 2,00,000). Profit Rs. 1,50,000 was shared equally (50,000 each). Drawings were 20,000, 15,000, 10,000. Calculate Mountain's IoC @ 10% p.a.",
      options: ["Rs. 40,000", "Rs. 37,000", "Rs. 33,000", "Rs. 42,000"],
      correct: "B",
      topic: "P&L Appropriation & IoC",
      explanation:
        "Mountain's Opening Capital = 4,00,000 + 20,000 - 50,000 = Rs. 3,70,000. IoC @ 10% = Rs. 37,000.",
    },
    {
      text: "Menon withdraws Rs. 2,000 per month. Interest on drawings @ 10% p.a. if withdrawn at the BEGINNING of every month is:",
      options: ["Rs. 1,100", "Rs. 1,200", "Rs. 1,300", "Rs. 2,400"],
      correct: "C",
      topic: "Interest on Drawings",
      explanation:
        "24,000 × 10/100 × 6.5/12 = Rs. 1,300.",
    },
    {
      text: "Bharam withdraws Rs. 3,000 at the starting of each month for 12 months. If interest on drawings is 10% p.a., the interest is:",
      options: ["Rs. 1,650", "Rs. 1,800", "Rs. 1,950", "Rs. 3,600"],
      correct: "C",
      topic: "Interest on Drawings",
      explanation:
        "36,000 × 10/100 × 6.5/12 = Rs. 1,950.",
    },
    {
      text: "Kaul withdrew Rs. 3,000 at the beginning of each quarter starting April 1, 2019. Interest on drawings @ 6% p.a. for the year ended March 31, 2020 is:",
      options: ["Rs. 450", "Rs. 360", "Rs. 270", "Rs. 720"],
      correct: "A",
      topic: "Interest on Drawings",
      explanation:
        "Total drawings = 3,000 × 4 = Rs. 12,000. Average period = 7.5 months. Interest = 12,000 × 6/100 × 7.5/12 = Rs. 450.",
    },
    {
      text: "Amit and Bhola withdrew Rs. 24,000 and Rs. 16,000 evenly throughout the year. Interest on Amit's drawings @ 10% p.a. is:",
      options: ["Rs. 2,400", "Rs. 1,200", "Rs. 1,300", "Rs. 800"],
      correct: "B",
      topic: "Interest on Drawings",
      explanation:
        "Evenly throughout the year -> 6 months average period: 24,000 × 10/100 × 6/12 = Rs. 1,200.",
    },
    {
      text: "Interest on Drawings is shown on which side of the Profit & Loss Appropriation Account?",
      options: ["Debit side", "Credit side", "Not shown", "Assets side"],
      correct: "B",
      topic: "P&L Appropriation & IoC",
      explanation:
        "Interest on Drawings is an income for the firm and increases divisible profit, so it is credited to P&L Appropriation Account.",
    },
    {
      text: "Amit, Sumit and Samiksha (3:2:1) guarantee Samiksha minimum profit of Rs. 8,000. Net profit is Rs. 36,000. What is Amit's share of profit?",
      options: ["Rs. 18,000", "Rs. 16,800", "Rs. 16,000", "Rs. 11,200"],
      correct: "B",
      topic: "Guarantee & Past Adjustments",
      explanation:
        "Normal shares: 18,000, 12,000, 6,000. Deficiency 2,000 borne by Amit & Sumit in 3:2 (1,200 and 800). Amit gets 18,000 - 1,200 = Rs. 16,800.",
    },
    {
      text: "Radha, Mary and Fatima (5:4:1) guarantee Fatima Rs. 5,000; shortfall borne by Radha and Mary in 3:2. If net profit is Rs. 35,000, shortfall borne by Radha and Mary is:",
      options: [
        "Rs. 750 each",
        "Rs. 900 and Rs. 600",
        "Rs. 1,000 and Rs. 500",
        "Rs. 1,500 by Radha alone",
      ],
      correct: "B",
      topic: "Guarantee & Past Adjustments",
      explanation:
        "Fatima's share = 1/10 × 35,000 = Rs. 3,500. Deficiency = Rs. 1,500, borne in 3:2 -> Radha Rs. 900, Mary Rs. 600.",
    },
    {
      text: "X, Y and Z (3:1:1) have fixed capitals Rs. 1,00,000, Rs. 80,000 and Rs. 60,000. Profit Rs. 60,000 was distributed without recording IoC @ 5% p.a., IoD (X 700, Y 500, Z 300), and Salary (X 1,000, Y 1,500). What is X's net adjustment?",
      options: [
        "X Dr. Rs. 2,500",
        "X Cr. Rs. 2,500",
        "X Dr. Rs. 2,400",
        "X Cr. Rs. 100",
      ],
      correct: "A",
      topic: "Guarantee & Past Adjustments",
      explanation:
        "Net effect on profit: +IoC(12,000) +Salary(2,500) -IoD(1,500) = Rs. 13,000 excess profit distributed in 3:1:1 (X Dr. 7,800, Y Dr. 2,600, Z Dr. 2,600). Rightful net credits: X = 5,000+1,000-700 = 5,300 (Cr.). Net X = 5,300 Cr. - 7,800 Dr. = Rs. 2,500 Dr.",
    },
    {
      text: "Neelkant and Mahadev have fixed capitals of Rs. 10,00,000 each and Current A/c balances of Rs. 1,00,000 each. Mahadev's drawings were Rs. 30,000. What is interest on capital @ 5% p.a. for each?",
      options: ["Rs. 55,000", "Rs. 50,000", "Rs. 48,500", "Rs. 51,500"],
      correct: "B",
      topic: "P&L Appropriation & IoC",
      explanation:
        "Capitals are fixed (drawings affect Current A/c, not Capital A/c), and IoC is calculated only on Capital A/c balance: 5% of Rs. 10,00,000 = Rs. 50,000.",
    },
    {
      text: "Anju, Manju and Mamta have fixed capitals Rs. 10,000, Rs. 8,000 and Rs. 6,000. IoC @ 5% p.a. (Rs. 500, 400, 300 = Rs. 1,200/year) was omitted for 3 years when PSRs were 4:3:5, 3:2:1, and 1:1:1. What is the net adjustment entry?",
      options: [
        "Mamta Dr. 200; Anju Cr. 100, Manju Cr. 100",
        "Anju Dr. 200; Mamta Cr. 200",
        "Manju Dr. 100; Mamta Cr. 100",
        "No adjustment",
      ],
      correct: "A",
      topic: "Guarantee & Past Adjustments",
      explanation:
        "3-year IoC due: Anju 1,500, Manju 1,200, Mamta 900. Wrongly credited Rs. 1,200/yr in 4:3:5 (400,300,500), 3:2:1 (600,400,200), 1:1:1 (400,400,400) -> Total Dr.: Anju 1,400, Manju 1,100, Mamta 1,100. Net: Anju Cr. 100, Manju Cr. 100, Mamta Dr. 200.",
    },
    {
      text: "In Triphati and Chauhan (3:2), capitals are Rs. 60,000 and Rs. 40,000. Profit is Rs. 30,000. Both get salary Rs. 1,000/month and 5% IoC. Notice total salary + IoC = 24,000 + 5,000 = 29,000. What is divisible profit?",
      options: ["Rs. 1,000", "Rs. 6,000", "Rs. 30,000", "Nil"],
      correct: "A",
      topic: "P&L Appropriation & IoC",
      explanation:
        "Divisible profit = 30,000 - (12,000 + 12,000 + 3,000 + 2,000) = Rs. 1,000 (shared 600 and 400).",
    },
    {
      text: "If a partner withdraws Rs. 3,000 per month at the END of every month for 12 months at 9% p.a., what is the interest on drawings?",
      options: ["Rs. 1,755", "Rs. 1,485", "Rs. 1,620", "Rs. 3,240"],
      correct: "B",
      topic: "Interest on Drawings",
      explanation:
        "36,000 × 9/100 × 5.5/12 = Rs. 1,485.",
    },
    {
      text: "Ram, Mohan and Sohan (1/2, 1/3, 1/6) have capitals Rs. 5,00,000, Rs. 2,50,000 and Rs. 2,00,000. After 10% IoC, Sohan is guaranteed Rs. 25,000 by Ram and Mohan. Net profit before IoC is Rs. 2,00,000. Sohan's total profit share (excluding IoC) is:",
      options: ["Rs. 17,500", "Rs. 25,000", "Rs. 35,000", "Rs. 45,000"],
      correct: "B",
      topic: "Guarantee & Past Adjustments",
      explanation:
        "Total IoC = 95,000. Divisible profit = 1,05,000. Sohan's 1/6 = 17,500 < 25,000, so Sohan gets guaranteed Rs. 25,000 (deficiency Rs. 7,500 borne by Ram & Mohan in 3:2).",
    },
    {
      text: "Which account is opened when past errors are rectified in two steps instead of a single net entry?",
      options: [
        "Revaluation Account",
        "Profit and Loss Adjustment Account",
        "Realisation Account",
        "Suspense Account",
      ],
      correct: "B",
      topic: "Guarantee & Past Adjustments",
      explanation:
        "Profit and Loss Adjustment Account is used to record omitted appropriations and distribute the resulting adjustment profit/loss.",
    },
    {
      text: "Interest on Partner's Capital is generally provided when:",
      options: [
        "Partners contribute unequal capitals and share profits equally, or contribute equal capitals and share profits unequally",
        "The firm suffers a heavy loss",
        "Partnership deed is silent",
        "Partners have equal capitals and equal PSR",
      ],
      correct: "A",
      topic: "P&L Appropriation & IoC",
      explanation:
        "IoC compensates partners fairly when capital contributions and profit-sharing ratios do not match.",
    },
  ]
);

export const ACC_CH1_TESTS: SeedTestEntry[] = [
  accCh1Topic1,
  accCh1Topic2,
  accCh1Topic3,
  accCh1Chapter,
];
