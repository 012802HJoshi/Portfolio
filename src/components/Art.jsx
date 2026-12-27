// Puts one of our own SVG files in the page, so that animations can reach its parts.
export default function Art({ svg, className = '', ...rest }) {
  return <div className={`art ${className}`} dangerouslySetInnerHTML={{ __html: svg }} {...rest} />
}
