import { buildSeedEntry, type SeedTestEntry } from "./types";

const accCh2Topic1 = buildSeedEntry(
  {
    id: "acc12-c2-t1",
    slug: "class-12-accountancy-c2-psr-sacrificing-ratio",
    title: "Admission of a Partner: New Ratio, Sacrificing Ratio & Change in PSR",
    difficulty: "Beginner",
    durationMinutes: 25,
    description:
      "Topic-wise test covering modes of reconstitution, rights of a new partner, new profit-sharing ratio cases, sacrificing ratio calculations, and change in PSR among existing partners.",
    topics: [
      "Reconstitution & Rights of New Partner",
      "New Profit Sharing Ratio",
      "Sacrificing Ratio",
      "Gaining Partner on Admission",
      "Change in PSR Among Existing Partners",
    ],
    tags: ["Class 12", "Accountancy", "Chapter 2", "Admission", "PSR", "Sacrificing Ratio"],
  },
  [
    {
      text: "According to the Partnership Act, 1932, unless otherwise agreed upon, a new partner can be admitted into the firm:",
      options: [
        "By majority vote of partners",
        "Only with the consent of all the existing partners",
        "By the managing partner alone",
        "Only with court permission",
      ],
      correct: "B",
      topic: "Reconstitution & Rights of New Partner",
      explanation:
        "Admission of a new partner requires the unanimous consent of all existing partners unless the partnership deed provides otherwise.",
    },
    {
      text: "When D is admitted as a new partner into the firm of A, B, and C, what happens to the firm?",
      options: [
        "Old firm is dissolved",
        "Old firm and old partnership are both dissolved",
        "Old partnership is reconstituted (firm continues)",
        "Books must be closed permanently",
      ],
      correct: "C",
      topic: "Reconstitution & Rights of New Partner",
      explanation:
        "Admission of a partner leads to reconstitution of the partnership firm; the existing agreement ends and a new agreement takes effect while the firm continues.",
    },
    {
      text: "A newly admitted partner acquires two main rights in the firm. These are:",
      options: [
        "Right to manage and right to dissolve",
        "Right to share the assets of the firm and right to share the profits of the firm",
        "Right to salary and right to interest on capital",
        "Right to goodwill and right to drawings",
      ],
      correct: "B",
      topic: "Reconstitution & Rights of New Partner",
      explanation:
        "A new partner acquires the right to share assets (for which he brings capital) and the right to share future profits (for which he brings goodwill/premium).",
    },
    {
      text: "A and B share profits in 3:1. They admit C for 1/4 share in future profits (no mention of how C acquires his share). What is the new profit-sharing ratio?",
      options: ["9 : 3 : 4", "8 : 4 : 4", "10 : 2 : 4", "3 : 1 : 1"],
      correct: "A",
      topic: "New Profit Sharing Ratio",
      explanation:
        "Remaining share = 1 - 1/4 = 3/4. A's new share = 3/4 × 3/4 = 9/16; B's = 1/4 × 3/4 = 3/16; C's = 4/16 -> 9 : 3 : 4.",
    },
    {
      text: "In the above case (A and B 3:1, C admitted for 1/4 share with no further details), what is the sacrificing ratio of A and B?",
      options: ["Equal (1:1)", "3 : 1", "2 : 1", "3 : 2"],
      correct: "B",
      topic: "Sacrificing Ratio",
      explanation:
        "When the mode of acquisition is not specified, existing partners sacrifice in their old profit-sharing ratio (3:1).",
    },
    {
      text: "X and Y share profits in 3:2. Z is admitted for 1/5 share, acquiring 3/20 from X and 1/20 from Y. What is the new profit-sharing ratio?",
      options: ["9 : 7 : 4", "8 : 8 : 4", "6 : 10 : 4", "10 : 6 : 4"],
      correct: "A",
      topic: "New Profit Sharing Ratio",
      explanation:
        "X's new share = 3/5 - 3/20 = 9/20. Y's new share = 2/5 - 1/20 = 7/20. Z's share = 4/20. Ratio = 9 : 7 : 4.",
    },
    {
      text: "Ram and Shyam share profits in 3:2. They admit Ghanshyam. Ram sacrifices 1/4 OF his share and Shyam sacrifices 1/3 OF his share. What is Ghanshyam's share?",
      options: ["7/12", "17/60", "7/20", "1/4"],
      correct: "B",
      topic: "New Profit Sharing Ratio",
      explanation:
        "Ram's sacrifice = 1/4 × 3/5 = 3/20. Shyam's sacrifice = 1/3 × 2/5 = 2/15. Ghanshyam's share = 3/20 + 2/15 = (9+8)/60 = 17/60 (New ratio 27:16:17).",
    },
    {
      text: "Das and Sinha share profits in 4:1. They admit Pal for 1/4 share, which Pal acquires wholly from Das. The new profit-sharing ratio is:",
      options: ["11 : 4 : 5", "12 : 4 : 4", "3 : 1 : 1", "16 : 4 : 5"],
      correct: "A",
      topic: "New Profit Sharing Ratio",
      explanation:
        "Das's new share = 4/5 - 1/4 = 11/20; Sinha = 1/5 = 4/20; Pal = 1/4 = 5/20 -> 11 : 4 : 5.",
    },
    {
      text: "What is the formula for Sacrificing Share of an existing partner?",
      options: [
        "New Share - Old Share",
        "Old Share - New Share",
        "Old Share + New Share",
        "New Share / Old Share",
      ],
      correct: "B",
      topic: "Sacrificing Ratio",
      explanation:
        "Sacrificing Share = Old Share of Profit - New Share of Profit.",
    },
    {
      text: "Rohit and Mohit (5:3) admit Bijoy for 1/7 share. The new profit-sharing ratio is 4:2:1. What is the sacrificing ratio of Rohit and Mohit?",
      options: ["5 : 3", "4 : 2", "3 : 5", "1 : 1"],
      correct: "C",
      topic: "Sacrificing Ratio",
      explanation:
        "Rohit's sacrifice = 5/8 - 4/7 = 3/56. Mohit's sacrifice = 3/8 - 2/7 = 5/56. Sacrificing ratio = 3 : 5.",
    },
    {
      text: "Ramesh and Suresh (4:3) admit Mohan, and the new profit-sharing ratio is 2:3:1. Which existing partner(s) sacrificed?",
      options: [
        "Both Ramesh and Suresh",
        "Ramesh alone (10/42 sacrifice, while Suresh actually gains 3/42)",
        "Suresh alone",
        "Neither sacrificed",
      ],
      correct: "B",
      topic: "Gaining Partner on Admission",
      explanation:
        "Ramesh: 4/7 - 2/6 = 10/42 (sacrifice). Suresh: 3/7 - 3/6 = -3/42 (gain). Thus Ramesh alone sacrifices for both Mohan and Suresh.",
    },
    {
      text: "Rao and Swami (3:2) admit Ravi for 1/8 share. The new profit-sharing ratio between Rao and Swami is 4:3. What is their sacrificing ratio?",
      options: ["3 : 2", "4 : 3", "4 : 1", "1 : 4"],
      correct: "C",
      topic: "Sacrificing Ratio",
      explanation:
        "Remaining share = 7/8 -> Rao = 4/7 × 7/8 = 4/8, Swami = 3/7 × 7/8 = 3/8. Sacrifices: Rao = 3/5 - 4/8 = 4/40; Swami = 2/5 - 3/8 = 1/40. Ratio = 4 : 1.",
    },
    {
      text: "Asha and Nisha (2:1) admit Ashish for 1/4 share, of which 1/8 was gifted by Asha and remaining 1/8 contributed by Nisha. Goodwill of firm is Rs. 40,000. How much goodwill is credited to Asha and Nisha?",
      options: [
        "Rs. 5,000 each",
        "Asha Rs. 6,667; Nisha Rs. 3,333",
        "Rs. 2,500 each",
        "Rs. 20,000 each",
      ],
      correct: "A",
      topic: "Sacrificing Ratio",
      explanation:
        "Total goodwill brought = 1/4 × 40,000 = Rs. 10,000. Sacrificing ratio is 1/8 : 1/8 = 1:1, so Rs. 5,000 each.",
    },
    {
      text: "Dinesh, Ramesh and Suresh (3:3:2) decide to share future profits equally (1:1:1). Who gains and who sacrifices?",
      options: [
        "Dinesh and Ramesh each sacrifice 1/24; Suresh gains 2/24",
        "Suresh sacrifices 2/24; Dinesh and Ramesh gain",
        "All gain equally",
        "Dinesh alone sacrifices",
      ],
      correct: "A",
      topic: "Change in PSR Among Existing Partners",
      explanation:
        "Dinesh: 3/8 - 1/3 = 1/24 (sacrifice); Ramesh: 3/8 - 1/3 = 1/24 (sacrifice); Suresh: 2/8 - 1/3 = -2/24 (gain).",
    },
    {
      text: "On a change in profit-sharing ratio among existing partners, if goodwill is Rs. 90,000 and Suresh gains 2/24 while Dinesh and Ramesh each sacrifice 1/24, the adjustment entry is:",
      options: [
        "Suresh's Capital A/c Dr. 7,500 To Dinesh's Capital A/c 3,750, To Ramesh's Capital A/c 3,750",
        "Dinesh Dr. 3,750, Ramesh Dr. 3,750 To Suresh 7,500",
        "Goodwill A/c Dr. 90,000 To All Partners",
        "No entry required",
      ],
      correct: "A",
      topic: "Change in PSR Among Existing Partners",
      explanation:
        "Gaining partner compensates sacrificing partners: Suresh's Capital A/c Dr. (2/24 × 90,000 = 7,500) to Dinesh (3,750) and Ramesh (3,750).",
    },
  ]
);

