import styles from './Folder.module.css'

interface FolderProps {
  label: string
  meta: string
  files: string[]
  isOpen: boolean
  onClick: () => void
}

// En <button> (ikke <div>) så mappa kan brukes med tastatur og skjermleser.
// aria-expanded forteller skjermlesere om panelet under er åpent.
function Folder({ label, meta, files, isOpen, onClick }: FolderProps) {
  return (
    <button
      type="button"
      className={`${styles.folder} ${isOpen ? styles.open : ''}`}
      onClick={onClick}
      aria-expanded={isOpen}
    >
      <span className={styles.back} />
      <span className={`${styles.paper} ${styles.paperBack}`} />
      <span className={styles.paper}>
        {files.map((file) => <span key={file}>{file}</span>)}
      </span>
      <span className={styles.front}>
        <span className={styles.label}>{label}</span>
        <span className={styles.meta}>{meta}</span>
      </span>
    </button>
  )
}

export default Folder
