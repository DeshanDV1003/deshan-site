import Link from "next/link";
import Image from "next/image";
import { getItems, getPosts } from "@/lib/data";
import ContactForm from "@/components/ContactForm";
import Typed from "@/components/Typed";
import { LinkedIn, GitHub, Mail, Facebook } from "@/components/Icons";

export const revalidate = 60;

const skills: [string, string, string[]][] = [
  ["⌨️", "Languages", ["C#", "Java", "JavaScript", "TypeScript", "C++", "C"]],
  ["🧱", "Frameworks", [".NET Core", "ASP.NET", "Blazor", "React", "React Native", "Expo", "Spring Boot", "Node.js", "Express.js", "Fastify", "Next.js"]],
  ["🗄️", "Databases", ["SQL Server", "MySQL", "PostgreSQL", "MongoDB", "SQLite"]],
  ["☁️", "Cloud & DevOps", ["Azure", "AWS", "Docker", "IIS", "Git", "GitHub", "Bitbucket"]],
  ["🤖", "AI & MLOps", ["Claude API", "Gemini API", "Local models", "OCR (Tesseract)", "AI Agents", "MLOps", "Cybersecurity"]],
  ["✅", "Testing", ["Manual Testing", "Automation Testing", "Postman", "JMeter"]],
  ["🏢", "Domains", ["ERP", "HRIS", "POS", "SFA", "Bank Reconciliation"]],
  ["🤝", "Ways of working", ["Agile", "Project Management", "Team Leadership", "Business Analysis", "Figma"]],
];

const gallery = [
  ["grad-stage.jpg", "NSBM Convocation 2026 — graduating with First Class Honours", true],
  ["grad-family.jpg", "Convocation day with family", false],
  ["agm-speech.jpg", "Addressing the CompuVate AGM as President", false],
  ["agm-award.jpg", "CompuVate AGM 2026", false],
  ["agm-board.jpg", "The CompuVate team", false],
  ["agm-team.jpg", "CompuVate Association — Faculty of Computing, NSBM", true],
] as const;

