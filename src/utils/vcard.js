/**
 * Generates and downloads a .vcf contact card using only confirmed
 * personal details and links from profileConfig.
 */
export function downloadVCard(profileConfig) {
  const { person, links, site } = profileConfig
  const confirmedLinks = links.filter((item) => item.url && item.type !== 'email')

  const nameParts = person.name.trim().split(/\s+/)
  const firstName = nameParts[0] || ''
  const lastName = nameParts.slice(1).join(' ') || ''

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${person.name}`,
    `N:${lastName};${firstName};;;`,
    ...(person.username ? [`NICKNAME:${person.username}`] : []),
    `TITLE:${person.profession}`,
    `NOTE:${person.tagline}`,
  ]

  if (person.email) {
    lines.push(`EMAIL;TYPE=INTERNET:${person.email}`)
  }

  const portfolio = confirmedLinks.find((l) => l.type === 'portfolio')
  if (portfolio?.url) {
    lines.push(`URL:${portfolio.url}`)
  } else if (site.canonicalUrl) {
    lines.push(`URL:${site.canonicalUrl}`)
  } else if (typeof window !== 'undefined') {
    lines.push(`URL:${window.location.origin}`)
  }

  confirmedLinks.forEach((item) => {
    if (item.type !== 'portfolio' && item.url) {
      lines.push(`X-SOCIALPROFILE;TYPE=${item.type}:${item.url}`)
    }
  })

  lines.push('END:VCARD')

  const blob = new Blob([lines.join('\r\n')], {
    type: 'text/vcard;charset=utf-8',
  })
  const objectUrl = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = objectUrl
  anchor.download = `${person.name.toLowerCase().replace(/\s+/g, '-')}.vcf`
  document.body.appendChild(anchor)
  anchor.click()
  document.body.removeChild(anchor)
  setTimeout(() => URL.revokeObjectURL(objectUrl), 1000)
}
