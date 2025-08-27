// Language list for the translator app
export const LANGUAGE_LIST = [
    { language: "Auto Detect", code: "auto", index: 0 },
    { language: "English", code: "en", index: 1 },
    { language: "Chinese (Simplified)", code: "zh-cn", index: 2 },
    { language: "Chinese (Traditional)", code: "zh-tw", index: 3 },
    { language: "Spanish", code: "es", index: 4 },
    { language: "French", code: "fr", index: 5 },
    { language: "German", code: "de", index: 6 },
    { language: "Japanese", code: "ja", index: 7 },
    { language: "Korean", code: "ko", index: 8 },
    { language: "Italian", code: "it", index: 9 },
    { language: "Portuguese", code: "pt", index: 10 },
    { language: "Russian", code: "ru", index: 11 },
    { language: "Arabic", code: "ar", index: 12 },
    { language: "Hindi", code: "hi", index: 13 },
    { language: "Thai", code: "th", index: 14 },
    { language: "Vietnamese", code: "vi", index: 15 },
    { language: "Indonesian", code: "id", index: 16 },
    { language: "Dutch", code: "nl", index: 17 },
    { language: "Polish", code: "pl", index: 18 },
    { language: "Turkish", code: "tr", index: 19 },
    { language: "Swedish", code: "sv", index: 20 },
    { language: "Norwegian", code: "no", index: 21 },
    { language: "Danish", code: "da", index: 22 },
    { language: "Finnish", code: "fi", index: 23 },
    { language: "Greek", code: "el", index: 24 },
    { language: "Hebrew", code: "he", index: 25 },
    { language: "Czech", code: "cs", index: 26 },
    { language: "Hungarian", code: "hu", index: 27 },
    { language: "Romanian", code: "ro", index: 28 },
    { language: "Bulgarian", code: "bg", index: 29 },
    { language: "Croatian", code: "hr", index: 30 },
    { language: "Slovak", code: "sk", index: 31 },
    { language: "Slovenian", code: "sl", index: 32 },
    { language: "Estonian", code: "et", index: 33 },
    { language: "Latvian", code: "lv", index: 34 },
    { language: "Lithuanian", code: "lt", index: 35 },
    { language: "Ukrainian", code: "uk", index: 36 },
    { language: "Bengali", code: "bn", index: 37 },
    { language: "Tamil", code: "ta", index: 38 },
    { language: "Telugu", code: "te", index: 39 },
    { language: "Gujarati", code: "gu", index: 40 },
    { language: "Kannada", code: "kn", index: 41 },
    { language: "Malayalam", code: "ml", index: 42 },
    { language: "Marathi", code: "mr", index: 43 },
    { language: "Punjabi", code: "pa", index: 44 },
    { language: "Urdu", code: "ur", index: 45 },
    { language: "Persian", code: "fa", index: 46 },
    { language: "Swahili", code: "sw", index: 47 },
    { language: "Afrikaans", code: "af", index: 48 },
    { language: "Malay", code: "ms", index: 49 },
    { language: "Filipino", code: "tl", index: 50 }
];

export const curIndex = 1;
export const history = [[]];

// Helper functions for language operations
export const getLanguageByCode = (code) => {
    return LANGUAGE_LIST.find(lang => lang.code === code);
};

export const getLanguageByIndex = (index) => {
    return LANGUAGE_LIST.find(lang => lang.index === index);
};

export const getLanguageCodeByName = (languageName) => {
    const lang = LANGUAGE_LIST.find(lang =>
        lang.language.toLowerCase() === languageName.toLowerCase()
    );
    return lang ? lang.code : null;
};

// Default language selections
export const DEFAULT_FROM_LANGUAGE = LANGUAGE_LIST[0]; // Auto Detect
export const DEFAULT_TO_LANGUAGE = LANGUAGE_LIST[1];   // English

// App state structure (can be expanded for Redux if needed)
export default initialAppState = {
    LANGUAGE_LIST,
    fromLanguage: DEFAULT_FROM_LANGUAGE,
    toLanguage: DEFAULT_TO_LANGUAGE,
    curIndex,
    history: [],
};