export default async function Home() {
  const [items, posts] = await Promise.all([getItems(), getPosts()]);
  const experience = items.filter((i) => i.section === "experience");
  const projects = items.filter((i) => i.section === "project");
  const achievements = items.filter((i) => i.section === "achievement");

  return (
    <main>
      <section className="hero" id="home">
        <div className="hero-text reveal">
          <p className="eyebrow"><span className="dot" />Engineer · Team lead · Mentor · Colombo, Sri Lanka</p>
          <h1>Hi, I&apos;m <span className="grad">Deshan Vimukthi</span></h1>
          <h2 className="role">I&apos;m a <Typed /></h2>
          <p className="lead">Software Engineer building enterprise ERP, HRIS, POS and SFA systems with C#, .NET and SQL Server — for clients including LAUGFS Holdings and CBL Group. First Class graduate in Software Engineering.</p>
          <div className="hero-actions">
            <a href="#contact" className="btn">Get in touch</a>
            <a href="/Deshan_De_Silva_CV.pdf" className="btn btn-ghost" download>⬇ Download CV</a>
          </div>
          <div className="socials">
            <a href="https://www.linkedin.com/in/deshan-vimukthi-de-silva-11335b261/" target="_blank" rel="noopener" aria-label="LinkedIn"><LinkedIn /></a>
            <a href="https://github.com/DeshanDV1003" target="_blank" rel="noopener" aria-label="GitHub"><GitHub /></a>
            <a href="https://www.facebook.com/deshan.vimukthi.1276" target="_blank" rel="noopener" aria-label="Facebook"><Facebook /></a>
            <a href="mailto:deshanvimukthi482@gmail.com" aria-label="Email"><Mail /></a>
          </div>
        </div>
        <div className="hero-img reveal">
          <div className="ring" />
          <Image src="/images/Deshan.png" alt="Deshan Vimukthi De Silva" width={380} height={380} priority />
        </div>
      </section>

      <section className="stats reveal" aria-label="Highlights">
        <div className="stat"><strong>2 yrs</strong><span>Industry experience</span></div>
        <div className="stat"><strong>3.80</strong><span>GPA · First Class</span></div>
        <div className="stat"><strong>{projects.length}+</strong><span>Projects shipped</span></div>
        <div className="stat"><strong>2</strong><span>Current roles</span></div>
      </section>

      <section className="section about" id="about">
        <div className="about-img reveal"><Image src="/images/Deshan1.jpeg" alt="Deshan at work" width={480} height={600} /></div>
        <div className="about-text reveal">
          <p className="kicker">About me</p>
          <h2 className="heading">Turning business requirements into <span className="grad">reliable software</span></h2>
          <p>I design, develop and maintain enterprise software — ERP, HRIS, POS and Sales Force Automation systems. I work with cross-functional teams to analyse business requirements, implement scalable features and improve system performance.</p>
          <p>My day-to-day includes financial modules such as Bank Reconciliation, REST API integration, SQL Server optimisation, production troubleshooting, IIS server administration, deployments, code reviews and technical documentation.</p>
          <p>Alongside my role at TechXdoz, I work part-time at Altus Vera building its product suite: a restaurant POS &amp; ERP, a pharmacy POS &amp; ERP, an HRIS and an LMS. There I integrate AI models such as Anthropic Claude and Google Gemini, alongside local models like on-device OCR, to automate work such as reading prescriptions and invoices, and I contribute to MLOps and cybersecurity.</p>
        </div>
      </section>

      <section className="section" id="experience">
        <p className="kicker reveal">Career</p>
        <h2 className="heading reveal">Work <span className="grad">experience</span></h2>
        <ol className="timeline">
          {experience.map((e) => (
            <li key={e.id} className="reveal">
              <div className="tl-head"><h3>{e.title}</h3><span className="date">{e.period}</span></div>
              <p className="org">{e.subtitle}</p>
              <ul>{e.body.split("\n").filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}</ul>
              {e.tags.length > 0 && <div className="tags">{e.tags.map((t) => <span key={t}>{t}</span>)}</div>}
            </li>
          ))}
        </ol>
      </section>

      <section className="section" id="skills">
        <p className="kicker reveal">Toolbox</p>
        <h2 className="heading reveal">Skills &amp; <span className="grad">technologies</span></h2>
        <div className="skill-grid">
          {skills.map(([icon, title, list]) => (
            <div key={title} className="card reveal"><span style={{ fontSize: "1.6rem" }}>{icon}</span><h3>{title}</h3>
              <div className="chips">{list.map((s) => <span key={s}>{s}</span>)}</div></div>
          ))}
        </div>
      </section>

      <section className="section" id="projects">
        <p className="kicker reveal">Work</p>
        <h2 className="heading reveal">Selected <span className="grad">projects</span></h2>
        <div className="project-grid">
          {projects.map((p) => (
            <article key={p.id} className="project reveal">
              <div className="p-top"><i style={{ fontStyle: "normal" }}>{p.icon || "💻"}</i>
                {p.link ? <a href={p.link} target="_blank" rel="noopener" aria-label={`${p.title} on GitHub`}><GitHub /></a> : <span className="p-type">{p.subtitle}</span>}
              </div>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
              <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
            </article>
          ))}
        </div>
        <div className="center reveal"><a href="https://github.com/DeshanDV1003?tab=repositories" target="_blank" rel="noopener" className="btn btn-ghost"><GitHub /> More on GitHub</a></div>
      </section>

      <section className="section" id="education">
        <p className="kicker reveal">Background</p>
        <h2 className="heading reveal">Education</h2>
        <div className="edu-grid">
          <div className="card edu reveal">
            <span className="date">Oct 2022 — Dec 2026</span>
            <h3>BSc (Hons) Software Engineering</h3>
            <p className="org">NSBM Green University</p>
            <p><strong className="grad">First Class Honours · GPA 3.80 / 4.00</strong></p>
            <p>Software design, system analysis, database management and full application development.</p>
          </div>
          <div className="card edu reveal">
            <span className="date">2017 — 2020</span>
            <h3>G.C.E. Advanced Level</h3>
            <p className="org">St. Aloysius&apos; College, Galle</p>
            <p>Biological Science stream.</p>
          </div>
        </div>
      </section>

      <section className="section" id="community">
        <p className="kicker reveal">Beyond work</p>
        <h2 className="heading reveal">Achievements &amp; <span className="grad">community</span></h2>
        <div className="achieve-grid">
          {achievements.map((a) => (
            <div key={a.id} className="card achieve reveal"><span style={{ fontSize: "1.7rem" }}>{a.icon || "⭐"}</span>
              <h3>{a.title}</h3>{a.period && <span className="date">{a.period}</span>}<p>{a.body}</p></div>
          ))}
        </div>
        <div className="gallery">
          {gallery.map(([src, cap, wide]) => (
            <figure key={src} className={`${wide ? "g-wide " : ""}reveal`}>
              <Image src={`/images/${src}`} alt={cap} fill sizes="(max-width: 560px) 100vw, 50vw" />
              <figcaption>{cap}</figcaption>
            </figure>
          ))}
        </div>
      </section>


      <section className="section" id="mentoring">
        <p className="kicker reveal">Giving back</p>
        <h2 className="heading reveal">Mentoring &amp; <span className="grad">teaching</span></h2>
        <div className="mentor-intro reveal">
          <p>I enjoy helping people grow as engineers. At work I lead and support a team; at university I led student communities. Now I&apos;m bringing what I&apos;ve learned in industry into the classroom through lecturing, guest sessions and one-to-one mentoring.</p>
        </div>
        <div className="mentor-grid">
          <div className="card mentor reveal"><span className="m-icon">👥</span><h3>Leading a team</h3>
            <p>At Altus Vera I contribute to project management and team leadership: planning work, reviewing code and helping teammates ship the restaurant, pharmacy, HRIS and LMS products.</p></div>
          <div className="card mentor reveal"><span className="m-icon">🎤</span><h3>Lecturing &amp; guest sessions</h3>
            <p>I teach practical software engineering from real projects: how enterprise systems are designed, built, deployed and supported in production.</p></div>
          <div className="card mentor reveal"><span className="m-icon">🧭</span><h3>Student leadership</h3>
            <p>President of the CompuVate Association, Chief Technical Lead of the Software Engineering Students Association and Secretary of the IEEE Student Branch at NSBM: organising events, competitions and learning sessions for fellow students.</p></div>
          <div className="card mentor reveal"><span className="m-icon">💡</span><h3>Career advice</h3>
            <p>From intern to Software Engineer in under two years, while graduating with First Class Honours. I share what worked: building a portfolio, preparing for interviews and growing in your first job.</p></div>
        </div>
        <div className="card topics reveal">
          <h3>Topics I can teach or mentor on</h3>
          <div className="chips">
            {[".NET & C# for enterprise apps", "SQL Server & database design", "REST API design", "ERP, POS & HRIS systems", "Building with AI models", "Local & on-device AI", "Full-stack TypeScript & React", "Cloud deployment (Azure, AWS)", "Git & team workflows", "Agile & project management", "From student to software engineer", "Interview preparation"].map((t) => <span key={t}>{t}</span>)}
          </div>
          <a href="#contact" className="btn" style={{ marginTop: "1.4rem" }}>Invite me to speak or mentor →</a>
        </div>
      </section>

      {posts.length > 0 && (
        <section className="section" id="blog">
          <div className="section-head">
            <div><p className="kicker reveal">Writing</p><h2 className="heading reveal">Latest <span className="grad">posts</span></h2></div>
            <Link href="/blog" className="btn btn-ghost reveal" style={{ marginBottom: "2.5rem" }}>All posts →</Link>
          </div>
          <div className="posts">
            {posts.slice(0, 3).map((p) => (
              <Link key={p.id} href={`/blog/${p.slug}`} className="card post-card reveal">
                <span className="date">{new Date(p.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
                <h3>{p.title}</h3><p>{p.excerpt}</p><span className="more">Read more →</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="section contact" id="contact">
        <div className="contact-info reveal">
          <p className="kicker">Contact</p>
          <h2 className="heading">Let&apos;s build something <span className="grad">together</span></h2>
          <p>Open to Software Engineer roles, guest lectures, workshops and mentoring, on-site, hybrid or remote. The fastest way to reach me is email.</p>
          <a className="contact-line" href="mailto:deshanvimukthi482@gmail.com"><Mail />deshanvimukthi482@gmail.com</a>
          <a className="contact-line" href="tel:+94766057528">📞 (+94) 76 605 7528</a>
          <p className="contact-line">📍 Colombo, Sri Lanka</p>
        </div>
        <ContactForm />
      </section>
    </main>
  );
}
