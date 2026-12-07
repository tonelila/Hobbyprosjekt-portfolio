import styles from './Divider.module.css'
import waves from '../../assets/dividers/waves.svg'
import torn from '../../assets/dividers/torn.svg'
import ribbonWave from '../../assets/dividers/ribbon-wave.svg'
import bow from '../../assets/dividers/sloyfe.png'

// Én komponent, tre utseender. Hvilket som vises styres av `variant`-propen.
type Variant = 'waves' | 'torn' | 'ribbon'

interface DividerProps {
  variant: Variant
}

function Divider({ variant }: DividerProps) {
  // Skillene er pynt, så skjermlesere skal hoppe over dem (aria-hidden + alt="")
  if (variant === 'waves') {
    return (
      <div className={styles.waves} aria-hidden="true">
        <img src={waves} alt="" />
      </div>
    )
  }

  if (variant === 'torn') {
    return (
      <div className={styles.torn} aria-hidden="true">
        <img src={torn} alt="" />
      </div>
    )
  }

  // 'ribbon': bølgekant, blondebånd og sløyfe
  return (
    <div className={styles.ribbon} aria-hidden="true">
      <img className={styles.ribbonWave} src={ribbonWave} alt="" />
      <div className={styles.band}>
        <div className={styles.lace} />
        <img className={styles.bow} src={bow} alt="" />
      </div>
    </div>
  )
}

export default Divider
