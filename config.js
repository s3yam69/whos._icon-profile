/*
 * CENTRAL CONFIG
 * --------------
 * Change any text, link, image, song, project or detail in this file.
 * Save the file and reload the page. Every tab reads from this object.
 *
 * Images can be local paths such as "assets/avatar.png" or full https:// URLs.
 * To change the Spotify player, edit `music.embedId` (the part after /album/ or /playlist/).
 * To change a project or journal link, edit its `url`.
 */
window.SITE_CONFIG = {
  site: {
    title: "whos._icon",
    description:
      "Seyam — student, Discord server owner, and creator of the OWO VAULT community.",
    frameColor: "#111113",
    background: "#09090b"
  },

  profile: {
    name: "Seyam",
    handle: "@whos._icon",
    avatar: "assets/avatar.png",
    status: "dnd", // fallback until Lanyard loads; dnd | online | idle | offline
    discordUserId: "1242296206651297843",
    bio: "I’m a student and the owner of OWO VAULT. I enjoy gaming, learning new things, and building communities. VaultSync is one of my bot projects.",
    commissionsLabel: "OWO VAULT",
    serverCreatedAt: "2026-12-08T00:00:00+06:00"
  },

  featuredTrack: {
    title: "Daddy Issues",
    artist: "The Neighbourhood",
    cover: "assets/music/cover-daddy-issues.png",
    url: "https://www.last.fm/music/The+Neighbourhood/_/Daddy+Issues",
    expandLabel: "Open full player",
    lyricMessage: "asking the band for the lyric sheet…"
  },

  // The second tab is a single Spotify embed player with five songs.
  // "I'm Sorry..." by The Neighbourhood is a five-track EP.
  music: {
    title: "music",
    subtitle: "a few songs i keep on repeat",
    embedType: "album", // "album" or "playlist"
    embedId: "64uUQtKfndQguejYmA40lL",
    embedName: "I'm Sorry...",
    description: "soft indie, late-night drive songs and a little bit of noise. press play and stay a while.",
    embedHeight: 480,
    openLabel: "open in spotify",
    note: "player powered by spotify"
  },

  projects: [
    {
      id: "vaultsync",
      title: "VaultSync",
      url: "https://discord.gg/kpW5XhXfG5",
      date: "2026",
      metric: "OWO",
      metricLabel: "VAULT",
      image: "assets/icon.png",
      description: "VaultSync is my Discord bot project, connected to my journey as a student and the OWO VAULT community.",
      stats: [
        { value: "OWO VAULT", label: "community" },
        { value: "2026", label: "project year" }
      ],
      moreStats: [],
      tags: ["discord", "bot", "community"]
    }
  ],

  journal: {
    title: "journal",
    subtitle: "small notes from my learning journey",
    posts: [
      {
        id: "my-journey",
        title: "Learning, building and growing",
        url: "https://github.com/s3yam69",
        date: "2026-12-19",
        dateLabel: "December 19, 2026",
        readTime: "2 min read",
        excerpt: "I’m a student who enjoys gaming, learning technology, and managing an online community.",
        content: [
          "I’m currently a student, and I enjoy exploring technology and learning how websites and Discord bots work.",
          "I own the OWO VAULT Discord community and work on VaultSync as a personal bot project.",
          "This portfolio is a place to share my interests, projects, and community."
        ]
      }
    ]
  },

  more: {
    title: "more",
    subtitle: "everything else that didn't fit anywhere",
    tiles: [
      { id: "setup", title: "setup", subtitle: "gear & apps", icon: "devices" },
      { id: "contact", title: "contact", subtitle: "say hi", icon: "chat" },
      {
        id: "commissions",
        title: "commissions",
        subtitle: "work with us",
        icon: "briefcase",
        wide: true,
        action: "modal"
      }
    ],

    setup: {
      title: "interests",
      subtitle: "things i enjoy and spend time learning",
      sections: [
        {
          title: "interests",
          layout: "pills",
          items: ["Gaming", "Discord communities", "Web development", "Learning JavaScript", "Creative projects"]
        },
        {
          title: "community",
          layout: "cards",
          items: [
            { label: "server", name: "OWO VAULT", sub: "Discord community", icon: "discord", size: "full", large: true },
            { label: "bot project", name: "VaultSync", sub: "Personal Discord bot project", icon: "code", size: "full", large: true }
          ]
        }
      ]
    },

    contact: {
      title: "contact",
      subtitle: "have something to build? my inbox is open",
      email: "bgseyamff@gmail.com",
      copyLabel: "copy",
      copiedLabel: "copied",
      socials: [
        {
          label: "github",
          handle: "@whos._icon",
          url: "https://github.com/s3yam69",
          brand: "github",
          copy: false
        },
        {
          label: "youtube",
          handle: "@whos._icon",
          url: "https://www.youtube.com/@whos._icon",
          brand: "youtube",
          copy: false
        },
        {
          label: "discord",
          handle: "@whos._icon",
          url: "https://discord.gg/kpW5XhXfG5",
          brand: "discord",
          copy: true
        }
      ]
    },

    commissions: {
      title: "OWO VAULT",
      subtitle: "my Discord community",
      stats: [
        { value: "OWO", label: "community" },
        { value: "2026", label: "established" }
      ],
      links: [
        { label: "Join OWO VAULT", url: "https://discord.gg/kpW5XhXfG5" },
        { label: "VaultSync", url: "https://github.com/s3yam69" }
      ],
      noteStrong: "Welcome to OWO VAULT.",
      noteRest: " A Discord community owned by Seyam.",
      servicesTitle: "inside the community",
      services: [
        { title: "OWO VAULT", text: "Join the server and connect with the community.", icon: "discordBot" },
        { title: "VaultSync", text: "A personal Discord bot project.", icon: "layers" }
      ],
      stepsTitle: "connect",
      steps: [
        { title: "join", text: "Open the OWO VAULT Discord invite." },
        { title: "say hello", text: "Meet the community and take part." }
      ],
      paymentsTitle: "links",
      payments: [{ label: "Discord invite", icon: "discord" }],
      paymentStrong: "OWO VAULT",
      paymentRest: " Join the community through the invite link.",
      faqTitle: "faq",
      faqs: [
        { q: "Who owns OWO VAULT?", a: "OWO VAULT is owned by Seyam." },
        { q: "What is VaultSync?", a: "VaultSync is Seyam’s personal Discord bot project." }
      ],
      footerEmail: "bgseyamff@gmail.com",
      footerDiscord: "OWO VAULT",
      footerNote: "student • server owner"
    }
  }
};
