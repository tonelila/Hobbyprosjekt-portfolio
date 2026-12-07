import styles from './ProjectCard.module.css'
import type { Project } from '../../data/projects'

interface ProjectCardProps {
  project: Project
}

function ProjectCard({ project }: ProjectCardProps) {
  const { path, meta, title, intro, sections, reflection, tags, link } = project

  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <span>{path}</span>
        <span>{meta}</span>
      </div>

      <h3 className={styles.title}>{title}</h3>
      <p className={styles.intro}>{intro}</p>

      {/* Viser bare seksjonene hvis prosjektet har noen */}
      {sections.length > 0 && (
        <div className={styles.sections}>
          {sections.map((section) => (
            <div key={section.heading} className={styles.section}>
              <h4>{section.heading}</h4>
              {section.text && <p>{section.text}</p>}
              {section.list && (
                <ul>
                  {section.list.map((item) => <li key={item}>{item}</li>)}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {reflection && <p className={styles.reflection}>{reflection}</p>}

      {tags && (
        <ul className={styles.tags}>
          {tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
      )}

      {link && (
        <a className={styles.link} href={link.href} target="_blank" rel="noopener noreferrer">
          {link.label} →
        </a>
      )}
    </article>
  )
}

export default ProjectCard
