import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>SDE 1 (iOS)</h4>
                <h5>Pepperfry</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Delivered high-impact mobile features for 15,000+ daily users, including the platform’s
              most-visited order confirmation screen and personalized modules such as recommendations,
              deals, and wishlist, contributing to a 15% increase in conversions. Improved user
              engagement by integrating an in-app rating widget and Microsoft Clarity analytics,
              driving a 3× increase in reviews and a 1.2-star improvement in app ratings.
              Migrated legacy PHP APIs to a Node.js backend, reducing server load by 40% and improving
              response times. Enhanced development efficiency by modernizing dependencies, migrating from
              CocoaPods to Swift Package Manager (SPM), and adopting Agile sprint workflows using JIRA.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Consultant (iOS)</h4>
                <h5>CheQ</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Revamped the rewards section as part of a major brand refresh,
              implementing a widgetized architecture with backend-driven table view configurations
              using UIKit, SwiftUI components, and the MVVM pattern to serve 3M+ active users.
              Built seamless navigation flows across the rewards ecosystem, enabling users to explore
              merchant offers, view voucher details, redeem rewards, and manage CheQ Chips with real-time updates.
              Redesigned the CheQ Safe email linking flow to securely integrate email accounts for automated
              credit card bill detection and personalized rewards. Collaborated closely with design, product,
              and backend teams to align Figma designs with API integrations while resolving implementation
              issues during the rollout.

            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>SDE 1 R&D (iOS)</h4>
                <h5>Dexcom</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Implemented QR-code–based sensor pairing in the Dexcom G7 iOS app using Swift and VisionKit,
              enabling seamless connection of CGM sensors through QR scanning as an alternative to manual
              code entry. Led the implementation of Dark Mode with Light, Dark, and System theme support,
              ensuring consistent UI adaptation across the app. Improved development efficiency by
              integrating Gemini AI–powered test case generation and automated code review into GitHub
              PR workflows, analyzing over 200 PRs to strengthen the stability of the 2.12 release.
              Also resolved critical production issues by debugging and deploying fixes to enhance application
              reliability and user experience.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
