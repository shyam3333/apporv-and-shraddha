/* =========================================================================
   WEDDING INVITATION - CONTENT CONFIG
   -------------------------------------------------------------------------
   Edit everything in this ONE file to change what the site shows.
   No HTML/CSS knowledge needed for basic edits - just replace the text
   between the quotes. Save the file and refresh the browser to see changes.

   NOTES:
   - This is placeholder/sample content (same style as the reference video)
     so you can see the whole site working first.
   - Dates use the format "YYYY-MM-DDTHH:MM:SS" (24-hour clock) for
     `weddingDate` because the countdown timer needs to parse it. Everything
     else is just plain display text and can be written however you like.
   - Set an image path (e.g. "assets/images/venue.jpg") on any `img` field
     once you have a real photo. Leave it as null to keep the elegant
     decorative placeholder.
   ========================================================================= */

window.WEDDING_CONFIG = {

  // ---- Couple -------------------------------------------------------
  couple: {
    groom: "Apporv",
    bride: "Shraddha",
    groomFull: "Apporv",
    brideFull: "Shraddha",
    monogram: "A & S"
  },

  // ---- Families -------------------------------------------------------
  families: {
    groomFamilyName: "Krishna",
    brideFamilyName: "Gupta",
    groomParents: "Late Smt. Babita Gupta & Late Shri Alok Gupta",
    groomGrandparents: "Late Smt. Shanti Devi & Late Shri Radha Krishan",
    groomPlace: "Native Place: Chandausi, Sambhal",
    brideParents: "Smt. Vandana Gupta & Shri Rajendra Kumar Gupta",
    brideGrandparents: "Late Shri Devi Prasad Gupta & Late Smt. Laxmi Devi Gupta",
    bridePlace: "Place: Gorakhpur"
  },

  // ---- Invitation lines on the family page (under "ॐ गणेशाय नमः") ----
  hostInvitation: {
    intro: "With new dreams & desires, bride and groom are stepping into a new beginning of married life",
    hosts: [
      "Mrs. Manjul Krishna & Mr. Rajeev Krishna",
      "Mrs. Archana Krishna & Mr. Prabhat Krishna"
    ],
    request: "solicit your gracious presence on the auspicious occasion of the wedding ceremony of their beloved"
  },

  // ---- Cover / intro text --------------------------------------------
  coverHashtag: "#VasuKiMuskaan",
  coverInviteLine: "The Krishna Family invite you and your family to celebrate the auspicious wedding of Apporv and Shraddha.",

  // ---- Logo used on the cover seal -----------------------------------
  // The seal draws the "AS" monogram and the names as text (index.html)
  // over this frame artwork.
  logo: {
    src: "assets/images/logo-frame.png"
  },

  // ---- Dates ------------------------------------------------------------
  // weddingDate MUST stay in this exact format - it drives the countdown.
  weddingDate: "2027-02-16T13:00:00",
  weddingDateDisplay: "Tuesday · 16th February 2027",
  weddingDateShort: "16th February, 2027",
  tagline: "The start of a beautiful journey, shared with the ones we love most.",

  // ---- Polaroid stack ("Our Beautiful Moments") ---------------------------
  // Each photo becomes a polaroid in the pile, in this order. Add
  // caption: "..." to a photo to change the line written under it.
  galleryCaption: "Forever Begins Here",
  gallery: [
    { img: "assets/images/reel/reel-1.jpg", portrait: true },
    { img: "assets/images/reel/reel-2.jpg", portrait: true },
    { img: "assets/images/reel/reel-3.jpg", portrait: true },
    { img: "assets/images/reel/reel-4.jpg", portrait: true },
    { img: "assets/images/reel/reel-5.jpg", portrait: true },
    { img: "assets/images/reel/reel-6.jpg", portrait: true },
    { img: "assets/images/reel/reel-7.jpg", portrait: true }
  ],

  // ---- Venue -------------------------------------------------------------
  venue: {
    name: "Sahu Jhunni Lal Dharamshala",
    address: "Chandausi, Sambhal, Uttar Pradesh",
    mobile: "",
    mapQuery: "Sahu Jhunni Lal Dharamshala, Chandausi",
    directionsUrl: "https://www.google.com/maps?q=sahu+jhunni+lal+dharamshala+chandausi",
    img: null
  },

  // ---- Ceremonies ("Sacred Ceremonies") ---------------------------------
  // Each card is a gold arched-window design drawn in code.
  // palette: emerald, rust, midnight, saffron, plum, sage
  // motif:   safa (turban), marigold, rings, agni (sacred fire), varmala, doli
  // time: one time line, or schedule: [{label, time}] for several.
  ceremonies: [
    {
      palette: "emerald",
      motif: "safa",
      name: "Ghudchadi",
      subtitle: "The groom rides in style",
      date: "Sunday · 14th February 2027",
      time: "8:00 PM",
      venue: "Residence, Krishna Cold Storage"
    },
    {
      palette: "rust",
      motif: "marigold",
      name: "Haldi Carnival & Mahila Sangeet",
      subtitle: "A colourful fiesta of haldi, songs & dance",
      date: "Monday · 15th February 2027",
      time: "12:00 PM onwards",
      themeLabelHeading: "Theme",
      themeLabel: "Rust Orange",
      venue: "Sahu Jhunni Lal Dharamshala, Chandausi"
    },
    {
      palette: "midnight",
      motif: "rings",
      name: "Cocktail & Ring Ceremony",
      subtitle: "Sip, sparkle & say ‘Yes’",
      date: "Monday · 15th February 2027",
      time: "8:00 PM onwards",
      venue: "Sahu Jhunni Lal Dharamshala, Chandausi"
    },
    {
      palette: "saffron",
      motif: "agni",
      name: "Pheras",
      subtitle: "Seven sacred vows around the holy fire",
      date: "Tuesday · 16th February 2027",
      time: "1:00 PM",
      venue: "Sahu Jhunni Lal Dharamshala, Chandausi"
    },
    {
      palette: "plum",
      motif: "varmala",
      name: "Reception & Jaimala",
      subtitle: "Happily ever after party",
      date: "Tuesday · 16th February 2027",
      schedule: [
        { label: "Reception (Preetibhoj)", time: "8:00 PM" },
        { label: "Jaimala", time: "9:30 PM" }
      ],
      venue: "Sahu Jhunni Lal Dharamshala, Chandausi"
    },
    {
      palette: "sage",
      motif: "doli",
      name: "Vidai",
      subtitle: "From celebration to farewell, wrapped in love and tears",
      date: "Wednesday · 17th February 2027",
      venue: "Sahu Jhunni Lal Dharamshala, Chandausi"
    }
  ],

  // ---- Background music -----------------------------------------------
  // Song: "Sahiba". music.mp3 is already trimmed to begin 20 seconds into
  // the original track, so it starts there and every loop does too.
  audio: {
    src: "assets/audio/music.mp3"
  },

  // ---- Footer ---------------------------------------------------------
  footer: {
    compliments: {
      title: "With Best Compliments From",
      lines: [
        "Sunita Gupta",
        "Preeti Varshney",
        "Sachin Krishna & Surbhi Krishna",
        "Aditya Krishna & Harshita Krishna"
      ]
    },
    awaitingEyes: {
      title: "Awaiting Eyes",
      names: [
        "Er. Neville Santamaria & Er. Sana Gupta",
        "Er. Shishir Naresh & Er. Ria Gupta",
        "Er. Akshat Krishna & Dr. Sheetal Krishna",
        "Er. Rajul Krishna & Vanya Krishna",
        "Dt. Mudita, Dr. Prarthna",
        "Shrey, Ruhansh, Jivansh",
        "and All Krishna Family"
      ]
    },
    rsvp: {
      title: "R.S.V.P.",
      names: [
        "Er. Sanjeev Varshney & Rekha Rani",
        "Er. Rahul Gupta & Nimisha Gupta",
        "Nirdosh Kumar & Saroj Varshney",
        "Jitendra Kumar & Radha Varshney",
        "Kapil Kumar & Reena Varshney"
      ],
      mobiles: []
    },
    firm: {
      title: "Firm",
      lines: [
        "Krishna Cold Storage, Krishna Steel Works,",
        "Krishna Traders, Krishna Food Industry,",
        "J.S.R. Carters & Decorators"
      ]
    },
    childRequest: {
      title: "Child Request",
      message: "Please do come in my Mammu's wedding",
      names: "Abigail"
    }
  }
};
