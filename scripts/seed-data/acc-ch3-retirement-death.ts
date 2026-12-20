import { buildSeedEntry, type SeedTestEntry } from "./types";

const accCh3Topic1 = buildSeedEntry(
  {
    id: "acc12-c3-t1",
    slug: "class-12-accountancy-c3-new-ratio-gaining-ratio-goodwill",
    title: "Retirement/Death: New Ratio, Gaining Ratio & Goodwill Treatment",
    difficulty: "Beginner",
    durationMinutes: 25,
    description:
      "Topic-wise test covering New PSR, Gaining Ratio formula, goodwill compensation (including sacrificing continuing partner), existing goodwill write-off, and hidden goodwill.",
    topics: [
      "New Profit Sharing Ratio",
      "Gaining Ratio",
      "Goodwill Adjustment on Retirement",
      "Sacrificing Continuing Partner",
      "Existing & Hidden Goodwill",
    ],
    tags: ["Class 12", "Accountancy", "Chapter 3", "Retirement", "Gaining Ratio", "Goodwill"],
  },
  [
    {
      text: "Abhishek, Rajat and Vivek share profits in 5:3:2. If Vivek retires and nothing is stated about the new profit-sharing ratio, what will be the New PSR and Gaining Ratio between Abhishek and Rajat?",
      options: [
        "New PSR 3:2, Gaining Ratio 3:2",
        "New PSR 5:3, Gaining Ratio 5:3",
        "New PSR 1:1, Gaining Ratio 5:3",
        "New PSR 5:2, Gaining Ratio 5:2",
      ],
      correct: "B",
      topic: "New Profit Sharing Ratio",
      explanation:
        "In the absence of any agreement, continuing partners acquire the retiring partner's share in their old ratio, so both New PSR and Gaining Ratio remain 5:3.",
    },
    {
      text: "What is the formula for Gaining Share of a continuing partner on retirement or death of a partner?",
      options: [
        "Old Share - New Share",
        "New Share - Old Share",
        "Old Share + Acquired Share",
        "New Share / Old Share",
      ],
      correct: "B",
      topic: "Gaining Ratio",
      explanation:
        "Gaining Share = New Share - Old Share.",
    },
    {
      text: "Rajender, Satish and Tejpal share profits in 2:2:1. After Satish's retirement, Rajender and Tejpal share profits in 3:2. What is their gaining ratio?",
      options: ["3 : 2", "2 : 1", "1 : 1", "2 : 2"],
      correct: "C",
      topic: "Gaining Ratio",
      explanation:
        "Rajender's gain = 3/5 - 2/5 = 1/5; Tejpal's gain = 2/5 - 1/5 = 1/5. Gaining ratio = 1:1.",
    },
    {
      text: "Anand, Bahadur and Chander are equal partners (1:1:1). On Chander's retirement, his share is acquired by Anand and Bahadur in 3:2. What is the New PSR?",
      options: ["8 : 7", "4 : 5", "3 : 2", "2 : 3"],
      correct: "A",
      topic: "New Profit Sharing Ratio",
      explanation:
        "Anand's new share = 1/3 + (3/5 × 1/3) = 1/3 + 3/15 = 8/15. Bahadur's new share = 1/3 + (2/5 × 1/3) = 1/3 + 2/15 = 7/15. Ratio = 8:7.",
    },
    {
      text: "Murli, Naveen and Omprakash share profits in 3/8, 1/2, 1/8. Murli retires and surrenders 2/3 of his share to Naveen and 1/3 to Omprakash. What is the New PSR?",
      options: ["3 : 1", "2 : 1", "4 : 1", "1 : 1"],
      correct: "A",
      topic: "New Profit Sharing Ratio",
      explanation:
        "Naveen gets 1/2 + (2/3 × 3/8) = 4/8 + 2/8 = 6/8. Omprakash gets 1/8 + 1/8 = 2/8. New PSR = 6:2 = 3:1.",
    },
    {
      text: "Kumar, Lakshya, Manoj and Naresh share profits in 3:2:1:4. Kumar retires and his share is acquired by Lakshya and Manoj in 3:2 (Naresh gets nothing). What is the Gaining Ratio among Lakshya, Manoj, and Naresh?",
      options: ["3 : 2 : 4", "3 : 2 : 0", "2 : 1 : 4", "19 : 11 : 20"],
      correct: "B",
      topic: "Gaining Ratio",
      explanation:
        "Only Lakshya and Manoj acquire Kumar's share in 3:2; Naresh neither gains nor sacrifices, so gaining ratio is 3:2:0.",
    },
    {
      text: "On retirement/death of a partner, when goodwill does NOT appear in the books, the retiring/deceased partner's share of goodwill is:",
      options: [
        "Credited to his Capital A/c by debiting Gaining Partners' Capital A/cs in their gaining ratio",
        "Debited to his Capital A/c",
        "Credited to all partners in old ratio",
        "Debited to Revaluation A/c",
      ],
      correct: "A",
      topic: "Goodwill Adjustment on Retirement",
      explanation:
        "Entry: Gaining Partners' Capital A/c Dr. (in gaining ratio) To Retiring/Deceased Partner's Capital A/c.",
    },
    {
      text: "Chaman, Raman and Suman share profits in 5:3:2. Raman retires and new PSR between Chaman and Suman is 1:1. Goodwill of the firm is Rs. 1,00,000. How is Raman's share of goodwill (Rs. 30,000) adjusted?",
      options: [
        "Debiting Chaman Rs. 15,000 and Suman Rs. 15,000",
        "Debiting only Suman's Capital A/c with Rs. 30,000 (since Chaman's share stays 5/10 = 1/2)",
        "Debiting Chaman Rs. 21,429 and Suman Rs. 8,571",
        "Debiting Raman Rs. 30,000",
      ],
      correct: "B",
      topic: "Goodwill Adjustment on Retirement",
      explanation:
        "Chaman's gain = 1/2 - 5/10 = 0 (no gain, no sacrifice). Suman's gain = 1/2 - 2/10 = 3/10. So Suman alone compensates Raman with Rs. 30,000.",
    },
    {
      text: "Deepa, Neeru and Shilpa share profits in 5:3:2. Neeru retires and new PSR between Deepa and Shilpa is 2:3. Goodwill is Rs. 1,20,000. Notice Deepa's share drops from 5/10 to 4/10 (sacrifice 1/10)! What is the goodwill entry?",
      options: [
        "Shilpa's Capital A/c Dr. 48,000 To Neeru's Capital 36,000, To Deepa's Capital 12,000",
        "Deepa Dr. 18,000, Shilpa Dr. 18,000 To Neeru 36,000",
        "Shilpa Dr. 36,000 To Neeru 36,000",
        "Deepa Dr. 12,000, Shilpa Dr. 24,000 To Neeru 36,000",
      ],
      correct: "A",
      topic: "Sacrificing Continuing Partner",
      explanation:
        "Shilpa gains 6/10 - 2/10 = 4/10 (= Rs. 48,000), compensating both Neeru (3/10 = Rs. 36,000) and Deepa (1/10 sacrifice = Rs. 12,000).",
    },
    {
      text: "Gobind, Hari and Pratap are partners. On Gobind's retirement, goodwill ALREADY appears in the Balance Sheet at Rs. 24,000. How is this existing goodwill written off?",
      options: [
        "By debiting all partners' capital accounts in their old profit-sharing ratio",
        "By debiting remaining partners' capital accounts in new PSR",
        "By debiting Gobind's capital account only",
        "By crediting Revaluation Account",
      ],
      correct: "A",
      topic: "Existing & Hidden Goodwill",
      explanation:
        "Existing goodwill appearing in the books is always written off among ALL partners (including the retiring partner) in their old profit-sharing ratio.",
    },
    {
      text: "Hanny, Pammy and Sunny (3:2:1) have existing goodwill Rs. 60,000 in books. Pammy retires; goodwill is valued at Rs. 84,000 and Hanny & Sunny share future profits in 2:1. How much net goodwill is credited to Pammy?",
      options: [
        "Rs. 28,000 Cr. (and Rs. 20,000 Dr. for existing goodwill write-off)",
        "Rs. 84,000 Cr.",
        "Rs. 60,000 Cr.",
        "Rs. 14,000 Cr.",
      ],
      correct: "A",
      topic: "Existing & Hidden Goodwill",
      explanation:
        "Existing goodwill Rs. 60,000 is written off in 3:2:1 (Pammy Dr. 20,000). Pammy's share of new goodwill = 2/6 × 84,000 = Rs. 28,000 Cr. (from Hanny 14,000 and Sunny 14,000).",
    },
    {
      text: "P, Q and R share profits in 3:2:1. R retires, and his adjusted capital after reserves and revaluation is Rs. 60,000. P and Q agree to pay him Rs. 75,000 in full settlement. What is R's Hidden Goodwill?",
      options: ["Rs. 60,000", "Rs. 75,000", "Rs. 15,000", "Rs. 90,000"],
      correct: "C",
      topic: "Existing & Hidden Goodwill",
      explanation:
        "Amount paid in excess of adjusted capital due (75,000 - 60,000 = Rs. 15,000) is R's share of hidden goodwill, debited to P & Q in their gaining ratio (3:2).",
    },
    {
      text: "Aparna, Manisha and Sonia share profits in 3:2:1. Manisha retires and goodwill is Rs. 1,80,000. Aparna and Sonia share future profits in 3:2. What is the goodwill entry?",
      options: [
        "Aparna Dr. 18,000, Sonia Dr. 42,000 To Manisha 60,000",
        "Aparna Dr. 36,000, Sonia Dr. 24,000 To Manisha 60,000",
        "Aparna Dr. 45,000, Sonia Dr. 15,000 To Manisha 60,000",
        "Manisha Dr. 60,000 To Aparna 36,000, To Sonia 24,000",
      ],
      correct: "A",
      topic: "Goodwill Adjustment on Retirement",
      explanation:
        "Manisha's share = 2/6 × 1,80,000 = 60,000. Gains: Aparna = 3/5 - 3/6 = 3/30; Sonia = 2/5 - 1/6 = 7/30. Gaining ratio 3:7 -> 18,000 and 42,000.",
    },
    {
      text: "Keshav, Nirmal and Pankaj (4:3:2) have Nirmal retiring; goodwill is Rs. 72,000; Keshav and Pankaj decide on 5:3. What is their gaining ratio?",
      options: ["5 : 3", "4 : 2", "13 : 11", "11 : 13"],
      correct: "C",
      topic: "Gaining Ratio",
      explanation:
        "Keshav: 5/8 - 4/9 = 13/72; Pankaj: 3/8 - 2/9 = 11/72. Gaining ratio = 13 : 11.",
    },
    {
      text: "Jaya, Kirti, Ekta and Shewata share profits in 2:1:2:1. Jaya retires, goodwill is Rs. 36,000, and Kirti, Ekta, Shewata share equally (1:1:1). Who compensates Jaya?",
      options: [
        "Kirti, Ekta and Shewata equally (Rs. 4,000 each)",
        "Kirti and Shewata equally (Rs. 6,000 each); Ekta neither gains nor sacrifices",
        "Ekta alone",
        "Kirti alone",
      ],
      correct: "B",
      topic: "Goodwill Adjustment on Retirement",
      explanation:
        "Ekta's share stays 1/3 = 2/6 (0 gain/sacrifice). Kirti and Shewata each gain 1/3 - 1/6 = 1/6, so they pay Jaya's Rs. 12,000 equally (Rs. 6,000 each).",
    },
  ]
);

