export type VendorLogo = {
  src: string;
  width: number;
  height: number;
};

export type Vendor = {
  company: string;
  contact: string;
  /** Empty until a real number is known. Do not invent one. */
  phone: string;
  /** Optional after-hours number. Shown only when set. */
  emergency?: string;
  /** Optional email. Shown as a mailto link. */
  email?: string;
  /** Individual NMLS number. Shown as NMLS# when set. */
  nmls?: string;
  /** Company NMLS number. Shown as Company NMLS# when set. */
  companyNmls?: string;
  /** Office city only. Never a street address. */
  office?: string;
  /** Empty until a real URL is known. Do not invent one. */
  website: string;
  /** Empty until a real area is known. Do not invent one. */
  serviceArea: string;
  /** Optional short services line. Omit when unknown. */
  services?: string;
  /** Logo from the company's own site. Omit for a text wordmark. */
  logo?: VendorLogo;
  note?: string;
  noteHref?: string;
  placeholder: boolean;
};

export type VendorCategory = {
  id: string;
  name: string;
  vendors: Vendor[];
};

const placeholderVendor: Vendor = {
  company: 'Vendor coming soon',
  contact: '[Placeholder]',
  phone: '',
  website: '',
  serviceArea: '',
  placeholder: true,
};

function withPlaceholder(vendors: Vendor[]): Vendor[] {
  return [...vendors, { ...placeholderVendor }];
}