const accCh2Topic2 = buildSeedEntry(
  {
    id: "acc12-c2-t2",
    slug: "class-12-accountancy-c2-goodwill-valuation-treatment",
    title: "Admission of a Partner: Valuation & Treatment of Goodwill (AS 26)",
    difficulty: "Intermediate",
    durationMinutes: 25,
    description:
      "Topic-wise test covering Average Profit, Weighted Average Profit, Super Profit, Capitalisation methods, AS 26 rules, hidden goodwill, and journal entries.",
    topics: [
      "Average & Weighted Average Profits",
      "Super Profits Method",
      "Capitalisation Methods",
      "Treatment of Goodwill & AS 26",
      "Hidden Goodwill",
    ],
    tags: ["Class 12", "Accountancy", "Chapter 2", "Goodwill", "AS 26", "Hidden Goodwill"],
  },
  [
    {
      text: "According to Accounting Standard 26 (AS 26) on Intangible Assets, internally generated (self-generated) goodwill:",
      options: [
        "Should be recorded as a permanent asset",
        "Should NOT be recognised as an asset in the books",
        "Must be revalued every year on the Balance Sheet",
        "Should be written off over 20 years",
      ],
      correct: "B",
      topic: "Treatment of Goodwill & AS 26",
      explanation:
        "AS 26 specifies that internally generated goodwill should not be recognised as an asset; only purchased goodwill may be recorded (and written off within 10 years).",
    },
    {
      text: "A firm earned profits of Rs. 40,000, Rs. 50,000, Rs. 60,000, Rs. 50,000, and Rs. 60,000 in the last 5 years. Goodwill at 4 years' purchase of 5 years' average profit is:",
      options: ["Rs. 52,000", "Rs. 2,08,000", "Rs. 2,60,000", "Rs. 1,56,000"],
      correct: "B",
      topic: "Average & Weighted Average Profits",
      explanation:
        "Total profits = 2,60,000; Average profit = 2,60,000 / 5 = Rs. 52,000. Goodwill = 52,000 × 4 = Rs. 2,08,000.",
    },
    {
      text: "When profits show a consistent increasing or decreasing trend, which method is preferable if specified?",
      options: [
        "Simple average profit",
        "Weighted average profit (giving higher weight to recent years)",
        "Super profit only",
        "Hidden goodwill",
      ],
      correct: "B",
      topic: "Average & Weighted Average Profits",
      explanation:
        "Weighted average gives higher weightage (e.g., 1, 2, 3, 4, 5) to recent years' profits when there is an increasing or decreasing trend.",
    },
    {
      text: "Firm's capital is Rs. 2,00,000, normal rate of return is 15%, and actual profit is Rs. 48,000. Goodwill at 3 years' purchase of super profit is:",
      options: ["Rs. 30,000", "Rs. 54,000", "Rs. 18,000", "Rs. 90,000"],
      correct: "B",
      topic: "Super Profits Method",
      explanation:
        "Normal profit = 15% of 2,00,000 = 30,000. Super profit = 48,000 - 30,000 = 18,000. Goodwill = 18,000 × 3 = Rs. 54,000.",
    },
    {
      text: "Anu and Benu have capital Rs. 1,00,000, market rate of interest 15%, and annual partner salary Rs. 6,000 each (2 partners). Past 3 years' average profit is Rs. 36,000. Goodwill at 2 years' purchase of super profit is:",
      options: ["Rs. 42,000", "Rs. 18,000", "Rs. 9,000", "Rs. 30,000"],
      correct: "B",
      topic: "Super Profits Method",
      explanation:
        "Normal profit = Interest on capital (15,000) + Partners' salaries (12,000) = Rs. 27,000. Super profit = 36,000 - 27,000 = 9,000. Goodwill = 9,000 × 2 = Rs. 18,000.",
    },
    {
      text: "A business has average profits of Rs. 1,00,000, assets Rs. 10,00,000, external liabilities Rs. 1,80,000, and normal rate of return 10%. Goodwill by Capitalisation of Average Profits Method is:",
      options: ["Rs. 10,00,000", "Rs. 1,80,000", "Rs. 8,20,000", "Rs. 2,00,000"],
      correct: "B",
      topic: "Capitalisation Methods",
      explanation:
        "Capitalised value = 1,00,000 × 100 / 10 = Rs. 10,00,000. Net assets = 10,00,000 - 1,80,000 = Rs. 8,20,000. Goodwill = 10,00,000 - 8,20,000 = Rs. 1,80,000.",
    },
    {
      text: "Rama Brothers earn average profit of Rs. 30,000 with capital of Rs. 2,00,000 and normal rate of return 10%. Goodwill by Capitalisation of Super Profits Method is:",
      options: ["Rs. 1,00,000", "Rs. 30,000", "Rs. 2,00,000", "Rs. 3,00,000"],
      correct: "A",
      topic: "Capitalisation Methods",
      explanation:
        "Normal profit = 20,000; Super profit = 10,000. Goodwill = Super Profit × 100 / NRR = 10,000 × 100 / 10 = Rs. 1,00,000.",
    },
    {
      text: "When a new partner brings his share of goodwill in cash and pays it PRIVATELY to the old partners outside the firm:",
      options: [
        "Bank A/c is debited",
        "No entry is passed in the books of the firm",
        "Goodwill A/c is raised",
        "Old partners' capitals are debited",
      ],
      correct: "B",
      topic: "Treatment of Goodwill & AS 26",
      explanation:
        "When premium for goodwill is paid privately by the incoming partner to the old partners, no journal entry is recorded in the firm's books.",
    },
    {
      text: "If goodwill ALREADY appears in the Balance Sheet at the time of admission of a new partner, how is it treated?",
      options: [
        "Carried forward in the new Balance Sheet",
        "Written off by debiting old partners' capital accounts in their old profit-sharing ratio",
        "Credited to new partner",
        "Transferred to Revaluation Account",
      ],
      correct: "B",
      topic: "Treatment of Goodwill & AS 26",
      explanation:
        "Existing goodwill appearing in the books is written off among old partners in their old profit-sharing ratio (Old Partners' Capital A/c Dr. To Goodwill A/c).",
    },
    {
      text: "When the new partner does NOT bring his share of goodwill in cash (fully or partly), the unpaid amount of goodwill is debited to:",
      options: [
        "Old Partners' Capital Accounts",
        "Incoming (New) Partner's Current Account",
        "Goodwill Account permanently",
        "Revaluation Account",
      ],
      correct: "B",
      topic: "Treatment of Goodwill & AS 26",
      explanation:
        "Unpaid goodwill is debited to Incoming Partner's Current A/c and credited to Sacrificing Partners' Capital A/cs in their sacrificing ratio.",
    },
    {
      text: "Aditya and Balan (3:2) admit Christopher for 1/4 share (new PSR 2:1:1). Christopher's goodwill share is Rs. 15,000, of which he brings Rs. 10,000 in cash. What will be debited to Christopher's Current Account?",
      options: ["Rs. 15,000", "Rs. 10,000", "Rs. 5,000", "Nil"],
      correct: "C",
      topic: "Treatment of Goodwill & AS 26",
      explanation:
        "Premium for Goodwill A/c is debited with Rs. 10,000 (brought in cash) and Christopher's Current A/c is debited with the unpaid Rs. 5,000; total Rs. 15,000 is credited to Aditya & Balan in sacrificing ratio (2:3).",
    },
    {
      text: "Hem and Nem (3:2) have capitals Rs. 80,000 and Rs. 50,000. They admit Sam for 1/5 share, and Sam brings Rs. 60,000 as his capital. What is the Hidden Goodwill of the firm?",
      options: ["Rs. 3,00,000", "Rs. 1,10,000", "Rs. 22,000", "Rs. 1,90,000"],
      correct: "B",
      topic: "Hidden Goodwill",
      explanation:
        "Implied total capital = 60,000 × 5 = Rs. 3,00,000. Actual combined capital = 80,000 + 50,000 + 60,000 = Rs. 1,90,000. Hidden goodwill of firm = 3,00,000 - 1,90,000 = Rs. 1,10,000 (Sam's share = Rs. 22,000).",
    },
    {
      text: "A and B (equal partners, capitals Rs. 45,000 each) admit C for 1/3 share with Rs. 60,000 capital. How much will be debited to C's Current A/c for hidden goodwill?",
      options: ["Rs. 30,000", "Rs. 10,000", "Rs. 15,000", "Rs. 5,000"],
      correct: "B",
      topic: "Hidden Goodwill",
      explanation:
        "Implied capital = 60,000 × 3 = 1,80,000; actual = 45,000 + 45,000 + 60,000 = 1,50,000; firm goodwill = 30,000. C's share = 1/3 × 30,000 = Rs. 10,000.",
    },
    {
      text: "On admission, if the old partners withdraw 50% of the goodwill premium credited to their capital accounts, the entry is:",
      options: [
        "Bank A/c Dr. To Old Partners' Capital A/c",
        "Old Partners' Capital A/c Dr. To Bank/Cash A/c",
        "Goodwill A/c Dr. To Bank A/c",
        "No entry",
      ],
      correct: "B",
      topic: "Treatment of Goodwill & AS 26",
      explanation:
        "Withdrawal of goodwill by old partners reduces their capital and cash/bank: Existing Partners' Capital A/c Dr. To Bank/Cash A/c.",
    },
    {
      text: "Which of the following factors does NOT increase the goodwill of a firm?",
      options: [
        "Favourable central location",
        "Efficient management and cost control",
        "Monopoly market situation",
        "Heavy recurring losses",
      ],
      correct: "D",
      topic: "Average & Weighted Average Profits",
      explanation:
        "Goodwill exists only when a firm earns super profits; a firm incurring losses has no goodwill.",
    },
  ]
);

