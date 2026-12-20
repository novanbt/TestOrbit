import { buildSeedEntry, type SeedTestEntry } from "./types";

const accCh4Topic1 = buildSeedEntry(
  {
    id: "acc12-c4-t1",
    slug: "class-12-accountancy-c4-modes-dissolution-settlement-sec-48-49",
    title: "Dissolution of Firm: Modes & Settlement of Accounts (Sec 39, 48, 49)",
    difficulty: "Beginner",
    durationMinutes: 20,
    description:
      "Topic-wise test covering Dissolution of Partnership vs Dissolution of Firm (Sec 39), modes of dissolution, Section 48 order of asset application, and Section 49 Firm vs Private Debts.",
    topics: [
      "Dissolution of Partnership vs Firm",
      "Modes of Dissolution",
      "Section 48: Treatment of Losses",
      "Section 48: Order of Application of Assets",
      "Section 49: Firm Debts vs Private Debts",
    ],
    tags: ["Class 12", "Accountancy", "Chapter 4", "Dissolution", "Section 48", "Topic Test"],
  },
  [
    {
      text: "According to Section 39 of the Indian Partnership Act, 1932, the dissolution of partnership between ALL the partners of a firm is called:",
      options: [
        "Reconstitution of firm",
        "Dissolution of the firm",
        "Dissolution of partnership only",
        "Amalgamation",
      ],
      correct: "B",
      topic: "Dissolution of Partnership vs Firm",
      explanation:
        "Section 39 defines 'dissolution of the firm' as the dissolution of partnership between all the partners, bringing the firm's existence to an end.",
    },
    {
      text: "Which statement correctly distinguishes Dissolution of Partnership from Dissolution of Firm?",
      options: [
        "Dissolution of partnership necessarily dissolves the firm",
        "Dissolution of firm necessarily involves dissolution of partnership, but dissolution of partnership does NOT necessarily dissolve the firm",
        "Books of account are closed in both cases",
        "Court intervention is mandatory in both",
      ],
      correct: "B",
      topic: "Dissolution of Partnership vs Firm",
      explanation:
        "Admission, retirement, or death dissolves the old partnership (reconstitution) while the firm continues; dissolution of firm closes the business and ends all partner relations.",
    },
    {
      text: "When a firm is dissolved, assets are sold and liabilities are paid off, and the books of account are:",
      options: [
        "Revalued and continued",
        "Closed permanently",
        "Transferred to Revaluation Account",
        "Kept open for new partners",
      ],
      correct: "B",
      topic: "Dissolution of Partnership vs Firm",
      explanation:
        "On dissolution of a firm, the business stops and all books of account are closed.",
    },
    {
      text: "Which of the following causes COMPULSORY dissolution of a firm?",
      options: [
        "Retirement of a partner",
        "All partners or all except one partner become insolvent, OR the business becomes illegal",
        "Death of one partner out of four",
        "Change in profit-sharing ratio",
      ],
      correct: "B",
      topic: "Modes of Dissolution",
      explanation:
        "A firm is compulsorily dissolved when all (or all but one) partners become insolvent, or when the business becomes unlawful/illegal (e.g., partner becomes an alien enemy).",
    },
    {
      text: "In case of a 'partnership at will', how may a firm be dissolved by notice?",
      options: [
        "Only with consent of all partners",
        "If any one partner gives a notice in writing to the other partners signifying his intention to dissolve the firm",
        "Only by court order",
        "Only after 5 years",
      ],
      correct: "B",
      topic: "Modes of Dissolution",
      explanation:
        "In a partnership at will, any partner can dissolve the firm by giving written notice to the other partners.",
    },
    {
      text: "Which of the following is NOT a ground for dissolution by Court at the suit of a partner?",
      options: [
        "A partner becomes insane or permanently incapable",
        "A partner is guilty of misconduct affecting the business",
        "The business cannot be carried on except at a loss",
        "A partner takes a short vacation",
      ],
      correct: "D",
      topic: "Modes of Dissolution",
      explanation:
        "Insanity, permanent incapacity, misconduct, persistent breach of agreement, transfer of entire interest, continuous loss, or just and equitable grounds allow court dissolution.",
    },
    {
      text: "Under Section 48(a) of the Partnership Act, losses including deficiencies of capital on dissolution shall be paid in which order?",
      options: [
        "First out of capital, next out of profits, lastly by partners individually",
        "First out of profits, next out of capital of partners, and lastly (if necessary) by partners individually in their profit-sharing ratio",
        "First by partners' loans, then profits",
        "Equally regardless of PSR",
      ],
      correct: "B",
      topic: "Section 48: Treatment of Losses",
      explanation:
        "Section 48(a) order: (i) out of profits, (ii) out of capital, (iii) by partners individually in their profit-sharing ratio.",
    },
    {
      text: "Under Section 48(b), the assets of the firm on dissolution must be applied in which exact order?",
      options: [
        "Partner's Loan -> Third-party debts -> Partner's Capital -> Residue in PSR",
        "Third-party debts -> Partner's Loan (proportionately) -> Partner's Capital (proportionately) -> Residue in PSR",
        "Partner's Capital -> Third-party debts -> Partner's Loan",
        "Third-party debts -> Partner's Capital -> Partner's Loan",
      ],
      correct: "B",
      topic: "Section 48: Order of Application of Assets",
      explanation:
        "Section 48(b): (i) outside/third-party debts (secured have precedence over unsecured), (ii) partner's loan/advances, (iii) partner's capital, (iv) residue in PSR.",
    },
    {
      text: "Yastin (a partner) wants her loan of Rs. 2,00,000 paid off before capitals, while Amart (another partner) wants capitals paid first. Who is legally right?",
      options: [
        "Amart is right",
        "Yastin is right (under Section 48, partner's loan is paid after third-party debts and BEFORE partners' capitals)",
        "Both are paid simultaneously",
        "Neither; loan is written off",
      ],
      correct: "B",
      topic: "Section 48: Order of Application of Assets",
      explanation:
        "Partner's loan ranks ahead of partners' capitals under Section 48(b).",
    },
    {
      text: "Under Section 49 (Private Debts and Firm's Debts), how is a partner's PRIVATE property applied?",
      options: [
        "First to pay firm's debts, then private debts",
        "First in payment of his private debts, and only the surplus (if any) may be used for firm's debts if firm assets are insufficient",
        "Equally between firm and private creditors",
        "Includes personal properties of his wife and children",
      ],
      correct: "B",
      topic: "Section 49: Firm Debts vs Private Debts",
      explanation:
        "Section 49: Firm property pays firm debts first; private property pays private debts first, and surplus pays firm debts (excluding personal property of wife/children).",
    },
    {
      text: "Among third-party debts of a dissolved firm, which loans have precedence?",
      options: [
        "Unsecured loans over secured loans",
        "Secured loans have precedence over unsecured loans",
        "Partner's spouse's loan over bank mortgage",
        "All rank equally",
      ],
      correct: "B",
      topic: "Section 48: Order of Application of Assets",
      explanation:
        "Secured loans have precedence over unsecured loans when paying outside liabilities.",
    },
    {
      text: "If a partner is insolvent and unable to contribute towards the debit balance (deficiency) of his capital account, in the absence of any agreement, the solvent partners bear that capital loss according to Garner vs. Murray in:",
      options: [
        "Their profit-sharing ratio",
        "The ratio of their capitals as on the date of dissolution",
        "Equal ratio",
        "Gaining ratio",
      ],
      correct: "B",
      topic: "Section 48: Treatment of Losses",
      explanation:
        "Under Garner vs. Murray principle, solvent partners bear an insolvent partner's capital deficiency in the ratio of their capitals on the date of dissolution.",
    },
    {
      text: "If the balance available after paying outside creditors is NOT adequate to pay off all partners' loans in full, how are partners' loans paid?",
      options: [
        "In full by borrowing",
        "Proportionately",
        "Senior partner gets full, junior gets nil",
        "In profit-sharing ratio",
      ],
      correct: "B",
      topic: "Section 48: Order of Application of Assets",
      explanation:
        "Section 48(b)(ii) specifies paying each partner proportionately what is due for advances/loans.",
    },
    {
      text: "What happens on the death of a partner if the partnership deed has no clause for continuation?",
      options: [
        "Nothing happens",
        "Subject to contract between partners, the firm is dissolved on the happening of that contingency",
        "Court must order dissolution",
        "New partner is automatically admitted",
      ],
      correct: "B",
      topic: "Modes of Dissolution",
      explanation:
        "Subject to contract between partners, a firm is dissolved on death/insolvency of a partner, expiry of fixed term, or completion of venture.",
    },
    {
      text: "Does the private property of a partner available for paying firm's debts under Section 49 include the personal jewellery/property of his wife and children?",
      options: [
        "Yes, always",
        "No, private property of the partner does NOT include personal properties of his wife and children",
        "Only if they are nominees",
        "Only 50%",
      ],
      correct: "B",
      topic: "Section 49: Firm Debts vs Private Debts",
      explanation:
        "NCERT explicitly notes that private property of the partner does not include the personal properties of his wife and children.",
    },
  ]
);

