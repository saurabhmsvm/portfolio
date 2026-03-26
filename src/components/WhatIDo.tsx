import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };
  useEffect(() => {
    const isMobile = () => window.innerWidth <= 1024;

    // Always attach click handlers — the handler checks screen size
    const clickHandlers: Array<() => void> = [];
    containerRef.current.forEach((container) => {
      if (container) {
        const handler = () => {
          if (isMobile()) {
            handleClick(container);
          }
        };
        container.addEventListener("click", handler);
        clickHandlers.push(handler);
      }
    });

    // Set initial state
    const updateClasses = () => {
      containerRef.current.forEach((container) => {
        if (container) {
          if (isMobile()) {
            container.classList.remove("what-noTouch");
          } else {
            container.classList.add("what-noTouch");
          }
        }
      });
    };
    updateClasses();
    window.addEventListener("resize", updateClasses);

    return () => {
      window.removeEventListener("resize", updateClasses);
      containerRef.current.forEach((container, i) => {
        if (container && clickHandlers[i]) {
          container.removeEventListener("click", clickHandlers[i]);
        }
      });
    };
  }, []);
  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <br />
          <div>
            I&nbsp;<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 0)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="0"
                  x2="100%"
                  y2="0"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>

            <div className="what-content-in">
              <h3>iOS DEVELOPMENT</h3>
              <h4>Crafting High-Performance Mobile Apps</h4>
              <p>
                Specializing in architecting elegant, scalable iOS applications
                using modern frameworks. Expert in managing complex state and
                performance for millions of users.
              </p>
              <h5>Skillset & tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">SwiftUI</div>
                <div className="what-tags">UIKit</div>
                <div className="what-tags">Combine</div>
                <div className="what-tags">CoreData</div>
                <div className="what-tags">SwiftData</div>
                <div className="what-tags">Memory Management</div>
                <div className="what-tags">MVVM</div>
                <div className="what-tags">Xcode</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 1)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>AI & RESEARCH</h3>
              <h4>Intelligent Future Systems</h4>
              <p>
                Developed AI-integrated
                face matching workflow.Published IEEE paper with 96% model accuracy. Passionate
                about the intersection
                of Deep Learning and Software Engineering.
              </p>
              <h5>Skillset & tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">Python</div>
                <div className="what-tags">TensorFlow</div>
                <div className="what-tags">Deepface</div>
                <div className="what-tags">LLM</div>
                <div className="what-tags">GenAI</div>
                <div className="what-tags">Pinecone</div>
                <div className="what-tags">Vector Embedding</div>
                <div className="what-tags">Computer Vision</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
          <div
            className="what-content what-noTouch"
            ref={(el) => setRef(el, 2)}
          >
            <div className="what-border1">
              <svg height="100%">
                <line
                  x1="0"
                  y1="100%"
                  x2="100%"
                  y2="100%"
                  stroke="white"
                  strokeWidth="2"
                  strokeDasharray="6,6"
                />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>FULL STACK</h3>
              <h4>Scalable Web Ecosystems</h4>
              <p>
                Developing robust, production-grade applications with a focus
                on microservices and high reliability. Seamlessly bridging
                frontend and backend technologies.
              </p>
              <h5>Skillset & tools</h5>
              <div className="what-content-flex">
                <div className="what-tags">Next.js</div>
                <div className="what-tags">Node.js</div>
                <div className="what-tags">Express.js</div>
                <div className="what-tags">Redis</div>
                <div className="what-tags">MongoDB</div>
                <div className="what-tags">AWS</div>
                <div className="what-tags">GitHub</div>
                <div className="what-tags">TypeScript</div>
                <div className="what-tags">Docker</div>
                <div className="what-tags">ImaageKit</div>
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children);

    siblings.forEach((sibling) => {
      if (sibling !== container) {
        sibling.classList.remove("what-content-active");
        sibling.classList.toggle("what-sibling");
      }
    });
  }
}
