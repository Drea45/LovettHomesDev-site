const projects = [
  {
    name: "Weld County Project",
    location: "We innovate to affordability",
    image: "/images/weld-county.jpg",
    imageAlt: "Weld County Project site plan",
    className: "project-image project-image--alder",
    href: "/weld-county-project",
  },
  {
    name: "Denver RTD Project",
    location: "Mobility Accessible Housing",
    image: "/images/juniper-ridge.png",
    imageAlt: "Denver RTD Project site plan",
    className: "project-image project-image--juniper",
    href: "/denver-rtd-project",
  },
  {
    name: "Alamosa Project",
    location: "For those who love playing in the sand",
    image: "/images/willow-creek.jpg",
    imageAlt: "Alamosa Project landscape",
    className: "project-image project-image--willow",
    href: "/alamosa-project.pdf",
  },
];

const homeModels = [
  {
    name: "Adobe Style",
    detail: "Clean lines. Considered living.",
    image: "/images/adobe-style.jpg",
    href: "/images/adobe-style.jpg",
  },
  {
    name: "Space for Gardening & Animals",
    detail: "Find Independence on former farmland.",
    image: "/images/space-gardening-animals.jpg",
    href: "/images/space-gardening-animals.jpg",
  },
  {
    name: "The Floorplan",
    detail: "Useful spaces with a classic feel.",
    image: "/images/basic-home-model.png",
    href: "/images/basic-home-model.png",
  },
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="arrow-icon"
    >
      <path d="M3.5 10h12m-5-5 5 5-5 5" />
    </svg>
  );
}

function BrandMark() {
  return (
    <a className="brand" href="#top" aria-label="Lovett Homes home">
      <span className="brand-symbol" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      <span className="brand-name">
        LOVETT <span>HOMES</span>
        <small>LAND DEVELOPMENT</small>
      </span>
    </a>
  );
}