const accCh2Topic3 = buildSeedEntry(
  {
    id: "acc12-c2-t3",
    slug: "class-12-accountancy-c2-revaluation-reserves-capital-adjustment",
    title: "Admission of a Partner: Revaluation, Reserves & Capital Adjustments",
    difficulty: "Intermediate",
    durationMinutes: 25,
    description:
      "Topic-wise test covering Revaluation Account entries, unrecorded assets/liabilities, accumulated profits/losses, and adjusting partners' capitals on admission.",
    topics: [
      "Revaluation of Assets & Liabilities",
      "Unrecorded Assets & Liabilities",
      "Accumulated Profits & Losses",
      "Capital Adjustment (New Partner Base)",
      "Capital Adjustment (Fixed Total Capital)",
    ],
    tags: ["Class 12", "Accountancy", "Chapter 2", "Revaluation", "Capital Adjustment"],
  },
  [
    {
      text: "At the time of admission of a new partner, an increase in the value of an asset is:",
      options: [
        "Debited to Revaluation Account",
        "Credited to Revaluation Account (and debited to Asset A/c)",
        "Credited to New Partner's Capital Account",
        "Debited to Old Partners' Capital Accounts",
      ],
      correct: "B",
      topic: "Revaluation of Assets & Liabilities",
      explanation:
        "Increase in asset value is a gain: Asset A/c Dr. To Revaluation A/c.",
    },
    {
      text: "Gain or loss on Revaluation Account at the time of admission is transferred to:",
      options: [
        "All partners in new profit-sharing ratio",
        "Old partners' capital accounts in their old profit-sharing ratio",
        "New partner only",
        "General Reserve",
      ],
      correct: "B",
      topic: "Revaluation of Assets & Liabilities",
      explanation:
        "Revaluation relates to the period prior to admission, so gain/loss is shared by old partners in their old profit-sharing ratio.",
    },
    {
      text: "At the time of admission, General Reserve and Profit & Loss (Cr.) appearing in the old Balance Sheet are transferred to:",
      options: [
        "All partners in new PSR",
        "Old partners' capital accounts in old PSR",
        "Revaluation Account",
        "Goodwill Account",
      ],
      correct: "B",
      topic: "Accumulated Profits & Losses",
      explanation:
        "Undistributed profits/reserves belong to old partners in their old PSR; the new partner has no share in them.",
    },
    {
      text: "Amit and Viney (3:1) admit Ranjan. On admission, Profit & Loss Account shows a DEBIT balance of Rs. 40,000. What is the journal entry?",
      options: [
        "P&L A/c Dr. 40,000 To Amit 30,000, To Viney 10,000",
        "Amit's Capital A/c Dr. 30,000, Viney's Capital A/c Dr. 10,000 To P&L A/c 40,000",
        "Ranjan's Capital A/c Dr. 40,000 To P&L A/c 40,000",
        "Revaluation A/c Dr. 40,000 To P&L A/c 40,000",
      ],
      correct: "B",
      topic: "Accumulated Profits & Losses",
      explanation:
        "A debit balance in P&L A/c is an accumulated loss, written off by debiting old partners' capital accounts in old PSR (3:1).",
    },
    {
      text: "If Stock is found 'overvalued by Rs. 4,000' on admission, what is the entry in Revaluation Account?",
      options: [
        "Credited Rs. 4,000",
        "Debited Rs. 4,000 (loss due to reduction in stock value)",
        "Credited to New Partner",
        "Ignored",
      ],
      correct: "B",
      topic: "Revaluation of Assets & Liabilities",
      explanation:
        "Overvalued stock must be reduced to its true value, which is a loss debited to Revaluation A/c.",
    },
    {
      text: "An unrecorded investment of Rs. 1,000 brought into the books on admission is:",
      options: [
        "Debited to Revaluation A/c",
        "Credited to Revaluation A/c (Investment A/c Dr. To Revaluation A/c)",
        "Deducted from Creditors",
        "Debited to Bank A/c",
      ],
      correct: "B",
      topic: "Unrecorded Assets & Liabilities",
      explanation:
        "Bringing an unrecorded asset into books is a gain credited to Revaluation A/c.",
    },
    {
      text: "A creditor of Rs. 100 who is not likely to claim his money and is written off results in:",
      options: [
        "Revaluation A/c Dr. 100 To Creditors 100",
        "Sundry Creditors A/c Dr. 100 To Revaluation A/c 100",
        "Cash A/c Dr. 100 To Creditors 100",
        "No entry",
      ],
      correct: "B",
      topic: "Unrecorded Assets & Liabilities",
      explanation:
        "Reduction in liability is a gain: Sundry Creditors A/c Dr. To Revaluation A/c.",
    },
    {
      text: "A and B (2:1) admit C for 1/4 share, and C brings Rs. 20,000 as capital. Adjusted capitals of A and B are Rs. 45,000 and Rs. 15,000. If capitals are adjusted to the new PSR (2:1:1), what are the required capitals of A and B?",
      options: [
        "A Rs. 45,000, B Rs. 15,000",
        "A Rs. 40,000, B Rs. 20,000",
        "A Rs. 30,000, B Rs. 30,000",
        "A Rs. 50,000, B Rs. 25,000",
      ],
      correct: "B",
      topic: "Capital Adjustment (New Partner Base)",
      explanation:
        "Total capital based on C's 1/4 share = 20,000 × 4 = Rs. 80,000. In 2:1:1, A = 40,000 (withdraws 5,000), B = 20,000 (brings 5,000).",
    },
    {
      text: "A, B and C (3:2:1) admit D for 1/4 share (1/8 from A, 1/8 from B). Total capital of new firm is fixed at Rs. 1,20,000. New PSR is 9:5:4:6. If adjusted capitals of A, B, C are Rs. 40,000, Rs. 35,000, Rs. 30,000, how much must A bring in?",
      options: ["Rs. 5,000", "Rs. 10,000", "Nil (withdraws Rs. 5,000)", "Rs. 15,000"],
      correct: "A",
      topic: "Capital Adjustment (Fixed Total Capital)",
      explanation:
        "A's required capital = 9/24 × 1,20,000 = Rs. 45,000. Existing = Rs. 40,000 -> A brings in Rs. 5,000.",
    },
    {
      text: "When surplus or deficiency in old partners' capital accounts is NOT settled in cash, it is transferred to:",
      options: [
        "Revaluation Account",
        "Partners' Current Accounts",
        "Goodwill Account",
        "Suspense Account",
      ],
      correct: "B",
      topic: "Capital Adjustment (Fixed Total Capital)",
      explanation:
        "Subject to agreement, surplus or deficiency in capital adjustment can be transferred to Partners' Current Accounts.",
    },
    {
      text: "Ashish and Dutta (3:2) have adjusted capitals Rs. 80,000 + 25,000(reval)? Wait: before Vimal's admission (1/5 share), Ashish & Dutta capitals are Rs. 80,000 & Rs. 35,000; Revaluation gain Rs. 25,000; Goodwill Rs. 20,000 (Vimal's share 4,000). Combined adjusted capital of A & D (4/5 share) = 80,000 + 35,000 + 25,000 + 4,000 = Rs. 1,44,000. What capital must Vimal bring for 1/5th of total capital of the new firm?",
      options: ["Rs. 28,800", "Rs. 36,000", "Rs. 40,000", "Rs. 30,000"],
      correct: "B",
      topic: "Capital Adjustment (New Partner Base)",
      explanation:
        "Ashish + Dutta represent 4/5 of total capital = Rs. 1,44,000. Total capital = 1,44,000 × 5/4 = Rs. 1,80,000. Vimal's 1/5 share = Rs. 36,000.",
    },
    {
      text: "Provision for doubtful debts on debtors Rs. 8,000 is to be created @ 6%. No prior provision exists. What amount is debited to Revaluation Account?",
      options: ["Rs. 480", "Rs. 800", "Rs. 320", "Rs. 4,800"],
      correct: "A",
      topic: "Revaluation of Assets & Liabilities",
      explanation:
        "6% of Rs. 8,000 = Rs. 480, debited to Revaluation Account.",
    },
    {
      text: "Existing Provision for doubtful debts is Rs. 700 on Debtors of Rs. 20,000. It is decided to maintain provision at 5% on Debtors. What is the Revaluation entry?",
      options: [
        "Revaluation A/c Dr. 1,000",
        "Revaluation A/c Dr. 300 (increase in provision from 700 to 1,000)",
        "Provision A/c Dr. 300 To Revaluation A/c 300",
        "Revaluation A/c Dr. 700",
      ],
      correct: "B",
      topic: "Revaluation of Assets & Liabilities",
      explanation:
        "Required provision = 5% of 20,000 = 1,000. Existing = 700. Only the increase of Rs. 300 is debited to Revaluation A/c.",
    },
    {
      text: "At the time of admission, Revaluation Account is also known as:",
      options: [
        "Realisation Account",
        "Profit and Loss Adjustment Account",
        "Capital Adjustment Account",
        "Suspense Account",
      ],
      correct: "B",
      topic: "Revaluation of Assets & Liabilities",
      explanation:
        "Revaluation Account is also called Profit and Loss Adjustment Account (used for revaluing assets and liabilities).",
    },
    {
      text: "An unrecorded liability of Rs. 3,000 (bill for goods purchased omitted from books) discovered on admission is:",
      options: [
        "Credited to Revaluation A/c",
        "Debited to Revaluation A/c and credited to Sundry Creditors A/c",
        "Ignored",
        "Credited to New Partner",
      ],
      correct: "B",
      topic: "Unrecorded Assets & Liabilities",
      explanation:
        "Unrecorded liability increases firm's obligations (loss): Revaluation A/c Dr. 3,000 To Sundry Creditors A/c 3,000.",
    },
  ]
);

