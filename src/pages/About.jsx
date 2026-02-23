import { Container, Card, ListGroup, Row, Col, Badge } from 'react-bootstrap';

const About = () => {
    return (
        <Container className="py-5 fade-in">
            <div className="text-center mb-5 slide-up">
                <Badge bg="transparent" pill className="px-3 py-2 mb-3 fs-6" style={{ border: '1px solid rgba(129, 140, 248, 0.4)', color: '#818cf8', fontWeight: '600', letterSpacing: '1px' }}>
                    SYSTEM ARCHITECTURE
                </Badge>
                <h1 className="display-4 fw-bolder hero-text-gradient mb-3">About the Project</h1>
                <p className="fs-5 text-muted col-md-8 mx-auto" style={{ color: '#94a3b8' }}>
                    A demonstration of modern React web development practices, focusing on Single Page Application (SPA) architecture and dynamic API Integration.
                </p>
            </div>

            <Row className="g-5 mb-5 align-items-center slide-up delay-1">
                <Col lg={5}>
                    <div className="position-relative">
                        <div className="position-absolute top-50 start-50 translate-middle w-100 h-100 rounded-circle blur-3xl" style={{ filter: 'blur(80px)', background: 'radial-gradient(circle, rgba(129,140,248,0.2) 0%, transparent 70%)', zIndex: 0 }}></div>
                        <img
                            src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                            alt="Code Editor"
                            className="img-fluid rounded-4 shadow-lg position-relative z-2 border border-secondary border-opacity-25 hover-lift"
                            style={{ boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8)' }}
                        />
                    </div>
                </Col>
                <Col lg={7}>
                    <Card className="glow-card border-0 h-100 p-4">
                        <Card.Body>
                            <h3 className="fw-bold mb-4" style={{ color: '#f8fafc' }}>
                                <span className="text-primary me-2">⚛️</span> React & Routing
                            </h3>
                            <p className="fs-5 mb-4" style={{ color: '#cbd5e1', lineHeight: '1.8' }}>
                                The application relies on <strong>React Router DOM</strong> for seamless, reload-free navigation between various views, providing a fluid desktop-like experience entirely in the browser.
                            </p>

                            <h4 className="fw-bold mt-5 mb-4 border-bottom border-light pb-2 d-inline-block" style={{ borderColor: 'rgba(255,255,255,0.1) !important' }}>Core Technologies</h4>
                            <ListGroup variant="flush" className="bg-transparent mt-3 gap-2">
                                <ListGroup.Item className="bg-transparent text-light border-0 px-0 d-flex align-items-center">
                                    <div className="bg-primary bg-opacity-25 p-2 rounded-circle me-3 text-primary d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}><i className="bi bi-lightning-charge-fill">⚡</i></div>
                                    <div><strong>React.js (Vite):</strong> Frontend UI library & fast build tool</div>
                                </ListGroup.Item>
                                <ListGroup.Item className="bg-transparent text-light border-0 px-0 d-flex align-items-center">
                                    <div className="bg-success bg-opacity-25 p-2 rounded-circle me-3 text-success d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>🗺️</div>
                                    <div><strong>React Router:</strong> Declarative routing and single-page navigation</div>
                                </ListGroup.Item>
                                <ListGroup.Item className="bg-transparent text-light border-0 px-0 d-flex align-items-center">
                                    <div className="bg-warning bg-opacity-25 p-2 rounded-circle me-3 text-warning d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>🎨</div>
                                    <div><strong>Bootstrap framework:</strong> Responsive grids & fluid UI components</div>
                                </ListGroup.Item>
                                <ListGroup.Item className="bg-transparent text-light border-0 px-0 d-flex align-items-center">
                                    <div className="bg-info bg-opacity-25 p-2 rounded-circle me-3 text-info d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>🔗</div>
                                    <div><strong>React Hooks:</strong> Functional state and lifecycle management</div>
                                </ListGroup.Item>
                            </ListGroup>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <div className="mt-5 slide-up delay-2">
                <h3 className="text-center fw-bold mb-5" style={{ color: '#f8fafc' }}>Integrated API Microservices</h3>
                <Row className="g-4">
                    <Col md={4}>
                        <Card className="glow-card border-0 h-100 p-3 text-center">
                            <Card.Body>
                                <div className="fs-1 mb-3" style={{ color: '#8b5cf6' }}>☁️</div>
                                <h5 className="fw-bold mb-3 text-white">OpenWeather API</h5>
                                <p className="text-muted" style={{ color: '#cbd5e1' }}>Real-time asynchronous weather data fetching and forecasting based on user geo-queries.</p>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={4}>
                        <Card className="glow-card border-0 h-100 p-3 text-center">
                            <Card.Body>
                                <div className="fs-1 mb-3" style={{ color: '#10b981' }}>🏥</div>
                                <h5 className="fw-bold mb-3 text-white">openFDA Data</h5>
                                <p className="text-muted" style={{ color: '#cbd5e1' }}>Official federal pharmaceutical database integration for retrieving adverse event and brand records.</p>
                            </Card.Body>
                        </Card>
                    </Col>
                    <Col md={4}>
                        <Card className="glow-card border-0 h-100 p-3 text-center">
                            <Card.Body>
                                <div className="fs-1 mb-3" style={{ color: '#f59e0b' }}>🍳</div>
                                <h5 className="fw-bold mb-3 text-white">TheMealDB API</h5>
                                <p className="text-muted" style={{ color: '#cbd5e1' }}>Extensive global database of recipes, meal categorization, and preparation instructions.</p>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </div>
            <div className="text-center mt-5 pt-5 pb-5 slide-up delay-3">
                <p className="text-muted">Built with precision. Deployed on the modern web.</p>
            </div>
        </Container>
    );
};

export default About;
