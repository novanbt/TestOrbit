import { buildSeedEntry, type SeedTestEntry } from "./types";

const reconstitutionMega = buildSeedEntry(
  {
    id: "acc12-reconstitution-mega",
    slug: "class-12-accountancy-reconstitution-mega-mock-ch2-ch3",
    title: "Partnership Reconstitution Mega Mock (Admission, Retirement & Death)",
    difficulty: "Advanced",
    durationMinutes: 45,
    description:
      "30-question multi-chapter mock test covering Chapters 2 & 3: PSR ratios, Goodwill valuation & AS 26, Revaluation, Capital Adjustments, Section 37, and Death of a Partner.",
    topics: [
      "Sacrificing & Gaining Ratios",
      "Goodwill Valuation & AS 26",
      "Revaluation & Accumulated Reserves",
      "Capital Adjustments",
      "Retirement Loan & Death Executor",
    ],
    tags: ["Class 12", "Accountancy", "Reconstitution", "Mega Mock", "Chapters 2-3"],
  },
  [
    {
      text: "A and B (3:2) admit C for 1/5 share, which C acquires equally from A and B. What is the new profit-sharing ratio?",
      options: ["5 : 3 : 2", "3 : 2 : 1", "6 : 4 : 2", "7 : 5 : 3"],
      correct: "A",
      topic: "Sacrificing & Gaining Ratios",
      explanation:
        "A: 3/5 - 1/10 = 5/10; B: 2/5 - 1/10 = 3/10; C: 2/10 -> 5 : 3 : 2.",
    },
    {
      text: "Anshu and Nitu (3:2) admit Jyoti for 3/10 share (2/10 from Anshu, 1/10 from Nitu). New PSR is:",
      options: ["4 : 3 : 3", "3 : 2 : 3", "5 : 3 : 2", "2 : 1 : 1"],
      correct: "A",
      topic: "Sacrificing & Gaining Ratios",
      explanation:
        "Anshu: 3/5 - 2/10 = 4/10; Nitu: 2/5 - 1/10 = 3/10; Jyoti: 3/10 -> 4 : 3 : 3.",
    },
    {
      text: "A, B and C (3:2:1) have B retiring; A and C decide to share future profits in 3:2. What is their gaining ratio?",
      options: ["3 : 2", "3 : 7", "1 : 1", "2 : 1"],
      correct: "B",
      topic: "Sacrificing & Gaining Ratios",
      explanation:
        "A's gain = 3/5 - 3/6 = 3/30; C's gain = 2/5 - 1/6 = 7/30. Ratio = 3 : 7.",
    },
    {
      text: "Which formula is used for Sacrificing Share vs Gaining Share?",
      options: [
        "Sacrificing = Old - New; Gaining = New - Old",
        "Sacrificing = New - Old; Gaining = Old - New",
        "Both use Old - New",
        "Both use New - Old",
      ],
      correct: "A",
      topic: "Sacrificing & Gaining Ratios",
      explanation:
        "Sacrifice = Old Share - New Share; Gain = New Share - Old Share.",
    },
    {
      text: "Under AS 26, if goodwill is already appearing in the books at the time of admission or retirement of a partner, it is:",
      options: [
        "Written off among old/all partners in their old profit-sharing ratio",
        "Retained as a permanent asset",
        "Transferred to Revaluation A/c",
        "Credited to New Partner",
      ],
      correct: "A",
      topic: "Goodwill Valuation & AS 26",
      explanation:
        "Existing goodwill in the Balance Sheet is written off in old PSR at the time of reconstitution.",
    },
    {
      text: "A firm has capital employed Rs. 5,00,000, normal rate of return 10%, and 5-year average profit Rs. 60,000. Goodwill at 3 years' purchase of super profit is:",
      options: ["Rs. 10,000", "Rs. 30,000", "Rs. 50,000", "Rs. 1,80,000"],
      correct: "B",
      topic: "Goodwill Valuation & AS 26",
      explanation:
        "Normal profit = 50,000; Super profit = 60,000 - 50,000 = 10,000. Goodwill = 10,000 × 3 = Rs. 30,000.",
    },
    {
      text: "Average profit is Rs. 1,00,000, Net Assets Rs. 8,20,000, NRR 10%. What is Goodwill by Capitalisation of Super Profits?",
      options: ["Rs. 1,80,000", "Rs. 8,20,000", "Rs. 10,00,000", "Rs. 18,000"],
      correct: "A",
      topic: "Goodwill Valuation & AS 26",
      explanation:
        "Normal profit = 10% of 8,20,000 = 82,000. Super profit = 18,000. Goodwill = 18,000 × 100/10 = Rs. 1,80,000.",
    },
    {
      text: "A and B (equal, capitals Rs. 45,000 each) admit C for 1/3 share with Rs. 60,000 capital. Hidden goodwill of the firm is:",
      options: ["Rs. 1,80,000", "Rs. 30,000", "Rs. 10,000", "Rs. 1,50,000"],
      correct: "B",
      topic: "Goodwill Valuation & AS 26",
      explanation:
        "Implied capital = 60,000 × 3 = 1,80,000; actual = 1,50,000; Hidden goodwill = Rs. 30,000.",
    },
    {
      text: "When a new partner fails to bring his share of goodwill in cash, which account is debited?",
      options: [
        "New Partner's Capital A/c",
        "New Partner's Current A/c",
        "Old Partners' Current A/c",
        "Revaluation A/c",
      ],
      correct: "B",
      topic: "Goodwill Valuation & AS 26",
      explanation:
        "Incoming Partner's Current A/c is debited so that his capital contribution remains intact.",
    },
    {
      text: "Deepa, Neeru and Shilpa (5:3:2) have Neeru retiring; Deepa & Shilpa share 2:3. Goodwill is Rs. 1,20,000. Since Deepa sacrifices 1/10 while Shilpa gains 4/10, who gets credited for goodwill?",
      options: [
        "Only Neeru (Rs. 36,000)",
        "Both Neeru (Rs. 36,000) and Deepa (Rs. 12,000), debited to Shilpa (Rs. 48,000)",
        "Only Deepa",
        "Neeru and Shilpa",
      ],
      correct: "B",
      topic: "Goodwill Valuation & AS 26",
      explanation:
        "Shilpa (gaining 4/10) compensates both Neeru (retiring 3/10) and Deepa (sacrificing 1/10).",
    },
    {
      text: "On admission of a partner, an unrecorded liability brought into books is:",
      options: [
        "Debited to Revaluation A/c",
        "Credited to Revaluation A/c",
        "Debited to Liability A/c",
        "Credited to New Partner",
      ],
      correct: "A",
      topic: "Revaluation & Accumulated Reserves",
      explanation:
        "Revaluation A/c Dr. To Liability A/c.",
    },
    {
      text: "On retirement of a partner, General Reserve appearing in the Balance Sheet is distributed among:",
      options: [
        "Remaining partners in new PSR",
        "ALL partners (including retiring partner) in old PSR",
        "Retiring partner only",
        "Gaining partners in gaining ratio",
      ],
      correct: "B",
      topic: "Revaluation & Accumulated Reserves",
      explanation:
        "All partners earned the reserves prior to retirement, so all share them in old PSR.",
    },
    {
      text: "Which liability item in the Balance Sheet is NOT distributed among partners during admission or retirement?",
      options: [
        "General Reserve",
        "Profit & Loss (Cr.) balance",
        "Employees' Provident Fund",
        "Reserve Fund",
      ],
      correct: "C",
      topic: "Revaluation & Accumulated Reserves",
      explanation:
        "Employees' Provident Fund is an external statutory obligation, not a free reserve.",
    },
    {
      text: "If Stock (book value Rs. 40,000) is found overvalued by Rs. 4,000 on admission, its revised Balance Sheet value and Revaluation entry are:",
      options: [
        "Rs. 36,000; Revaluation Dr. Rs. 4,000",
        "Rs. 44,000; Revaluation Cr. Rs. 4,000",
        "Rs. 40,000; no entry",
        "Rs. 36,000; Revaluation Cr. Rs. 4,000",
      ],
      correct: "A",
      topic: "Revaluation & Accumulated Reserves",
      explanation:
        "Overvalued stock is reduced by Rs. 4,000 (loss debited to Revaluation A/c) to Rs. 36,000.",
    },
    {
      text: "A and B (2:1) admit C for 1/4 share with Rs. 30,000 capital. Capitals of A and B are to be adjusted in new PSR (2:1:1) via Current Accounts. Total new capital is:",
      options: ["Rs. 1,20,000 (A Rs. 60,000, B Rs. 30,000, C Rs. 30,000)", "Rs. 90,000", "Rs. 80,000", "Rs. 60,000"],
      correct: "A",
      topic: "Capital Adjustments",
      explanation:
        "30,000 × 4 = Rs. 1,20,000; A = 60,000, B = 30,000, C = 30,000.",
    },
    {
      text: "Asha, Deepa and Lata (3:2:1) have Deepa retiring. Remaining adjusted capitals are Rs. 1,60,000 and Rs. 80,000. Total capital is not specified; they adjust to 3:1. Lata's required capital and cash adjustment are:",
      options: [
        "Required Rs. 60,000; Lata withdraws Rs. 20,000",
        "Required Rs. 80,000; no adjustment",
        "Required Rs. 1,80,000; Lata brings Rs. 1,00,000",
        "Required Rs. 1,20,000; Lata brings Rs. 40,000",
      ],
      correct: "A",
      topic: "Capital Adjustments",
      explanation:
        "Total = 2,40,000; Lata's 1/4 = 60,000; existing 80,000 -> withdraws Rs. 20,000.",
    },
    {
      text: "Under Section 37 of the Partnership Act 1932, if an outgoing partner's balance is not settled and there is no agreement, he/she can claim:",
      options: [
        "Interest @ 6% p.a. or share of profits earned with his money",
        "Interest @ 12% p.a.",
        "Salary",
        "Nothing",
      ],
      correct: "A",
      topic: "Retirement Loan & Death Executor",
      explanation:
        "Section 37 grants 6% p.a. interest or proportionate profit earned using the unpaid balance.",
    },
    {
      text: "On death of a partner, his Capital Account balance is finally transferred to:",
      options: [
        "Deceased Partner's Loan A/c",
        "Deceased Partner's Executor's A/c",
        "P&L Suspense A/c",
        "Revaluation A/c",
      ],
      correct: "B",
      topic: "Retirement Loan & Death Executor",
      explanation:
        "Legal representatives are paid through Deceased Partner's Executor's Account.",
    },
    {
      text: "Maira, Shabnam and Vipul (5:4:1) have Vipul retiring on June 30 (3 months). Previous year profit was Rs. 1,00,000. Vipul's interim profit share (Note: Vipul's 1/10 share? Wait: in NCERT page 123, 4/10 was used in illustration, or for 1/10 share it's Rs. 2,500; let's use Bakul, Champak, Darshan 5:4:1 where Champak 4/10 dies June 30): Champak's interim profit is:",
      options: ["Rs. 10,000", "Rs. 25,000", "Rs. 40,000", "Rs. 13,000"],
      correct: "A",
      topic: "Retirement Loan & Death Executor",
      explanation:
        "1,00,000 × 3/12 × 4/10 = Rs. 10,000.",
    },
    {
      text: "When interim profit of a deceased partner is calculated on SALES basis: Last year sales Rs. 8,00,000, profit Rs. 1,00,000; current sales till death Rs. 1,50,000; deceased partner share 4/10. Interim profit is:",
      options: ["Rs. 18,750", "Rs. 7,500", "Rs. 15,000", "Rs. 6,000"],
      correct: "B",
      topic: "Retirement Loan & Death Executor",
      explanation:
        "Profit % = 12.5%; 12.5% of 1,50,000 = 18,750; 4/10 of 18,750 = Rs. 7,500.",
    },
    {
      text: "If Profit & Loss Suspense A/c is used to credit a deceased partner's interim profit when remaining partners CHANGE their mutual PSR, P&L Suspense A/c is closed by debiting:",
      options: [
        "Gaining Partners' Capital A/cs in gaining ratio",
        "All partners in old PSR",
        "Revaluation A/c",
        "Executor's A/c",
      ],
      correct: "A",
      topic: "Retirement Loan & Death Executor",
      explanation:
        "Gaining Partners' Capital A/c Dr. (in gaining ratio) To Profit & Loss Suspense A/c.",
    },
    {
      text: "Mahinder retires with Rs. 60,000 due, payable in 4 equal yearly principal instalments (Rs. 15,000 each) + 12% p.a. interest on unpaid balance. Interest for Year 2 (after paying Rs. 15,000 principal in Year 1) is:",
      options: ["Rs. 7,200", "Rs. 5,400", "Rs. 3,600", "Rs. 1,800"],
      correct: "B",
      topic: "Retirement Loan & Death Executor",
      explanation:
        "Unpaid balance in Year 2 = 60,000 - 15,000 = 45,000. 12% of 45,000 = Rs. 5,400.",
    },
    {
      text: "When existing partners change their PSR from 8:5:3 to 5:6:5, A loses 3/16 while B and C gain 1/16 and 2/16. How is goodwill adjusted?",
      options: [
        "B and C are debited in 1:2; A is credited for 3/16 of goodwill",
        "A is debited; B and C are credited",
        "All are debited",
        "No adjustment",
      ],
      correct: "A",
      topic: "Sacrificing & Gaining Ratios",
      explanation:
        "Gaining partners (B and C) compensate sacrificing partner (A).",
    },
    {
      text: "P, Q and R (3:2:1) settle retiring R (adjusted capital Rs. 60,000) by paying Rs. 75,000 lump sum. What is the journal entry for the Rs. 15,000 hidden goodwill?",
      options: [
        "P's Capital Dr. 9,000, Q's Capital Dr. 6,000 To R's Capital 15,000",
        "R's Capital Dr. 15,000 To P 9,000, To Q 6,000",
        "Goodwill Dr. 15,000 To R 15,000",
        "No entry",
      ],
      correct: "A",
      topic: "Goodwill Valuation & AS 26",
      explanation:
        "P and Q gain in 3:2, so they compensate R for Rs. 15,000 hidden goodwill.",
    },
    {
      text: "On admission, if C brings Rs. 5,000 for goodwill and A & B (sacrificing ratio 3:2) withdraw it, the withdrawal entry is:",
      options: [
        "A's Capital Dr. 3,000, B's Capital Dr. 2,000 To Bank A/c 5,000",
        "Bank A/c Dr. 5,000 To A 3,000, To B 2,000",
        "Goodwill Dr. 5,000 To Bank 5,000",
        "No entry",
      ],
      correct: "A",
      topic: "Goodwill Valuation & AS 26",
      explanation:
        "Existing Partners' Capital A/cs Dr. To Bank A/c.",
    },
    {
      text: "On retirement, if a partner's capital account is adjusted to new PSR and he has a DEFICIENCY, he:",
      options: [
        "Brings in cash (Cash/Bank A/c Dr. To Partner's Capital A/c)",
        "Withdraws cash",
        "Transfers to Revaluation A/c",
        "Becomes insolvent",
      ],
      correct: "A",
      topic: "Capital Adjustments",
      explanation:
        "Deficiency in capital is made good by bringing in cash (or debiting Current A/c if agreed).",
    },
    {
      text: "Which account is debited when Provision for Doubtful Debts is DECREASED on retirement (e.g., from Rs. 400 to Rs. 300)?",
      options: [
        "Revaluation Account",
        "Provision for Doubtful Debts A/c (To Revaluation A/c)",
        "Debtors Account",
        "Partners' Capital Account",
      ],
      correct: "B",
      topic: "Revaluation & Accumulated Reserves",
      explanation:
        "Decrease in provision is a gain: Provision for Doubtful Debts A/c Dr. 100 To Revaluation A/c 100.",
    },
    {
      text: "In an Executor's Account, payment of an instalment (principal + interest) is recorded as:",
      options: [
        "Executor's A/c Dr. To Bank A/c",
        "Bank A/c Dr. To Executor's A/c",
        "Interest A/c Dr. To Bank A/c",
        "Executor's A/c Dr. To Capital A/c",
      ],
      correct: "A",
      topic: "Retirement Loan & Death Executor",
      explanation:
        "Paying an instalment reduces the Executor's liability: Executor's A/c Dr. To Bank A/c.",
    },
    {
      text: "Goodwill of a firm is Rs. 41,250 (2.5 years' purchase of 4-year average profit Rs. 16,500). B is admitted for 4/15 share. How much goodwill premium must B bring?",
      options: ["Rs. 16,500", "Rs. 11,000", "Rs. 41,250", "Rs. 10,000"],
      correct: "B",
      topic: "Goodwill Valuation & AS 26",
      explanation:
        "4/15 × 41,250 = Rs. 11,000.",
    },
    {
      text: "Which of the following does NOT cause reconstitution of a partnership firm?",
      options: [
        "Admission of a partner",
        "Change in profit-sharing ratio",
        "Retirement or death of a partner",
        "Opening a new bank account for the firm",
      ],
      correct: "D",
      topic: "Sacrificing & Gaining Ratios",
      explanation:
        "Reconstitution occurs when the partnership agreement changes (admission, retirement, death, change in PSR).",
    },
  ]
);

