import { useState } from 'react'
import styles from './Projects.module.css'
import Folder from '../Folder/Folder'
import ProjectCard from '../ProjectCard/ProjectCard'
import { folders } from '../../data/projects'

function Projects() {
  // Hvilken mappe som er åpen. null = ingen.
  // Bachelor er åpen fra start
  const [openId, setOpenId] = useState<string | null>('bachelor')

  const openFolder = folders.find((folder) => folder.id === openId)

  return (
    <section id="prosjekter" className={styles.projects}>
      <div className={styles.inner}>
        <h2 className={styles.title}>Prosjekter</h2>

        <div className={styles.grid}>
          {folders.map((folder) => (
            <Folder
              key={folder.id}
              label={folder.label}
              meta={folder.meta}
              files={folder.files}
              isOpen={folder.id === openId}
              // klikk på åpen mappe lukker den, ellers åpnes den
              onClick={() => setOpenId(folder.id === openId ? null : folder.id)}
            />
          ))}
        </div>

        {openFolder && (
          <div className={styles.panel}>
            {openFolder.projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default Projects
