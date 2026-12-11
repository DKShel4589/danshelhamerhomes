export type Vendor = {
  company: string;
  contact: string;
  /** Empty until a real number is known. Do not invent one. */
  phone: string;
  /** Empty until a real URL is known. Do not invent one. */
  website: string;
  /** Empty until a real area is known. Do not invent one. */
  serviceArea: string;
  /** Optional short services line. Omit when unknown. */
  services?: string;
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
    vendors: withPlaceholder([
      {
        company: 'Federal First',
        contact: 'TBD (placeholder)',
        phone: '',
        website: '',
        serviceArea: '',
        note: 'Handles loan assumptions, which is a big help on assumable mortgage deals.',
        noteHref: '/assumable-mortgages/',
        placeholder: false,
      },
    ]),
  },
  { id: 'title-escrow', name: 'Title & Escrow', vendors: withPlaceholder([]) },
  {
    id: 'home-inspectors',
    name: 'Home Inspectors',
    vendors: [
      {
        // AZ Board of Technical Registration home inspector certification, verification pending. Do not display until verified.
        company: 'Stratton Inspection Services LLC',
        contact: 'TBD (placeholder)',
        phone: '(480) 215-7264',
        website: 'https://strattoninspections.com/',
        serviceArea:
          'Phoenix metro in Maricopa and Pinal counties, with a focus on Queen Creek, Gilbert, Chandler, Mesa and San Tan Valley',
        services:
          'Residential, pre-listing, new build phase, solar and commercial inspections, plus sewer scopes.',
        placeholder: false,
      },
    ],
  },
  { id: 'contractors', name: 'Contractors & Handymen', vendors: withPlaceholder([]) },
  { id: 'roofing', name: 'Roofing', vendors: withPlaceholder([]) },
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
        placeholder: false,
      },
    ],
  },
  { id: 'plumbing', name: 'Plumbing', vendors: withPlaceholder([]) },
  { id: 'electrical', name: 'Electrical', vendors: withPlaceholder([]) },
  {
    id: 'painting',
    name: 'Painting',
    vendors: [
      {
        // License verified on official records Dec 10, 2026. ROC 321493, CR-34, active. Do not display the license number.
        company: 'Freedom Painting Professionals',
        contact: 'TBD (placeholder)',
        phone: '(602) 833-4390',
        website: 'https://freedompaintingprofessionals.com/',
        serviceArea: 'Mesa and the East Valley',
        services: 'Interior, exterior, cabinet and commercial painting.',
        placeholder: false,
      },
    ],
  },
  {
    id: 'pest-control',
    name: 'Pest Control',
    vendors: [
      {
        // License verified on official records Dec 10, 2026. AZ Dept of Agriculture PMD license 8906, active. Office city is Chandler only. Do not display the license number or a street address.
        company: 'Green Mango Pest Control LLC',
        contact: 'TBD (placeholder)',
        phone: '(480) 717-8174',
        website: 'https://greenmangopest.com/',
        serviceArea: 'the whole Valley (office in Chandler)',
        services: 'General pests, scorpions, termites, bed bugs, mosquitoes, rodents and weeds.',
        placeholder: false,
      },
    ],
  },
  { id: 'pool-service', name: 'Pool Service', vendors: withPlaceholder([]) },
  { id: 'landscaping', name: 'Landscaping', vendors: withPlaceholder([]) },
  { id: 'movers', name: 'Movers', vendors: withPlaceholder([]) },
  { id: 'cleaners', name: 'Cleaners', vendors: withPlaceholder([]) },
  { id: 'insurance', name: 'Insurance', vendors: withPlaceholder([]) },
  { id: 'stagers', name: 'Stagers & Photographers', vendors: withPlaceholder([]) },
];
