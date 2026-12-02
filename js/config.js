/**
 * Tamil Wedding E-Invitation Configuration
 * Edit all Tamil + English text, dates, links, and family names in this single object.
 */
window.WEDDING_CONFIG = {
  meta: {
    siteUrl: "https://YOUR-SITE-URL/",
    title: "சூர்யா & பிரியா திருமண அழைப்பிதழ் | Surya & Priya - 13 Dec 2026",
    description:
      "எங்கள் இல்லத் திருமண விழாவிற்கு தாங்கள் குடும்பத்துடன் வருகை தந்து மணமக்களை ஆசீர்வதிக்க அன்புடன் அழைக்கிறோம். 13 Dec 2026, Jay Mahal, Thiruchendur.",
    ogImage: "assets/images/scene-1-cover.webp",
  },

  audio: {
    mangalamSrc: "assets/audio/mangalam.mp3",
    targetVolume: 0.5,
    fadeDurationMs: 2000,
    muteAriaLabel: "ஒலியை நிறுத்து / Mute music",
    unmuteAriaLabel: "ஒலியை இயக்கு / Unmute music",
  },

  intro: {
    titleTa: "திருமண அழைப்பிதழ்",
    titleEn: "Wedding Invitation",
    hintTa: "திறக்க தொடவும்",
    hintEn: "Tap to open",
    skipTa: "தவிர்",
    skipEn: "Skip",
  },

  scene1: {
    invocationTa: "ஸ்ரீ கணேசாய நமஹ",
    invocationEn: "|| Shree Ganeshaya Namah ||",
    kickerTa: "திருமண அழைப்பிதழ்",
    kickerEn: "Wedding Invitation",
    groomTa: "சூர்யா",
    brideTa: "பிரியா",
    groomEn: "Surya",
    brideEn: "Priya",
    dateTextTa: "13 · டிசம்பர் · 2026",
    dateText: "13 · December · 2026",
    ctaTa: "தொடரவும்",
    ctaEn: "Explore",
  },

  scene2: {
    badgeTa: "நலங்கு & மங்கள அழைப்பு",
    badgeEn: "Nalangu & Auspicious Invitation",
    inviteTa:
      "எங்கள் இல்லத் திருமண விழாவிற்கு தாங்கள் குடும்பத்துடன் வருகை தந்து மணமக்களை ஆசீர்வதிக்க அன்புடன் அழைக்கிறோம்.",
    inviteEn:
      "With the blessings of our parents and elders, we cordially invite you to grace the auspicious occasion of the marriage of Surya & Priya.",
  },

  scene3: {
    dayTa: "ஞாயிறு",
    dayEn: "SUNDAY",
    dateNum: "13",
    monthTa: "டிசம்பர்",
    monthEn: "DECEMBER 2026",
    tamilCalendarDate: "", // Optional: fill in Tamil calendar date (e.g., கார்த்திகை 27)
    locationTa: "திருச்செந்தூர்",
    locationEn: "THIRUCHENDUR",
    muhurthamTa: "முகூர்த்தம்",
    muhurthamEn: "MUHURTHAM",
    muhurthamTime: "4:00 AM – 5:30 AM",
  },

  scene4: {
    receptionLabelTa: "வரவேற்பு",
    receptionLabelEn: "RECEPTION",
    receptionDateTimeTa: "13 டிசம்பர் 2026, 10:30 AM – 2:00 PM",
    receptionDateTime: "13 December 2026, 10:30 AM – 2:00 PM",
    venueLabelTa: "திருமண மண்டபம்",
    venueLabelEn: "VENUE",
    venueNameTa: "ஜெய மஹால் (Jay Mahal)",
    venueName: "Jay Mahal",
    venueAddressTa: "செம்மறிக்குளம், தமிழ்நாடு – 628210 (திருச்செந்தூர்)",
    venueAddress: "Semmarikulam, Tamil Nadu – 628210 (Thiruchendur)",
    mapLabelTa: "வழி காட்டு",
    mapLabelEn: "View on Map",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Jay+Mahal+Semmarikulam+Thiruchendur",
  },

  scene5: {
    countdownLabelTa: "சுப முகூர்த்தத்திற்கு",
    countdownLabelEn: "COUNTING DOWN TO MUHURTHAM",
    targetIso: "2026-12-13T04:00:00+05:30",
    units: {
      daysTa: "நாட்கள்",
      daysEn: "Days",
      hoursTa: "மணி",
      hoursEn: "Hours",
      minsTa: "நிமிடம்",
      minsEn: "Mins",
      secsTa: "வினாடி",
      secsEn: "Secs",
    },
    passedTa: "இன்றே திருநாள்",
    passedEn: "Today is the day",
    passedBlessingTa:
      "முருகப்பெருமான் அருளால் மணமக்கள் சூர்யா & பிரியா பல்லாண்டு வாழ்க!",
    passedBlessingEn:
      "May Lord Murugan bless Surya & Priya with a lifetime of love and harmony.",
    closingTaPrimary: "தங்கள் வருகையே எங்கள் மகிழ்ச்சி",
    closingTaBody:
      "உங்கள் வருகையும் ஆசிகளும் எங்கள் திருமண நாளை மேலும் இனிமையாக்கும்.",
    closingEn1:
      "Your presence and blessings will make our special day even more memorable.",
    closingEn2: "Kindly grace us with your presence and blessings.",
    closingEn3: "See you there!",
    closingTaEnd: "வருக! வருக!",
    familyByTa: "அன்புடன் அழைக்கின்றோம்",
    familyByEn: "With warm regards",
  },
};
