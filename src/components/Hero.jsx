import { intro } from '../data/site.js'

export default function Hero() {
  return (
    <section className="wrap hero">
      <h1 className="title">Software Developer</h1>
      <p className="intro">{intro}</p>
    </section>
  )
}
