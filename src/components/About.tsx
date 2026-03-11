import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <div className="about-content">
          <p className="para about-intro">
            I am a builder focused on project-based learning and real-world problem solving.
          </p>
          <p className="para about-details">
            My work revolves around developing practical systems using programming, computer vision, 
            embedded technologies, and web development to create solutions that automate processes 
            and improve business efficiency.
          </p>
          <p className="para about-details">
            Through my initiative <span className="highlight">VaradBuilds</span>, I explore how AI, 
            automation, and smart software systems can help businesses operate better and scale faster.
          </p>
          <p className="para about-details">
            Alongside building technology, I share my journey through content creation, where I talk 
            about technology, business, and skill development for students and aspiring builders.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
