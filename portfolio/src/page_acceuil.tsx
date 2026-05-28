import React from "react";
import "./page_acceuil.css";

interface BadgeProps {
  label: string;
  colorClass: string;
}

interface Project {
  title: string;
  description: string;
  tags: string[];
}

const Badge: React.FC<BadgeProps> = ({ label, colorClass }) => (
  <span className={`badge ${colorClass}`}>{label}</span>
);

const Home: React.FC = () => {
  const badges: BadgeProps[] = [
    { label: "Python", colorClass: "badge-accent1" },
    { label: "TypeScript", colorClass: "badge-accent2" },
    { label: "Data", colorClass: "badge-accent3" },
    { label: "html", colorClass: "badge-accent1" },
    { label: "css", colorClass: "badge-accent2" },
  ];

  const projects: Project[] = [
    {
      title: "Portfolio",
      description: "Site personnel développé avec React et TypeScript pour présenter mes projets et mon parcours.",
      tags: ["React", "TypeScript", "CSS"],
    },
    {
      title: "Projet à venir",
      description: "Description de ton prochain projet. Remplace ce texte par tes vraies réalisations.",
      tags: ["Python", "Data"],
    },
    {
      title: "Projet à venir",
      description: "Un autre emplacement pour mettre en valeur tes travaux scolaires ou personnels.",
      tags: ["HTML", "CSS"],
    },
  ];

  return (
    <>
      <nav className="navbar">
        <div className="nav-inner">
          <a href="#accueil" className="nav-logo">SM.</a>
          <div className="nav-links">
            <a href="#accueil">Accueil</a>
            <a href="#projets">Projets</a>
            <a href="#experiences">Expériences</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <section className="split" id="accueil">
        <div className="left">
          <div className="avatar-wrap">
            <div className="avatar">SM</div>
            <div className="badges">
              {badges.map((b) => (
                <Badge key={b.label} {...b} />
              ))}
            </div>
          </div>
        </div>

        <div className="right">
          <p className="tag">— Portfolio</p>

          <h1 className="title">
            bienvenue sur mon portfolio
          </h1>

          <p className="subtitle">
            Étudiant en informatique passionné par le <span>code</span> et la{" "}
            <span>data</span>.
          </p>

          <div className="cta-group">
            <a href="#projets" className="btn btn-primary">Voir mes projets</a>
            <a href="#contact" className="btn btn-outline">Me contacter</a>
          </div>
        </div>
      </section>

      <section className="projects-section" id="projets">
        <div className="container">
          <p className="section-tag">— Mes réalisations</p>
          <h2>Projets</h2>
          <p className="section-subtitle">
            Une sélection de mes travaux récents et de ce sur quoi je travaille en ce moment.
          </p>

          <div className="projects-grid">
            {projects.map((p, i) => (
              <article className="project-card" key={p.title + i}>
                <span className="project-number">{`0${i + 1}`}</span>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="project-tags">
                  {p.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="experiences-section" id="experiences">
        <div className="container">
          <p className="section-tag">— Parcours</p>
          <h2>Mes Expériences</h2>

          <div className="timeline">
            <div className="timeline-item">
              <span className="timeline-date">2025 — En cours</span>
              <h3>Bachelor en Informatique</h3>
              <p className="company">Epitech</p>
            </div>
            <div className="timeline-item">
              <span className="timeline-date">2024 — 2025</span>
              <h3>Baccalauréat</h3>
              <p className="company">Lycée</p>
            </div>
            <div className="timeline-item">
              <span className="timeline-date">2024</span>
              <h3>Préparateur de Commande</h3>
              <p className="company">Céram Décor</p>
            </div>
            <div className="timeline-item">
              <span className="timeline-date">2023</span>
              <h3>Équipier Cuisine</h3>
              <p className="company">McDonald&apos;s</p>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="container contact-container">
          <div className="contact-intro">
            <p className="section-tag">— Contact</p>
            <h2>Travaillons ensemble</h2>
            <p className="section-subtitle">
              Une opportunité, un projet ou simplement envie d'échanger ? Écris-moi, je réponds vite.
            </p>
          </div>

          <form
            action="https://formspree.io/f/TON_ID"
            method="POST"
            className="contact-form"
          >
            <input type="text" name="name" placeholder="Votre nom" required />
            <input type="email" name="email" placeholder="Votre email" required />
            <input type="tel" name="phone" placeholder="Votre téléphone" />
            <textarea
              name="message"
              rows={5}
              placeholder="Votre message"
              required
            ></textarea>
            <button type="submit" className="btn btn-primary">
              Envoyer le message
            </button>
          </form>
        </div>

        <footer className="footer">
          <p>© {new Date().getFullYear()} Sean Mesman — Tous droits réservés</p>
        </footer>
      </section>
    </>
  );
};

export default Home;