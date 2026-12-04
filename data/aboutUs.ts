export type PersonProfile = {
  name: string;
  role: string;
  location?: string;
  image?: string;
  biography: string[];
  height?: boolean;
};

export const aboutUsHero = {
  eyebrow: "About Eastbound",
  title: "Local Knowledge. Global Standards.",
  introduction:
    "Founded in 2006, Eastbound is a specialist destination management company spanning India, Nepal, Bhutan, Sri Lanka and the UAE. Meet the founders and the philosophy behind two decades of bespoke travel design.",
};

export const aboutUsStory = {
  eyebrow: "Our Story",
  title: "Built here, shaped by two decades of travel.",
  paragraphs: [
    "Eastbound was founded in 2006 on a simple premise: that the best travel experiences are built from the ground up, by people who live in the destinations they design for, not by people looking at them from a head office overseas. What began as a specialist boutique has grown, over two decades, into a full destination management group spanning five countries - serving luxury tour operators, incentive houses and educational institutions worldwide.",
    "That founding philosophy - local intelligence, meticulous planning and hands-on execution - still shapes every itinerary Eastbound builds today, from a single-traveller birding expedition to a 200-delegate incentive programme.",
  ],
  milestones: [
    { value: "2006", label: "Eastbound founded" },
    { value: "05", label: "Countries" },
    { value: "20+", label: "Years of expertise" },
  ],
};

export const aboutUsValues = [
  {
    title: "Authenticity",
    description:
      "We design experiences that are genuine to the destination, not manufactured for tourists.",
  },
  {
    title: "Excellence",
    description:
      "Operational precision is non-negotiable, at any scale of programme.",
  },
  {
    title: "Partnership",
    description:
      "We see ourselves as an extension of our travel-trade partners' own teams.",
  },
  {
    title: "Responsibility",
    description:
      "Sustainable, respectful travel that benefits local communities.",
  },
] as const;

export const leaders: PersonProfile[] = [
  {
    name: "Prrithviraj Singh",
    role: "Co-Founder",
    image: "/images/leadership/prrithvi.jpg",
    biography: [
      "Prrithviraj Singh is a seasoned travel and tourism professional and entrepreneur with close to three decades of experience in the industry. He is a co-founder and Director of Eastbound, a travel group he helped establish in 2006 alongside Amit Kishore and Manish Pratik. Over the years, he has played an instrumental role in building and expanding the group’s diverse portfolio across inbound and outbound travel, destination management, corporate travel, MICE, travel representation and specialised luxury travel.",
      "Known for his deep understanding of the travel trade and evolving traveller preferences, Prrithviraj has been closely involved in shaping Eastbound’s growth strategy and developing new business verticals and specialist brands. He has also been a strong advocate of technology, product innovation, responsible tourism and highly personalised travel experiences.",
      "With extensive industry experience and a strong entrepreneurial approach, Prrithviraj continues to contribute to Eastbound’s growth and its evolution as a multi-dimensional travel enterprise.",
    ],
  },

   {
    name: "Manish Pratik",
    role: "Co-Founder",
    image: "/images/leadership/Manish_Pratik_aligned.jpg",
    biography: [
      "Manish Pratik is a co-founder and Director of Eastbound, with over two decades of experience in the travel and tourism industry. An innovator at heart, he has been instrumental in shaping Eastbound’s philosophy of creating journeys that go beyond the conventional, with a particular focus on discovering lesser-known destinations and developing distinctive travel experiences.",
      "Known for his forward-looking approach, Manish has consistently embraced technology and innovation to modernise travel and destination management. At Eastbound, he has championed the integration of technology across business processes, helping break silos and create more efficient, connected ways of delivering experiences to travellers and partners.",
      "His interests outside work - particularly his love for nature, photography and cycling - also inform his perspective on travel. He has a strong appreciation for experiences rooted in place, culture and the outdoors, and has been closely involved in developing products that take travellers beyond the familiar.",
      "With a reputation for innovation and an instinct for emerging travel trends, Manish continues to play a key role in Eastbound’s evolution as an experiential travel company.",
    ],
  },
  {
    name: "Amit Kishore",
    role: "Group Founder",
    image: "/images/leadership/Amit_Kishore_aligned.jpg",
    biography: [
      "Amit Kishore is a career entrepreneur, investor and travel industry leader with more than two decades of experience building businesses across travel, tourism and destination marketing. He is the Co-founder of Eastbound Group, established in 2006, and has played a pivotal role in shaping its evolution into a diversified travel enterprise spanning destination management, experiential travel, MICE, business travel, hospitality, technology and tourism representation.",
      "Amit’s entrepreneurial journey has extended beyond Eastbound. He is the Founder of Think Strawberries, a travel marketing and representation company, where he has focused on building global partnerships, developing digital-first strategies and creating innovative solutions for tourism boards, destinations and international travel brands. He currently leads Think Strawberries as Founder & Managing Director and is Head of MMGY APAC.",
      "Known for his strategic approach and strong relationship capital, Amit has developed partnerships with prominent global brands and tourism destinations, including Ferrari World, Warner Bros. theme parks and Dragone. He has also served as an advisor to tourism boards and destination organisations across international markets.",
      "Amit combines entrepreneurial vision with a strong understanding of emerging travel trends, technology and global tourism markets, and continues to champion innovation and collaboration across the industry.",
    ],
  },
 
];

