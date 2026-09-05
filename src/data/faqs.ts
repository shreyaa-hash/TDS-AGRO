import { FaqItem } from '@/types';

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'General',
    question: 'How does rooftop solar work?',
    answer:
      'Solar panels installed on your rooftop contain photovoltaic (PV) cells that absorb sunlight and convert it into Direct Current (DC) electricity. An intelligent solar inverter then transforms this DC power into standard Alternating Current (AC) electricity, which powers your home or commercial appliances. Any surplus daytime electricity can be exported back to the grid through a bi-directional net meter.',
  },
  {
    id: 'faq-2',
    category: 'General',
    question: 'What is an on-grid solar system?',
    answer:
      'An on-grid (or grid-tied) solar system works in direct synchronization with your local electricity board (DISCOM) grid. It does not require costly battery banks. During the day, your premises use solar power first; if generation exceeds your current consumption, the excess is sent to the grid. At night or during heavy loads, power is drawn seamlessly from the utility grid.',
  },
  {
    id: 'faq-3',
    category: 'Subsidy & Billing',
    question: 'What is net metering?',
    answer:
      'Net metering is a billing mechanism that credits solar energy system owners for the electricity they add to the grid. A bi-directional meter records both electricity imported from the grid and solar energy exported to the grid. You are only billed for the "net" electricity consumed during the billing cycle.',
  },
  {
    id: 'faq-4',
    category: 'Installation',
    question: 'How much solar capacity do I need?',
    answer:
      'The ideal capacity depends on your average monthly electricity consumption (units/kWh) and available shadow-free rooftop area. As a rule of thumb, a 1 kW system requires approximately 80 to 100 square feet of shadow-free space and generates roughly 120 to 130 units per month in Northern India. Our engineering team conducts a complimentary site assessment to calculate your exact requirement.',
  },
  {
    id: 'faq-5',
    category: 'Installation',
    question: 'How long does installation take?',
    answer:
      'Physical rooftop mechanical mounting and electrical wiring typically take 2 to 5 days depending on system capacity (e.g. 2 kW to 10 kW). The overall process, including DISCOM site feasibility approval, net meter procurement, official testing, and grid synchronization, generally completes within 2 to 4 weeks according to state utility timelines.',
  },
  {
    id: 'faq-6',
    category: 'Installation',
    question: 'What maintenance does a solar system require?',
    answer:
      'Solar PV systems have no moving mechanical parts, making them extremely low-maintenance. The primary requirement is regular cleaning of module glass with clean water (every 10–15 days) to prevent dust buildup from reducing yield. TDS Solar Energy also provides periodic electrical health inspections, wiring checks, and inverter diagnostics.',
  },
  {
    id: 'faq-7',
    category: 'General',
    question: 'Do you provide residential installation?',
    answer:
      'Yes. We design and install customized residential rooftop systems for independent houses, villas, and residential societies, with complete assistance for central subsidy claims under the PM Surya Ghar Muft Bijli Yojana.',
  },
  {
    id: 'faq-8',
    category: 'Commercial',
    question: 'Do you provide commercial installation?',
    answer:
      'Yes. We engineer large-scale commercial, institutional, and industrial solar installations for factories, cold storages, educational campuses, hospitals, and agro-processing facilities, helping enterprises achieve significant operational savings and tax benefits through accelerated depreciation.',
  },
  {
    id: 'faq-9',
    category: 'Subsidy & Billing',
    question: 'How does solar subsidy work?',
    answer:
      'Under the PM Surya Ghar scheme for residential consumers, the central government offers direct financial assistance (Direct Benefit Transfer - DBT) directly into the homeowner’s bank account following installation and DISCOM commissioning. Current benchmark guidelines offer up to ₹30,000 for 1 kW, ₹60,000 for 2 kW, and up to ₹78,000–₹1,08,000 for systems 3 kW and above depending on state provisions. TDS assists with the entire portal registration and documentation.',
  },
];
