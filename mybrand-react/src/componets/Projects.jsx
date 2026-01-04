export default function Projects() {
    return (
        <section id="projects" className="projects">
            <h2>Projects</h2>

            <div className="project-list">

                <div className="project-card">
                    <h3>Modern Library Management System</h3>
                    <p className="tech-stack">
                        C++14, STL, OOP, HTML, CSS, JavaScript
                    </p>
                    <ul>
                        <li>
                            Developed an end-to-end, menu-driven Library Management System
                            supporting role-based access, book/item management, issue–return
                            workflows, fine calculation, and transaction tracking.
                        </li>
                        <li>
                            Implemented a modular object-oriented design using abstraction,
                            inheritance, and polymorphism with modern C++14 features such as
                            STL containers, smart pointers, and exception handling.
                        </li>
                        <li>
                            Improved code reliability and maintainability through clean
                            separation of concerns, memory safety, and persistent system state.
                        </li>
                    </ul>

                      <div className="project-links">
                        <a
                            href="https://github.com/omkardeshmukh123/Library-Management-System"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn source-btn"
                        >
                            Source Code
                        </a>

                        <a
                            href="https://omkardeshmukh123.github.io/Library-Management-System/#login"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn demo-btn"
                        >
                            Live Demo
                        </a>
                    </div>
                </div>

                <div className="project-card">
                    <h3>Smart Hospital Management System</h3>
                    <p className="tech-stack">
                        Python, Streamlit, MySQL, Scikit-learn, Pandas, SQL
                    </p>
                    <ul>
                        <li>
                            Built an AI-enabled hospital management platform to handle patient
                            records, doctor data, appointments, and medical history through an
                            interactive web interface.
                        </li>
                        <li>
                            Integrated a normalized MySQL database and implemented a Random
                            Forest machine learning model using engineered features for disease
                            prediction.
                        </li>
                        <li>
                            Delivered real-time analytics and AI-assisted decision support with
                            fast database queries and low-latency model inference.
                        </li>
                    </ul>

                       <div className="project-links">
                        <a
                            href="https://github.com/Krishnaa2327/AI-DBMS_mini_project"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn source-btn"
                        >
                            Source Code
                        </a>

                        <a
                            href="https://ai-disease-predictor-69.streamlit.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn demo-btn"
                        >
                            Live Demo
                        </a>
                    </div>
                    
                </div>

            </div>
        </section>
    );
}


