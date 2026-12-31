import type { Locale } from "@/lib/i18n/locales";

export type LegalBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | {
      type: "rich";
      parts: Array<
        | { kind: "text"; text: string }
        | { kind: "link"; href: string; text: string }
        | { kind: "email" }
      >;
    };

export type LegalSection = {
  id: string;
  title: string;
  blocks: LegalBlock[];
};

export type LegalDocument = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  titleAccent: string;
  lead: string;
  tocLabel: string;
  sections: LegalSection[];
};

const termsEn: LegalDocument = {
  metaTitle: "Terms and Conditions | {brand}",
  metaDescription:
    "Read the Book-Radar terms for browsing libraries, creating an account, and reserving sample seats and books.",
  eyebrow: "TERMS AND CONDITIONS",
  title: "Using Book-Radar",
  titleAccent: "fairly and clearly.",
  lead: "These terms explain how you may use Book-Radar to browse libraries, create an account, and reserve sample seats and books. Last updated {date}.",
  tocLabel: "Terms contents",
  sections: [
    {
      id: "agreement",
      title: "1. Agreement",
      blocks: [
        {
          type: "p",
          text: "By opening Book-Radar, creating an account, or making a booking, you agree to these Terms and Conditions. If you do not agree, please stop using the service.",
        },
        {
          type: "p",
          text: "You must be able to form a binding agreement to create an account. If you are under 18, use Book-Radar only with a parent or guardian.",
        },
      ],
    },
    {
      id: "service",
      title: "2. The service",
      blocks: [
        {
          type: "p",
          text: "Book-Radar helps readers in Tirupati and Chittoor find public libraries, check sample seat availability, look up titles, and keep a personal booking history. Features may change as the project develops.",
        },
        {
          type: "p",
          text: "Library names, addresses, opening hours, and map pins refer to real public libraries. Seat counts, book copies, and in-app reservations are part of this application and are not an official library system.",
        },
      ],
    },
    {
      id: "demo",
      title: "3. Demo data",
      blocks: [
        {
          type: "p",
          text: "Book-Radar does not connect to a live library catalogue. Availability shown in the app is sample data for this demo. A seat or book that appears available here may not be available at the library itself.",
        },
        {
          type: "p",
          text: "Always confirm opening hours, seating, and book availability with the library before you travel or rely on a reservation.",
        },
      ],
    },
    {
      id: "guest",
      title: "4. Guest use",
      blocks: [
        { type: "p", text: "You can use Book-Radar as a guest to:" },
        {
          type: "ul",
          items: [
            "Search libraries by name or city",
            "Open map directions",
            "View sample seat availability",
            "Search books by title or author",
          ],
        },
        {
          type: "p",
          text: "Reserving a seat or a book, and viewing booking history, requires a signed-in account.",
        },
      ],
    },
    {
      id: "accounts",
      title: "5. Accounts",
      blocks: [
        {
          type: "p",
          text: "To create an account you provide a full name, email address, and password. You are responsible for keeping your password private and for activity on your account.",
        },
        {
          type: "p",
          text: "Use a valid email address that you control. We may send a confirmation link, password reset link, or account-related messages to that address.",
        },
        {
          type: "p",
          text: "We may suspend or close an account that is used to abuse the service, impersonate someone else, or break these terms.",
        },
      ],
    },
    {
      id: "bookings",
      title: "6. Bookings",
      blocks: [
        {
          type: "p",
          text: "A signed-in user may reserve an available sample seat or book. You can review current bookings and past activity on My bookings, and you can cancel a seat booking or return a reserved book from that page.",
        },
        {
          type: "ul",
          items: [
            "A booking in Book-Radar is not a guaranteed seat or hold at the physical library.",
            "Only book seats and titles you intend to use in this demo.",
            "Do not create repeated bookings to block other users from sample availability.",
            "Availability can change if another signed-in user books the same item first.",
          ],
        },
      ],
    },
    {
      id: "conduct",
      title: "7. Acceptable use",
      blocks: [
        { type: "p", text: "You agree not to:" },
        {
          type: "ul",
          items: [
            "Attempt to access another person's account or bookings",
            "Interfere with the app, its APIs, or its hosting",
            "Scrape, overload, or reverse engineer the service except as allowed by law",
            "Submit false account details or use the service for unlawful activity",
            "Copy the app or its content for a competing service without permission",
          ],
        },
      ],
    },
    {
      id: "third-parties",
      title: "8. Third-party services",
      blocks: [
        {
          type: "p",
          text: "Book-Radar uses third-party services, including Supabase for accounts and data, Google Maps for directions, and Open Library for some book covers. Those services have their own terms and privacy practices.",
        },
        {
          type: "p",
          text: "Cover images may be copyrighted by their rights holders. Open Library availability does not grant a licence to reuse those images. Covers may not match the exact edition held by a library.",
        },
      ],
    },
    {
      id: "ip",
      title: "9. Intellectual property",
      blocks: [
        {
          type: "p",
          text: "The Book-Radar name, interface, original graphics, and application code belong to the project owner, except for third-party content such as library names, map data, and book covers. You may use the app for personal, non-commercial library discovery.",
        },
      ],
    },
    {
      id: "privacy",
      title: "10. Privacy",
      blocks: [
        {
          type: "p",
          text: "Book-Radar stores the details needed to run accounts and bookings: your name, email address, password hash through the authentication provider, and booking history with times. We use this information to sign you in, show your reservations, and respond to support requests.",
        },
        {
          type: "rich",
          parts: [
            {
              kind: "text",
              text: "Do not share your password. If you want help with your account, email us from the address on the account where possible. The full explanation of collection, cookies, third-party services, and your choices is in the ",
            },
            { kind: "link", href: "/privacy", text: "Privacy Disclaimer" },
            { kind: "text", text: "." },
          ],
        },
      ],
    },
    {
      id: "disclaimer",
      title: "11. Disclaimer",
      blocks: [
        {
          type: "p",
          text: "Book-Radar is provided as a demonstration service. We do not warrant that library details, sample availability, maps, or covers are complete, current, or error-free. Use the app as a planning aid, and confirm important details with the library.",
        },
      ],
    },
    {
      id: "liability",
      title: "12. Limitation of liability",
      blocks: [
        {
          type: "p",
          text: "To the extent allowed by law, Book-Radar and its operators are not liable for travel based on sample availability, missed library visits, lost data, or indirect losses arising from use of the app. Nothing in these terms limits liability that cannot be limited under applicable law.",
        },
      ],
    },
    {
      id: "changes",
      title: "13. Changes",
      blocks: [
        {
          type: "p",
          text: "We may update these terms as the service changes. The date at the top of this page shows the latest version. Continued use of Book-Radar after an update means you accept the revised terms.",
        },
      ],
    },
    {
      id: "law",
      title: "14. Governing law",
      blocks: [
        {
          type: "p",
          text: "These terms are governed by the laws of India. Courts in Andhra Pradesh have jurisdiction over disputes arising from Book-Radar, unless a mandatory law says otherwise.",
        },
      ],
    },
    {
      id: "contact",
      title: "15. Contact",
      blocks: [
        {
          type: "rich",
          parts: [
            { kind: "text", text: "Questions about these terms can be sent to " },
            { kind: "email" },
            { kind: "text", text: ". You can also use the " },
            { kind: "link", href: "/contact", text: "contact page" },
            { kind: "text", text: "." },
          ],
        },
      ],
    },
  ],
};

