/**
 * Visible FAQ copy. FAQPage JSON-LD is built from these same strings.
 * Keep each answer one paragraph so the schema text matches the page.
 */
export type SellerFaq = {
  question: string;
  answer: string;
};

export const sellerFaqs: SellerFaq[] = [
  {
    question: "What is my home worth in today's Arizona real estate market?",
    answer:
      'I prepare a comparative market analysis from recent sales, homes that are still for sale, and the condition of your house. It is my opinion of value. It is not an appraisal, and it is not a promise of the price a buyer will pay. An online estimate is a rough screen, not a pricing plan.',
  },
  {
    question: 'How much does it cost to sell a home in Arizona?',
    answer:
      'Sellers often pay real estate compensation, title and escrow charges, recording fees, prorated taxes, HOA amounts, repairs, and any concessions written into the contract. Arizona does not set one percentage for those costs. Compensation is negotiable. The calculator on this page is an estimate you can edit. A title company prepares the settlement statement, and that statement is the real figure.',
  },
  {
    question: 'Should I make repairs before listing my home?',
    answer:
      'Some repairs change what a buyer will pay. Some do not. We walk the house and decide what is worth doing before the photos, and what you can leave. You can also list the home as-is, or ask what a cash purchase would look like, if you do not want to take on the work.',
  },
  {
    question: 'How long will it take to sell my home?',
    answer:
      'I will not promise a number of days. Price, condition, and how many buyers are shopping in that range all move the timeline. When we price the home, I will show you how long similar homes took to go under contract. A closing date is whatever the contract says.',
  },
  {
    question: 'Can I buy another home before selling my current one?',
    answer:
      'Yes. People sell first, write an offer that depends on their sale, or carry both homes for a while if they qualify to do it. A contingent offer can be less appealing to a seller who has other interest. We look at your timing before we pick a path. I am not a lender. If a direct cash sale is part of the bridge, I will tell you when I would be buying the home myself rather than representing you.',
  },
  {
    question: 'Should I accept a cash offer or list on the open market?',
    answer:
      'A listing is built for exposure and for more than one buyer to compete. A cash sale can mean fewer showings and a simpler path, and the price is often different from a fully marketed sale. If I buy the home, I am the principal buyer, not your agent. We can put the two side by side before you choose. Nothing on this page is an offer.',
  },
  {
    question: 'Can I sell my home as-is?',
    answer:
      'Yes. You can list a home in its current condition, and you can ask about a cash purchase. The Arizona Association of REALTORS residential resale contract includes a seller property disclosure. Selling as-is does not remove that disclosure. Buyers may still inspect unless the contract says otherwise. I am not an attorney.',
  },
  {
    question: 'How do seller concessions affect my proceeds?',
    answer:
      'A concession is an amount you agree to credit the buyer, often toward their closing costs. It reduces what you receive at settlement. The amount is written in the contract. The calculator on this page lets you type a concession and see the effect on the estimate.',
  },
  {
    question: 'What happens if my home does not sell?',
    answer:
      'We look at the price, the condition, the photos, and the feedback from showings, then decide whether to adjust, pause, or talk about a cash sale. A listing agreement has an end date. You do not have to accept an offer you do not want.',
  },
  {
    question: 'How do I sell an inherited home in Arizona?',
    answer:
      'An inherited home can be sold. Who is allowed to sign depends on the title and on whether a probate case is open. I can price the home and handle the sale with the person who has authority to sign. I do not give legal or tax advice. An estate attorney and a tax professional answer those questions.',
  },
];
