import {
  FaFacebook,
  FaInstagram,
  FaYoutube,
  FaLinkedin,
  FaXTwitter,
  FaWhatsapp,
  FaTiktok,
  FaPinterest,
  FaTelegram,
  FaDiscord,
  FaGithub,
  FaSlack,
  FaTwitch,
  FaSnapchat,
  FaThreads,
} from "react-icons/fa6";
import type { IconType } from "react-icons";

export const BRAND_ICONS: Record<string, IconType> = {
  Facebook: FaFacebook,
  Instagram: FaInstagram,
  Youtube: FaYoutube,
  Linkedin: FaLinkedin,
  Twitter: FaXTwitter,
  WhatsApp: FaWhatsapp,
  TikTok: FaTiktok,
  Pinterest: FaPinterest,
  Telegram: FaTelegram,
  Discord: FaDiscord,
  Github: FaGithub,
  Slack: FaSlack,
  Twitch: FaTwitch,
  Snapchat: FaSnapchat,
  Threads: FaThreads,
};

export const BRAND_ICON_NAMES = Object.keys(BRAND_ICONS);
