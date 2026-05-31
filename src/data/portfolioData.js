// src/data/portfolioData.js
export const defaultPortfolioData = {
  instagram: {
    followers: 247000,
    engagement: 4.8,
    reach: 1250000,
    profileVisits: 89000,
    growth: 12.5,
    stories: 34500,
    saves: 23400,
    shares: 15600
  },
  youtube: {
    subscribers: 189000,
    views: 4200000,
    watchTime: 125000,
    avgViewDuration: 312,
    growth: 8.3,
    ctr: 7.2,
    likes: 89200,
    comments: 5600
  },
  reels: [
    {
      id: 1,
      thumbnail: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=400&h=600&fit=crop",
      title: "Morning Routine That Changed My Life",
      views: 1245000,
      likes: 89200,
      comments: 3400,
      shares: 12000,
      platform: "instagram",
      date: "2025-02-15"
    },
    {
      id: 2,
      thumbnail: "https://images.unsplash.com/photo-1499364615650-ec38552f4f34?w=400&h=600&fit=crop",
      title: "3 Hours in Tokyo (Ultimate Guide)",
      views: 980000,
      likes: 67100,
      comments: 2800,
      shares: 8900,
      platform: "youtube",
      date: "2025-02-10"
    },
    {
      id: 3,
      thumbnail: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=600&fit=crop",
      title: "Day in the Life of a Creator",
      views: 2100000,
      likes: 145000,
      comments: 5200,
      shares: 25100,
      platform: "instagram",
      date: "2025-02-18"
    },
    {
      id: 4,
      thumbnail: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=600&fit=crop",
      title: "My Secret Content Strategy",
      views: 756000,
      likes: 42300,
      comments: 1800,
      shares: 6700,
      platform: "tiktok",
      date: "2025-02-12"
    },
    {
      id: 5,
      thumbnail: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=600&fit=crop",
      title: "Editing Hacks That Save Hours",
      views: 1890000,
      likes: 112000,
      comments: 4100,
      shares: 18900,
      platform: "youtube",
      date: "2025-02-20"
    },
    {
      id: 6,
      thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop",
      title: "How I Got 1M Followers",
      views: 3450000,
      likes: 234000,
      comments: 8900,
      shares: 45600,
      platform: "instagram",
      date: "2025-02-22"
    }
  ],
  aiWorkflow: {
    tools: ["ChatGPT-4", "Midjourney V6", "Runway Gen-2", "CapCut AI", "ElevenLabs", "DALL-E 3", "Synthesia", "HeyGen"],
    weeklyContentGenerated: 45,
    timeSaved: 12,
    aiScripts: 28,
    aiEdited: 32,
    aiThumbnails: 40,
    aiCaptions: 52
  },
  collaborations: [
    {
      id: 1,
      brand: "Nike",
      campaign: "Just Do It Challenge",
      status: "active",
      earnings: 12500,
      date: "2025-02-15",
      deliverables: 3,
      completed: 1
    },
    {
      id: 2,
      brand: "Adobe",
      campaign: "Creative Cloud for Creators",
      status: "completed",
      earnings: 8500,
      date: "2025-01-10",
      deliverables: 2,
      completed: 2
    },
    {
      id: 3,
      brand: "Canva",
      campaign: "Design with AI",
      status: "pending",
      earnings: 5000,
      date: "2025-03-01",
      deliverables: 4,
      completed: 0
    },
    {
      id: 4,
      brand: "Samsung",
      campaign: "Galaxy Creator Series",
      status: "active",
      earnings: 15000,
      date: "2025-02-20",
      deliverables: 3,
      completed: 1
    }
  ],
  contentCalendar: [
    { id: 1, title: "Morning Routine Reel", platform: "instagram", date: "2025-03-01", status: "scheduled", time: "09:00" },
    { id: 2, title: "Editing Tutorial", platform: "youtube", date: "2025-03-02", status: "draft", time: "15:00" },
    { id: 3, title: "Q&A Session", platform: "instagram", date: "2025-03-03", status: "scheduled", time: "18:00" },
    { id: 4, title: "Behind the Scenes", platform: "tiktok", date: "2025-03-04", status: "published", time: "12:00" }
  ],
  audienceInsights: {
    topCountries: [
      { country: "USA", percentage: 34 },
      { country: "UK", percentage: 18 },
      { country: "India", percentage: 15 },
      { country: "Canada", percentage: 12 },
      { country: "Australia", percentage: 8 }
    ],
    ageGroups: [
      { group: "18-24", percentage: 42 },
      { group: "25-34", percentage: 38 },
      { group: "35-44", percentage: 15 },
      { group: "45+", percentage: 5 }
    ],
    gender: { male: 48, female: 52 },
    peakHours: [9, 12, 15, 18, 21, 22]
  },
  userSettings: {
    theme: "dark",
    notifications: true,
    emailAlerts: true
  }
};

export const portfolioData = defaultPortfolioData;