const privacyEn: LegalDocument = {
  metaTitle: "Privacy Disclaimer | {brand}",
  metaDescription:
    "Read how Book-Radar collects, uses, and protects account, booking, and session information.",
  eyebrow: "PRIVACY DISCLAIMER",
  title: "How Book-Radar",
  titleAccent: "handles your information.",
  lead: "This privacy disclaimer explains what information Book-Radar collects, why it is used, and the limits of that use. Last updated {date}.",
  tocLabel: "Privacy disclaimer contents",
  sections: [
    {
      id: "overview",
      title: "1. Overview",
      blocks: [
        {
          type: "p",
          text: "Book-Radar is a library discovery demo for readers in Tirupati and Chittoor. We collect only the information needed to run accounts, keep you signed in, record sample bookings, and reply to support requests.",
        },
        {
          type: "rich",
          parts: [
            {
              kind: "text",
              text: "By using Book-Radar, creating an account, or sending us an email, you acknowledge this privacy disclaimer. If you do not agree, please stop using the service. Use of the app is also covered by our ",
            },
            { kind: "link", href: "/terms", text: "Terms and Conditions" },
            { kind: "text", text: "." },
          ],
        },
      ],
    },
    {
      id: "collect",
      title: "2. Information we collect",
      blocks: [
        { type: "p", text: "When you create or manage an account, we collect:" },
        {
          type: "ul",
          items: [
            "Your full name",
            "Your email address",
            "Your password, stored as a hash by the authentication provider",
            "Account identifiers, confirmation status, and the date the account was created",
          ],
        },
        { type: "p", text: "When you reserve a sample seat or book, we also store:" },
        {
          type: "ul",
          items: [
            "Which library, seat, or title you booked",
            "Whether the booking is for a seat or a book",
            "Booking status, start time, and end time",
          ],
        },
        {
          type: "p",
          text: "If you email us, we receive the address you write from and the contents of your message. We do not collect payment details, government ID numbers, or precise device location.",
        },
      ],
    },
    {
      id: "use",
      title: "3. How we use information",
      blocks: [
        { type: "p", text: "We use account and booking information to:" },
        {
          type: "ul",
          items: [
            "Create and sign in to your account",
            "Send confirmation, password-reset, and account-related emails",
            "Show your current reservations and booking history",
            "Update the name on your account when you ask us to",
            "Respond to support, feedback, or account questions",
            "Protect the service from abuse",
          ],
        },
        {
          type: "p",
          text: "We do not sell personal information, and we do not use it for advertising or profiling.",
        },
      ],
    },
    {
      id: "cookies",
      title: "4. Cookies and sessions",
      blocks: [
        {
          type: "p",
          text: "Book-Radar uses session cookies from the authentication provider so you can stay signed in, refresh your session, and reach signed-in pages such as My account and My bookings.",
        },
        {
          type: "p",
          text: "These cookies are needed for sign-in to work. The app also stores a language preference cookie so your chosen language stays selected. The app does not use advertising cookies or third-party analytics cookies. If you sign out, the session ends. You can also clear cookies in your browser, which will sign you out of Book-Radar and reset the language choice to English.",
        },
      ],
    },
    {
      id: "guest",
      title: "5. Guest browsing",
      blocks: [
        {
          type: "p",
          text: "You can search libraries, open directions, view sample seats, and look up books without an account. Guest searches stay in the app and are not saved as a personal profile.",
        },
        {
          type: "p",
          text: "Opening map directions or loading a book cover may send a request to a third-party service, as described below.",
        },
      ],
    },
    {
      id: "bookings",
      title: "6. Bookings",
      blocks: [
        {
          type: "p",
          text: "Seat and book reservations are linked to your signed-in account. Only you can view your booking history in the app. Booking records include times so you can review current and past activity.",
        },
        {
          type: "p",
          text: "A booking in Book-Radar is sample data for this demo. It is not an official record held by a public library.",
        },
      ],
    },
    {
      id: "third-parties",
      title: "7. Third-party services",
      blocks: [
        { type: "p", text: "Book-Radar relies on a small set of third-party services:" },
        {
          type: "ul",
          items: [
            "Supabase stores accounts, session data, and booking records, and sends authentication emails",
            "Google Maps opens when you choose directions. That visit is covered by Google's own terms and privacy practices",
            "Open Library supplies some book cover images. Your browser may request those images from Open Library when a matching cover is shown",
          ],
        },
        {
          type: "p",
          text: "Those services process information under their own policies. We do not control their cookies, logs, or retention.",
        },
      ],
    },
    {
      id: "sharing",
      title: "8. Sharing",
      blocks: [
        {
          type: "p",
          text: "We share personal information only with the providers that run the service, or when we must do so to comply with law, protect the service, or respond to a valid legal request.",
        },
        {
          type: "p",
          text: "Library names, addresses, and sample availability shown in the app are not your personal information. Other signed-in users may see that a sample seat or book is taken, but they cannot see your name, email, or booking history.",
        },
      ],
    },
    {
      id: "retention",
      title: "9. Retention",
      blocks: [
        {
          type: "p",
          text: "We keep account details and booking history for as long as the account remains active, so you can sign in and review past reservations. Support emails are kept as long as needed to answer your question.",
        },
        {
          type: "p",
          text: "If you want an account or related records removed, email us from the address on the account where possible. We will review the request and delete or anonymise information that we are not required to keep.",
        },
      ],
    },
    {
      id: "security",
      title: "10. Security",
      blocks: [
        {
          type: "p",
          text: "Passwords are handled by the authentication provider and are not stored in plain text by the app. Access to account and booking pages requires a signed-in session, and booking records are limited to the signed-in user.",
        },
        {
          type: "p",
          text: "No online service can promise perfect security. Keep your password private, sign out on shared devices, and contact us if you think someone else has used your account.",
        },
      ],
    },
    {
      id: "choices",
      title: "11. Your choices",
      blocks: [
        { type: "p", text: "You can:" },
        {
          type: "ul",
          items: [
            "Browse as a guest without creating an account",
            "Update the name on your account from My account",
            "Change your password from the account tools",
            "Sign out to end the current session",
            "Ask us to correct or delete account information by email",
          ],
        },
        {
          type: "p",
          text: "You can also stop using Book-Radar at any time. Clearing site cookies in your browser removes the local session.",
        },
      ],
    },
    {
      id: "children",
      title: "12. Children",
      blocks: [
        {
          type: "p",
          text: "If you are under 18, use Book-Radar only with a parent or guardian. We do not knowingly collect personal information from children for marketing. A parent or guardian who believes a child has created an account can contact us and ask for the account to be reviewed.",
        },
      ],
    },
    {
      id: "demo",
      title: "13. Demo data",
      blocks: [
        {
          type: "p",
          text: "Library names, addresses, opening hours, and map pins refer to real public libraries. Seat counts, book copies, and in-app reservations are sample data. Book-Radar does not connect to a live library catalogue and does not receive your official library membership records.",
        },
        {
          type: "p",
          text: "Always confirm opening hours, seating, and book availability with the library before you travel.",
        },
      ],
    },
    {
      id: "changes",
      title: "14. Changes",
      blocks: [
        {
          type: "p",
          text: "We may update this privacy disclaimer as the service changes. The date at the top of this page shows the latest version. Continued use of Book-Radar after an update means you acknowledge the revised disclaimer.",
        },
      ],
    },
    {
      id: "contact",
      title: "15. Contact",
      blocks: [
        {
          type: "rich",
          parts: [
            {
              kind: "text",
              text: "Questions about this privacy disclaimer, or requests about your account information, can be sent to ",
            },
            { kind: "email" },
            { kind: "text", text: ". You can also use the " },
            { kind: "link", href: "/contact", text: "contact page" },
            { kind: "text", text: "." },
          ],
        },
      ],
    },
  ],
};

function cloneWithTitles(
  source: LegalDocument,
  overlay: Pick<LegalDocument, "metaTitle" | "metaDescription" | "eyebrow" | "title" | "titleAccent" | "lead" | "tocLabel"> & {
    sectionTitles: string[];
    sectionBodies?: LegalSection["blocks"][];
  },
): LegalDocument {
  return {
    ...overlay,
    sections: source.sections.map((section, index) => ({
      ...section,
      title: overlay.sectionTitles[index] ?? section.title,
      blocks: overlay.sectionBodies?.[index] ?? section.blocks,
    })),
  };
}

