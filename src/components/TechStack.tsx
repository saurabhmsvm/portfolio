import {
  SiIos, SiSwift, SiC, SiCplusplus, SiPython, SiTypescript, SiReact, SiNextdotjs, SiNodedotjs, SiExpress,
  SiTensorflow, SiOpencv, SiPandas, SiNumpy, SiHuggingface, SiGooglegemini, SiFastapi, SiPostman,
  SiMongodb, SiRedis, SiDocker, SiVercel, SiXcode, SiGooglecolab, SiGithub, SiFigma
} from "react-icons/si";
import { FaAws, FaDatabase, FaGoogle } from "react-icons/fa6";
import { TbBrandVscode } from "react-icons/tb";
import { SparklesCore } from "./ui/sparkles";
import "./styles/TechStack.css";

const row1 = [
  { icon: SiIos, name: "iOS", color: "#FFFFFF" },
  { icon: SiSwift, name: "Swift", color: "#F05138" },
  { icon: SiC, name: "C", color: "#A8B9CC" },
  { icon: SiCplusplus, name: "C++", color: "#00599C" },
  { icon: SiPython, name: "Python", color: "#3776AB" },
  { icon: SiTypescript, name: "TypeScript", color: "#3178C6" },
  { icon: SiReact, name: "React", color: "#61DAFB" },
  { icon: SiNextdotjs, name: "Next.js", color: "#FFFFFF" },
  { icon: SiNodedotjs, name: "Node.js", color: "#339933" },
  { icon: SiExpress, name: "Express.js", color: "#FFFFFF" }
];

const row2 = [
  { icon: SiTensorflow, name: "TensorFlow", color: "#FF6F00" },
  { icon: SiOpencv, name: "OpenCV", color: "#5C3EE8" },
  { icon: SiPandas, name: "Pandas", color: "#150458" },
  { icon: SiNumpy, name: "NumPy", color: "#013243" },
  { icon: SiHuggingface, name: "Hugging Face", color: "#FFD21E" },
  { icon: SiGooglegemini, name: "Gemini", color: "#8E75B2" },
  { icon: SiFastapi, name: "FastAPI", color: "#009688" },
  { icon: SiPostman, name: "Postman", color: "#FF6C37" }
];

const row3 = [
  { icon: SiMongodb, name: "MongoDB", color: "#47A248" },
  { icon: SiRedis, name: "Redis", color: "#DC382D" },
  { icon: FaDatabase, name: "Pinecone", color: "#FFFFFF" },
  { icon: SiDocker, name: "Docker", color: "#2496ED" },
  { icon: FaAws, name: "AWS", color: "#FF9900" },
  { icon: SiVercel, name: "Vercel", color: "#FFFFFF" }
];

const row4 = [
  { icon: SiXcode, name: "Xcode", color: "#157EFB" },
  { icon: TbBrandVscode, name: "Cursor AI", color: "#007ACC" },
  { icon: SiGooglecolab, name: "Google Colab", color: "#F9AB00" },
  { icon: FaGoogle, name: "Antigravity", color: "#4285F4" }
];

const row5 = [
  { icon: SiGithub, name: "GitHub", color: "#FFFFFF" },
  { icon: SiFigma, name: "Figma", color: "#F24E1E" }
];

const techRows = [row1, row2, row3, row4, row5];

const TechStack = () => {
  return (
    <div className="techstack-section" id="techstack">
      <SparklesCore
        id="tsparticlesfullpage"
        background="transparent"
        minSize={0.6}
        maxSize={1.4}
        particleDensity={60}
        particleColor="#5eead4"
      />
      <div className="section-container" style={{ position: "relative", zIndex: 10 }}>
        <h2>
          My <span>Tech Stack</span>
        </h2>

        <div className="techstack-pyramid">
          {techRows.map((row, rowIndex) => (
            <div className="tech-row" key={rowIndex}>
              {row.map((tech, index) => {
                const Icon = tech.icon;
                return (
                  <div 
                    className="tech-tile" 
                    key={index}
                    data-cursor="disable"
                    style={{ "--brand-color": tech.color } as React.CSSProperties}
                  >
                    <Icon className="tech-icon" />
                    <span className="tech-name">{tech.name}</span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechStack;
