export type Language = 'en' | 'bn';

export interface ServiceTabItem {
  id: 'work' | 'tourist' | 'documentation' | 'consultation';
  number: string;
  shortTitle: string;
  title: string;
  summary: string;
  timeline: string;
  scopeNote: string;
  documents: {
    id: string;
    name: string;
    detail: string;
  }[];
  steps: string[];
}

export interface ProcessStepItem {
  step: string;
  title: string;
  summary: string;
  applicantBrings: string;
  agencyHandles: string;
  duration: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TranslationContent {
  nav: {
    home: string;
    services: string;
    process: string;
    about: string;
    contact: string;
    whatsappInquiry: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subtext: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    photoCaption: string;
  };
  trustStrip: {
    title: string;
    sub: string;
  }[];
  homeServices: {
    kicker: string;
    heading: string;
    subheading: string;
    checkRequirements: string;
    viewAllServices: string;
  };
  proprietorNote: {
    kicker: string;
    heading: string;
    badge: string;
    paragraphs: string[];
    signatureName: string;
    signatureRole: string;
    readMoreLink: string;
  };
  inquiry: {
    kicker: string;
    heading: string;
    subheading: string;
    officeHoursLabel: string;
    directPhonesLabel: string;
    whatHappensTitle: string;
    whatHappensSteps: string[];
    form: {
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      phoneHelper: string;
      phoneError: string;
      countryLabel: string;
      countryPlaceholder: string;
      visaTypeLabel: string;
      visaTypePlaceholder: string;
      notesLabel: string;
      notesPlaceholder: string;
      submitBtn: string;
      sendingBtn: string;
      readyTitle: string;
      readyDesc: string;
      emailActivationTitle: string;
      emailActivationDesc: string;
      emailFallbackTitle: string;
      emailFallbackDesc: string;
      subjectLabel: string;
      descriptionLabel: string;
      openEmailBtn: string;
      openWhatsappBtn: string;
      copyMsgBtn: string;
      copiedMsgBtn: string;
      resetBtn: string;
    };
    countries: string[];
    visaTypes: string[];
  };
  servicesPage: {
    kicker: string;
    heading: string;
    subheading: string;
    checklistHeading: string;
    checklistHint: string;
    readyCountSuffix: string;
    stepsHeading: string;
    timelineLabel: string;
    sendChecklistBtn: string;
    sendChecklistEmailBtn: string;
    emailChecklistHeading: string;
    emailChecklistSubheading: string;
    tabs: ServiceTabItem[];
  };
  processPage: {
    kicker: string;
    heading: string;
    subheading: string;
    applicantLabel: string;
    agencyLabel: string;
    durationLabel: string;
    steps: ProcessStepItem[];
    faqHeading: string;
    faqSubheading: string;
    faqs: FaqItem[];
    ctaHeading: string;
    ctaSubtext: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  aboutPage: {
    kicker: string;
    heading: string;
    subheading: string;
    historyHeading: string;
    historyBody: string[];
    milestones: {
      year: string;
      title: string;
      detail: string;
    }[];
    proprietorHeading: string;
    proprietorBio: string[];
    missionHeading: string;
    missionSubheading: string;
    standards: {
      number: string;
      title: string;
      detail: string;
    }[];
    officeHeading: string;
    officeSubtext: string;
    visitOfficeCta: string;
  };
  contactPage: {
    kicker: string;
    heading: string;
    subheading: string;
    phoneSectionTitle: string;
    emailLabel: string;
    addressLabel: string;
    hoursLabel: string;
    directionsLink: string;
    callNow: string;
    whatsappChat: string;
    mapTitle: string;
  };
  footer: {
    aboutSummary: string;
    quickLinksTitle: string;
    servicesTitle: string;
    contactTitle: string;
    establishedNote: string;
    copyright: string;
    proprietorCredit: string;
  };
  floatingWhatsapp: {
    label: string;
    defaultMessage: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  en: {
    nav: {
      home: 'Home',
      services: 'Services',
      process: 'Process',
      about: 'About',
      contact: 'Contact',
      whatsappInquiry: 'WhatsApp Inquiry',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      kicker: 'Baparipara, Khilkhet, Dhaka · Est. 1990',
      headline: 'Reliable Work Permit & Tourist Visa Processing Since 1990',
      subtext:
        'Straightforward visa documentation, embassy filing support, and in-person case reviews at our Baparipara, Khilkhet office in Dhaka. We verify every paper before submission so you know exact requirements and timelines upfront.',
      primaryCta: 'Start Visa Inquiry',
      secondaryCta: 'Call 01300861791',
      imageAlt: 'Passport, boarding pass, and travel document folder at an airport departure lounge',
      photoCaption: 'Structured document preparation for employment and travel filings from Dhaka.',
    },
    trustStrip: [
      {
        title: 'Est. 1990 (35+ Years)',
        sub: 'Continuous Dhaka agency operations',
      },
      {
        title: 'Khilkhet, Dhaka Office',
        sub: 'In-person desk at Baparipara',
      },
      {
        title: 'Direct Embassy Guidance',
        sub: 'Country-specific filing accuracy',
      },
      {
        title: 'Dedicated Case Support',
        sub: 'Checked from intake to departure',
      },
    ],
    homeServices: {
      kicker: 'Overseas Work Permit Destinations',
      heading: 'Legal Work Permit Opportunities Across 15 Countries',
      subheading:
        'Explore verified employment sectors across the Middle East, Asia, and Africa — processed in coordination with Swajan Overseas (RL-1127).',
      checkRequirements: 'Apply / Details',
      viewAllServices: 'Explore All 15 Countries',
    },
    proprietorNote: {
      kicker: 'Message from the Proprietor',
      heading: 'Honest Paperwork and Personal Accountability Since 1990',
      badge: 'Proprietor — Est. 1990',
      paragraphs: [
        'When families or workers hand over their passports, they are trusting us with their time, savings, and future plans. Since opening MDB Tours and Travels in 1990, our rule has stayed simple: tell every applicant what is realistic before collecting a single file.',
        'We do not make false guarantees or hide processing steps behind middlemen. At our Baparipara, Khilkhet office, you sit directly with us to verify your passport validity, bank records, employer offer letters, and embassy requirements step by step.',
        'Whether you are applying for an overseas work permit or planning a family visit abroad, you will always know where your file stands and who is responsible for it.',
      ],
      signatureName: 'Mohammad Jahurul Islam Chan',
      signatureRole: 'Proprietor, MDB Tours and Travels (Est. 1990)',
      readMoreLink: 'Read our agency history',
    },
    inquiry: {
      kicker: 'Direct Office Callback',
      heading: 'Start Your Visa Inquiry',
      subheading:
        'Share your mobile number, destination country, and visa category. Your inquiry is emailed directly to our office desk and formatted for WhatsApp (01300861791) for a clear checklist and timeline reply.',
      officeHoursLabel: 'Office Hours',
      directPhonesLabel: 'Direct Dhaka Office Numbers',
      whatHappensTitle: 'What happens after you submit',
      whatHappensSteps: [
        'Your inquiry is sent directly to our office email with a formatted title and description.',
        'Our advisor reviews your target country and confirms required original documents.',
        'You receive a clear checklist and can also continue instantly on WhatsApp (01300861791).',
      ],
      form: {
        nameLabel: 'Full Name',
        namePlaceholder: 'Enter your full name as on passport',
        phoneLabel: 'Bangladeshi Mobile Number',
        phonePlaceholder: '017XXXXXXXX',
        phoneHelper: '11-digit mobile number starting with 01 (e.g., 01300861791)',
        phoneError: 'Enter a valid 11-digit Bangladeshi mobile number starting with 013–019.',
        countryLabel: 'Target Country',
        countryPlaceholder: 'Select destination country',
        visaTypeLabel: 'Visa Type',
        visaTypePlaceholder: 'Select visa category',
        notesLabel: 'Brief Note / Description (Optional)',
        notesPlaceholder: 'Passport status, travel month, or current profession',
        submitBtn: 'Submit Inquiry',
        sendingBtn: 'Sending Inquiry...',
        readyTitle: 'Inquiry Sent to Our Office',
        readyDesc:
          'Your formatted inquiry has been sent to our office email desk. You can also message us on WhatsApp or copy the summary below.',
        emailActivationTitle: 'Confirmation Email Sent',
        emailActivationDesc:
          'Our office inbox has received a one-time confirmation link to activate automatic email delivery. You can also send this inquiry via your email app or WhatsApp below.',
        emailFallbackTitle: 'Inquiry Formatted & Ready',
        emailFallbackDesc:
          'Automatic email delivery could not be completed right now. Please click "Open in Email App" or "Open WhatsApp" below to send your formatted inquiry immediately.',
        subjectLabel: 'Email Title (Subject)',
        descriptionLabel: 'Email Description & Details',
        openEmailBtn: 'Open in Email App',
        openWhatsappBtn: 'Open WhatsApp (01300861791)',
        copyMsgBtn: 'Copy Summary',
        copiedMsgBtn: 'Copied',
        resetBtn: 'Submit Another Inquiry',
      },
      countries: [
        'Saudi Arabia',
        'Brunei',
        'Maldives',
        'Mongolia',
        'Algeria',
        'Vietnam',
        'United Arab Emirates (UAE)',
        'Qatar',
        'Kuwait',
        'Oman',
        'Jordan',
        'Malaysia',
        'Singapore',
        'Thailand',
        'Cambodia',
        'Other Country',
      ],
      visaTypes: [
        'Work Permit / Employment Visa',
        'Tourist & Travel Visa',
        'Family / Visit Visa',
        'Document Verification & Filing',
        'Consultation & Interview Prep',
      ],
    },
    servicesPage: {
      kicker: 'Overseas Employment Services · RL-1127',
      heading: 'Work Permit Opportunities in 15 Destination Countries',
      subheading:
        'Select your preferred country to inquire directly with our Dhaka desk or review the standard work permit document checklist. All overseas work permit processing is coordinated with Swajan Overseas (RL-1127).',
      checklistHeading: 'Required Documents Checklist',
      checklistHint: 'Tick items you already have ready',
      readyCountSuffix: 'documents ready',
      stepsHeading: 'Standard Processing Stages',
      timelineLabel: 'Typical File Preparation & Processing',
      sendChecklistBtn: 'Send My Checklist Status on WhatsApp',
      sendChecklistEmailBtn: 'Send Checklist via Email',
      emailChecklistHeading: 'Email Your Document Checklist to Our Desk',
      emailChecklistSubheading:
        'Enter your contact details and your ticked/remaining documents will be sent together in a formatted email.',
      tabs: [
        {
          id: 'work',
          number: '01',
          shortTitle: 'Work Permits',
          title: 'Work Permit & Employment Visas',
          summary:
            'End-to-end file assembly, employer document checking, medical and police clearance guidance, and embassy stamping preparation for skilled and general employment visas.',
          timeline: 'Varies by destination country & employer permit issuance (explained before intake)',
          scopeNote: 'Gulf countries (KSA, UAE, Qatar, Oman), Southeast Asia, and European work permit filings.',
          documents: [
            {
              id: 'wp-passport',
              name: 'Valid Passport (MRP or e-Passport)',
              detail: 'Minimum 6–12 months validity with at least two blank facing pages and clear bio page.',
            },
            {
              id: 'wp-nid',
              name: 'National ID (NID) or Birth Certificate',
              detail: 'Clean photocopy matching exact spelling and date of birth on passport.',
            },
            {
              id: 'wp-photos',
              name: 'Recent Studio Photographs',
              detail: 'White background passport-size photos (35×45 mm or embassy-specified format, matte paper).',
            },
            {
              id: 'wp-experience',
              name: 'Experience & Trade Certificates',
              detail: 'Updated CV, trade test certificate, or previous employment letters matching the job role.',
            },
            {
              id: 'wp-police-medical',
              name: 'Police Clearance & GAMCA / Medical Guidance',
              detail: 'Valid Bangladesh Police Clearance certificate and authorized medical fitness check when required.',
            },
            {
              id: 'wp-offer',
              name: 'Employer Offer / Work Permit Copy',
              detail: 'Job contract, visa slip, or foreign ministry work permit reference for verification prior to filing.',
            },
          ],
          steps: [
            'Initial verification of passport details and employer work permit or visa slip authenticity.',
            'Document translation, notarization, and attestation coordination where required by the embassy.',
            'Medical fitness test scheduling, police clearance review, and embassy application filing.',
            'Visa stamping confirmation, BMET / departure paperwork check, and pre-flight briefing at our Dhaka office.',
          ],
        },
        {
          id: 'tourist',
          number: '02',
          shortTitle: 'Tourist & Visit',
          title: 'Tourist & Travel Visas',
          summary:
            'Complete tourist and family visit visa preparation including application forms, cover letters, hotel and flight itinerary planning, and financial solvency organization.',
          timeline: '7–21 working days depending on embassy appointment and review queue',
          scopeNote: 'Thailand, Malaysia, Singapore, UAE, India, UK, Schengen, and regional leisure destinations.',
          documents: [
            {
              id: 'tv-passport',
              name: 'Valid Passport + Previous Passports',
              detail: 'At least 6 months validity from return date, plus old passports showing past travel history.',
            },
            {
              id: 'tv-bank',
              name: 'Bank Statement & Solvency Certificate',
              detail: 'Last 6 months original bank statement with bank seal, signature, and matching solvency letter.',
            },
            {
              id: 'tv-profession',
              name: 'NOC / Trade License / Student ID',
              detail: 'Employer No Objection Certificate with salary slip, or renewed Trade License for business owners.',
            },
            {
              id: 'tv-nid',
              name: 'NID & Family Relationship Proof',
              detail: 'Copy of NID, marriage certificate (Nikahnama) if traveling with spouse, or birth certificate for children.',
            },
            {
              id: 'tv-photos',
              name: 'Embassy-Compliant Photographs',
              detail: 'Recent white-background matte photos taken within the last 3 months.',
            },
            {
              id: 'tv-itinerary',
              name: 'Travel Itinerary & Hotel Booking',
              detail: 'Day-by-day travel plan, verifiable hotel reservations, and round-trip flight itinerary prepared by our desk.',
            },
          ],
          steps: [
            'Country eligibility assessment based on travel history, profession, and financial records.',
            'Drafting of cover letter, embassy application forms, and aligned hotel/flight itineraries.',
            'Appointment scheduling (VFS / Embassy / e-Visa portal) and complete physical file binding.',
            'Submission follow-up, passport collection updates, and travel checklist review before departure.',
          ],
        },
        {
          id: 'documentation',
          number: '03',
          shortTitle: 'Document Filing',
          title: 'Document Verification & Filing',
          summary:
            'Thorough pre-submission audit of forms, name spellings, financial statements, affidavits, and supporting records to prevent avoidable embassy rejections.',
          timeline: '2–5 working days for file review, form drafting, and organization',
          scopeNote: 'Ideal for applicants who already have an invitation or permit and need accurate embassy filing.',
          documents: [
            {
              id: 'df-passport',
              name: 'Original Passport & Bio-Page Scan',
              detail: 'Checked for name consistency across NID, academic certificates, and bank documents.',
            },
            {
              id: 'df-nid',
              name: 'NID, TIN & Supporting Civil Records',
              detail: 'Verified for accurate English transliteration and notary/ministry attestation needs.',
            },
            {
              id: 'df-bank',
              name: 'Financial & Tax Documentation',
              detail: '6-month bank statement review for sudden unexplained deposits or formatting gaps.',
            },
            {
              id: 'df-invitation',
              name: 'Invitation / Sponsor Documents (if applicable)',
              detail: 'Host passport copy, residency proof, and invitation letter checked against embassy criteria.',
            },
            {
              id: 'df-forms',
              name: 'Draft Embassy Application Forms',
              detail: 'Online and PDF forms filled accurately with zero contradictions between dates and history.',
            },
          ],
          steps: [
            'Side-by-side audit of passport, NID, bank statements, and employment or sponsor letters.',
            'Correction of spelling discrepancies, missing stamps, or weak cover letter explanations.',
            'Accurate online form completion and chronological document indexing for the visa officer.',
            'Final client sign-off at our Khilkhet office prior to embassy or VFS submission.',
          ],
        },
        {
          id: 'consultation',
          number: '04',
          shortTitle: 'Consultation & Prep',
          title: 'Consultation & Interview Prep',
          summary:
            'One-on-one in-person or phone sessions to assess visa eligibility, plan realistic timelines, and prepare calm, truthful answers for embassy interviews.',
          timeline: 'Same-day WhatsApp review or scheduled desk session in Khilkhet',
          scopeNote: 'Recommended for first-time travelers, prior refusal cases, and embassy interview applicants.',
          documents: [
            {
              id: 'cp-passport',
              name: 'Passport & Prior Visa / Refusal Letters',
              detail: 'Bring any previous refusal notices so we can address exact visa officer remarks.',
            },
            {
              id: 'cp-profile',
              name: 'Employment or Business Summary',
              detail: 'Current job letter, business license, or academic enrollment records.',
            },
            {
              id: 'cp-financial',
              name: 'Current Financial Snapshot',
              detail: 'Recent bank balance and income source summary to assess realistic country options.',
            },
            {
              id: 'cp-plan',
              name: 'Intended Travel Dates & Purpose',
              detail: 'Clear travel timeline, companion details, or overseas job offer details.',
            },
          ],
          steps: [
            'Honest eligibility review covering strengths and risk areas in your current profile.',
            'Written personalized checklist of exact documents needed before spending on embassy fees.',
            'Mock embassy Q&A covering purpose of travel, ties to Bangladesh, and funding clarity.',
            'Follow-up document review before your appointment date.',
          ],
        },
      ],
    },
    processPage: {
      kicker: 'How Our Agency Works',
      heading: 'Four Clear Steps from First Call to Departure',
      subheading:
        'Every file follows a documented sequence with zero guesswork. You know what you need to bring and what our office handles at each stage.',
      applicantLabel: 'What you provide',
      agencyLabel: 'What MDB Tours handles',
      durationLabel: 'Typical Stage Time',
      steps: [
        {
          step: '01',
          title: 'Office or WhatsApp Consultation',
          summary:
            'Discuss your target country, visa category, and current passport/profile either at our Baparipara, Khilkhet desk or via WhatsApp (01300861791).',
          applicantBrings: 'Passport details, destination country, profession, and rough travel timeframe.',
          agencyHandles: 'Honest feasibility check, estimated cost breakdown, and realistic embassy timeline.',
          duration: '15–30 minutes',
        },
        {
          step: '02',
          title: 'Document Verification & Checklist',
          summary:
            'We hand you a tailored checklist and inspect every paper—passport, NID, bank statement, trade license, or work permit—for errors before filing.',
          applicantBrings: 'Original supporting papers, photographs, bank statements, or employer offer copies.',
          agencyHandles: 'Line-by-line audit, attestation guidance, and identifying missing items early.',
          duration: '2–4 working days',
        },
        {
          step: '03',
          title: 'Application Filing & Submission',
          summary:
            'Our team completes embassy forms accurately, prepares cover letters and itineraries, books appointments, and organizes your submission pack.',
          applicantBrings: 'Final signature on verified forms and biometric attendance if required by embassy.',
          agencyHandles: 'Online/offline form completion, VFS/embassy booking, and indexed file assembly.',
          duration: '1–3 working days',
        },
        {
          step: '04',
          title: 'Visa Approval & Pre-Departure Briefing',
          summary:
            'Once the embassy returns your passport, we verify visa dates and entries with you and walk through airport, immigration, and travel essentials.',
          applicantBrings: 'Collection receipt for passport handover and travel date confirmation.',
          agencyHandles: 'Visa accuracy check, ticket & luggage guidance, and practical arrival briefing.',
          duration: 'Before flight date',
        },
      ],
      faqHeading: 'Common Questions from Applicants',
      faqSubheading: 'Direct answers about office visits, passport safety, and embassy timelines.',
      faqs: [
        {
          question: 'Do I have to visit the Khilkhet office in person, or can I start on WhatsApp?',
          answer:
            'You can start your initial consultation and checklist review on WhatsApp at 01300861791. For original passport submission and final form verification, we recommend visiting our Baparipara, Khilkhet office so you can sign and review your file directly.',
        },
        {
          question: 'Can MDB Tours guarantee visa approval?',
          answer:
            'No ethical travel agency can guarantee an embassy decision, because visa issuance is strictly the authority of the destination embassy or immigration office. What we guarantee is accurate documentation, honest eligibility advice, and properly filed paperwork without avoidable mistakes.',
        },
        {
          question: 'Are service fees and embassy fees explained before submission?',
          answer:
            'Yes. Before we begin processing any file, we outline government/embassy fees, appointment or medical charges where applicable, and our agency service fee clearly so there are no surprise requests later.',
        },
        {
          question: 'How safe is my passport during processing?',
          answer:
            'Your original passport is only requested when required for embassy or VFS submission. We provide a written receipt when receiving documents at our office and return passports directly to the applicant or authorized family member.',
        },
      ],
      ctaHeading: 'Ready to check your documents?',
      ctaSubtext: 'Call our Khilkhet desk or send your destination and visa type on WhatsApp for a clear checklist.',
      ctaPrimary: 'Contact Khilkhet Office',
      ctaSecondary: 'Inspect Document Checklists',
    },
    aboutPage: {
      kicker: 'About MDB Tours and Travels',
      heading: 'Over Three Decades of Grounded Visa & Travel Support in Dhaka',
      subheading:
        'Established in 1990 by Mohammad Jahurul Islam Chan, MDB Tours and Travels has served Bangladeshi workers, families, and business travelers with straightforward paperwork and direct office accountability.',
      historyHeading: 'Our History Since 1990',
      historyBody: [
        'MDB Tours and Travels began in 1990 with a straightforward commitment: help everyday travelers and overseas workers navigate complex passport and embassy paperwork without confusion or hidden intermediaries.',
        'Over the past 35+ years, visa rules, biometric appointments, and online portals have evolved significantly. Through every change, we have kept our operations rooted in face-to-face accountability at our Dhaka office in Baparipara, Khilkhet.',
        'Clients return to us and refer their relatives because they know our desk answers the phone, checks documents carefully before filing, and explains both opportunities and limitations plainly.',
      ],
      milestones: [
        {
          year: '1990',
          title: 'Founded in Dhaka',
          detail: 'Established by Mohammad Jahurul Islam Chan to provide direct travel ticketing and visa assistance.',
        },
        {
          year: '2000s',
          title: 'Overseas Employment Filing',
          detail: 'Expanded structured work permit checking, medical coordination, and Gulf/Asia employment documentation.',
        },
        {
          year: '2010s',
          title: 'Modern Tourist & Visit Processing',
          detail: 'Adapted to VFS biometric appointments, digital e-Visa portals, and thorough financial file audits.',
        },
        {
          year: 'Today',
          title: '35+ Years in Khilkhet, Dhaka',
          detail: 'Serving applicants nationwide via WhatsApp intake and in-person desk reviews in Baparipara, Khilkhet.',
        },
      ],
      proprietorHeading: 'Leadership & Personal Accountability',
      proprietorBio: [
        'As Founder and Proprietor of MDB Tours and Travels, Mohammad Jahurul Islam Chan (known to clients as Jahirul Islam Chan) has personally overseen visa and travel files for more than three decades.',
        'His working principle is simple: treat every applicant’s passport and hard-earned money with respect, never submit an incomplete file just to rush a fee, and remain accessible in person at the Khilkhet office before and after submission.',
      ],
      missionHeading: 'Operating Standards We Hold Ourselves To',
      missionSubheading: 'Clear rules that protect every applicant who walks into our office.',
      standards: [
        {
          number: '01',
          title: 'Zero Hidden Steps or Fees',
          detail:
            'Every embassy fee, supporting cost, and processing stage is explained in plain language before you hand over documents.',
        },
        {
          number: '02',
          title: 'Pre-Submission File Accuracy',
          detail:
            'We audit names, passport numbers, dates, and financial papers line by line before submitting anything to an embassy or VFS center.',
        },
        {
          number: '03',
          title: 'Direct Khilkhet Office Access',
          detail:
            'You deal with an established physical office in Baparipara, Khilkhet and direct phone lines—never anonymous online brokers.',
        },
      ],
      officeHeading: 'Visit Our Dhaka Office',
      officeSubtext:
        'Bring your passport and supporting papers for an in-person review during working hours, or call ahead to confirm document requirements.',
      visitOfficeCta: 'View Office Map & Contact Info',
    },
    contactPage: {
      kicker: 'Contact & Office Location',
      heading: 'Speak Directly with Our Khilkhet, Dhaka Desk',
      subheading:
        'Call either of our office numbers, visit us in Baparipara, Khilkhet, or send a structured inquiry directly to our WhatsApp desk.',
      phoneSectionTitle: 'Direct Phone Numbers',
      emailLabel: 'Official Email',
      addressLabel: 'Office Address',
      hoursLabel: 'Working Hours',
      directionsLink: 'Open in Google Maps',
      callNow: 'Call',
      whatsappChat: 'WhatsApp',
      mapTitle: 'MDB Tours and Travels — Baparipara, Khilkhet, Dhaka-1229',
    },
    footer: {
      aboutSummary:
        'Established in 1990 in Dhaka. Dedicated to honest work permit processing, tourist visa filing, and clear document verification from our Baparipara, Khilkhet office.',
      quickLinksTitle: 'Navigation',
      servicesTitle: 'Visa Services',
      contactTitle: 'Dhaka Office Contact',
      establishedNote: 'Serving travelers and overseas workers from Dhaka since 1990.',
      copyright: '© 1990–2026 MDB Tours and Travels. All rights reserved.',
      proprietorCredit: 'Proprietor: Mohammad Jahurul Islam Chan',
    },
    floatingWhatsapp: {
      label: 'WhatsApp Desk',
      defaultMessage:
        'Assalamu Alaikum MDB Tours and Travels, I would like to inquire about visa processing and required documents.',
    },
  },
  bn: {
    nav: {
      home: 'হোম',
      services: 'সেবাসমূহ',
      process: 'প্রক্রিয়া',
      about: 'আমাদের সম্পর্কে',
      contact: 'যোগাযোগ',
      whatsappInquiry: 'হোয়াটসঅ্যাপ তথ্য',
      openMenu: 'মেনু খুলুন',
      closeMenu: 'মেনু বন্ধ করুন',
    },
    hero: {
      kicker: 'বেপারীপাড়া, খিলক্ষেত, ঢাকা · প্রতিষ্ঠিত ১৯৯০',
      headline: '১৯৯০ সাল থেকে বিশ্বস্ত ওয়ার্ক পারমিট ও ট্যুরিস্ট ভিসা প্রসেসিং',
      subtext:
        'ঢাকার বেপারীপাড়া, খিলক্ষেত অফিস থেকে সরাসরি ভিসা ডকুমেন্টেশন, দূতাবাস ফাইলিং এবং ব্যক্তিগত ফাইল যাচাই সেবা। ফাইল জমা দেওয়ার আগেই প্রতিটি কাগজপত্র যাচাই করে আমরা সঠিক সময় ও প্রয়োজনীয় তথ্য জানিয়ে দিই।',
      primaryCta: 'ভিসা তথ্য জানুন',
      secondaryCta: 'কল করুন ০১৩০০৮৬১৭৯১',
      imageAlt: 'বিমানবন্দরের ডিপারচার লাউঞ্জে পাসপোর্ট, বোর্ডিং পাস এবং ভিসা ডকুমেন্ট ফোল্ডার',
      photoCaption: 'ঢাকা থেকে কর্মসংস্থান ও ভ্রমণ ভিসার জন্য গোছানো ডকুমেন্ট প্রস্তুতি।',
    },
    trustStrip: [
      {
        title: 'প্রতিষ্ঠিত ১৯৯০ (৩৫+ বছর)',
        sub: 'ঢাকায় দীর্ঘদিনের নিরবচ্ছিন্ন সেবা',
      },
      {
        title: 'খিলক্ষেত, ঢাকা অফিস',
        sub: 'বেপারীপাড়ায় সরাসরি অফিস সহায়তা',
      },
      {
        title: 'সরাসরি দূতাবাস নির্দেশনা',
        sub: 'দেশভেদে সঠিক ফাইলিং পদ্ধতি',
      },
      {
        title: 'নিবেদিত ফাইল সহায়তা',
        sub: 'যাচাই থেকে যাত্রা পর্যন্ত তদারকি',
      },
    ],
    homeServices: {
      kicker: 'বিদেশি কর্মসংস্থান ও ওয়ার্ক পারমিট সেবা',
      heading: '১৫টি দেশে বৈধ ওয়ার্ক পারমিট ভিসায় কাজের সুযোগ',
      subheading:
        'মধ্যপ্রাচ্য, এশিয়া ও আফ্রিকার ১৫টি দেশে বিভিন্ন সেক্টরে কর্মসংস্থান ও বৈধ ওয়ার্ক পারমিট প্রসেসিং — আর এল - ১১২৭, স্বজন ওভারসিজ-এর সমন্বয়ে।',
      checkRequirements: 'আবেদন ও বিস্তারিত',
      viewAllServices: 'সকল ১৫টি দেশ দেখুন',
    },
    proprietorNote: {
      kicker: 'প্রোপাইটরের বার্তা',
      heading: '১৯৯০ সাল থেকে স্বচ্ছ কাগজপত্র ও ব্যক্তিগত জবাবদিহিতা',
      badge: 'প্রোপাইটর — প্রতিষ্ঠিত ১৯৯০',
      paragraphs: [
        'যখন কোনো পরিবার বা প্রবাসী কর্মী আমাদের হাতে তাঁদের পাসপোর্ট তুলে দেন, তখন তাঁরা তাঁদের সময়, কষ্টার্জিত অর্থ এবং ভবিষ্যতের পরিকল্পনার ওপর আস্থা রাখেন। ১৯৯০ সালে এম ডি বি ট্যুরস অ্যান্ড ট্রাভেলস শুরু করার পর থেকে আমাদের নীতি একটাই—ফাইল নেওয়ার আগেই প্রতিটি আবেদনকারীকে বাস্তব তথ্য স্পষ্টভাবে বলা।',
        'আমরা কোনো মিথ্যা প্রতিশ্রুতি দিই না বা দালালের মাধ্যমে কাজ আড়াল করি না। আমাদের বেপারীপাড়া, খিলক্ষেত অফিসে সরাসরি বসে আপনি আপনার পাসপোর্টের মেয়াদ, ব্যাংক স্টেটমেন্ট, চাকরির অফার লেটার এবং দূতাবাসের শর্তগুলো ধাপে ধাপে মিলিয়ে নিতে পারবেন।',
        'বিদেশে কর্মসংস্থানের ওয়ার্ক পারমিট হোক বা পারিবারিক ভ্রমণ ভিসা—আপনার ফাইল কোন পর্যায়ে আছে এবং কে এর দায়িত্বে আছেন, তা আপনি সবসময় স্পষ্টভাবে জানবেন।',
      ],
      signatureName: 'মোহাম্মদ জহুরুল ইসলাম চান',
      signatureRole: 'প্রোপাইটর, এম ডি বি ট্যুরস অ্যান্ড ট্রাভেলস (প্রতিষ্ঠিত ১৯৯০)',
      readMoreLink: 'আমাদের প্রতিষ্ঠানের ইতিহাস পড়ুন',
    },
    inquiry: {
      kicker: 'সরাসরি অফিস কলব্যাক',
      heading: 'আপনার ভিসা তথ্য জানুন',
      subheading:
        'আপনার মোবাইল নম্বর, গন্তব্য দেশ এবং ভিসার ধরন লিখুন। আপনার তথ্য সরাসরি আমাদের অফিসের ইমেইলে পাঠানো হবে এবং হোয়াটসঅ্যাপের (০১৩০০৮৬১৭৯১) জন্য প্রস্তুত থাকবে।',
      officeHoursLabel: 'অফিস সময়',
      directPhonesLabel: 'সরাসরি ঢাকা অফিসের নম্বর',
      whatHappensTitle: 'ফর্ম পাঠানোর পর যা হবে',
      whatHappensSteps: [
        'আপনার তথ্য একটি সুন্দর শিরোনাম ও বিবরণসহ সরাসরি আমাদের অফিসের ইমেইলে পৌঁছে যাবে।',
        'আমাদের উপদেষ্টা আপনার গন্তব্য দেশ দেখে প্রয়োজনীয় মূল কাগজপত্র নিশ্চিত করবেন।',
        'চাইলে আপনি তাৎক্ষণিকভাবে আমাদের হোয়াটসঅ্যাপেও (০১৩০০৮৬১৭৯১) বার্তা পাঠাতে পারবেন।',
      ],
      form: {
        nameLabel: 'পূর্ণ নাম',
        namePlaceholder: 'পাসপোর্ট অনুযায়ী আপনার পূর্ণ নাম লিখুন',
        phoneLabel: 'বাংলাদেশি মোবাইল নম্বর',
        phonePlaceholder: '017XXXXXXXX',
        phoneHelper: '০১ দিয়ে শুরু ১১ সংখ্যার মোবাইল নম্বর (যেমন: ০১৩০০৮৬১৭৯১)',
        phoneError: '০১৩ থেকে ০১৯ দিয়ে শুরু সঠিক ১১ সংখ্যার বাংলাদেশি মোবাইল নম্বর দিন।',
        countryLabel: 'গন্তব্য দেশ',
        countryPlaceholder: 'গন্তব্য দেশ নির্বাচন করুন',
        visaTypeLabel: 'ভিসার ধরন',
        visaTypePlaceholder: 'ভিসার ধরন নির্বাচন করুন',
        notesLabel: 'সংক্ষিপ্ত তথ্য / বিবরণ (ঐচ্ছিক)',
        notesPlaceholder: 'পাসপোর্টের অবস্থা, সম্ভাব্য ভ্রমণের মাস বা বর্তমান পেশা',
        submitBtn: 'তথ্য পাঠান',
        sendingBtn: 'পাঠানো হচ্ছে...',
        readyTitle: 'আপনার আবেদন অফিসে পাঠানো হয়েছে',
        readyDesc:
          'আপনার সাজানো আবেদনটি সরাসরি আমাদের অফিসের ইমেইলে পাঠানো হয়েছে। চাইলে নিচে হোয়াটসঅ্যাপেও যোগাযোগ করতে পারেন বা সারাংশ কপি করতে পারেন।',
        emailActivationTitle: 'ইমেইল নিশ্চিতকরণ বার্তা পাঠানো হয়েছে',
        emailActivationDesc:
          'স্বয়ংক্রিয় ইমেইল চালু করতে আমাদের অফিসের ইনবক্সে একটি একবারের নিশ্চিতকরণ লিঙ্ক পাঠানো হয়েছে। নিচে আপনার ইমেইল অ্যাপ বা হোয়াটসঅ্যাপের মাধ্যমেও পাঠাতে পারেন।',
        emailFallbackTitle: 'আবেদনটি প্রস্তুত হয়েছে',
        emailFallbackDesc:
          'এই মুহূর্তে স্বয়ংক্রিয় ইমেইল পাঠানো যায়নি। অনুগ্রহ করে নিচের "ইমেইল অ্যাপে পাঠান" বা "হোয়াটসঅ্যাপ খুলুন" বাটনে ক্লিক করে আপনার আবেদনটি পাঠিয়ে দিন।',
        subjectLabel: 'ইমেইল শিরোনাম (Subject)',
        descriptionLabel: 'ইমেইল বিবরণ ও তথ্য',
        openEmailBtn: 'ইমেইল অ্যাপে পাঠান',
        openWhatsappBtn: 'হোয়াটসঅ্যাপ খুলুন (০১৩০০৮৬১৭৯১)',
        copyMsgBtn: 'সারাংশ কপি করুন',
        copiedMsgBtn: 'কপি হয়েছে',
        resetBtn: 'নতুন আবেদন পাঠান',
      },
      countries: [
        'সৌদি আরব (Saudi Arabia)',
        'ব্রুনাই (Brunei)',
        'মালদ্বীপ (Maldives)',
        'মঙ্গোলিয়া (Mongolia)',
        'আলজেরিয়া (Algeria)',
        'ভিয়েতনাম (Vietnam)',
        'সংযুক্ত আরব আমিরাত (UAE)',
        'কাতার (Qatar)',
        'কুয়েত (Kuwait)',
        'ওমান (Oman)',
        'জর্ডান (Jordan)',
        'মালয়েশিয়া (Malaysia)',
        'সিঙ্গাপুর (Singapore)',
        'থাইল্যান্ড (Thailand)',
        'কম্বোডিয়া (Cambodia)',
        'অন্যান্য দেশ',
      ],
      visaTypes: [
        'ওয়ার্ক পারমিট / কর্মসংস্থান ভিসা',
        'ট্যুরিস্ট ও ভ্রমণ ভিসা',
        'ফ্যামিলি / ভিজিট ভিসা',
        'ডকুমেন্ট যাচাই ও ফাইলিং',
        'পরামর্শ ও ইন্টারভিউ প্রস্তুতি',
      ],
    },
    servicesPage: {
      kicker: 'বৈদেশিক কর্মসংস্থান সেবাসমূহ · আর এল - ১১২৭',
      heading: '১৫টি দেশে বৈধ ওয়ার্ক পারমিট ভিসার সুযোগ',
      subheading:
        'আপনার পছন্দের দেশ নির্বাচন করে সরাসরি আমাদের অফিসে আবেদন বা তথ্য জানুন এবং প্রয়োজনীয় কাগজপত্রের চেকলিস্ট দেখুন। সকল ওয়ার্ক পারমিট প্রসেসিং আর এল - ১১২৭, স্বজন ওভারসিজ-এর সমন্বয়ে পরিচালিত হয়।',
      checklistHeading: 'প্রয়োজনীয় কাগজপত্রের চেকলিস্ট',
      checklistHint: 'যে কাগজগুলো আপনার কাছে প্রস্তুত আছে টিক দিন',
      readyCountSuffix: 'টি কাগজ প্রস্তুত',
      stepsHeading: 'প্রসেসিংয়ের ধাপসমূহ',
      timelineLabel: 'সাধারণ ফাইল প্রস্তুতি ও সময়কাল',
      sendChecklistBtn: 'আমার চেকলিস্ট হোয়াটসঅ্যাপে পাঠান',
      sendChecklistEmailBtn: 'ইমেইলে চেকলিস্ট পাঠান',
      emailChecklistHeading: 'আপনার ডকুমেন্ট চেকলিস্ট আমাদের অফিসে ইমেইল করুন',
      emailChecklistSubheading:
        'আপনার নাম, মোবাইল ও দেশ লিখুন—আপনার টিক দেওয়া ও বাকি কাগজগুলোর তালিকা সাজানো ইমেইল আকারে পাঠানো হবে।',
      tabs: [
        {
          id: 'work',
          number: '০১',
          shortTitle: 'ওয়ার্ক পারমিট',
          title: 'ওয়ার্ক পারমিট ও কর্মসংস্থান ভিসা',
          summary:
            'দক্ষ ও সাধারণ কর্মীদের জন্য সম্পূর্ণ ফাইল প্রস্তুতি, নিয়োগকর্তার কাগজপত্র যাচাই, মেডিকেল ও পুলিশ ক্লিয়ারেন্স নির্দেশনা এবং দূতাবাস স্ট্যাম্পিং সহায়তা।',
          timeline: 'দেশ ও নিয়োগকর্তার পারমিট অনুযায়ী ভিন্ন হয় (আগেই জানানো হয়)',
          scopeNote: 'মধ্যপ্রাচ্য (সৌদি আরব, আমিরাত, কাতার, ওমান), দক্ষিণ-পূর্ব এশিয়া এবং ইউরোপীয় ওয়ার্ক পারমিট।',
          documents: [
            {
              id: 'wp-passport',
              name: 'বৈধ পাসপোর্ট (এমআরপি বা ই-পাসপোর্ট)',
              detail: 'কমপক্ষে ৬–১২ মাস মেয়াদ এবং পাশাপাশি দুটি ফাঁকা পাতা থাকতে হবে।',
            },
            {
              id: 'wp-nid',
              name: 'জাতীয় পরিচয়পত্র (এনআইডি) বা জন্ম নিবন্ধন',
              detail: 'পাসপোর্টের নাম ও জন্ম তারিখের সাথে হুবহু মিল থাকা স্পষ্ট কপি।',
            },
            {
              id: 'wp-photos',
              name: 'সাম্প্রতিক স্টুডিও ছবি',
              detail: 'সাদা ব্যাকগ্রাউন্ডে পাসপোর্ট সাইজের ম্যাট প্রিন্ট ছবি।',
            },
            {
              id: 'wp-experience',
              name: 'অভিজ্ঞতা ও ট্রেড সার্টিফিকেট',
              detail: 'হালনাগাদ সিভি, কাজের অভিজ্ঞতার সনদ বা ট্রেড টেস্ট সার্টিফিকেট।',
            },
            {
              id: 'wp-police-medical',
              name: 'পুলিশ ক্লিয়ারেন্স ও মেডিকেল নির্দেশনা',
              detail: 'বৈধ পুলিশ ক্লিয়ারেন্স এবং দেশ অনুযায়ী অনুমোদিত মেডিকেল ফিটনেস পরীক্ষা।',
            },
            {
              id: 'wp-offer',
              name: 'নিয়োগপত্র / ওয়ার্ক পারমিট কপি',
              detail: 'জমা দেওয়ার আগে যাচাইয়ের জন্য চাকরির চুক্তিপত্র বা ভিসা স্লিপ।',
            },
          ],
          steps: [
            'পাসপোর্টের তথ্য এবং ওয়ার্ক পারমিট বা ভিসা স্লিপের প্রাথমিক যাচাই।',
            'দূতাবাসের নিয়ম অনুযায়ী অনুবাদ, নোটারি ও সত্যায়ন সহায়তা।',
            'মেডিকেল পরীক্ষা, পুলিশ ক্লিয়ারেন্স যাচাই এবং দূতাবাসে আবেদন দাখিল।',
            'ভিসা স্ট্যাম্পিং যাচাই, বিএমইটি/বহির্গমন কাগজপত্র পরীক্ষা এবং যাত্রা-পূর্ব ব্রিফিং।',
          ],
        },
        {
          id: 'tourist',
          number: '০২',
          shortTitle: 'ট্যুরিস্ট ভিসা',
          title: 'ট্যুরিস্ট ও ভ্রমণ ভিসা',
          summary:
            'ভ্রমণ ও পারিবারিক ভিজিট ভিসার জন্য আবেদন ফর্ম পূরণ, কভার লেটার, হোটেল ও ফ্লাইট আইটিনারি এবং ব্যাংক ডকুমেন্ট গুছিয়ে প্রস্তুত করা।',
          timeline: 'দূতাবাসের অ্যাপয়েন্টমেন্ট ও যাচাই অনুযায়ী ৭–২১ কার্যদিবস',
          scopeNote: 'থাইল্যান্ড, মালয়েশিয়া, সিঙ্গাপুর, আমিরাত, ভারত, যুক্তরাজ্য ও শেনজেন ভ্রমণ।',
          documents: [
            {
              id: 'tv-passport',
              name: 'বৈধ পাসপোর্ট ও পুরনো পাসপোর্ট',
              detail: 'ফেরার তারিখ থেকে কমপক্ষে ৬ মাস মেয়াদ এবং পূর্ববর্তী ভ্রমণের পুরনো পাসপোর্ট।',
            },
            {
              id: 'tv-bank',
              name: 'ব্যাংক স্টেটমেন্ট ও সলভেন্সি সার্টিফিকেট',
              detail: 'ব্যাংকের সিল ও স্বাক্ষরসহ শেষ ৬ মাসের মূল স্টেটমেন্ট ও সলভেন্সি পত্র।',
            },
            {
              id: 'tv-profession',
              name: 'এনওসি / ট্রেড লাইসেন্স / স্টুডেন্ট আইডি',
              detail: 'চাকরিজীবীদের জন্য এনওসি ও বেতন স্লিপ, ব্যবসায়ীদের জন্য হালনাগাদ ট্রেড লাইসেন্স।',
            },
            {
              id: 'tv-nid',
              name: 'এনআইডি ও পারিবারিক প্রমাণপত্র',
              detail: 'এনআইডি কপি, স্বামী-স্ত্রীর ক্ষেত্রে নিকাহনামা এবং সন্তানদের জন্ম নিবন্ধন।',
            },
            {
              id: 'tv-photos',
              name: 'দূতাবাস নির্ধারিত ছবি',
              detail: 'গত ৩ মাসের মধ্যে তোলা সাদা ব্যাকগ্রাউন্ডের সাম্প্রতিক ছবি।',
            },
            {
              id: 'tv-itinerary',
              name: 'ভ্রমণ পরিকল্পনা ও হোটেল বুকিং',
              detail: 'আমাদের অফিস থেকে প্রস্তুতকৃত দিনভিত্তিক ভ্রমণ সূচি, হোটেল ও ফ্লাইট আইটিনারি।',
            },
          ],
          steps: [
            'ভ্রমণের ইতিহাস, পেশা ও আর্থিক কাগজপত্র দেখে যোগ্যতা মূল্যায়ন।',
            'কভার লেটার, দূতাবাস ফর্ম এবং সামঞ্জস্যপূর্ণ হোটেল/ফ্লাইট আইটিনারি তৈরি।',
            'ভিএফএস / দূতাবাস / ই-ভিসা অ্যাপয়েন্টমেন্ট বুকিং এবং পূর্ণাঙ্গ ফাইল বাঁধাই।',
            'জমা দেওয়ার পর ফলোআপ, পাসপোর্ট সংগ্রহের আপডেট এবং ভ্রমণ নির্দেশনা।',
          ],
        },
        {
          id: 'documentation',
          number: '০৩',
          shortTitle: 'ডকুমেন্ট ফাইলিং',
          title: 'ডকুমেন্ট যাচাই ও ফাইলিং',
          summary:
            'অপ্রয়োজনীয় ভিসা প্রত্যাখ্যান এড়াতে ফর্ম, নামের বানান, ব্যাংক স্টেটমেন্ট এবং সহায়ক কাগজপত্র জমা দেওয়ার আগে পুঙ্খানুপুঙ্খভাবে পরীক্ষা করা।',
          timeline: 'ফাইল যাচাই ও প্রস্তুতির জন্য ২–৫ কার্যদিবস',
          scopeNote: 'যাঁদের কাছে আমন্ত্রণপত্র বা পারমিট রয়েছে এবং নির্ভুল ফাইলিং চান।',
          documents: [
            {
              id: 'df-passport',
              name: 'মূল পাসপোর্ট ও বায়ো-পেজ স্ক্যান',
              detail: 'এনআইডি, সনদ ও ব্যাংক কাগজের সাথে নামের বানান মিলিয়ে দেখা হয়।',
            },
            {
              id: 'df-nid',
              name: 'এনআইডি, টিআইএন ও নাগরিক সনদ',
              detail: 'সঠিক ইংরেজি বানান ও নোটারি/মন্ত্রণালয় সত্যায়নের প্রয়োজন যাচাই।',
            },
            {
              id: 'df-bank',
              name: 'আর্থিক ও আয়কর কাগজপত্র',
              detail: '৬ মাসের ব্যাংক লেনদেনে অসামঞ্জস্য আছে কি না তা যাচাই।',
            },
            {
              id: 'df-invitation',
              name: 'আমন্ত্রণপত্র / স্পনসর কাগজপত্র (প্রযোজ্য ক্ষেত্রে)',
              detail: 'আমন্ত্রণকারীর পাসপোর্ট, রেসিডেন্সি ও চিঠি দূতাবাসের নিয়ম অনুযায়ী পরীক্ষা।',
            },
            {
              id: 'df-forms',
              name: 'দূতাবাস আবেদন ফর্ম',
              detail: 'তারিখ ও তথ্যে কোনো গরমিল ছাড়া নির্ভুল অনলাইন ও পিডিএফ ফর্ম পূরণ।',
            },
          ],
          steps: [
            'পাসপোর্ট, এনআইডি, ব্যাংক স্টেটমেন্ট ও চাকরির কাগজ পাশাপাশি মিলিয়ে যাচাই।',
            'বানানের ভুল, অসম্পূর্ণ সিল বা দুর্বল ব্যাখ্যা সংশোধন।',
            'অনলাইন ফর্ম নির্ভুলভাবে পূরণ এবং ভিসা অফিসারের জন্য ধারাবাহিক ফাইল সাজানো।',
            'জমা দেওয়ার আগে খিলক্ষেত অফিসে আবেদনকারীর চূড়ান্ত স্বাক্ষর ও অনুমোদন।',
          ],
        },
        {
          id: 'consultation',
          number: '০৪',
          shortTitle: 'পরামর্শ ও প্রস্তুতি',
          title: 'পরামর্শ ও ইন্টারভিউ প্রস্তুতি',
          summary:
            'ভিসা যোগ্যতা যাচাই, বাস্তব সময়সীমা নির্ধারণ এবং দূতাবাস ইন্টারভিউয়ে শান্ত ও সঠিক উত্তর দেওয়ার জন্য ব্যক্তিগত পরামর্শ।',
          timeline: 'একই দিনে হোয়াটসঅ্যাপ পর্যালোচনা বা খিলক্ষেত অফিসে নির্ধারিত সাক্ষাৎ',
          scopeNote: 'প্রথমবার বিদেশ যাত্রা, পূর্ববর্তী রিফিউজাল বা ইন্টারভিউ আবেদনকারীদের জন্য উপযোগী।',
          documents: [
            {
              id: 'cp-passport',
              name: 'পাসপোর্ট ও পূর্ববর্তী রিফিউজাল চিঠি (যদি থাকে)',
              detail: 'আগের কোনো রিফিউজাল থাকলে ভিসা অফিসারের মন্তব্য দেখে সমাধান পরিকল্পনা করা হয়।',
            },
            {
              id: 'cp-profile',
              name: 'চাকরি বা ব্যবসার বিবরণ',
              detail: 'বর্তমান চাকরির চিঠি, ট্রেড লাইসেন্স বা শিক্ষাপ্রতিষ্ঠানের প্রমাণপত্র।',
            },
            {
              id: 'cp-financial',
              name: 'আর্থিক অবস্থার সারসংক্ষেপ',
              detail: 'ব্যাংক ব্যালেন্স ও আয়ের উৎস অনুযায়ী উপযুক্ত দেশ নির্ধারণ।',
            },
            {
              id: 'cp-plan',
              name: 'সম্ভাব্য ভ্রমণের তারিখ ও উদ্দেশ্য',
              detail: 'ভ্রমণ সময়সূচি বা বিদেশের চাকরির অফারের বিস্তারিত।',
            },
          ],
          steps: [
            'আপনার বর্তমান প্রোফাইলের শক্তিশালী দিক ও ঝুঁকিগুলো স্পষ্টভাবে পর্যালোচনা।',
            'দূতাবাস ফি খরচ করার আগেই প্রয়োজনীয় কাগজপত্রের লিখিত তালিকা প্রদান।',
            'ভ্রমণের উদ্দেশ্য, দেশে ফেরার কারণ এবং খরচের উৎস নিয়ে মক ইন্টারভিউ অনুশীলন।',
            'অ্যাপয়েন্টমেন্ট তারিখের আগে চূড়ান্ত ফাইল পুনঃপরীক্ষা।',
          ],
        },
      ],
    },
    processPage: {
      kicker: 'আমাদের কাজের পদ্ধতি',
      heading: 'প্রথম যোগাযোগ থেকে যাত্রা পর্যন্ত ৪টি স্বচ্ছ ধাপ',
      subheading:
        'প্রতিটি ফাইল নির্দিষ্ট নিয়মে পরিচালিত হয়। কোন ধাপে আপনাকে কী দিতে হবে এবং আমাদের অফিস কী করবে তা শুরু থেকেই স্পষ্ট থাকে।',
      applicantLabel: 'আপনি যা প্রদান করবেন',
      agencyLabel: 'এম ডি বি ট্যুরস যা করবে',
      durationLabel: 'সাধারণ সময়',
      steps: [
        {
          step: '০১',
          title: 'অফিস বা হোয়াটসঅ্যাপ পরামর্শ',
          summary:
            'বেপারীপাড়া, খিলক্ষেত অফিসে এসে অথবা হোয়াটসঅ্যাপে (০১৩০০৮৬১৭৯১) আপনার গন্তব্য দেশ ও ভিসার ধরন নিয়ে কথা বলুন।',
          applicantBrings: 'পাসপোর্টের তথ্য, গন্তব্য দেশ, পেশা এবং সম্ভাব্য ভ্রমণের সময়।',
          agencyHandles: 'বাস্তব যোগ্যতা যাচাই, সম্ভাব্য খরচের ধারণা এবং দূতাবাসের সময়সীমা ব্যাখ্যা।',
          duration: '১৫–৩০ মিনিট',
        },
        {
          step: '০২',
          title: 'ডকুমেন্ট যাচাই ও চেকলিস্ট',
          summary:
            'আমরা আপনাকে সুনির্দিষ্ট তালিকা দিই এবং জমা দেওয়ার আগে পাসপোর্ট, এনআইডি, ব্যাংক স্টেটমেন্ট বা ওয়ার্ক পারমিট পরীক্ষা করি।',
          applicantBrings: 'মূল সহায়ক কাগজপত্র, ছবি, ব্যাংক স্টেটমেন্ট বা নিয়োগপত্রের কপি।',
          agencyHandles: 'লাইন বাই লাইন অডিট, সত্যায়ন নির্দেশনা এবং ত্রুটি চিহ্নিতকরণ।',
          duration: '২–৪ কার্যদিবস',
        },
        {
          step: '০৩',
          title: 'আবেদন ফাইলিং ও জমাদান',
          summary:
            'আমাদের টিম নির্ভুলভাবে দূতাবাস ফর্ম পূরণ করে, কভার লেটার ও আইটিনারি তৈরি করে এবং অ্যাপয়েন্টমেন্ট বুক করে ফাইল প্রস্তুত করে।',
          applicantBrings: 'যাচাইকৃত ফর্মে চূড়ান্ত স্বাক্ষর এবং প্রয়োজনে বায়োমেট্রিক উপস্থিতি।',
          agencyHandles: 'অনলাইন/অফলাইন ফর্ম পূরণ, ভিএফএস/দূতাবাস বুকিং এবং গোছানো ফাইল।',
          duration: '১–৩ কার্যদিবস',
        },
        {
          step: '০৪',
          title: 'ভিসা অনুমোদন ও যাত্রা-পূর্ব ব্রিফিং',
          summary:
            'দূতাবাস থেকে পাসপোর্ট ফেরত এলে আমরা ভিসার তারিখ ও তথ্য মিলিয়ে নিই এবং বিমানবন্দর ও ইমিগ্রেশন বিষয়ে প্রয়োজনীয় নির্দেশনা দিই।',
          applicantBrings: 'পাসপোর্ট গ্রহণের রসিদ এবং ভ্রমণের তারিখ নিশ্চিতকরণ।',
          agencyHandles: 'ভিসার তথ্য যাচাই, টিকিট ও লাগেজ নির্দেশনা এবং গন্তব্যে পৌঁছানোর পরামর্শ।',
          duration: 'ফ্লাইটের আগে',
        },
      ],
      faqHeading: 'আবেদনকারীদের সাধারণ প্রশ্ন',
      faqSubheading: 'অফিস ভিজিট, পাসপোর্টের নিরাপত্তা ও সময়সীমা নিয়ে স্পষ্ট উত্তর।',
      faqs: [
        {
          question: 'শুরুতেই কি খিলক্ষেত অফিসে আসতে হবে, নাকি হোয়াটসঅ্যাপে শুরু করা যাবে?',
          answer:
            'প্রাথমিক পরামর্শ ও কাগজপত্রের তালিকা জানার জন্য আপনি ০১৩০০৮৬১৭৯১ নম্বরে হোয়াটসঅ্যাপেই শুরু করতে পারেন। মূল পাসপোর্ট জমা ও চূড়ান্ত ফর্ম স্বাক্ষরের জন্য বেপারীপাড়া, খিলক্ষেত অফিসে সরাসরি আসা উত্তম।',
        },
        {
          question: 'এম ডি বি ট্যুরস কি ভিসা পাওয়ার শতভাগ গ্যারান্টি দেয়?',
          answer:
            'কোনো সৎ ট্রাভেল এজেন্সি দূতাবাসের সিদ্ধান্তের গ্যারান্টি দিতে পারে না, কারণ ভিসা অনুমোদনের ক্ষমতা একমাত্র সংশ্লিষ্ট দূতাবাসের। আমরা গ্যারান্টি দিই নির্ভুল ডকুমেন্ট যাচাই, সৎ পরামর্শ এবং ত্রুটিমুক্ত ফাইল জমা দেওয়ার।',
        },
        {
          question: 'সার্ভিস চার্জ ও দূতাবাস ফি কি আগেই জানানো হয়?',
          answer:
            'হ্যাঁ। কোনো ফাইল শুরু করার আগেই দূতাবাস ফি, প্রযোজ্য ক্ষেত্রে মেডিকেল বা অ্যাপয়েন্টমেন্ট খরচ এবং আমাদের সার্ভিস ফি স্পষ্টভাবে জানিয়ে দেওয়া হয়।',
        },
        {
          question: 'প্রসেসিং চলাকালীন আমার পাসপোর্ট কতটা নিরাপদ?',
          answer:
            'কেবল দূতাবাস বা ভিএফএস-এ জমা দেওয়ার প্রয়োজন হলেই মূল পাসপোর্ট নেওয়া হয়। অফিস থেকে কাগজপত্র গ্রহণের সময় লিখিত রসিদ দেওয়া হয় এবং সরাসরি আবেদনকারী বা অনুমোদিত পরিবারের সদস্যের হাতে পাসপোর্ট ফেরত দেওয়া হয়।',
        },
      ],
      ctaHeading: 'আপনার কাগজপত্র যাচাই করতে প্রস্তুত?',
      ctaSubtext: 'সঠিক চেকলিস্টের জন্য আমাদের খিলক্ষেত অফিসে কল করুন অথবা হোয়াটসঅ্যাপে বার্তা পাঠান।',
      ctaPrimary: 'খিলক্ষেত অফিসে যোগাযোগ করুন',
      ctaSecondary: 'ডকুমেন্ট চেকলিস্ট দেখুন',
    },
    aboutPage: {
      kicker: 'এম ডি বি ট্যুরস অ্যান্ড ট্রাভেলস সম্পর্কে',
      heading: 'ঢাকায় তিন দশকের বেশি সময় ধরে বিশ্বস্ত ভিসা ও ট্রাভেল সেবা',
      subheading:
        '১৯৯০ সালে মোহাম্মদ জহুরুল ইসলাম চান কর্তৃক প্রতিষ্ঠিত এম ডি বি ট্যুরস অ্যান্ড ট্রাভেলস সততা ও সরাসরি অফিস জবাবদিহিতার সাথে বাংলাদেশি কর্মী ও ভ্রমণকারীদের সেবা দিয়ে আসছে।',
      historyHeading: '১৯৯০ সাল থেকে আমাদের পথচলা',
      historyBody: [
        'সাধারণ ভ্রমণকারী ও বিদেশগামী কর্মীদের যাতে জটিল পাসপোর্ট ও দূতাবাস কাগজপত্র নিয়ে বিভ্রান্তি বা দালালের শিকার হতে না হয়—এই লক্ষ্য নিয়েই ১৯৯০ সালে এম ডি বি ট্যুরস অ্যান্ড ট্রাভেলসের যাত্রা শুরু হয়।',
        'গত ৩৫ বছরের বেশি সময়ে ভিসা নিয়ম, বায়োমেট্রিক অ্যাপয়েন্টমেন্ট এবং অনলাইন পোর্টাল অনেক বদলেছে। প্রতিটি পরিবর্তনের সাথে আমরা ঢাকার বেপারীপাড়া, খিলক্ষেত অফিসে সরাসরি সেবার মান ধরে রেখেছি।',
        'গ্রাহকেরা আমাদের কাছে বারবার ফিরে আসেন এবং আত্মীয়স্বজনকে পাঠান, কারণ তাঁরা জানেন আমাদের অফিস ফোনে সাড়া দেয়, জমা দেওয়ার আগে কাগজপত্র মনোযোগ দিয়ে দেখে এবং বাস্তব কথা স্পষ্টভাবে বলে।',
      ],
      milestones: [
        {
          year: '১৯৯০',
          title: 'ঢাকায় প্রতিষ্ঠা',
          detail: 'মোহাম্মদ জহুরুল ইসলাম চানের উদ্যোগে সরাসরি ট্রাভেল ও ভিসা সহায়তা কেন্দ্রের সূচনা।',
        },
        {
          year: '২০০০-এর দশক',
          title: 'বিদেশে কর্মসংস্থান ফাইলিং',
          detail: 'মধ্যপ্রাচ্য ও এশিয়ার ওয়ার্ক পারমিট যাচাই, মেডিকেল সমন্বয় ও কর্মসংস্থান ডকুমেন্টেশন সম্প্রসারণ।',
        },
        {
          year: '২০১০-এর দশক',
          title: 'আধুনিক ট্যুরিস্ট ও ভিজিট ভিসা',
          detail: 'ভিএফএস বায়োমেট্রিক, ই-ভিসা পোর্টাল ও আর্থিক ডকুমেন্ট যাচাই ব্যবস্থায় আধুনিকায়ন।',
        },
        {
          year: 'বর্তমান',
          title: 'খিলক্ষেত, ঢাকায় ৩৫+ বছর',
          detail: 'বেপারীপাড়া, খিলক্ষেত অফিস ও হোয়াটসঅ্যাপের মাধ্যমে সারাদেশের আবেদনকারীদের সেবা।',
        },
      ],
      proprietorHeading: 'নেতৃত্ব ও ব্যক্তিগত জবাবদিহিতা',
      proprietorBio: [
        'এম ডি বি ট্যুরস অ্যান্ড ট্রাভেলসের প্রতিষ্ঠাতা ও প্রোপাইটর মোহাম্মদ জহুরুল ইসলাম চান (যিনি গ্রাহকদের কাছে জহিরুল ইসলাম চান নামে পরিচিত) তিন দশকের বেশি সময় ধরে ব্যক্তিগতভাবে ভিসা ও ট্রাভেল ফাইল তদারকি করছেন।',
        'তাঁর কাজের মূলনীতি স্পষ্ট: প্রতিটি আবেদনকারীর পাসপোর্ট ও কষ্টার্জিত অর্থকে সম্মান করা, তাড়াহুড়ো করে অসম্পূর্ণ ফাইল জমা না দেওয়া এবং খিলক্ষেত অফিসে সরাসরি গ্রাহকদের পাশে থাকা।',
      ],
      missionHeading: 'আমাদের কাজের তিনটি মূল মানদণ্ড',
      missionSubheading: 'প্রতিটি আবেদনকারীর স্বার্থ রক্ষায় আমাদের সুস্পষ্ট অঙ্গীকার।',
      standards: [
        {
          number: '০১',
          title: 'কোনো গোপন ধাপ বা ফি নেই',
          detail: 'কাগজপত্র জমা নেওয়ার আগেই দূতাবাস ফি, আনুষঙ্গিক খরচ এবং প্রতিটি ধাপ সহজ ভাষায় বুঝিয়ে বলা হয়।',
        },
        {
          number: '০২',
          title: 'জমা দেওয়ার আগে নির্ভুল যাচাই',
          detail: 'দূতাবাস বা ভিএফএস-এ ফাইল পাঠানোর আগে নাম, পাসপোর্ট নম্বর, তারিখ ও ব্যাংক বিবরণী মিলিয়ে দেখা হয়।',
        },
        {
          number: '০৩',
          title: 'সরাসরি খিলক্ষেত অফিসে যোগাযোগ',
          detail: 'কোনো অজ্ঞাত অনলাইন এজেন্ট নয়—বেপারীপাড়া, খিলক্ষেতের স্থায়ী অফিসে সরাসরি কথা বলার সুযোগ।',
        },
      ],
      officeHeading: 'আমাদের ঢাকা অফিসে আসুন',
      officeSubtext:
        'অফিস চলাকালীন সময়ে আপনার পাসপোর্ট ও কাগজপত্র নিয়ে সরাসরি দেখা করুন অথবা আসার আগে ফোনে জেনে নিন।',
      visitOfficeCta: 'অফিস ম্যাপ ও যোগাযোগ দেখুন',
    },
    contactPage: {
      kicker: 'যোগাযোগ ও অফিসের ঠিকানা',
      heading: 'আমাদের খিলক্ষেত, ঢাকা অফিসের সাথে সরাসরি কথা বলুন',
      subheading:
        'আমাদের অফিসের যেকোনো নম্বরে কল করুন, বেপারীপাড়া, খিলক্ষেত অফিসে আসুন অথবা হোয়াটসঅ্যাপ ডেস্কে সরাসরি বার্তা পাঠান।',
      phoneSectionTitle: 'সরাসরি ফোন নম্বরসমূহ',
      emailLabel: 'অফিসিয়াল ইমেইল',
      addressLabel: 'অফিসের ঠিকানা',
      hoursLabel: 'অফিস সময়',
      directionsLink: 'গুগল ম্যাপে দেখুন',
      callNow: 'কল করুন',
      whatsappChat: 'হোয়াটসঅ্যাপ',
      mapTitle: 'এম ডি বি ট্যুরস অ্যান্ড ট্রাভেলস — বেপারীপাড়া, খিলক্ষেত, ঢাকা-১২২৯',
    },
    footer: {
      aboutSummary:
        '১৯৯০ সালে ঢাকায় প্রতিষ্ঠিত। বেপারীপাড়া, খিলক্ষেত অফিস থেকে স্বচ্ছ ওয়ার্ক পারমিট প্রসেসিং, ট্যুরিস্ট ভিসা ফাইলিং ও ডকুমেন্ট যাচাই সেবা।',
      quickLinksTitle: 'নেভিগেশন',
      servicesTitle: 'ভিসা সেবাসমূহ',
      contactTitle: 'ঢাকা অফিস যোগাযোগ',
      establishedNote: '১৯৯০ সাল থেকে ঢাকা থেকে প্রবাসী কর্মী ও ভ্রমণকারীদের সেবায় নিয়োজিত।',
      copyright: '© ১৯৯০–২০২৬ এম ডি বি ট্যুরস অ্যান্ড ট্রাভেলস। সর্বস্বত্ব সংরক্ষিত।',
      proprietorCredit: 'প্রোপাইটর: মোহাম্মদ জহুরুল ইসলাম চান',
    },
    floatingWhatsapp: {
      label: 'হোয়াটসঅ্যাপ ডেস্ক',
      defaultMessage:
        'আসসালামু আলাইকুম এম ডি বি ট্যুরস অ্যান্ড ট্রাভেলস, আমি ভিসা প্রসেসিং এবং প্রয়োজনীয় কাগজপত্র সম্পর্কে জানতে চাই।',
    },
  },
};