const accCh4Topic2 = buildSeedEntry(
  {
    id: "acc12-c4-t2",
    slug: "class-12-accountancy-c4-realisation-account-creditors-settlement",
    title: "Dissolution: Realisation Account, Assets, Liabilities & Creditor Settlement",
    difficulty: "Intermediate",
    durationMinutes: 25,
    description:
      "Topic-wise test covering Realisation Account preparation, transferring assets/provisions/bank overdraft, unrecorded items, and settling creditors via assets.",
    topics: [
      "Realisation Account Transfers",
      "Provisions & Bank Overdraft",
      "Unrecorded Assets & Liabilities",
      "Asset Taken Over by Partner",
      "Settlement with Creditors via Assets",
    ],
    tags: ["Class 12", "Accountancy", "Chapter 4", "Realisation Account", "Creditors"],
  },
  [
    {
      text: "Which of the following is NOT transferred to the Realisation Account on dissolution of a firm?",
      options: [
        "Goodwill",
        "Bank Overdraft",
        "Cash in hand / Cash at bank and Fictitious Assets",
        "Provision for doubtful debts",
      ],
      correct: "C",
      topic: "Realisation Account Transfers",
      explanation:
        "Cash/Bank balances and fictitious assets (like P&L Dr.) are NOT transferred to Realisation A/c. Bank overdraft IS an external liability, so it IS transferred to Realisation A/c.",
    },
    {
      text: "On dissolution of a firm, Bank Overdraft is transferred to:",
      options: [
        "Cash Account",
        "Bank Account",
        "Realisation Account (Credit side)",
        "Partners' Capital Account",
      ],
      correct: "C",
      topic: "Provisions & Bank Overdraft",
      explanation:
        "Bank overdraft is an external liability and is transferred to the Credit side of Realisation Account.",
    },
    {
      text: "When Sundry Debtors are Rs. 21,500 less Provision for Doubtful Debts Rs. 500 (Net Rs. 21,000), how are they transferred to Realisation Account?",
      options: [
        "Debtors Rs. 21,000 on Debit side only",
        "Debtors at gross value Rs. 21,500 on Debit side, and Provision Rs. 500 on Credit side",
        "Provision is transferred to Capital A/c",
        "Neither is transferred",
      ],
      correct: "B",
      topic: "Provisions & Bank Overdraft",
      explanation:
        "Debtors are transferred at gross value (Dr.) and Provision for doubtful debts is transferred to the Credit side of Realisation A/c (and is NOT 'paid off').",
    },
    {
      text: "After transferring external liabilities like Creditors and Bills Payable to Realisation Account, in the ABSENCE of any information regarding their payment, such liabilities are treated as:",
      options: [
        "Never paid",
        "Fully paid (at book value)",
        "Partly paid",
        "Paid at 50%",
      ],
      correct: "B",
      topic: "Realisation Account Transfers",
      explanation:
        "In the absence of specific information, all external liabilities transferred to Realisation A/c are assumed to be paid in full at book value.",
    },
    {
      text: "When an UNRECORDED asset is taken over by a partner, it is shown on:",
      options: [
        "Debit of Realisation Account",
        "Credit of Realisation Account (and Debit of Partner's Capital A/c)",
        "Debit of Bank Account",
        "Credit of Partner's Capital Account",
      ],
      correct: "B",
      topic: "Unrecorded Assets & Liabilities",
      explanation:
        "Partner's Capital A/c Dr. To Realisation A/c (credited to Realisation A/c).",
    },
    {
      text: "When an UNRECORDED liability is paid off on dissolution, it is shown on:",
      options: [
        "Debit of Realisation Account (Realisation A/c Dr. To Bank A/c)",
        "Credit of Realisation Account",
        "Debit of Bank Account",
        "Debit of Partners' Capital Account",
      ],
      correct: "A",
      topic: "Unrecorded Assets & Liabilities",
      explanation:
        "Paying an unrecorded liability is an outflow/loss: Realisation A/c Dr. To Bank A/c.",
    },
    {
      text: "When a creditor accepts an asset (already transferred to Realisation A/c) in FULL and FINAL settlement of his claim, what journal entry is passed?",
      options: [
        "Creditor's A/c Dr. To Asset A/c",
        "Realisation A/c Dr. To Bank A/c",
        "No journal entry is needed",
        "Bank A/c Dr. To Realisation A/c",
      ],
      correct: "C",
      topic: "Settlement with Creditors via Assets",
      explanation:
        "Since both the asset and the creditor are already in the Realisation Account, no entry is required when a creditor accepts an asset in full settlement.",
    },
    {
      text: "A creditor to whom Rs. 10,000 was due accepts office equipment worth Rs. 8,000 and is paid Rs. 2,000 in cash. What entry is recorded?",
      options: [
        "Realisation A/c Dr. 10,000 To Bank A/c 10,000",
        "Realisation A/c Dr. 2,000 To Bank A/c 2,000 (for cash payment only)",
        "Equipment A/c Dr. 8,000 To Creditors 8,000",
        "No entry",
      ],
      correct: "B",
      topic: "Settlement with Creditors via Assets",
      explanation:
        "When a creditor accepts an asset in part payment, the journal entry is made ONLY for the cash paid: Realisation A/c Dr. 2,000 To Bank A/c 2,000.",
    },
    {
      text: "Creditors were Rs. 90,000. They accepted Buildings valued at Rs. 1,20,000 and paid Rs. 30,000 cash to the firm. What is the journal entry?",
      options: [
        "Realisation A/c Dr. 30,000 To Bank A/c 30,000",
        "Bank A/c Dr. 30,000 To Realisation A/c 30,000",
        "Bank A/c Dr. 1,20,000 To Realisation A/c 1,20,000",
        "No entry",
      ],
      correct: "B",
      topic: "Settlement with Creditors via Assets",
      explanation:
        "When a creditor accepts an asset of higher value and pays the excess cash to the firm: Bank A/c Dr. 30,000 To Realisation A/c 30,000.",
    },
    {
      text: "There was an old computer written off in the books last year. Partner Nitin takes it over for Rs. 3,000 on dissolution. What is the journal entry?",
      options: [
        "Bank A/c Dr. 3,000 To Realisation A/c 3,000",
        "Nitin's Capital A/c Dr. 3,000 To Realisation A/c 3,000",
        "Realisation A/c Dr. 3,000 To Nitin's Capital A/c 3,000",
        "Computer A/c Dr. 3,000 To Nitin's Capital A/c 3,000",
      ],
      correct: "B",
      topic: "Asset Taken Over by Partner",
      explanation:
        "Any unrecorded asset taken over by a partner debits his Capital A/c and credits Realisation A/c.",
    },
    {
      text: "Ashish (an old customer whose account of Rs. 1,000 was written off as bad last year) pays 60% on dissolution. What entry is passed?",
      options: [
        "Bank A/c Dr. 600 To Realisation A/c 600",
        "Bank A/c Dr. 600 To Bad Debts Recovered A/c 600",
        "Bank A/c Dr. 1,000 To Realisation A/c 1,000",
        "No entry",
      ],
      correct: "A",
      topic: "Unrecorded Assets & Liabilities",
      explanation:
        "All realisations of unrecorded assets or bad debts recovered on dissolution are credited directly to Realisation Account.",
    },
    {
      text: "When a partner takes responsibility to discharge a firm's liability (e.g., Ashwani agrees to pay Mrs. Ashwani's loan of Rs. 10,000), the journal entry is:",
      options: [
        "Realisation A/c Dr. 10,000 To Ashwani's Capital A/c 10,000",
        "Ashwani's Capital A/c Dr. 10,000 To Realisation A/c 10,000",
        "Mrs. Ashwani's Loan A/c Dr. 10,000 To Bank A/c 10,000",
        "No entry",
      ],
      correct: "A",
      topic: "Realisation Account Transfers",
      explanation:
        "Mrs. Ashwani's loan is an external liability (already transferred to Realisation Cr.); when Ashwani assumes it, Realisation A/c is debited and Ashwani's Capital A/c is credited.",
    },
    {
      text: "In Ashwani and Bharat's Balance Sheet, Investment Fluctuation Reserve of Rs. 2,000 appears along with Investments of Rs. 20,000. On dissolution, where is Investment Fluctuation Reserve transferred?",
      options: [
        "Partners' Capital Accounts",
        "Credit side of Realisation Account",
        "Debit side of Realisation Account",
        "Bank Account",
      ],
      correct: "B",
      topic: "Provisions & Bank Overdraft",
      explanation:
        "Since Investments (the asset against which IFR was created) are transferred to Realisation A/c, Investment Fluctuation Reserve is also transferred to the Credit side of Realisation A/c.",
    },
    {
      text: "Land and Building (book value Rs. 1,60,000) is sold for Rs. 3,00,000 through a broker who charges 2% commission. What net amount is credited to Realisation Account (Bank A/c Dr.)?",
      options: ["Rs. 3,00,000", "Rs. 2,94,000", "Rs. 1,60,000", "Rs. 3,06,000"],
      correct: "B",
      topic: "Realisation Account Transfers",
      explanation:
        "2% commission on 3,00,000 = Rs. 6,000. Net cash realised = 3,00,000 - 6,000 = Rs. 2,94,000.",
    },
    {
      text: "How does a Realisation Account differ from a Revaluation Account?",
      options: [
        "Realisation A/c is prepared on admission/retirement; Revaluation A/c on dissolution",
        "Realisation A/c is prepared on dissolution of firm to close books; Revaluation A/c is prepared on reconstitution while firm continues",
        "Both are identical",
        "Realisation A/c only records cash",
      ],
      correct: "B",
      topic: "Realisation Account Transfers",
      explanation:
        "Realisation A/c is prepared once at dissolution to record book values of assets/liabilities and their final settlement; Revaluation A/c is prepared at reconstitution to record changes in values.",
    },
  ]
);

