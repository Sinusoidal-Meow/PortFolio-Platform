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
                <h4>Computer Vision Developer</h4>
                <h5>Open Wound Detection</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Designed a deep learning model capable of
              identifying different types of open wounds from large-scale real-world image datasets.
              Performed dataset preprocessing, augmentation, model training, 
              and evaluation to improve classification performance.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI/ML Developer</h4>
                <h5>DFU's Detection System</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Developed an AI-powered Diabetic Foot Ulcer (DFU) detection system using
              deep learning and real-world medical image datasets.
              Built an image classification pipeline for ulcer identification and 
              optimized preprocessing techniques to improve prediction accuracy.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>React Native Frontend Developer</h4>
                <h5>LWD Dynatest</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Contributed to the development of an 
              LWD-based road assessment platform for evaluating pavement quality and estimating road lifespan.
              Built responsive frontend interfaces and integrated real-time 
              GPS location tracking to map every inspection session for efficient monitoring and analysis.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
