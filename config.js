/*
 * ════════════════════════════════════════════════════════════════
 *  EDIT THIS FILE to change your page.
 *  Everything else (index.html) can stay untouched forever.
 *
 *  Links are grouped into sections. Each section has:
 *    title  – the small heading above the buttons ("" for no heading)
 *    links  – list of buttons: { label, url, icon }
 *
 *  TO ADD A LINK: copy one `{ ... }` line inside a section and
 *  change label, url and icon.
 *  TO ADD A SECTION: copy a whole `{ title: "...", links: [...] }`
 *  block and change it.
 *  TO REMOVE: delete the line/block.
 * ════════════════════════════════════════════════════════════════
 */
window.SITE = {
  // Shown as the big heading and in the browser tab
  name: "Maciek",

  // Short line under your name (set to "" to hide it)
  tagline: "Mods, videos & everything else",

  // Optional: "avatar.jpg" (put the image file next to this file).
  // Leave empty to show your initials instead.
  avatar: "",

  // Starting theme: "auto" (follows the visitor's system), "light" or "dark".
  // Visitors can switch anytime with the button in the corner — their
  // choice is remembered in their browser.
  theme: "auto",

  // Optional small text at the very bottom (set to "" to hide it)
  footer: "",

  groups: [
    {
      title: "Socials",
      links: [
        // label  = text on the button
        // url    = where it goes
        // icon   = optional; guessed from the url if left out.
        //          Built-in: github, gitlab, x, twitter, instagram, youtube,
        //          linkedin, discord, twitch, tiktok, bluesky, mastodon, steam,
        //          spotify, reddit, telegram, whatsapp, snapchat, pinterest,
        //          facebook, threads, soundcloud, patreon, kofi, signal, medium,
        //          deviantart, stackoverflow, behance, dribbble, vimeo, tumblr,
        //          roblox, applemusic, letterboxd, goodreads, strava, notion,
        //          figma, modrinth, curseforge, mail, globe, link
        //          You can also use an emoji like "🎮" or your own image.
        { label: "YouTube",   url: "https://www.youtube.com/@Uncatalogued_Studio", icon: "youtube" },
        { label: "TikTok",    url: "https://www.tiktok.com/@m4ciekcore",           icon: "tiktok" },
        { label: "Instagram", url: "https://www.instagram.com/m4ciekcore/",        icon: "instagram" },
        { label: "Twitter",   url: "https://x.com/MaciekWasHere",                  icon: "twitter" },
        { label: "Twitch",    url: "https://www.twitch.tv/m4ciekcore",             icon: "twitch" },
        { label: "Reddit",    url: "https://www.reddit.com/user/M4ciekCore/",      icon: "reddit" },
      ],
    },
    {
      title: "Gaming & Modding",
      links: [
        { label: "Modrinth",   url: "https://modrinth.com/user/maciek2013",                        icon: "modrinth" },
        { label: "CurseForge", url: "https://www.curseforge.com/members/m4ciekcore/projects",      icon: "curseforge" },
        { label: "Roblox",     url: "https://www.roblox.com/users/1574839858/profile",             icon: "roblox" },
        { label: "Steam",      url: "https://steamcommunity.com/id/ItWorksForMe",                  icon: "steam" },
      ],
    },
    {
      title: "Contact & Code",
      links: [
        { label: "GitHub",  url: "https://github.com/maciek3102",                        icon: "github" },
        { label: "Discord", url: "https://discord.com/users/1164485123534749696",        icon: "discord" },
        { label: "Email",   url: "mailto:maciej.bigaj@interia.eu",                       icon: "mail" },
      ],
    },
  ],
};
