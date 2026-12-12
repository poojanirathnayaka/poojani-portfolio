
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#090D18] text-[#F1F5F9]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <h2 className="text-2xl font-bold tracking-wider">
          PR<span className="text-[#20C9F3]">.</span>
        </h2>

        <div className="hidden gap-8 text-sm text-gray-300 md:flex">
          <a href="#about" className="hover:text-[#20C9F3]">About</a>
          <a href="#skills" className="hover:text-[#20C9F3]">Skills</a>
          <a href="#projects" className="hover:text-[#20C9F3]">Projects</a>
          <a href="#education" className="hover:text-[#20C9F3]">Education</a>
          <a href="#contact" className="hover:text-[#20C9F3]">Contact</a>
        </div>

        <a
          href="#contact"
          className="rounded-full border border-[#20C9F3] px-5 py-2 text-sm text-[#20C9F3] transition hover:bg-[#20C9F3] hover:text-[#090D18]"
        >
          Let's Talk
        </a>
      </nav>

      <section className="mx-auto grid min-h-[80vh] max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2">
        <div>
          <p className="mb-5 font-mono text-sm tracking-[0.25em] text-[#20C9F3]">
            HELLO, WORLD! I'M
          </p>

          <h1 className="text-5xl font-bold leading-tight md:text-7xl">
            Poojani
            <br />
            <span className="bg-gradient-to-r from-[#20C9F3] to-[#8957FF] bg-clip-text text-transparent">
              Rathnayaka
            </span>
          </h1>

          <h2 className="mt-7 text-xl font-medium text-gray-300 md:text-2xl">
            Aspiring AI & Machine Learning Engineer
          </h2>

          <p className="mt-6 max-w-xl leading-8 text-gray-400">
            Artificial Intelligence undergraduate passionate about
            Machine Learning, Data Analysis and building intelligent
            solutions through technology.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-lg bg-[#20C9F3] px-7 py-3 font-semibold text-[#090D18] transition hover:scale-105"
            >
              View Projects →
            </a>

            <a
              href="#contact"
              className="rounded-lg border border-gray-600 px-7 py-3 transition hover:border-[#8957FF] hover:text-[#8957FF]"
            >
              Contact Me
            </a>
          </div>

          <p className="mt-12 font-mono text-xs tracking-widest text-gray-500">
            ARTIFICIAL INTELLIGENCE • TECHNOLOGY • INNOVATION
          </p>
        </div>

        <div className="flex justify-center">
          <div className="relative flex h-72 w-72 items-center justify-center rounded-full border border-[#20C9F3]/30 bg-gradient-to-br from-[#20C9F3]/10 to-[#8957FF]/20 shadow-[0_0_100px_rgba(32,201,243,0.12)] md:h-96 md:w-96">
            <div className="absolute inset-5 rounded-full border border-dashed border-[#8957FF]/50" />
            <div className="text-center">
              <span className="bg-gradient-to-r from-[#20C9F3] to-[#8957FF] bg-clip-text text-8xl font-bold text-transparent md:text-9xl">
                PR
              </span>
              <p className="mt-3 font-mono text-xs tracking-[0.3em] text-gray-400">
                AI / ML ENGINEER
              </p>
            </div>
            <div className="absolute right-8 top-12 h-3 w-3 rounded-full bg-[#20C9F3] shadow-[0_0_20px_#20C9F3]" />
            <div className="absolute bottom-12 left-8 h-3 w-3 rounded-full bg-[#8957FF] shadow-[0_0_20px_#8957FF]" />
          </div>
        </div>
      </section>


      {/* ABOUT SECTION */}
      <section
        id="about"
        className="border-t border-white/10 bg-[#121A2B]/50 px-6 py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="font-mono text-sm tracking-[0.3em] text-[#20C9F3]">
              GET TO KNOW ME
            </p>

            <h2 className="mt-4 text-4xl font-bold md:text-5xl">
              About <span className="text-[#20C9F3]">Me</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-gray-400">
              A little introduction about my academic journey,
              interests and future ambitions.
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-[#090D18] p-8">
              <h3 className="mb-5 text-2xl font-semibold">
                Who Am I?
              </h3>

              <p className="leading-8 text-gray-400">
                I'm Poojani Rathnayaka, an Artificial Intelligence
                undergraduate at SLIIT. I'm passionate about
                exploring how technology and intelligent systems
                can solve real-world problems.
              </p>

              <p className="mt-5 leading-8 text-gray-400">
                My interests include Machine Learning, Data Analysis
                and Software Development. I'm continuously
                developing my technical knowledge through
                academic projects and practical learning.
              </p>
            </div>

            <div className="rounded-2xl border border-[#20C9F3]/20 bg-[#090D18] p-8">
              <h3 className="mb-6 text-2xl font-semibold">
                Academic Journey
              </h3>

              <div className="border-l-2 border-[#20C9F3] pl-6">
                <p className="font-mono text-sm text-[#20C9F3]">
                  2025 – 2029
                </p>

                <h4 className="mt-3 text-xl font-semibold">
                  SLIIT
                </h4>

                <p className="mt-2 text-gray-400">
                  Faculty of Computing
                </p>

                <p className="mt-2 text-gray-400">
                  Artificial Intelligence Undergraduate
                </p>

                <span className="mt-5 inline-block rounded-full border border-[#8957FF]/40 px-4 py-2 text-sm text-[#B49AFF]">
                  Year 2 Undergraduate
                </span>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {[
              {
                number: "01",
                title: "Machine Learning",
                description: "Exploring intelligent models and prediction systems."
              },
              {
                number: "02",
                title: "Data Analysis",
                description: "Discovering insights through data and visualization."
              },
              {
                number: "03",
                title: "Innovation",
                description: "Building practical solutions through technology."
              }
            ].map((item) => (
              <div
                key={item.number}
                className="rounded-xl border border-white/10 bg-[#121A2B] p-6 transition hover:-translate-y-1 hover:border-[#20C9F3]/50"
              >
                <span className="font-mono text-sm text-[#20C9F3]">
                  {item.number}
                </span>

                <h3 className="mt-4 text-xl font-semibold">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* SKILLS SECTION */}
      <section
        id="skills"
        className="border-t border-white/10 bg-[#090D18] px-6 py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="font-mono text-sm tracking-[0.3em] text-[#20C9F3]">
              MY TECHNICAL EXPERTISE
            </p>

            <h2 className="mt-4 text-4xl font-bold md:text-5xl">
              Technical <span className="text-[#20C9F3]">Skills</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-gray-400">
              Technologies and tools I use, along with the areas
              I am currently developing.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                title: "Programming Languages",
                tag: "01",
                skills: ["Python", "Java", "C", "C++", "SQL"]
              },
              {
                title: "Data Science & AI",
                tag: "02",
                skills: ["NumPy", "Pandas", "Matplotlib", "Machine Learning", "NLP"]
              },
              {
                title: "Web Development",
                tag: "03",
                skills: ["HTML", "CSS", "JavaScript", "Spring Boot", "MySQL"]
              },
              {
                title: "Tools & Technologies",
                tag: "04",
                skills: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Scikit-learn (Learning)"]
              }
            ].map((category) => (
              <div
                key={category.tag}
                className="rounded-2xl border border-white/10 bg-[#121A2B] p-8 transition hover:border-[#20C9F3]/40"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">
                    {category.title}
                  </h3>
                  <span className="font-mono text-sm text-[#20C9F3]">
                    {category.tag}
                  </span>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[#20C9F3]/20 bg-[#090D18] px-4 py-2 text-sm text-gray-300 transition hover:border-[#20C9F3] hover:text-[#20C9F3]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* PROJECTS SECTION */}
      <section
        id="projects"
        className="border-t border-white/10 bg-[#121A2B]/50 px-6 py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="font-mono text-sm tracking-[0.3em] text-[#20C9F3]">
              MY RECENT WORK
            </p>

            <h2 className="mt-4 text-4xl font-bold md:text-5xl">
              Featured <span className="text-[#20C9F3]">Projects</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-gray-400">
              Academic and practical projects that reflect my
              interests in software development and artificial intelligence.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {[
              {
                number: "01",
                category: "WEB APPLICATION",
                title: "Computer Spare Parts Management System",
                description:
                  "A web-based inventory management system designed to manage products, track stock and organize warehouse storage locations.",
                contribution:
                  "Worked on inventory and storage location management, QR-based pick ticket generation, and validation mechanisms.",
                technologies: [
                  "Java",
                  "Spring Boot",
                  "MySQL",
                  "Thymeleaf",
                  "HTML",
                  "CSS",
                  "JavaScript"
                ]
              },
              {
                number: "02",
                category: "WEB APPLICATION",
                title: "Online Medicine Store Management System",
                description:
                  "An online medicine store management application developed to support medicine, customer, ordering and stock management.",
                contribution:
                  "Contributed to improving the feedback management system and database connectivity.",
                technologies: [
                  "Java",
                  "Spring Boot",
                  "MySQL",
                  "HTML",
                  "CSS",
                  "JavaScript"
                ]
              },
              {
                number: "03",
                category: "MACHINE LEARNING",
                title: "BBC News Text Categorization",
                description:
                  "An academic machine learning project focused on categorizing BBC News text using Python and a university-provided dataset.",
                contribution:
                  "Worked on a text categorization project exploring machine learning and natural language processing.",
                technologies: [
                  "Python",
                  "Machine Learning",
                  "NLP"
                ]
              }
            ].map((project) => (
              <article
                key={project.number}
                className="group rounded-2xl border border-white/10 bg-[#090D18] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#20C9F3]/50 hover:shadow-[0_10px_40px_rgba(32,201,243,0.08)]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-3xl font-bold text-[#20C9F3]/70">
                    {project.number}
                  </span>

                  <span className="rounded-full border border-[#8957FF]/30 px-3 py-1 font-mono text-xs text-[#B49AFF]">
                    {project.category}
                  </span>
                </div>

                <h3 className="mt-7 text-2xl font-bold transition group-hover:text-[#20C9F3]">
                  {project.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-400">
                  {project.description}
                </p>

                <div className="mt-6 rounded-xl border border-white/5 bg-[#121A2B] p-4">
                  <p className="mb-2 text-sm font-semibold text-[#20C9F3]">
                    My Contribution
                  </p>
                  <p className="text-sm leading-7 text-gray-400">
                    {project.contribution}
                  </p>
                </div>

                <div className="mt-6">
                  <p className="mb-3 text-sm font-semibold text-gray-300">
                    Technologies
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-[#20C9F3]/20 px-3 py-1.5 text-xs text-gray-300"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>


      {/* EDUCATION & ACHIEVEMENTS SECTION */}
      <section
        id="education"
        className="border-t border-white/10 bg-[#090D18] px-6 py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 text-center">
            <p className="font-mono text-sm tracking-[0.3em] text-[#20C9F3]">
              MY ACADEMIC BACKGROUND
            </p>

            <h2 className="mt-4 text-4xl font-bold md:text-5xl">
              Education & <span className="text-[#20C9F3]">Achievements</span>
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {/* EDUCATION */}
            <div className="rounded-2xl border border-white/10 bg-[#121A2B] p-8">
              <p className="font-mono text-sm tracking-widest text-[#20C9F3]">
                EDUCATION
              </p>

              <div className="mt-8 border-l-2 border-[#20C9F3] pl-6">
                <h3 className="text-2xl font-bold">
                  Sri Lanka Institute of Information Technology
                </h3>

                <p className="mt-3 text-gray-400">
                  Faculty of Computing
                </p>

                <p className="mt-2 text-gray-300">
                  Undergraduate – Year 2, Semester 2
                </p>

                <p className="mt-2 text-gray-400">
                  Expected Graduation: 2029
                </p>

                <div className="mt-5 rounded-lg border border-[#8957FF]/30 bg-[#8957FF]/10 p-4">
                  <p className="text-sm font-semibold text-[#B49AFF]">
                    Academic Direction
                  </p>
                  <p className="mt-2 text-sm leading-6 text-gray-300">
                   specialization: Artificial Intelligence
                    
                  </p>
                </div>
              </div>
            </div>

            {/* ACHIEVEMENTS */}
            <div className="rounded-2xl border border-white/10 bg-[#121A2B] p-8">
              <p className="font-mono text-sm tracking-widest text-[#20C9F3]">
                ACHIEVEMENTS
              </p>

              <div className="mt-8 rounded-xl border border-[#20C9F3]/20 bg-[#090D18] p-6">
                <span className="text-3xl">🏆</span>

                <h3 className="mt-5 text-xl font-bold">
                  Top 10 Achievement
                </h3>

                <p className="mt-3 leading-7 text-gray-400">
                  Achieved Top 10 placement in the Fundamentals
                  of Computing Project during the first year.
                </p>

                <span className="mt-5 inline-block rounded-full border border-[#20C9F3]/30 px-4 py-2 text-xs text-[#20C9F3]">
                  First Year Achievement
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="border-t border-white/10 bg-[#121A2B]/50 px-6 py-24"
      >
        <div className="mx-auto max-w-5xl">
          <div className="mb-14 text-center">
            <p className="font-mono text-sm tracking-[0.3em] text-[#20C9F3]">
              GET IN TOUCH
            </p>

            <h2 className="mt-4 text-4xl font-bold md:text-5xl">
              Let's Work <span className="text-[#20C9F3]">Together</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-gray-400">
              I'm interested in AI, Machine Learning and Software
              Engineering opportunities. Feel free to connect with me
              for internships, collaborations and professional discussions.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <a
              href="mailto:poojanirathnayaka85@gmail.com"
              className="rounded-2xl border border-white/10 bg-[#090D18] p-7 text-center transition hover:-translate-y-2 hover:border-[#20C9F3]"
            >
              <span className="text-3xl">✉</span>
              <h3 className="mt-4 font-semibold">Email</h3>
              <p className="mt-2 break-all text-sm text-gray-400">
                poojanirathnayaka85@gmail.com
              </p>
            </a>

            <a
              href="https://www.linkedin.com/in/poojani-rathnayaka-1b7349367"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-white/10 bg-[#090D18] p-7 text-center transition hover:-translate-y-2 hover:border-[#20C9F3]"
            >
              <span className="text-3xl">in</span>
              <h3 className="mt-4 font-semibold">LinkedIn</h3>
              <p className="mt-2 text-sm text-gray-400">
                Connect professionally
              </p>
            </a>

            <a
              href="https://github.com/poojanirathnayaka"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-white/10 bg-[#090D18] p-7 text-center transition hover:-translate-y-2 hover:border-[#20C9F3]"
            >
              <span className="text-3xl">⌘</span>
              <h3 className="mt-4 font-semibold">GitHub</h3>
              <p className="mt-2 text-sm text-gray-400">
                Explore my repositories
              </p>
            </a>
          </div>

          <div className="mt-12 rounded-2xl border border-[#20C9F3]/20 bg-[#090D18] p-8 text-center">
            <h3 className="text-2xl font-bold">
              Have an opportunity?
            </h3>

            <p className="mt-3 text-gray-400">
              Let's connect and build something meaningful.
            </p>

            <a
              href="mailto:poojanirathnayaka85@gmail.com"
              className="mt-7 inline-block rounded-lg bg-[#20C9F3] px-8 py-3 font-semibold text-[#090D18] transition hover:scale-105"
            >
              Send Me an Email →
            </a>
          </div>
        </div>
      </section>


      <footer className="border-t border-white/10 px-6 py-6 text-center text-sm text-gray-500">
        © 2026 Poojani Rathnayaka. All rights reserved.
      </footer>
    </main>
  );
}
