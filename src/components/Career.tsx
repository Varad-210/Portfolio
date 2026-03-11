import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My Education <span>&</span>
          <br /> Journey
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Information Technology</h4>
                <h5>Vishwakarma Institute of Technology, Pune</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Currently pursuing B.Tech in Information Technology with a CGPA of 8.9/10. 
              Building practical projects in AI, embedded systems, and software development 
              while maintaining strong academic performance.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Content Creator</h4>
                <h5>Social Media</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Started creating educational content on social media about business, marketing, 
              technology, and personal growth. Focus on sharing practical insights for students 
              and young entrepreneurs through reels and short-form content.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Project Development</h4>
                <h5>Academic & Personal Projects</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Developed multiple real-world projects including AI-based traffic management, 
              vehicle safety systems, and restaurant management applications using Python, 
              Arduino, and various modern technologies.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