const accCh2Chapter = buildSeedEntry(
  {
    id: "acc12-c2-ch",
    slug: "class-12-accountancy-c2-complete-chapter-test",
    title: "Chapter 2 Complete Test: Reconstitution – Admission of a Partner",
    difficulty: "Intermediate",
    durationMinutes: 40,
    description:
      "Comprehensive 25-question test covering PSR, sacrificing ratio, all goodwill valuation & accounting methods, AS 26, revaluation, reserves, capital adjustment, and change in PSR.",
    topics: [
      "PSR & Sacrificing Ratio",
      "Goodwill Valuation",
      "Goodwill Accounting & Hidden Goodwill",
      "Revaluation & Reserves",
      "Capital Adjustment & Change in PSR",
    ],
    tags: ["Class 12", "Accountancy", "Chapter 2", "Chapter Test", "Admission of Partner"],
  },
  [
    {
      text: "A and B (3:2) admit C for 1/6 share. What is the new profit-sharing ratio?",
      options: ["3 : 2 : 1", "9 : 6 : 2", "3 : 2 : 2", "5 : 3 : 2"],
      correct: "A",
      topic: "PSR & Sacrificing Ratio",
      explanation:
        "Remaining share = 5/6. A = 3/5 × 5/6 = 3/6; B = 2/5 × 5/6 = 2/6; C = 1/6 -> 3 : 2 : 1.",
    },
    {
      text: "P and Q (2:1) admit R for 1/5 share acquired from P and Q in 1:2 ratio. What is the new profit-sharing ratio?",
      options: ["3 : 1 : 1", "2 : 1 : 1", "9 : 3 : 3", "4 : 2 : 1"],
      correct: "A",
      topic: "PSR & Sacrificing Ratio",
      explanation:
        "P sacrifices 1/3 × 1/5 = 1/15 -> 2/3 - 1/15 = 9/15. Q sacrifices 2/3 × 1/5 = 2/15 -> 1/3 - 2/15 = 3/15. R = 3/15 -> 9:3:3 = 3:1:1.",
    },
    {
      text: "Sandeep and Navdeep (5:3) admit C, and the new PSR is 4:2:1. What is the sacrificing ratio?",
      options: ["5 : 3", "3 : 5", "4 : 2", "1 : 1"],
      correct: "B",
      topic: "PSR & Sacrificing Ratio",
      explanation:
        "Sandeep: 5/8 - 4/7 = 3/56. Navdeep: 3/8 - 2/7 = 5/56. Sacrificing ratio = 3 : 5.",
    },
    {
      text: "Radha and Rukmani (3:2) admit Gopi. Radha surrenders 1/3 of her share and Rukmani surrenders 1/4 of her share. New PSR is:",
      options: ["4 : 3 : 3", "3 : 2 : 1", "6 : 4 : 5", "9 : 6 : 5"],
      correct: "A",
      topic: "PSR & Sacrificing Ratio",
      explanation:
        "Radha: 3/5 - (1/3 × 3/5) = 2/5 = 4/10. Rukmani: 2/5 - (1/4 × 2/5) = 3/10. Gopi = 1/5 + 1/10 = 3/10 -> 4 : 3 : 3.",
    },
    {
      text: "Rajan and Rajani have capitals Rs. 3,00,000 and Rs. 2,00,000, profit Rs. 1,50,000, and normal rate of return 20%. Goodwill by Capitalisation Method is:",
      options: ["Rs. 7,50,000", "Rs. 2,50,000", "Rs. 5,00,000", "Rs. 1,50,000"],
      correct: "B",
      topic: "Goodwill Valuation",
      explanation:
        "Capitalised value of profit = 1,50,000 × 100/20 = Rs. 7,50,000. Actual capital = 5,00,000. Goodwill = Rs. 2,50,000.",
    },
    {
      text: "Will goodwill calculated by Capitalisation of Average Profits Method differ from Capitalisation of Super Profits Method for the same data?",
      options: [
        "Yes, Average Profits gives higher goodwill",
        "Yes, Super Profits gives higher goodwill",
        "No, both methods always yield the exact same value of goodwill",
        "Depends on number of years' purchase",
      ],
      correct: "C",
      topic: "Goodwill Valuation",
      explanation:
        "Both capitalisation methods are mathematically identical and yield the exact same goodwill.",
    },
    {
      text: "On September 1, 2014 a major plant repair of Rs. 6,000 was wrongly charged to revenue (profit of 2014). When adjusted for goodwill valuation with 10% p.a. reducing balance depreciation, 2014 profit increases by Rs. 6,000 and decreases by depreciation of:",
      options: ["Rs. 600", "Rs. 200 (for 4 months)", "Rs. 300", "Rs. 400"],
      correct: "B",
      topic: "Goodwill Valuation",
      explanation:
        "From Sept 1 to Dec 31 is 4 months: 6,000 × 10/100 × 4/12 = Rs. 200.",
    },
    {
      text: "X and Y (4:3) admit Z for 1/8 share. Z brings Rs. 7,000 for goodwill. Goodwill already appears in books at Rs. 40,000. How is the Rs. 40,000 existing goodwill written off?",
      options: [
        "X Dr. 20,000, Y Dr. 20,000",
        "X Dr. 22,857, Y Dr. 17,143 (in old ratio 4:3)",
        "Z Dr. 40,000",
        "Retained in Balance Sheet",
      ],
      correct: "B",
      topic: "Goodwill Accounting & Hidden Goodwill",
      explanation:
        "Existing goodwill is written off among old partners in their old ratio 4:3 -> 4/7 × 40,000 ≈ 22,857 and 3/7 × 40,000 ≈ 17,143.",
    },
    {
      text: "Amar and Samar (3:1) admit Kanwar for 1/4 share. Goodwill of firm is Rs. 80,000, and Kanwar cannot bring cash for goodwill. Journal entry for goodwill is:",
      options: [
        "Kanwar's Current A/c Dr. 20,000 To Amar's Capital 15,000, To Samar's Capital 5,000",
        "Kanwar's Capital A/c Dr. 80,000 To Amar 60,000, To Samar 20,000",
        "Goodwill A/c Dr. 20,000 To Kanwar 20,000",
        "No entry",
      ],
      correct: "A",
      topic: "Goodwill Accounting & Hidden Goodwill",
      explanation:
        "Kanwar's share = 1/4 × 80,000 = 20,000, debited to Kanwar's Current A/c and credited to Amar & Samar in sacrificing ratio 3:1.",
    },
    {
      text: "Rajesh and Mukesh (1:1) admit Hari; new PSR is 4:3:2. Goodwill of firm is Rs. 36,000; Hari cannot bring cash. What is the goodwill adjustment entry?",
      options: [
        "Hari's Current A/c Dr. 8,000 To Rajesh 4,000, To Mukesh 4,000",
        "Hari's Current A/c Dr. 8,000 To Rajesh 2,000, To Mukesh 6,000 (sacrificing ratio 1:3)",
        "Hari's Current A/c Dr. 12,000 To Rajesh 6,000, To Mukesh 6,000",
        "No entry",
      ],
      correct: "B",
      topic: "Goodwill Accounting & Hidden Goodwill",
      explanation:
        "Hari's share = 2/9 × 36,000 = 8,000. Rajesh sacrifice = 1/2 - 4/9 = 1/18; Mukesh sacrifice = 1/2 - 3/9 = 3/18. Sacrificing ratio = 1:3 -> Rs. 2,000 and Rs. 6,000.",
    },
    {
      text: "In W and R (3:2), B is admitted for 4/15 share with Rs. 11,000 goodwill premium. W and R withdraw HALF of the goodwill premium. How much cash does W withdraw?",
      options: ["Rs. 6,600", "Rs. 3,300", "Rs. 2,200", "Rs. 5,500"],
      correct: "B",
      topic: "Goodwill Accounting & Hidden Goodwill",
      explanation:
        "W's share of goodwill = 3/5 × 11,000 = 6,600. Half withdrawn = Rs. 3,300.",
    },
    {
      text: "On admission of a partner, an increase in the amount of a liability (e.g., outstanding electricity bill Rs. 200) is:",
      options: [
        "Debited to Revaluation Account",
        "Credited to Revaluation Account",
        "Debited to Cash Account",
        "Credited to Capital Accounts",
      ],
      correct: "A",
      topic: "Revaluation & Reserves",
      explanation:
        "Increase in liability is a loss, so Revaluation A/c is debited.",
    },
    {
      text: "Leela and Meeta (5:3) admit Om; new PSR is 5:3:2. General Reserve Rs. 16,000 and P&L (Cr.) Rs. 24,000 exist. How much total reserve/profit is credited to Leela?",
      options: ["Rs. 20,000", "Rs. 25,000", "Rs. 15,000", "Rs. 40,000"],
      correct: "B",
      topic: "Revaluation & Reserves",
      explanation:
        "Total accumulated profits = 16,000 + 24,000 = 40,000, shared in old ratio 5:3 -> Leela gets 5/8 × 40,000 = Rs. 25,000.",
    },
    {
      text: "A and B (3:1) admit C for 1/4 share; C brings Rs. 20,000 capital. Adjusted capitals of A and B are Rs. 50,000 and Rs. 12,000. If capitals are made proportionate to new PSR (9:3:4), how much cash will A withdraw and B bring?",
      options: [
        "A withdraws Rs. 5,000; B brings Rs. 3,000",
        "A brings Rs. 5,000; B withdraws Rs. 3,000",
        "A withdraws Rs. 10,000; B brings Rs. 8,000",
        "No adjustment",
      ],
      correct: "A",
      topic: "Capital Adjustment & Change in PSR",
      explanation:
        "Total capital based on C = 20,000 × 4 = 80,000. Required: A = 9/16 × 80,000 = 45,000 (withdraws 5,000); B = 3/16 × 80,000 = 15,000 (brings 3,000).",
    },
    {
      text: "Pinky, Qumar and Roopa (3:2:1) admit Seema for 1/4 share (1/8 from Pinky, 1/16 each from Qumar & Roopa). Total new capital is Rs. 2,40,000. New PSR is 9:7:2:6? Wait: Pinky 3/6 - 1/8 = 9/24; Qumar 2/6 - 1/16 = 13/48; Roopa 1/6 - 1/16 = 5/48; Seema 12/48 -> 18:13:5:12. Pinky's required capital is:",
      options: ["Rs. 90,000", "Rs. 80,000", "Rs. 60,000", "Rs. 65,000"],
      correct: "A",
      topic: "Capital Adjustment & Change in PSR",
      explanation:
        "Pinky's new share = 1/2 - 1/8 = 3/8. Required capital = 3/8 × 2,40,000 = Rs. 90,000.",
    },
    {
      text: "Under AS 26, if purchased goodwill is recorded in the books as an asset, it should be written off over a period NOT exceeding:",
      options: ["3 years", "5 years", "10 years", "25 years"],
      correct: "C",
      topic: "Goodwill Accounting & Hidden Goodwill",
      explanation:
        "AS 26 states that intangible assets should be written off as early as possible, normally not exceeding 10 years.",
    },
    {
      text: "When A, B, and C change their profit-sharing ratio without admitting or retiring anyone, which adjustments are required?",
      options: [
        "Only goodwill adjustment",
        "Goodwill adjustment, Revaluation of assets/liabilities, transfer of reserves/accumulated P&L in old PSR, and capital adjustment (if agreed)",
        "Closure of books via Realisation A/c",
        "No adjustments",
      ],
      correct: "B",
      topic: "Capital Adjustment & Change in PSR",
      explanation:
        "Change in PSR is a reconstitution requiring goodwill adjustment in sacrificing/gaining ratio, revaluation, and transfer of reserves in old PSR.",
    },
    {
      text: "In the books of A and B (2:1), Plant (Rs. 1,00,000) is appreciated TO Rs. 1,20,000, Building (Rs. 1,50,000) appreciated BY 10%, Stock overvalued by Rs. 4,000, Provision for doubtful debts 5% on Rs. 60,000, unrecorded creditors Rs. 1,000. What is the net gain on Revaluation?",
      options: ["Rs. 35,000", "Rs. 27,000", "Rs. 28,000", "Rs. 19,000"],
      correct: "B",
      topic: "Revaluation & Reserves",
      explanation:
        "Gains: Plant 20,000 + Building 15,000 = 35,000. Losses: Stock 4,000 + Provision 3,000 + Creditors 1,000 = 8,000. Net gain = 35,000 - 8,000 = Rs. 27,000.",
    },
    {
      text: "A and B (3:2) admit C. Existing balance of General Reserve is Rs. 20,000 and P&L (Dr.) is Rs. 10,000. What is the net credit to A's Capital A/c from these two items?",
      options: ["Rs. 8,000", "Rs. 6,000", "Rs. 12,000", "Rs. 4,000"],
      correct: "B",
      topic: "Revaluation & Reserves",
      explanation:
        "General Reserve Cr. to A = 3/5 × 20,000 = 12,000. P&L Dr. to A = 3/5 × 10,000 = 6,000. Net Cr. = Rs. 6,000.",
    },
    {
      text: "Which account is debited when an unrecorded asset is recorded at the time of admission?",
      options: [
        "Revaluation Account",
        "Concerned Asset Account",
        "Bank Account",
        "Partners' Capital Account",
      ],
      correct: "B",
      topic: "Revaluation & Reserves",
      explanation:
        "Entry: Asset A/c Dr. To Revaluation A/c.",
    },
    {
      text: "Mohan Lal and Sohan Lal (3:2) admit Ram Lal for 1/4 share. Goodwill is valued at 3 years' purchase of 4 years' average profit (50,000; 60,000; 90,000; 70,000). What is Ram Lal's share of goodwill?",
      options: ["Rs. 2,02,500", "Rs. 67,500", "Rs. 50,625", "Rs. 45,000"],
      correct: "C",
      topic: "Goodwill Valuation",
      explanation:
        "Average profit = 2,70,000/4 = 67,500. Firm goodwill = 67,500 × 3 = 2,02,500. Ram Lal's 1/4 share = Rs. 50,625.",
    },
    {
      text: "If a new partner brings in Rs. 20,000 as capital and Rs. 5,000 as premium for goodwill, and the partners decide to RETAIN goodwill in the business, how many entries are passed for goodwill?",
      options: [
        "Only 2 entries (receipt + distribution to sacrificing partners); no withdrawal entry",
        "3 entries including withdrawal",
        "No entry",
        "Only 1 entry",
      ],
      correct: "A",
      topic: "Goodwill Accounting & Hidden Goodwill",
      explanation:
        "When goodwill is retained in business, no additional withdrawal entry is passed.",
    },
    {
      text: "Amar and Akbar (1:1) admit Anthony; new PSR is 4:3:2. Anthony cannot bring his goodwill share of Rs. 45,000 in cash. How much is credited to Amar and Akbar?",
      options: [
        "Amar Rs. 22,500, Akbar Rs. 22,500",
        "Amar Rs. 11,250, Akbar Rs. 33,750 (sacrificing ratio 1:3)",
        "Amar Rs. 30,000, Akbar Rs. 15,000",
        "Only Amar Rs. 45,000",
      ],
      correct: "B",
      topic: "Goodwill Accounting & Hidden Goodwill",
      explanation:
        "Amar sacrifice = 1/2 - 4/9 = 1/18; Akbar sacrifice = 1/2 - 3/9 = 3/18. Ratio = 1:3 -> Amar gets 11,250, Akbar gets 33,750.",
    },
    {
      text: "If a partner's capital is adjusted on admission using the new partner's capital, the total capital of the new firm is calculated as:",
      options: [
        "New Partner's Capital × Reciprocal of New Partner's Share",
        "Sum of Old Capitals only",
        "New Partner's Capital × Old Ratio",
        "Average of Old and New Capitals",
      ],
      correct: "A",
      topic: "Capital Adjustment & Change in PSR",
      explanation:
        "Total Capital of New Firm = New Partner's Capital × (1 / New Partner's Share).",
    },
    {
      text: "When existing partners' capitals are adjusted through Current Accounts instead of Cash, a partner with EXCESS capital has:",
      options: [
        "Partner's Capital A/c Dr. To Partner's Current A/c",
        "Partner's Current A/c Dr. To Partner's Capital A/c",
        "Cash A/c Dr. To Partner's Capital A/c",
        "Revaluation A/c Dr. To Current A/c",
      ],
      correct: "A",
      topic: "Capital Adjustment & Change in PSR",
      explanation:
        "Excess capital is transferred out of Capital A/c to the credit of Partner's Current A/c.",
    },
  ]
);

export const ACC_CH2_TESTS: SeedTestEntry[] = [
  accCh2Topic1,
  accCh2Topic2,
  accCh2Topic3,
  accCh2Chapter,
];