const accCh3Topic2 = buildSeedEntry(
  {
    id: "acc12-c3-t2",
    slug: "class-12-accountancy-c3-revaluation-loan-capital-adjustment",
    title: "Retirement: Revaluation, Section 37 Loan & Capital Adjustment",
    difficulty: "Intermediate",
    durationMinutes: 25,
    description:
      "Topic-wise test covering Revaluation & Reserves on retirement, Section 37 options, Retiring Partner's Loan Account instalments, and all 3 Capital Adjustment cases.",
    topics: [
      "Revaluation & Accumulated Profits",
      "Section 37 & Settlement of Due Amount",
      "Retiring Partner's Loan Account",
      "Capital Adjustment (Fixed & Unspecified)",
      "Capital Adjustment (Paying Retiring Partner)",
    ],
    tags: ["Class 12", "Accountancy", "Chapter 3", "Section 37", "Loan Account", "Capital Adjustment"],
  },
  [
    {
      text: "At the time of retirement of a partner, Profit or Loss on Revaluation and Accumulated Reserves are transferred to:",
      options: [
        "Only continuing partners in new PSR",
        "ALL partners' capital accounts (including the retiring partner) in their old profit-sharing ratio",
        "Retiring partner only",
        "Retiring Partner's Loan Account directly",
      ],
      correct: "B",
      topic: "Revaluation & Accumulated Profits",
      explanation:
        "All partners (including the retiring/deceased partner) share revaluation gain/loss and accumulated reserves/losses in their old profit-sharing ratio.",
    },
    {
      text: "Under Section 37 of the Indian Partnership Act, 1932, if the amount due to an outgoing partner is NOT paid immediately and there is no agreement, the outgoing partner has an option to receive:",
      options: [
        "Interest @ 12% p.a.",
        "Either interest @ 6% p.a. till payment OR such share of profits earned with his/her money",
        "No interest or profit",
        "Only 5% interest",
      ],
      correct: "B",
      topic: "Section 37 & Settlement of Due Amount",
      explanation:
        "Section 37 gives the outgoing partner (or deceased partner's representatives) the option of 6% p.a. interest or a proportionate share of profits earned using their unpaid balance.",
    },
    {
      text: "Where is the balance of Retiring Partner's Loan Account shown in the Balance Sheet of the reconstituted firm?",
      options: [
        "Assets side",
        "Liabilities side until the last instalment is paid",
        "Deducted from Continuing Partners' Capitals",
        "Profit & Loss Appropriation A/c",
      ],
      correct: "B",
      topic: "Retiring Partner's Loan Account",
      explanation:
        "Retiring Partner's Loan A/c is an external-like obligation shown on the Liabilities side of the Balance Sheet until fully settled.",
    },
    {
      text: "Mahinder retires with Rs. 60,000 due, payable in 4 equal yearly instalments of principal (Rs. 15,000 each) PLUS interest @ 12% p.a. on unpaid balance. What is the total cash paid at the end of Year 1?",
      options: ["Rs. 15,000", "Rs. 22,200", "Rs. 20,400", "Rs. 19,754"],
      correct: "B",
      topic: "Retiring Partner's Loan Account",
      explanation:
        "Year 1 interest = 12% of 60,000 = Rs. 7,200. Total instalment = 15,000 + 7,200 = Rs. 22,200.",
    },
    {
      text: "In the above case (Rs. 60,000 loan, 12% p.a.), if paid in yearly instalments of Rs. 20,000 INCLUDING interest for the first 3 years and balance in 4th year, what is the balance carried down at the end of Year 1?",
      options: ["Rs. 45,000", "Rs. 47,200", "Rs. 40,000", "Rs. 32,864"],
      correct: "B",
      topic: "Retiring Partner's Loan Account",
      explanation:
        "60,000 + 7,200 (interest) - 20,000 (paid) = Rs. 47,200.",
    },
    {
      text: "Mitali, Indu and Geeta (5:3:2) have Geeta retiring. Machinery (Rs. 1,50,000) is valued at Rs. 1,40,000; Patents (Rs. 30,000) at Rs. 40,000; Buildings (Rs. 1,00,000) at Rs. 1,25,000. What is Geeta's share of Revaluation Profit?",
      options: ["Rs. 25,000", "Rs. 5,000", "Rs. 12,500", "Rs. 7,500"],
      correct: "B",
      topic: "Revaluation & Accumulated Profits",
      explanation:
        "Gains: Patents 10,000 + Buildings 25,000 = 35,000. Loss: Machinery 10,000. Net profit = 25,000. Geeta's 2/10 share = Rs. 5,000.",
    },
    {
      text: "Mohit, Neeraj and Sohan (2:1:1) have Neeraj retiring. New firm capital is fixed at Rs. 1,20,000 (new PSR 2:1). Adjusted capitals of Mohit and Sohan are Rs. 82,000 and Rs. 41,000. What is the cash adjustment?",
      options: [
        "Mohit withdraws Rs. 2,000; Sohan withdraws Rs. 1,000",
        "Mohit brings Rs. 2,000; Sohan brings Rs. 1,000",
        "Mohit withdraws Rs. 2,000; Sohan brings Rs. 1,000",
        "No adjustment",
      ],
      correct: "A",
      topic: "Capital Adjustment (Fixed & Unspecified)",
      explanation:
        "Required capitals: Mohit = 2/3 × 1,20,000 = 80,000; Sohan = 1/3 × 1,20,000 = 40,000. Both have excess (82,000 and 41,000), so they withdraw Rs. 2,000 and Rs. 1,000 respectively.",
    },
    {
      text: "Asha, Deepa and Lata (3:2:1) have Deepa retiring. Total capital of new firm is NOT specified; adjusted capitals of Asha and Lata are Rs. 1,60,000 and Rs. 80,000. They adjust capitals to new PSR (3:1). How much does Asha bring or withdraw?",
      options: [
        "Asha withdraws Rs. 20,000",
        "Asha brings in Rs. 20,000 (and Lata withdraws Rs. 20,000)",
        "Both bring Rs. 20,000",
        "No adjustment",
      ],
      correct: "B",
      topic: "Capital Adjustment (Fixed & Unspecified)",
      explanation:
        "Total capital = 1,60,000 + 80,000 = 2,40,000. In 3:1, Asha needs 1,80,000 (brings 20,000) and Lata needs 60,000 (withdraws 20,000).",
    },
    {
      text: "Lalit, Pankaj and Rahul (4:3:3) have Lalit retiring with Rs. 70,000 due. Adjusted capitals of Pankaj and Rahul are Rs. 60,000 and Rs. 50,000. They agree to bring in cash to pay Lalit AND make their capitals proportionate to their new PSR (1:1). How much cash does Pankaj bring?",
      options: ["Rs. 35,000", "Rs. 30,000", "Rs. 40,000", "Rs. 20,000"],
      correct: "B",
      topic: "Capital Adjustment (Paying Retiring Partner)",
      explanation:
        "Total capital of new firm = 60,000 + 50,000 + 70,000 = Rs. 1,80,000. Each needs Rs. 90,000. Pankaj brings 90,000 - 60,000 = Rs. 30,000 (and Rahul brings Rs. 40,000).",
    },
    {
      text: "In Shyam, Gagan and Ram's Balance Sheet, Employees' Provident Fund of Rs. 4,000 appears on the Liabilities side. On Gagan's retirement, how is Employees' Provident Fund treated?",
      options: [
        "Distributed among partners in old PSR like General Reserve",
        "NOT distributed; it is an external liability shown in the new Balance Sheet",
        "Credited to Revaluation A/c",
        "Paid to Gagan alone",
      ],
      correct: "B",
      topic: "Revaluation & Accumulated Profits",
      explanation:
        "Employees' Provident Fund is a statutory liability towards employees, NOT an accumulated profit/reserve, so it is never distributed among partners.",
    },
    {
      text: "When the firm does not have sufficient cash to pay the retiring partner and takes a Bank Overdraft to pay him off (as in Illustration 17: Cash Rs. 14,000, paid Neeraj Rs. 65,000, Mohit Rs. 2,000, Sohan Rs. 1,000), the Bank Overdraft appears on:",
      options: [
        "Assets side of new Balance Sheet",
        "Liabilities side of new Balance Sheet (Rs. 54,000)",
        "Debit of Revaluation A/c",
        "Credit of Neeraj's Loan A/c",
      ],
      correct: "B",
      topic: "Section 37 & Settlement of Due Amount",
      explanation:
        "68,000 paid - 14,000 opening bank = Rs. 54,000 bank overdraft, shown on the Liabilities side.",
    },
    {
      text: "Digvijay, Brijesh and Parakaram (2:2:1) have Brijesh retiring. Bad debts Rs. 2,000 written off and Patents (Rs. 9,000) considered valueless. What is the loss on Revaluation?",
      options: ["Rs. 11,000", "Rs. 9,000", "Rs. 2,000", "Rs. 7,000"],
      correct: "A",
      topic: "Revaluation & Accumulated Profits",
      explanation:
        "2,000 + 9,000 = Rs. 11,000 loss on Revaluation.",
    },
    {
      text: "Naresh, Raj Kumar and Bishwajeet (1:1:1) have General Reserve Rs. 36,000 and P&L (Dr.) Rs. 15,000 on Raj Kumar's retirement. What is the net credit to Raj Kumar's Capital A/c from these?",
      options: ["Rs. 12,000", "Rs. 7,000", "Rs. 5,000", "Rs. 21,000"],
      correct: "B",
      topic: "Revaluation & Accumulated Profits",
      explanation:
        "Net accumulated profit = 36,000 - 15,000 = Rs. 21,000; Raj Kumar's 1/3 share = Rs. 7,000.",
    },
    {
      text: "When a retiring partner's whole amount due is transferred to his Loan Account, the journal entry is:",
      options: [
        "Retiring Partner's Loan A/c Dr. To Retiring Partner's Capital A/c",
        "Retiring Partner's Capital A/c Dr. To Retiring Partner's Loan A/c",
        "Retiring Partner's Capital A/c Dr. To Bank A/c",
        "Realisation A/c Dr. To Loan A/c",
      ],
      correct: "B",
      topic: "Section 37 & Settlement of Due Amount",
      explanation:
        "Transferring due capital balance to Loan A/c: Retiring Partner's Capital A/c Dr. To Retiring Partner's Loan A/c.",
    },
    {
      text: "In Pankaj, Naresh and Saurabh (3:2:1), Naresh retires on Sept 30, 2017 (6 months into the year). Last year's profit was Rs. 60,000. Naresh's share of intervening profit is:",
      options: ["Rs. 20,000", "Rs. 10,000", "Rs. 15,000", "Rs. 5,000"],
      correct: "B",
      topic: "Revaluation & Accumulated Profits",
      explanation:
        "60,000 × 6/12 × 2/6 = Rs. 10,000.",
    },
  ]
);

