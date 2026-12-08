/**
 * Visible FAQ copy. FAQPage JSON-LD is built from these same strings.
 * Keep each answer one paragraph so the schema text matches the page.
 */
export type BuyerFaq = {
  question: string;
  answer: string;
};

export const buyerFaqs: BuyerFaq[] = [
  {
    question: 'How does earnest money work when you buy a home in Arizona?',
    answer:
      'Earnest money is a deposit you and the seller agree to in the purchase contract. Arizona does not set one required amount. On the Arizona Association of REALTORS residential resale contract, the amount and who holds it are filled in by the parties. The deposit is usually held by the escrow company. If the sale closes, it is applied to what you owe at closing. If the sale is canceled, who keeps it depends on the contract and the reason for the cancellation.',
  },
  {
    question: 'How long is the inspection period on the Arizona purchase contract?',
    answer:
      'The Arizona Association of REALTORS residential resale contract includes an inspection period, and the number of days is a blank the parties fill in. State law does not choose that number for you. During the period you can have the home inspected. What you can do at the end of it, including asking for repairs or canceling, depends on the inspection section and the choices marked on the contract you sign. I read that section with you before you agree to a number of days.',
  },
  {
    question: 'What should buyers know about HOAs in the Phoenix area?',
    answer:
      'Many Greater Phoenix communities have a homeowners association. Fees, rental limits, and assessments belong to that association, and they are not the same from one community to the next. The purchase contract includes a time to review the HOA documents, and that timing is written into the contract. I do not quote a fee I have not seen in that community’s documents. If a rental rule or an age rule matters to you, we check the recorded documents.',
  },
  {
    question: 'Do new-construction lender incentives lower the price of the home?',
    answer:
      'Builders sometimes offer a closing-cost credit, design-center money, or a rate through a preferred lender. Those offers count only when they are in the current paperwork for that homesite, and they change. A credit can reduce the cash you bring to closing. It is not the same thing as a lower purchase price. Compare it with financing you arrange on your own before you treat the credit as savings. The loan terms come from the lender.',
  },
  {
    question: 'How do assumable mortgages work for a buyer?',
    answer:
      'Some FHA, VA, and USDA loans can be assumed if the servicer approves the new buyer. You would take over the remaining balance and the existing rate, and you still have to cover the difference between the price and that balance, in cash or with other financing. Approval is not guaranteed, and the rate is whatever the servicer confirms. A plain-English walk-through of the rules is on the assumable mortgages page of this site.',
  },
  {
    question: 'What closing costs should an Arizona buyer plan for?',
    answer:
      'Buyers often pay their loan fees, an appraisal, inspections, a share of escrow and title charges, recording fees, and prepaids such as taxes and insurance. Which title and escrow fees the buyer pays can be negotiated, and local custom is not identical in every part of Arizona. There is no single percentage of the price that I use as a rule. We estimate your costs from the lender’s disclosure and the title company’s quote for that home.',
  },
  {
    question: 'Can I buy the next home before I sell my current one?',
    answer:
      'Yes. The usual paths are an offer that depends on your sale, qualifying to carry both payments for a while, selling first, or comparing a listing with a direct cash sale. A contingent offer can be less compelling to a seller who has other interest. We look at your numbers and the timing before we pick a path. If a direct cash sale comes up, I will tell you when I would be buying the home myself rather than representing you in a listing.',
  },
  {
    question: 'Should I have my own agent for a new-construction home?',
    answer:
      'The salesperson at the model home represents the builder. I can represent you, read the builder’s contract, and compare that homesite with resale homes. Many builders pay a buyer’s agent only if you register that agent on their timeline, often before or at the first visit. Tell me before you tour a sales office so we can follow that community’s rule.',
  },
];
