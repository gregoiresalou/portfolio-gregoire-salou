import { MotionConfig } from 'framer-motion'
import { Mail } from 'lucide-react'
import Navbar from './components/Navbar'
import ProfileSection from './components/ProfileSection'
import ProjectsSection from './components/ProjectsSection'
import ExperienceSection from './components/ExperienceSection'
import EducationSection from './components/EducationSection'
import SkillsSection from './components/SkillsSection'
import ContactSection from './components/ContactSection'
import { ToastProvider } from './components/Toast'
import { LinkedinIcon } from './components/ui'
import { profile } from './data/portfolioData'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <Navbar />
        <main className="overflow-x-clip">
          <ProfileSection />
          <ProjectsSection />
          <ExperienceSection />
          <EducationSection />
          <SkillsSection />
          <ContactSection />
        </main>
        <footer className="border-t border-line bg-surface">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:px-6">
            <p>
              © {new Date().getFullYear()} {profile.fullName} · Élève-ingénieur en Cybersécurité
            </p>
            <div className="flex items-center gap-4">
              <a href={`mailto:${profile.email}`} className="hover:text-ink" aria-label="E-mail">
                <Mail className="h-[18px] w-[18px]" />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink" aria-label="LinkedIn">
                <LinkedinIcon className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>
        </footer>
      </ToastProvider>
    </MotionConfig>
  )
}