const accCh4Topic3 = buildSeedEntry(
  {
    id: "acc12-c4-t3",
    slug: "class-12-accountancy-c4-expenses-partner-loan-final-settlement",
    title: "Dissolution: Realisation Expenses, Partner's Loan & Final Settlement",
    difficulty: "Intermediate",
    durationMinutes: 25,
    description:
      "Topic-wise test covering all cases of realisation expenses & remuneration, Partner's Loan Account, Loan to Partner, Reserves, and closing Bank/Cash Account.",
    topics: [
      "Realisation Expenses (Firm vs Partner)",
      "Remuneration + Expenses Cases",
      "Partner's Loan vs Loan to Partner",
      "Accumulated Profits & Fictitious Assets",
      "Final Settlement & Bank Account Verification",
    ],
    tags: ["Class 12", "Accountancy", "Chapter 4", "Realisation Expenses", "Partner Loan"],
  },
  [
    {
      text: "When realisation expenses are paid by the FIRM on behalf of a partner (who had agreed to bear them), such expenses are debited to:",
      options: [
        "Realisation Account",
        "Partner's Capital Account (Partner's Capital A/c Dr. To Bank A/c)",
        "Partner's Loan Account",
        "Cash Account",
      ],
      correct: "B",
      topic: "Realisation Expenses (Firm vs Partner)",
      explanation:
        "When the partner agreed to bear the expenses but the firm pays them, the partner's Capital A/c is debited and Bank A/c is credited.",
    },
    {
      text: "When a partner agrees to bear realisation expenses AND pays them himself out of his pocket, what journal entry is recorded in the firm's books?",
      options: [
        "Realisation A/c Dr. To Partner's Capital A/c",
        "Partner's Capital A/c Dr. To Bank A/c",
        "No entry is required",
        "Realisation A/c Dr. To Bank A/c",
      ],
      correct: "C",
      topic: "Realisation Expenses (Firm vs Partner)",
      explanation:
        "Since the partner was supposed to bear the expense and paid it himself, no entry is required in the firm's books.",
    },
    {
      text: "Shobha was allowed remuneration of Rs. 15,000 to look after dissolution work and agreed to bear dissolution expenses. Actual expenses paid by her were Rs. 11,800. What is the journal entry?",
      options: [
        "Realisation A/c Dr. 15,000 To Shobha's Capital A/c 15,000 (only remuneration entry; expenses ignored)",
        "Realisation A/c Dr. 11,800 To Shobha's Capital A/c 11,800",
        "Realisation A/c Dr. 26,800 To Shobha's Capital A/c 26,800",
        "No entry",
      ],
      correct: "A",
      topic: "Remuneration + Expenses Cases",
      explanation:
        "Only the agreed remuneration of Rs. 15,000 is debited to Realisation A/c and credited to Shobha's Capital A/c.",
    },
    {
      text: "Anubha was allowed remuneration of Rs. 12,000 and agreed to bear dissolution expenses. Actual expenses Rs. 9,500 were paid by the FIRM. What are the two journal entries?",
      options: [
        "(i) Realisation Dr. 12,000 To Anubha's Capital 12,000; (ii) Anubha's Capital Dr. 9,500 To Bank 9,500",
        "(i) Realisation Dr. 12,000 To Anubha 12,000; (ii) Realisation Dr. 9,500 To Bank 9,500",
        "Realisation Dr. 2,500 To Anubha 2,500",
        "No entry",
      ],
      correct: "A",
      topic: "Remuneration + Expenses Cases",
      explanation:
        "Remuneration is credited to Anubha's Capital A/c (Realisation Dr.), and expenses borne by her but paid by firm are debited to Anubha's Capital A/c (Bank Cr.).",
    },
    {
      text: "Anubha was allowed Rs. 8,500 remuneration and agreed to bear expenses UP TO Rs. 6,000. Actual expenses paid by her were Rs. 7,600. How much extra expense (paid by her on behalf of the firm) is credited to Anubha's Capital A/c?",
      options: ["Rs. 7,600", "Rs. 6,000", "Rs. 1,600", "Nil"],
      correct: "C",
      topic: "Remuneration + Expenses Cases",
      explanation:
        "Anubha bears up to Rs. 6,000; the excess Rs. 7,600 - Rs. 6,000 = Rs. 1,600 is borne by the firm and credited to Anubha's Capital A/c (Realisation Dr. 1,600).",
    },
    {
      text: "Vibha was allowed remuneration of Rs. 14,000 and agreed to take over Investments (book value Rs. 13,000, already transferred to Realisation A/c) towards full payment of her remuneration. What entry is passed?",
      options: [
        "Realisation A/c Dr. 14,000 To Vibha's Capital A/c 14,000",
        "Vibha's Capital A/c Dr. 13,000 To Realisation A/c 13,000",
        "No entry (remuneration payable to Vibha equals asset taken by Vibha in Realisation)",
        "Realisation A/c Dr. 1,000 To Vibha's Capital A/c 1,000",
      ],
      correct: "C",
      topic: "Remuneration + Expenses Cases",
      explanation:
        "As shown in NCERT Illustration 3(g), when a partner takes an asset already in Realisation A/c in settlement of dissolution remuneration, no entry is passed.",
    },
    {
      text: "On dissolution of a firm, Partner's Loan Account (appearing on Liabilities side) is transferred to:",
      options: [
        "Realisation Account",
        "Partner's Capital Account",
        "Partner's Current Account",
        "None of the above (paid directly through Bank: Partner's Loan A/c Dr. To Bank A/c)",
      ],
      correct: "D",
      topic: "Partner's Loan vs Loan to Partner",
      explanation:
        "Partner's Loan A/c is NOT transferred to Realisation A/c or Capital A/c; it is settled separately after outside liabilities by debiting Partner's Loan A/c and crediting Bank A/c.",
    },
    {
      text: "On dissolution, how is 'Loan to a Partner' (appearing on the ASSETS side of the Balance Sheet, e.g., Loan to Ashu Rs. 10,000) settled?",
      options: [
        "Transferred to Realisation A/c",
        "Settled by receiving cash from the partner (Bank A/c Dr. To Loan to Partner A/c) or adjusting against his Capital",
        "Written off as bad debt",
        "Credited to General Reserve",
      ],
      correct: "B",
      topic: "Partner's Loan vs Loan to Partner",
      explanation:
        "Loan to a partner is NOT transferred to Realisation A/c; it is recovered in cash (Bank A/c Dr. To Loan to Partner A/c).",
    },
    {
      text: "What is the treatment of a loan given by a partner's SPOUSE (e.g., Mrs. Surjit's loan or Sonia's husband's loan) on dissolution?",
      options: [
        "Treated like Partner's Loan and NOT transferred to Realisation A/c",
        "Treated as an external third-party liability and transferred to Credit side of Realisation A/c",
        "Transferred to Partner's Capital A/c directly",
        "Ignored",
      ],
      correct: "B",
      topic: "Partner's Loan vs Loan to Partner",
      explanation:
        "A loan from a partner's spouse is an external third-party liability and is transferred to Realisation A/c.",
    },
    {
      text: "On dissolution, accumulated profits and reserves (like General Reserve, Reserve Fund) are transferred to:",
      options: [
        "Realisation Account",
        "Partners' Capital Accounts in their profit-sharing ratio",
        "Bank Account",
        "Creditors",
      ],
      correct: "B",
      topic: "Accumulated Profits & Fictitious Assets",
      explanation:
        "General Reserve and accumulated profits are credited to Partners' Capital Accounts in their profit-sharing ratio.",
    },
    {
      text: "On dissolution, fictitious assets (like Profit & Loss Account debit balance on Assets side) are transferred to:",
      options: [
        "Debit side of Realisation Account",
        "Debit side of Partners' Capital Accounts in their profit-sharing ratio",
        "Bank Account",
        "Credit side of Partners' Capital Accounts",
      ],
      correct: "B",
      topic: "Accumulated Profits & Fictitious Assets",
      explanation:
        "Fictitious assets / accumulated losses are debited to Partners' Capital Accounts in their profit-sharing ratio.",
    },
    {
      text: "On dissolution of a firm, Partners' Capital Accounts are finally closed through:",
      options: [
        "Realisation Account",
        "Drawings Account",
        "Bank / Cash Account",
        "Loan Account",
      ],
      correct: "C",
      topic: "Final Settlement & Bank Account Verification",
      explanation:
        "After all adjustments, partners with debit balances bring in cash and partners with credit balances are paid off via Bank/Cash Account.",
    },
    {
      text: "When a partner's Capital Account shows a DEBIT balance after all dissolution adjustments, he/she brings in cash. What is the journal entry?",
      options: [
        "Partner's Capital A/c Dr. To Bank A/c",
        "Bank A/c Dr. To Partner's Capital A/c",
        "Realisation A/c Dr. To Partner's Capital A/c",
        "Bank A/c Dr. To Realisation A/c",
      ],
      correct: "B",
      topic: "Final Settlement & Bank Account Verification",
      explanation:
        "Cash brought in by a partner with debit capital balance: Bank A/c Dr. To Partner's Capital A/c.",
    },
    {
      text: "In a dissolution problem where Partners' Current Accounts exist (Fixed Capital Method), how are Current Account balances handled?",
      options: [
        "Transferred to Realisation A/c",
        "Transferred to respective Partners' Capital Accounts after posting adjustments",
        "Paid through Loan A/c",
        "Ignored",
      ],
      correct: "B",
      topic: "Final Settlement & Bank Account Verification",
      explanation:
        "Reserves, realisation profit/loss, and assets/liabilities taken are posted to Current A/cs, and their final balances are transferred to respective Capital Accounts before closing via Bank.",
    },
    {
      text: "What is the built-in mathematical check that all dissolution ledger accounts are accurate?",
      options: [
        "Realisation profit equals General Reserve",
        "The aggregate final amount payable to partners equals the exact balance available in Bank/Cash Account (so Bank A/c tallies with zero closing balance)",
        "Assets equal Liabilities",
        "Creditors equal Debtors",
      ],
      correct: "B",
      topic: "Final Settlement & Bank Account Verification",
      explanation:
        "In dissolution, the Bank/Cash Account must tally completely with no remaining balance.",
    },
  ]
);

