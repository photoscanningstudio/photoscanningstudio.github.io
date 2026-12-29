// Photo Scanning Studio Chatbot v2 — shared, reviewed business answers.
var PSS_FAQ = [
  {
    "q": "How much does photo scanning cost?",
    "a": "The first 1,000 prints are $0.25 each, the next 1,000 are $0.23 each, and each print over 2,000 is $0.20. For example, 1,000 prints cost $250 and 2,500 cost $580. 35mm slides and 35mm negative frames are $0.45 each flat. There's a $50 minimum on any combined order, and photo-print scans include a free enhanced copy.",
    "k": [
      "cost",
      "price",
      "prices",
      "pricing",
      "how much",
      "rate",
      "fee",
      "quote",
      "total",
      "what does it cost"
    ],
    "cat": "pricing"
  },
  {
    "q": "How much for 35mm slides?",
    "a": "35mm slides are $0.45 each, whether they're cardboard or plastic mounted. We don't scan 120, 110, or sheet film — only 35mm. The $50 order minimum applies.",
    "k": [
      "slide cost",
      "slide price",
      "slides cost",
      "slides price",
      "how much slides",
      "kodachrome",
      "ektachrome",
      "slide pricing",
      "price slides"
    ],
    "cat": "pricing"
  },
  {
    "q": "How much for negatives?",
    "a": "Each individual picture on a 35mm negative strip is $0.45. Count frames, not strips. We only do 35mm — not 120, 110, or sheet film. The $50 order minimum applies.",
    "k": [
      "negative cost",
      "negatives cost",
      "negative price",
      "negatives price",
      "how much negatives",
      "film strip",
      "film strips",
      "price negatives"
    ],
    "cat": "pricing"
  },
  {
    "q": "Is there a minimum order?",
    "a": "Yes — $50 minimum on any order. That can be any combination of photo prints, 35mm slides, and 35mm negatives. If you only have a few special images, just reach out and we'll figure out the best way to help.",
    "k": [
      "minimum",
      "min",
      "smallest",
      "fewest",
      "just a few",
      "only a few",
      "tiny order",
      "small order",
      "minimum order"
    ],
    "cat": "pricing"
  },
  {
    "q": "Do you charge extra for Polaroids?",
    "a": "Nope! Polaroids scan at the regular per-photo rate — no upcharge. Large-format prints up to 8.5 × 11 inches also scan at the regular rate.",
    "k": [
      "polaroid cost",
      "polaroid price",
      "polaroids cost",
      "polaroids price",
      "large photos",
      "big prints",
      "8x10",
      "extra polaroid"
    ],
    "cat": "pricing"
  },
  {
    "q": "What does USB delivery cost?",
    "a": "USB delivery is $10 (we provide the drive). You can also bring your own USB and we'll load it for free. Cloud delivery is always free.",
    "k": [
      "usb cost",
      "usb price",
      "flash drive cost",
      "thumb drive cost",
      "memory stick price",
      "usb fee",
      "usb charge"
    ],
    "cat": "pricing"
  },
  {
    "q": "How much is cloud delivery?",
    "a": "Free! We send a private cloud link that stays active for about a month so you can download everything at your pace.",
    "k": [
      "cloud cost",
      "cloud price",
      "online cost",
      "online delivery",
      "download cost",
      "cloud delivery"
    ],
    "cat": "pricing"
  },
  {
    "q": "Do you have bulk discounts?",
    "a": "The standard print-volume tiers are shown in our pricing section. Text Dan to ask about any current offers; this guide does not promise additional discounts.",
    "k": [
      "bulk discount",
      "large order",
      "wholesale",
      "big project",
      "thousands",
      "many photos",
      "high volume",
      "discount",
      "sale",
      "deal",
      "cheaper"
    ],
    "cat": "pricing"
  },
  {
    "q": "Are there hidden fees?",
    "a": "The first 1,000 prints are $0.25 each, the next 1,000 are $0.23 each, and each print over 2,000 is $0.20. For example, 1,000 prints cost $250 and 2,500 cost $580. 35mm slides and 35mm negative frames are $0.45 each. The $50 minimum applies to the combined order. Cloud delivery is free and printed photos include a second enhanced copy; USB is $10. Album work, pickup, and shipping are confirmed separately before work begins.",
    "k": [
      "hidden fees",
      "extra fees",
      "additional cost",
      "surprise charges",
      "fine print",
      "hidden cost",
      "tax"
    ],
    "cat": "pricing"
  },
  {
    "q": "How much for an album?",
    "a": "Loose photos are fastest and most affordable. Album removal and hand-scanning can add labor. Stuck photos and extra-large albums need an individual estimate. Do not force photos off a page. Send Dan a photo of your albums for a quote before work begins.",
    "k": [
      "album price",
      "album cost",
      "album fee",
      "scrapbook cost",
      "binder cost",
      "sticky album",
      "magnetic album",
      "album charge"
    ],
    "cat": "pricing"
  },
  {
    "q": "Can you give me an estimate?",
    "a": "Sure! The fastest way is the price calculator on the homepage (just plug in your photo, slide, and negative counts). For albums, rush jobs, slideshows, or restoration, text Dan at 716-713-6537 with a quick description for a custom estimate.",
    "k": [
      "estimate",
      "quote",
      "ballpark",
      "rough price",
      "approximately",
      "about how much",
      "calculator",
      "custom quote"
    ],
    "cat": "pricing"
  },
  {
    "q": "Why is there a $50 minimum?",
    "a": "The $50 minimum covers setup, careful handling, scanning time, file delivery, and return of your originals. For projects under the minimum we still take great care — it just means the per-photo rate works out higher. For special small projects, text Dan and we'll talk it through.",
    "k": [
      "why minimum",
      "why 50",
      "minimum reason",
      "why is there a minimum"
    ],
    "cat": "pricing"
  },
  {
    "q": "What do you scan?",
    "a": "Loose printed photos (up to 8.5 × 11 inches), Polaroids, 35mm slides (cardboard or plastic mounted), and 35mm negatives (film strips). We can work from albums for an extra labor fee. We don't scan 120, 110, or sheet film — see our DIY Tools section for a recommended home scanner.",
    "k": [
      "what do you scan",
      "what types",
      "types of photos",
      "what can you scan",
      "what kinds",
      "media",
      "formats",
      "what we scan"
    ],
    "cat": "services"
  },
  {
    "q": "Do you scan slides?",
    "a": "Yes! 35mm slides (cardboard or plastic mounted) at $0.45 each, with a $50 order minimum. We don't scan 120, 110, or sheet film — only 35mm.",
    "k": [
      "scan slides",
      "slide scanning",
      "slides yes",
      "kodachrome",
      "ektachrome",
      "carousel",
      "slide tray",
      "do you do slides"
    ],
    "cat": "services"
  },
  {
    "q": "Do you scan negatives?",
    "a": "Yes — 35mm negatives at $0.45 per individual frame, not per strip, with a $50 order minimum. We don't scan 120, 110, or sheet film. For those, see our DIY Tools section: https://www.amazon.com/dp/B0FHDDP3P2?tag=photoscanningstudio-20",
    "k": [
      "scan negatives",
      "negative scanning",
      "do negatives",
      "film",
      "film strip",
      "negs",
      "do you do negatives"
    ],
    "cat": "services"
  },
  {
    "q": "Do you scan 120 film?",
    "a": "We do not scan 120, 110, or sheet film. Our film service covers 35mm slides and 35mm film-strip negatives. If you explore a DIY scanner, check its specifications for your exact format: https://www.amazon.com/dp/B0FHDDP3P2?tag=photoscanningstudio-20 (affiliate link).",
    "k": [
      "120",
      "120 film",
      "medium format",
      "6x6",
      "6x7",
      "6x9",
      "brownie",
      "tlr",
      "mamiya",
      "rolleiflex",
      "square negative"
    ],
    "cat": "services"
  },
  {
    "q": "Do you scan 110 film?",
    "a": "No, we only do 35mm. For 110 (instamatic) film, here's a home scanner that handles multiple formats: https://www.amazon.com/dp/B0FHDDP3P2?tag=photoscanningstudio-20 (affiliate link).",
    "k": [
      "110",
      "110 film",
      "instamatic",
      "pocket camera"
    ],
    "cat": "services"
  },
  {
    "q": "Do you scan sheet film?",
    "a": "No, we only do 35mm in-house. For 4x5, 8x10, or other large-format sheet film, you'd want a specialty lab or a home scanner: https://www.amazon.com/dp/B0FHDDP3P2?tag=photoscanningstudio-20",
    "k": [
      "sheet film",
      "4x5",
      "8x10",
      "large format negative",
      "press camera"
    ],
    "cat": "services"
  },
  {
    "q": "Do you scan Polaroids?",
    "a": "Yes! Polaroids scan beautifully at the regular per-photo rate — no upcharge. They scan best when they're loose (not stuck in albums).",
    "k": [
      "polaroid",
      "polaroids",
      "instant",
      "sx-70",
      "fuji instant",
      "scan polaroid"
    ],
    "cat": "services"
  },
  {
    "q": "Can you scan large photos?",
    "a": "Yes — up to 8.5 × 11 inches, which covers most large family portraits, wedding photos, and 8x10 prints. Priced at the standard per-photo rate. Anything bigger is case-by-case, so contact Dan first and describe the size.",
    "k": [
      "large photo",
      "big photo",
      "8x10",
      "11x14",
      "oversized",
      "wedding portrait",
      "jumbo"
    ],
    "cat": "services"
  },
  {
    "q": "Do you scan documents?",
    "a": "We focus on photos, slides, and negatives. For occasional documents mixed in with a photo project, we can usually scan them at the per-photo rate. For dedicated document scanning, you'd want a specialist.",
    "k": [
      "document",
      "documents",
      "papers",
      "letters paper",
      "certificate",
      "scan document"
    ],
    "cat": "services"
  },
  {
    "q": "Do you scan old letters or postcards?",
    "a": "Yes — they come out beautifully at the per-photo rate. Old handwriting, postmarks, and stamps all preserve nicely at 600 DPI.",
    "k": [
      "letter",
      "letters",
      "postcard",
      "postcards",
      "handwriting",
      "correspondence"
    ],
    "cat": "services"
  },
  {
    "q": "Do you do photo restoration?",
    "a": "Automatic color, contrast, and clarity enhancement is included with scanning. Tears, missing details, colorization, and other restoration requests need a separate assessment. Text Dan at 716-713-6537 with your project details so he can confirm what is possible and the cost before work begins.",
    "k": [
      "restoration",
      "restore",
      "repair",
      "fix",
      "fixing",
      "damaged",
      "tear",
      "torn",
      "missing",
      "crack",
      "faded photo",
      "photo restoration"
    ],
    "cat": "services"
  },
  {
    "q": "Can you colorize black and white photos?",
    "a": "Automatic enhancement is included with photo scanning. For colorization or restoration, send Dan a picture for an individual assessment before booking.",
    "k": [
      "color",
      "colorize",
      "colorization",
      "black and white",
      "b&w",
      "add color",
      "colour",
      "colourize"
    ],
    "cat": "services"
  },
  {
    "q": "Do you scan VHS or video tapes?",
    "a": "Not in-house. Two recommendations: If you have a working VCR, this USB capture device handles VHS at home: https://www.amazon.com/dp/B0C2H3Y9KB?tag=photoscanningstudio-20. If you don't have a VCR or have a lot of tapes, this mail-in transfer service handles VHS, Hi8, Video8, 8mm, VHS-C, and MiniDV: https://www.amazon.com/dp/B07VRYL9K9?tag=photoscanningstudio-20",
    "k": [
      "vhs",
      "videotape",
      "video tape",
      "tape",
      "camcorder",
      "cassette",
      "hi8",
      "video8",
      "8mm",
      "minidv",
      "vhs-c",
      "betamax",
      "scan tape"
    ],
    "cat": "video"
  },
  {
    "q": "Do you do 8mm film reels?",
    "a": "We don't do film reels (8mm, Super 8, 16mm) in-house. For those, a specialty film-transfer service is your best bet. If you also have photo prints, slides, or 35mm negatives to do alongside, we'd happily handle those.",
    "k": [
      "8mm film",
      "super 8",
      "16mm",
      "film reel",
      "movie reel",
      "home movie",
      "reel",
      "cine film"
    ],
    "cat": "video"
  },
  {
    "q": "What resolution do you scan at?",
    "a": "Photo prints are scanned at 600 DPI. You receive the scan and a second automatically enhanced copy. Results depend on the original. Ask Dan to confirm resolution or format needs for slides, negatives, or special projects.",
    "k": [
      "dpi",
      "resolution",
      "ppi",
      "quality",
      "high res",
      "high resolution",
      "sharp",
      "detail",
      "detailed",
      "what dpi",
      "scan dpi",
      "dpi scan",
      "what resolution",
      "scanning resolution",
      "scan resolution",
      "dots per inch",
      "pixels",
      "megapixels",
      "scan quality",
      "scanning quality"
    ],
    "cat": "quality"
  },
  {
    "q": "What file format do you deliver?",
    "a": "Standard photo delivery is JPG. If you need TIFF or another format, ask Dan before booking so he can confirm whether it is available.",
    "k": [
      "file format",
      "jpg",
      "jpeg",
      "tiff",
      "png",
      "raw",
      "format",
      "file type",
      "file"
    ],
    "cat": "quality"
  },
  {
    "q": "Will the scans look better than the originals?",
    "a": "Photo prints are scanned at 600 DPI. You receive the scan and a second automatically enhanced copy. Results depend on the original. Ask Dan to confirm resolution or format needs for slides, negatives, or special projects.",
    "k": [
      "look better",
      "quality of scan",
      "enhancement",
      "improve",
      "cleaner",
      "better than original",
      "quality difference"
    ],
    "cat": "quality"
  },
  {
    "q": "Do you remove dust or scratches?",
    "a": "Automatic color, contrast, and clarity enhancement is included with scanning. Tears, missing details, colorization, and other restoration requests need a separate assessment. Text Dan at 716-713-6537 with your project details so he can confirm what is possible and the cost before work begins.",
    "k": [
      "dust",
      "scratch",
      "scratches",
      "mark",
      "marks",
      "blemish",
      "spot",
      "clean",
      "scuff"
    ],
    "cat": "quality"
  },
  {
    "q": "How long does scanning take?",
    "a": "Most projects take 5–10 days, depending on the collection. Shipping adds time for mail-in orders. Dan confirms timing for your project.",
    "k": [
      "how long",
      "turnaround",
      "time",
      "duration",
      "wait",
      "ready",
      "when done",
      "days",
      "weeks",
      "quick",
      "how fast",
      "when finished"
    ],
    "cat": "timing"
  },
  {
    "q": "Can you rush a project?",
    "a": "Rush service may be available for an extra fee, depending on our schedule and the size of your project. If you have a firm date (birthday, anniversary, memorial), mention it when you reach out so we can tell you what's realistic before you commit.",
    "k": [
      "rush",
      "fast",
      "quick",
      "hurry",
      "expedite",
      "emergency",
      "deadline",
      "asap",
      "tomorrow",
      "expedited"
    ],
    "cat": "timing"
  },
  {
    "q": "Can you finish by a specific date?",
    "a": "Tell Dan your deadline and a rough project size. He will confirm availability before you commit; urgent completion is not guaranteed.",
    "k": [
      "specific date",
      "deadline",
      "need by",
      "by christmas",
      "by mothers day",
      "by birthday",
      "funeral date",
      "memorial date"
    ],
    "cat": "timing"
  },
  {
    "q": "Can I drop off my photos?",
    "a": "Local pickup and drop-off are available by appointment in the Hamburg/Buffalo area. Text Dan at 716-713-6537 with your town to confirm availability and any pickup cost before booking.",
    "k": [
      "drop off",
      "dropoff",
      "drop-off",
      "bring",
      "deliver to you",
      "stop by",
      "local",
      "drop off photos"
    ],
    "cat": "pickup"
  },
  {
    "q": "Do you pick up photos?",
    "a": "Local pickup and drop-off are available by appointment in the Hamburg/Buffalo area. Text Dan at 716-713-6537 with your town to confirm availability and any pickup cost before booking.",
    "k": [
      "pickup",
      "pick up",
      "collect",
      "come get",
      "come pick",
      "grab",
      "offer pickup",
      "do pickup",
      "pickup service",
      "pickup option",
      "pickup available",
      "do you pickup"
    ],
    "cat": "pickup"
  },
  {
    "q": "Where are you located?",
    "a": "Photo Scanning Studio is at 5309 Roberts Road, Hamburg, NY 14075. Visits are by appointment. Text Dan at 716-713-6537 to arrange a time.",
    "k": [
      "where",
      "location",
      "address",
      "find you",
      "studio",
      "store",
      "shop",
      "based",
      "situated",
      "located",
      "directions",
      "map"
    ],
    "cat": "location"
  },
  {
    "q": "Do you have a storefront?",
    "a": "Photo Scanning Studio is at 5309 Roberts Road, Hamburg, NY 14075. Visits are by appointment. Text Dan at 716-713-6537 to arrange a time.",
    "k": [
      "storefront",
      "store",
      "shop",
      "retail",
      "walk in",
      "walk-in",
      "walkin",
      "commercial",
      "brick and mortar"
    ],
    "cat": "location"
  },
  {
    "q": "What's your service area?",
    "a": "Local pickup and drop-off are available by appointment in the Hamburg/Buffalo area. Text Dan at 716-713-6537 with your town to confirm availability and any pickup cost before booking.",
    "k": [
      "service area",
      "do you serve",
      "cover area",
      "local area",
      "wny",
      "western new york",
      "buffalo area",
      "erie county",
      "what towns",
      "cities"
    ],
    "cat": "pickup"
  },
  {
    "q": "What are your hours?",
    "a": "Photo Scanning Studio is at 5309 Roberts Road, Hamburg, NY 14075. Visits are by appointment. Text Dan at 716-713-6537 to arrange a time.",
    "k": [
      "hours",
      "when open",
      "schedule",
      "appointment",
      "open",
      "close",
      "what time",
      "business hours",
      "operating hours",
      "time of day",
      "when are you open"
    ],
    "cat": "location"
  },
  {
    "q": "Can I mail in my photos?",
    "a": "Absolutely — we have customers all over the U.S. Pack them snugly between cardboard inserts in a sturdy box with your contact info, and ship with tracking. Text Dan first at 716-713-6537 to confirm the project and get the shipping address. We return everything with tracking after scanning.",
    "k": [
      "mail",
      "mail in",
      "mailing",
      "ship",
      "shipping",
      "send",
      "post",
      "postage",
      "fedex",
      "ups",
      "usps",
      "package",
      "by mail"
    ],
    "cat": "shipping"
  },
  {
    "q": "How should I pack my photos for shipping?",
    "a": "Use a sturdy box (not an envelope). Put cardboard inserts above and below the stack so they can't bend. Slip a Ziploc around fragile items. Include a note with your name, phone, email, and project description. Always ship with tracking, and consider insurance for valuable items.",
    "k": [
      "pack",
      "packing",
      "how to pack",
      "shipping prep",
      "box",
      "wrap",
      "bubble wrap",
      "cardboard",
      "insurance",
      "packaging"
    ],
    "cat": "shipping"
  },
  {
    "q": "Where do I send my photos?",
    "a": "Text Dan at 716-713-6537 or use the contact form before mailing, and we'll send you the shipping address along with packing tips. That way we know to expect your package and can confirm safe arrival.",
    "k": [
      "mailing address",
      "ship to",
      "send to",
      "where mail",
      "mail address",
      "what address"
    ],
    "cat": "shipping"
  },
  {
    "q": "Do you ship internationally?",
    "a": "Mail-in service is offered nationwide in the U.S. Contact Dan before considering any international shipment.",
    "k": [
      "international",
      "canada",
      "mexico",
      "overseas",
      "abroad",
      "outside us",
      "foreign",
      "worldwide"
    ],
    "cat": "shipping"
  },
  {
    "q": "How should I prepare my photos?",
    "a": "You do not need a perfectly organized collection to start. Keep existing groups together and add notes if helpful. Do not force apart stuck photos or remove tape if it might damage the image. Text Dan a picture first for advice.",
    "k": [
      "prepare",
      "preparation",
      "organize",
      "sort",
      "ready",
      "prep",
      "setup",
      "beforehand",
      "get ready"
    ],
    "cat": "prep"
  },
  {
    "q": "What about photos in albums?",
    "a": "Loose photos are fastest and most affordable. Album removal and hand-scanning can add labor. Stuck photos and extra-large albums need an individual estimate. Do not force photos off a page. Send Dan a photo of your albums for a quote before work begins.",
    "k": [
      "album",
      "albums",
      "scrapbook",
      "binder",
      "sleeves",
      "magnetic",
      "sticky",
      "glued",
      "stuck",
      "attached",
      "scrapbooks"
    ],
    "cat": "prep"
  },
  {
    "q": "My photos have writing on the back. Will I lose it?",
    "a": "Tell Dan which photos have names, dates, or notes on the back. He can confirm how to preserve that information as part of your quote.",
    "k": [
      "writing",
      "back",
      "backs",
      "caption",
      "dates",
      "names",
      "both sides",
      "handwritten",
      "note",
      "writing on back"
    ],
    "cat": "prep"
  },
  {
    "q": "Some of my photos are damaged. Can you still scan them?",
    "a": "Yes — we routinely scan curled, torn, faded, or fragile prints. Very delicate items might need the flatbed instead of the high-speed scanner, but they're safe with us. Text Dan a picture of the worst one and he'll tell you what to expect.",
    "k": [
      "damaged",
      "fragile",
      "delicate",
      "torn",
      "tear",
      "ripped",
      "faded",
      "crack",
      "cracked",
      "old",
      "worn",
      "brittle",
      "curled"
    ],
    "cat": "prep"
  },
  {
    "q": "Do you need them sorted in any particular order?",
    "a": "Loose order is great — by decade, event, or person if you can. We scan in the order you give them and keep that order in the file naming. Don't stress about perfection though — we can help with grouping.",
    "k": [
      "sort",
      "sorted",
      "order",
      "organize",
      "grouped",
      "sequence",
      "arrangement",
      "sorting"
    ],
    "cat": "prep"
  },
  {
    "q": "How will I get my digital photos?",
    "a": "Two options, combinable. Cloud delivery is free — a private link active for about a month so you can download at your pace. USB delivery is $10 (we provide it) — or bring your own and we'll load it free.",
    "k": [
      "delivery",
      "receive",
      "get my photos",
      "how do i get",
      "download",
      "files",
      "digital files",
      "how delivered",
      "get scans"
    ],
    "cat": "delivery"
  },
  {
    "q": "How long does the cloud link stay active?",
    "a": "About a month after you receive it. Plenty of time to download to your computer, copy to a USB or external drive, share with family, and back up wherever else you want. Need an extension? Just text Dan.",
    "k": [
      "cloud expiration",
      "cloud link",
      "how long link",
      "online link",
      "download window",
      "expire",
      "expires",
      "link active"
    ],
    "cat": "delivery"
  },
  {
    "q": "Can I get my photos on a DVD?",
    "a": "DVD isn't standard — most laptops and phones don't have DVD drives anymore, and the files are usually too large for a single DVD. We default to USB or cloud. If you have a specific reason you need a DVD, mention it when you book.",
    "k": [
      "dvd",
      "disc",
      "cd",
      "burn",
      "disk",
      "optical"
    ],
    "cat": "delivery"
  },
  {
    "q": "Can I share my scans with family?",
    "a": "Absolutely — that's the whole point. Cloud delivery gives you a shareable link. From your USB or computer, you can re-share via email, text, Dropbox, Google Photos, iCloud — wherever your family is.",
    "k": [
      "share",
      "sharing",
      "send to family",
      "share with family",
      "email photos",
      "forward",
      "family share"
    ],
    "cat": "delivery"
  },
  {
    "q": "Do you make slideshows?",
    "a": "Yes — custom photo slideshows with music are one of our specialties. Birthdays, anniversaries, memorials, military tributes, weddings, graduations, retirements — we combine your old printed photos with digital images into a beautiful video presentation. Pricing is custom. Text Dan with the occasion and a rough photo count for a quote.",
    "k": [
      "slideshow",
      "slideshows",
      "video",
      "montage",
      "tribute",
      "presentation",
      "video memory",
      "make slideshow",
      "custom slideshow",
      "photo slideshow",
      "slideshow service"
    ],
    "cat": "slideshow"
  },
  {
    "q": "How much does a slideshow cost?",
    "a": "Slideshows are quoted individually because they vary so much — number of photos, length, music, transitions, and how much scanning is involved. Text Dan at 716-713-6537 with the occasion and a rough photo estimate for a quote.",
    "k": [
      "slideshow cost",
      "slideshow price",
      "video cost",
      "montage price",
      "tribute cost",
      "slideshow fee",
      "how much slideshow"
    ],
    "cat": "slideshow"
  },
  {
    "q": "How long is a typical slideshow?",
    "a": "Most slideshows run 3–10 minutes — long enough to be meaningful, short enough to keep everyone engaged. We can go longer for major milestones. Music helps determine length too.",
    "k": [
      "slideshow length",
      "how long slideshow",
      "minutes",
      "duration video",
      "slideshow time",
      "video length"
    ],
    "cat": "slideshow"
  },
  {
    "q": "Can I pick the music for the slideshow?",
    "a": "Yes! If you have specific songs that mean something to your family, send them along and we'll build the slideshow around them. We can also suggest royalty-free music if you'd rather we pick.",
    "k": [
      "music",
      "song",
      "songs",
      "soundtrack",
      "background music",
      "tune",
      "what songs"
    ],
    "cat": "slideshow"
  },
  {
    "q": "Can you do a memorial slideshow?",
    "a": "Yes, memorial and celebration-of-life slideshows are quoted individually. Text Dan with the service date and available photos so he can confirm timing.",
    "k": [
      "memorial",
      "funeral",
      "celebration of life",
      "tribute",
      "passed away",
      "died",
      "death",
      "loss",
      "loved one",
      "obituary",
      "wake"
    ],
    "cat": "slideshow"
  },
  {
    "q": "Can you do a slideshow for a milestone birthday?",
    "a": "Absolutely — 50th, 60th, 70th, 80th, 90th, and 100th birthday slideshows are some of our favorite projects. Send a heads-up a few weeks before the party so we have time to scan, edit, and add music.",
    "k": [
      "birthday",
      "milestone",
      "50th",
      "60th",
      "70th",
      "80th",
      "90th",
      "100th",
      "party",
      "celebration",
      "sweet 16"
    ],
    "cat": "slideshow"
  },
  {
    "q": "Can you do a wedding slideshow?",
    "a": "Yes! Rehearsal-dinner slideshows of the couple growing up are a classic, and so are anniversary slideshows. Text Dan with the date and we'll work backward to plan it.",
    "k": [
      "wedding",
      "engagement",
      "rehearsal",
      "bridal",
      "groom",
      "bride",
      "reception",
      "anniversary"
    ],
    "cat": "slideshow"
  },
  {
    "q": "What payment methods do you accept?",
    "a": "Cash, major credit and debit cards, PayPal, Venmo, and Zelle. You can pay at drop-off, pickup, or before return shipping for mail-in orders.",
    "k": [
      "payment",
      "pay",
      "paying",
      "paid",
      "credit card",
      "debit",
      "cash",
      "check",
      "paypal",
      "venmo",
      "zelle",
      "apple pay",
      "method",
      "payment method"
    ],
    "cat": "payment"
  },
  {
    "q": "Do I pay before or after scanning?",
    "a": "After. We finish scanning, send you a preview if you'd like, and then collect payment before you take your originals and digital files. Mail-in orders are paid before the return shipment goes out.",
    "k": [
      "pay before",
      "pay after",
      "when pay",
      "deposit",
      "upfront",
      "prepay",
      "payment timing"
    ],
    "cat": "payment"
  },
  {
    "q": "Do you take credit cards?",
    "a": "Yes — major credit and debit cards. We also take cash, PayPal, Venmo, and Zelle if those are easier.",
    "k": [
      "credit card",
      "visa",
      "mastercard",
      "amex",
      "american express",
      "discover",
      "contactless",
      "tap to pay"
    ],
    "cat": "payment"
  },
  {
    "q": "Do I get my original photos back?",
    "a": "Always. Your originals are returned safely after scanning — handed back in person for local pickup/drop-off, or shipped back with tracking for mail-in orders. We treat your photos like they're our own family's.",
    "k": [
      "return original",
      "get back",
      "keep",
      "retain",
      "return my",
      "my photos back",
      "originals",
      "do you keep",
      "return originals"
    ],
    "cat": "trust"
  },
  {
    "q": "Are my photos safe with you?",
    "a": "Yes — Dan personally handles every project. Your photos stay in our Hamburg home studio during scanning, get scanned with care, and go right back to you. These are family memories and we treat them that way.",
    "k": [
      "safe",
      "safety",
      "secure",
      "trusted",
      "worried",
      "worry",
      "afraid",
      "lose",
      "lost",
      "damage",
      "careful",
      "reliable"
    ],
    "cat": "trust"
  },
  {
    "q": "Will you keep copies of my photos?",
    "a": "The download link is available for about a month. Please download and back up your files. Ask Dan directly about any specific privacy or file-retention requirements before booking.",
    "k": [
      "privacy",
      "keep copies",
      "keep files",
      "store files",
      "retain",
      "data",
      "share photos",
      "sell",
      "confidential"
    ],
    "cat": "trust"
  },
  {
    "q": "Who is Dan?",
    "a": "Dan Herlehy — owner, operator, and the person who personally handles your photos. He's a Buffalo / Hamburg local who runs Photo Scanning Studio out of his home office, with appointment-based drop-off and pickup for local families.",
    "k": [
      "who is dan",
      "about dan",
      "owner",
      "dan",
      "who runs",
      "photographer",
      "about you",
      "who are you"
    ],
    "cat": "about"
  },
  {
    "q": "Do you actually do this yourself?",
    "a": "Yes — every photo, slide, and negative is handled by Dan personally. That's the main thing that separates us from big-box services: your family memories stay with one careful set of hands from drop-off to delivery.",
    "k": [
      "who scans",
      "who does it",
      "yourself",
      "personally",
      "outsourced",
      "third party",
      "in house"
    ],
    "cat": "about"
  },
  {
    "q": "How long have you been doing this?",
    "a": "Dan personally handles Photo Scanning Studio projects in Hamburg, NY. Read the customer testimonials on our website to learn about their experience, or ask Dan about your project.",
    "k": [
      "experience",
      "how long business",
      "years",
      "been doing",
      "history",
      "established",
      "since when"
    ],
    "cat": "about"
  },
  {
    "q": "Hello",
    "a": "Hi there! 👋 I'm here to answer quick questions about photo scanning, slides, negatives, slideshows, pickup, mail-in, pricing, and more. What can I help with?",
    "k": [
      "hi",
      "hello",
      "hey",
      "hiya",
      "howdy",
      "greetings",
      "good morning",
      "good afternoon",
      "good evening",
      "yo",
      "sup"
    ],
    "cat": "greeting"
  },
  {
    "q": "Thanks!",
    "a": "You're welcome! Anything else I can help with? If you'd rather talk to Dan directly, text 716-713-6537.",
    "k": [
      "thanks",
      "thank you",
      "ty",
      "thx",
      "appreciate",
      "cheers",
      "much appreciated"
    ],
    "cat": "greeting"
  },
  {
    "q": "Are you a real person?",
    "a": "I'm a Q&A guide here on the site — sort of like a polite robot! For real back-and-forth or a custom quote, Dan answers texts and calls at 716-713-6537.",
    "k": [
      "are you real",
      "real person",
      "robot",
      "bot",
      "ai",
      "chatbot",
      "automated",
      "computer",
      "human",
      "is this a person"
    ],
    "cat": "greeting"
  },
  {
    "q": "What can you do?",
    "a": "I can answer questions about pricing (photos, slides, negatives), turnaround, pickup and drop-off, mail-in, slideshows, payment, what we scan and what we don't, photo prep, file delivery, and more. Try asking something specific — or text Dan at 716-713-6537 if you'd rather talk to a human.",
    "k": [
      "what can you",
      "help with",
      "help me",
      "what do you do",
      "options",
      "menu",
      "topics",
      "capabilities"
    ],
    "cat": "greeting"
  },
  {
    "q": "Go Bills!",
    "a": "Go Bills! 💙❤️ Always happy to help a fellow WNYer preserve those tailgate photos and family memories. What can I scan for you?",
    "k": [
      "bills",
      "buffalo bills",
      "go bills",
      "football",
      "mafia",
      "josh allen"
    ],
    "cat": "greeting"
  },
  {
    "q": "How do I contact you?",
    "a": "Text or call Dan at 716-713-6537, email photoscanningstudio@gmail.com, or use the quote form on the homepage. This Q&A guide is automated; Dan handles personal replies.",
    "k": [
      "contact",
      "reach",
      "get in touch",
      "talk to",
      "speak to",
      "email",
      "phone",
      "call",
      "text",
      "reach out",
      "talk to dan"
    ],
    "cat": "contact"
  },
  {
    "q": "What's your phone number?",
    "a": "716-713-6537 — call or text. Text is often the fastest way to get an answer.",
    "k": [
      "phone",
      "phone number",
      "number",
      "call you",
      "cell",
      "mobile number"
    ],
    "cat": "contact"
  },
  {
    "q": "What's your email?",
    "a": "photoscanningstudio@gmail.com — or use the contact form on the homepage. Either way Dan personally responds.",
    "k": [
      "email",
      "e-mail",
      "email address",
      "write to",
      "mail to"
    ],
    "cat": "contact"
  },
  {
    "q": "Do you have any specials or coupons?",
    "a": "The first 1,000 prints are $0.25 each, the next 1,000 are $0.23 each, and each print over 2,000 is $0.20. For example, 1,000 prints cost $250 and 2,500 cost $580. Ask Dan about any current offers. The email list shares occasional tips and specials.",
    "k": [
      "discount",
      "coupon",
      "promo",
      "promotion",
      "sale",
      "deal",
      "special",
      "specials",
      "savings",
      "save",
      "cheap",
      "cheaper",
      "offer"
    ],
    "cat": "pricing"
  },
  {
    "q": "I just inherited a box of old photos. What do I do?",
    "a": "First — take a breath. You don't have to sort everything yourself. Bring or mail us the whole box and we'll handle the scanning. Loose photos work best, but we can deal with albums, sticky pages, and envelopes too. Contact Dan with a rough idea of what you have and he'll give you a practical next step.",
    "k": [
      "inherited",
      "box of photos",
      "passed away",
      "died",
      "estate",
      "cleaning out",
      "attic",
      "basement",
      "grandma's photos",
      "mother's photos",
      "father's photos",
      "just got"
    ],
    "cat": "about"
  },
  {
    "q": "My family photos are getting damaged. Help!",
    "a": "You're in the right place. Old prints (especially Polaroids and slides) really do fade and degrade over time — heat, humidity, and light all speed it up. The sooner you digitize, the more detail you preserve. Contact Dan and we'll talk through what's worth doing first.",
    "k": [
      "fading",
      "faded",
      "yellowing",
      "deteriorating",
      "crumbling",
      "getting worse",
      "damage over time",
      "preserve",
      "losing photos"
    ],
    "cat": "about"
  },
  {
    "q": "Can you help me make a holiday or birthday gift?",
    "a": "A digital collection of family photographs or a custom slideshow can make a personal gift. Text Dan at 716-713-6537 with your idea and date for an individual quote.",
    "k": [
      "mothers day",
      "fathers day",
      "mother's day",
      "father's day",
      "christmas",
      "hanukkah",
      "gift",
      "present",
      "holiday gift",
      "birthday gift"
    ],
    "cat": "slideshow"
  },
  {
    "q": "Do you charge sales tax?",
    "a": "Ask Dan to confirm the complete project total and any applicable charges before work begins. The calculator is an estimate for scanning.",
    "k": [
      "sales tax",
      "tax",
      "taxes",
      "ny tax",
      "new york tax",
      "tax rate",
      "gst",
      "vat"
    ],
    "cat": "pricing"
  },
  {
    "q": "How do you count each photo?",
    "a": "Tell Dan your approximate photo count. If you want notes on the backs preserved or have unusual originals, he will confirm how they are counted in your quote.",
    "k": [
      "count",
      "counted",
      "how counted",
      "two sided",
      "double sided",
      "both sides count",
      "each count",
      "how many scans"
    ],
    "cat": "pricing"
  },
  {
    "q": "What if I have less than $50 worth of photos?",
    "a": "You can still send them in — the $50 minimum just applies to the order total, not the per-photo rate. For a special single photo or tiny batch, text Dan at 716-713-6537 and we'll figure out the best option for you.",
    "k": [
      "less than 50",
      "under 50",
      "under minimum",
      "few photos",
      "one photo",
      "single photo",
      "small batch",
      "tiny project",
      "small project"
    ],
    "cat": "pricing"
  },
  {
    "q": "Do you have a senior discount?",
    "a": "The standard print-volume tiers are shown in our pricing section. Text Dan to ask about any current offers; this guide does not promise additional discounts.",
    "k": [
      "senior discount",
      "senior citizen",
      "elderly discount",
      "aarp discount",
      "retiree discount",
      "old age discount"
    ],
    "cat": "pricing"
  },
  {
    "q": "Do you have a veteran or military discount?",
    "a": "The standard print-volume tiers are shown in our pricing section. Text Dan to ask about any current offers; this guide does not promise additional discounts.",
    "k": [
      "veteran discount",
      "military discount",
      "army discount",
      "navy discount",
      "marine discount",
      "air force",
      "first responder",
      "vet discount",
      "service member"
    ],
    "cat": "pricing"
  },
  {
    "q": "Is there a referral discount?",
    "a": "The standard print-volume tiers are shown in our pricing section. Text Dan to ask about any current offers; this guide does not promise additional discounts.",
    "k": [
      "referral",
      "refer",
      "friend discount",
      "family discount",
      "word of mouth",
      "referred by"
    ],
    "cat": "pricing"
  },
  {
    "q": "How much is restoration?",
    "a": "Automatic color, contrast, and clarity enhancement is included with scanning. Tears, missing details, colorization, and other restoration requests need a separate assessment. Text Dan at 716-713-6537 with your project details so he can confirm what is possible and the cost before work begins.",
    "k": [
      "restoration cost",
      "restore price",
      "repair cost",
      "fix cost",
      "how much restore",
      "manual restoration price"
    ],
    "cat": "pricing"
  },
  {
    "q": "Can I send you photos from my phone?",
    "a": "Already-digital images do not need scanning. You can use them in a separately quoted slideshow, or text Dan a picture of your physical photos or boxes to discuss scanning.",
    "k": [
      "phone photo",
      "digital photo",
      "email photo",
      "upload photo",
      "from phone",
      "iphone photo",
      "android photo",
      "jpeg from phone",
      "scan from phone",
      "scan from my phone",
      "scan phone",
      "send from phone",
      "photos from phone",
      "camera roll"
    ],
    "cat": "services"
  },
  {
    "q": "Can you scan only the front of double-sided photos?",
    "a": "Sure — by default we scan whichever side you indicate. If you want both sides preserved (great for photos with writing on the back), let us know and we'll scan both.",
    "k": [
      "one side",
      "front only",
      "back only",
      "just front",
      "just back",
      "double sided",
      "one sided"
    ],
    "cat": "services"
  },
  {
    "q": "Will you scan the back if there's writing on it?",
    "a": "Tell Dan which photos have writing on the back so he can confirm how to preserve it in your project.",
    "k": [
      "scan back",
      "scan both sides",
      "writing back",
      "handwriting back",
      "caption",
      "label on back",
      "name on back",
      "date on back"
    ],
    "cat": "services"
  },
  {
    "q": "Can you fix red eye?",
    "a": "Automatic color, contrast, and clarity enhancement is included with scanning. Tears, missing details, colorization, and other restoration requests need a separate assessment. Text Dan at 716-713-6537 with your project details so he can confirm what is possible and the cost before work begins.",
    "k": [
      "red eye",
      "redeye",
      "red-eye",
      "fix red eye",
      "eye color",
      "glare"
    ],
    "cat": "services"
  },
  {
    "q": "Can you crop or straighten my photos?",
    "a": "Yes — automatic cropping and slight rotation correction is part of the high-speed scanner workflow. For specific custom crops (cropping someone out of a group photo, for example), we can do that manually for a small extra fee.",
    "k": [
      "crop",
      "cropping",
      "straighten",
      "rotate",
      "skewed",
      "crooked",
      "trim",
      "tilt",
      "tilted",
      "cut out"
    ],
    "cat": "services"
  },
  {
    "q": "Do you scan slides still in a carousel?",
    "a": "Yes — you can bring the whole carousel or projector tray. Just make sure each slide is fully seated. Stuck or jammed slides can be removed before scanning.",
    "k": [
      "carousel",
      "slide tray",
      "projector tray",
      "kodak carousel",
      "slide wheel",
      "slide projector"
    ],
    "cat": "services"
  },
  {
    "q": "What about glass negatives or tintypes?",
    "a": "Our documented film service is 35mm slides and 35mm film-strip negatives. For glass plates, tintypes, or other unusual originals, contact Dan before bringing or mailing them; acceptance is not guaranteed.",
    "k": [
      "glass negative",
      "glass plate",
      "tintype",
      "tin type",
      "daguerreotype",
      "ferrotype",
      "cabinet card",
      "ambrotype",
      "antique photo"
    ],
    "cat": "services"
  },
  {
    "q": "Can you scan cardboard-mounted vintage photos?",
    "a": "Mounted or unusually thick photos may need extra handling. Send Dan a picture so he can confirm the approach and price.",
    "k": [
      "cardboard mounted",
      "mounted photo",
      "studio portrait",
      "vintage portrait",
      "cabinet portrait",
      "old portrait",
      "matted photo"
    ],
    "cat": "services"
  },
  {
    "q": "My photos are stuck together. Can you separate them?",
    "a": "Sometimes yes, gently. Heat, humidity, or old albums can fuse prints together. Please don't try to force them apart yourself — you'll lose the image. We can usually separate gently or scan whatever is visible. Text Dan a picture of the stack first.",
    "k": [
      "stuck together",
      "stuck photos",
      "fused",
      "glued together",
      "attached",
      "welded",
      "sticking",
      "melted",
      "won't separate"
    ],
    "cat": "services"
  },
  {
    "q": "Do you scan studio or yearbook portraits?",
    "a": "Absolutely — studio portraits, yearbook photos, school portraits, military headshots, and graduation photos all scan beautifully at the standard per-photo rate.",
    "k": [
      "studio portrait",
      "yearbook",
      "school photo",
      "graduation photo",
      "class photo",
      "headshot",
      "portrait",
      "senior photo",
      "prom photo"
    ],
    "cat": "services"
  },
  {
    "q": "Can you handle a mix of sizes?",
    "a": "Yes, photo prints, including Polaroids and large-format prints, use the documented photo tiers. If a print is unusually large, mounted, or fragile, send Dan a picture before booking.",
    "k": [
      "mixed sizes",
      "different sizes",
      "various sizes",
      "all sizes",
      "wallet",
      "3x5",
      "4x6",
      "5x7",
      "8x10",
      "wallet size"
    ],
    "cat": "services"
  },
  {
    "q": "How busy are you usually?",
    "a": "It varies seasonally — busiest before Mother's Day, Father's Day, Christmas, graduation season, and around weddings. For tight deadlines, reach out as early as you can. Text Dan with your dates and we'll plan around them.",
    "k": [
      "how busy",
      "backlog",
      "queue",
      "wait time",
      "seasonal",
      "peak season",
      "backed up",
      "schedule full"
    ],
    "cat": "timing"
  },
  {
    "q": "Do you work weekends?",
    "a": "Day-to-day scheduling varies — pickups, drop-offs, and scanning can happen any day depending on the workload. Text Dan at 716-713-6537 to find a time that works.",
    "k": [
      "weekend",
      "saturday",
      "sunday",
      "weekends",
      "weekday",
      "work weekend",
      "open weekend",
      "open weekends",
      "open on weekends",
      "open saturday",
      "open sunday",
      "weekend hours",
      "weekend availability",
      "available weekends"
    ],
    "cat": "timing"
  },
  {
    "q": "How far do you travel for pickup?",
    "a": "Local pickup and drop-off are available by appointment in the Hamburg/Buffalo area. Text Dan at 716-713-6537 with your town to confirm availability and any pickup cost before booking.",
    "k": [
      "how far",
      "travel",
      "distance",
      "radius",
      "miles",
      "range",
      "drive distance"
    ],
    "cat": "pickup"
  },
  {
    "q": "What towns near Buffalo do you cover?",
    "a": "Local pickup and drop-off are available by appointment in the Hamburg/Buffalo area. Text Dan at 716-713-6537 with your town to confirm availability and any pickup cost before booking.",
    "k": [
      "towns",
      "cities",
      "near buffalo",
      "local towns",
      "nearby",
      "areas",
      "communities",
      "villages",
      "what towns",
      "which cities"
    ],
    "cat": "pickup"
  },
  {
    "q": "Do you do home visits for big projects?",
    "a": "Local pickup and drop-off are available by appointment in the Hamburg/Buffalo area. Text Dan at 716-713-6537 with your town to confirm availability and any pickup cost before booking.",
    "k": [
      "home visit",
      "come to me",
      "house call",
      "onsite",
      "in person",
      "at my home",
      "at our house",
      "come to my place",
      "visit me"
    ],
    "cat": "pickup"
  },
  {
    "q": "Where exactly in Hamburg are you?",
    "a": "Photo Scanning Studio is at 5309 Roberts Road, Hamburg, NY 14075. Visits are by appointment. Text Dan at 716-713-6537 to arrange a time.",
    "k": [
      "where exactly",
      "roberts road",
      "hamburg address",
      "exact address",
      "cross streets",
      "neighborhood",
      "what street"
    ],
    "cat": "location"
  },
  {
    "q": "What carrier do you recommend for shipping photos?",
    "a": "USPS Priority Mail, FedEx Ground, and UPS Ground all work well — pick whichever you trust most. The key thing is tracking. For irreplaceable items, also consider insurance.",
    "k": [
      "which carrier",
      "usps",
      "fedex",
      "ups",
      "mail carrier",
      "best mail",
      "best shipping",
      "priority mail",
      "ground shipping",
      "dhl"
    ],
    "cat": "shipping"
  },
  {
    "q": "Should I insure my package?",
    "a": "Ask your carrier about tracking, coverage, exclusions, and claim requirements before shipping. Insurance cannot replace the personal value of an original photo.",
    "k": [
      "insure",
      "insurance",
      "insured",
      "declared value",
      "cover loss",
      "claim",
      "insurance worth it"
    ],
    "cat": "shipping"
  },
  {
    "q": "Do I pay for return shipping?",
    "a": "Mail-in projects are welcome from anywhere in the U.S. Contact Dan before shipping to confirm the project, packing instructions, and shipping and return costs. Your originals are returned after scanning.",
    "k": [
      "return shipping",
      "return cost",
      "ship back cost",
      "shipping fee back",
      "send back fee",
      "two way shipping"
    ],
    "cat": "shipping"
  },
  {
    "q": "What if my package gets lost?",
    "a": "If a shipment is delayed or missing, contact Dan and the carrier using the tracking number. Ask the carrier about its coverage and claim process before shipping.",
    "k": [
      "lost package",
      "missing package",
      "stolen",
      "lost in mail",
      "damaged in transit",
      "claim insurance",
      "never arrived"
    ],
    "cat": "shipping"
  },
  {
    "q": "What if my photos have mold or mildew?",
    "a": "Isolate them in a sealed bag and text Dan a picture before sending anything. Mold can spread to other photos and contaminate scanning equipment, so we handle these separately with extra care.",
    "k": [
      "mold",
      "mildew",
      "moldy",
      "damp",
      "wet",
      "fungus",
      "mold spots",
      "gross"
    ],
    "cat": "prep"
  },
  {
    "q": "Can you scan water-damaged photos?",
    "a": "Do not force apart stuck or fragile prints. Send Dan a picture before bringing or mailing water-damaged photos so he can assess whether they can be scanned.",
    "k": [
      "water damage",
      "water damaged",
      "flood",
      "wet photo",
      "ruined",
      "ruined photos",
      "soaked",
      "rain damaged"
    ],
    "cat": "prep"
  },
  {
    "q": "Should I remove photos from frames?",
    "a": "Yes please. Frames and glass can't go through the scanner, and they're heavy and breakable in shipping. Remove the photo carefully and ship just the print.",
    "k": [
      "frame",
      "frames",
      "framed",
      "picture frame",
      "glass",
      "matted",
      "matting",
      "take out of frame"
    ],
    "cat": "prep"
  },
  {
    "q": "What if there's tape on my photos?",
    "a": "Please remove any tape before sending if you can do it safely. Old tape leaves sticky residue that gums up the high-speed scanner. If tape is impossible to remove without damaging the photo, leave it — we'll hand-scan those on the flatbed.",
    "k": [
      "tape",
      "scotch tape",
      "masking tape",
      "sticky tape",
      "duct tape",
      "tape on photo",
      "tape residue"
    ],
    "cat": "prep"
  },
  {
    "q": "What about photos with corners stuck in old albums?",
    "a": "Those photo-corner albums (and magnetic albums) are common. Some lift out easily; some are glued tight. We can handle both — easier ones at the lower end of the album fee, glued-down ones at the higher end.",
    "k": [
      "photo corners",
      "corner stuck",
      "stuck in album",
      "magnetic",
      "sticky album",
      "triangular corners",
      "mounting corners"
    ],
    "cat": "prep"
  },
  {
    "q": "Can you scan at higher than 600 DPI?",
    "a": "600 DPI is the standard for photo prints. Text Dan at 716-713-6537 with your project details so he can confirm what is possible and the cost before work begins.",
    "k": [
      "higher dpi",
      "1200 dpi",
      "2400 dpi",
      "ultra hd",
      "archival",
      "master file",
      "high quality",
      "ultra high res"
    ],
    "cat": "quality"
  },
  {
    "q": "Will 600 DPI print well?",
    "a": "600 DPI scans capture detail from photo prints. A useful reprint size depends on the original size, sharpness, and condition. Tell Dan what size you hope to print.",
    "k": [
      "print quality",
      "reprint",
      "print size",
      "enlarge",
      "blow up",
      "frame size",
      "large print",
      "wall art"
    ],
    "cat": "quality"
  },
  {
    "q": "Can you preserve the original colors?",
    "a": "Yes — the basic scan preserves the original as-is. The free enhanced copy applies automatic color/contrast/clarity fixes on top. You get both files, so you can choose.",
    "k": [
      "original color",
      "color accurate",
      "true to original",
      "color match",
      "preserve color",
      "color fidelity",
      "vintage color",
      "faded color"
    ],
    "cat": "quality"
  },
  {
    "q": "Can you re-scan a photo if I'm not happy?",
    "a": "Of course — if something doesn't look right on a specific photo, just let us know and we'll redo it. We want you to be thrilled with the result.",
    "k": [
      "rescan",
      "re-scan",
      "redo",
      "not happy",
      "unsatisfied",
      "quality issue",
      "problem with scan",
      "fix scan"
    ],
    "cat": "quality"
  },
  {
    "q": "Can you organize my files by date or event?",
    "a": "Yes — if you pre-sort by event or decade, we keep that order in the file names. For deeper organization (named subfolders), we can do that as a small extra service.",
    "k": [
      "organize",
      "organized",
      "sort files",
      "by date",
      "folders",
      "subfolders",
      "grouping",
      "arrange",
      "sort by event"
    ],
    "cat": "delivery"
  },
  {
    "q": "Can you give custom file names?",
    "a": "Standard delivery is sequential numbering. For custom file names (event titles, family-member names, dates), it's a small extra service. Just mention it when you book.",
    "k": [
      "file names",
      "custom names",
      "name files",
      "label files",
      "named files",
      "title files",
      "rename files"
    ],
    "cat": "delivery"
  },
  {
    "q": "Can you put my photos on an external hard drive?",
    "a": "Free cloud delivery and optional $10 USB delivery are available. If you want to use your own drive, ask Dan to confirm compatibility and arrangements.",
    "k": [
      "external hard drive",
      "hard drive",
      "portable drive",
      "ssd",
      "external ssd",
      "big drive",
      "seagate",
      "wd",
      "my passport"
    ],
    "cat": "delivery"
  },
  {
    "q": "Can you do a graduation slideshow?",
    "a": "Yes! High school grad, college grad, kindergarten cap-and-gown — all favorites. We combine printed family photos with phone snapshots into a video to play at the party. Text Dan with the date and rough photo count.",
    "k": [
      "graduation",
      "grad",
      "high school",
      "college",
      "kindergarten",
      "commencement",
      "diploma",
      "grad party"
    ],
    "cat": "slideshow"
  },
  {
    "q": "Can you do a retirement slideshow?",
    "a": "Absolutely — career highlights, family milestones, hobbies, vacations — we'll weave it into a meaningful tribute to celebrate the new chapter. Plan a few weeks ahead so we have time to do it justice.",
    "k": [
      "retirement",
      "retire",
      "retired",
      "career",
      "goodbye party",
      "farewell",
      "last day",
      "retirement party"
    ],
    "cat": "slideshow"
  },
  {
    "q": "Can you do a Sweet 16 or Quinceañera slideshow?",
    "a": "Yes — a Sweet 16 or Quinceañera slideshow is a fantastic way to celebrate. Photos from baby to teenager set to music — guests always love them. Reach out a few weeks ahead of the party.",
    "k": [
      "sweet 16",
      "sweet sixteen",
      "quinceanera",
      "quince",
      "fifteen",
      "bat mitzvah",
      "bar mitzvah",
      "coming of age"
    ],
    "cat": "slideshow"
  },
  {
    "q": "Can you do a family reunion slideshow?",
    "a": "Yes! Family reunions are a perfect use case — collect old photos from multiple branches and we'll merge them into one beautiful presentation everyone can enjoy. Text Dan at 716-713-6537.",
    "k": [
      "family reunion",
      "reunion",
      "gathering",
      "family gathering",
      "get together",
      "family party",
      "cousins"
    ],
    "cat": "slideshow"
  },
  {
    "q": "Can you do a pet memorial slideshow?",
    "a": "Yes — pets are family too. We've made memorial slideshows for beloved dogs, cats, horses, and more. Same approach as a human memorial: photos, music, and care.",
    "k": [
      "pet memorial",
      "pet slideshow",
      "dog memorial",
      "cat memorial",
      "horse memorial",
      "pet tribute",
      "pet passed",
      "pet died",
      "rainbow bridge"
    ],
    "cat": "slideshow"
  },
  {
    "q": "How many photos should I include in a slideshow?",
    "a": "Most slideshows use 30–120 photos. Below 30 can feel rushed; above 120 can feel long. We'll help you pick the right number once we know the occasion. Music affects it too — we time the photos to the song.",
    "k": [
      "how many photos slideshow",
      "number of photos",
      "amount of photos",
      "photo count",
      "slideshow size"
    ],
    "cat": "slideshow"
  },
  {
    "q": "Can you add voiceover or narration to a slideshow?",
    "a": "Yes — recorded voice memos, an interview clip, or narration over key photos can really elevate a slideshow. Send us the audio file and we'll mix it in. Quoted as part of the slideshow.",
    "k": [
      "narration",
      "voiceover",
      "voice over",
      "voice",
      "talking",
      "record audio",
      "interview",
      "speech",
      "spoken"
    ],
    "cat": "slideshow"
  },
  {
    "q": "Do you transfer audio cassettes or reel-to-reel?",
    "a": "We don't transfer audio tapes in-house — that's a specialty service. If you want a recommendation, text Dan at 716-713-6537 and he can point you to a good one.",
    "k": [
      "audio cassette",
      "cassette tape",
      "reel to reel",
      "reel-to-reel",
      "audio tape",
      "music tape",
      "voice recording",
      "record album",
      "vinyl"
    ],
    "cat": "video"
  },
  {
    "q": "How long do you keep my digital files?",
    "a": "The download link is available for about a month. Download and back up your files promptly. Ask Dan to confirm any specific file-retention requirements.",
    "k": [
      "keep files",
      "keep my files",
      "retain",
      "data retention",
      "store files",
      "how long stored",
      "backup files",
      "keep on file"
    ],
    "cat": "trust"
  },
  {
    "q": "Are you insured?",
    "a": "Please ask Dan directly about business insurance or any handling requirements before booking. Carrier shipping coverage is a separate matter.",
    "k": [
      "insured",
      "insurance",
      "bonded",
      "liability",
      "covered",
      "protection",
      "business insurance"
    ],
    "cat": "trust"
  },
  {
    "q": "Why should I choose you over a big-box service?",
    "a": "Three reasons: (1) Dan personally handles your project and communicates directly with you. (2) Local — you can schedule drop-off or pickup and know who is scanning your memories. (3) Pricing is clear, competitive, and tiers down as you scan more.",
    "k": [
      "why choose you",
      "why you",
      "compare",
      "comparison",
      "vs",
      "versus",
      "better than",
      "big box",
      "costco",
      "walgreens",
      "cvs",
      "walmart",
      "best buy"
    ],
    "cat": "about"
  },
  {
    "q": "How are you different from Legacybox or other mail-in services?",
    "a": "With large mail-in services, it can feel hard to know who is handling your family photos. With Photo Scanning Studio, you work directly with Dan, get clear local communication, and can choose appointment-based drop-off/pickup in Western New York or mail-in service nationwide.",
    "k": [
      "legacybox",
      "legacy box",
      "imemories",
      "scancafe",
      "scandigital",
      "mail-in service",
      "national service",
      "big chain",
      "forever studios",
      "capture"
    ],
    "cat": "about"
  },
  {
    "q": "Do you have a Facebook or social media?",
    "a": "You'll find us on Google (where the reviews live) and Facebook. The best way to reach Dan is still a quick text or call at 716-713-6537 — that gets the fastest reply.",
    "k": [
      "facebook",
      "instagram",
      "twitter",
      "social media",
      "tiktok",
      "social",
      "online",
      "fb",
      "insta"
    ],
    "cat": "contact"
  },
  {
    "q": "Good morning",
    "a": "Good morning! 👋 Ready to help you preserve some memories. What can I answer for you?",
    "k": [
      "good morning",
      "morning",
      "gm",
      "mornin"
    ],
    "cat": "greeting"
  },
  {
    "q": "Good evening",
    "a": "Good evening! 👋 Always happy to chat about scanning photos, slides, or negatives. What's on your mind?",
    "k": [
      "good evening",
      "good night",
      "evening",
      "goodnight",
      "gn"
    ],
    "cat": "greeting"
  },
  {
    "q": "How are you?",
    "a": "Doing great — there's never a bad day helping families save their memories. What can I help you with?",
    "k": [
      "how are you",
      "how are ya",
      "how's it going",
      "whats up",
      "what's up",
      "how you doing",
      "how is your day"
    ],
    "cat": "greeting"
  },
  {
    "q": "OK",
    "a": "Okay! Just let me know if any questions come up. You can also text Dan directly at 716-713-6537 anytime.",
    "k": [
      "ok",
      "okay",
      "kk",
      "alright",
      "sounds good",
      "gotcha",
      "got it",
      "makes sense"
    ],
    "cat": "greeting"
  },
  {
    "q": "Goodbye",
    "a": "Take care! 👋 Anytime you're ready, you can text Dan at 716-713-6537 or use the contact form on the homepage. Hope to hear from you!",
    "k": [
      "bye",
      "goodbye",
      "see ya",
      "see you",
      "later",
      "take care",
      "talk to you later",
      "ttyl",
      "farewell",
      "peace"
    ],
    "cat": "greeting"
  },
  {
    "q": "What's the best way to reach you?",
    "a": "Text 716-713-6537 — that's the fastest. Calls work too. Email is photoscanningstudio@gmail.com if you'd rather write. The contact form on the homepage also reaches Dan directly.",
    "k": [
      "best way to reach",
      "fastest way",
      "fastest contact",
      "quickest",
      "best contact",
      "how to reach quick",
      "quickest reply"
    ],
    "cat": "contact"
  },
  {
    "q": "What's your website?",
    "a": "You're on it! 😊 photoscanningstudio.com — feel free to check out the FAQ, pricing calculator, slideshow info, and customer reviews while you're here.",
    "k": [
      "website",
      "url",
      "web address",
      "site",
      "domain",
      "online",
      "www"
    ],
    "cat": "contact"
  },
  {
    "q": "My mom is moving to a nursing home. We need to digitize fast.",
    "a": "That's such an important moment. We'd handle it with care — text Dan at 716-713-6537 with a rough sense of how many photos you have and your timeline. We've helped many families with exactly this situation.",
    "k": [
      "nursing home",
      "moving",
      "downsizing",
      "mom moving",
      "dad moving",
      "parent moving",
      "assisted living",
      "memory care",
      "care facility"
    ],
    "cat": "about"
  },
  {
    "q": "My dad recently passed and we want a memorial slideshow.",
    "a": "I am sorry for your loss. Text Dan with the service date and the photos you have. He will discuss a tribute and confirm whether the timing is possible.",
    "k": [
      "dad passed",
      "mom passed",
      "parent passed",
      "loss",
      "loved one died",
      "memorial slideshow",
      "funeral",
      "wake",
      "service",
      "celebration of life"
    ],
    "cat": "slideshow"
  },
  {
    "q": "We're planning a 50th wedding anniversary party.",
    "a": "Beautiful — a slideshow of the couple from their early days through today is perfect for that. Send us a heads-up several weeks before the party and we'll have plenty of time to scan, edit, and add music. Text Dan at 716-713-6537.",
    "k": [
      "50th anniversary",
      "wedding anniversary",
      "silver anniversary",
      "golden anniversary",
      "25th anniversary",
      "60th anniversary",
      "75th anniversary"
    ],
    "cat": "slideshow"
  },
  {
    "q": "I found a box of old photos in the attic. Now what?",
    "a": "That is enough to get started. You do not need to sort everything perfectly. Text Dan a photo of the box or a rough count to arrange a quote and appointment or mail-in instructions.",
    "k": [
      "attic",
      "basement",
      "garage",
      "found photos",
      "old box",
      "shoebox",
      "collection",
      "stash",
      "discovered photos",
      "came across"
    ],
    "cat": "about"
  },
  {
    "q": "What's the best gift for someone who loves family history?",
    "a": "A digital collection of family photographs or a custom slideshow can help share memories across generations. Text Dan at 716-713-6537 to discuss your idea and timing.",
    "k": [
      "best gift",
      "gift idea",
      "gift for grandma",
      "gift for parents",
      "family gift",
      "memorable gift",
      "sentimental gift",
      "thoughtful gift",
      "gift for grandpa",
      "unique gift"
    ],
    "cat": "slideshow"
  }
];
var PSS_SYN = [
  [
    "price",
    "cost",
    "priced",
    "pricing",
    "prices",
    "rate",
    "rates",
    "fee",
    "fees",
    "charge",
    "charges",
    "quote",
    "estimate",
    "expensive",
    "cheap"
  ],
  [
    "photo",
    "photos",
    "picture",
    "pictures",
    "pic",
    "pics",
    "photograph",
    "photographs",
    "print",
    "prints",
    "image",
    "images",
    "snapshot",
    "snapshots"
  ],
  [
    "scan",
    "scanning",
    "scanned",
    "scans",
    "digitize",
    "digitizing",
    "digitized",
    "digitization",
    "convert",
    "converting",
    "conversion"
  ],
  [
    "slide",
    "slides",
    "transparency",
    "transparencies",
    "kodachrome",
    "ektachrome"
  ],
  [
    "negative",
    "negatives",
    "negs",
    "neg"
  ],
  [
    "album",
    "albums",
    "binder",
    "binders",
    "scrapbook",
    "scrapbooks"
  ],
  [
    "pickup",
    "pick up",
    "drop off",
    "dropoff",
    "drop-off"
  ],
  [
    "mail",
    "ship",
    "shipping",
    "mailed",
    "mailing",
    "post",
    "postage",
    "fedex",
    "ups",
    "usps"
  ],
  [
    "fast",
    "quick",
    "rush",
    "hurry",
    "speed",
    "speedy",
    "expedite",
    "asap"
  ],
  [
    "polaroid",
    "polaroids",
    "instant",
    "sx-70"
  ],
  [
    "vhs",
    "videotape",
    "video tape",
    "tape",
    "camcorder",
    "cassette",
    "hi8",
    "video8",
    "8mm",
    "minidv",
    "vhs-c"
  ],
  [
    "slideshow",
    "slideshows",
    "montage",
    "tribute",
    "presentation"
  ],
  [
    "enhance",
    "enhanced",
    "enhancement",
    "enhancements",
    "improve",
    "clean up"
  ],
  [
    "restore",
    "restoration",
    "repair",
    "fix",
    "fixing",
    "damaged",
    "damage",
    "faded",
    "fading"
  ],
  [
    "save",
    "preserve",
    "preserving",
    "preservation",
    "keep",
    "store",
    "backup",
    "archive"
  ],
  [
    "usb",
    "flash drive",
    "thumb drive",
    "stick",
    "memory stick",
    "jump drive"
  ],
  [
    "cloud",
    "online",
    "download",
    "link",
    "internet",
    "web"
  ],
  [
    "payment",
    "pay",
    "paying",
    "paid",
    "check"
  ],
  [
    "minimum",
    "min",
    "smallest",
    "fewest"
  ],
  [
    "safe",
    "safety",
    "careful",
    "care",
    "trust",
    "trusted",
    "worried",
    "worry",
    "afraid"
  ],
  [
    "turnaround",
    "time",
    "duration",
    "wait",
    "waiting",
    "ready",
    "done",
    "finished"
  ],
  [
    "where",
    "location",
    "address",
    "find",
    "situated",
    "based",
    "located"
  ],
  [
    "hours",
    "open",
    "schedule",
    "appointment",
    "available",
    "times"
  ],
  [
    "120",
    "medium format",
    "6x6",
    "6x7",
    "6x9",
    "brownie",
    "rolleiflex"
  ],
  [
    "110",
    "instamatic",
    "pocket camera"
  ],
  [
    "sheet",
    "4x5",
    "8x10",
    "large format"
  ]
];
var PSS_FALLBACK = {
  "pricing": "The first 1,000 prints are $0.25 each, the next 1,000 are $0.23 each, and each print over 2,000 is $0.20. For example, 1,000 prints cost $250 and 2,500 cost $580. 35mm slides and 35mm negative frames are $0.45 each. The $50 minimum applies to the combined order. Cloud delivery is free and printed photos include a second enhanced copy; USB is $10.",
  "services": "Here's what we scan: loose photo prints (up to 8.5 × 11), Polaroids, 35mm slides (any mount), and 35mm negatives (film strips). We can also work from albums for an extra fee. We don't scan 120, 110, or sheet film — see the DIY Tools section for a home scanner. What were you wondering about?",
  "timing": "Most projects take 5–10 days; shipping adds time. Tell Dan any deadline before booking.",
  "pickup": "Local pickup and drop-off are available by appointment in the Hamburg/Buffalo area. Text Dan at 716-713-6537 with your town to confirm availability and any pickup cost before booking.",
  "shipping": "Mail-in projects are welcome from anywhere in the U.S. Contact Dan before shipping to confirm the project, packing instructions, and shipping and return costs. Your originals are returned after scanning.",
  "prep": "Loose photos are fastest and most affordable. Album removal and hand-scanning can add labor. Stuck photos and extra-large albums need an individual estimate. Do not force photos off a page. Send Dan a photo of your albums for a quote before work begins.",
  "quality": "Photo prints are scanned at 600 DPI. You receive the scan and a second automatically enhanced copy. Results depend on the original. Ask Dan to confirm resolution or format needs for slides, negatives, or special projects.",
  "delivery": "Two options, fine to combine: free cloud delivery (private link, active about a month) or $10 USB drive. You can also bring your own USB and we'll load it for free.",
  "slideshow": "We do custom slideshows — birthdays, memorials, anniversaries, military tributes, weddings, retirements. Each one is quoted individually. Text Dan at 716-713-6537 with the occasion and a rough photo count.",
  "payment": "We accept cash, major credit/debit cards, PayPal, Venmo, and Zelle. Payment is after scanning, before mail-in shipments go back.",
  "video": "We don't do video tapes in-house, but two options: a home USB capture device (https://www.amazon.com/dp/B0C2H3Y9KB?tag=photoscanningstudio-20) or a mail-in transfer service (https://www.amazon.com/dp/B07VRYL9K9?tag=photoscanningstudio-20) that handles VHS, Hi8, Video8, 8mm, VHS-C, and MiniDV.",
  "trust": "Your photos are safe — Dan personally handles each project from drop-off to delivery, and originals always come back to you. Local projects are handled by appointment at the Hamburg home studio.",
  "about": "Photo Scanning Studio is run by Dan Herlehy out of Hamburg, NY — local to Buffalo and Western New York, with mail-in service nationwide. One careful set of hands on every project.",
  "contact": "Text or call Dan at 716-713-6537 or use the homepage quote form.",
  "greeting": "Hi! 👋 I can answer quick questions about pricing, slides, negatives, slideshows, pickup, mail-in, and more. What's on your mind?",
  "location": "Hamburg home studio, by appointment. Text Dan at 716-713-6537 to schedule."
};
var PSS_SUGGEST_BY_CAT = {
  "pricing": [
    "Is there a minimum order?",
    "How much for slides?",
    "Do you charge extra for albums?"
  ],
  "services": [
    "Do you scan Polaroids?",
    "Do you scan 120 film?",
    "Do you do photo restoration?"
  ],
  "timing": [
    "Can you rush a project?",
    "Can you finish by a specific date?",
    "Can I mail my photos?"
  ],
  "pickup": [
    "Where are you located?",
    "What's your service area?",
    "What are your hours?"
  ],
  "location": [
    "What's your service area?",
    "What are your hours?",
    "Can I drop off my photos?"
  ],
  "shipping": [
    "How should I pack my photos?",
    "Where do I send my photos?",
    "Do you ship internationally?"
  ],
  "prep": [
    "What about photos in albums?",
    "Some of my photos are damaged. Can you still scan them?",
    "My photos have writing on the back."
  ],
  "quality": [
    "What resolution do you scan at?",
    "Will the scans look better than the originals?",
    "Do you remove dust or scratches?"
  ],
  "delivery": [
    "How long does the cloud link stay active?",
    "Can I get my photos on a DVD?",
    "Can I share my scans with family?"
  ],
  "slideshow": [
    "How much does a slideshow cost?",
    "Can I pick the music?",
    "Can you do a memorial slideshow?"
  ],
  "payment": [
    "Do I pay before or after scanning?",
    "Do you take credit cards?",
    "Are there hidden fees?"
  ],
  "video": [
    "Do you do 8mm film reels?",
    "How much does scanning cost?"
  ],
  "trust": [
    "Do I get my original photos back?",
    "Will you keep copies of my photos?",
    "Who is Dan?"
  ],
  "about": [
    "Who is Dan?",
    "How long have you been doing this?",
    "How do I contact you?"
  ],
  "contact": [
    "What's your phone number?",
    "What are your hours?",
    "Where are you located?"
  ],
  "greeting": [
    "How much does scanning cost?",
    "How long does it take?",
    "Do you make slideshows?"
  ]
};
  var PSS_STOP=new Set(["do","does","did","you","your","yours","the","a","an","is","are","am","was","were","my","me","i","we","they","them","about","for","of","in","on","to","and","or","with","it","this","that","please","can","could","would","should","how","what","when","where","will","be","have","has","had","also","just"]);
  function pssNorm(s){return(s||"").toLowerCase().replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim();}
  function pssStem(t){if(t.length<=3)return t;if(t.endsWith('ies'))return t.slice(0,-3)+'y';if(t.endsWith('ing'))return t.slice(0,-3);if(t.endsWith('ed'))return t.slice(0,-2);if(t.endsWith('es'))return t.slice(0,-2);if(t.endsWith('s'))return t.slice(0,-1);return t;}
  function pssTok(s){return pssNorm(s).split(' ').filter(function(t){return t&&t.length>1&&!PSS_STOP.has(t);}).map(pssStem);}
  function pssExpand(tokens){var out=new Set(tokens);for(var i=0;i<PSS_SYN.length;i++){var grpStems=PSS_SYN[i].map(function(g){return pssStem(pssNorm(g));});var hit=false;for(var k=0;k<grpStems.length;k++){if(out.has(grpStems[k])){hit=true;break;}}if(hit){for(var k=0;k<grpStems.length;k++)out.add(grpStems[k]);}}return out;}
  function pssScore(qTokens,qPhrase,faq){var qN=pssNorm(faq.q||"");var kArr=faq.k||[];var kN=pssNorm(kArr.join(" "));var qSet=pssExpand(qTokens);var conceptByToken={};for(var i=0;i<qTokens.length;i++){conceptByToken[qTokens[i]]=pssExpand([qTokens[i]]);}var satisfied=new Set();for(var i=0;i<kArr.length;i++){var kt=pssTok(kArr[i]);if(!kt.length)continue;var allMatch=true;for(var j=0;j<kt.length;j++){if(!qSet.has(kt[j])){allMatch=false;break;}}if(!allMatch)continue;for(var q=0;q<qTokens.length;q++){var qt=qTokens[q];if(satisfied.has(qt))continue;var concept=conceptByToken[qt];for(var m=0;m<kt.length;m++){if(concept.has(kt[m])){satisfied.add(qt);break;}}}}var kwHits=satisfied.size;var qNSet=new Set(pssTok(qN));var qNHits=0;qSet.forEach(function(t){if(qNSet.has(t))qNHits++;});var bonus=0;if(qPhrase.length>=4){if(qN===qPhrase)bonus+=50;else if(qN.includes(qPhrase))bonus+=20;if(kN.includes(qPhrase))bonus+=15;}for(var i=0;i<qTokens.length-1;i++){var phrase=qTokens[i]+' '+qTokens[i+1];if(qN.includes(phrase))bonus+=6;if(kN.includes(phrase))bonus+=4;}return kwHits*10+qNHits*3+bonus;}
  function pssOrderNotice() {
    const notice = document.querySelector('.pss-intake[data-jan18]');
    return notice && notice.querySelector('strong').textContent;
  }
  function pssFindAnswer(input) {
    if (/\b(?:prior|previous|existing|earlier|old|honou?r|already|quoted me)\b/i.test(input) && /\b(?:quotes?|quoted|estimates?)\b/i.test(input)) {
      return {q:'Existing quote',cat:'pricing',a:'We honor existing quotes. Please share your original quote with Dan if you have questions about what it covers.'};
    }
    const media = [/\b(?:photos?|photographs?|pictures?|prints?|polaroids?)\b/i, /\bslides?\b/i, /\b(?:negatives?|frames?|strips?)\b/i].filter(function (pattern) {return pattern.test(input);});
    if (media.length && /\b(?:how much|prices?|pricing|costs?|discounts?|rates?|charge)\b/i.test(input)
        && (media.length > 1 || /\d[\d,]*\s+(?:prints?|photos?|pictures?|photographs?|polaroids?)\b/i.test(input))
        && !/\b(?:albums?|restoration|pickup|shipping|delivery|rush|custom)\b/i.test(input)) {
      return {q:'Scanning estimate',cat:'pricing',a:PSS_FALLBACK.pricing+' Count individual frames, not strips. For a total, enter all three counts together at https://photoscanningstudio.com/#pricing'};
    }
    const match = pssRegularAnswer(input);
    const notice = pssOrderNotice();
    if (notice && match && /^(?:What file format do you deliver|Can I send you photos from my phone)\?$/i.test(match.q) && !/\b(?:today|tomorrow|when|order|ship)\b/i.test(input)) return match;
    if (notice && match && match.cat === 'pricing' && /\b(?:minimum|cost|price|pricing|how much)\b/i.test(input)) return match;
    if (notice && (/\b(?:orders?|resume|reopen|accepting|taking|open\w*|available|availability|appointments?|visit\w*|schedule\w*|book\w*|bring|drop|pick|mail(?:ed|ing)?|ship\w*|rush|deadline|today|tomorrow|walk.in|come by|stop by|turnaround|hours)\b/i.test(input)
        || (match && ['location','timing','pickup','shipping'].includes(match.cat)))) {
      return {q:'Order availability',cat:'timing',a:notice+' Please wait until then to ship originals or arrange a pickup or drop-off. Confirm with Dan before mailing. For questions or an existing order, text Dan at 716-713-6537.'};
    }
    return match;
  }
  function pssRegularAnswer(input){var qPhrase=pssNorm(input);if(!qPhrase)return null;for(var i=0;i<PSS_FAQ.length;i++){var f=PSS_FAQ[i];if(pssNorm(f.q)===qPhrase)return f;var ks=f.k||[];for(var j=0;j<ks.length;j++){if(pssNorm(ks[j])===qPhrase)return f;}}var qTokens=pssTok(input);if(!qTokens.length){var pBest={score:0,item:null};for(var i=0;i<PSS_FAQ.length;i++){var f=PSS_FAQ[i];var qN=pssNorm(f.q);var kN=pssNorm((f.k||[]).join(" "));if(qN.includes(qPhrase)&&20>pBest.score)pBest={score:20,item:f};if(kN.includes(qPhrase)&&18>pBest.score)pBest={score:18,item:f};}return pBest.item;}var best={score:0,item:null};for(var i=0;i<PSS_FAQ.length;i++){var s=pssScore(qTokens,qPhrase,PSS_FAQ[i]);if(s>best.score)best={score:s,item:PSS_FAQ[i]};}var threshold=qTokens.length<=2?5:9;if(best.score>=threshold)return best.item;var catScore={};for(var i=0;i<PSS_FAQ.length;i++){var f=PSS_FAQ[i];if(!f.cat)continue;var s=pssScore(qTokens,qPhrase,f);if(s>0)catScore[f.cat]=(catScore[f.cat]||0)+s;}var bestCat=null,bestCatScore=0;for(var c in catScore){if(catScore[c]>bestCatScore){bestCat=c;bestCatScore=catScore[c];}}if(bestCat&&PSS_FALLBACK[bestCat]&&bestCatScore>=3){return {a:PSS_FALLBACK[bestCat],cat:bestCat,_fallback:true};}return null;}