const termsTe: LegalDocument = cloneWithTitles(termsEn, {
  metaTitle: "నిబంధనలు మరియు షరతులు | {brand}",
  metaDescription:
    "గ్రంథాలయాలు చూడటం, ఖాతా సృష్టించడం, నమూనా సీట్లు మరియు పుస్తకాలు రిజర్వ్ చేయడం గురించి Book-Radar నిబంధనలు చదవండి.",
  eyebrow: "నిబంధనలు మరియు షరతులు",
  title: "Book-Radarను",
  titleAccent: "న్యాయంగా మరియు స్పష్టంగా ఉపయోగించండి.",
  lead: "గ్రంథాలయాలు చూడటం, ఖాతా సృష్టించడం, నమూనా సీట్లు మరియు పుస్తకాలు రిజర్వ్ చేయడం కోసం Book-Radarను ఎలా ఉపయోగించవచ్చో ఈ నిబంధనలు వివరిస్తాయి. చివరిగా నవీకరించినది {date}.",
  tocLabel: "నిబంధనల విషయాలు",
  sectionTitles: [
    "1. ఒప్పందం",
    "2. సేవ",
    "3. నమూనా డేటా",
    "4. అతిథి వినియోగం",
    "5. ఖాతాలు",
    "6. బుకింగ్‌లు",
    "7. ఆమోదయోగ్యమైన వినియోగం",
    "8. మూడవ పక్ష సేవలు",
    "9. మేధో సంపత్తి",
    "10. గోప్యత",
    "11. నిరాకరణ",
    "12. బాధ్యత పరిమితి",
    "13. మార్పులు",
    "14. వర్తించే చట్టం",
    "15. సంప్రదింపు",
  ],
  sectionBodies: [
    [
      {
        type: "p",
        text: "Book-Radar తెరవడం, ఖాతా సృష్టించడం లేదా బుకింగ్ చేయడం ద్వారా మీరు ఈ నిబంధనలు మరియు షరతులకు అంగీకరిస్తారు. అంగీకరించకపోతే, దయచేసి సేవను ఉపయోగించడం ఆపండి.",
      },
      {
        type: "p",
        text: "ఖాతా సృష్టించడానికి మీరు బాధ్యతాయుత ఒప్పందం చేయగలగాలి. మీకు 18 ఏళ్లు నిండకపోతే, తల్లిదండ్రులు లేదా సంరక్షకునితో మాత్రమే Book-Radar ఉపయోగించండి.",
      },
    ],
    [
      {
        type: "p",
        text: "Book-Radar తిరుపతి మరియు చిత్తూరు పాఠకులకు ప్రజా గ్రంథాలయాలు కనుగొనడం, నమూనా సీటు లభ్యత చూడటం, పుస్తకాలు వెతకడం, వ్యక్తిగత బుకింగ్ చరిత్ర ఉంచడంలో సహాయపడుతుంది. ప్రాజెక్ట్ అభివృద్ధి చెందేకొద్దీ ఫీచర్లు మారవచ్చు.",
      },
      {
        type: "p",
        text: "గ్రంథాలయాల పేర్లు, చిరునామాలు, తెరిచే సమయాలు, మ్యాప్ పిన్‌లు నిజమైన ప్రజా గ్రంథాలయాలవి. సీటు సంఖ్యలు, పుస్తక కాపీలు, యాప్‌లోని రిజర్వేషన్లు ఈ అప్లికేషన్‌లో భాగం; అవి అధికారిక గ్రంథాలయ వ్యవస్థ కాదు.",
      },
    ],
    [
      {
        type: "p",
        text: "Book-Radar ప్రత్యక్ష గ్రంథాలయ కేటలాగ్‌కు కనెక్ట్ కాదు. యాప్‌లో కనిపించే లభ్యత ఈ డెమో కోసం నమూనా డేటా. ఇక్కడ అందుబాటులో ఉన్నట్లు కనిపించే సీటు లేదా పుస్తకం గ్రంథాలయంలో అందుబాటులో లేకపోవచ్చు.",
      },
      {
        type: "p",
        text: "ప్రయాణించే ముందు లేదా రిజర్వేషన్‌పై ఆధారపడే ముందు తెరిచే సమయాలు, సీటింగ్, పుస్తక లభ్యతను గ్రంథాలయంతో ఎల్లప్పుడూ నిర్ధారించండి.",
      },
    ],
    [
      { type: "p", text: "మీరు అతిథిగా Book-Radarను ఇలా ఉపయోగించవచ్చు:" },
      {
        type: "ul",
        items: [
          "పేరు లేదా నగరంతో గ్రంథాలయాలను వెతకడం",
          "మ్యాప్ దారులు తెరవడం",
          "నమూనా సీటు లభ్యత చూడటం",
          "పేరు లేదా రచయితతో పుస్తకాలు వెతకడం",
        ],
      },
      {
        type: "p",
        text: "సీటు లేదా పుస్తకం రిజర్వ్ చేయడం, బుకింగ్ చరిత్ర చూడటం సైన్ ఇన్ అయిన ఖాతా అవసరం.",
      },
    ],
    [
      {
        type: "p",
        text: "ఖాతా సృష్టించడానికి మీరు పూర్తి పేరు, ఇమెయిల్ చిరునామా, పాస్‌వర్డ్ ఇస్తారు. మీ పాస్‌వర్డ్‌ను గోప్యంగా ఉంచడం మరియు మీ ఖాతాలోని కార్యకలాపాలకు మీరే బాధ్యులు.",
      },
      {
        type: "p",
        text: "మీరు నియంత్రించే చెల్లుబాటు అయ్యే ఇమెయిల్ ఉపయోగించండి. ఆ చిరునామాకు నిర్ధారణ లింక్, పాస్‌వర్డ్ రీసెట్ లింక్ లేదా ఖాతా సందేశాలు పంపవచ్చు.",
      },
      {
        type: "p",
        text: "సేవను దుర్వినియోగం చేసే, మరొకరిని నటించే లేదా ఈ నిబంధనలను ఉల్లంఘించే ఖాతాను మేము నిలిపివేయవచ్చు లేదా మూసివేయవచ్చు.",
      },
    ],
    [
      {
        type: "p",
        text: "సైన్ ఇన్ అయిన వినియోగదారు అందుబాటులో ఉన్న నమూనా సీటు లేదా పుస్తకాన్ని రిజర్వ్ చేయవచ్చు. నా బుకింగ్‌లలో ప్రస్తుత బుకింగ్‌లు మరియు గత కార్యకలాపం చూడవచ్చు, ఆ పేజీ నుండి సీటు రద్దు చేయవచ్చు లేదా పుస్తకం తిరిగి ఇవ్వవచ్చు.",
      },
      {
        type: "ul",
        items: [
          "Book-Radarలోని బుకింగ్ భౌతిక గ్రంథాలయంలో హామీ ఇచ్చిన సీటు లేదా హోల్డ్ కాదు.",
          "ఈ డెమోలో మీరు ఉపయోగించాలనుకునే సీట్లు మరియు పుస్తకాలను మాత్రమే బుక్ చేయండి.",
          "నమూనా లభ్యతను ఇతరులకు అడ్డుకోవడానికి పదేపదే బుకింగ్‌లు చేయవద్దు.",
          "మరొక సైన్ ఇన్ వినియోగదారు అదే అంశాన్ని ముందు బుక్ చేస్తే లభ్యత మారవచ్చు.",
        ],
      },
    ],
    [
      { type: "p", text: "మీరు ఇవి చేయకూడదని అంగీకరిస్తారు:" },
      {
        type: "ul",
        items: [
          "మరొకరి ఖాతా లేదా బుకింగ్‌లను యాక్సెస్ చేయడానికి ప్రయత్నించడం",
          "యాప్, దాని APIలు లేదా హోస్టింగ్‌కు అంతరాయం కలిగించడం",
          "చట్టం అనుమతించినంత వరకు తప్ప సేవను స్క్రాప్ చేయడం, ఓవర్‌లోడ్ చేయడం లేదా రివర్స్ ఇంజనీర్ చేయడం",
          "తప్పుడు ఖాతా వివరాలు సమర్పించడం లేదా చట్టవిరుద్ధ కార్యకలాపానికి సేవను ఉపయోగించడం",
          "అనుమతి లేకుండా పోటీ సేవ కోసం యాప్ లేదా దాని కంటెంట్‌ను కాపీ చేయడం",
        ],
      },
    ],
    [
      {
        type: "p",
        text: "Book-Radar ఖాతాలు మరియు డేటా కోసం Supabase, దారుల కోసం Google Maps, కొన్ని పుస్తక కవర్ల కోసం Open Library వంటి మూడవ పక్ష సేవలను ఉపయోగిస్తుంది. ఆ సేవలకు వాటి స్వంత నిబంధనలు మరియు గోప్యతా పద్ధతులు ఉన్నాయి.",
      },
      {
        type: "p",
        text: "కవర్ చిత్రాలు వాటి హక్కుదారుల కాపీరైట్ కావచ్చు. Open Libraryలో అందుబాటు ఆ చిత్రాలను మళ్లీ ఉపయోగించే లైసెన్స్ ఇవ్వదు. కవర్లు గ్రంథాలయంలోని ఖచ్చితమైన ఎడిషన్‌తో సరిపోలకపోవచ్చు.",
      },
    ],
    [
      {
        type: "p",
        text: "Book-Radar పేరు, ఇంటర్‌ఫేస్, అసలు గ్రాఫిక్స్, అప్లికేషన్ కోడ్ ప్రాజెక్ట్ యజమానికి చెందుతాయి; గ్రంథాలయ పేర్లు, మ్యాప్ డేటా, పుస్తక కవర్లు వంటి మూడవ పక్ష కంటెంట్ మినహా. వ్యక్తిగత, వాణిజ్యేతర గ్రంథాలయ అన్వేషణ కోసం యాప్‌ను ఉపయోగించవచ్చు.",
      },
    ],
    [
      {
        type: "p",
        text: "Book-Radar ఖాతాలు మరియు బుకింగ్‌లు నడపడానికి అవసరమైన వివరాలను నిల్వ చేస్తుంది: మీ పేరు, ఇమెయిల్ చిరునామా, ప్రమాణీకరణ ప్రొవైడర్ ద్వారా పాస్‌వర్డ్ హాష్, సమయాలతో బుకింగ్ చరిత్ర. మిమ్మల్ని సైన్ ఇన్ చేయడానికి, రిజర్వేషన్లు చూపడానికి, సహాయ అభ్యర్థనలకు స్పందించడానికి ఈ సమాచారాన్ని ఉపయోగిస్తాము.",
      },
      {
        type: "rich",
        parts: [
          {
            kind: "text",
            text: "మీ పాస్‌వర్డ్ పంచుకోవద్దు. ఖాతా సహాయం కావాలంటే, సాధ్యమైనప్పుడు ఖాతాలోని చిరునామా నుండి ఇమెయిల్ చేయండి. సేకరణ, కుకీలు, మూడవ పక్ష సేవలు, మీ ఎంపికల పూర్తి వివరణ ",
          },
          { kind: "link", href: "/privacy", text: "గోప్యతా నిరాకరణ" },
          { kind: "text", text: "లో ఉంది." },
        ],
      },
    ],
    [
      {
        type: "p",
        text: "Book-Radar ప్రదర్శన సేవగా అందించబడుతుంది. గ్రంథాలయ వివరాలు, నమూనా లభ్యత, మ్యాప్‌లు లేదా కవర్లు పూర్తిగా, తాజాగా లేదా లోపం లేకుండా ఉన్నాయని మేము హామీ ఇవ్వము. యాప్‌ను ప్రణాళిక సహాయంగా ఉపయోగించండి, ముఖ్యమైన వివరాలను గ్రంథాలయంతో నిర్ధారించండి.",
      },
    ],
    [
      {
        type: "p",
        text: "చట్టం అనుమతించినంత వరకు, నమూనా లభ్యత ఆధారంగా ప్రయాణం, తప్పిన గ్రంథాలయ సందర్శనలు, కోల్పోయిన డేటా లేదా యాప్ వినియోగం వల్ల కలిగే పరోక్ష నష్టాలకు Book-Radar మరియు దాని నిర్వాహకులు బాధ్యులు కాదు. వర్తించే చట్టం ప్రకారం పరిమితం చేయలేని బాధ్యతను ఈ నిబంధనలు పరిమితం చేయవు.",
      },
    ],
    [
      {
        type: "p",
        text: "సేవ మారినప్పుడు మేము ఈ నిబంధనలను నవీకరించవచ్చు. ఈ పేజీ పైభాగంలోని తేదీ తాజా సంస్కరణను చూపుతుంది. నవీకరణ తర్వాత Book-Radarను కొనసాగించడం సవరించిన నిబంధనలను మీరు అంగీకరిస్తున్నారని అర్థం.",
      },
    ],
    [
      {
        type: "p",
        text: "ఈ నిబంధనలు భారతదేశ చట్టాల ప్రకారం నడుస్తాయి. తప్పనిసరి చట్టం మరోలా చెప్పకపోతే, Book-Radar నుండి వచ్చే వివాదాలపై ఆంధ్రప్రదేశ్ న్యాయస్థానాలకు అధికారం ఉంటుంది.",
      },
    ],
    [
      {
        type: "rich",
        parts: [
          { kind: "text", text: "ఈ నిబంధనల గురించి ప్రశ్నలు " },
          { kind: "email" },
          { kind: "text", text: "కు పంపవచ్చు. మీరు " },
          { kind: "link", href: "/contact", text: "సంప్రదింపు పేజీ" },
          { kind: "text", text: "ను కూడా ఉపయోగించవచ్చు." },
        ],
      },
    ],
  ],
});

