import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:saurabhmsvm@gmail.com" data-cursor="disable">
                saurabhmsvm@gmail.com
              </a>
            </p>
            <h4>Education</h4>
            <p style={{ fontSize: "16px", margin: "10px 0 5px 0" }}>
              M.Tech in Computer Science and Engineering
            </p>
            <div className="education-link">
              <a href="/Driver_Drowsiness_IEEE_Conference.pdf" download="Driver_Drowsiness_IEEE_Conference" data-cursor="disable">
                Research Paper <MdArrowOutward style={{ fontSize: "13px", marginLeft: "2px" }} />
              </a>
            </div>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/saurabhmsvm"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/saurabh-singh-632156159/"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>
            <a
              href="https://www.geeksforgeeks.org/profile/saurabkdlw?tab=activity"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              GFG <MdArrowOutward />
            </a>
            <a
              href="https://leetcode.com/saurabhsomu"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Leetcode <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Saurabh Singh</span>
            </h2>
            <h5>
              <MdCopyright /> {new Date().getFullYear()}
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
