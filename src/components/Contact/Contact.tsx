import styles from './Contact.module.css'

const links = [
  // CV-en ligger i public/, så den får adressen /CV-Tone-Lill-Aarsheim.pdf.
  // Den åpnes i ny fane (nettleserens PDF-visning), der man selv kan laste ned.
  { label: 'CV (PDF)', href: '/CV-Tone-Lill-Aarsheim.pdf', icon: '↗' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/tone-lill-aarsheim/', icon: '↗' },
  { label: 'GitHub', href: 'https://github.com/tonelila', icon: '↗' },
  { label: 'Arbeidet fra dHealth 2026', href: 'https://pubmed.ncbi.nlm.nih.gov/42119108/', icon: '↗' },
]

function Contact() {
  return (
    <section id="kontakt" className={styles.contact}>
      <div className={styles.inner}>
        <div className={styles.intro}>
          <h2 className={styles.title}>Ta gjerne kontakt</h2>
          <p>Jeg ser etter sommerjobb i 2027 og svarer gjerne på spørsmål.</p>
          <a className={styles.email} href="mailto:tl.aarsheim@gmail.com">tl.aarsheim@gmail.com</a>
        </div>

        <div className={styles.links}>
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              // alle lenkene åpnes i ny fane, så besøkende ikke forlater siden
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{link.label}</span>
              <span aria-hidden="true">{link.icon}</span>
            </a>
          ))}
          <p className={styles.note}>Karakterutskrift sendes på forespørsel.</p>
        </div>
      </div>

      <p className={styles.footer}>© 2026 Tone-Lill Aarsheim · laget med React og TypeScript</p>
    </section>
  )
}

export default Contact
