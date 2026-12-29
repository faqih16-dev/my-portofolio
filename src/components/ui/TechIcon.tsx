interface TechIconProps {
  name: string
  size?: number
}

export function TechIcon({ name, size = 16 }: TechIconProps) {
  const key = name.toLowerCase()

  if (key.includes("html") || key.includes("css")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="gp-tech-icon">
        <path fill="#E34F26" d="M3 2l1.6 18.2L12 22l7.4-1.8L21 2H3z" />
        <path fill="#fff" d="M12 17.6l4.1-1.1.4-4.7H9.6l-.2-2.3h7.3l.2-2.2H7.1l.6 6.7h6.4l-.2 2.4-1.9.5-1.9-.5-.1-1.4H7.8l.2 3.1L12 17.6z" />
      </svg>
    )
  }

  if (key.includes("javascript")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="gp-tech-icon">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
        <path
          fill="#1A1A1A"
          d="M10.7 17.2c0 1.4-.8 2.1-2.1 2.1-.9 0-1.6-.4-2-.1l-.1.1 1-1.4c.3.5.7.8 1.2.8.5 0 .8-.3.8-1V11h1.6v6.2zm3.9 2.1c-1.3 0-2.3-.6-2.8-1.5l1.3-.8c.3.5.8.9 1.5.9.7 0 1.1-.3 1.1-.8 0-.5-.4-.7-1.2-1.1l-.4-.2c-1.2-.5-1.9-1.1-1.9-2.4 0-1.2.9-2.1 2.3-2.1 1 0 1.8.4 2.3 1.3l-1.2.8c-.3-.5-.6-.7-1.1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1.1 1l.4.2c1.4.6 2.1 1.2 2.1 2.5 0 1.4-1.1 2.2-2.6 2.2z"
        />
      </svg>
    )
  }

  if (key.includes("typescript")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="gp-tech-icon">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6" />
        <path
          fill="#fff"
          d="M11.6 12.6H9.4v6.7H7.7v-6.7H5.5v-1.4h6.1v1.4zm2.9 6.8c-1.1 0-2-.4-2.5-.9v-1.6c.7.6 1.5 1 2.3 1 .8 0 1.3-.3 1.3-.8 0-.5-.4-.8-1.4-1.2-1.4-.6-2.2-1.2-2.2-2.5 0-1.3 1-2.2 2.6-2.2 1 0 1.8.2 2.3.6v1.5c-.6-.4-1.3-.7-2-.7-.7 0-1.1.3-1.1.7 0 .5.4.7 1.4 1.1 1.4.6 2.2 1.2 2.2 2.5 0 1.4-1 2.3-2.9 2.3z"
        />
      </svg>
    )
  }

  if (key.includes("react")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="gp-tech-icon">
        <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
        <g fill="none" stroke="#61DAFB" strokeWidth="1.4">
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </g>
      </svg>
    )
  }

  if (key.includes("tailwind")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="gp-tech-icon">
        <path
          fill="#06B6D4"
          d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35C13.38 10.85 14.5 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.5 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35C8.38 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.15 9.5 12 7 12z"
        />
      </svg>
    )
  }

  if (key.includes("gsap")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="gp-tech-icon">
        <circle cx="12" cy="12" r="9.5" fill="#88CE02" />
        <path
          fill="#102100"
          d="M13.2 5.5L7.8 13h3.6l-.6 5.5 5.4-7.5h-3.6l.6-5.5z"
        />
      </svg>
    )
  }

  if (key.includes("git")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="gp-tech-icon">
        <path
          fill="#F05032"
          d="M21.6 11.2L12.8 2.4a1.2 1.2 0 0 0-1.6 0L9.4 4.2l2.3 2.3a1.4 1.4 0 0 1 1.8 1.8l2.2 2.2a1.4 1.4 0 1 1-.8.8l-2-2v5.4a1.4 1.4 0 1 1-1.2 0V9.2a1.4 1.4 0 0 1-.8-1.8L8.6 5.1 2.4 11.2a1.2 1.2 0 0 0 0 1.6l8.8 8.8a1.2 1.2 0 0 0 1.6 0l8.8-8.8a1.2 1.2 0 0 0 0-1.6z"
        />
      </svg>
    )
  }

  if (key.includes("node")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="gp-tech-icon">
        <path fill="#339933" d="M12 2L3.5 7v10L12 22l8.5-5V7L12 2z" />
        <path fill="#fff" d="M12 7.2L16.2 9.6v4.8L12 16.8l-4.2-2.4V9.6L12 7.2z" opacity="0.25" />
      </svg>
    )
  }

  if (key.includes("postgres")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="gp-tech-icon">
        <ellipse cx="12" cy="6.5" rx="7.5" ry="3.2" fill="#336791" />
        <path fill="#336791" d="M4.5 6.5v11c0 1.8 3.4 3.2 7.5 3.2s7.5-1.4 7.5-3.2v-11c0 1.8-3.4 3.2-7.5 3.2S4.5 8.3 4.5 6.5z" opacity="0.85" />
      </svg>
    )
  }

  if (key.includes("api") || key.includes("json")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="gp-tech-icon">
        <path d="M8 6L3 12l5 6" />
        <path d="M16 6l5 6-5 6" />
        <path d="M13 5l-2 14" />
      </svg>
    )
  }

  if (key.includes("responsive")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="gp-tech-icon">
        <rect x="2" y="4" width="14" height="11" rx="2" />
        <path d="M7 19h4" />
        <rect x="16" y="8" width="6" height="12" rx="1.4" />
      </svg>
    )
  }

  if (key.includes("figma") || key.includes("slicing")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="gp-tech-icon">
        <path fill="#F24E1E" d="M8.5 3A3 3 0 0 0 8.5 9H12V3H8.5z" />
        <path fill="#FF7262" d="M12 3v6h3.5a3 3 0 0 0 0-6H12z" />
        <path fill="#A259FF" d="M8.5 9a3 3 0 0 0 0 6H12V9H8.5z" />
        <path fill="#1ABCFE" d="M15.5 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
        <path fill="#0ACF83" d="M8.5 15a3 3 0 1 0 3 3v-3H8.5z" />
      </svg>
    )
  }

  if (key.includes("localstorage") || key.includes("state")) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="gp-tech-icon">
        <rect x="4" y="4" width="16" height="6" rx="1.5" />
        <rect x="4" y="14" width="16" height="6" rx="1.5" />
        <circle cx="8" cy="7" r="0.8" fill="currentColor" />
        <circle cx="8" cy="17" r="0.8" fill="currentColor" />
      </svg>
    )
  }

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="gp-tech-icon">
      <path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3z" />
    </svg>
  )
}
