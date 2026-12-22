const RESULTS_MAP = {
  golden: { title: 'The Playful Optimist', contents: 'You bring joy to any situation and love a good time.' },
  poodle: { title: 'The Elegant Thinker', contents: 'You have a sharp mind and consider all angles before acting.' },
  husky: { title: 'The Resilient Explorer', contents: 'You are strong, independent and always pushing your limits.' }
};

// key: pup-bed-toy
const COMBOS = {
  "golden-golden-golden": {
    "title": "The Loyal Guardian",
    "contents": "You are dependable and protective, valuing security and close bonds with those you trust."
  },
  "golden-golden-poodle": {
    "title": "The Playful Optimist",
    "contents": "You bring joy to any situation with your cheerful, bubbly personality and love for a good time."
  },
  "golden-golden-husky": {
    "title": "The Focused Competitor",
    "contents": "You are goal-oriented and determined. Once you set your mind to something, you see it through."
  },
  "golden-poodle-golden": {
    "title": "The Relaxed Companion",
    "contents": "You are easy-going and love a chill night in with a good friend. Comfort is your top priority."
  },
  "golden-poodle-poodle": {
    "title": "The Gentle Dreamer",
    "contents": "You have a sweet and sensitive soul. You enjoy quiet moments and dreaming big."
  },
  "golden-poodle-husky": {
    "title": "The Energetic Dreamer",
    "contents": "You are a mix of adventure and comfort, always ready for a new activity but just as happy to nap."
  },
  "golden-husky-golden": {
    "title": "The Social Butterfly",
    "contents": "You thrive in social settings, love making new friends, and are always the center of attention."
  },
  "golden-husky-poodle": {
    "title": "The Friendly Soul",
    "contents": "You are a warm, inviting person who makes everyone feel welcome and at ease."
  },
  "golden-husky-husky": {
    "title": "The Cheerful Adventurer",
    "contents": "You're always up for an adventure and see the positive in every challenge you face."
  },
  "poodle-golden-golden": {
    "title": "The Quiet Achiever",
    "contents": "You are methodical and determined, preferring to work quietly and efficiently towards your goals."
  },
  "poodle-golden-poodle": {
    "title": "The Reserved Intellectual",
    "contents": "You are thoughtful and observant, enjoying complex puzzles and quiet reflection."
  },
  "poodle-golden-husky": {
    "title": "The Disciplined Performer",
    "contents": "You are highly focused and excel at tasks that require precision and skill."
  },
  "poodle-poodle-golden": {
    "title": "The Refined Intellectual",
    "contents": "You appreciate the finer things in life and enjoy stimulating conversations and a quiet, elegant environment."
  },
  "poodle-poodle-poodle": {
    "title": "The Elegant Thinker",
    "contents": "You have a refined taste and a sharp mind. You prefer to consider all angles before acting."
  },
  "poodle-poodle-husky": {
    "title": "The Strategic Player",
    "contents": "You approach challenges with a strategic mindset, always planning your next move."
  },
  "poodle-husky-golden": {
    "title": "The Confident Planner",
    "contents": "You are a natural leader who plans and organizes, ensuring everything goes smoothly."
  },
  "poodle-husky-poodle": {
    "title": "The Stylish Socialite",
    "contents": "You have impeccable taste and are always at the heart of the latest trends, with a knack for entertaining."
  },
  "poodle-husky-husky": {
    "title": "The Curious Innovator",
    "contents": "You have an inquisitive nature and love to explore new ideas and creative solutions."
  },
  "husky-golden-golden": {
    "title": "The Resilient Explorer",
    "contents": "You are strong, independent, and thrive in challenging situations. You are always pushing your limits."
  },
  "husky-golden-poodle": {
    "title": "The Energetic Rebel",
    "contents": "You are full of life and have a bit of a mischievous streak. You love to challenge the status quo."
  },
  "husky-golden-husky": {
    "title": "The Determined Trailblazer",
    "contents": "You are driven and possess an unyielding spirit. You love to forge your own path and explore new territories."
  },
  "husky-poodle-golden": {
    "title": "The Laid-Back Adventurer",
    "contents": "You're all about the thrill of the journey, but you also know when to take a break and recharge."
  },
  "husky-poodle-poodle": {
    "title": "The Lively Free Spirit",
    "contents": "You live life on your own terms, guided by a sense of fun and an adventurous spirit."
  },
  "husky-poodle-husky": {
    "title": "The Spontaneous Voyager",
    "contents": "You are impulsive and love to travel without a plan, embracing the unexpected turns of life."
  },
  "husky-husky-golden": {
    "title": "The Adventurous Companion",
    "contents": "You're a great friend on a long journey, always up for a good time and a challenging adventure."
  },
  "husky-husky-poodle": {
    "title": "The Go-Getter",
    "contents": "You are action-oriented and dynamic. You have a high energy level and love to keep busy."
  },
  "husky-husky-husky": {
    "title": "The Ultimate Team Player",
    "contents": "You're loyal and cooperative, excelling at working with others to achieve a common goal."
  }
};
