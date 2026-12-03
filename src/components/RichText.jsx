import React from 'react'

// Renders text with **bold** segments, matching the emphasis used in the resume.
const RichText = ({ text }) =>
  text.split('**').map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-ink-900">{part}</strong>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  )

export default RichText
