export type Vendor = {
  company: string;
  contact: string;
  /** Empty until a real number is known. Do not invent one. */
  phone: string;
  /** Empty until a real URL is known. Do not invent one. */
  website: string;
  /** Empty until a real area is known. Do not invent one. */
  serviceArea: string;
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
  { id: 'home-inspectors', name: 'Home Inspectors', vendors: withPlaceholder([]) },
  { id: 'contractors', name: 'Contractors & Handymen', vendors: withPlaceholder([]) },
  { id: 'roofing', name: 'Roofing', vendors: withPlaceholder([]) },
  { id: 'hvac', name: 'HVAC', vendors: withPlaceholder([]) },
  { id: 'plumbing', name: 'Plumbing', vendors: withPlaceholder([]) },
  { id: 'electrical', name: 'Electrical', vendors: withPlaceholder([]) },
  { id: 'pest-control', name: 'Pest Control', vendors: withPlaceholder([]) },
  { id: 'pool-service', name: 'Pool Service', vendors: withPlaceholder([]) },
  { id: 'landscaping', name: 'Landscaping', vendors: withPlaceholder([]) },
  { id: 'movers', name: 'Movers', vendors: withPlaceholder([]) },
  { id: 'cleaners', name: 'Cleaners', vendors: withPlaceholder([]) },
  { id: 'insurance', name: 'Insurance', vendors: withPlaceholder([]) },
  { id: 'stagers', name: 'Stagers & Photographers', vendors: withPlaceholder([]) },
];
