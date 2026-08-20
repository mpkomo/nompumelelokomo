import { createFileRoute, Link } from '@tanstack/react-router'
import { allJobs, allEducations } from 'content-collections'
import { Badge } from '@/components/ui/badge'
import {
  Mail,
  Phone,
  HardHat,
  Ruler,
  ClipboardList,
  ArrowRight,
} from 'lucide-react'

export const Route = createFileRoute('/')({
  component: Home,
})

const technicalSkills = [
  'AutoCAD',
  'BIM Modelling',
  'CCS Candy',
  'Cost X',
  'Sage People 300',
  'Advanced MS Office Suite',
  'Budgeting & Forecasting',
  'Risk Management',
  'Quality Assurance',
  'Planning & Coordination',
]

const softSkills = [
  'Communication',
  'Decision Making',
  'Analytical & Critical Thinking',
  'Coaching & Mentoring',
  'Customer Service',
  'Creative Innovation',
  'Objective Handling',
  'Public Speaking',
]

const certificates = [
  {
    title: 'Certificate in Construction Management',
    issuer: 'University of Johannesburg',
    level: 'NQF Level 7',
    year: '2021',
  },
]

function Home() {
  const jobs = [...allJobs].sort(
    (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime(),
  )
  const education = [...allEducations].sort(
    (a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime(),
  )

  return (
    <div className="bg-background text-foreground">
      {/* Hero */}
      <section className="bg-blueprint paper-grain text-primary-foreground overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
          <div>
            <p className="uppercase tracking-[0.3em] text-accent text-xs md:text-sm font-semibold mb-6">
              Portfolio · Built Environment
            </p>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-black leading-[0.95] mb-6">
              Nompumelelo
              <br />
              Komo
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/80 max-w-xl mb-2">
              Construction Graduate
            </p>
            <p className="text-primary-foreground/60 max-w-xl mb-10">
              Skilled, Motivated &amp; Ready for New Opportunities
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-accent text-accent-foreground font-semibold uppercase tracking-wide text-sm px-6 py-3 rounded-sm hover:brightness-95 transition"
              >
                Get In Touch
                <ArrowRight size={16} />
              </a>
              <a
                href="#experience"
                className="inline-flex items-center gap-2 border border-primary-foreground/30 font-semibold uppercase tracking-wide text-sm px-6 py-3 rounded-sm hover:bg-primary-foreground/10 transition"
              >
                View Experience
              </a>
            </div>
          </div>
          <div className="relative justify-self-center">
            <div className="absolute -inset-3 border-2 border-accent/50 rounded-sm rotate-3" />
            <img
              src="/headshot-on-white.jpg"
              alt="Portrait of Nompumelelo Komo"
              className="relative w-56 h-64 md:w-64 md:h-72 object-cover rounded-sm shadow-2xl"
            />
          </div>
        </div>
      </section>
      <div className="hazard-rule" />

      {/* About */}
      <section id="about" className="max-w-6xl mx-auto px-6 py-20 scroll-mt-16">
        <div className="grid md:grid-cols-[auto_1fr] gap-10 items-start">
          <div className="flex items-center gap-3 md:flex-col md:items-start">
            <HardHat className="text-accent" size={32} />
            <h2 className="font-display text-3xl md:text-4xl font-extrabold uppercase">
              About Me
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-muted-foreground max-w-3xl">
            I am a motivated and hardworking Construction Graduate with a
            strong interest in developing my career within the construction
            industry. Alongside my academic background in construction, I
            have gained valuable experience in administration and customer
            service, which has strengthened my communication, organization,
            problem-solving, and teamwork skills. I am adaptable, eager to
            learn, and able to work effectively both independently and as
            part of a team. I am seeking an opportunity where I can apply my
            knowledge and experience, contribute to the organization, and
            continue growing as a construction professional.
          </p>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="bg-secondary/50 border-y border-border scroll-mt-16">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="flex items-center gap-3 mb-12">
            <Ruler className="text-accent" size={32} />
            <h2 className="font-display text-3xl md:text-4xl font-extrabold uppercase">
              Skills
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <h3 className="font-display text-xl font-bold uppercase tracking-wide mb-4">
                Technical Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {technicalSkills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="outline"
                    className="text-sm px-3 py-1.5 bg-card border-primary/20"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-display text-xl font-bold uppercase tracking-wide mb-4">
                Soft Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {softSkills.map((skill) => (
                  <Badge
                    key={skill}
                    className="text-sm px-3 py-1.5 bg-primary text-primary-foreground"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="max-w-6xl mx-auto px-6 py-20 scroll-mt-16">
        <div className="flex items-center gap-3 mb-12">
          <ClipboardList className="text-accent" size={32} />
          <h2 className="font-display text-3xl md:text-4xl font-extrabold uppercase">
            Education
          </h2>
        </div>
        <div className="relative border-l-2 border-accent/40 pl-8 space-y-10 ml-2">
          {education.map((entry) => (
            <div key={entry.school} className="relative">
              <span className="absolute -left-[2.55rem] top-1 w-4 h-4 rounded-full bg-accent border-4 border-background" />
              <p className="text-sm font-semibold uppercase tracking-wide text-accent-foreground/70">
                {new Date(entry.startDate).getFullYear()} –{' '}
                {entry.endDate ? new Date(entry.endDate).getFullYear() : 'Present'}
              </p>
              <h3 className="font-display text-2xl font-bold mt-1">
                {entry.school}
              </h3>
              <p className="text-muted-foreground font-medium mt-1">
                {entry.summary}
              </p>
              <p className="text-muted-foreground mt-3 max-w-2xl">
                {entry.content}
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {entry.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certificates */}
        <div className="mt-16">
          <h3 className="font-display text-2xl font-bold uppercase tracking-wide mb-6">
            Certificates
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {certificates.map((cert) => (
              <div
                key={cert.title}
                className="border border-border bg-card rounded-sm p-5 shadow-sm"
              >
                <p className="font-display text-lg font-bold">{cert.title}</p>
                <p className="text-muted-foreground text-sm mt-1">
                  {cert.issuer} · {cert.level}
                </p>
                <p className="text-accent-foreground/70 text-sm font-semibold mt-2">
                  {cert.year}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="bg-primary text-primary-foreground scroll-mt-16">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <h2 className="font-display text-3xl md:text-4xl font-extrabold uppercase mb-12">
            Work Experience
          </h2>
          <div className="space-y-6">
            {jobs.map((job) => (
              <div
                key={job.jobTitle}
                className="bg-primary-foreground/5 border border-primary-foreground/15 rounded-sm p-6"
              >
                <div className="flex flex-wrap justify-between gap-4 mb-3">
                  <div>
                    <h3 className="font-display text-xl font-bold">
                      {job.jobTitle}
                    </h3>
                    <p className="text-primary-foreground/70 text-sm">
                      {job.company} · {job.location}
                    </p>
                  </div>
                  <Badge className="bg-accent text-accent-foreground h-fit">
                    {new Date(job.startDate).getFullYear()} –{' '}
                    {job.endDate ? new Date(job.endDate).getFullYear() : 'Present'}
                  </Badge>
                </div>
                <p className="text-primary-foreground/80 leading-relaxed mb-4">
                  {job.summary}
                </p>
                <div className="flex flex-wrap gap-2">
                  {job.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="border-primary-foreground/30 text-primary-foreground/80"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-20 scroll-mt-16">
        <h2 className="font-display text-3xl md:text-4xl font-extrabold uppercase mb-4">
          Let's Connect
        </h2>
        <p className="text-muted-foreground max-w-2xl mb-10">
          Open to graduate opportunities, site roles, and construction
          management positions. Reach out directly or send a message.
        </p>
        <div className="grid sm:grid-cols-2 gap-6 max-w-2xl">
          <a
            href="mailto:mp.komo@gmail.com"
            className="flex items-center gap-4 border border-border bg-card rounded-sm p-5 hover:border-accent transition-colors"
          >
            <Mail className="text-accent" size={24} />
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-semibold">mp.komo@gmail.com</p>
            </div>
          </a>
          <a
            href="tel:+27722718043"
            className="flex items-center gap-4 border border-border bg-card rounded-sm p-5 hover:border-accent transition-colors"
          >
            <Phone className="text-accent" size={24} />
            <div>
              <p className="text-sm text-muted-foreground">Phone</p>
              <p className="font-semibold">+27 72 271 8043</p>
            </div>
          </a>
        </div>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 mt-10 bg-primary text-primary-foreground font-semibold uppercase tracking-wide text-sm px-6 py-3 rounded-sm hover:brightness-110 transition"
        >
          Send a Message
          <ArrowRight size={16} />
        </Link>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Nompumelelo Komo. All rights reserved.
      </footer>
    </div>
  )
}
