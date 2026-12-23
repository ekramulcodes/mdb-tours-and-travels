export type CountryRegion = 'middle-east' | 'south-southeast-asia' | 'east-asia-africa';

export interface WorkCountryService {
  id: string;
  number: string;
  region: CountryRegion;
  nameEn: string;
  nameBn: string;
  inquiryValueEn: string;
  inquiryValueBn: string;
  descriptionEn: string;
  descriptionBn: string;
  sectorsEn: string;
  sectorsBn: string;
}

export const REGION_LABELS: Record<'all' | CountryRegion, { en: string; bn: string }> = {
  all: { en: 'All Countries', bn: 'সকল দেশ' },
  'middle-east': { en: 'Middle East', bn: 'মধ্যপ্রাচ্য' },
  'south-southeast-asia': { en: 'South & Southeast Asia', bn: 'দক্ষিণ ও দক্ষিণ-পূর্ব এশিয়া' },
  'east-asia-africa': { en: 'East Asia & Africa', bn: 'পূর্ব এশিয়া ও আফ্রিকা' },
};

export const WORK_COUNTRIES: WorkCountryService[] = [
  {
    id: 'saudi-arabia',
    number: '01',
    region: 'middle-east',
    nameEn: 'Saudi Arabia',
    nameBn: 'সৌদি আরব (Saudi Arabia)',
    inquiryValueEn: 'Saudi Arabia',
    inquiryValueBn: 'সৌদি আরব (Saudi Arabia)',
    descriptionEn:
      'Legal work permit employment opportunities with competitive salaries across reputable companies in construction, factory, hotel, and technical sectors.',
    descriptionBn:
      'সৌদি আরবের বিভিন্ন স্বনামধন্য প্রতিষ্ঠানে কনস্ট্রাকশন, ফ্যাক্টরি, হোটেল এবং টেকনিক্যাল সেক্টরে বৈধ ওয়ার্ক পারমিট ভিসায় আকর্ষণীয় বেতনে কর্মসংস্থানের সুযোগ।',
    sectorsEn: 'Construction · Factory · Hotel · Technical',
    sectorsBn: 'কনস্ট্রাকশন · ফ্যাক্টরি · হোটেল · টেকনিক্যাল',
  },
  {
    id: 'brunei',
    number: '02',
    region: 'south-southeast-asia',
    nameEn: 'Brunei',
    nameBn: 'ব্রুনাই (Brunei)',
    inquiryValueEn: 'Brunei',
    inquiryValueBn: 'ব্রুনাই (Brunei)',
    descriptionEn:
      'Legal work permit processing for skilled and general workers across projects and companies in Brunei with safe working conditions, accommodation, and meal facilities.',
    descriptionBn:
      'ব্রুনাইয়ের বিভিন্ন প্রজেক্ট ও কোম্পানিতে দক্ষ ও অদক্ষ কর্মীদের জন্য নিরাপদ কর্মপরিবেশ, থাকা-খাওয়ার সুবিধাসহ বৈধ ওয়ার্ক পারমিট প্রসেসিং।',
    sectorsEn: 'Skilled & General · Projects · Accommodation Included',
    sectorsBn: 'দক্ষ ও অদক্ষ · প্রজেক্ট · থাকা-খাওয়ার সুবিধা',
  },
  {
    id: 'maldives',
    number: '03',
    region: 'south-southeast-asia',
    nameEn: 'Maldives',
    nameBn: 'মালদ্বীপ (Maldives)',
    inquiryValueEn: 'Maldives',
    inquiryValueBn: 'মালদ্বীপ (Maldives)',
    descriptionEn:
      'Fast-track work visa job opportunities across resorts, hospitality, construction, and service sector establishments in the Maldives.',
    descriptionBn:
      'মালদ্বীপের রিসোর্ট, হসপিটালিটি, কনস্ট্রাকশন এবং সার্ভিস সেক্টরের বিভিন্ন প্রতিষ্ঠানে দ্রুততম সময়ে ওয়ার্ক ভিসায় চাকরির সুবর্ণ সুযোগ।',
    sectorsEn: 'Resorts · Hospitality · Construction · Service',
    sectorsBn: 'রিসোর্ট · হসপিটালিটি · কনস্ট্রাকশন · সার্ভিস',
  },
  {
    id: 'mongolia',
    number: '04',
    region: 'east-asia-africa',
    nameEn: 'Mongolia',
    nameBn: 'মঙ্গোলিয়া (Mongolia)',
    inquiryValueEn: 'Mongolia',
    inquiryValueBn: 'মঙ্গোলিয়া (Mongolia)',
    descriptionEn:
      'Work permit visa opportunities under reliable employers in Mongolia’s industrial manufacturing, technical, and infrastructure development sectors.',
    descriptionBn:
      'মঙ্গোলিয়ার বিভিন্ন শিল্পকারখানা, টেকনিক্যাল এবং অবকাঠামো উন্নয়ন খাতে নির্ভরযোগ্য প্রতিষ্ঠানের অধীনে ওয়ার্ক পারমিট ভিসা সুবিধা।',
    sectorsEn: 'Industrial · Technical · Infrastructure',
    sectorsBn: 'শিল্পকারখানা · টেকনিক্যাল · অবকাঠামো উন্নয়ন',
  },
  {
    id: 'algeria',
    number: '05',
    region: 'east-asia-africa',
    nameEn: 'Algeria',
    nameBn: 'আলজেরিয়া (Algeria)',
    inquiryValueEn: 'Algeria',
    inquiryValueBn: 'আলজেরিয়া (Algeria)',
    descriptionEn:
      'Work permit visas for experienced and general workers in garments, industrial, and construction companies across Algeria.',
    descriptionBn:
      'আলজেরিয়ার গার্মেন্টস, ইন্ডাস্ট্রিয়াল এবং নির্মাণ খাতের বিভিন্ন কোম্পানিতে অভিজ্ঞ ও সাধারণ কর্মীদের জন্য ওয়ার্ক পারমিট ভিসা।',
    sectorsEn: 'Garments · Industrial · Construction',
    sectorsBn: 'গার্মেন্টস · ইন্ডাস্ট্রিয়াল · নির্মাণ খাত',
  },
  {
    id: 'vietnam',
    number: '06',
    region: 'south-southeast-asia',
    nameEn: 'Vietnam',
    nameBn: 'ভিয়েতনাম (Vietnam)',
    inquiryValueEn: 'Vietnam',
    inquiryValueBn: 'ভিয়েতনাম (Vietnam)',
    descriptionEn:
      'Legal work visa opportunities for skilled and general workers across Vietnam’s rapidly growing industrial and manufacturing companies.',
    descriptionBn:
      'ভিয়েতনামের ক্রমবর্ধমান শিল্প ও উৎপাদনমুখী বিভিন্ন কোম্পানিতে দক্ষ ও সাধারণ কর্মীদের জন্য বৈধ ওয়ার্ক ভিসায় কাজের সুযোগ।',
    sectorsEn: 'Industrial · Manufacturing · Production',
    sectorsBn: 'শিল্প · উৎপাদনমুখী কোম্পানি',
  },
  {
    id: 'uae',
    number: '07',
    region: 'middle-east',
    nameEn: 'United Arab Emirates (UAE)',
    nameBn: 'সংযুক্ত আরব আমিরাত (UAE)',
    inquiryValueEn: 'United Arab Emirates (UAE)',
    inquiryValueBn: 'সংযুক্ত আরব আমিরাত (UAE)',
    descriptionEn:
      'Legal work permit jobs for skilled and general workers across construction, hotels, restaurants, driving, cleaning, and service sectors.',
    descriptionBn:
      'নির্মাণ, হোটেল, রেস্টুরেন্ট, ড্রাইভিং, ক্লিনিং ও বিভিন্ন সার্ভিস সেক্টরে দক্ষ ও সাধারণ কর্মীদের জন্য বৈধ ওয়ার্ক পারমিট অনুযায়ী কাজের সুযোগ।',
    sectorsEn: 'Construction · Hotel · Driving · Cleaning',
    sectorsBn: 'নির্মাণ · হোটেল · ড্রাইভিং · ক্লিনিং',
  },
  {
    id: 'qatar',
    number: '08',
    region: 'middle-east',
    nameEn: 'Qatar',
    nameBn: 'কাতার (Qatar)',
    inquiryValueEn: 'Qatar',
    inquiryValueBn: 'কাতার (Qatar)',
    descriptionEn:
      'Legal recruitment opportunities for skilled and general workers in construction, electrical, plumbing, hotels, restaurants, and corporate firms.',
    descriptionBn:
      'নির্মাণ, ইলেকট্রিক্যাল, প্লাম্বিং, হোটেল, রেস্টুরেন্ট ও বিভিন্ন প্রতিষ্ঠানে দক্ষ ও সাধারণ কর্মীদের জন্য বৈধ নিয়োগ প্রক্রিয়ায় কাজের সুযোগ।',
    sectorsEn: 'Construction · Electrical · Plumbing · Hospitality',
    sectorsBn: 'নির্মাণ · ইলেকট্রিক্যাল · প্লাম্বিং · হোটেল',
  },
  {
    id: 'kuwait',
    number: '09',
    region: 'middle-east',
    nameEn: 'Kuwait',
    nameBn: 'কুয়েত (Kuwait)',
    inquiryValueEn: 'Kuwait',
    inquiryValueBn: 'কুয়েত (Kuwait)',
    descriptionEn:
      'Qualification-based legal employment opportunities in construction, driving, housekeeping, hotels, restaurants, and technical sectors.',
    descriptionBn:
      'কনস্ট্রাকশন, ড্রাইভিং, হাউসকিপিং, হোটেল, রেস্টুরেন্ট ও টেকনিক্যাল সেক্টরে যোগ্যতা অনুযায়ী বৈধ চাকরির সুযোগ।',
    sectorsEn: 'Construction · Driving · Housekeeping · Technical',
    sectorsBn: 'কনস্ট্রাকশন · ড্রাইভিং · হাউসকিপিং · টেকনিক্যাল',
  },
  {
    id: 'oman',
    number: '10',
    region: 'middle-east',
    nameEn: 'Oman',
    nameBn: 'ওমান (Oman)',
    inquiryValueEn: 'Oman',
    inquiryValueBn: 'ওমান (Oman)',
    descriptionEn:
      'Employer-demand-based job opportunities in construction, mechanical, electrical, hospitality, agriculture, and service sectors.',
    descriptionBn:
      'নির্মাণ, মেকানিক্যাল, ইলেকট্রিক্যাল, হোটেল, কৃষি ও বিভিন্ন সার্ভিস খাতে নিয়োগকর্তার চাহিদা অনুযায়ী কাজের সুযোগ।',
    sectorsEn: 'Construction · Mechanical · Electrical · Agriculture',
    sectorsBn: 'নির্মাণ · মেকানিক্যাল · ইলেকট্রিক্যাল · কৃষি',
  },
  {
    id: 'jordan',
    number: '11',
    region: 'middle-east',
    nameEn: 'Jordan',
    nameBn: 'জর্ডান (Jordan)',
    inquiryValueEn: 'Jordan',
    inquiryValueBn: 'জর্ডান (Jordan)',
    descriptionEn:
      'Qualification-based legal work permit jobs in garments, textiles, manufacturing, factories, and industrial establishments.',
    descriptionBn:
      'গার্মেন্টস, টেক্সটাইল, উৎপাদনশিল্প, ফ্যাক্টরি ও বিভিন্ন প্রতিষ্ঠানে যোগ্যতা অনুযায়ী বৈধ ওয়ার্ক পারমিটে চাকরির সুযোগ।',
    sectorsEn: 'Garments · Textile · Manufacturing · Factory',
    sectorsBn: 'গার্মেন্টস · টেক্সটাইল · উৎপাদনশিল্প · ফ্যাক্টরি',
  },
  {
    id: 'malaysia',
    number: '12',
    region: 'south-southeast-asia',
    nameEn: 'Malaysia',
    nameBn: 'মালয়েশিয়া (Malaysia)',
    inquiryValueEn: 'Malaysia',
    inquiryValueBn: 'মালয়েশিয়া (Malaysia)',
    descriptionEn:
      'Legal recruitment opportunities for skilled and general workers across manufacturing, electronics, construction, plantation, and industrial companies.',
    descriptionBn:
      'ম্যানুফ্যাকচারিং, ইলেকট্রনিকস, কনস্ট্রাকশন, প্ল্যান্টেশন ও বিভিন্ন শিল্পপ্রতিষ্ঠানে দক্ষ ও সাধারণ কর্মীদের জন্য বৈধ নিয়োগের সুযোগ।',
    sectorsEn: 'Manufacturing · Electronics · Construction · Plantation',
    sectorsBn: 'ম্যানুফ্যাকচারিং · ইলেকট্রনিকস · কনস্ট্রাকশন · প্ল্যান্টেশন',
  },
  {
    id: 'singapore',
    number: '13',
    region: 'south-southeast-asia',
    nameEn: 'Singapore',
    nameBn: 'সিঙ্গাপুর (Singapore)',
    inquiryValueEn: 'Singapore',
    inquiryValueBn: 'সিঙ্গাপুর (Singapore)',
    descriptionEn:
      'Qualification-based opportunities across construction, shipyard, marine, engineering, maintenance, and technical sectors.',
    descriptionBn:
      'কনস্ট্রাকশন, শিপইয়ার্ড, মেরিন, ইঞ্জিনিয়ারিং, মেইনটেন্যান্স ও বিভিন্ন টেকনিক্যাল সেক্টরে যোগ্যতা অনুযায়ী চাকরির সুযোগ।',
    sectorsEn: 'Construction · Shipyard · Marine · Engineering',
    sectorsBn: 'কনস্ট্রাকশন · শিপইয়ার্ড · মেরিন · ইঞ্জিনিয়ারিং',
  },
  {
    id: 'thailand',
    number: '14',
    region: 'south-southeast-asia',
    nameEn: 'Thailand',
    nameBn: 'থাইল্যান্ড (Thailand)',
    inquiryValueEn: 'Thailand',
    inquiryValueBn: 'থাইল্যান্ড (Thailand)',
    descriptionEn:
      'Employment opportunities under applicable labor and work permit regulations in hotels, restaurants, tourism, food processing, and manufacturing.',
    descriptionBn:
      'হোটেল, রেস্টুরেন্ট, পর্যটন, খাদ্য প্রক্রিয়াজাতকরণ ও উৎপাদনশিল্পে প্রযোজ্য শ্রম ও ওয়ার্ক পারমিটের নিয়ম অনুযায়ী চাকরির সুযোগ।',
    sectorsEn: 'Hotel · Tourism · Food Processing · Manufacturing',
    sectorsBn: 'হোটেল · পর্যটন · খাদ্য প্রক্রিয়াজাতকরণ · উৎপাদনশিল্প',
  },
  {
    id: 'cambodia',
    number: '15',
    region: 'south-southeast-asia',
    nameEn: 'Cambodia',
    nameBn: 'কম্বোডিয়া (Cambodia)',
    inquiryValueEn: 'Cambodia',
    inquiryValueBn: 'কম্বোডিয়া (Cambodia)',
    descriptionEn:
      'Employer-demand-based legal work permit jobs across garments, textiles, manufacturing, construction, and commercial sectors.',
    descriptionBn:
      'গার্মেন্টস, টেক্সটাইল, উৎপাদনশিল্প, নির্মাণ ও বিভিন্ন প্রতিষ্ঠানে নিয়োগকর্তার চাহিদা অনুযায়ী বৈধ কাজের অনুমতি নিয়ে চাকরির সুযোগ।',
    sectorsEn: 'Garments · Textile · Manufacturing · Construction',
    sectorsBn: 'গার্মেন্টস · টেক্সটাইল · উৎপাদনশিল্প · নির্মাণ',
  },
];
