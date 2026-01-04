export default function Hero() {

    const handleCVClick = () => {
        console.log("CV opened by user");

        window.open(
            "/Omkar_Deshmukh_Resume.pdf",
            "_blank",
            "noopener,noreferrer"
        );
    };

    return (
        <section id="home" className="hero">
            <h2>Welcome to My Portfolio</h2>
            <p>I'm Omkar Deshmukh, Building clean & scalable web applications.</p>

            <div className="hero-buttons">
                <button>
                    <a
                        href="https://github.com/omkardeshmukh123"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Learn More
                    </a>
                </button>

                <button onClick={handleCVClick}>
                    Download CV
                </button>
            </div>
        </section>
    );
}