export const vendorCategories: VendorCategory[] = [
  {
    id: 'lenders',
    name: 'Lenders',
    vendors: [
      {
        // Verified on NMLS Consumer Access Dec 10, 2026.
        company: 'Federal First Lending',
        contact: 'Armand Dragone, Mortgage Banker',
        phone: '(602) 671-0075',
        email: 'adragone@federalfirstlending.com',
        nmls: '1783948',
        companyNmls: '2381991',
        website: 'https://federalfirstlending.com/',
        office: 'Scottsdale',
        serviceArea: 'Arizona',
        note: 'Handles loan assumptions, which is a big help on assumable mortgage deals.',
        noteHref: '/assumable-mortgages/',
        logo: { src: '/vendors/federal-first-lending.webp', width: 440, height: 73 },
        placeholder: false,
      },
      {
        // Verified on NMLS Consumer Access Dec 10, 2026.
        company: 'Neighborhood Loans',
        contact: 'Brian Reeve, Producing Branch Manager',
        phone: '(602) 741-4801',
        email: 'breeve@neighborhoodloans.com',
        nmls: '694300',
        companyNmls: '222982',
        website: 'https://neighborhoodloans.com/',
        office: 'Chandler',
        serviceArea: 'Arizona',
        logo: { src: '/vendors/neighborhood-loans.svg', width: 344, height: 99 },
        placeholder: false,
      },
    ],
  },
  {
    id: 'title-escrow',
    name: 'Title & Escrow',
    vendors: [
      {
        // Header wordmark is white on transparent. The favicon is the M mark and reads on the light card.
        company: 'Magnus Title Agency',
        contact: 'Melinda Samora',
        phone: '(480) 339-7030',
        email: 'Melinda.Samora@magnustitle.com',
        website: 'https://magnustitle.com/',
        serviceArea: 'Tempe',
        logo: { src: '/vendors/magnus.webp', width: 96, height: 96 },
        placeholder: false,
      },
    ],
  },
  {
    id: 'home-inspectors',
    name: 'Home Inspectors',
    vendors: [
      {
        // AZ BTR home inspector Paul Stratton #50867 active through 03/31/2027. Firm Stratton Inspection Services LLC #27560 active through 10/26/2027. Do not display these numbers.
        company: 'Stratton Inspection Services LLC',
        contact: 'TBD (placeholder)',
        phone: '(480) 215-7264',
        website: 'https://strattoninspections.com/',
        serviceArea:
          'Phoenix metro in Maricopa and Pinal counties, with a focus on Queen Creek, Gilbert, Chandler, Mesa and San Tan Valley',
        services:
          'Residential, pre-listing, new build phase, solar and commercial inspections, plus sewer scopes.',
        logo: { src: '/vendors/stratton.webp', width: 193, height: 96 },
        placeholder: false,
      },
    ],
  },
  {
    id: 'contractors',
    name: 'Contractors & Handymen',
    vendors: [
      {
        // No ROC record or public listing ties (480) 869-4555 to Carlos Mendoza. Other Carlos Mendoza licenses use different phones, so none is attached.
        company: 'Carlos Mendoza, General Contractor',
        contact: 'Carlos Mendoza',
        phone: '(480) 869-4555',
        website: '',
        serviceArea: '',
        placeholder: false,
      },
      {
        // ROC 347449, B-1 General Commercial Contractor, Active. Qualifying party Ricardo Antonio Soriano. Phone on record (602) 615-6376, matches. City Phoenix. Expiration was not shown on the ROC search result. Do not display this license.
        company: 'Beacon to Freedom Building & Handyman Services, LLC',
        contact: 'Ricardo Soriano',
        phone: '(602) 615-6376',
        email: 'Rsoriano23@hotmail.com',
        website: '',
        office: 'Phoenix',
        serviceArea: '',
        placeholder: false,
      },
    ],
  },
  {
    id: 'garage-doors',
    name: 'Garage Doors',
    vendors: [
      {
        // ROC 353727 (per their website; verification pending). Do not display the license number.
        company: 'Swiftly Garage Doors',
        contact: '',
        phone: '(623) 216-7185',
        website: 'https://swiftlygaragedoors.com/',
        office: 'Phoenix',
        serviceArea: '',
        services: '24/7 garage door repair across the Phoenix area.',
        logo: { src: '/vendors/swiftly-garage-doors.webp', width: 247, height: 96 },
        placeholder: false,
      },
    ],
  },
  {
    id: 'roofing',
    name: 'Roofing',
    vendors: [
      {
        // Claimed AZ ROC 330901, CR-42. Verification pending. Do not display the license number.
        company: 'Eco Roofing Solutions LLC',
        contact: 'TBD (placeholder)',
        phone: '(480) 695-7736',
        website: 'https://ecoroofaz.com/',
        serviceArea:
          'The whole Valley, including Mesa, Chandler, Apache Junction and Gold Canyon (based in Gilbert).',
        services:
          'Residential and commercial roofing (tile, shingle, foam and flat), plus repair and maintenance.',
        logo: { src: '/vendors/eco-roofing.webp', width: 251, height: 96 },
        placeholder: false,
      },
    ],
  },
  {
    id: 'hvac',
    name: 'HVAC',
    vendors: [
      {
        // License verified on official records Dec 10, 2026. ROC 319730, CR-39, active. Do not display the license number.
        company: 'POLAiR HVAC Services Inc.',
        contact: 'TBD (placeholder)',
        phone: '(480) 297-2800',
        website: 'https://polairservices.com/',
        serviceArea: 'Phoenix metro (based in Mesa)',
        services: 'Residential and commercial heating and AC, installs, maintenance, duct cleaning.',
        logo: { src: '/vendors/polair.webp', width: 312, height: 96 },
        placeholder: false,
      },
    ],
  },
  {
    id: 'electricians',
    name: 'Electricians',
    vendors: [
      {
        // ROC 313648 (per Dan's source card; verification pending). Do not display the license number.
        company: 'Javi Electric',
        contact: '',
        phone: '(480) 406-5300',
        website: 'https://www.javielectric.com/',
        office: 'Mesa',
        serviceArea: '',
        services:
          'A family owned electrical company that works with real estate professionals on inspection repairs and closing deadlines. They cover most of the Phoenix metro.',
        logo: { src: '/vendors/javi-electric.svg', width: 235, height: 96 },
        placeholder: false,
      },
    ],
  },
  {
    id: 'plumbing',
    name: 'Plumbing',
    vendors: [
      {
        // AZ ROC 368512 CR-37 Plumbing, verified active Dec 10, 2026. Do not display the license number.
        company: 'Spartan Family Plumbing',
        contact: 'TBD (placeholder)',
        phone: '(480) 908-8589',
        emergency: '(480) 494-9684',
        email: 'info@spartanfamilyplumbing.com',
        website: 'https://www.spartanfamilyplumbingaz.com/',
        serviceArea: 'Mesa and the East Valley.',
        services:
          'Residential and commercial plumbing, water heaters, water filtration, drain cleaning and irrigation.',
        logo: { src: '/vendors/spartan.webp', width: 96, height: 96 },
        placeholder: false,
      },
    ],
  },
  { id: 'electrical', name: 'Electrical', vendors: withPlaceholder([]) },
  {
    id: 'painting',
    name: 'Painting',
    vendors: [
      {
        // License verified on official records Dec 10, 2026. ROC 321493, CR-34, active. Do not display the license number.
        company: 'Freedom Painting Professionals',
        contact: 'Gina',
        phone: '(602) 833-4390',
        website: 'https://freedompaintingprofessionals.com/',
        serviceArea: 'Mesa and the East Valley',
        services: 'Interior, exterior, cabinet and commercial painting.',
        logo: { src: '/vendors/freedom-painting.webp', width: 208, height: 96 },
        placeholder: false,
      },
    ],
  },
  {
    id: 'pest-control',
    name: 'Pest Control',
    vendors: [
      {
        // License verified on official records Dec 10, 2026. AZ Dept of Agriculture PMD license 8906, active. Office city is Chandler only. Header wordmark has white letters that do not read on the light card. The site icon is the leaf mark. Do not display the license number or a street address.
        company: 'Green Mango Pest Control LLC',
        contact: 'TBD (placeholder)',
        phone: '(480) 717-8174',
        website: 'https://greenmangopest.com/',
        serviceArea: 'the whole Valley (office in Chandler)',
        services: 'General pests, scorpions, termites, bed bugs, mosquitoes, rodents and weeds.',
        logo: { src: '/vendors/green-mango.webp', width: 87, height: 96 },
        placeholder: false,
      },
    ],
  },
  {
    id: 'pool-service',
    name: 'Pool Service',
    vendors: [
      {
        // No public listing matched (480) 522-7400. AZ ROC search for "Dave Adams" found no record. "David Adams" and "Adams Pool" returned other Adams pool licenses with different phone numbers, so none is attached.
        company: 'Dave Adams, Pool Service',
        contact: 'Dave Adams',
        phone: '(480) 522-7400',
        website: '',
        serviceArea: '',
        placeholder: false,
      },
      {
        // ROC 331368, CR-6 Swimming Pool Service and Repair, Active. Qualifying party Jason B Goodwin. Phone on record 480-404-5554, matches. City Scottsdale. Expiration was not shown on the ROC search result. Do not display this license.
        company: 'Marlin Pools, LLC',
        contact: 'TBD (placeholder)',
        phone: '(480) 404-5554',
        email: 'marlinpoolsaz@gmail.com',
        website: 'https://marlinpoolsaz.com/',
        office: 'Scottsdale',
        serviceArea: '',
        services: 'Pool equipment and parts repair and replacement.',
        logo: { src: '/vendors/marlin-pools.webp', width: 152, height: 96 },
        placeholder: false,
      },
    ],
  },
  {
    id: 'misting-systems',
    name: 'Misting Systems',
    vendors: [
      {
        // ROC 323376, CR-54 Water Conditioning Equipment, Active. Qualifying party William H Kendall. Phone on record (480) 861-4410. City Gilbert. Expiration was not shown on the ROC search result. Do not display this license.
        company: 'Kendall Misting Systems',
        contact: 'Bill Kendall',
        phone: '(480) 861-4410',
        email: 'BillMistAZ@gmail.com',
        website: '',
        office: 'Gilbert',
        serviceArea: '',
        placeholder: false,
      },
    ],
  },
  { id: 'landscaping', name: 'Landscaping', vendors: withPlaceholder([]) },
  { id: 'movers', name: 'Movers', vendors: withPlaceholder([]) },
  {
    id: 'cleaners',
    name: 'Cleaners',
    vendors: [
      {
        // No website showed (602) 575-9787. Gilbert listings for this name use a different phone, so they were not used.
        company: 'Star House Cleaning',
        contact: 'Erika Villarreal',
        phone: '(602) 575-9787',
        website: '',
        office: '',
        serviceArea: '',
        placeholder: false,
      },
    ],
  },
  {
    id: 'carpet-cleaning',
    name: 'Carpet Cleaning',
    vendors: [
      {
        company: 'Medley Carpet Care',
        contact: 'Mike Medley',
        phone: '(480) 292-3409',
        website: 'https://www.medleycarpetcare.com/',
        serviceArea: '',
        services: 'Carpet, tile, grout and upholstery cleaning.',
        logo: { src: '/vendors/medley.webp', width: 195, height: 64 },
        placeholder: false,
      },
    ],
  },
  {
    id: 'locksmith',
    name: 'Locksmith',
    vendors: [
      {
        // Official site matches this phone. A second try with a browser still got a security check and no logo image, so this card uses a text wordmark.
        company: 'Avid Locksmith',
        contact: 'TBD (placeholder)',
        phone: '(480) 510-6827',
        website: 'https://www.avidlocksmith.com/',
        serviceArea:
          'Phoenix, Mesa, Gilbert, Chandler, Tempe, Scottsdale, Ahwatukee, Queen Creek, Apache Junction and Gold Canyon.',
        services: 'Residential, commercial and automotive lockouts, lock repair and rekeying.',
        placeholder: false,
      },
    ],
  },
  {
    id: 'mailbox-keys',
    name: 'Mailbox Keys',
    vendors: [
      {
        // AZ ROC 249687 CR-5 (mailboxes), verified active Dec 10, 2026. Do not display the license number.
        // express-mailbox.com lists (480) 440-4424, which does not match this phone, so no website or logo from that site.
        company: 'Express Mailbox Lock Key and Repair Service LLC',
        contact: 'TBD (placeholder)',
        phone: '(480) 528-0570',
        website: '',
        office: 'Gilbert',
        serviceArea: '',
        placeholder: false,
      },
    ],
  },
  {
    id: 'insurance',
    name: 'Homeowners Insurance',
    vendors: [
      {
        // AZ DIFI producer license 17467338 (NPN 17467338), active through 2030-05-31, Property and Casualty; verified 2026-12-10 via sbs.naic.org
        company: 'David Baxter',
        contact: 'State Farm agent',
        phone: '(480) 757-3000',
        email: 'david.baxter.eyzv@statefarm.com',
        website: 'https://www.statefarm.com/agent/us/az/scottsdale/david-baxter-cgqb97jb2al',
        office: 'Scottsdale',
        serviceArea: '',
        placeholder: false,
      },
    ],
  },
  { id: 'stagers', name: 'Stagers & Photographers', vendors: withPlaceholder([]) },
];
