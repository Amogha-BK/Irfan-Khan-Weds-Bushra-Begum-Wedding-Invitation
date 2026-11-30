import { entranceMedia } from "./invitation/entranceMedia.ts";

export type Celebration = {
  id: "nikah" | "reception";
  shortName: string;
  title: string;
  dateLabel: string;
  timeLabel?: string;
  venue?: string;
  address?: string;
  supportingLine: string;
  start: string;
  calendarTitle: string;
  image: string;
  scene: "lanterns" | "fire" | "candlelight";
  mapUrl?: string;
  compact?: boolean;
  wishesFrom?: string;
  hostAddress?: string;
};

const nikahVenue = {
  name: "Mannat Manzil",
  address: "Sanjivini Vihar 7th lane, Near Sriram Nagar, Aska Road, Brahmapur, Odisha 760002",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=7MF68QHP%2B8M",
};

const walimaVenue = {
  name: "Lucky Celebration open mandap",
  address: "Tulsi Nagar 7th Lane, Aska road, Brahmapur, Odisha 760001",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=8Q9R%2BWF+Brahmapur%2C+Odisha",
};

const groomParents = "Hussain Khan & Tahera Begum";

export const invitationConfig = {
  couple: {
    first: "Bushra",
    second: "Irfan",
    groomFullName: "Irfan Khan",
    brideFullName: "Bushra Begum",
    brideQualification: "",
    groomQualification: "",
    groomParents: `S/o ${groomParents}`,
    brideParents: "D/o Asgar Sharif & Taherun Nisha",
    brideGrandparents: "",
    groomGrandparents: "",
  },
  weddingLabel: "20 December 2026",
  countdownTarget: "2026-12-20T10:00:00+05:30",
  islamicInvocation: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
  invitationLine: "Together with their families, Irfan Khan and Bushra Begum request the honour of your presence and duas on the auspicious occasion of their Nikah.",
  blessingLine: "\"And We created you in pairs\" (Qur'an 78:8). Your presence and duas mean the world to us.",
  closingBlessing: "We look forward to celebrating this blessed occasion with you.",
  homeAddress: "Berhampur, Odisha, India",
  hosts: groomParents,
  rsvp: "+91 8763889175",
  wishesFrom: groomParents,
  monogram: "/assets/monogram-aa.png",
  artwork: entranceMedia.courtyard,
  venue: nikahVenue,
  contacts: ["+91 8763889175"] as string[],
  optional: {
    travel: "",
    stay: "",
    contact: "+91 8763889175",
    musicUrl: "/assets/kudmayi.m4a",
    whatsappHostNumber: "918763889175",
  },
  celebrations: [
    {
      id: "nikah",
      shortName: "Nikah",
      title: "Nikah",
      dateLabel: "Sunday, 20 December 2026",
      timeLabel: "10:00 AM · Lunch at 1:00 PM",
      venue: nikahVenue.name,
      address: nikahVenue.address,
      supportingLine: "Nikah at 10:00 AM, followed by Lunch at 1:00 PM.",
      start: "2026-12-20T10:00:00+05:30",
      calendarTitle: "Irfan & Bushra · Nikah",
      image: "/assets/wedding-ceremony-hd-opt.webp",
      scene: "candlelight",
      mapUrl: nikahVenue.mapUrl,
    },
    {
      id: "reception",
      shortName: "Dawat-e-Walima",
      title: "Dawat-e-Walima",
      dateLabel: "Tuesday, 22 December 2026",
      timeLabel: "9:00 PM",
      venue: walimaVenue.name,
      address: walimaVenue.address,
      supportingLine: "Dawat-e-Walima at 9:00 PM.",
      start: "2026-12-22T21:00:00+05:30",
      calendarTitle: "Irfan & Bushra · Dawat-e-Walima",
      image: "/assets/reception-hd-opt.webp",
      scene: "lanterns",
      mapUrl: walimaVenue.mapUrl,
      compact: true,
      wishesFrom: groomParents,
      hostAddress: "Berhampur, Odisha, India",
    },
  ] satisfies Celebration[],
  calendar: { timezone: "Asia/Kolkata" },
} as const;
