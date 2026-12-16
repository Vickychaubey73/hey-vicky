/**
 * Centralized Profile Configuration for Hey Vicky
 * -----------------------------------------------
 * Edit personal details, avatar path, social links, and free resources here
 * without modifying any UI components.
 */

export const profileConfig = {
  site: {
    brandName: 'Hey Vicky',
    title: 'Vicky Chaubey | Connect With Me',
    description:
      'Vicky Chaubey (@vickychaubey373) — Full Stack Developer. Building ideas into reality. Connect via Email, Instagram, LinkedIn, GitHub, YouTube, Portfolio, and Free Resources.',
    shareTitle: 'Vicky Chaubey (@vickychaubey373) — Full Stack Developer',
    shareText:
      'Connect with Vicky Chaubey (@vickychaubey373) — Full Stack Developer. Building ideas into reality.',
    canonicalUrl: '', // Optional: set your deployed Vercel URL (e.g., 'https://hey-vicky.vercel.app')
  },

  person: {
    name: 'Vicky Chaubey',
    username: '@vickychaubey373',
    profession: 'Full Stack Developer',
    tagline: 'Building ideas into reality.',
    // Original profile photograph (served from public/profile.png)
    avatar: '/profile.png',
    fallbackAvatar: '/avatar-placeholder.svg',
    avatarAlt: 'Vicky Chaubey',
    initials: 'VC',
    statusLabel: 'Open to collaborate',
    email: 'vickychaubey373@gmail.com',
  },

  /**
   * Primary Social & Action Link Cards
   */
  links: [
    {
      id: 'email',
      type: 'email',
      title: 'Email',
      subtitle: "Let's get in touch",
      url: 'mailto:vickychaubey373@gmail.com',
      brandColor: '#EA4335',
    },
    {
      id: 'linkedin',
      type: 'linkedin',
      title: 'LinkedIn',
      subtitle: 'Connect with me',
      url: 'https://www.linkedin.com/in/vicky-chaubey/',
      brandColor: '#0A66C2',
    },
    {
      id: 'github',
      type: 'github',
      title: 'GitHub',
      subtitle: 'Explore my code',
      url: 'https://github.com/codewithvicky80-cpu',
      brandColor: '#181717',
    },
    {
      id: 'youtube',
      type: 'youtube',
      title: 'YouTube',
      subtitle: 'Code With Vicky',
      url: 'https://www.youtube.com/@codewithvicky-w5p',
      brandColor: '#FF0000',
    },
    {
      id: 'instagram',
      type: 'instagram',
      title: 'Instagram',
      subtitle: 'A glimpse of my life',
      url: 'https://www.instagram.com/vickychaubey373/',
      brandColor: '#E4405F',
    },
    {
      id: 'portfolio',
      type: 'portfolio',
      title: 'My Portfolio',
      subtitle: 'Explore my work',
      url: 'https://vicky-chaubey.vercel.app/',
      brandColor: '#34866B',
    },
    {
      id: 'resources',
      type: 'resources',
      title: 'Free Resources',
      subtitle: 'Source code, notes and developer tools',
      action: 'resources',
      brandColor: '#34866B',
    },
  ],

  /**
   * Free Resources Section
   */
  resources: {
    heading: 'Free Resources',
    subheading: 'Curated source code, study notes, and developer utilities',
    categories: ['All', 'Source Code', 'Notes', 'Developer Tools'],
    items: [
      {
        id: 'gh-repos',
        title: 'Open Source Repositories',
        description: 'Browse full-stack projects, starter code, and experiments on GitHub.',
        category: 'Source Code',
        url: 'https://github.com/codewithvicky80-cpu?tab=repositories',
        badge: 'GitHub',
      },
      {
        id: 'yt-tutorials',
        title: 'Code With Vicky Tutorials',
        description: 'Step-by-step coding walkthroughs, project builds, and dev insights.',
        category: 'Source Code',
        url: 'https://www.youtube.com/@codewithvicky-w5p',
        badge: 'YouTube',
      },
      {
        id: 'portfolio-projects',
        title: 'Featured Project Case Studies',
        description: 'Live demos, architecture highlights, and interactive builds.',
        category: 'Developer Tools',
        url: 'https://vicky-chaubey.vercel.app/',
        badge: 'Portfolio',
      },
    ],
  },

  footer: {
    text: 'Designed & Built by Vicky Chaubey',
  },
}
