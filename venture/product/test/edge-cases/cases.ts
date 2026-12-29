// Step 45 edge-case suite (Ledger Desk). Synthetic data only.
// Source: founder-confirmed draft (2026-12-29). NOT qualified-accountant signed; NOT real customer evidence.
// Each case: real-shaped situation a generic competitor gets wrong, expected handling, and why.

export type EdgeCase = {
  id: string;
  title: string;
  situation: string;
  syntheticInput: Record<string, unknown>;
  expected: {
    decision: string;
    action: string;
    evidenceNote: string;
  };
  whyGenericGetsItWrong: string;
  source: "founder-confirmed-draft";
};

export const EDGE_CASES: EdgeCase[] = [
  {
    id: "EC-01",
    title: "Credit note reverses prior-month invoice",
    situation: "Supplier issues a credit note this month that reverses part of last month's invoice; bank shows one net payment.",
    syntheticInput: { priorInvoice: "INV-100", creditNote: "CN-10", creditAmount: 1200, netBankPayment: 3800, month: "2026-11" },
    expected: { decision: "match-credit-note", action: "Match credit note to original invoice; reduce payable/expense for credited amount; do not record as new income.", evidenceNote: "Link CN-10 to INV-100; keep cross-month trail." },
    whyGenericGetsItWrong: "Generic tools often post the net payment as a new expense and miss the cross-month reversal.",
    source: "founder-confirmed-draft",
  },
  {
    id: "EC-02",
    title: "Duplicate bank refund",
    situation: "Bank feed shows the same refund twice (same date/amount/reference).",
    syntheticInput: { refundRef: "RF-200", amount: 500, date: "2026-12-05", occurrences: 2 },
    expected: { decision: "dedupe-flag", action: "Keep one refund record; flag the duplicate for owner/reviewer confirmation; do not double-count income.", evidenceNote: "One counted, one flagged as duplicate." },
    whyGenericGetsItWrong: "Generic matching may auto-accept both as valid transactions.",
    source: "founder-confirmed-draft",
  },
  {
    id: "EC-03",
    title: "Bundled cash deposit after daily takings",
    situation: "Cash sales deposited 2 days later; deposit total bundles two days' takings minus cash expenses.",
    syntheticInput: { day1Sales: 4000, day2Sales: 3500, cashExpense: 500, deposit: 7000, depositDate: "2026-12-03" },
    expected: { decision: "split-and-reconcile", action: "Record sales by day; reconcile deposit as bundled cash movement; explain timing/deduction difference.", evidenceNote: "Deposit ties to day1+day2 minus cash expense." },
    whyGenericGetsItWrong: "Generic tools treat deposit date/amount as the sales event and lose the daily trail.",
    source: "founder-confirmed-draft",
  },
  {
    id: "EC-04",
    title: "Personal utility paid from shop account",
    situation: "Owner pays a personal utility from the shop bank account.",
    syntheticInput: { payee: "UTILITY-CO", amount: 2200, account: "shop-bank", note: "owner personal" },
    expected: { decision: "owner-drawing", action: "Classify as owner drawing (not business expense); flag for owner confirmation.", evidenceNote: "Owner confirmation required." },
    whyGenericGetsItWrong: "Generic categorizer sees 'utility' and posts as business expense.",
    source: "founder-confirmed-draft",
  },
  {
    id: "EC-05",
    title: "One payment settles three invoices with rounding",
    situation: "One bank payment settles three supplier invoices plus a small rounding difference.",
    syntheticInput: { payment: 9998, invoices: [3000, 4500, 2500], roundingDiff: -2 },
    expected: { decision: "split-payment", action: "Split payment across the three invoices; record rounding difference as a reviewed adjustment.", evidenceNote: "Allocate to INV-A/B/C; adjustment reviewed." },
    whyGenericGetsItWrong: "Generic systems force one-to-one match or leave it unreconciled.",
    source: "founder-confirmed-draft",
  },
  {
    id: "EC-06",
    title: "Split invoices for one delivery",
    situation: "Supplier invoice arrives split into two invoices for one delivery.",
    syntheticInput: { delivery: "DEL-77", invoices: ["INV-77A", "INV-77B"], amounts: [2000, 1500] },
    expected: { decision: "link-not-duplicate", action: "Link both invoices to same delivery/PO context; avoid double-counting expense.", evidenceNote: "Two invoices, one delivery." },
    whyGenericGetsItWrong: "Generic tools record both as separate purchases.",
    source: "founder-confirmed-draft",
  },
  {
    id: "EC-07",
    title: "Cash refund for last-month sale",
    situation: "Customer returns goods and gets cash refund; original sale was last month.",
    syntheticInput: { originalSaleMonth: "2026-11", refundAmount: 800, refundDate: "2026-12-02" },
    expected: { decision: "sales-return", action: "Record refund as sales return/contra revenue; link to original sale period; do not treat as new expense category blindly.", evidenceNote: "Linked to prior-month sale." },
    whyGenericGetsItWrong: "Generic tools categorize as miscellaneous expense.",
    source: "founder-confirmed-draft",
  },
  {
    id: "EC-08",
    title: "Petty cash top-up with missing slips",
    situation: "Petty cash top-up recorded, but individual slips are missing for part of the spend.",
    syntheticInput: { topUp: 3000, slipsTotal: 2200, missing: 800 },
    expected: { decision: "partial-reconcile", action: "Record known expenses from slips; keep remainder as unreconciled petty-cash variance with an open question.", evidenceNote: "800 remains unreconciled; open question created." },
    whyGenericGetsItWrong: "Generic tools 'balance' by forcing an expense category.",
    source: "founder-confirmed-draft",
  },
  {
    id: "EC-09",
    title: "Bank charge with no receipt",
    situation: "Bank charge appears with no invoice/receipt.",
    syntheticInput: { amount: 150, date: "2026-12-30", evidence: "bank-statement-only" },
    expected: { decision: "record-bank-charge", action: "Record as bank charge expense with bank statement as evidence; mark receipt as not applicable.", evidenceNote: "Bank statement is sufficient evidence." },
    whyGenericGetsItWrong: "Generic workflows block posting because no receipt image exists.",
    source: "founder-confirmed-draft",
  },
  {
    id: "EC-10",
    title: "Owner capital/loan-in mistaken as revenue",
    situation: "Owner transfers personal money into business account to cover shortfall.",
    syntheticInput: { amount: 10000, direction: "in", source: "owner-personal" },
    expected: { decision: "owner-capital", action: "Record as owner capital/loan-in (per policy) not sales revenue.", evidenceNote: "Owner contribution, not income." },
    whyGenericGetsItWrong: "Generic tools classify incoming bank credit as revenue.",
    source: "founder-confirmed-draft",
  },
  {
    id: "EC-11",
    title: "Duplicate import vs genuine purchase",
    situation: "Same supplier has two similarly named entries; one is a genuine purchase, one is a duplicate import.",
    syntheticInput: { supplier: "SUP-01", entryA: "INV-55", entryB: "INV-55-import", amount: 900 },
    expected: { decision: "void-duplicate", action: "Match to source documents; void/flag duplicate import; keep audit trail.", evidenceNote: "One genuine, one duplicate flagged." },
    whyGenericGetsItWrong: "Generic import accepts duplicates when descriptions differ slightly.",
    source: "founder-confirmed-draft",
  },
  {
    id: "EC-12",
    title: "Period cut-off: goods received next month",
    situation: "End-of-month inventory purchase recorded, but goods received next month.",
    syntheticInput: { invoiceDate: "2026-12-31", goodsReceivedDate: "2027-01-02", amount: 5000 },
    expected: { decision: "cutoff-flag", action: "Record by receipt/invoice terms consistently; flag period cut-off for review.", evidenceNote: "Cut-off flagged for reviewer." },
    whyGenericGetsItWrong: "Generic tools post by bank date only and distort month-end.",
    source: "founder-confirmed-draft",
  },
  {
    id: "EC-13",
    title: "Post-payment prompt discount",
    situation: "Discount received after payment (prompt-payment discount) not on original invoice.",
    syntheticInput: { invoice: "INV-88", paid: 2000, discount: 100, discountDate: "2026-12-20" },
    expected: { decision: "apply-discount", action: "Apply discount as supplier discount/expense reduction against the right invoice.", evidenceNote: "Linked to INV-88." },
    whyGenericGetsItWrong: "Generic tools miss post-payment adjustments.",
    source: "founder-confirmed-draft",
  },
  {
    id: "EC-14",
    title: "Split salary payment method",
    situation: "Staff salary paid partly in cash and partly by bank transfer.",
    syntheticInput: { totalSalary: 30000, cash: 10000, bank: 20000, month: "2026-12" },
    expected: { decision: "split-method", action: "Record total salary expense; split payment methods; avoid double-counting.", evidenceNote: "One salary expense, two payment legs." },
    whyGenericGetsItWrong: "Generic tools record both as separate salary expenses.",
    source: "founder-confirmed-draft",
  },
  {
    id: "EC-15",
    title: "Unreadable receipt but confirmed details",
    situation: "A receipt photo is unreadable but amount/date/vendor are confirmed by owner message.",
    syntheticInput: { vendor: "VENDOR-9", amount: 750, date: "2026-12-10", evidence: "unreadable-photo+owner-message" },
    expected: { decision: "pending-weak-evidence", action: "Create a pending record with owner-reported details; mark evidence weak and keep open for better evidence.", evidenceNote: "Weak evidence flagged; pending." },
    whyGenericGetsItWrong: "Generic tools either reject entirely or accept without an evidence flag.",
    source: "founder-confirmed-draft",
  },
  {
    id: "EC-16",
    title: "Failed payment reversal then success",
    situation: "Bank shows a reversed failed payment and a later successful payment.",
    syntheticInput: { failed: "PAY-1", reversal: "REV-1", success: "PAY-2", amount: 4000 },
    expected: { decision: "count-success-only", action: "Record only the successful settlement; treat reversal as non-settling pair.", evidenceNote: "Failed+reversal net zero; success recorded." },
    whyGenericGetsItWrong: "Generic tools count both outgoing entries as expenses.",
    source: "founder-confirmed-draft",
  },
  {
    id: "EC-17",
    title: "Opening balance mismatch",
    situation: "Opening balance differs from prior month closing balance.",
    syntheticInput: { priorClosing: 12500, currentOpening: 12000, diff: -500 },
    expected: { decision: "flag-no-auto-fix", action: "Flag as opening-balance mismatch; do not auto-adjust; route to reviewer/owner.", evidenceNote: "Mismatch flagged; no silent adjustment." },
    whyGenericGetsItWrong: "Generic tools silently 'fix' with an adjustment entry.",
    source: "founder-confirmed-draft",
  },
  {
    id: "EC-18",
    title: "Refund issued as store credit",
    situation: "Vendor refund comes as store credit, not cash/bank.",
    syntheticInput: { vendor: "SUP-02", amount: 600, form: "store-credit" },
    expected: { decision: "store-credit", action: "Record store credit asset/receivable until used; apply to future purchase.", evidenceNote: "Credit tracked until applied." },
    whyGenericGetsItWrong: "Generic tools record as cash refund or ignore.",
    source: "founder-confirmed-draft",
  },
  {
    id: "EC-19",
    title: "Mixed business/personal receipt",
    situation: "One expense includes mixed business/personal items on same receipt.",
    syntheticInput: { receiptTotal: 1800, business: 1300, personal: 500 },
    expected: { decision: "split-receipt", action: "Split into business expense and owner drawing by line; keep receipt evidence.", evidenceNote: "Split 1300/500 with receipt." },
    whyGenericGetsItWrong: "Generic tools post whole receipt to one category.",
    source: "founder-confirmed-draft",
  },
  {
    id: "EC-20",
    title: "Missing details in WhatsApp message",
    situation: "WhatsApp message reports 'paid supplier' but no amount/vendor/date details.",
    syntheticInput: { message: "paid supplier", amount: null, vendor: null, date: null },
    expected: { decision: "open-question", action: "Do not post; create an open question requesting missing fields.", evidenceNote: "No posting without required fields." },
    whyGenericGetsItWrong: "Generic AI guesses missing fields and posts a wrong entry.",
    source: "founder-confirmed-draft",
  },
];