const accCh4Chapter = buildSeedEntry(
  {
    id: "acc12-c4-ch",
    slug: "class-12-accountancy-c4-complete-chapter-test",
    title: "Chapter 4 Complete Test: Dissolution of Partnership Firm",
    difficulty: "Intermediate",
    durationMinutes: 40,
    description:
      "Comprehensive 25-question test covering modes of dissolution, Sec 39/48/49, Realisation Account numericals, expenses, partner's loan, and final settlement.",
    topics: [
      "Modes & Legal Provisions",
      "Realisation Account Transfers",
      "Creditors & Unrecorded Items",
      "Realisation Expenses & Partner Loan",
      "Full Dissolution Numericals",
    ],
    tags: ["Class 12", "Accountancy", "Chapter 4", "Chapter Test", "Dissolution"],
  },
  [
    {
      text: "If all partners except one become insolvent, the firm is:",
      options: [
        "Reconstituted",
        "Compulsorily dissolved",
        "Dissolved only by court order",
        "Continued by the solvent partner as partnership",
      ],
      correct: "B",
      topic: "Modes & Legal Provisions",
      explanation:
        "At least two competent partners are required for a partnership; if all or all but one become insolvent, compulsory dissolution occurs.",
    },
    {
      text: "When a partner becomes insane or permanently incapable of performing duties, the firm may be dissolved:",
      options: [
        "Compulsorily without court",
        "By order of the Court at the suit of a partner",
        "Automatically on the same day",
        "Never",
      ],
      correct: "B",
      topic: "Modes & Legal Provisions",
      explanation:
        "Insanity or permanent incapacity of a partner is a ground for Dissolution by Court.",
    },
    {
      text: "Under Section 48, outside liabilities are paid FIRST, followed by:",
      options: [
        "Partners' Capitals",
        "Partners' Loans/Advances (proportionately if inadequate)",
        "General Reserve",
        "Realisation Profit",
      ],
      correct: "B",
      topic: "Modes & Legal Provisions",
      explanation:
        "Order: Third-party debts -> Partner's Loan -> Partner's Capital -> Residue in PSR.",
    },
    {
      text: "Supriya and Monika (3:2) dissolve their firm. Stock (7,500), Debtors (21,500 less Provision 500), Fixed Assets (36,500); Creditors (48,000). Debtors realised at 5% discount (20,425), Stock Rs. 7,000, Fixed Assets Rs. 42,000; Expenses Rs. 1,500; Creditors paid in full. What is Realisation Profit?",
      options: ["Rs. 2,925", "Rs. 3,425", "Rs. 1,925", "Rs. 4,425"],
      correct: "A",
      topic: "Full Dissolution Numericals",
      explanation:
        "Dr.: Assets 65,500 + Creditors/Exp 49,500 = 1,15,000. Cr.: Provision 500 + Creditors 48,000 + Bank 69,425 = 1,17,925. Profit = Rs. 2,925.",
    },
    {
      text: "Sita, Rita and Meeta (2:2:1) dissolve their firm. Sita agreed to bear all realisation expenses for Rs. 60 remuneration, but actual expenses of Rs. 450 were paid by the FIRM. How is this recorded in Sita's Capital A/c?",
      options: [
        "Cr. Rs. 60 (remuneration) and Dr. Rs. 450 (expenses paid by firm on her behalf)",
        "Cr. Rs. 450 and Dr. Rs. 60",
        "Cr. Rs. 510",
        "No entry",
      ],
      correct: "A",
      topic: "Realisation Expenses & Partner Loan",
      explanation:
        "Sita gets Rs. 60 Cr. from Realisation A/c, and Rs. 450 paid by the firm is debited to Sita's Capital A/c.",
    },
    {
      text: "Nayana and Arushi (1:1) have Stock Rs. 35,000. Nayana takes 50% of stock at 10% less than book value, and remaining 50% is sold at 15% profit. What are the two realisation amounts?",
      options: [
        "Nayana Rs. 15,750; Bank Rs. 20,125",
        "Nayana Rs. 17,500; Bank Rs. 17,500",
        "Nayana Rs. 14,000; Bank Rs. 21,000",
        "Nayana Rs. 15,750; Bank Rs. 17,500",
      ],
      correct: "A",
      topic: "Full Dissolution Numericals",
      explanation:
        "Half stock = 17,500. Nayana takes at 10% less = 17,500 - 1,750 = Rs. 15,750. Remaining 17,500 sold at 15% gain = 17,500 + 2,625 = Rs. 20,125.",
    },
    {
      text: "In Nayana and Arushi (Illustration 4), Workmen Compensation Reserve of Rs. 15,000 exists with NO claim against it. Where is it transferred on dissolution?",
      options: [
        "Credit side of Realisation A/c",
        "Partners' Current/Capital Accounts in profit-sharing ratio (Rs. 7,500 each)",
        "Bank Account",
        "Liabilities side",
      ],
      correct: "B",
      topic: "Realisation Account Transfers",
      explanation:
        "When there is no liability/claim against Workmen Compensation Reserve, it is an accumulated profit distributed to partners in PSR.",
    },
    {
      text: "Romesh and Bhawan (3:2) have Bank Loan Rs. 60,000 and Bhawan's Loan Rs. 20,000. Bhawan pays Bank Loan with 1 year interest @ 6% p.a. (Rs. 63,600). How is Bhawan's Loan Rs. 20,000 settled?",
      options: [
        "Transferred to Realisation A/c",
        "Paid separately via Bank Account (Bhawan's Loan A/c Dr. 20,000 To Bank A/c 20,000)",
        "Credited to Bhawan's Capital A/c",
        "Ignored",
      ],
      correct: "B",
      topic: "Realisation Expenses & Partner Loan",
      explanation:
        "Bank loan (external) goes through Realisation A/c (Rs. 63,600 Cr. to Bhawan's Capital); Bhawan's own loan is paid separately via Bank A/c.",
    },
    {
      text: "In Romesh and Bhawan, an unrecorded investment of Rs. 10,000 is accepted by a creditor for Rs. 10,000 (out of Rs. 80,000 total creditors), and remaining creditors (Rs. 70,000) are paid at 10% discount. How much cash is paid to creditors?",
      options: ["Rs. 72,000", "Rs. 63,000", "Rs. 70,000", "Rs. 80,000"],
      correct: "B",
      topic: "Creditors & Unrecorded Items",
      explanation:
        "Remaining creditors = 80,000 - 10,000 = 70,000. Paid at 10% discount = 70,000 - 7,000 = Rs. 63,000 (no entry for the Rs. 10,000 unrecorded asset given to creditor).",
    },
    {
      text: "In Sumit, Amit and Vinit, Sundry Creditors are Rs. 90,000. One creditor of Rs. 2,600 did not claim, and Investments (book value Rs. 1,00,000) were given to Creditors in FULL settlement of their account. How much cash is paid to Creditors?",
      options: ["Rs. 87,400", "Rs. 2,600", "Nil (no entry for investments given in full settlement)", "Rs. 1,00,000"],
      correct: "C",
      topic: "Creditors & Unrecorded Items",
      explanation:
        "When assets already in Realisation A/c are accepted by creditors in full settlement, no cash is paid and no entry is passed.",
    },
    {
      text: "Anup and Sumit (1:1) have Assets (other than bank) Rs. 1,86,000 realised at Rs. 1,93,500; Creditors Rs. 27,000 settled at Rs. 25,500; Realisation expenses Rs. 2,500. What is Realisation Profit?",
      options: ["Rs. 7,500", "Rs. 6,500", "Rs. 9,000", "Rs. 5,000"],
      correct: "B",
      topic: "Full Dissolution Numericals",
      explanation:
        "Gain on assets = 1,93,500 - 1,86,000 = +7,500; Gain on creditors = 27,000 - 25,500 = +1,500; Less expenses 2,500 -> Net Profit = Rs. 6,500.",
    },
    {
      text: "Rose and Lily (2:3) have unrecorded Motor Cycle sold for Rs. 10,000, and a contingent liability (outstanding electric bill) of Rs. 5,000 paid. How do these affect Realisation Account?",
      options: [
        "Motor Cycle Cr. Rs. 10,000; Electric Bill Dr. Rs. 5,000",
        "Motor Cycle Dr. Rs. 10,000; Electric Bill Cr. Rs. 5,000",
        "Both credited",
        "Both ignored",
      ],
      correct: "A",
      topic: "Creditors & Unrecorded Items",
      explanation:
        "Unrecorded asset realised is credited to Realisation A/c; contingent/unrecorded liability paid is debited to Realisation A/c.",
    },
    {
      text: "In Rose and Lily, Debtors are Rs. 80,000 less Provision Rs. 3,600 (Net Rs. 76,400); Inventory Rs. 1,09,600; Bills Receivable Rs. 40,000; Buildings Rs. 2,80,000. Total assets transferred to Debit of Realisation A/c equal:",
      options: ["Rs. 5,06,000", "Rs. 5,09,600", "Rs. 5,22,000", "Rs. 4,69,600"],
      correct: "B",
      topic: "Realisation Account Transfers",
      explanation:
        "Debtors (gross 80,000) + Inventory (1,09,600) + BR (40,000) + Buildings (2,80,000) = Rs. 5,09,600.",
    },
    {
      text: "In Arti and Karim (3:4), Loss on Realisation is Rs. 42,000. What is the journal entry to distribute this loss?",
      options: [
        "Realisation A/c Dr. 42,000 To Arti 18,000, To Karim 24,000",
        "Arti's Capital A/c Dr. 18,000, Karim's Capital A/c Dr. 24,000 To Realisation A/c 42,000",
        "Arti Dr. 21,000, Karim Dr. 21,000 To Realisation A/c 42,000",
        "Bank A/c Dr. 42,000 To Realisation A/c 42,000",
      ],
      correct: "B",
      topic: "Realisation Account Transfers",
      explanation:
        "Loss on realisation is debited to Partners' Capital A/cs in PSR (3/7 × 42,000 = 18,000; 4/7 × 42,000 = 24,000) and credited to Realisation A/c.",
    },
    {
      text: "In Paras and Priya, 100 completely written-off shares of Rs. 10 each in Star Ltd. are now valued at Rs. 6 each and divided among partners in PSR (1:1). What is the entry?",
      options: [
        "Paras's Capital A/c Dr. 300, Priya's Capital A/c Dr. 300 To Realisation A/c 600",
        "Paras Dr. 500, Priya Dr. 500 To Realisation A/c 1,000",
        "Bank A/c Dr. 600 To Realisation A/c 600",
        "No entry",
      ],
      correct: "A",
      topic: "Creditors & Unrecorded Items",
      explanation:
        "100 shares @ Rs. 6 = Rs. 600 total unrecorded asset taken over by partners in PSR (Rs. 300 each).",
    },
    {
      text: "Rashim and Bindiya: Realisation expenses are to be borne by Rashim, who gets Rs. 70,000 remuneration. Actual expenses incurred (and paid) by Rashim were Rs. 1,20,000. What amount is debited to Realisation A/c?",
      options: ["Rs. 1,20,000", "Rs. 70,000", "Rs. 50,000", "Rs. 1,90,000"],
      correct: "B",
      topic: "Realisation Expenses & Partner Loan",
      explanation:
        "Firm's liability is only the agreed remuneration of Rs. 70,000 (Realisation A/c Dr. 70,000 To Rashim's Capital A/c 70,000).",
    },
    {
      text: "Rita, Geeta and Ashish (3:2:1) appoint Rita to realise assets for 5% commission on sale of assets (except cash), and she is to bear all expenses. Assets realised: Debtors 30,000, Stock 26,000, Plant 42,750, Investments (85% of 69,000 = 58,650). Total sales = Rs. 1,57,400. Rita's commission is:",
      options: ["Rs. 7,870", "Rs. 4,100", "Rs. 8,995", "Rs. 5,000"],
      correct: "A",
      topic: "Realisation Expenses & Partner Loan",
      explanation:
        "5% of Rs. 1,57,400 = Rs. 7,870.",
    },
    {
      text: "In the above question (Rita, Geeta, Ashish), the firm had to pay Rs. 7,200 for unprovided outstanding salary and Rs. 9,800 for a bills discounted contingent liability that materialised. How are these recorded?",
      options: [
        "Both debited to Realisation A/c (To Cash/Bank A/c)",
        "Both debited to Partners' Capital A/cs directly",
        "Credited to Realisation A/c",
        "Ignored",
      ],
      correct: "A",
      topic: "Creditors & Unrecorded Items",
      explanation:
        "Any unrecorded liability or contingent liability materialising and paid on dissolution is debited to Realisation A/c and credited to Cash/Bank A/c.",
    },
    {
      text: "In Ashok, Babu and Chetan (1/2, 1/3, 1/6), Chetan's Loan is Rs. 30,000. After all adjustments, Chetan's Capital A/c has a DEBIT balance (deficiency) after transferring Current A/c? Wait: in Illustration 19, Chetan's Loan paid was Rs. 5,400 because Chetan's Capital had a deficit of Rs. 24,600 adjusted against his loan! What rule allows adjusting a partner's debit capital balance against his loan?",
      options: [
        "Right of set-off (balance of loan after adjusting capital deficit is paid)",
        "Section 49",
        "Garner vs. Murray",
        "Loan is always forfeited",
      ],
      correct: "A",
      topic: "Realisation Expenses & Partner Loan",
      explanation:
        "If a partner's capital account ends in a debit balance, the firm can set it off against the Partner's Loan Account and pay only the net balance.",
    },
    {
      text: "In Tanu and Manu, Sundry Creditors (Rs. 62,000) accept Stock (Rs. 75,000) and pay Rs. 10,000 cash to the firm. What is the journal entry?",
      options: [
        "Realisation A/c Dr. 10,000 To Bank A/c 10,000",
        "Bank A/c Dr. 10,000 To Realisation A/c 10,000",
        "Creditors A/c Dr. 62,000 To Stock 62,000",
        "No entry",
      ],
      correct: "B",
      topic: "Creditors & Unrecorded Items",
      explanation:
        "The firm receives Rs. 10,000 cash from creditors: Bank A/c Dr. 10,000 To Realisation A/c 10,000.",
    },
    {
      text: "When realisation expenses are Rs. 2,500 and nothing is mentioned about who bears or pays them, the journal entry is:",
      options: [
        "Realisation A/c Dr. 2,500 To Cash/Bank A/c 2,500",
        "Partners' Capital A/c Dr. 2,500 To Bank A/c 2,500",
        "No entry",
        "Cash A/c Dr. 2,500 To Realisation A/c 2,500",
      ],
      correct: "A",
      topic: "Realisation Expenses & Partner Loan",
      explanation:
        "By default, realisation expenses are borne and paid by the firm: Realisation A/c Dr. To Cash/Bank A/c.",
    },
    {
      text: "In the absence of information about WHO IS PAYING the expenses when a partner has AGREED TO BEAR realisation expenses, it is implied that:",
      options: [
        "The firm paid them",
        "The expenses are paid by the partner who agreed to bear them (so no entry in firm's books)",
        "They remain unpaid",
        "Creditors paid them",
      ],
      correct: "B",
      topic: "Realisation Expenses & Partner Loan",
      explanation:
        "NCERT Note (page 165): In the absence of information about who is paying, it is implied that expenses are paid by the partner who agreed to bear them.",
    },
    {
      text: "Assets (other than cash/bank) transferred to Realisation A/c = Rs. 1,00,000. Atul takes 50% at 20% discount; 40% of remaining is sold at 30% profit on cost; 5% of remaining balance is obsolete; remaining assets are handed over to a Creditor in full settlement. How much cash is realised from the 40% sold?",
      options: ["Rs. 26,000", "Rs. 20,000", "Rs. 40,000", "Rs. 52,000"],
      correct: "A",
      topic: "Full Dissolution Numericals",
      explanation:
        "Remaining after Atul (50,000) = 50,000. 40% of 50,000 = 20,000 cost, sold at 30% profit = 20,000 + 6,000 = Rs. 26,000.",
    },
    {
      text: "What happens to Goodwill appearing in the Balance Sheet at the time of dissolution of a firm?",
      options: [
        "Written off to Partners' Capital A/cs in PSR",
        "Transferred to the Debit side of Realisation Account like any other asset",
        "Ignored",
        "Credited to Bank A/c",
      ],
      correct: "B",
      topic: "Realisation Account Transfers",
      explanation:
        "On dissolution (unlike admission/retirement), existing Goodwill is treated like any other intangible asset and transferred to the Debit side of Realisation Account.",
    },
    {
      text: "In Ashwani and Bharat, Goodwill (book value Rs. 15,000) was transferred to Realisation A/c and later sold for Rs. 12,000. How is the Rs. 12,000 recorded?",
      options: [
        "Bank A/c Dr. 12,000 To Realisation A/c 12,000",
        "Bank A/c Dr. 12,000 To Goodwill A/c 12,000",
        "Partners' Capital A/c Dr. 12,000 To Bank A/c 12,000",
        "No entry",
      ],
      correct: "A",
      topic: "Realisation Account Transfers",
      explanation:
        "Sale of goodwill on dissolution is credited to Realisation Account (Bank A/c Dr. To Realisation A/c).",
    },
  ]
);

export const ACC_CH4_TESTS: SeedTestEntry[] = [
  accCh4Topic1,
  accCh4Topic2,
  accCh4Topic3,
  accCh4Chapter,
];
