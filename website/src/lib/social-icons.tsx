import { Facebook, Instagram, Linkedin, Youtube, Github, Slack, Twitch } from "lucide-react";
import { FaWhatsapp, FaTiktok, FaPinterest, FaTelegram, FaDiscord, FaSnapchat, FaThreads, FaXTwitter } from "react-icons/fa6";

export const SOCIAL_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Facebook,
  Instagram,
  Linkedin,
  Twitter: FaXTwitter,
  Youtube,
  Github,
  Slack,
  Twitch,
  WhatsApp: FaWhatsapp,
  TikTok: FaTiktok,
  Pinterest: FaPinterest,
  Telegram: FaTelegram,
  Discord: FaDiscord,
  Snapchat: FaSnapchat,
  Threads: FaThreads,
};