const accCh3Topic3 = buildSeedEntry(
  {
    id: "acc12-c3-t3",
    slug: "class-12-accountancy-c3-death-of-partner-executor",
    title: "Death of a Partner: Intervening Profit, P&L Suspense & Executor's A/c",
    difficulty: "Intermediate",
    durationMinutes: 25,
    description:
      "Topic-wise test covering death of a partner, calculating interim profit (last year, average profit, and sales basis), P&L Suspense A/c, and Executor's Account.",
    topics: [
      "Claims of Deceased Partner",
      "Interim Profit (Time Basis)",
      "Interim Profit (Sales Basis)",
      "Profit & Loss Suspense A/c",
      "Deceased Partner's Executor's Account",
    ],
    tags: ["Class 12", "Accountancy", "Chapter 3", "Death of Partner", "Executor"],
  },
  [
    {
      text: "What is the key practical difference in accounting between Retirement and Death of a partner?",
      options: [
        "Revaluation is not done on death",
        "Retirement usually happens at year-end, whereas death can occur on any date during the year, requiring interim profit/interest calculation and transfer to Executor's A/c",
        "Goodwill is not given on death",
        "Firm must be dissolved on death",
      ],
      correct: "B",
      topic: "Claims of Deceased Partner",
      explanation:
        "Death can occur anytime mid-year, so interim profit, IoC, and IoD up to date of death are computed and the final balance is transferred to the Deceased Partner's Executor's A/c.",
    },
    {
      text: "On the death of a partner, the final balance standing to the credit of his Capital Account is transferred to:",
      options: [
        "Deceased Partner's Loan Account",
        "Deceased Partner's Executor's Account",
        "Continuing Partners' Capital Accounts",
        "Profit & Loss Suspense Account",
      ],
      correct: "B",
      topic: "Deceased Partner's Executor's Account",
      explanation:
        "In case of death, the amount due is payable to legal representatives, hence transferred to Deceased Partner's Executor's Account.",
    },
    {
      text: "Bakul, Champak and Darshan share profits in 5:4:1. Last year's profit was Rs. 1,00,000. Champak died on June 30 (3 months after March 31). Based on last year's profit, Champak's share of interim profit is:",
      options: ["Rs. 40,000", "Rs. 10,000", "Rs. 13,000", "Rs. 25,000"],
      correct: "B",
      topic: "Interim Profit (Time Basis)",
      explanation:
        "1,00,000 × 3/12 × 4/10 = Rs. 10,000.",
    },
    {
      text: "In the above case (Bakul, Champak, Darshan 5:4:1; Champak dies June 30), if interim profit is based on 3-year average profit (Rs. 1,36,000; Rs. 1,54,000; Rs. 1,00,000), Champak's share is:",
      options: ["Rs. 10,000", "Rs. 13,000", "Rs. 13,500", "Rs. 32,500"],
      correct: "B",
      topic: "Interim Profit (Time Basis)",
      explanation:
        "Average profit = (1,36,000 + 1,54,000 + 1,00,000)/3 = 1,30,000. Champak's share = 1,30,000 × 3/12 × 4/10 = Rs. 13,000.",
    },
    {
      text: "If last year's sales were Rs. 8,00,000 and profit was Rs. 1,00,000, and sales from April 1 to June 30 (date of Champak's death, 4/10 share) were Rs. 1,50,000, Champak's share of profit on sales basis is:",
      options: ["Rs. 18,750", "Rs. 7,500", "Rs. 10,000", "Rs. 6,000"],
      correct: "B",
      topic: "Interim Profit (Sales Basis)",
      explanation:
        "Profit rate = 1,00,000 / 8,00,000 = 12.5%. Profit for 3 months = 12.5% of 1,50,000 = Rs. 18,750. Champak's 4/10 share = Rs. 7,500.",
    },
    {
      text: "When the remaining partners do NOT change their profit-sharing ratio among themselves after a partner's death, which account is debited to credit the deceased partner's interim share of profit?",
      options: [
        "Profit & Loss Appropriation A/c",
        "Profit & Loss Suspense A/c",
        "Revaluation A/c",
        "Goodwill A/c",
      ],
      correct: "B",
      topic: "Profit & Loss Suspense A/c",
      explanation:
        "Profit & Loss Suspense A/c Dr. To Deceased Partner's Capital A/c (later closed to P&L A/c or Gaining Partners' Capital A/c).",
    },
    {
      text: "If the continuing partners DO change their mutual profit-sharing ratio upon death of a partner, Profit & Loss Suspense Account is closed by transferring it to:",
      options: [
        "All partners in old PSR",
        "Gaining Partners' Capital Accounts in their gaining ratio",
        "Revaluation Account",
        "Executor's Account",
      ],
      correct: "B",
      topic: "Profit & Loss Suspense A/c",
      explanation:
        "Entry: Gaining Partners' Capital A/c Dr. (in gaining ratio) To Profit & Loss Suspense A/c (or directly Gaining Partners' Capital A/c Dr. To Deceased Partner's Capital A/c).",
    },
    {
      text: "Anil, Bhanu and Chandu (5:3:2) have Anil (Capital Rs. 30,000) dying on October 1, 2017 (6 months). Deed provides IoC @ 10% p.a. and interim profit based on previous year's profit (Rs. 15,000). What are Anil's IoC and interim profit?",
      options: [
        "IoC Rs. 3,000; Profit Rs. 7,500",
        "IoC Rs. 1,500; Profit Rs. 3,750",
        "IoC Rs. 1,500; Profit Rs. 7,500",
        "IoC Rs. 3,000; Profit Rs. 3,750",
      ],
      correct: "B",
      topic: "Interim Profit (Time Basis)",
      explanation:
        "IoC = 30,000 × 10% × 6/12 = Rs. 1,500. Interim profit = 15,000 × 6/12 × 5/10 = Rs. 3,750.",
    },
    {
      text: "Mohit, Sohan and Rahul (2:2:1) have Sohan (Capital Rs. 25,000) dying on June 15, 2017 (2.5 months). IoC is 12% p.a. and average 4-year profit is Rs. 16,000. What is Sohan's IoC and interim profit?",
      options: [
        "IoC Rs. 625; Profit Rs. 1,333",
        "IoC Rs. 750; Profit Rs. 1,600",
        "IoC Rs. 625; Profit Rs. 3,333",
        "IoC Rs. 3,000; Profit Rs. 6,400",
      ],
      correct: "A",
      topic: "Interim Profit (Time Basis)",
      explanation:
        "IoC = 25,000 × 12/100 × 2.5/12 = Rs. 625. Interim profit = 16,000 × 2/5 × 2.5/12 = Rs. 1,333.",
    },
    {
      text: "Arti, Bharti and Seema (3:2:1) have Bharti dying on June 12, 2020. Sales from April 1 to June 12 were Rs. 1,00,000, and past 3-year profit rate on sales was 10%. What is Bharti's share of interim profit?",
      options: ["Rs. 10,000", "Rs. 3,333", "Rs. 5,000", "Rs. 2,000"],
      correct: "B",
      topic: "Interim Profit (Sales Basis)",
      explanation:
        "Total interim profit = 10% of 1,00,000 = Rs. 10,000. Bharti's 2/6 (1/3) share = Rs. 3,333.",
    },
    {
      text: "Nithya, Sathya and Mithya (5:3:2) have Mithya dying on August 1, 2020 (4 months). Balance Sheet has Reserve Fund Rs. 6,000 and Goodwill Rs. 5,000. How do Reserve Fund and Existing Goodwill affect Mithya's Capital A/c?",
      options: [
        "Reserve Fund Cr. Rs. 1,200; Existing Goodwill Dr. Rs. 1,000",
        "Reserve Fund Cr. Rs. 6,000; Goodwill Dr. Rs. 5,000",
        "Both credited",
        "Both debited",
      ],
      correct: "A",
      topic: "Claims of Deceased Partner",
      explanation:
        "Mithya's 2/10 (1/5) share: Reserve Fund = 1,200 (Cr.), Existing Goodwill written off = 1,000 (Dr.).",
    },
    {
      text: "Puneet, Pankaj and Pammy (2:2:1) have Pammy dying on Sept 30, 2019. Total amount due to Pammy is Rs. 75,400. Rs. 15,400 is paid immediately to executors and the balance in 4 equal yearly instalments @ 12% p.a. What is the principal per instalment?",
      options: ["Rs. 18,850", "Rs. 15,000", "Rs. 15,400", "Rs. 60,000"],
      correct: "B",
      topic: "Deceased Partner's Executor's Account",
      explanation:
        "Balance after immediate payment = 75,400 - 15,400 = Rs. 60,000. Four equal yearly principal instalments = 60,000 / 4 = Rs. 15,000 each plus interest.",
    },
    {
      text: "Which of the following is DEDUCTED from the deceased partner's capital account before transferring the balance to his Executor's Account?",
      options: [
        "His share of goodwill",
        "His drawings and interest on drawings up to the date of death",
        "His share of General Reserve",
        "Interest on his capital up to the date of death",
      ],
      correct: "B",
      topic: "Claims of Deceased Partner",
      explanation:
        "Drawings, interest on drawings, debit balance of current A/c, share of revaluation loss, accumulated losses, and goodwill written off are deducted (debited).",
    },
    {
      text: "In an Executor's Account, where does 'Interest due on unpaid balance' appear?",
      options: [
        "Debit side of Executor's Account",
        "Credit side of Executor's Account (increasing the amount payable)",
        "Assets side of Balance Sheet",
        "Revaluation Account",
      ],
      correct: "B",
      topic: "Deceased Partner's Executor's Account",
      explanation:
        "Entry: Interest A/c Dr. To Deceased Partner's Executor's A/c (appears on Credit side of Executor's A/c).",
    },
    {
      text: "If Profit & Loss Suspense Account shows a debit balance on the date of Balance Sheet (when a partner retires/dies mid-year and PSR of remaining partners does not change), it appears on:",
      options: [
        "Liabilities side of Balance Sheet",
        "Assets side of Balance Sheet (until closed at year-end)",
        "Credit side of Revaluation A/c",
        "Debit side of Executor's A/c",
      ],
      correct: "B",
      topic: "Profit & Loss Suspense A/c",
      explanation:
        "A debit balance in P&L Suspense A/c is shown on the Assets side of the reconstituted firm's Balance Sheet (as in Illustration 12, page 131).",
    },
  ]
);