export const team: PersonProfile[] = [

   
  {
    name: "Reshma Naqvi",
    role: "Vice President, Sales - America & Canada",
    location: "India",
    image: "/images/team/Reshma_circular.jpg",
    biography: [
      "Reshma Naqvi drives business development at Eastbound Group, working with partners around the world to bring discerning travellers to India. She first built Eastbound's luxury segment across Germany and the USA. Earlier in her career she held sales and operations roles at Cox &amp; Kings and TWX. Known for her drive and her love of exploring new places, Reshma is passionate about the experiential journeys today&#39;s travellers look for.",
    ],
  },

  {
    name: "Swati Chandra",
    role: "Vice President, Sales and Operations",
    location: "India",
    image: "/images/team/Swati_circular.jpg",
    biography: [
      "Swati Chandra is part of Eastbound Group’s team in Gurgaon, contributing to the company’s strategy in India and globally. An enthusiastic traveller herself, she brings that same spirit of discovery to her work, guided by a simple philosophy: smile, and spread smiles to others.",
    ],
  },

  {
    name: "Mayank Jain",
    role: "Vice President, Sales and Operations",
    location: "India",
    image: "/images/team/Mayank.jpg",
    biography: [
      "Reshma Naqvi drives business development at Eastbound Group, working with partners around the world to bring discerning travellers to India. She first built Eastbound's luxury segment across Germany and the USA. Earlier in her career she held sales and operations roles at Cox &amp; Kings and TWX. Known for her drive and her love of exploring new places, Reshma is passionate about the experiential journeys today&#39;s travellers look for.",
    ],
  },

   {
    name: "Gurmeet Singh",
    role: "IT Head",
    location: "India",
    image: "/images/team/Gurmeet_Singh.jpeg",
    biography: [
      " ",
    ],
  },


  {
    name: "Shantanu S. Mehta",
    role: "Senior Vice President",
    location: "UAE",
    image: "/images/team/Shantanu_circle_matched.jpg",
    biography: [
      "Shantanu Mehta is General Manager of the Eastbound Group DMC in Dubai, bringing over two decades of experience in tourism and hospitality. Before this role, he held senior positions at Arabian Oryx Travel & Tourism and Rotana across contracting, reservations, product development and group sales.",
    ],
  },

  {
    name: "Dishaa Siingh",
    role: "Vice President- Business Development",
    location: "India",
    image: "/images/team/Dishaa.jpg",
    biography: [
      "Dishaa Siingh is Vice President, Business Development at Eastbound Group, where she works with travel partners and clients to bring conferences, incentives and journeys to life across India, Sri Lanka, Nepal, Bhutan and the UAE. With 15 years in the travel industry, she brings a background in sales, operations and business development, and a careful understanding of what each client needs from a destination. Partners value her for her attention to detail, responsiveness and depth of destination knowledge.",
    ],
  },

  {
    name: "Prakash Chandra Joshi",
    role: "Vice President- Finance",
    location: "India",
    image: "/images/team/Prakash_Chandra_Joshi.jpg",
    biography: [
      "",
    ],
  },

   {
    name: "Rajesh Kumar",
    role: "Deputy General Manager Sales and Operations",
    location: "India",
    image: "/images/team/Rajesh_Kumar.jpg",
    biography: [
      "",
    ],
  },
  
 
  
 

  {
    name: "Jessica Herring",
    role: "Vice President Sales - USA and Canada",
    location: "USA",
     height: true,
    image: "/images/team/Jessica_Herring.jpeg",
    biography: [
      "",
    ],
  },

  {
    name: "Emma Lenanton",
    role: "Independent Representative - UK Leisure",
    location: "UK",
     height: true,
    image: "/images/team/Emma_Lenanton.jpg",
    biography: [
      "",
    ],
  },

   {
    name: "David Marks",
    role: "Independent Representative - UK MICE",
    location: "UK",
     height: true,
    image: "/images/team/David_Marks.jpeg",
    biography: [
      "",
    ],
  },


  {
    name: "Ethel Anne",
    role: "Independent Representative - Philippines",
    location: "Philippines",
     height: true,
    image: "/images/team/Ethel_Anne.jpeg",
    biography: [
      "",
    ],
  },

   {
    name: "Jordi Dosta",
    role: "Independent Representative - Eastern and Western Europe",
    location: "Europe",
     height: true,
    image: "/images/team/Jordi_Dosta.jpeg",
    biography: [
      "",
    ],
  },

  {
    name: "Natalia Korman",
    role: "Latin America Sales Representative",
    location: "Latin America",
     height: true,
    image: "/images/team/Natalia_Korman.jpeg",
    biography: [
      "",
    ],
  },




  {
    name: "Cherith Speers",
    role: "Director of Business Development",
    location: "UAE",
    image: "/images/team/Cherith_Speers.jpg",
    biography: [
      "",
    ],
  },

  {
    name: "David Singh",
    role: "Director of Sales",
    location: "UAE",
    image: "/images/team/David_Singh.png",
     height: true,
    biography: [
      "",
    ],
  },

  {
    name: "Yasser Meer Ali",
    role: "Associate Director, MICE & Leisure",
    location: "UAE",
     height: true,
    image: "/images/team/Yasser_Meer_Ali.png",
    biography: [
      "",
    ],
  },

  {
    name: "Shobhit Kumar Tiwari",
    role: "Head of Finance",
    location: "India",
     height: true,
    image: "/images/team/Shobhit_Kumar_Tiwari.jpg",
    biography: [
      "",
    ],
  },

 

  {
    name: "Ratnesh Pandey",
    role: "Assistant Manager Operations",
    location: "India",
    image: "/images/team/Ratnesh_Pandey.jpg",
    biography: [
      "",
    ],
  },

  {
    name: "Manish Kumar Singh",
    role: "Senior Manager, Accounts & Finance",
    location: "India",
    image: "/images/team/Manish_Kumar_Singh.jpg",
    biography: [
      "",
    ],
  },

   {
    name: "Sachin Kr. Gupta",
    role: "Manager Operations",
    location: "India",
    image: "/images/team/Sachin_Kr_Gupta.jpg",
    biography: [
      "",
    ],
  },

  {
    name: "Dilip Bajpayee",
    role: "Manger, Operations",
    location: "India",
     height: true,
    image: "/images/team/Dilip_Bajpayee.jpeg",
    biography: [
      "",
    ],
  },

  {
    name: "Satyanarayan Sahoo",
    role: "Assistant Manager Operations",
    location: "India",
    image: "/images/team/Satyanarayan_Sahoo.jpg",
    biography: [
      "",
    ],
  },

  {
    name: "Ashish Chulakya",
    role: "Assistant Manager Operations",
    location: "India",
    image: "/images/team/Ashish_Chulakya.jpg",
    biography: [
      "",
    ],
  },

   

   {
    name: "Jayanta Kundu",
    role: "Contracting Senior Manager",
    location: "India",
    image: "/images/team/Jayanta_Kundu.jpg",
    biography: [
      "",
    ],
  },

  {
    name: "Sukriri Kapoor",
    role: "Company Secretary Legal",
    location: "India",
    image: "/images/team/Sukriri_Kapoor.jpg",
    biography: [
      "",
    ],
  },

  {
    name: "Priyanka Gandhi",
    role: "Human Resources Manager",
    location: "India",
    image: "/images/team/Priyanka_Gandhi.jpg",
    biography: [
      "",
    ],
  },

  {
    name: "Mamta Gahlot",
    role: "Executive, Operations",
    location: "India",
    image: "/images/team/Mamta_Gahlot.jpg",
    biography: [
      "",
    ],
  },

   {
    name: "Shikha Mishra",
    role: "Senior Consultant - PR, Communications & Social Media",
    location: "India",
    image: "/images/team/Shikha_Mishra_circle_format.jpg",
    biography: [
      "Shikha Mishra shapes how Eastbound Group tells its story. A journalist turned communications strategist, she began her career writing and editing food, fashion, travel, arts and lifestyle coverage for publications including Hindustan Times, The Times of India, The Indian Express and Asian Age. She later worked with India West in California and with Gulf News and ITP in Dubai.",
      "A podcaster and social media influencer, she channels her content skills into public relations and has led media, influencer and marketing mandates for some of the world’s best-known tourism and technology brands. At Eastbound, she leads brand, PR, reputation and social media, and works closely with the founder’s office on thought leadership and building the Eastbound brand.",
    ],
  },

   

  // {
  //   name: "Deepshika Rai",
  //   role: "Operations Director- Bhutan",
  //   location: "Bhutan",
  //   image: "/images/team/Deepshika_Rai.jpg",
  //   biography: [
  //     "",
  //   ],
  // },


  {
    name: "Rajshri Nepal",
    role: "Executive Director, Nepal",
    location: "Nepal",
     height: true,
    image: "/images/team/Rajshri_Nepal.jpeg",
    biography: [
      "",
    ],
  },

  {
    name: "Bijay Nepal",
    role: "CEO",
    location: "Nepal",
     height: true,
    image: "/images/team/Bijay_Nepal.jpeg",
    biography: [
      "",
    ],
  },

  {
    name: "Ranjit Temang",
    role: "COO",
    location: "Bhutan",
     height: true,
    image: "/images/team/Ranjit_Temang.jpeg",
    biography: [
      "",
    ],
  },


  
];




export const countryFlags: Record<string, string> = {
  India: "🇮🇳",
  UAE: "🇦🇪",
  USA: "🇺🇸",
  UK: "🇬🇧",
  Philippines: "🇵🇭",
  Europe: "🇪🇺",
  "Latin America": "🌎",
  Bhutan: "🇧🇹",
  Nepal: "🇳🇵",
};

export const countryOrder = [
  "India",
  "UAE",
  "USA",
  "UK",
  "Nepal",
  "Europe",
  "Bhutan",
  "Philippines",
  "Latin America",
];
