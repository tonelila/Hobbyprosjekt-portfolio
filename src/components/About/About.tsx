import styles from './About.module.css'
import { aboutText, facts } from '../../data/about'

function About() {
  return (
    <section id="om-meg" className={styles.about}>
      <div className={styles.inner}>
        <div className={styles.text}>
          <h2 className={styles.title}>Om meg</h2>
          {aboutText.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>

        {/* <dl> = beskrivelsesliste: etikett (dt) + verdi (dd) hører sammen */}
        <dl className={styles.facts}>
          {facts.map((fact) => (
            <div key={fact.label} className={styles.row}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export default About