const accCh3Chapter = buildSeedEntry(
  {
    id: "acc12-c3-ch",
    slug: "class-12-accountancy-c3-complete-chapter-test",
    title: "Chapter 3 Complete Test: Retirement & Death of a Partner",
    difficulty: "Intermediate",
    durationMinutes: 40,
    description:
      "Comprehensive 25-question test covering New PSR, Gaining Ratio, Goodwill on retirement/death, Revaluation, Section 37, Loan/Executor Accounts, and Capital Adjustments.",
    topics: [
      "New Ratio & Gaining Ratio",
      "Goodwill on Retirement & Death",
      "Revaluation & Accumulated Reserves",
      "Section 37 & Loan/Executor Settlement",
      "Death Interim Profit & Capital Adjustment",
    ],
    tags: ["Class 12", "Accountancy", "Chapter 3", "Chapter Test", "Retirement", "Death"],
  },
  [
    {
      text: "Madhu, Neha and Tina share profits in 5:3:2. If Neha retires, what are the New PSR and Gaining Ratio between Madhu and Tina?",
      options: ["5 : 2 and 5 : 2", "3 : 2 and 3 : 2", "5 : 3 and 5 : 3", "1 : 1 and 5 : 2"],
      correct: "A",
      topic: "New Ratio & Gaining Ratio",
      explanation:
        "Removing Neha's share (3) leaves Madhu : Tina = 5 : 2 for both New PSR and Gaining Ratio.",
    },
    {
      text: "Ranjana, Sadhna and Kamana share profits in 4:3:2. Ranjana retires; Sadhna and Kamana share future profits in 5:3. What is their Gaining Ratio?",
      options: ["5 : 3", "3 : 2", "21 : 11", "11 : 21"],
      correct: "C",
      topic: "New Ratio & Gaining Ratio",
      explanation:
        "Sadhna's gain = 5/8 - 3/9 = 21/72; Kamana's gain = 3/8 - 2/9 = 11/72. Ratio = 21:11.",
    },
    {
      text: "Ashok, Anil and Ajay share profits in 1/2, 3/10, 1/5 (5:3:2). Anil retires and Ashok & Ajay share future profits in 3:2. What is their Gaining Ratio?",
      options: ["3 : 2", "5 : 2", "1 : 2", "1 : 1"],
      correct: "C",
      topic: "New Ratio & Gaining Ratio",
      explanation:
        "Ashok: 3/5 - 5/10 = 1/10. Ajay: 2/5 - 2/10 = 2/10. Gaining ratio = 1 : 2.",
    },
    {
      text: "Sangeeta, Saroj and Shanti (2:3:5) have existing goodwill Rs. 60,000 in books. Sangeeta retires; goodwill is valued at Rs. 90,000; Saroj and Shanti share equally. How much goodwill is credited to Sangeeta for her share (2/10)?",
      options: ["Rs. 18,000", "Rs. 12,000", "Rs. 30,000", "Rs. 60,000"],
      correct: "A",
      topic: "Goodwill on Retirement & Death",
      explanation:
        "Sangeeta's share of current goodwill = 2/10 × 90,000 = Rs. 18,000 (compensated by Saroj 2/10 = 18,000 since Shanti's share 5/10 stays 1/2).",
    },
    {
      text: "In the above case (Sangeeta, Saroj, Shanti 2:3:5 -> new 1:1), why does Saroj ALONE compensate Sangeeta for Rs. 18,000?",
      options: [
        "Saroj is the senior partner",
        "Saroj gains 2/10 (5/10 - 3/10) while Shanti's share remains unchanged (5/10 - 5/10 = 0)",
        "Shanti refused to pay",
        "Sangeeta chose Saroj",
      ],
      correct: "B",
      topic: "Goodwill on Retirement & Death",
      explanation:
        "Shanti's gain is zero; Saroj takes the entire 2/10 share vacated by Sangeeta.",
    },
    {
      text: "If a continuing partner ALSO sacrifices a part of his share upon another partner's retirement, his capital account is:",
      options: [
        "Debited for his sacrifice",
        "Credited along with the retiring partner's capital account in proportion to his sacrifice",
        "Ignored",
        "Closed",
      ],
      correct: "B",
      topic: "Goodwill on Retirement & Death",
      explanation:
        "Whoever sacrifices (retiring or continuing partner) is credited with their share of goodwill, and gaining partners are debited.",
    },
    {
      text: "Ashish, Suresh and Lokesh (5:3:2) have Suresh retiring. Stock (Rs. 1,85,000) is valued at Rs. 1,72,000; Furniture (Rs. 77,000) at Rs. 80,000; Provision for doubtful debts Rs. 10,000 created. What is the net Revaluation Loss?",
      options: ["Rs. 23,000", "Rs. 20,000", "Rs. 10,000", "Rs. 17,000"],
      correct: "B",
      topic: "Revaluation & Accumulated Reserves",
      explanation:
        "Losses: Stock 13,000 + Provision 10,000 = 23,000. Gain: Furniture 3,000. Net loss = Rs. 20,000.",
    },
    {
      text: "Radha, Sheela and Meena (3:2:1) have Sheela retiring. Expenses owing (Rs. 4,500) brought down to Rs. 3,750; Machinery (8,000) and Loose Tools (4,000) reduced by 10%; Factory premises (22,500) revalued at Rs. 24,300. Revaluation Profit is:",
      options: ["Rs. 1,350", "Rs. 2,550", "Rs. 1,800", "Rs. 600"],
      correct: "A",
      topic: "Revaluation & Accumulated Reserves",
      explanation:
        "Gains: Expenses owing 750 + Premises 1,800 = 2,550. Losses: Machinery 800 + Loose Tools 400 = 1,200. Profit = Rs. 1,350.",
    },
    {
      text: "Under Section 37 of the Partnership Act 1932, if an outgoing partner's dues remain unpaid without agreement, the rate of interest payable is:",
      options: ["5% p.a.", "6% p.a.", "10% p.a.", "12% p.a."],
      correct: "B",
      topic: "Section 37 & Loan/Executor Settlement",
      explanation:
        "Section 37 provides 6% p.a. interest (or share of profits earned with his money).",
    },
    {
      text: "R, S and M (3:2:1) have S retiring. Rs. 5,000 is paid to S immediately and the remaining balance is transferred to S's Loan A/c. What is the journal entry?",
      options: [
        "S's Capital A/c Dr. (Total due) To Bank A/c 5,000, To S's Loan A/c (Balance)",
        "S's Loan A/c Dr. To S's Capital A/c",
        "Bank A/c Dr. 5,000 To S's Capital A/c",
        "S's Capital A/c Dr. To Bank A/c",
      ],
      correct: "A",
      topic: "Section 37 & Loan/Executor Settlement",
      explanation:
        "Part payment in cash and balance as loan debits S's Capital A/c for total due and credits Bank A/c and S's Loan A/c.",
    },
    {
      text: "In Rajesh, Pramod and Nishant (20,000 : 15,000 : 15,000 = 4:3:3), Pramod retires. Adjusted capitals of Rajesh and Nishant are Rs. 18,940 and Rs. 14,705. New firm capital is fixed at Rs. 30,000 in new PSR 3:2. How much cash does Rajesh withdraw?",
      options: ["Rs. 940", "Rs. 1,060", "Rs. 2,705", "Nil"],
      correct: "A",
      topic: "Death Interim Profit & Capital Adjustment",
      explanation:
        "Rajesh's required capital = 3/5 × 30,000 = 18,000. Existing = 18,940 -> Rajesh withdraws Rs. 940 (Nishant needs 12,000, withdraws Rs. 2,705).",
    },
    {
      text: "Narang, Suri and Bajaj (1/2, 1/6, 1/3) have Bajaj retiring. Continuing partners adjust capitals to new PSR (3:1) with any surplus/deficit adjusted through Current Accounts. If total adjusted capital of Narang & Suri is Rs. 65,640, Narang's new capital is:",
      options: ["Rs. 49,230", "Rs. 16,410", "Rs. 32,820", "Rs. 40,000"],
      correct: "A",
      topic: "Death Interim Profit & Capital Adjustment",
      explanation:
        "3/4 × 65,640 = Rs. 49,230 (and Suri's 1/4 = Rs. 16,410).",
    },
    {
      text: "Which of the following is NOT included in the claim of a deceased partner's legal representatives?",
      options: [
        "Credit balance of Capital A/c and share of General Reserve",
        "Share of goodwill and revaluation profit",
        "Share of profit up to the date of death",
        "Future profits after the date of death",
      ],
      correct: "D",
      topic: "Death Interim Profit & Capital Adjustment",
      explanation:
        "A deceased partner is entitled to profit only up to the date of death, not future profits after death (unless Sec 37 applies to unpaid dues).",
    },
    {
      text: "Rockey (of Prateek, Rockey, Kushal; capitals 30,000, 20,000, 20,000; PSR = capital ratio 3:2:2) dies on June 30, 2020 (3 months). IoC @ 5% p.a. and interim profit on last year's profit (Rs. 14,000). What is Rockey's IoC and interim profit?",
      options: [
        "IoC Rs. 250; Profit Rs. 1,000",
        "IoC Rs. 1,000; Profit Rs. 4,000",
        "IoC Rs. 500; Profit Rs. 2,000",
        "IoC Rs. 350; Profit Rs. 1,400",
      ],
      correct: "A",
      topic: "Death Interim Profit & Capital Adjustment",
      explanation:
        "IoC = 20,000 × 5/100 × 3/12 = Rs. 250. Interim profit = 14,000 × 2/7 × 3/12 = Rs. 1,000.",
    },
    {
      text: "In Rockey's case above, goodwill is twice the average of past 3 years' profit (12,000; 16,000; 14,000). What is Rockey's 2/7 share of goodwill?",
      options: ["Rs. 28,000", "Rs. 8,000", "Rs. 14,000", "Rs. 4,000"],
      correct: "B",
      topic: "Goodwill on Retirement & Death",
      explanation:
        "Average profit = 42,000 / 3 = 14,000. Firm goodwill = 2 × 14,000 = 28,000. Rockey's 2/7 share = Rs. 8,000.",
    },
    {
      text: "When a retiring partner is paid in full immediately in cash, the journal entry is:",
      options: [
        "Retiring Partner's Capital A/c Dr. To Cash/Bank A/c",
        "Cash/Bank A/c Dr. To Retiring Partner's Capital A/c",
        "Retiring Partner's Loan A/c Dr. To Bank A/c",
        "Realisation A/c Dr. To Bank A/c",
      ],
      correct: "A",
      topic: "Section 37 & Loan/Executor Settlement",
      explanation:
        "Paying off the retiring partner debits his Capital A/c and credits Cash/Bank A/c.",
    },
    {
      text: "Shyam, Gagan and Ram (2:2:1) have Gagan retiring. General Reserve Rs. 14,500 is transferred to partners' capitals. How much does Ram receive?",
      options: ["Rs. 5,800", "Rs. 2,900", "Rs. 4,833", "Nil"],
      correct: "B",
      topic: "Revaluation & Accumulated Reserves",
      explanation:
        "1/5 × 14,500 = Rs. 2,900.",
    },
    {
      text: "On death of a partner, how is his share of Revaluation Loss treated?",
      options: [
        "Credited to his Capital A/c",
        "Debited to his Capital A/c",
        "Credited to Executor's A/c",
        "Transferred to P&L Suspense A/c",
      ],
      correct: "B",
      topic: "Revaluation & Accumulated Reserves",
      explanation:
        "Revaluation loss reduces the deceased partner's claim and is debited to his Capital A/c.",
    },
    {
      text: "Jain, Gupta and Malik (5:3:2) have Malik retiring. Stock (18,100 -> 20,000), Office Furniture (18,250 -> 14,250), Plant (20,230 -> 23,530), Land & Building (26,000 -> 20,000), Provision for doubtful debts Rs. 1,700. Net Revaluation Loss is:",
      options: ["Rs. 6,500", "Rs. 4,800", "Rs. 5,200", "Rs. 3,100"],
      correct: "A",
      topic: "Revaluation & Accumulated Reserves",
      explanation:
        "Gains: Stock 1,900 + Plant 3,300 = 5,200. Losses: Furniture 4,000 + Land 6,000 + Provision 1,700 = 11,700. Net loss = 11,700 - 5,200 = Rs. 6,500.",
    },
    {
      text: "If Profit & Loss Suspense Account is opened for a deceased partner's interim profit and the remaining partners continue in their old mutual ratio, which side of the Balance Sheet does P&L Suspense A/c appear on (if not yet closed)?",
      options: [
        "Liabilities side",
        "Assets side",
        "Not shown in Balance Sheet",
        "Deducted from Capital",
      ],
      correct: "B",
      topic: "Death Interim Profit & Capital Adjustment",
      explanation:
        "P&L Suspense A/c has a debit balance and appears on the Assets side of the reconstituted Balance Sheet.",
    },
    {
      text: "In the Balance Sheet of Vijay, Ajay and Mohan, Goodwill appears at Rs. 56,000, and on Ajay's retirement firm's goodwill is valued at Rs. 1,48,000 (PSR 4:2:1). What is Ajay's share of existing goodwill written off vs new goodwill credited?",
      options: [
        "Dr. Rs. 16,000; Cr. Rs. 42,286",
        "Dr. Rs. 56,000; Cr. Rs. 1,48,000",
        "Dr. Rs. 8,000; Cr. Rs. 21,143",
        "Dr. Rs. 20,000; Cr. Rs. 40,000",
      ],
      correct: "A",
      topic: "Goodwill on Retirement & Death",
      explanation:
        "Ajay's 2/7 share: existing goodwill written off = 2/7 × 56,000 = Rs. 16,000 (Dr.); new goodwill = 2/7 × 1,48,000 ≈ Rs. 42,286 (Cr.).",
    },
    {
      text: "Mithya's Executor's Loan Account balance of Rs. 25,400 is to be paid in 4 equal HALF-YEARLY instalments with interest @ 10% p.a. What is the interest for the first 6 months?",
      options: ["Rs. 2,540", "Rs. 1,270", "Rs. 635", "Rs. 1,000"],
      correct: "B",
      topic: "Section 37 & Loan/Executor Settlement",
      explanation:
        "25,400 × 10/100 × 6/12 = Rs. 1,270.",
    },
    {
      text: "Which ratio is used to distribute Goodwill among remaining partners when a partner retires?",
      options: [
        "Old Profit Sharing Ratio",
        "New Profit Sharing Ratio",
        "Gaining Ratio (and sacrificing ratio if a continuing partner also sacrifices)",
        "Equal Ratio",
      ],
      correct: "C",
      topic: "Goodwill on Retirement & Death",
      explanation:
        "Continuing partners who gain compensate the retiring (and any sacrificing) partner in their gaining ratio.",
    },
    {
      text: "When a partner retires and his capital is settled by paying him MORE than his adjusted capital balance, the excess is treated as:",
      options: [
        "Revaluation Profit",
        "His share of Hidden Goodwill",
        "General Reserve",
        "Interest on Capital",
      ],
      correct: "B",
      topic: "Goodwill on Retirement & Death",
      explanation:
        "Lump-sum settlement exceeding the adjusted capital due represents the outgoing partner's share of hidden goodwill.",
    },
    {
      text: "In illustration 18, Anil (5/10 share) died; goodwill of the firm was Rs. 37,500. Bhanu and Chandu (3:2) continued in 3:2. How much goodwill did Bhanu and Chandu pay Anil?",
      options: [
        "Bhanu Rs. 11,250; Chandu Rs. 7,500",
        "Bhanu Rs. 9,375; Chandu Rs. 9,375",
        "Bhanu Rs. 18,750; Chandu Nil",
        "Bhanu Rs. 15,000; Chandu Rs. 3,750",
      ],
      correct: "A",
      topic: "Goodwill on Retirement & Death",
      explanation:
        "Anil's share = 5/10 × 37,500 = Rs. 18,750, borne by Bhanu & Chandu in gaining ratio 3:2 -> Rs. 11,250 and Rs. 7,500.",
    },
  ]
);

export const ACC_CH3_TESTS: SeedTestEntry[] = [
  accCh3Topic1,
  accCh3Topic2,
  accCh3Topic3,
  accCh3Chapter,
];
