export const site = {
  name: "Joyce Akré",
  description: "Le journal officiel de Joyce Akré : louange, adoration, témoignages et actualités musicales.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://joyceakre.com",
  socials: {
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "",
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL ?? "",
    youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL ?? "",
  },
};
