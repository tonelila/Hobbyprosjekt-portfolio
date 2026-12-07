import styles from './Verv.module.css'
import { vervText, roles } from '../../data/about'

function Verv() {
  return (
    <section id="verv" className={styles.verv}>
      <div className={styles.inner}>
        <div className={styles.text}>
          <h2 className={styles.title}>Verv</h2>
          {vervText.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>

        <ol className={styles.timeline}>
          {roles.map((role) => (
            <li key={role.title + role.when} className={styles.item}>
              {/* data-attributt styrer fargen på prikken i CSS */}
              <span className={styles.dot} data-highlight={role.highlight} aria-hidden="true" />
              <p className={styles.when}>{role.when}</p>
              <h3 className={styles.role}>{role.title}</h3>
              {role.text && <p className={styles.roleText}>{role.text}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default Verv