const basicsDissolutionMega = buildSeedEntry(
  {
    id: "acc12-basics-dissolution-mega",
    slug: "class-12-accountancy-basics-dissolution-mega-mock-ch1-ch4",
    title: "Partnership Basics & Dissolution Mega Mock (Chapters 1 & 4)",
    difficulty: "Advanced",
    durationMinutes: 45,
    description:
      "30-question multi-chapter mock test covering Chapter 1 (Partnership Act 1932, Capitals, IoC, IoD, Guarantee, Past Adjustments) and Chapter 4 (Sec 39/48/49, Realisation A/c, Dissolution).",
    topics: [
      "Partnership Act 1932 & Capital Accounts",
      "IoC, IoD, Guarantee & Past Adjustments",
      "Modes of Dissolution & Sec 48/49",
      "Realisation Account & Creditors",
      "Realisation Expenses & Final Settlement",
    ],
    tags: ["Class 12", "Accountancy", "Partnership Basics", "Dissolution", "Mega Mock"],
  },
  [
    {
      text: "Section 4 of the Indian Partnership Act, 1932 highlights 'mutual agency', meaning:",
      options: [
        "Each partner is both principal and agent for all other partners",
        "Only active partners bind the firm",
        "Partners have limited liability",
        "Firm has a separate legal entity",
      ],
      correct: "A",
      topic: "Partnership Act 1932 & Capital Accounts",
      explanation:
        "Mutual agency means each partner can bind others by his acts and is bound by others' acts.",
    },
    {
      text: "If the Partnership Deed is silent, interest on partner's loan is allowed @ _____, and interest on capital is _____.",
      options: [
        "6% p.a.; Not allowed",
        "6% p.a.; 6% p.a.",
        "12% p.a.; Not allowed",
        "Not allowed; 6% p.a.",
      ],
      correct: "A",
      topic: "Partnership Act 1932 & Capital Accounts",
      explanation:
        "Silent deed: 6% p.a. on partner's loan; no interest on capital.",
    },
    {
      text: "Under Fixed Capital Method, where is 'Interest on Drawings' recorded?",
      options: [
        "Debit side of Partner's Capital A/c",
        "Debit side of Partner's Current A/c",
        "Credit side of Partner's Current A/c",
        "Debit side of P&L Appropriation A/c",
      ],
      correct: "B",
      topic: "Partnership Act 1932 & Capital Accounts",
      explanation:
        "Under fixed capital method, drawings and interest on drawings are debited to Partner's Current A/c.",
    },
    {
      text: "If a partner withdraws a fixed sum on the FIRST day of every month, interest on total drawings is charged for:",
      options: ["5.5 months", "6 months", "6.5 months", "7.5 months"],
      correct: "C",
      topic: "IoC, IoD, Guarantee & Past Adjustments",
      explanation:
        "(12 + 1) / 2 = 6.5 months.",
    },
    {
      text: "If a partner withdraws Rs. 30,000 at the END of each quarter, interest on total Rs. 1,20,000 @ 8% p.a. is:",
      options: ["Rs. 6,000", "Rs. 3,600", "Rs. 4,800", "Rs. 2,400"],
      correct: "B",
      topic: "IoC, IoD, Guarantee & Past Adjustments",
      explanation:
        "Average period for end of each quarter = 4.5 months. 1,20,000 × 8/100 × 4.5/12 = Rs. 3,600.",
    },
    {
      text: "When dates of withdrawal are NOT given for total annual drawings of Rs. 60,000, interest @ 8% p.a. is:",
      options: ["Rs. 4,800", "Rs. 2,400", "Rs. 2,600", "Rs. 2,200"],
      correct: "B",
      topic: "IoC, IoD, Guarantee & Past Adjustments",
      explanation:
        "6 months average period is assumed: 60,000 × 8% × 6/12 = Rs. 2,400.",
    },
    {
      text: "When total interest on capital due is Rs. 28,000 (12,000 + 16,000) and available profit is only Rs. 14,000, the partners receive:",
      options: [
        "Rs. 7,000 each",
        "Rs. 6,000 and Rs. 8,000 (in ratio of IoC 3:4)",
        "Rs. 12,000 and Rs. 16,000",
        "Nil",
      ],
      correct: "B",
      topic: "IoC, IoD, Guarantee & Past Adjustments",
      explanation:
        "Available profit is distributed in the ratio of interest on capital due.",
    },
    {
      text: "Madhulika and Rakshita (2:3) admit Kanishka (1/6) with guaranteed Rs. 25,000. Profit is Rs. 1,20,000 (new PSR 2:3:1). Kanishka gets Rs. 20,000 normally. Deficiency Rs. 5,000 borne in 2:3 gives Madhulika:",
      options: ["Rs. 38,000", "Rs. 40,000", "Rs. 57,000", "Rs. 35,000"],
      correct: "A",
      topic: "IoC, IoD, Guarantee & Past Adjustments",
      explanation:
        "Madhulika bears 2/5 × 5,000 = 2,000 -> 40,000 - 2,000 = Rs. 38,000.",
    },
    {
      text: "Rameez and Zaheer (1:1, capitals Rs. 50,000 and Rs. 1,00,000) omitted IoC @ 6% p.a. What is the single adjustment entry?",
      options: [
        "Rameez Dr. 1,500 To Zaheer 1,500",
        "Zaheer Dr. 1,500 To Rameez 1,500",
        "Rameez Dr. 3,000 To Zaheer 3,000",
        "No entry",
      ],
      correct: "A",
      topic: "IoC, IoD, Guarantee & Past Adjustments",
      explanation:
        "Rameez gets 3,000 IoC vs 4,500 excess profit = Dr. 1,500; Zaheer gets 6,000 vs 4,500 = Cr. 1,500.",
    },
    {
      text: "Closing capitals of Josh and Krish (3:1) are Rs. 1,50,000 and Rs. 75,000. Drawings were Rs. 20,000 and Rs. 5,000; Profit Rs. 16,000 was credited in 3:1; Krish brought Rs. 16,000 additional capital. Krish's Opening Capital is:",
      options: ["Rs. 75,000", "Rs. 60,000", "Rs. 76,000", "Rs. 64,000"],
      correct: "B",
      topic: "IoC, IoD, Guarantee & Past Adjustments",
      explanation:
        "75,000 + 5,000 (drawings) - 4,000 (profit) - 16,000 (additional capital) = Rs. 60,000.",
    },
    {
      text: "Which statement is TRUE regarding Section 39 of the Partnership Act, 1932?",
      options: [
        "Dissolution of partnership between all partners is called dissolution of the firm",
        "Retirement of one partner is dissolution of the firm",
        "Dissolution of partnership always closes the books",
        "Dissolution of firm does not dissolve partnership",
      ],
      correct: "A",
      topic: "Modes of Dissolution & Sec 48/49",
      explanation:
        "Section 39 defines dissolution of the firm as dissolution of partnership between ALL partners.",
    },
    {
      text: "Which of the following is NOT a mode of compulsory dissolution?",
      options: [
        "Business becomes illegal",
        "All partners except one become insolvent",
        "A partner becomes an alien enemy due to war",
        "One partner decides to retire",
      ],
      correct: "D",
      topic: "Modes of Dissolution & Sec 48/49",
      explanation:
        "Retirement of one partner causes reconstitution (or dissolution by agreement/notice), not compulsory dissolution.",
    },
    {
      text: "Under Section 48(b), what is the correct order of payment on dissolution?",
      options: [
        "Third-party debts -> Partner's Loan -> Partner's Capital -> Residue in PSR",
        "Partner's Loan -> Third-party debts -> Partner's Capital",
        "Partner's Capital -> Partner's Loan -> Third-party debts",
        "Third-party debts -> Partner's Capital -> Partner's Loan",
      ],
      correct: "A",
      topic: "Modes of Dissolution & Sec 48/49",
      explanation:
        "Outside creditors first, then partner's loan, then partner's capital, then residue in PSR.",
    },
    {
      text: "Under Section 49, firm property is applied first to _____, and partner's private property is applied first to _____.",
      options: [
        "Firm's debts; Partner's private debts",
        "Partner's private debts; Firm's debts",
        "Partner's capital; Firm's debts",
        "General reserve; Private debts",
      ],
      correct: "A",
      topic: "Modes of Dissolution & Sec 48/49",
      explanation:
        "Firm assets pay firm debts first; private assets pay private debts first.",
    },
    {
      text: "On dissolution, Provision for Doubtful Debts is transferred to:",
      options: [
        "Debit side of Realisation A/c",
        "Credit side of Realisation A/c (while Debtors are transferred at gross value to Debit side)",
        "Partners' Capital A/cs",
        "Bank A/c",
      ],
      correct: "B",
      topic: "Realisation Account & Creditors",
      explanation:
        "Debtors go to Dr. at gross value; Provision for doubtful debts goes to Cr. of Realisation A/c.",
    },
    {
      text: "Which of the following is NOT transferred to Realisation Account?",
      options: [
        "Bank Overdraft",
        "Goodwill",
        "Cash at Bank and Partner's Loan A/c",
        "Mrs. Ashwani's Loan",
      ],
      correct: "C",
      topic: "Realisation Account & Creditors",
      explanation:
        "Cash/Bank and Partner's own Loan A/c are never transferred to Realisation A/c.",
    },
    {
      text: "If creditors of Rs. 20,000 are transferred to Realisation A/c and no information is given about their payment, they are:",
      options: [
        "Paid in full (Rs. 20,000)",
        "Ignored",
        "Paid at 50%",
        "Credited to Capital A/c",
      ],
      correct: "A",
      topic: "Realisation Account & Creditors",
      explanation:
        "External liabilities transferred to Realisation A/c are assumed paid in full unless stated otherwise.",
    },
    {
      text: "A creditor of Rs. 10,000 accepts equipment worth Rs. 8,000 and Rs. 2,000 cash. What entry is passed?",
      options: [
        "Realisation A/c Dr. 2,000 To Bank A/c 2,000",
        "Realisation A/c Dr. 10,000 To Bank A/c 10,000",
        "No entry",
        "Equipment A/c Dr. 8,000 To Creditors 8,000",
      ],
      correct: "A",
      topic: "Realisation Account & Creditors",
      explanation:
        "Only the cash portion (Rs. 2,000) is recorded.",
    },
    {
      text: "A creditor of Rs. 90,000 accepts Buildings worth Rs. 1,20,000 and pays Rs. 30,000 cash to the firm. What entry is passed?",
      options: [
        "Bank A/c Dr. 30,000 To Realisation A/c 30,000",
        "Realisation A/c Dr. 30,000 To Bank A/c 30,000",
        "No entry",
        "Buildings Dr. 1,20,000 To Bank 1,20,000",
      ],
      correct: "A",
      topic: "Realisation Account & Creditors",
      explanation:
        "Cash received from creditor for excess asset value is debited to Bank A/c and credited to Realisation A/c.",
    },
    {
      text: "Unrecorded asset sold for Rs. 5,500 on dissolution is recorded as:",
      options: [
        "Bank A/c Dr. 5,500 To Realisation A/c 5,500",
        "Realisation A/c Dr. 5,500 To Bank A/c 5,500",
        "Asset A/c Dr. 5,500 To Capital A/c 5,500",
        "No entry",
      ],
      correct: "A",
      topic: "Realisation Account & Creditors",
      explanation:
        "Sale of unrecorded asset is credited to Realisation A/c.",
    },
    {
      text: "Unrecorded liability of Rs. 3,200 paid on dissolution is recorded as:",
      options: [
        "Realisation A/c Dr. 3,200 To Bank A/c 3,200",
        "Bank A/c Dr. 3,200 To Realisation A/c 3,200",
        "Partners' Capital A/c Dr. 3,200 To Bank A/c 3,200",
        "No entry",
      ],
      correct: "A",
      topic: "Realisation Account & Creditors",
      explanation:
        "Payment of unrecorded liability is debited to Realisation A/c.",
    },
    {
      text: "When a partner agrees to bear realisation expenses, and the FIRM pays Rs. 9,500 on his behalf, the entry is:",
      options: [
        "Realisation A/c Dr. 9,500 To Bank A/c 9,500",
        "Partner's Capital A/c Dr. 9,500 To Bank A/c 9,500",
        "Partner's Capital A/c Dr. 9,500 To Realisation A/c 9,500",
        "No entry",
      ],
      correct: "B",
      topic: "Realisation Expenses & Final Settlement",
      explanation:
        "The expense is the partner's personal obligation, so his Capital A/c is debited when firm pays.",
    },
    {
      text: "Amit, a partner, is appointed to realise assets for Rs. 4,000 (bearing expenses). Actual expenses were Rs. 3,000 (paid by Amit). What is debited to Realisation A/c?",
      options: ["Rs. 4,000", "Rs. 3,000", "Rs. 7,000", "Rs. 1,000"],
      correct: "A",
      topic: "Realisation Expenses & Final Settlement",
      explanation:
        "Only the agreed remuneration/cost of Rs. 4,000 is debited to Realisation A/c (To Amit's Capital A/c).",
    },
    {
      text: "When a partner takes responsibility to pay a third-party liability (e.g., Sonu agrees to pay Loan Rs. 12,000), the entry is:",
      options: [
        "Realisation A/c Dr. 12,000 To Sonu's Capital A/c 12,000",
        "Sonu's Capital A/c Dr. 12,000 To Realisation A/c 12,000",
        "Loan A/c Dr. 12,000 To Bank A/c 12,000",
        "No entry",
      ],
      correct: "A",
      topic: "Realisation Expenses & Final Settlement",
      explanation:
        "Realisation A/c is debited and Sonu's Capital A/c is credited.",
    },
    {
      text: "General Reserve on dissolution is transferred to:",
      options: [
        "Realisation A/c",
        "Partners' Capital Accounts in their profit-sharing ratio",
        "Bank A/c",
        "Creditors",
      ],
      correct: "B",
      topic: "Realisation Expenses & Final Settlement",
      explanation:
        "Accumulated reserves belong to partners in their profit-sharing ratio.",
    },
    {
      text: "Profit & Loss debit balance (fictitious asset) on dissolution is transferred to:",
      options: [
        "Debit side of Realisation A/c",
        "Debit side of Partners' Capital Accounts in their profit-sharing ratio",
        "Credit side of Partners' Capital Accounts",
        "Bank A/c",
      ],
      correct: "B",
      topic: "Realisation Expenses & Final Settlement",
      explanation:
        "Accumulated losses are debited to Partners' Capital Accounts in PSR.",
    },
    {
      text: "If a partner's Capital Account shows a debit balance of Rs. 1,40,120 after all adjustments on dissolution, he:",
      options: [
        "Brings in Rs. 1,40,120 cash (Bank A/c Dr. To Partner's Capital A/c)",
        "Is paid Rs. 1,40,120",
        "Transfers it to Realisation A/c",
        "Leaves it unpaid",
      ],
      correct: "A",
      topic: "Realisation Expenses & Final Settlement",
      explanation:
        "Debit balance means the partner owes money to the firm and brings in cash.",
    },
    {
      text: "If a firm has 'Loan to Ashu' (a partner) of Rs. 10,000 on the Assets side on dissolution, it is:",
      options: [
        "Transferred to Realisation A/c",
        "Recovered in cash (Bank A/c Dr. 10,000 To Loan to Ashu A/c 10,000)",
        "Written off",
        "Credited to General Reserve",
      ],
      correct: "B",
      topic: "Realisation Expenses & Final Settlement",
      explanation:
        "Loan to a partner is recovered directly via Bank A/c (or adjusted against his capital).",
    },
    {
      text: "Interest on Partner's Capital is an _____ of profit, whereas Interest on Partner's Loan is a _____ against profit.",
      options: [
        "Appropriation; Charge",
        "Charge; Appropriation",
        "Asset; Liability",
        "Expense; Income",
      ],
      correct: "A",
      topic: "Partnership Act 1932 & Capital Accounts",
      explanation:
        "Interest on capital is an appropriation (allowed only out of profits); interest on partner's loan is a charge (payable even in loss).",
    },
    {
      text: "On dissolution, all accounts of the firm (Realisation, Capital, Loan, Bank/Cash) are:",
      options: [
        "Carried forward to next year",
        "Closed completely (Bank A/c tallies with zero balance)",
        "Transferred to Revaluation A/c",
        "Audited for admission",
      ],
      correct: "B",
      topic: "Realisation Expenses & Final Settlement",
      explanation:
        "Dissolution closes all books of account completely.",
    },
  ]
);