const termsHi: LegalDocument = cloneWithTitles(termsEn, {
  metaTitle: "नियम और शर्तें | {brand}",
  metaDescription:
    "पुस्तकालय देखने, खाता बनाने, और नमूना सीटें तथा पुस्तकें आरक्षित करने के Book-Radar नियम पढ़ें.",
  eyebrow: "नियम और शर्तें",
  title: "Book-Radar का उपयोग",
  titleAccent: "निष्पक्ष और स्पष्ट रूप से करें.",
  lead: "ये नियम बताते हैं कि पुस्तकालय देखने, खाता बनाने, और नमूना सीटें तथा पुस्तकें आरक्षित करने के लिए आप Book-Radar का उपयोग कैसे कर सकते हैं. अंतिम अपडेट {date}.",
  tocLabel: "नियमों की विषय सूची",
  sectionTitles: [
    "1. समझौता",
    "2. सेवा",
    "3. नमूना डेटा",
    "4. अतिथि उपयोग",
    "5. खाते",
    "6. बुकिंग",
    "7. स्वीकार्य उपयोग",
    "8. तृतीय-पक्ष सेवाएँ",
    "9. बौद्धिक संपदा",
    "10. गोपनीयता",
    "11. अस्वीकरण",
    "12. दायित्व की सीमा",
    "13. बदलाव",
    "14. लागू कानून",
    "15. संपर्क",
  ],
  sectionBodies: [
    [
      {
        type: "p",
        text: "Book-Radar खोलने, खाता बनाने या बुकिंग करने पर आप इन नियमों और शर्तों से सहमत होते हैं. यदि आप सहमत नहीं हैं, तो कृपया सेवा का उपयोग बंद करें.",
      },
      {
        type: "p",
        text: "खाता बनाने के लिए आपको बाध्यकारी समझौता करने में सक्षम होना चाहिए. यदि आपकी आयु 18 वर्ष से कम है, तो Book-Radar का उपयोग केवल माता-पिता या अभिभावक के साथ करें.",
      },
    ],
    [
      {
        type: "p",
        text: "Book-Radar तिरुपति और चित्तूर के पाठकों को सार्वजनिक पुस्तकालय खोजने, नमूना सीट उपलब्धता देखने, पुस्तकें खोजने और व्यक्तिगत बुकिंग इतिहास रखने में मदद करता है. परियोजना विकसित होने पर सुविधाएँ बदल सकती हैं.",
      },
      {
        type: "p",
        text: "पुस्तकालय के नाम, पते, खुलने का समय और मानचित्र पिन वास्तविक सार्वजनिक पुस्तकालयों के हैं. सीट संख्या, पुस्तक प्रतियाँ और ऐप में आरक्षण इस एप्लिकेशन का हिस्सा हैं और आधिकारिक पुस्तकालय प्रणाली नहीं हैं.",
      },
    ],
    [
      {
        type: "p",
        text: "Book-Radar किसी लाइव पुस्तकालय कैटलॉग से नहीं जुड़ता. ऐप में दिखने वाली उपलब्धता इस डेमो के लिए नमूना डेटा है. यहाँ उपलब्ध दिखने वाली सीट या पुस्तक पुस्तकालय में उपलब्ध नहीं भी हो सकती.",
      },
      {
        type: "p",
        text: "यात्रा करने या आरक्षण पर निर्भर होने से पहले खुलने का समय, बैठने की व्यवस्था और पुस्तक उपलब्धता पुस्तकालय से हमेशा पुष्टि करें.",
      },
    ],
    [
      { type: "p", text: "आप अतिथि के रूप में Book-Radar का उपयोग इन कामों के लिए कर सकते हैं:" },
      {
        type: "ul",
        items: [
          "नाम या शहर से पुस्तकालय खोजना",
          "मानचित्र दिशा खोलना",
          "नमूना सीट उपलब्धता देखना",
          "नाम या लेखक से पुस्तकें खोजना",
        ],
      },
      {
        type: "p",
        text: "सीट या पुस्तक आरक्षित करने और बुकिंग इतिहास देखने के लिए साइन-इन खाता चाहिए.",
      },
    ],
    [
      {
        type: "p",
        text: "खाता बनाने के लिए आप पूरा नाम, ईमेल पता और पासवर्ड देते हैं. पासवर्ड गोपनीय रखने और अपने खाते की गतिविधि के लिए आप जिम्मेदार हैं.",
      },
      {
        type: "p",
        text: "ऐसा मान्य ईमेल उपयोग करें जिसे आप नियंत्रित करते हैं. उस पते पर पुष्टि लिंक, पासवर्ड रीसेट लिंक या खाते से जुड़े संदेश भेजे जा सकते हैं.",
      },
      {
        type: "p",
        text: "सेवा का दुरुपयोग करने, किसी और का रूप धारण करने या इन नियमों को तोड़ने वाले खाते को हम निलंबित या बंद कर सकते हैं.",
      },
    ],
    [
      {
        type: "p",
        text: "साइन-इन उपयोगकर्ता उपलब्ध नमूना सीट या पुस्तक आरक्षित कर सकता है. मेरी बुकिंग पर वर्तमान बुकिंग और पिछली गतिविधि देख सकते हैं, और उस पृष्ठ से सीट रद्द कर सकते हैं या पुस्तक वापस कर सकते हैं.",
      },
      {
        type: "ul",
        items: [
          "Book-Radar में बुकिंग भौतिक पुस्तकालय में गारंटीड सीट या होल्ड नहीं है.",
          "इस डेमो में केवल वे सीटें और पुस्तकें बुक करें जिन्हें आप उपयोग करना चाहते हैं.",
          "नमूना उपलब्धता को दूसरों से रोकने के लिए बार-बार बुकिंग न करें.",
          "यदि कोई अन्य साइन-इन उपयोगकर्ता वही वस्तु पहले बुक कर ले तो उपलब्धता बदल सकती है.",
        ],
      },
    ],
    [
      { type: "p", text: "आप सहमत हैं कि आप यह नहीं करेंगे:" },
      {
        type: "ul",
        items: [
          "किसी अन्य व्यक्ति के खाते या बुकिंग तक पहुँचने का प्रयास",
          "ऐप, उसके API या होस्टिंग में बाधा डालना",
          "कानून द्वारा अनुमत सीमा को छोड़कर सेवा को स्क्रैप, ओवरलोड या रिवर्स इंजीनियर करना",
          "झूठा खाता विवरण देना या सेवा का अवैध उपयोग करना",
          "बिना अनुमति के प्रतिस्पर्धी सेवा के लिए ऐप या उसकी सामग्री की नकल करना",
        ],
      },
    ],
    [
      {
        type: "p",
        text: "Book-Radar खातों और डेटा के लिए Supabase, दिशा के लिए Google Maps, और कुछ पुस्तक कवर के लिए Open Library जैसी तृतीय-पक्ष सेवाओं का उपयोग करता है. उन सेवाओं के अपने नियम और गोपनीयता अभ्यास हैं.",
      },
      {
        type: "p",
        text: "कवर चित्र उनके अधिकारधारकों के कॉपीराइट हो सकते हैं. Open Library पर उपलब्धता उन चित्रों के पुन: उपयोग का लाइसेंस नहीं देती. कवर पुस्तकालय में रखे सटीक संस्करण से मेल नहीं खा सकते.",
      },
    ],
    [
      {
        type: "p",
        text: "Book-Radar नाम, इंटरफ़ेस, मूल ग्राफ़िक्स और एप्लिकेशन कोड परियोजना स्वामी के हैं, पुस्तकालय नाम, मानचित्र डेटा और पुस्तक कवर जैसी तृतीय-पक्ष सामग्री को छोड़कर. आप ऐप का उपयोग व्यक्तिगत, गैर-व्यावसायिक पुस्तकालय खोज के लिए कर सकते हैं.",
      },
    ],
    [
      {
        type: "p",
        text: "Book-Radar खाते और बुकिंग चलाने के लिए आवश्यक विवरण संग्रहीत करता है: आपका नाम, ईमेल पता, प्रमाणीकरण प्रदाता के माध्यम से पासवर्ड हैश, और समय सहित बुकिंग इतिहास. हम इस जानकारी का उपयोग आपको साइन इन करने, आरक्षण दिखाने और सहायता अनुरोधों का उत्तर देने के लिए करते हैं.",
      },
      {
        type: "rich",
        parts: [
          {
            kind: "text",
            text: "अपना पासवर्ड साझा न करें. खाते में मदद चाहिए तो संभव हो तो खाते वाले पते से ईमेल करें. संग्रह, कुकीज़, तृतीय-पक्ष सेवाओं और आपके विकल्पों की पूरी व्याख्या ",
          },
          { kind: "link", href: "/privacy", text: "गोपनीयता अस्वीकरण" },
          { kind: "text", text: " में है." },
        ],
      },
    ],
    [
      {
        type: "p",
        text: "Book-Radar एक प्रदर्शन सेवा के रूप में दिया जाता है. हम यह गारंटी नहीं देते कि पुस्तकालय विवरण, नमूना उपलब्धता, मानचित्र या कवर पूर्ण, वर्तमान या त्रुटिरहित हैं. ऐप को योजना सहायता के रूप में उपयोग करें, और महत्वपूर्ण विवरण पुस्तकालय से पुष्टि करें.",
      },
    ],
    [
      {
        type: "p",
        text: "कानून द्वारा अनुमत सीमा तक, नमूना उपलब्धता पर आधारित यात्रा, छूटी पुस्तकालय यात्राएँ, खोया डेटा या ऐप उपयोग से होने वाले अप्रत्यक्ष नुकसान के लिए Book-Radar और उसके संचालक उत्तरदायी नहीं हैं. ये नियम उस दायित्व को सीमित नहीं करते जिसे लागू कानून सीमित नहीं करने देता.",
      },
    ],
    [
      {
        type: "p",
        text: "सेवा बदलने पर हम इन नियमों को अपडेट कर सकते हैं. इस पृष्ठ के ऊपर की तिथि नवीनतम संस्करण दिखाती है. अपडेट के बाद Book-Radar का उपयोग जारी रखना संशोधित नियमों की स्वीकृति माना जाएगा.",
      },
    ],
    [
      {
        type: "p",
        text: "ये नियम भारत के कानूनों द्वारा शासित हैं. जब तक कोई अनिवार्य कानून अन्यथा न कहे, Book-Radar से उत्पन्न विवादों पर आंध्र प्रदेश की अदालतों का क्षेत्राधिकार होगा.",
      },
    ],
    [
      {
        type: "rich",
        parts: [
          { kind: "text", text: "इन नियमों के प्रश्न " },
          { kind: "email" },
          { kind: "text", text: " पर भेजे जा सकते हैं. आप " },
          { kind: "link", href: "/contact", text: "संपर्क पृष्ठ" },
          { kind: "text", text: " का भी उपयोग कर सकते हैं." },
        ],
      },
    ],
  ],
});

