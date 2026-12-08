
import { ArrowRight, BookOpen, PlayCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-overlay"></div>

      <div className="hero-content page-container">
        <div className="hero-label">
          <span></span>
          SCHOOL OF COMPUTING
        </div>

        <h1>
          Department of Computer Science
          <br />
          and Engineering
        </h1>

        <h2>
          Artificial Intelligence
          <span> & </span>
          Machine Learning
        </h2>

        <p>
          Empowering future innovators through intelligent technologies,
          advanced computing, research and real-world problem solving.
        </p>

        <div className="hero-actions">
          <a href="#about" className="primary-button">
            Explore Department <ArrowRight size={17} />
          </a>

          <a href="#academics" className="secondary-button">
            <BookOpen size={17} /> Programme Details
          </a>
        </div>

        <div className="hero-bottom-note">
          <PlayCircle size={17} />
          <span>LEARN · INNOVATE · TRANSFORM</span>
        </div>
      </div>

      <div className="hero-side-text">
        ARTIFICIAL INTELLIGENCE & MACHINE LEARNING
      </div>
    </section>
  );
}