const partnershipGrandMock = buildSeedEntry(
  {
    id: "acc12-partnership-grand",
    slug: "class-12-accountancy-partnership-accounts-grand-mock",
    title: "Complete Class 12 Accountancy: Partnership Accounts Grand Mock (All 4 Chapters)",
    difficulty: "Advanced",
    durationMinutes: 60,
    isFeatured: true,
    negativeMarkingNote:
      "Competitive exam pattern: +4 marks for each correct answer and -1 mark for each wrong answer (160 total marks across all 4 Partnership chapters).",
    description:
      "Flagship 40-question full-syllabus grand mock (10 questions from each of the 4 NCERT Partnership chapters: Basic Concepts, Admission, Retirement/Death, and Dissolution) with +4/-1 marking.",
    topics: [
      "Chapter 1: Partnership Basic Concepts",
      "Chapter 2: Admission of a Partner",
      "Chapter 3: Retirement & Death of a Partner",
      "Chapter 4: Dissolution of Partnership Firm",
    ],
    tags: [
      "Class 12",
      "Accountancy",
      "Partnership Accounts",
      "Grand Mock",
      "All 4 Chapters",
      "Board & CUET",
    ],
  },
  [
    // Chapter 1: 10 Qs
    {
      text: "[Ch 1] Maximum number of partners prescribed by the Central Government under Section 464 of Companies Act, 2013 is:",
      options: ["20", "50", "100", "No limit"],
      correct: "B",
      topic: "Chapter 1: Partnership Basic Concepts",
      explanation: "Central Government has prescribed 50 as the maximum limit.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 1] When the Partnership Deed is silent, interest on a partner's loan to the firm is allowed at:",
      options: ["Nil", "6% p.a.", "8% p.a.", "12% p.a."],
      correct: "B",
      topic: "Chapter 1: Partnership Basic Concepts",
      explanation: "Indian Partnership Act, 1932 allows 6% p.a. on partner's loan.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 1] Under Fixed Capital Method, salary and commission payable to a partner are credited to:",
      options: [
        "Partner's Capital A/c",
        "Partner's Current A/c",
        "Profit & Loss A/c",
        "Loan A/c",
      ],
      correct: "B",
      topic: "Chapter 1: Partnership Basic Concepts",
      explanation: "All routine adjustments go to Partner's Current A/c under fixed capital method.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 1] If a partner withdraws Rs. 2,000 at the BEGINNING of every month for 12 months, interest @ 10% p.a. is:",
      options: ["Rs. 1,100", "Rs. 1,200", "Rs. 1,300", "Rs. 2,400"],
      correct: "C",
      topic: "Chapter 1: Partnership Basic Concepts",
      explanation: "24,000 × 10/100 × 6.5/12 = Rs. 1,300.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 1] Average period for calculating interest on drawings when a fixed amount is withdrawn at the END of each quarter is:",
      options: ["7.5 months", "6 months", "5.5 months", "4.5 months"],
      correct: "D",
      topic: "Chapter 1: Partnership Basic Concepts",
      explanation: "(9 + 0) / 2 = 4.5 months.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 1] If a firm incurs a net loss during the year, Interest on Capital (as an appropriation) is:",
      options: [
        "Allowed in full",
        "Allowed @ 6% p.a.",
        "Not allowed",
        "Allowed only to active partners",
      ],
      correct: "C",
      topic: "Chapter 1: Partnership Basic Concepts",
      explanation: "Appropriations like IoC and salary are not allowed when the firm suffers a loss.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 1] X, Y and Z (3:2:1) guarantee Z minimum Rs. 8,000. Net profit is Rs. 30,000. How much do X and Y receive?",
      options: [
        "X Rs. 15,000; Y Rs. 10,000",
        "X Rs. 13,200; Y Rs. 8,800",
        "X Rs. 13,500; Y Rs. 8,500",
        "X Rs. 14,000; Y Rs. 8,000",
      ],
      correct: "B",
      topic: "Chapter 1: Partnership Basic Concepts",
      explanation:
        "Normal: 15,000; 10,000; 5,000. Z's deficiency 3,000 borne in 3:2 (1,800 and 1,200) -> X 13,200, Y 8,800.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 1] After closing accounts, it was found IoC @ 5% p.a. on fixed capitals of Azad (40,000) and Benny (80,000) (equal partners) was omitted. Adjustment entry is:",
      options: [
        "Azad's Current A/c Dr. 1,000 To Benny's Current A/c 1,000",
        "Benny's Current A/c Dr. 1,000 To Azad's Current A/c 1,000",
        "Azad Dr. 2,000 To Benny 2,000",
        "No entry",
      ],
      correct: "A",
      topic: "Chapter 1: Partnership Basic Concepts",
      explanation: "IoC 2,000 vs 4,000 (total 6,000 shared 3,000 each) -> Azad Dr. 1,000, Benny Cr. 1,000.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 1] Rent paid to a partner for use of his personal building as firm's godown is:",
      options: [
        "An appropriation of profit",
        "A charge against profit (debited to P&L A/c)",
        "Debited to Partner's Capital A/c",
        "Added to Goodwill",
      ],
      correct: "B",
      topic: "Chapter 1: Partnership Basic Concepts",
      explanation: "Rent to a partner is a business expense (charge against profits).",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 1] In the absence of specific instructions, partners' capital accounts are maintained under:",
      options: [
        "Fixed Capital Method",
        "Fluctuating Capital Method",
        "Loan Account Method",
        "Current Account Method",
      ],
      correct: "B",
      topic: "Chapter 1: Partnership Basic Concepts",
      explanation: "Fluctuating capital method is the default when no instruction is given.",
      marks: 4,
      negativeMarks: 1,
    },
    // Chapter 2: 10 Qs
    {
      text: "[Ch 2] A and B (3:2) admit C for 1/6 share. The new profit-sharing ratio is:",
      options: ["3 : 2 : 1", "9 : 6 : 2", "5 : 3 : 2", "6 : 4 : 3"],
      correct: "A",
      topic: "Chapter 2: Admission of a Partner",
      explanation: "Remaining 5/6 in 3:2 -> 3/6, 2/6, 1/6 = 3:2:1.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 2] Rohit and Mohit (5:3) admit Bijoy for 1/7 share; new PSR is 4:2:1. Sacrificing ratio is:",
      options: ["5 : 3", "4 : 2", "3 : 5", "1 : 1"],
      correct: "C",
      topic: "Chapter 2: Admission of a Partner",
      explanation: "5/8 - 4/7 = 3/56; 3/8 - 2/7 = 5/56 -> 3:5.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 2] According to AS 26, internally generated goodwill:",
      options: [
        "Must be shown on Assets side",
        "Should NOT be recognised as an asset in the books",
        "Is written off over 10 years",
        "Is credited to Revaluation A/c",
      ],
      correct: "B",
      topic: "Chapter 2: Admission of a Partner",
      explanation: "AS 26 prohibits recognising internally generated goodwill as an asset.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 2] Capital employed = Rs. 2,00,000; NRR = 15%; Actual profit = Rs. 48,000. Goodwill at 3 years' purchase of super profit is:",
      options: ["Rs. 18,000", "Rs. 54,000", "Rs. 30,000", "Rs. 90,000"],
      correct: "B",
      topic: "Chapter 2: Admission of a Partner",
      explanation: "Super profit = 48,000 - 30,000 = 18,000; Goodwill = 18,000 × 3 = Rs. 54,000.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 2] Average profit = Rs. 1,00,000; Net Assets = Rs. 8,20,000; NRR = 10%. Goodwill by Capitalisation Method is:",
      options: ["Rs. 1,80,000", "Rs. 10,00,000", "Rs. 8,20,000", "Rs. 82,000"],
      correct: "A",
      topic: "Chapter 2: Admission of a Partner",
      explanation: "10,00,000 - 8,20,000 = Rs. 1,80,000.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 2] When a new partner does NOT bring his share of goodwill in cash, it is debited to:",
      options: [
        "New Partner's Capital A/c",
        "New Partner's Current A/c",
        "Old Partners' Capital A/cs",
        "Revaluation A/c",
      ],
      correct: "B",
      topic: "Chapter 2: Admission of a Partner",
      explanation: "Unpaid goodwill is debited to Incoming Partner's Current A/c.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 2] Hem and Nem (capitals 80,000 and 50,000) admit Sam for 1/5 share with Rs. 60,000 capital. Hidden goodwill of the firm is:",
      options: ["Rs. 22,000", "Rs. 1,10,000", "Rs. 3,00,000", "Rs. 1,90,000"],
      correct: "B",
      topic: "Chapter 2: Admission of a Partner",
      explanation: "Implied capital 3,00,000 - Actual 1,90,000 = Rs. 1,10,000.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 2] On admission, General Reserve and P&L (Cr.) are transferred to:",
      options: [
        "Old partners in old PSR",
        "All partners in new PSR",
        "Revaluation A/c",
        "New partner only",
      ],
      correct: "A",
      topic: "Chapter 2: Admission of a Partner",
      explanation: "Accumulated profits belong to old partners in old PSR.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 2] On admission, a decrease in the value of an asset is:",
      options: [
        "Credited to Revaluation A/c",
        "Debited to Revaluation A/c",
        "Debited to Bank A/c",
        "Credited to Capital A/c",
      ],
      correct: "B",
      topic: "Chapter 2: Admission of a Partner",
      explanation: "Decrease in asset is a loss debited to Revaluation A/c.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 2] A and B (2:1) admit C for 1/4 share with Rs. 20,000 capital. Adjusted capitals of A and B are Rs. 45,000 and Rs. 15,000. Adjusting capitals to new PSR (2:1:1), A and B must:",
      options: [
        "A withdraws Rs. 5,000; B brings Rs. 5,000",
        "A brings Rs. 5,000; B withdraws Rs. 5,000",
        "No change",
        "Both bring Rs. 5,000",
      ],
      correct: "A",
      topic: "Chapter 2: Admission of a Partner",
      explanation: "Total 80,000 -> A needs 40,000 (withdraws 5,000), B needs 20,000 (brings 5,000).",
      marks: 4,
      negativeMarks: 1,
    },
    // Chapter 3: 10 Qs
    {
      text: "[Ch 3] Rajender, Satish and Tejpal (2:2:1) have Satish retiring; Rajender and Tejpal share 3:2. Their gaining ratio is:",
      options: ["3 : 2", "2 : 1", "1 : 1", "2 : 2"],
      correct: "C",
      topic: "Chapter 3: Retirement & Death of a Partner",
      explanation: "3/5 - 2/5 = 1/5; 2/5 - 1/5 = 1/5 -> 1:1.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 3] On retirement, existing goodwill appearing in the Balance Sheet is written off by debiting:",
      options: [
        "All partners (including retiring partner) in old PSR",
        "Continuing partners in gaining ratio",
        "Retiring partner only",
        "Revaluation A/c",
      ],
      correct: "A",
      topic: "Chapter 3: Retirement & Death of a Partner",
      explanation: "Existing goodwill is written off in old PSR among all partners.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 3] Keshav, Nirmal and Pankaj (4:3:2) have Nirmal retiring; goodwill is Rs. 72,000; Keshav and Pankaj share 5:3. Gaining ratio is:",
      options: ["5 : 3", "4 : 2", "13 : 11", "11 : 13"],
      correct: "C",
      topic: "Chapter 3: Retirement & Death of a Partner",
      explanation: "5/8 - 4/9 = 13/72; 3/8 - 2/9 = 11/72 -> 13:11.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 3] Under Section 37 of Partnership Act 1932, an unpaid outgoing partner is entitled to:",
      options: [
        "6% p.a. interest or proportionate share of profits earned with his money",
        "12% p.a. interest",
        "No interest",
        "5% p.a. interest",
      ],
      correct: "A",
      topic: "Chapter 3: Retirement & Death of a Partner",
      explanation: "Section 37 provides 6% p.a. or profit share.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 3] On death of a partner, his Capital Account balance is transferred to:",
      options: [
        "Partner's Loan A/c",
        "Deceased Partner's Executor's A/c",
        "P&L Suspense A/c",
        "Bank A/c",
      ],
      correct: "B",
      topic: "Chapter 3: Retirement & Death of a Partner",
      explanation: "Transferred to Deceased Partner's Executor's A/c.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 3] Bakul, Champak and Darshan (5:4:1): Champak dies on June 30 (3 months). Previous year profit was Rs. 1,00,000. Champak's interim profit is:",
      options: ["Rs. 10,000", "Rs. 40,000", "Rs. 25,000", "Rs. 13,000"],
      correct: "A",
      topic: "Chapter 3: Retirement & Death of a Partner",
      explanation: "1,00,000 × 3/12 × 4/10 = Rs. 10,000.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 3] Which account is debited to give interim profit to a deceased partner when remaining partners keep their old mutual ratio?",
      options: [
        "Revaluation A/c",
        "Profit & Loss Suspense A/c",
        "Goodwill A/c",
        "General Reserve A/c",
      ],
      correct: "B",
      topic: "Chapter 3: Retirement & Death of a Partner",
      explanation: "Profit & Loss Suspense A/c Dr. To Deceased Partner's Capital A/c.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 3] P, Q and R (3:2:1) settle retiring R (due Rs. 60,000) with Rs. 75,000 lump sum. R's hidden goodwill is:",
      options: ["Rs. 15,000", "Rs. 60,000", "Rs. 75,000", "Rs. 90,000"],
      correct: "A",
      topic: "Chapter 3: Retirement & Death of a Partner",
      explanation: "75,000 - 60,000 = Rs. 15,000.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 3] Lalit, Pankaj and Rahul (4:3:3) have Lalit retiring (due Rs. 70,000). Pankaj (60,000) and Rahul (50,000) bring cash to pay Lalit and make their capitals equal (1:1). Total new capital and Pankaj's cash brought are:",
      options: [
        "Rs. 1,80,000; Rs. 30,000",
        "Rs. 1,10,000; Rs. 35,000",
        "Rs. 1,80,000; Rs. 40,000",
        "Rs. 1,40,000; Rs. 10,000",
      ],
      correct: "A",
      topic: "Chapter 3: Retirement & Death of a Partner",
      explanation: "Total = 60,000 + 50,000 + 70,000 = 1,80,000; each 90,000 -> Pankaj brings Rs. 30,000.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 3] Mahinder's Loan Rs. 60,000 is payable in 4 yearly instalments of Rs. 15,000 + 12% p.a. interest. Total paid in Year 1 is:",
      options: ["Rs. 22,200", "Rs. 20,400", "Rs. 15,000", "Rs. 19,754"],
      correct: "A",
      topic: "Chapter 3: Retirement & Death of a Partner",
      explanation: "15,000 + (12% of 60,000 = 7,200) = Rs. 22,200.",
      marks: 4,
      negativeMarks: 1,
    },
    // Chapter 4: 10 Qs
    {
      text: "[Ch 4] Under Section 39, dissolution of partnership between all partners is:",
      options: [
        "Reconstitution",
        "Dissolution of the firm",
        "Admission",
        "Compulsory retirement",
      ],
      correct: "B",
      topic: "Chapter 4: Dissolution of Partnership Firm",
      explanation: "Section 39 defines dissolution of the firm.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 4] Under Section 48(b), what is paid immediately AFTER third-party debts?",
      options: [
        "Partners' Capitals",
        "Partners' Loans / Advances",
        "General Reserve",
        "Realisation Profit",
      ],
      correct: "B",
      topic: "Chapter 4: Dissolution of Partnership Firm",
      explanation: "Third-party debts -> Partner's Loan -> Partner's Capital -> Residue.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 4] On dissolution of a firm, Bank Overdraft is transferred to:",
      options: [
        "Bank A/c",
        "Realisation A/c (Credit side)",
        "Cash A/c",
        "Capital A/c",
      ],
      correct: "B",
      topic: "Chapter 4: Dissolution of Partnership Firm",
      explanation: "Bank overdraft is an external liability transferred to Realisation A/c.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 4] On dissolution, Partner's Loan Account is:",
      options: [
        "Transferred to Realisation A/c",
        "Transferred to Capital A/c",
        "Paid separately via Bank A/c (NOT transferred to Realisation A/c)",
        "Ignored",
      ],
      correct: "C",
      topic: "Chapter 4: Dissolution of Partnership Firm",
      explanation: "Partner's Loan A/c is settled directly via Bank A/c.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 4] When a creditor accepts an asset (already in Realisation A/c) in FULL settlement of his claim:",
      options: [
        "Realisation A/c Dr. To Bank A/c",
        "No journal entry is required",
        "Creditor Dr. To Asset",
        "Bank Dr. To Realisation",
      ],
      correct: "B",
      topic: "Chapter 4: Dissolution of Partnership Firm",
      explanation: "No entry is passed for full settlement of a creditor by an asset.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 4] Unrecorded asset taken over by a partner is shown on:",
      options: [
        "Debit of Realisation A/c",
        "Credit of Realisation A/c",
        "Debit of Bank A/c",
        "Credit of Bank A/c",
      ],
      correct: "B",
      topic: "Chapter 4: Dissolution of Partnership Firm",
      explanation: "Partner's Capital A/c Dr. To Realisation A/c.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 4] Unrecorded liability paid on dissolution is shown on:",
      options: [
        "Debit of Realisation A/c",
        "Credit of Realisation A/c",
        "Debit of Bank A/c",
        "Credit of Capital A/c",
      ],
      correct: "A",
      topic: "Chapter 4: Dissolution of Partnership Firm",
      explanation: "Realisation A/c Dr. To Bank A/c.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 4] When realisation expenses are paid by the firm on behalf of a partner who agreed to bear them, they are debited to:",
      options: [
        "Realisation A/c",
        "Partner's Capital A/c",
        "Partner's Loan A/c",
        "Bank A/c",
      ],
      correct: "B",
      topic: "Chapter 4: Dissolution of Partnership Firm",
      explanation: "Partner's Capital A/c Dr. To Bank A/c.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 4] On dissolution, accumulated profits and General Reserve are transferred to:",
      options: [
        "Realisation A/c",
        "Partners' Capital Accounts in PSR",
        "Bank A/c",
        "Creditors",
      ],
      correct: "B",
      topic: "Chapter 4: Dissolution of Partnership Firm",
      explanation: "Reserves belong to partners in their profit-sharing ratio.",
      marks: 4,
      negativeMarks: 1,
    },
    {
      text: "[Ch 4] On dissolution, Partners' Capital Accounts are finally closed through:",
      options: [
        "Realisation A/c",
        "Bank / Cash Account",
        "Drawings A/c",
        "Loan A/c",
      ],
      correct: "B",
      topic: "Chapter 4: Dissolution of Partnership Firm",
      explanation: "Final settlement of partners' capitals is made through Bank/Cash A/c.",
      marks: 4,
      negativeMarks: 1,
    },
  ]
);

export const ACC_COMBINED_MOCKS: SeedTestEntry[] = [
  reconstitutionMega,
  basicsDissolutionMega,
  partnershipGrandMock,
];
