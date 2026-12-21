import { createContext, useContext, useEffect, useState } from "react";

const LanguageContext = createContext(null);

const translations = {
  en: {
    languageCode: "EN",
    brandFirst: "Explore",
    brandSecond: "Ratnagiri",
    tagline: "Your Gateway to the Konkan Coast",

    home: "Home",
    places: "Places",
    hiddenGems: "Hidden Gems",
    food: "Food",
    rentals: "Rentals",
    guides: "Guides",
    stays: "Stays",
    emergency: "Emergency",
    emergencySupport: "Emergency Support",
    signIn: "Sign In",
    register: "Register",

    heroBadge: "Discover the Soul of the Konkan Coast",
    heroLineOne: "Explore the Beauty of",
    heroLineTwo: "Ratnagiri",
    heroDescription:
      "Discover pristine beaches, ancient sea forts, hidden coastal gems, authentic Konkani cuisine, coastal resorts and unforgettable travel experiences.",

    safetySupport: "Safety Support",
    mapsDirections: "Maps and Directions",
    localRecommendations: "Local Recommendations",

    destination: "Destination",
    destinationPlaceholder: "Where do you want to go?",
    category: "Category",
    allCategories: "All Categories",
    beaches: "Beaches",
    historicForts: "Historic Forts",
    hiddenGemsCategory: "Hidden Gems",
    localFood: "Local Food",
    religiousPlaces: "Religious Places",

    travelDate: "Travel Date",
    travellers: "Travellers",
    oneTraveller: "1 Traveller",
    twoTravellers: "2 Travellers",
    threeTravellers: "3 Travellers",
    fourTravellers: "4 Travellers",
    fiveTravellers: "5+ Travellers",

    search: "Search",
    exploreDestinations: "Explore Destinations",
    planTrip: "Plan My Trip",

    touristPlacesCount: "Destinations",
    hiddenGemsCount: "Hidden Gems",
    staysCount: "Hotels & Resorts",
    safetySupportCount: "Safety Support",
    scrollDiscover: "Scroll to Discover",

    ctaEyebrow: "Start Your Journey",
    ctaTitle: "Plan Your Ratnagiri Adventure Today",
    ctaDescription:
      "Discover destinations, resorts, food, rentals, guides, maps and essential coastal travel tips in one place.",
    ctaButton: "Explore Ratnagiri →",
    footerTagline:
      "Discover the beauty, heritage, culture and authentic experiences of Ratnagiri and the Konkan coast.",
    quickLinks: "Quick Links",
    services: "Services",
    safety: "Safety",
    adminLogin: "Admin Login",
  },

  mr: {
    languageCode: "मराठी",
    brandFirst: "एक्सप्लोर",
    brandSecond: "रत्नागिरी",
    tagline: "कोकण किनारपट्टीचे तुमचे प्रवेशद्वार",

    home: "मुख्यपृष्ठ",
    places: "पर्यटन स्थळे",
    hiddenGems: "लपलेली ठिकाणे",
    food: "खाद्यपदार्थ",
    rentals: "वाहन भाडे",
    guides: "मार्गदर्शक",
    stays: "निवास",
    emergency: "आपत्कालीन",
    emergencySupport: "आपत्कालीन मदत",
    signIn: "लॉग इन",
    register: "नोंदणी",

    heroBadge: "कोकण किनारपट्टीचे सौंदर्य अनुभवा",
    heroLineOne: "रत्नागिरीचे सौंदर्य",
    heroLineTwo: "अनुभवा",
    heroDescription:
      "स्वच्छ समुद्रकिनारे, प्राचीन सागरी किल्ले, निसर्गरम्य लपलेली ठिकाणे, अस्सल कोकणी खाद्यपदार्थ, दर्जेदार रिसॉर्ट्स आणि अविस्मरणीय प्रवासाचा अनुभव घ्या.",

    safetySupport: "सुरक्षा मदत",
    mapsDirections: "नकाशे आणि दिशादर्शन",
    localRecommendations: "स्थानिक शिफारसी",

    destination: "ठिकाण",
    destinationPlaceholder: "तुम्हाला कुठे जायचे आहे?",
    category: "प्रकार",
    allCategories: "सर्व प्रकार",
    beaches: "समुद्रकिनारे",
    historicForts: "ऐतिहासिक किल्ले",
    hiddenGemsCategory: "लपलेली ठिकाणे",
    localFood: "स्थानिक खाद्यपदार्थ",
    religiousPlaces: "धार्मिक स्थळे",

    travelDate: "प्रवासाची तारीख",
    travellers: "प्रवासी",
    oneTraveller: "१ प्रवासी",
    twoTravellers: "२ प्रवासी",
    threeTravellers: "३ प्रवासी",
    fourTravellers: "४ प्रवासी",
    fiveTravellers: "५+ प्रवासी",

    search: "शोधा",
    exploreDestinations: "पर्यटन स्थळे पहा",
    planTrip: "प्रवासाचे नियोजन करा",

    touristPlacesCount: "पर्यटन स्थळे",
    hiddenGemsCount: "लपलेली ठिकाणे",
    staysCount: "हॉटेल व रिसॉर्ट्स",
    safetySupportCount: "सुरक्षा मदत",
    scrollDiscover: "अधिक पाहण्यासाठी खाली जा",

    ctaEyebrow: "तुमचा प्रवास सुरू करा",
    ctaTitle: "आजच तुमची रत्नागिरी सहल प्लॅन करा",
    ctaDescription:
      "पर्यटन स्थळे, रिसॉर्ट्स, खाद्यपदार्थ, वाहन भाडे, नकाशे आणि सुरक्षित प्रवासाच्या टिप्स एकाच ठिकाणी पहा.",
    ctaButton: "रत्नागिरी एक्सप्लोर करा →",
    footerTagline:
      "रत्नागिरी आणि कोकण किनारपट्टीचे निसर्गसौंदर्य, वारसा आणि अस्सल संस्कृतीचा अनुभव घ्या.",
    quickLinks: "द्रुत दुवे",
    services: "सेवा",
    safety: "सुरक्षा",
    adminLogin: "अॅडमिन लॉगिन",
  },

  hi: {
    languageCode: "हिंदी",
    brandFirst: "एक्सप्लोर",
    brandSecond: "रत्नागिरी",
    tagline: "कोंकण तट का आपका प्रवेशद्वार",

    home: "मुख्य पृष्ठ",
    places: "पर्यटन स्थल",
    hiddenGems: "छिपे स्थान",
    food: "भोजन",
    rentals: "वाहन किराया",
    guides: "गाइड",
    stays: "ठहरने के स्थान",
    emergency: "आपातकालीन",
    emergencySupport: "आपातकालीन सहायता",
    signIn: "लॉग इन",
    register: "पंजीकरण",

    heroBadge: "कोंकण तट की सुंदरता का अनुभव करें",
    heroLineOne: "रत्नागिरी की सुंदरता",
    heroLineTwo: "का अनुभव करें",
    heroDescription:
      "स्वच्छ समुद्र तटों, प्राचीन समुद्री किलों, छिपे हुए सुंदर स्थानों, असली कोंकणी भोजन, शानदार रिसॉर्ट्स और यादगार यात्रा अनुभवों का आनंद लें।",

    safetySupport: "सुरक्षा सहायता",
    mapsDirections: "मानचित्र और दिशाएं",
    localRecommendations: "स्थानीय सुझाव",

    destination: "स्थान",
    destinationPlaceholder: "आप कहां जाना चाहते हैं?",
    category: "श्रेणी",
    allCategories: "सभी श्रेणियां",
    beaches: "समुद्र तट",
    historicForts: "ऐतिहासिक किले",
    hiddenGemsCategory: "छिपे हुए स्थान",
    localFood: "स्थानीय भोजन",
    religiousPlaces: "धार्मिक स्थल",

    travelDate: "यात्रा की तारीख",
    travellers: "यात्री",
    oneTraveller: "1 यात्री",
    twoTravellers: "2 यात्री",
    threeTravellers: "3 यात्री",
    fourTravellers: "4 यात्री",
    fiveTravellers: "5+ यात्री",

    search: "खोजें",
    exploreDestinations: "पर्यटन स्थल देखें",
    planTrip: "यात्रा की योजना बनाएं",

    touristPlacesCount: "पर्यटन स्थल",
    hiddenGemsCount: "छिपे स्थान",
    staysCount: "होटल व रिसॉर्ट्स",
    safetySupportCount: "सुरक्षा सहायता",
    scrollDiscover: "और देखने के लिए नीचे जाएं",

    ctaEyebrow: "अपनी यात्रा शुरू करें",
    ctaTitle: "आज ही अपनी रत्नागिरी यात्रा की योजना बनाएं",
    ctaDescription:
      "पर्यटन स्थल, होटल, स्थानीय भोजन, वाहन किराया, मानचित्र और यात्रा सुझाव एक ही जगह पाएं।",
    ctaButton: "रत्नागिरी एक्सप्लोर करें →",
    footerTagline:
      "रत्नागिरी और कोंकण तट की सुंदरता, विरासत, संस्कृति और यादगार अनुभवों की खोज करें।",
    quickLinks: "त्वरित लिंक",
    services: "सेवाएं",
    safety: "सुरक्षा",
    adminLogin: "एडमिन लॉगिन",
  },
};

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem("websiteLanguage") || "en";
    } catch {
      return "en";
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("websiteLanguage", language);
    } catch {
      // Ignore storage access errors in private browsing modes.
    }
    document.documentElement.lang = language;
  }, [language]);

  const text = translations[language] || translations.en;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, text }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
}