export default function Home() {
  return (
    <main id="top">
      <header className="site-header">
        <div className="header-inner">
          <BrandMark />
          <nav className="desktop-nav" aria-label="Main navigation">
            <a href="#innovation">Innovation</a>
            <a href="#projects">Projects</a>
            <a href="#home-models">Home models</a>
            <a href="#partners">Partners</a>
            <a href="#about">About us</a>
          </nav>
          <a className="header-contact" href="#contact">
            Let&apos;s talk <ArrowIcon />
          </a>
          <details className="mobile-nav">
            <summary aria-label="Open navigation menu">
              <span />
              <span />
            </summary>
            <nav aria-label="Mobile navigation">
              <a href="#innovation">Innovation</a>
              <a href="#projects">Projects</a>
              <a href="#home-models">Home models</a>
              <a href="#partners">Partners</a>
              <a href="#about">About us</a>
              <a href="#contact">Contact</a>
            </nav>
          </details>
        </div>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-photo" role="img" aria-label="Open land at sunrise" />
        <div className="hero-content page-width">
          <p className="eyebrow eyebrow-light">
            Solutions for Affordable Housing through Innovation
          </p>
          <h1 id="hero-title">
            The future
            <br />
            starts <em>here.</em>
          </h1>
          <p className="hero-copy">
            We see what a place can become—and bring the right people together
            to make it real.
          </p>
          <div className="hero-actions">
            <a className="button button-light" href="#projects">
              Explore our projects <ArrowIcon />
            </a>
            <a className="text-link text-link-light" href="#innovation">
              How we think <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <div className="hero-caption">
          <span>LAND WITH POSSIBILITY</span>
          <span>01 / 04</span>
        </div>
        <a className="scroll-cue" href="#innovation" aria-label="Scroll to explore">
          <span />
        </a>
      </section>

      <section className="intro-section page-width" id="innovation">
        <div className="intro-heading">
          <p className="eyebrow">A THOUGHTFUL WAY FORWARD</p>
          <h2>
            Good places don&apos;t
            <br />
            happen <em>by accident.</em>
          </h2>
        </div>
        <div className="intro-copy">
          <p>
            It begins with listening to the struggles of Americans trying to
            improve their quality of life.
          </p>
          <p>
            Lovett Homes combines innovation in construction, contractor payments
            and home deal closings, to lower the overall costs of homes.
          </p>
          <a className="text-link" href="#about">
            Get to know us <ArrowIcon />
          </a>
        </div>
        <div className="intro-landscape" role="img" aria-label="Heavy equipment grading land at a construction site" />
        <div className="intro-note">
          <span className="note-number">01</span>
          <span>Build with the land, not against it.</span>
        </div>
      </section>

      <section className="projects-section" id="projects">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <p className="eyebrow">WE SOLVE PROBLEMS</p>
              <h2>We Specialize in Niche Projects</h2>
            </div>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <a className="project-card" href={project.href} key={project.name}>
                <div
                  className={project.className}
                  role="img"
                  aria-label={project.imageAlt}
                  style={{ backgroundImage: `url("${project.image}")` }}
                >
                  <span className="project-index">0{index + 1}</span>
                  <span className="project-arrow" aria-hidden="true">
                    <ArrowIcon />
                  </span>
                </div>
                <div className="project-info">
                  <h3>{project.name}</h3>
                  <p>{project.location}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="models-section page-width" id="home-models">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Designed to be constructed quickly &amp; affordably</p>
            <h2>Our new model is a 14-day build.</h2>
          </div>
          <p className="section-aside">
            We restore trust to the home development industry to reduce risks and costs.
          </p>
        </div>
        <div className="model-grid">
          {homeModels.map((model) => (
            <a className="model-card" href={model.href} key={model.name}>
              <div
                className="model-image"
                role="img"
                aria-label={`${model.name} home inspiration`}
                style={{ backgroundImage: `url("${model.image}")` }}
              />
              <div className="model-info">
                <div>
                  <h3>{model.name}</h3>
                  <p>{model.detail}</p>
                </div>
                <span aria-hidden="true">
                  <ArrowIcon />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="partner-section" id="partners">
        <div className="page-width partner-inner">
          <div className="partner-copy">
            <p className="eyebrow eyebrow-light">BETTER, TOGETHER</p>
            <h2>
              The best work
              <br />
              is <em>shared.</em>
            </h2>
            <p>
              From first sketch to front door, we bring the right partners to
              the table—and keep everyone moving in the same direction.
            </p>
            <a className="text-link text-link-light" href="/contractor-partnerships">
              Partner with Lovett Homes <ArrowIcon />
            </a>
          </div>
          <div className="partner-list">
            <div><span>01</span> Landowners</div>
            <div><span>02</span> Builders &amp; Designers</div>
            <div><span>03</span> Local Communities</div>
            <div><span>04</span> Capital Partners</div>
            <div><span>05</span> Title Company Partners</div>
            <div><span>06</span> Mortgage Company Partners</div>
          </div>
        </div>
      </section>

      <section className="about-section page-width" id="about">
        <div className="about-photo" role="img" aria-label="A welcoming home surrounded by trees" />
        <div className="about-copy">
          <p className="eyebrow">PEOPLE. PLACE. PURPOSE.</p>
          <h2>
            We serve specific <em>communities.</em>
          </h2>
          <p>
            Our Weld County Affordable Homes project welcomes urban and suburbanites
            seeking a more grounded lifestyle. We are developing &quot;Mini-Farms&quot;
            designed for those who want more INDEPENDENCE from today&apos;s systems.
            You can raise &quot;micro-livestock&quot; with a goal of self-suffienct
            living. Installation of solar &amp; batteries are permitted. Your 1/2
            acre lot is a next step into farm lifestyle at the price of a new
            starter home. Find freedom as a backyard farmer or suburban homesteader in
            Weld County.
          </p>
          <a className="text-link" href="/mini-farms">
            See if Mini-Farms are for you? <ArrowIcon />
          </a>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="page-width contact-inner">
          <div>
            <p className="eyebrow eyebrow-light">HAVE A PLACE IN MIND?</p>
            <h2>
              Let&apos;s make
              <br />
              something <em>matter.</em>
            </h2>
          </div>
          <a className="button button-light" href="mailto:hello@lovetthomes.example">
            Start a conversation <ArrowIcon />
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <div className="page-width footer-main">
          <BrandMark />
          <p>Thoughtful places. Lasting value.</p>
          <nav aria-label="Footer navigation">
            <a href="#projects">Projects</a>
            <a href="#partners">Partners</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
        <div className="page-width footer-bottom">
          <span>© {new Date().getFullYear()} Lovett Homes. All rights reserved.</span>
          <span>Made for what comes next.</span>
        </div>
      </footer>
    </main>
  );
}