const privacyTe: LegalDocument = cloneWithTitles(privacyEn, {
  metaTitle: "గోప్యతా నిరాకరణ | {brand}",
  metaDescription: "Book-Radar ఖాతా, బుకింగ్ మరియు సెషన్ సమాచారాన్ని ఎలా సేకరిస్తుంది, ఉపయోగిస్తుంది, రక్షిస్తుంది అనేది చదవండి.",
  eyebrow: "గోప్యతా నిరాకరణ",
  title: "Book-Radar మీ సమాచారాన్ని",
  titleAccent: "ఎలా నిర్వహిస్తుంది.",
  lead: "Book-Radar ఏ సమాచారం సేకరిస్తుంది, ఎందుకు ఉపయోగిస్తుంది, ఆ వినియోగ పరిమితులు ఏమిటో ఈ గోప్యతా నిరాకరణ వివరిస్తుంది. చివరిగా నవీకరించినది {date}.",
  tocLabel: "గోప్యతా నిరాకరణ విషయాలు",
  sectionTitles: [
    "1. అవలోకనం",
    "2. మేము సేకరించే సమాచారం",
    "3. సమాచారాన్ని ఎలా ఉపయోగిస్తాము",
    "4. కుకీలు మరియు సెషన్లు",
    "5. అతిథి బ్రౌజింగ్",
    "6. బుకింగ్‌లు",
    "7. మూడవ పక్ష సేవలు",
    "8. పంచుకోవడం",
    "9. నిల్వ వ్యవధి",
    "10. భద్రత",
    "11. మీ ఎంపికలు",
    "12. పిల్లలు",
    "13. నమూనా డేటా",
    "14. మార్పులు",
    "15. సంప్రదింపు",
  ],
  sectionBodies: [
    [
      {
        type: "p",
        text: "Book-Radar తిరుపతి మరియు చిత్తూరు పాఠకుల కోసం గ్రంథాలయ అన్వేషణ డెమో. ఖాతాలు నడపడం, మిమ్మల్ని సైన్ ఇన్‌లో ఉంచడం, నమూనా బుకింగ్‌లు నమోదు చేయడం, సహాయ అభ్యర్థనలకు స్పందించడం కోసం అవసరమైన సమాచారాన్ని మాత్రమే సేకరిస్తాము.",
      },
      {
        type: "rich",
        parts: [
          {
            kind: "text",
            text: "Book-Radar ఉపయోగించడం, ఖాతా సృష్టించడం లేదా మాకు ఇమెయిల్ పంపడం ద్వారా మీరు ఈ గోప్యతా నిరాకరణను అంగీకరిస్తారు. అంగీకరించకపోతే సేవను ఉపయోగించడం ఆపండి. యాప్ వినియోగం మా ",
          },
          { kind: "link", href: "/terms", text: "నిబంధనలు మరియు షరతులు" },
          { kind: "text", text: " ద్వారా కూడా నడుస్తుంది." },
        ],
      },
    ],
    [
      { type: "p", text: "మీరు ఖాతా సృష్టించినప్పుడు లేదా నిర్వహించినప్పుడు మేము సేకరిస్తాము:" },
      {
        type: "ul",
        items: [
          "మీ పూర్తి పేరు",
          "మీ ఇమెయిల్ చిరునామా",
          "ప్రమాణీకరణ ప్రొవైడర్ హాష్‌గా నిల్వ చేసే మీ పాస్‌వర్డ్",
          "ఖాతా గుర్తింపులు, నిర్ధారణ స్థితి, ఖాతా సృష్టించిన తేదీ",
        ],
      },
      { type: "p", text: "మీరు నమూనా సీటు లేదా పుస్తకం రిజర్వ్ చేసినప్పుడు మేము ఇవి కూడా నిల్వ చేస్తాము:" },
      {
        type: "ul",
        items: [
          "మీరు ఏ గ్రంథాలయం, సీటు లేదా పుస్తకం బుక్ చేశారు",
          "బుకింగ్ సీటు కోసమా లేదా పుస్తకం కోసమా",
          "బుకింగ్ స్థితి, ప్రారంభ సమయం, ముగింపు సమయం",
        ],
      },
      {
        type: "p",
        text: "మీరు మాకు ఇమెయిల్ చేస్తే, మీరు రాసిన చిరునామా మరియు సందేశ విషయాలు మాకు అందుతాయి. చెల్లింపు వివరాలు, ప్రభుత్వ గుర్తింపు సంఖ్యలు లేదా ఖచ్చితమైన పరికర స్థానం మేము సేకరించము.",
      },
    ],
    [
      { type: "p", text: "ఖాతా మరియు బుకింగ్ సమాచారాన్ని మేము ఇందుకు ఉపయోగిస్తాము:" },
      {
        type: "ul",
        items: [
          "మీ ఖాతా సృష్టించడం మరియు సైన్ ఇన్ చేయడం",
          "నిర్ధారణ, పాస్‌వర్డ్ రీసెట్, ఖాతా సంబంధిత ఇమెయిల్‌లు పంపడం",
          "మీ ప్రస్తుత రిజర్వేషన్లు మరియు బుకింగ్ చరిత్ర చూపడం",
          "మీరు అడిగినప్పుడు ఖాతాలోని పేరు నవీకరించడం",
          "సహాయం, అభిప్రాయం లేదా ఖాతా ప్రశ్నలకు స్పందించడం",
          "సేవను దుర్వినియోగం నుండి రక్షించడం",
        ],
      },
      {
        type: "p",
        text: "మేము వ్యక్తిగత సమాచారాన్ని అమ్మము, ప్రకటనలు లేదా ప్రొఫైలింగ్ కోసం ఉపయోగించము.",
      },
    ],
    [
      {
        type: "p",
        text: "మీరు సైన్ ఇన్‌లో ఉండటానికి, సెషన్ రిఫ్రెష్ చేయడానికి, నా ఖాతా మరియు నా బుకింగ్‌లు వంటి సైన్ ఇన్ పేజీలకు చేరడానికి Book-Radar ప్రమాణీకరణ ప్రొవైడర్ సెషన్ కుకీలను ఉపయోగిస్తుంది.",
      },
      {
        type: "p",
        text: "సైన్ ఇన్ పనిచేయడానికి ఈ కుకీలు అవసరం. మీరు ఎంచుకున్న భాష నిలిచి ఉండేలా యాప్ భాషా ప్రాధాన్యత కుకీని కూడా నిల్వ చేస్తుంది. యాప్ ప్రకటన కుకీలు లేదా మూడవ పక్ష విశ్లేషణ కుకీలు ఉపయోగించదు. మీరు సైన్ అవుట్ చేస్తే సెషన్ ముగుస్తుంది. బ్రౌజర్‌లో కుకీలు క్లియర్ చేస్తే Book-Radar నుండి సైన్ అవుట్ అవుతారు మరియు భాష ఎంపిక ఇంగ్లీష్‌కు రీసెట్ అవుతుంది.",
      },
    ],
    [
      {
        type: "p",
        text: "ఖాతా లేకుండా గ్రంథాలయాలు వెతకవచ్చు, దారులు తెరవవచ్చు, నమూనా సీట్లు చూడవచ్చు, పుస్తకాలు వెతకవచ్చు. అతిథి శోధనలు యాప్‌లోనే ఉంటాయి, వ్యక్తిగత ప్రొఫైల్‌గా సేవ్ కావు.",
      },
      {
        type: "p",
        text: "మ్యాప్ దారులు తెరవడం లేదా పుస్తక కవర్ లోడ్ చేయడం కింద వివరించినట్లు మూడవ పక్ష సేవకు అభ్యర్థన పంపవచ్చు.",
      },
    ],
    [
      {
        type: "p",
        text: "సీటు మరియు పుస్తక రిజర్వేషన్లు మీ సైన్ ఇన్ ఖాతాకు అనుసంధానించబడతాయి. యాప్‌లో మీ బుకింగ్ చరిత్రను మీరు మాత్రమే చూడగలరు. ప్రస్తుత మరియు గత కార్యకలాపం సమీక్షించడానికి బుకింగ్ రికార్డుల్లో సమయాలు ఉంటాయి.",
      },
      {
        type: "p",
        text: "Book-Radarలోని బుకింగ్ ఈ డెమో కోసం నమూనా డేటా. ఇది ప్రజా గ్రంథాలయం ఉంచే అధికారిక రికార్డు కాదు.",
      },
    ],
    [
      { type: "p", text: "Book-Radar కొద్ది మూడవ పక్ష సేవలపై ఆధారపడుతుంది:" },
      {
        type: "ul",
        items: [
          "Supabase ఖాతాలు, సెషన్ డేటా, బుకింగ్ రికార్డులు నిల్వ చేస్తుంది మరియు ప్రమాణీకరణ ఇమెయిల్‌లు పంపుతుంది",
          "మీరు దారులు ఎంచుకున్నప్పుడు Google Maps తెరుచుకుంటుంది. ఆ సందర్శన Google స్వంత నిబంధనలు మరియు గోప్యతా పద్ధతుల ప్రకారం ఉంటుంది",
          "Open Library కొన్ని పుస్తక కవర్ చిత్రాలను అందిస్తుంది. సరిపోలే కవర్ చూపినప్పుడు మీ బ్రౌజర్ ఆ చిత్రాలను Open Library నుండి అభ్యర్థించవచ్చు",
        ],
      },
      {
        type: "p",
        text: "ఆ సేవలు తమ స్వంత విధానాల ప్రకారం సమాచారాన్ని ప్రాసెస్ చేస్తాయి. వాటి కుకీలు, లాగ్‌లు లేదా నిల్వపై మాకు నియంత్రణ లేదు.",
      },
    ],
    [
      {
        type: "p",
        text: "సేవను నడిపే ప్రొవైడర్లతో మాత్రమే, లేదా చట్టాన్ని పాటించడానికి, సేవను రక్షించడానికి, చెల్లుబాటు అయ్యే చట్టపరమైన అభ్యర్థనకు స్పందించడానికి అవసరమైనప్పుడు మాత్రమే వ్యక్తిగత సమాచారాన్ని పంచుకుంటాము.",
      },
      {
        type: "p",
        text: "యాప్‌లో కనిపించే గ్రంథాలయ పేర్లు, చిరునామాలు, నమూనా లభ్యత మీ వ్యక్తిగత సమాచారం కాదు. ఇతర సైన్ ఇన్ వినియోగదారులు నమూనా సీటు లేదా పుస్తకం తీసుకోబడిందని చూడవచ్చు, కానీ మీ పేరు, ఇమెయిల్ లేదా బుకింగ్ చరిత్ర చూడలేరు.",
      },
    ],
    [
      {
        type: "p",
        text: "ఖాతా యాక్టివ్‌గా ఉన్నంత కాలం ఖాతా వివరాలు మరియు బుకింగ్ చరిత్రను ఉంచుతాము, తద్వారా మీరు సైన్ ఇన్ చేసి గత రిజర్వేషన్లు సమీక్షించవచ్చు. మీ ప్రశ్నకు సమాధానం ఇవ్వడానికి అవసరమైనంత కాలం సహాయ ఇమెయిల్‌లు ఉంచుతాము.",
      },
      {
        type: "p",
        text: "ఖాతా లేదా సంబంధిత రికార్డులు తొలగించాలంటే, సాధ్యమైనప్పుడు ఖాతాలోని చిరునామా నుండి ఇమెయిల్ చేయండి. అభ్యర్థనను సమీక్షించి, ఉంచాల్సిన అవసరం లేని సమాచారాన్ని తొలగిస్తాము లేదా అనామకం చేస్తాము.",
      },
    ],
    [
      {
        type: "p",
        text: "పాస్‌వర్డ్‌లను ప్రమాణీకరణ ప్రొవైడర్ నిర్వహిస్తుంది; యాప్ వాటిని సాదా వచనంగా నిల్వ చేయదు. ఖాతా మరియు బుకింగ్ పేజీలకు సైన్ ఇన్ సెషన్ అవసరం, బుకింగ్ రికార్డులు సైన్ ఇన్ వినియోగదారికే పరిమితం.",
      },
      {
        type: "p",
        text: "ఏ ఆన్‌లైన్ సేవా పరిపూర్ణ భద్రతను హామీ ఇవ్వదు. మీ పాస్‌వర్డ్ గోప్యంగా ఉంచండి, భాగస్వామ్య పరికరాల్లో సైన్ అవుట్ చేయండి, మరొకరు మీ ఖాతాను ఉపయోగించారని అనుకుంటే మమ్మల్ని సంప్రదించండి.",
      },
    ],
    [
      { type: "p", text: "మీరు ఇవి చేయవచ్చు:" },
      {
        type: "ul",
        items: [
          "ఖాతా సృష్టించకుండా అతిథిగా చూడటం",
          "నా ఖాతా నుండి ఖాతాలోని పేరు నవీకరించడం",
          "ఖాతా సాధనాల నుండి పాస్‌వర్డ్ మార్చడం",
          "ప్రస్తుత సెషన్ ముగించడానికి సైన్ అవుట్ చేయడం",
          "ఇమెయిల్ ద్వారా ఖాతా సమాచారం సరిచేయమని లేదా తొలగించమని అడగడం",
        ],
      },
      {
        type: "p",
        text: "మీరు ఎప్పుడైనా Book-Radar ఉపయోగించడం ఆపవచ్చు. బ్రౌజర్‌లో సైట్ కుకీలు క్లియర్ చేస్తే స్థానిక సెషన్ తొలగుతుంది.",
      },
    ],
    [
      {
        type: "p",
        text: "మీకు 18 ఏళ్లు నిండకపోతే, తల్లిదండ్రులు లేదా సంరక్షకునితో మాత్రమే Book-Radar ఉపయోగించండి. మార్కెటింగ్ కోసం పిల్లల వ్యక్తిగత సమాచారాన్ని మేము తెలిసి సేకరించము. పిల్లవాడు ఖాతా సృష్టించాడని భావించే తల్లిదండ్రులు లేదా సంరక్షకుడు మమ్మల్ని సంప్రదించి ఖాతాను సమీక్షించమని అడగవచ్చు.",
      },
    ],
    [
      {
        type: "p",
        text: "గ్రంథాలయాల పేర్లు, చిరునామాలు, తెరిచే సమయాలు, మ్యాప్ పిన్‌లు నిజమైన ప్రజా గ్రంథాలయాలవి. సీటు సంఖ్యలు, పుస్తక కాపీలు, యాప్‌లోని రిజర్వేషన్లు నమూనా డేటా. Book-Radar ప్రత్యక్ష గ్రంథాలయ కేటలాగ్‌కు కనెక్ట్ కాదు మరియు మీ అధికారిక గ్రంథాలయ సభ్యత్వ రికార్డులను స్వీకరించదు.",
      },
      {
        type: "p",
        text: "ప్రయాణించే ముందు తెరిచే సమయాలు, సీటింగ్, పుస్తక లభ్యతను గ్రంథాలయంతో ఎల్లప్పుడూ నిర్ధారించండి.",
      },
    ],
    [
      {
        type: "p",
        text: "సేవ మారినప్పుడు మేము ఈ గోప్యతా నిరాకరణను నవీకరించవచ్చు. ఈ పేజీ పైభాగంలోని తేదీ తాజా సంస్కరణను చూపుతుంది. నవీకరణ తర్వాత Book-Radarను కొనసాగించడం సవరించిన నిరాకరణను మీరు అంగీకరిస్తున్నారని అర్థం.",
      },
    ],
    [
      {
        type: "rich",
        parts: [
          {
            kind: "text",
            text: "ఈ గోప్యతా నిరాకరణ గురించి ప్రశ్నలు లేదా మీ ఖాతా సమాచారం గురించి అభ్యర్థనలు ",
          },
          { kind: "email" },
          { kind: "text", text: "కు పంపవచ్చు. మీరు " },
          { kind: "link", href: "/contact", text: "సంప్రదింపు పేజీ" },
          { kind: "text", text: "ను కూడా ఉపయోగించవచ్చు." },
        ],
      },
    ],
  ],
});

