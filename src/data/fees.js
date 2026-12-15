
export const feeCategories = [
  {
    id: 1,
    category: 'Research Scholar / PhD Student',
    earlyBird: 1500,
    regular: 2000,
    includesGst: false,
    note: 'Proof of enrollment required.',
  },
  {
    id: 2,
    category: 'Faculty / Academician (Indian)',
    earlyBird: 2500,
    regular: 3000,
    includesGst: false,
    note: '',
  },
  {
    id: 3,
    category: 'Industry Professional (Indian)',
    earlyBird: 3000,
    regular: 3500,
    includesGst: false,
    note: '',
  },
  {
    id: 4,
    category: 'Student (UG/PG)',
    earlyBird: 1000,
    regular: 1500,
    includesGst: false,
    note: 'Valid college ID required.',
  },
  {
    id: 5,
    category: 'International Delegate (Online)',
    earlyBird: null,
    regular: 75,   // USD
    currency: 'USD',
    includesGst: false,
    note: 'Participation via online mode.',
  },
  {
    id: 6,
    category: 'International Delegate (In-person)',
    earlyBird: null,
    regular: 150,  // USD
    currency: 'USD',
    includesGst: false,
    note: 'Includes conference kit and lunch.',
  },
];

// Extra fields collected on the registration form for each category (by fee id).
export const registrationFields = {
  1: [
    { name: 'institution', label: 'University / Institute', type: 'text', placeholder: 'e.g. University of Mumbai', required: true },
    { name: 'department', label: 'Department', type: 'text', placeholder: 'e.g. Commerce', required: false },
    { name: 'scholarId', label: 'Enrollment / Scholar ID', type: 'text', placeholder: 'Enrollment number', required: true },
  ],
  2: [
    { name: 'institution', label: 'Institution / University', type: 'text', placeholder: 'e.g. SIES College of Management Studies', required: true },
    { name: 'designation', label: 'Designation', type: 'text', placeholder: 'e.g. Assistant Professor', required: true },
    { name: 'department', label: 'Department', type: 'text', placeholder: 'e.g. Management Studies', required: false },
  ],
  3: [
    { name: 'organization', label: 'Organization / Company', type: 'text', placeholder: 'Company name', required: true },
    { name: 'designation', label: 'Designation / Role', type: 'text', placeholder: 'e.g. Senior Analyst', required: true },
    { name: 'industry', label: 'Industry Sector', type: 'text', placeholder: 'e.g. IT Services', required: false },
  ],
  4: [
    { name: 'college', label: 'College / Institution', type: 'text', placeholder: 'College name', required: true },
    { name: 'course', label: 'Course / Program', type: 'text', placeholder: 'e.g. MBA (Finance)', required: true },
    { name: 'yearOfStudy', label: 'Year of Study', type: 'text', placeholder: 'e.g. 2nd year', required: true },
  ],
  5: [
    { name: 'country', label: 'Country', type: 'text', placeholder: 'Your country', required: true },
    { name: 'city', label: 'City', type: 'text', placeholder: 'Your city', required: false },
    { name: 'organization', label: 'Organization / Institution', type: 'text', placeholder: 'Optional', required: false },
  ],
  6: [
    { name: 'country', label: 'Country', type: 'text', placeholder: 'Your country', required: true },
    { name: 'city', label: 'City', type: 'text', placeholder: 'Your city', required: false },
    { name: 'organization', label: 'Organization / Institution', type: 'text', placeholder: 'Optional', required: false },
  ],
};

export const gstRate = 18; // percent

export const registrationBenefits = [
  'Access to all conference sessions and keynotes',
  'Conference kit (bag, pen, notepad, programme booklet)',
  'Certificate of Participation / Presentation',
  'Lunch and refreshments on conference day(s)',
  'Access to conference proceedings (digital)',
  'Networking with researchers and industry professionals',
  'Pre-conference workshop (for registered delegates)',
];

export default { feeCategories, gstRate, registrationBenefits };

