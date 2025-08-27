// Google Translate API using web scraping - No credentials required
export default function translateFunc(
  q,
  { from = "auto", to = "auto" } = { from: "auto", to: "auto" }
) {
  // // Convert language codes to Google Translate format
  // const formatLangCode = (code) => {
  //   if (code === "auto") return "auto";
  //   const langMap = {
  //     "zh": "zh-cn",
  //     "en": "en",
  //     "fr": "fr",
  //     "es": "es",
  //     "de": "de",
  //     "ja": "ja",
  //     "ko": "ko",
  //     "it": "it",
  //     "pt": "pt",
  //     "ru": "ru",
  //     "ar": "ar",
  //     "hi": "hi",
  //     "th": "th",
  //     "vi": "vi"
  //   };
  //   return langMap[code] || code;
  // };

  // const fromLang = formatLangCode(from);
  // const toLang = formatLangCode(to);

  return new Promise((resolve, reject) => {
    // Using Google Translate's internal API endpoint
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${from}&tl=${to}&dt=t&q=${encodeURIComponent(q)}`;

    fetch(url, {
      method: "GET",
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
        "Accept": "application/json",
        "Accept-Language": "en-US,en;q=0.9"
      }
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        // Google's response format: [[[translated_text, original_text, null, null, 3]], null, "detected_lang"]
        if (data && data[0] && data[0][0] && data[0][0][0]) {
          resolve(data[0][0][0]);
        } else {
          reject("Translation failed - invalid response format");
        }
      })
      .catch((error) => {
        console.error("Translation error:", error);
        reject("Translation error: " + error.message);
      });
  });
}