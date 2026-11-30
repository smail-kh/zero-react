
import './style/footer.css';

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-content">
                    <div className="footer-about">
                        <h3>Smail Khelil</h3>
                        <p>
                            Web Developer passionate about building
                            modern and user-friendly applications.
                        </p>
                    </div>

                    <div className="footer-contact">
                        <h3>Contact</h3>
                        <p>
                            Email: <a href="mailto:your@email.com">
                                smail-kh@gmail.com
                            </a>
                        </p>
                        <p>Location: Algeria</p>
                    </div>

                    <div className="footer-social">
                        <h3>Follow Me</h3>
                        <div className="social-links">
                            <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
                            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
                            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook</a>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>
                        &copy; {new Date().getFullYear()}
                        <span className="footer-name"> Smail Khelil</span>.
                        All rights reserved.
                    </p>
                </div>

            </div>
        </footer>
    );
}

export default Footer;
