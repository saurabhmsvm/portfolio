import { useState, useCallback } from "react";
import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { MdArrowBack, MdArrowForward, MdOpenInNew } from "react-icons/md";

const projects = [
  {
    title: "Pepperfry iOS App",
    category: "E-Commerce",
    tools: "Order Confirmation Page, In-App Rating",
    image: "/images/pepperfry.png",
    link: "https://apps.apple.com/in/app/pepperfry-furniture-store/id972047429",
  },
  {
    title: "CheQ iOS App",
    category: "FinTech",
    tools: "Rewards Section, In-App Rating, CheQ Safe",
    image: "/images/cheq.png",
    link: "https://apps.apple.com/in/app/cheq-credit-bill-payments/id6444677365",
  },
  {
    title: "Dexcom G7 iOS App",
    category: "MedTech",
    tools: "QR code based sensor pairing, Dark Mode Support",
    image: "/images/dexcom_1.png",
    link: "https://apps.apple.com/us/app/dexcom-g7/id1569432518",
  },
  {
    title: "Reunait",
    category: (
      <>
        Full Stack AI Powered <br /> Missing Person Search Platform
      </>
    ),
    tools: "AI, MERN, NextJS, AWS",
    image: "/images/reunait.png",
    link: "https://www.reunait.com",
  },
  // {
  //   title: "Mpro",
  //   category: "Insurance Platform",
  //   tools: "React.js, Node.js, Microservices",
  //   image: "/images/Maxlife.png",
  //   link: "#",
  // },
];

const Work = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex(index);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating]
  );

  const goToPrev = useCallback(() => {
    const newIndex =
      currentIndex === 0 ? projects.length - 1 : currentIndex - 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  const goToNext = useCallback(() => {
    const newIndex =
      currentIndex === projects.length - 1 ? 0 : currentIndex + 1;
    goToSlide(newIndex);
  }, [currentIndex, goToSlide]);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>

        <div className="carousel-wrapper">
          {/* Navigation Arrows */}
          <button
            className="carousel-arrow carousel-arrow-left"
            onClick={goToPrev}
            aria-label="Previous project"
            data-cursor="disable"
          >
            <MdArrowBack />
          </button>
          <button
            className="carousel-arrow carousel-arrow-right"
            onClick={goToNext}
            aria-label="Next project"
            data-cursor="disable"
          >
            <MdArrowForward />
          </button>

          {/* Slides */}
          <div className="carousel-track-container">
            <div
              className="carousel-track"
              style={{
                width: `${projects.length * 100}%`,
                transform: `translateX(-${(currentIndex * 100) / projects.length}%)`,
              }}
            >
              {projects.map((project, index) => (
                <div 
                  className="carousel-slide" 
                  key={index}
                  style={{ 
                    width: `${100 / projects.length}%`, 
                    flex: `0 0 ${100 / projects.length}%` 
                  }}
                >
                  <div className="carousel-content">
                    <div className="carousel-info">
                      <div className="carousel-number">
                        <h3>0{index + 1}</h3>
                      </div>
                      <div className="carousel-details">
                        <h4>{project.title}</h4>
                        <p className="carousel-category">
                          {project.category}
                        </p>
                        <div className="carousel-tools">
                          <span className="tools-label">Tools & Features</span>
                          <p>{project.tools}</p>
                        </div>
                        {project.link !== "#" && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="work-visit-btn"
                          >
                            VISIT<MdOpenInNew />
                          </a>
                        )}
                      </div>
                    </div>
                    <div className="carousel-image-wrapper">
                      <WorkImage image={project.image} alt={project.title} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dot Indicators */}
          <div className="carousel-dots">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? "carousel-dot-active" : ""
                  }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to project ${index + 1}`}
                data-cursor="disable"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
