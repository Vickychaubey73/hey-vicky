import {
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from 'react-icons/fa6'
import { FolderGit2, Globe, Mail } from 'lucide-react'

const ICON_MAP = {
  email: {
    Icon: Mail,
    badgeClass:
      'bg-[#EA4335]/12 text-[#EA4335] ring-1 ring-[#EA4335]/15 dark:bg-[#EA4335]/18 dark:text-[#FCA5A5] dark:ring-[#EA4335]/25',
  },
  linkedin: {
    Icon: FaLinkedinIn,
    badgeClass:
      'bg-[#0A66C2]/12 text-[#0A66C2] ring-1 ring-[#0A66C2]/15 dark:bg-[#0A66C2]/22 dark:text-[#60A5FA] dark:ring-[#60A5FA]/20',
  },
  github: {
    Icon: FaGithub,
    badgeClass:
      'bg-[#181717]/10 text-[#181717] ring-1 ring-[#181717]/12 dark:bg-white/12 dark:text-[#F0F6FC] dark:ring-white/15',
  },
  youtube: {
    Icon: FaYoutube,
    badgeClass:
      'bg-[#FF0000]/12 text-[#FF0000] ring-1 ring-[#FF0000]/15 dark:bg-[#FF0000]/20 dark:text-[#F87171] dark:ring-[#F87171]/20',
  },
  instagram: {
    Icon: FaInstagram,
    badgeClass:
      'bg-[#E4405F]/12 text-[#E4405F] ring-1 ring-[#E4405F]/15 dark:bg-[#E4405F]/20 dark:text-[#F472B6] dark:ring-[#F472B6]/20',
  },
  portfolio: {
    Icon: Globe,
    badgeClass:
      'bg-[#34866B]/14 text-[#34866B] ring-1 ring-[#34866B]/18 dark:bg-[#45B08C]/20 dark:text-[#6EE7B7] dark:ring-[#6EE7B7]/20',
  },
  resources: {
    Icon: FolderGit2,
    badgeClass:
      'bg-[#34866B]/14 text-[#34866B] ring-1 ring-[#34866B]/18 dark:bg-[#45B08C]/20 dark:text-[#6EE7B7] dark:ring-[#6EE7B7]/20',
  },
}

export function BrandIcon({ type, size = 'md' }) {
  const entry = ICON_MAP[type] || ICON_MAP.portfolio
  const { Icon, badgeClass } = entry

  if (size === 'sm') {
    return <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
  }

  return (
    <span
      className={`flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-2xl transition-transform duration-200 group-hover:scale-105 sm:h-14 sm:w-14 ${badgeClass}`}
      aria-hidden="true"
    >
      <Icon className="h-6 w-6 sm:h-[26px] sm:w-[26px]" />
    </span>
  )
}
