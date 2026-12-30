import type { AppLanguage } from './types';

export interface UiChromeStrings {
  nav: {
    catalog: string;
    pricing: string;
    services: string;
    staff: string;
    hours: string;
    location: string;
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  sections: {
    glanceTitle: string;
    glanceEyebrow: string;
    catalogEyebrow: string;
    catalogHeading: string;
    servicesEyebrow: string;
    servicesHeading: string;
    pricingEyebrow: string;
    pricingHeading: string;
    staffEyebrow: string;
    staffHeading: string;
    ratingsEyebrow: string;
    ratingsHeading: string;
    crowdEyebrow: string;
    crowdHeading: string;
    accessibilityEyebrow: string;
    accessibilityHeading: string;
    bookingEyebrow: string;
    bookingHeading: string;
    locationEyebrow: string;
    locationHeading: string;
  };
  labels: {
    bookNow: string;
    startingFrom: string;
    openMaps: string;
    call: string;
    whatsapp: string;
    directions: string;
    yes: string;
    no: string;
    quieter: string;
    priority: string;
    peak: string;
    morning: string;
    midday: string;
    evening: string;
    day: string;
    verifiedListing: string;
    hoursTitle: string;
    addressTitle: string;
    phonesTitle: string;
    emailTitle: string;
    paymentsTitle: string;
    yearsExp: string;
    languagesSpoken: string;
    swipeHint: string;
    recommended: string;
    privacy: string;
    terms: string;
    cancellation: string;
    close: string;
  };
  booking: {
    modalTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    mobileLabel: string;
    languageLabel: string;
    itemLabel: string;
    dateLabel: string;
    timeWindowLabel: string;
    notesLabel: string;
    optional: string;
    summaryTitle: string;
    readyTitle: string;
    readyBody: string;
    sendWhatsApp: string;
    edit: string;
    noPaymentNotice: string;
    errName: string;
    errMobile: string;
    errDateMissing: string;
    errDatePast: string;
  };
}

export const uiStrings: Record<AppLanguage, UiChromeStrings> = {
  en: {
    nav: {
      catalog: 'Offerings',
      pricing: 'Plans',
      services: 'Highlights',
      staff: 'Team',
      hours: 'Hours',
      location: 'Contact',
      skipToContent: 'Skip to main content',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      languageLabel: 'Website language',
    },
    sections: {
      glanceTitle: 'Plan your visit',
      glanceEyebrow: 'At a Glance',
      catalogEyebrow: 'Menu & Offerings',
      catalogHeading: 'Explore services tailored to your needs.',
      servicesEyebrow: 'Facilities & Highlights',
      servicesHeading: 'Everything ready for a smooth visit.',
      pricingEyebrow: 'Membership & Pricing',
      pricingHeading: 'Transparent plans with zero hidden fees.',
      staffEyebrow: 'Meet the Team',
      staffHeading: 'Experienced specialists focused on quality.',
      ratingsEyebrow: 'Ratings & Trust',
      ratingsHeading: 'Trusted by local customers.',
      crowdEyebrow: 'Visit Planner',
      crowdHeading: 'Best times to visit',
      accessibilityEyebrow: 'Fees & Accessibility',
      accessibilityHeading: 'Clear pricing and honest facility details.',
      bookingEyebrow: 'Quick Booking',
      bookingHeading: 'Request your slot in under a minute.',
      locationEyebrow: 'Location & Contact',
      locationHeading: 'Visit us or get in touch directly.',
    },
    labels: {
      bookNow: 'Book',
      startingFrom: 'Starting from',
      openMaps: 'Open in Google Maps',
      call: 'Call',
      whatsapp: 'WhatsApp',
      directions: 'Directions',
      yes: 'Yes',
      no: 'No',
      quieter: 'Quieter',
      priority: 'Priority',
      peak: 'Busier',
      morning: 'Morning',
      midday: 'Midday',
      evening: 'Evening',
      day: 'Day',
      verifiedListing: 'Sample listing',
      hoursTitle: 'Operating Hours',
      addressTitle: 'Address',
      phonesTitle: 'Phone Numbers',
      emailTitle: 'Email',
      paymentsTitle: 'Accepted Payments',
      yearsExp: 'yrs experience',
      languagesSpoken: 'Languages',
      swipeHint: 'Swipe horizontally to view all slots →',
      recommended: 'Popular',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      cancellation: 'Cancellation Policy',
      close: 'Close',
    },
    booking: {
      modalTitle: 'Book a Slot',
      nameLabel: 'Full Name',
      namePlaceholder: 'Your full name',
      mobileLabel: 'Mobile Number',
      languageLabel: 'Preferred Language',
      itemLabel: 'Service / Plan',
      dateLabel: 'Preferred Date',
      timeWindowLabel: 'Time Window',
      notesLabel: 'Notes',
      optional: '(optional)',
      summaryTitle: 'Booking Summary',
      readyTitle: 'Request ready for WhatsApp',
      readyBody: 'Review your details below and tap to open WhatsApp.',
      sendWhatsApp: 'Send Booking on WhatsApp',
      edit: 'Edit',
      noPaymentNotice: 'V1 demo mode — no online payment collected here.',
      errName: 'Please enter a valid name.',
      errMobile: 'Please enter a valid 10-digit mobile number.',
      errDateMissing: 'Please choose a date.',
      errDatePast: 'Please choose today or an upcoming date.',
    },
  },
  hi: {
    nav: {
      catalog: 'सेवाएँ',
      pricing: 'प्लान',
      services: 'सुविधाएँ',
      staff: 'टीम',
      hours: 'समय',
      location: 'संपर्क',
      skipToContent: 'मुख्य सामग्री पर जाएं',
      openMenu: 'मेनू खोलें',
      closeMenu: 'मेनू बंद करें',
      languageLabel: 'वेबसाइट की भाषा',
    },
    sections: {
      glanceTitle: 'अपनी विज़िट प्लान करें',
      glanceEyebrow: 'एक नज़र में',
      catalogEyebrow: 'मेनू और सेवाएँ',
      catalogHeading: 'अपनी ज़रूरत के अनुसार सेवाएँ चुनें।',
      servicesEyebrow: 'सुविधाएँ और विशेषताएँ',
      servicesHeading: 'बेहतर अनुभव के लिए हर ज़रूरी सुविधा।',
      pricingEyebrow: 'सदस्यता और फ़ीस',
      pricingHeading: 'साफ़ और पारदर्शी प्लान।',
      staffEyebrow: 'हमारी टीम',
      staffHeading: 'अनुभवी विशेषज्ञ आपकी सेवा में।',
      ratingsEyebrow: 'रेटिंग और भरोसा',
      ratingsHeading: 'स्थानीय ग्राहकों का भरोसा।',
      crowdEyebrow: 'समय गाइड',
      crowdHeading: 'आने का सबसे अच्छा समय',
      accessibilityEyebrow: 'फ़ीस और सुविधाएँ',
      accessibilityHeading: 'स्पष्ट शुल्क और सही जानकारी।',
      bookingEyebrow: 'त्वरित बुकिंग',
      bookingHeading: 'एक मिनट में अपना स्लॉट अनुरोध करें।',
      locationEyebrow: 'पता और संपर्क',
      locationHeading: 'हमसे मिलें या सीधे संपर्क करें।',
    },
    labels: {
      bookNow: 'बुक करें',
      startingFrom: 'शुरुआती दर',
      openMaps: 'Google Maps खोलें',
      call: 'कॉल',
      whatsapp: 'WhatsApp',
      directions: 'रास्ता',
      yes: 'हाँ',
      no: 'नहीं',
      quieter: 'शांत',
      priority: 'Priority',
      peak: 'भीड़',
      morning: 'सुबह',
      midday: 'दोपहर',
      evening: 'शाम',
      day: 'दिन',
      verifiedListing: 'सैंपल लिस्टिंग',
      hoursTitle: 'खुलने का समय',
      addressTitle: 'पता',
      phonesTitle: 'फ़ोन नंबर',
      emailTitle: 'ईमेल',
      paymentsTitle: 'स्वीकृत भुगतान',
      yearsExp: 'वर्ष अनुभव',
      languagesSpoken: 'भाषाएँ',
      swipeHint: 'सभी समय देखने के लिए खिसकाएँ →',
      recommended: 'लोकप्रिय',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      cancellation: 'Cancellation Policy',
      close: 'बंद करें',
    },
    booking: {
      modalTitle: 'स्लॉट बुक करें',
      nameLabel: 'पूरा नाम',
      namePlaceholder: 'अपना पूरा नाम लिखें',
      mobileLabel: 'मोबाइल नंबर',
      languageLabel: 'पसंदीदा भाषा',
      itemLabel: 'सेवा / प्लान',
      dateLabel: 'तारीख',
      timeWindowLabel: 'समय',
      notesLabel: 'नोट्स',
      optional: '(ऐच्छिक)',
      summaryTitle: 'बुकिंग सारांश',
      readyTitle: 'WhatsApp संदेश तैयार है',
      readyBody: 'विवरण जांचें और WhatsApp खोलने के लिए नीचे टैप करें।',
      sendWhatsApp: 'WhatsApp पर भेजें',
      edit: 'बदलें',
      noPaymentNotice: 'V1 डेमो मोड — कोई ऑनलाइन भुगतान नहीं लिया जाता।',
      errName: 'कृपया सही नाम लिखें।',
      errMobile: 'कृपया सही 10 अंकों का मोबाइल नंबर लिखें।',
      errDateMissing: 'कृपया तारीख चुनें।',
      errDatePast: 'कृपया आज या आने वाली तारीख चुनें।',
    },
  },
  bn: {
    nav: {
      catalog: 'সেবা',
      pricing: 'প্ল্যান',
      services: 'সুবিধা',
      staff: 'টিম',
      hours: 'সময়',
      location: 'যোগাযোগ',
      skipToContent: 'মূল অংশে যান',
      openMenu: 'মেনু খুলুন',
      closeMenu: 'মেনু বন্ধ করুন',
      languageLabel: 'ওয়েবসাইটের ভাষা',
    },
    sections: {
      glanceTitle: 'আপনার ভিজিট পরিকল্পনা করুন',
      glanceEyebrow: 'এক নজরে',
      catalogEyebrow: 'মেনু ও সেবা',
      catalogHeading: 'আপনার প্রয়োজন অনুযায়ী সেবা বেছে নিন।',
      servicesEyebrow: 'সুবিধা ও বৈশিষ্ট্য',
      servicesHeading: 'সুন্দর অভিজ্ঞতার জন্য সব ব্যবস্থা প্রস্তুত।',
      pricingEyebrow: 'সদস্যপদ ও মূল্য',
      pricingHeading: 'স্বচ্ছ ও সহজ প্ল্যান।',
      staffEyebrow: 'আমাদের টিম',
      staffHeading: 'অভিজ্ঞ বিশেষজ্ঞরা আপনার পাশে।',
      ratingsEyebrow: 'রেটিং ও বিশ্বাস',
      ratingsHeading: 'স্থানীয় গ্রাহকদের আস্থা।',
      crowdEyebrow: 'সময় গাইড',
      crowdHeading: 'আসার সবচেয়ে ভালো সময়',
      accessibilityEyebrow: 'ফি ও সুবিধা',
      accessibilityHeading: 'স্পষ্ট মূল্য এবং সঠিক তথ্য।',
      bookingEyebrow: 'দ্রুত বুকিং',
      bookingHeading: 'এক মিনিটেই আপনার স্লট অনুরোধ করুন।',
      locationEyebrow: 'ঠিকানা ও যোগাযোগ',
      locationHeading: 'সরাসরি আসুন বা যোগাযোগ করুন।',
    },
    labels: {
      bookNow: 'বুক করুন',
      startingFrom: 'শুরু',
      openMaps: 'Google Maps খুলুন',
      call: 'কল',
      whatsapp: 'WhatsApp',
      directions: 'দিকনির্দেশ',
      yes: 'হ্যাঁ',
      no: 'না',
      quieter: 'ফাঁকা',
      priority: 'Priority',
      peak: 'ভিড়',
      morning: 'সকাল',
      midday: 'দুপুর',
      evening: 'সন্ধ্যা',
      day: 'দিন',
      verifiedListing: 'নমুনা লিস্টিং',
      hoursTitle: 'সময়সূচি',
      addressTitle: 'ঠিকানা',
      phonesTitle: 'ফোন নম্বর',
      emailTitle: 'ইমেল',
      paymentsTitle: 'গৃহীত পেমেন্ট',
      yearsExp: 'বছর অভিজ্ঞতা',
      languagesSpoken: 'ভাষা',
      swipeHint: 'সব সময় দেখতে ডানে-বামে স্ক্রল করুন →',
      recommended: 'জনপ্রিয়',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      cancellation: 'Cancellation Policy',
      close: 'বন্ধ করুন',
    },
    booking: {
      modalTitle: 'স্লট বুক করুন',
      nameLabel: 'পুরো নাম',
      namePlaceholder: 'আপনার পুরো নাম লিখুন',
      mobileLabel: 'মোবাইল নম্বর',
      languageLabel: 'পছন্দের ভাষা',
      itemLabel: 'সেবা / প্ল্যান',
      dateLabel: 'তারিখ',
      timeWindowLabel: 'সময়',
      notesLabel: 'নোট',
      optional: '(ঐচ্ছিক)',
      summaryTitle: 'বুকিং সারসংক্ষেপ',
      readyTitle: 'WhatsApp বার্তা তৈরি',
      readyBody: 'তথ্য যাচাই করে WhatsApp খুলতে নিচে ট্যাপ করুন।',
      sendWhatsApp: 'WhatsApp-এ পাঠান',
      edit: 'সম্পাদনা',
      noPaymentNotice: 'V1 ডেমো মোড — কোনো অনলাইন পেমেন্ট নেওয়া হয় না।',
      errName: 'অনুগ্রহ করে সঠিক নাম লিখুন।',
      errMobile: 'অনুগ্রহ করে সঠিক ১০ সংখ্যার মোবাইল নম্বর দিন।',
      errDateMissing: 'অনুগ্রহ করে একটি তারিখ বেছে নিন।',
      errDatePast: 'অনুগ্রহ করে আজকের বা পরবর্তী তারিখ বেছে নিন।',
    },
  },
};
