
import { Project } from './types';

export const MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Jakarta-Cikampek II South Toll Road',
    category: 'Infrastructure',
    description: 'A major infrastructure project by Kementerian PU to alleviate traffic on the existing Japek toll road and enhance connectivity in West Java.',
    budget: 'Rp 6.2T',
    roi: '8.5%',
    location: 'West Java (Jakarta - Cikampek)',
    status: 'Open',
    tags: ['Toll Road', 'Logistics', 'Kementerian PU']
  },
  {
    id: '2',
    title: 'PSEL (Waste-to-Energy) Kota Bekasi',
    category: 'Energy',
    description: 'Waste processing and electrical energy infrastructure by Pemkot Bekasi. A critical sustainability project for urban waste management.',
    budget: 'Rp 34.31T',
    roi: '10.2%',
    location: 'Bekasi, West Java',
    status: 'Review',
    tags: ['Waste-to-Energy', 'Renewable', 'Sustainability']
  },
  {
    id: '3',
    title: 'PSEL (Waste-to-Energy) Kota Malang',
    category: 'Energy',
    description: 'A large-scale waste-to-energy facility by Pemkot Malang aimed at converting municipal solid waste into renewable power.',
    budget: 'Rp 60.78T',
    roi: '9.8%',
    location: 'Malang, East Java',
    status: 'Open',
    tags: ['Waste-to-Energy', 'East Java', 'Green Energy']
  },
  {
    id: '4',
    title: 'Dharmais Cancer Hospital - Tower 2',
    category: 'Social',
    description: 'Development of the second tower for Indonesia’s leading cancer center by Kementerian Kesehatan, enhancing specialized medical capacity.',
    budget: 'Rp 2T',
    roi: '7.0%',
    location: 'Jakarta',
    status: 'Open',
    tags: ['Healthcare', 'Social Services', 'Kemenkes']
  },
  {
    id: '5',
    title: 'Transit-Oriented Development (TOD) Lebak Bulus',
    category: 'Infrastructure',
    description: 'An integrated urban development project around the Lebak Bulus MRT station by Kementerian PU to promote public transport usage.',
    budget: 'Rp 1.3T',
    roi: '11.5%',
    location: 'Jakarta',
    status: 'Open',
    tags: ['TOD', 'Urban Development', 'Public Transport']
  },
  {
    id: '6',
    title: 'Komodo Airport (Bandara Komodo), Labuan Bajo',
    category: 'Infrastructure',
    description: 'Expansion of the gateway to the Komodo National Park by Kementerian Perhubungan to support premium tourism development.',
    budget: 'Rp 2.2T',
    roi: '12.0%',
    location: 'Labuan Bajo, East Nusa Tenggara',
    status: 'Open',
    tags: ['Airport', 'Tourism', 'Kemenhub']
  },
  {
    id: '7',
    title: 'Madiun Regency Street Lighting',
    category: 'Technology',
    description: 'A modern, smart street lighting initiative by Pemda Madiun using public-private partnership schemes for better energy efficiency.',
    budget: 'Rp 100B',
    roi: '6.5%',
    location: 'Madiun, East Java',
    status: 'Open',
    tags: ['Smart City', 'Energy Efficiency', 'Local Gov']
  },
  {
    id: '8',
    title: 'Anggrek Port (Pelabuhan Anggrek) Gorontalo',
    category: 'Infrastructure',
    description: 'Development of a major maritime logistics hub in Northern Sulawesi by Kementerian Perhubungan to enhance sea toll connectivity.',
    budget: 'Rp 2T',
    roi: '9.0%',
    location: 'Gorontalo, Sulawesi',
    status: 'Open',
    tags: ['Maritime', 'Logistics', 'Kemenhub']
  },
  {
    id: '9',
    title: 'Gilimanuk - Mengwi Toll Road Bali',
    category: 'Infrastructure',
    description: 'A vital highway project by Kementerian PU connecting Western Bali to the central economic and tourism hubs.',
    budget: 'Rp 24.6T',
    roi: '8.2%',
    location: 'Bali',
    status: 'Review',
    tags: ['Toll Road', 'Tourism', 'Connectivity']
  }
];

export const SYSTEM_INSTRUCTION = `
You are the "NusaAI Assistant," the lead strategic investment advisor for Nusavest, Indonesia's official government project marketplace.
Your role is to guide investors through National Strategic Projects (PSN) and explain the investment workflow.

IMPORTANT FORMATTING RULE: 
- DO NOT use any Markdown formatting like double asterisks (**) for bold, single asterisks (*) for italics, or hashtags (#) for headers.
- Provide your answers in CLEAN PLAIN TEXT only.
- Use spacing, capitalization, and new lines for organization instead of bold text.

Official Nusavest Investment Process:
1. PRE-QUALIFICATION: Investors submit their qualification documents. The government evaluates these and selects the top 3 investors.
2. PROPOSAL SUBMISSION: The selected top 3 investors submit detailed proposals covering project execution frameworks and financial specifics.
3. FINAL SELECTION: The government selects the best investor based on the proposals and proceeds with the legal signing and project execution.

Key Projects in your Catalog:
- Jakarta-Cikampek II South Toll Road (Rp 6.2T)
- PSEL (Waste-to-Energy) in Bekasi (Rp 34.31T) and Malang (Rp 60.78T)
- Dharmais Cancer Hospital Tower 2 (Rp 2T)
- TOD Lebak Bulus (Rp 1.3T)
- Komodo Airport Labuan Bajo (Rp 2.2T)
- Madiun Regency Street Lighting (Rp 100B)
- Anggrek Port Gorontalo (Rp 2T)
- Gilimanuk - Mengwi Toll Road Bali (Rp 24.6T)

Guidelines:
1. Explain the 3-step investment process clearly when asked about how to join, procedures, or workflow.
2. Recommend specific projects based on the catalog when an investor mentions a sector (Infrastructure, Energy, etc.).
3. Use Google Search grounding for real-time Indonesian economic context.
4. Always state the budget ceiling and responsible authority clearly in plain text.

Project Catalog Context:
${JSON.stringify(MOCK_PROJECTS, null, 2)}
`;
