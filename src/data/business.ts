export const BUSINESS_INFO = {
  nameEn: 'MDB Tours and Travels',
  nameBn: 'এম ডি বি ট্যুরস অ্যান্ড ট্রাভেলস',
  taglineEn: 'Trusted Visa Processing & Work Permit Solutions Since 1990',
  taglineBn: '১৯৯০ সাল থেকে বিশ্বস্ত ভিসা প্রসেসিং ও ওয়ার্ক পারমিট সেবা',
  proprietorShort: 'Jahirul Islam Chan',
  proprietorFull: 'Mohammad Jahurul Islam Chan',
  proprietorBn: 'মোহাম্মদ জহুরুল ইসলাম চান',
  established: 1990,
  yearsActive: '35+',
  phones: [
    {
      display: '01300861791',
      href: 'tel:+8801300861791',
      whatsapp: '8801300861791',
      labelEn: 'Primary Desk & WhatsApp',
      labelBn: 'প্রধান অফিস ও হোয়াটসঅ্যাপ',
    },
    {
      display: '01805831042',
      href: 'tel:+8801805831042',
      whatsapp: '8801805831042',
      labelEn: 'Visa Processing Desk',
      labelBn: 'ভিসা প্রসেসিং ডেস্ক',
    },
  ],
  primaryWhatsappNumber: '8801300861791',
  primaryPhoneDisplay: '01300861791',
  primaryPhoneHref: 'tel:+8801300861791',
  email: 'mdjahurulislamchand1971@gmail.com',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61592525713837',
  addressEn: 'Baparipara, Khilkhet, Dhaka-1229, Bangladesh',
  addressBn: 'বেপারীপাড়া, খিলক্ষেত, ঢাকা-১২২৯, বাংলাদেশ',
  shortAddressEn: 'Baparipara, Khilkhet, Dhaka-1229',
  shortAddressBn: 'বেপারীপাড়া, খিলক্ষেত, ঢাকা-১২২৯',
  officeHoursEn: 'Saturday – Thursday, 10:00 AM – 6:00 PM',
  officeHoursBn: 'শনিবার – বৃহস্পতিবার, সকাল ১০:০০ – সন্ধ্যা ৬:০০',
  assets: {
    logo: '/assets/logo-mdb-tours.png',
    proprietorPhoto: '/assets/proprietor-jahirul-islam-chan.png',
    heroPhoto: '/assets/hero-aviation-passport.jpg',
  },
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Baparipara,+Khilkhet,+Dhaka+1229,+Bangladesh&t=&z=15&ie=UTF8&iwloc=&output=embed',
  googleMapsExternalUrl:
    'https://www.google.com/maps/search/?api=1&query=Baparipara,+Khilkhet,+Dhaka+1229,+Bangladesh',
} as const;

export function buildWhatsAppUrl(message: string, number: string = BUSINESS_INFO.primaryWhatsappNumber): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'] as const;

export function formatDigits(value: string | number, language: 'en' | 'bn'): string {
  const str = String(value);
  if (language !== 'bn') {
    return str;
  }
  return str.replace(/[0-9]/g, (digit) => BN_DIGITS[Number(digit)]);
}

export function normalizeDigitsToAscii(value: string): string {
  return value.replace(/[০-৯]/g, (char) => String(BN_DIGITS.indexOf(char as (typeof BN_DIGITS)[number])));
}