const privacyHi: LegalDocument = cloneWithTitles(privacyEn, {
  metaTitle: "गोपनीयता अस्वीकरण | {brand}",
  metaDescription: "पढ़ें कि Book-Radar खाता, बुकिंग और सत्र जानकारी कैसे एकत्र, उपयोग और सुरक्षित करता है.",
  eyebrow: "गोपनीयता अस्वीकरण",
  title: "Book-Radar आपकी जानकारी",
  titleAccent: "कैसे संभालता है.",
  lead: "यह गोपनीयता अस्वीकरण बताता है कि Book-Radar कौन सी जानकारी एकत्र करता है, उसका उपयोग क्यों होता है, और उस उपयोग की सीमाएँ क्या हैं. अंतिम अपडेट {date}.",
  tocLabel: "गोपनीयता अस्वीकरण विषय सूची",
  sectionTitles: [
    "1. अवलोकन",
    "2. हम कौन सी जानकारी एकत्र करते हैं",
    "3. हम जानकारी का उपयोग कैसे करते हैं",
    "4. कुकीज़ और सत्र",
    "5. अतिथि ब्राउज़िंग",
    "6. बुकिंग",
    "7. तृतीय-पक्ष सेवाएँ",
    "8. साझा करना",
    "9. रखरखाव अवधि",
    "10. सुरक्षा",
    "11. आपके विकल्प",
    "12. बच्चे",
    "13. नमूना डेटा",
    "14. बदलाव",
    "15. संपर्क",
  ],
  sectionBodies: [
    [
      {
        type: "p",
        text: "Book-Radar तिरुपति और चित्तूर के पाठकों के लिए पुस्तकालय खोज डेमो है. हम केवल वही जानकारी एकत्र करते हैं जो खाते चलाने, आपको साइन इन रखने, नमूना बुकिंग दर्ज करने और सहायता अनुरोधों का उत्तर देने के लिए चाहिए.",
      },
      {
        type: "rich",
        parts: [
          {
            kind: "text",
            text: "Book-Radar का उपयोग करने, खाता बनाने या हमें ईमेल भेजने पर आप इस गोपनीयता अस्वीकरण को स्वीकार करते हैं. यदि आप सहमत नहीं हैं, तो सेवा का उपयोग बंद करें. ऐप का उपयोग हमारे ",
          },
          { kind: "link", href: "/terms", text: "नियम और शर्तों" },
          { kind: "text", text: " से भी कवर होता है." },
        ],
      },
    ],
    [
      { type: "p", text: "जब आप खाता बनाते या प्रबंधित करते हैं, हम यह एकत्र करते हैं:" },
      {
        type: "ul",
        items: [
          "आपका पूरा नाम",
          "आपका ईमेल पता",
          "आपका पासवर्ड, जिसे प्रमाणीकरण प्रदाता हैश के रूप में रखता है",
          "खाता पहचानकर्ता, पुष्टि स्थिति, और खाता बनने की तिथि",
        ],
      },
      { type: "p", text: "जब आप नमूना सीट या पुस्तक आरक्षित करते हैं, हम यह भी रखते हैं:" },
      {
        type: "ul",
        items: [
          "आपने कौन सा पुस्तकालय, सीट या पुस्तक बुक की",
          "बुकिंग सीट के लिए है या पुस्तक के लिए",
          "बुकिंग स्थिति, प्रारंभ समय और समाप्ति समय",
        ],
      },
      {
        type: "p",
        text: "यदि आप हमें ईमेल करते हैं, तो हमें वह पता और आपके संदेश की सामग्री मिलती है. हम भुगतान विवरण, सरकारी पहचान संख्या या सटीक डिवाइस स्थान एकत्र नहीं करते.",
      },
    ],
    [
      { type: "p", text: "हम खाता और बुकिंग जानकारी का उपयोग इन कामों के लिए करते हैं:" },
      {
        type: "ul",
        items: [
          "आपका खाता बनाना और साइन इन करना",
          "पुष्टि, पासवर्ड-रीसेट और खाते से जुड़े ईमेल भेजना",
          "आपके वर्तमान आरक्षण और बुकिंग इतिहास दिखाना",
          "जब आप कहें तो खाते का नाम अपडेट करना",
          "सहायता, प्रतिक्रिया या खाते के प्रश्नों का उत्तर देना",
          "सेवा को दुरुपयोग से बचाना",
        ],
      },
      {
        type: "p",
        text: "हम व्यक्तिगत जानकारी नहीं बेचते, और विज्ञापन या प्रोफाइलिंग के लिए उसका उपयोग नहीं करते.",
      },
    ],
    [
      {
        type: "p",
        text: "Book-Radar प्रमाणीकरण प्रदाता की सत्र कुकीज़ का उपयोग करता है ताकि आप साइन इन रह सकें, सत्र रीफ़्रेश हो सके, और मेरा खाता तथा मेरी बुकिंग जैसे साइन-इन पृष्ठ खुल सकें.",
      },
      {
        type: "p",
        text: "साइन इन काम करने के लिए ये कुकीज़ आवश्यक हैं. ऐप भाषा वरीयता कुकी भी रखता है ताकि आपकी चुनी भाषा बनी रहे. ऐप विज्ञापन कुकीज़ या तृतीय-पक्ष एनालिटिक्स कुकीज़ का उपयोग नहीं करता. साइन आउट करने पर सत्र समाप्त होता है. ब्राउज़र में कुकीज़ साफ़ करने पर आप Book-Radar से साइन आउट हो जाएँगे और भाषा विकल्प अंग्रेज़ी पर रीसेट हो जाएगा.",
      },
    ],
    [
      {
        type: "p",
        text: "बिना खाते के आप पुस्तकालय खोज सकते हैं, दिशा खोल सकते हैं, नमूना सीटें देख सकते हैं और पुस्तकें खोज सकते हैं. अतिथि खोजें ऐप में रहती हैं और व्यक्तिगत प्रोफ़ाइल के रूप में सहेजी नहीं जातीं.",
      },
      {
        type: "p",
        text: "मानचित्र दिशा खोलने या पुस्तक कवर लोड करने पर नीचे बताए अनुसार तृतीय-पक्ष सेवा को अनुरोध जा सकता है.",
      },
    ],
    [
      {
        type: "p",
        text: "सीट और पुस्तक आरक्षण आपके साइन-इन खाते से जुड़े होते हैं. ऐप में आपका बुकिंग इतिहास केवल आप देख सकते हैं. वर्तमान और पिछली गतिविधि देखने के लिए बुकिंग रिकॉर्ड में समय शामिल होता है.",
      },
      {
        type: "p",
        text: "Book-Radar में बुकिंग इस डेमो के लिए नमूना डेटा है. यह सार्वजनिक पुस्तकालय द्वारा रखा गया आधिकारिक रिकॉर्ड नहीं है.",
      },
    ],
    [
      { type: "p", text: "Book-Radar कुछ तृतीय-पक्ष सेवाओं पर निर्भर करता है:" },
      {
        type: "ul",
        items: [
          "Supabase खाते, सत्र डेटा और बुकिंग रिकॉर्ड रखता है, और प्रमाणीकरण ईमेल भेजता है",
          "जब आप दिशा चुनते हैं तो Google Maps खुलता है. वह यात्रा Google के अपने नियमों और गोपनीयता अभ्यासों से कवर होती है",
          "Open Library कुछ पुस्तक कवर चित्र देता है. मेल खाता कवर दिखने पर आपका ब्राउज़र वे चित्र Open Library से माँग सकता है",
        ],
      },
      {
        type: "p",
        text: "वे सेवाएँ अपनी नीतियों के अनुसार जानकारी संसाधित करती हैं. उनकी कुकीज़, लॉग या रखरखाव पर हमारा नियंत्रण नहीं है.",
      },
    ],
    [
      {
        type: "p",
        text: "हम व्यक्तिगत जानकारी केवल उन प्रदाताओं के साथ साझा करते हैं जो सेवा चलाते हैं, या जब कानून का पालन करने, सेवा की रक्षा करने, या वैध कानूनी अनुरोध का उत्तर देने के लिए ऐसा करना आवश्यक हो.",
      },
      {
        type: "p",
        text: "ऐप में दिखने वाले पुस्तकालय नाम, पते और नमूना उपलब्धता आपकी व्यक्तिगत जानकारी नहीं हैं. अन्य साइन-इन उपयोगकर्ता देख सकते हैं कि कोई नमूना सीट या पुस्तक ली गई है, लेकिन वे आपका नाम, ईमेल या बुकिंग इतिहास नहीं देख सकते.",
      },
    ],
    [
      {
        type: "p",
        text: "जब तक खाता सक्रिय रहता है, हम खाता विवरण और बुकिंग इतिहास रखते हैं, ताकि आप साइन इन कर सकें और पिछले आरक्षण देख सकें. सहायता ईमेल आपके प्रश्न का उत्तर देने के लिए आवश्यक समय तक रखे जाते हैं.",
      },
      {
        type: "p",
        text: "यदि आप खाता या संबंधित रिकॉर्ड हटवाना चाहते हैं, तो संभव हो तो खाते वाले पते से ईमेल करें. हम अनुरोध की समीक्षा करेंगे और वह जानकारी हटाएँगे या अनाम करेंगे जिसे रखने की आवश्यकता नहीं है.",
      },
    ],
    [
      {
        type: "p",
        text: "पासवर्ड प्रमाणीकरण प्रदाता संभालता है और ऐप उन्हें सादे पाठ में नहीं रखता. खाता और बुकिंग पृष्ठों के लिए साइन-इन सत्र चाहिए, और बुकिंग रिकॉर्ड साइन-इन उपयोगकर्ता तक सीमित रहते हैं.",
      },
      {
        type: "p",
        text: "कोई ऑनलाइन सेवा पूर्ण सुरक्षा का वादा नहीं कर सकती. पासवर्ड गोपनीय रखें, साझा डिवाइस पर साइन आउट करें, और यदि आपको लगे कि किसी और ने आपका खाता उपयोग किया है तो हमसे संपर्क करें.",
      },
    ],
    [
      { type: "p", text: "आप यह कर सकते हैं:" },
      {
        type: "ul",
        items: [
          "बिना खाता बनाए अतिथि के रूप में देखना",
          "मेरा खाता से खाते का नाम अपडेट करना",
          "खाता उपकरणों से पासवर्ड बदलना",
          "वर्तमान सत्र समाप्त करने के लिए साइन आउट करना",
          "ईमेल द्वारा खाता जानकारी सुधारने या हटाने के लिए कहना",
        ],
      },
      {
        type: "p",
        text: "आप कभी भी Book-Radar का उपयोग बंद कर सकते हैं. ब्राउज़र में साइट कुकीज़ साफ़ करने से स्थानीय सत्र हट जाता है.",
      },
    ],
    [
      {
        type: "p",
        text: "यदि आपकी आयु 18 वर्ष से कम है, तो Book-Radar का उपयोग केवल माता-पिता या अभिभावक के साथ करें. हम विपणन के लिए बच्चों की व्यक्तिगत जानकारी जानबूझकर एकत्र नहीं करते. माता-पिता या अभिभावक, जिन्हें लगे कि किसी बच्चे ने खाता बनाया है, हमसे संपर्क कर खाते की समीक्षा माँग सकते हैं.",
      },
    ],
    [
      {
        type: "p",
        text: "पुस्तकालय के नाम, पते, खुलने का समय और मानचित्र पिन वास्तविक सार्वजनिक पुस्तकालयों के हैं. सीट संख्या, पुस्तक प्रतियाँ और ऐप में आरक्षण नमूना डेटा हैं. Book-Radar किसी लाइव पुस्तकालय कैटलॉग से नहीं जुड़ता और आपकी आधिकारिक पुस्तकालय सदस्यता रिकॉर्ड प्राप्त नहीं करता.",
      },
      {
        type: "p",
        text: "यात्रा से पहले खुलने का समय, बैठने की व्यवस्था और पुस्तक उपलब्धता पुस्तकालय से हमेशा पुष्टि करें.",
      },
    ],
    [
      {
        type: "p",
        text: "सेवा बदलने पर हम इस गोपनीयता अस्वीकरण को अपडेट कर सकते हैं. इस पृष्ठ के ऊपर की तिथि नवीनतम संस्करण दिखाती है. अपडेट के बाद Book-Radar का उपयोग जारी रखना संशोधित अस्वीकरण की स्वीकृति माना जाएगा.",
      },
    ],
    [
      {
        type: "rich",
        parts: [
          {
            kind: "text",
            text: "इस गोपनीयता अस्वीकरण के प्रश्न, या आपके खाते की जानकारी के अनुरोध, ",
          },
          { kind: "email" },
          { kind: "text", text: " पर भेजे जा सकते हैं. आप " },
          { kind: "link", href: "/contact", text: "संपर्क पृष्ठ" },
          { kind: "text", text: " का भी उपयोग कर सकते हैं." },
        ],
      },
    ],
  ],
});

const termsByLocale: Record<Locale, LegalDocument> = {
  en: termsEn,
  te: termsTe,
  hi: termsHi,
};

const privacyByLocale: Record<Locale, LegalDocument> = {
  en: privacyEn,
  te: privacyTe,
  hi: privacyHi,
};

export function getTermsDocument(locale: Locale): LegalDocument {
  return termsByLocale[locale];
}

export function getPrivacyDocument(locale: Locale): LegalDocument {
  return privacyByLocale[locale];
}
