
import { BotCommand } from './types';

export const COMMAND_LIST: BotCommand[] = [
  // General
  { trigger: '.menu', description: 'Show all available categories and commands', category: 'General', usage: '.menu' },
  { trigger: '.ping', description: 'Check bot latency and server speed', category: 'General', usage: '.ping' },
  { trigger: '.alive', description: 'Check if the bot is currently active', category: 'General', usage: '.alive' },
  { trigger: '.owner', description: 'Get owner contact information', category: 'General', usage: '.owner' },
  { trigger: '.runtime', description: 'Show total uptime of the bot session', category: 'General', usage: '.runtime' },

  // Admin
  { trigger: '.kick', description: 'Remove a member from the group', category: 'Group', usage: '.kick @user' },
  { trigger: '.add', description: 'Add a member to the group', category: 'Group', usage: '.add 237xxxxxx' },
  { trigger: '.promote', description: 'Give admin rights to a member', category: 'Group', usage: '.promote @user' },
  { trigger: '.demote', description: 'Remove admin rights from a member', category: 'Group', usage: '.demote @user' },
  { trigger: '.tagall', description: 'Mention all group members', category: 'Group', usage: '.tagall' },
  { trigger: '.hidetag', description: 'Send a message mentioning all without showing tags', category: 'Group', usage: '.hidetag (text)' },
  { trigger: '.mute', description: 'Only admins can send messages', category: 'Group', usage: '.mute' },
  { trigger: '.unmute', description: 'Allow everyone to send messages', category: 'Group', usage: '.unmute' },
  { trigger: '.link', description: 'Get the group invite link', category: 'Group', usage: '.link' },
  { trigger: '.revoke', description: 'Reset the group invite link', category: 'Group', usage: '.revoke' },

  // Owner
  { trigger: '.eval', description: 'Evaluate JavaScript code (Owner Only)', category: 'Tools', usage: '.eval (code)' },
  { trigger: '.exec', description: 'Execute terminal commands', category: 'Tools', usage: '.exec (command)' },
  { trigger: '.setprefix', description: 'Change the bot command prefix', category: 'Tools', usage: '.setprefix !' },
  { trigger: '.bc', description: 'Broadcast a message to all chats', category: 'Tools', usage: '.bc (message)' },
  { trigger: '.join', description: 'Join a group via link', category: 'Tools', usage: '.join (link)' },

  // Downloader
  { trigger: '.play', description: 'Search and download YouTube Audio', category: 'Media', usage: '.play (song name)' },
  { trigger: '.video', description: 'Search and download YouTube Video', category: 'Media', usage: '.video (video name)' },
  { trigger: '.tiktok', description: 'Download TikTok video without watermark', category: 'Media', usage: '.tiktok (link)' },
  { trigger: '.ig', description: 'Download Instagram Reels/Photos', category: 'Media', usage: '.ig (link)' },
  { trigger: '.fb', description: 'Download Facebook videos', category: 'Media', usage: '.fb (link)' },
  { trigger: '.spotify', description: 'Download track from Spotify', category: 'Media', usage: '.spotify (link)' },
  { trigger: '.git', description: 'Download GitHub repository as ZIP', category: 'Media', usage: '.git (link)' },

  // Search
  { trigger: '.google', description: 'Search anything on Google', category: 'Tools', usage: '.google (query)' },
  { trigger: '.wiki', description: 'Get information from Wikipedia', category: 'Tools', usage: '.wiki (query)' },
  { trigger: '.lyrics', description: 'Search song lyrics', category: 'Tools', usage: '.lyrics (song)' },
  { trigger: '.weather', description: 'Check weather of a city', category: 'Tools', usage: '.weather (city)' },
  { trigger: '.imdb', description: 'Get movie/series information', category: 'Tools', usage: '.imdb (title)' },

  // Media Tools
  { trigger: '.sticker', description: 'Convert image/video to sticker', category: 'Media', usage: '.sticker (reply to media)' },
  { trigger: '.img', description: 'Generate high-quality AI images', category: 'Media', usage: '.img (prompt)' },
  { trigger: '.tts', description: 'Convert text to natural speech', category: 'Media', usage: '.tts (text)' },
  { trigger: '.removebg', description: 'Remove background from an image', category: 'Media', usage: '.removebg (reply to image)' },
  { trigger: '.toaudio', description: 'Convert video to MP3 audio', category: 'Media', usage: '.toaudio (reply to video)' },

  // Fun
  { trigger: '.joke', description: 'Get a random funny joke', category: 'Tools', usage: '.joke' },
  { trigger: '.meme', description: 'Get a trending meme', category: 'Media', usage: '.meme' },
  { trigger: '.quote', description: 'Get an inspirational quote', category: 'Tools', usage: '.quote' },
  { trigger: '.fact', description: 'Learn a random interesting fact', category: 'Tools', usage: '.fact' },
  { trigger: '.simi', description: 'Talk to the chat bot', category: 'Tools', usage: '.simi (text)' },
];

export const SYSTEM_DEFAULTS = {
  prefix: '.',
  botName: 'Porté Loco237',
  owner: 'Loco Dev',
  workType: 'public',
};