// Native dialog provides focus containment, Escape closing and background isolation.
(function () {
  if (!document.body) return;
  const opener = document.createElement('button');
  opener.id = 'pssChatBtn'; opener.className = 'pss-chat-btn';
  opener.type = 'button';
  opener.setAttribute('aria-label', 'Open chat to ask a question');
  const widget = document.createElement('div');
  widget.className = 'pss-mascot-widget'; widget.hidden = true;
  const artwork = document.createElement('span'); artwork.className = 'pss-mascot-art';
  const frames = [document.createElement('img'), document.createElement('img')];
  frames.forEach(function (frame, index) {
    frame.alt = ''; frame.width = 180; frame.height = 180; frame.decoding = 'async';
    frame.className = 'pss-mascot-frame' + (index === 0 ? ' is-current' : '');
    artwork.appendChild(frame);
  });
  const chatLabel = document.createElement('span');
  const promptText = 'Ask me any questions you need';
  chatLabel.className = 'pss-chat-cta';
  chatLabel.setAttribute('aria-hidden', 'true');
  opener.append(chatLabel, artwork);
  // Minimize shrinks the full-size guide to a small round face; the face still opens the chat.
  const minBtn = document.createElement('button');
  minBtn.type = 'button'; minBtn.className = 'pss-mascot-min';
  minBtn.setAttribute('aria-label', 'Minimize chat helper'); minBtn.title = 'Minimize';
  minBtn.innerHTML = '<span aria-hidden="true"></span>';
  const mini = document.createElement('button');
  mini.type = 'button'; mini.className = 'pss-chat-mini';
  mini.setAttribute('aria-label', 'Open chat to ask a question'); mini.title = 'Ask a question';
  mini.innerHTML = '<img src="assets/mascot-v2/face.webp" alt="" width="64" height="64" decoding="async" /><span class="pss-chat-mini-badge" aria-hidden="true">?</span>';
  const status = document.createElement('span');
  status.className = 'pss-sr-only'; status.setAttribute('aria-live', 'polite');
  widget.append(opener, minBtn, mini, status);
  [opener, mini].forEach(function (btn) {
    btn.setAttribute('aria-haspopup', 'dialog');
    btn.setAttribute('aria-controls', 'pssChatWin');
  });
  const MIN_KEY = 'pssMascotMin', MIN_DAYS = 7;
  let minimized = false;
  try {
    const age = Date.now() - Number(localStorage.getItem(MIN_KEY) || 0);
    minimized = age >= 0 && age < MIN_DAYS * 864e5;
  } catch (_) {}
  widget.classList.toggle('is-min', minimized);
  const dialog = document.createElement('dialog');
  dialog.id = 'pssChatWin'; dialog.className = 'pss-chat-window';
  dialog.setAttribute('aria-labelledby', 'pssTitle');
  dialog.innerHTML = '<div class="pss-chat-header"><strong id="pssTitle">Photo Scanning Q&amp;A</strong><button id="pssClose" type="button" aria-label="Close chat" title="Close">&times;</button></div><div class="pss-chat-body ph-no-capture" id="pssBody" role="log" aria-live="polite" aria-label="Question and answer history"><div class="pss-bubble bot">This is an automated guide. Ask about scanning, prices, albums, or delivery. For a personal quote, <a href="sms:+17167136537">text Dan</a>.</div></div><div id="pssSuggest" class="pss-suggest"></div><form class="pss-chat-footer" id="pssChatForm"><input class="pss-input" id="pssInput" aria-label="Your question" placeholder="Type your question…" autocomplete="off" required maxlength="500" /><button class="pss-send" type="submit">Ask</button></form><div class="pss-chat-links"><button class="pss-chat-done" id="pssRestore" type="button" hidden>Show full-size helper</button><button class="pss-chat-done" id="pssDone" type="button">Close chat &times;</button></div>';
  document.body.append(widget, dialog);
  if (pssOrderNotice()) {
    const reminder = document.createElement('div');
    reminder.className = 'pss-bubble bot';
    reminder.dataset.jan18 = '';
    reminder.textContent = pssOrderNotice() + ' Questions are welcome now.';
    dialog.querySelector('#pssBody').prepend(reminder);
  }
  const motion = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : {matches:false};
  let hovered = false, focused = false, ready = false;
  let activeFrame = 0, poseIndex = 0, busy = false;
  let desiredPose = 0, dwellTimer = null, framePending = false, hoverTarget = null;
  const contextualPosesEnabled = true;
  const poses = new Array(6).fill(null);
  function stopped() { return !ready || minimized || motion.matches || hovered || focused || dialog.open || document.hidden; }
  function syncMotion() {
    widget.classList.toggle('is-paused', stopped());
    if (!stopped()) requestContext();
  }
  function typePrompt() {
    if (motion.matches) { chatLabel.textContent = promptText; return; }
    chatLabel.textContent = '';
    let index = 0;
    const timer = setInterval(function () {
      chatLabel.textContent += promptText.charAt(index);
      index += 1;
      if (index >= promptText.length) clearInterval(timer);
    }, 65);
  }
  function loadPose(index) {
    return new Promise(function (resolve) {
      const img = new Image();
      let finished = false;
      const timeout = setTimeout(function () { finish(null); }, 10000);
      function finish(value) { if (finished) return; finished = true; clearTimeout(timeout); resolve(value); }
      img.onload = function () {
        const decoded = typeof img.decode === 'function' ? img.decode() : Promise.resolve();
        decoded.then(function () { finish(img); }, function () { finish(null); });
      };
      img.onerror = function () { finish(null); };
      img.src = 'assets/mascot-v2/pose-' + (index + 1) + '.webp';
    });
  }
  // A missing pose never replaces the currently visible, working image.
  // Poses are only downloaded while the full-size guide is showing.
  let posesRequested = false;
  function loadPoses() {
    if (posesRequested) return;
    posesRequested = true;
    frames[0].src = 'assets/mascot-v2/pose-1.webp';
    if (contextualPosesEnabled) poses.forEach(function (_, index) {
      loadPose(index).then(function (img) {
        poses[index] = img;
        if (index === 0 && img && activeFrame === 0) frames[0].src = img.src;
        if (img && ready) requestContext();
      });
    });
  }
  if (!minimized) loadPoses();
  const sectionPoses = {top:1,services:3,process:5,gallery:6,pricing:4,contact:4,'email-list':2,testimonials:6,faq:2,slideshow:6,'service-area':5,'diy-tools':1,location:5};
  function visible(el) {
    if (!el || typeof el.getBoundingClientRect !== 'function') return false;
    const rect = el.getBoundingClientRect();
    return rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight;
  }
  function explicitPose(el) {
    if (!el || typeof el.closest !== 'function') return null;
    if (el.id === 'negativeCount') return 2;
    const marked = el.closest('[data-mascot-pose]');
    const value = marked ? Number(marked.getAttribute('data-mascot-pose')) : 0;
    return value >= 1 && value <= 6 && Number.isInteger(value) ? value - 1 : null;
  }
  function chooseContext() {
    const active = document.activeElement;
    if (visible(active) && !widget.contains(active) && !dialog.contains(active)) {
      const focusedPose = explicitPose(active);
      if (focusedPose !== null) return focusedPose;
    }
    if (visible(hoverTarget)) {
      const hoveredPose = explicitPose(hoverTarget);
      if (hoveredPose !== null) return hoveredPose;
    }
    const openAlbums = document.querySelectorAll('details[open][data-mascot-pose="2"],details.price-note[open]');
    for (const album of openAlbums) if (visible(album)) return 1;
    const anchor = window.innerHeight * .35;
    let best = 0, distance = Infinity;
    document.querySelectorAll('header#top,main section').forEach(function (section) {
      if (!visible(section)) return;
      const rect = section.getBoundingClientRect();
      const gap = anchor < rect.top ? rect.top - anchor : anchor > rect.bottom ? anchor - rect.bottom : 0;
      const value = explicitPose(section);
      const candidate = value === null ? (sectionPoses[section.id] || 1) - 1 : value;
      if (gap < distance) { best = candidate; distance = gap; }
    });
    return best;
  }
  async function showContext() {
    if (stopped() || busy || !poses[desiredPose]) return;
    const next = desiredPose;
    if (poseIndex === next && frames[activeFrame].src === poses[next].src) return;
    busy = true;
    const target = frames[1 - activeFrame];
    target.src = poses[next].src;
    try { if (typeof target.decode === 'function') await target.decode(); }
    catch (_) { busy = false; return; }
    if (stopped() || next !== desiredPose) { busy = false; requestContext(); return; }
    target.classList.add('is-current'); frames[activeFrame].classList.remove('is-current');
    activeFrame = 1 - activeFrame; poseIndex = next;
    setTimeout(function () { busy = false; requestContext(); }, 300);
  }
  function inspectContext() {
    framePending = false;
    const next = chooseContext();
    if (next !== desiredPose) {
      desiredPose = next;
      clearTimeout(dwellTimer); dwellTimer = null;
    }
    if (stopped() || dwellTimer !== null || (poseIndex === desiredPose && poses[desiredPose] && frames[activeFrame].src === poses[desiredPose].src)) return;
    dwellTimer = setTimeout(function () { dwellTimer = null; showContext(); }, 600);
  }
  function requestContext() {
    if (!contextualPosesEnabled || framePending) return;
    framePending = true;
    if (typeof window.requestAnimationFrame === 'function') window.requestAnimationFrame(inspectContext);
    else setTimeout(inspectContext, 16);
  }
  window.addEventListener('scroll', requestContext, {passive:true});
  window.addEventListener('resize', requestContext, {passive:true});
  document.addEventListener('focusin', requestContext);
  document.addEventListener('focusout', requestContext);
  document.addEventListener('toggle', requestContext, true);
  document.addEventListener('mouseover', function (event) {
    const target = event.target && typeof event.target.closest === 'function' ? event.target.closest('.service-cards article,[data-mascot-hover]') : null;
    if (target !== hoverTarget) { hoverTarget = target; requestContext(); }
  });
  document.addEventListener('mouseout', function (event) {
    if (hoverTarget && (!event.relatedTarget || !hoverTarget.contains(event.relatedTarget))) { hoverTarget = null; requestContext(); }
  });
  widget.addEventListener('mouseenter', function () { hovered = true; syncMotion(); });
  widget.addEventListener('mouseleave', function () { hovered = false; syncMotion(); });
  widget.addEventListener('focusin', function () { focused = true; syncMotion(); });
  widget.addEventListener('focusout', function () { setTimeout(function () { focused = widget.contains(document.activeElement); syncMotion(); }, 0); });
  document.addEventListener('visibilitychange', syncMotion);
  if (typeof motion.addEventListener === 'function') motion.addEventListener('change', syncMotion);
  else if (typeof motion.addListener === 'function') motion.addListener(syncMotion);
  syncMotion();
  setTimeout(function () {
    ready = true; widget.hidden = false; typePrompt(); syncMotion();
    requestContext();
  }, 4000);
  const body = dialog.querySelector('#pssBody'), input = dialog.querySelector('#pssInput');
  function event(name, label) {
    var details = {event_category:'Chatbot',event_label:label};
    if (typeof window.pssTrack === 'function') window.pssTrack(name === 'ask' ? 'chat_question' : 'chat_opened', details, {gaName:name});
    else if (typeof window.gtag === 'function') window.gtag('event', name, details);
  }
  function bubble(text, who) {
    const el = document.createElement('div'); el.className = 'pss-bubble ' + who;
    if (who !== 'bot') { el.textContent = text; }
    else {
      const pattern = /https?:\/\/[^\s]+|716-713-6537|photoscanningstudio@gmail\.com/g;
      let cursor = 0;
      for (const match of text.matchAll(pattern)) {
        el.appendChild(document.createTextNode(text.slice(cursor, match.index)));
        const token = match[0];
        const value = token.startsWith('http') ? token.replace(/[.,;!?)]+$/, '') : token;
        const link = document.createElement('a');
        link.textContent = value;
        link.href = value === '716-713-6537' ? 'sms:+17167136537' : value.includes('@') ? 'mailto:'+value : value;
        if (value.startsWith('http')) { link.target='_blank'; link.rel=(value.indexOf('amazon.com/')!==-1)?'nofollow sponsored noopener':'noopener sponsored'; }
        el.appendChild(link);
        el.appendChild(document.createTextNode(token.slice(value.length)));
        cursor = match.index + token.length;
      }
      el.appendChild(document.createTextNode(text.slice(cursor)));
    }
    body.appendChild(el);
    body.scrollTop = body.scrollHeight;
  }
  function ask(text) {
    if (!text.trim()) return;
    bubble(text, 'user');
    const found = pssFindAnswer(text);
    bubble(found ? found.a : 'I am not sure about that. Please text Dan at 716-713-6537 or use the homepage quote form for a personal answer.', 'bot');
    event('ask', found ? (found._fallback ? 'Category Fallback: '+found.cat : 'Matched: '+found.q) : 'No Match');
  }
  ['How much does it cost?', 'Do you scan slides?', 'How long does it take?', 'What about photos in albums?'].forEach(function (question) {
    const chip = document.createElement('button');chip.type='button';chip.className='pss-chip';chip.textContent=question;
    chip.addEventListener('click',function(){ask(question);});
    dialog.querySelector('#pssSuggest').appendChild(chip);
  });
  const restoreBtn = dialog.querySelector('#pssRestore');
  function openChat(){restoreBtn.hidden=!minimized;dialog.showModal();input.focus();syncMotion();event('click','Chat Opened');}
  opener.addEventListener('click',openChat);
  mini.addEventListener('click',openChat);
  minBtn.addEventListener('click',function(){
    minimized = true; widget.classList.add('is-min');
    try { localStorage.setItem(MIN_KEY, String(Date.now())); } catch (_) {}
    hovered = false; mini.focus(); status.textContent = 'Chat helper minimized.'; syncMotion();
  });
  restoreBtn.addEventListener('click',function(){
    minimized = false; widget.classList.remove('is-min');
    try { localStorage.removeItem(MIN_KEY); } catch (_) {}
    status.textContent = ''; loadPoses(); dialog.close(); opener.focus(); syncMotion();
  });
  dialog.querySelector('#pssClose').addEventListener('click',function(){dialog.close();});
  dialog.querySelector('#pssDone').addEventListener('click',function(){dialog.close();});
  // Clicking the dimmed area outside the box also closes it.
  dialog.addEventListener('click',function(e){if(e.target===dialog)dialog.close();});
  dialog.addEventListener('close',function(){(minimized ? mini : opener).focus();syncMotion();});
  dialog.querySelector('#pssChatForm').addEventListener('submit',function(e){e.preventDefault();ask(input.value);input.value='';input.focus();});
})();
