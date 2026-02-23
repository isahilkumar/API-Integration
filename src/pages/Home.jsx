import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="fade-in pb-5">
            {/* Split Hero Section */}
            <Container className="pt-5 pb-5 mt-4 mb-5 slide-up">
                <Row className="align-items-center g-5 offset-row-hero text-center mt-3">
                    <Col lg={10} className="mx-auto">
                        <Badge bg="transparent" border="light" pill className="px-3 py-2 mb-4 fs-6 slide-up delay-1" style={{ border: '1px solid rgba(255, 255, 255, 0.2)', color: '#cbd5e1', boxShadow: '0 0 15px rgba(255, 255, 255, 0.05)' }}>
                            ✨ Welcome to the Future
                        </Badge>
                        <h1 className="display-2 fw-bolder mb-4 hero-text-gradient slide-up delay-1">
                            Next-Gen API Integration Hub
                        </h1>
                        <p className="fs-4 text-muted mb-5 slide-up delay-2 mx-auto" style={{ lineHeight: '1.8', color: '#94a3b8', maxWidth: '800px' }}>
                            Experience seamless connectivity. A premium React SPA delivering real-time data across Weather, Pharmacy, and Culinary APIs. Beautifully designed, lightning fast.
                        </p>
                        <div className="d-flex flex-wrap gap-3 justify-content-center slide-up delay-3">
                            <Button variant="primary" size="lg" className="px-5 py-3 fw-bold rounded-pill shadow-lg d-flex align-items-center gap-2 hover-lift border-0" as={Link} to="/services/weather">
                                🚀 Start Exploring
                            </Button>
                            <Button size="lg" className="btn-outline-dark-inverted px-5 py-3 fw-bold rounded-pill hover-lift" as={Link} to="/about">
                                Learn More
                            </Button>
                        </div>
                    </Col>
                </Row>
            </Container>

            {/* Premium Services Grid */}
            <div className="py-5 mt-5 position-relative">
                {/* Background ambient light */}
                <div className="position-absolute top-0 start-50 translate-middle-x w-100 h-100" style={{ background: 'linear-gradient(180deg, rgba(8,14,33,0) 0%, rgba(15,23,42,0.5) 50%, rgba(8,14,33,0) 100%)', zIndex: -1 }}></div>

                <Container className="py-5">
                    <div className="text-center mb-5 pb-4 slide-up">
                        <Badge bg="transparent" pill className="px-3 py-2 mb-3 fs-6" style={{ border: '1px solid rgba(255, 255, 255, 0.2)', color: '#818cf8', fontWeight: '600', letterSpacing: '1px' }}>POWERFUL APIS</Badge>
                        <h2 className="display-5 fw-bold mb-3 text-white">Explore Our Services</h2>
                        <p className="fs-5 col-md-8 mx-auto" style={{ color: '#94a3b8' }}>Four distinct micro-services seamlessly integrated into one beautiful experience.</p>
                    </div>

                    <Row className="g-4 mb-5">
                        {/* Weather Service */}
                        <Col md={6} xl={3} className="slide-up delay-1">
                            <Card className="h-100 glow-card p-4 text-center">
                                <Card.Body className="d-flex flex-column">
                                    <div className="icon-box" style={{ color: '#818cf8' }}>
                                        ☁️
                                    </div>
                                    <Card.Title className="fw-bolder fs-3 mb-3 text-white">Global Weather</Card.Title>
                                    <Card.Text className="mb-4 fs-5" style={{ flex: 1, color: '#cbd5e1' }}>
                                        Instant worldwide meteorological data. Real-time temperature, humidity, and conditions.
                                    </Card.Text>
                                    <Button variant="primary" className="py-3 rounded-pill fw-bold w-100 border-0" as={Link} to="/services/weather">
                                        Launch App
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>

                        {/* Pharmacy Service */}
                        <Col md={6} xl={3} className="slide-up delay-2">
                            <Card className="h-100 glow-card p-4 text-center">
                                <Card.Body className="d-flex flex-column">
                                    <div className="icon-box" style={{ color: '#34d399' }}>
                                        🏥
                                    </div>
                                    <Card.Title className="fw-bolder fs-3 mb-3 text-white">Hospital Pharmacy</Card.Title>
                                    <Card.Text className="mb-4 fs-5" style={{ flex: 1, color: '#cbd5e1' }}>
                                        A complete medical database. Search for conditions to explore prescribed medications.
                                    </Card.Text>
                                    <Button className="py-3 rounded-pill fw-bold w-100 border-0" as={Link} to="/services/store" style={{ background: 'linear-gradient(135deg, #10b981 0%, #047857 100%)', color: 'white', boxShadow: '0 4px 15px rgba(16, 185, 129, 0.4)' }}>
                                        Search Medicine
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>

                        {/* Recipes Service */}
                        <Col md={6} xl={3} className="slide-up delay-3">
                            <Card className="h-100 glow-card p-4 text-center">
                                <Card.Body className="d-flex flex-column">
                                    <div className="icon-box" style={{ color: '#fbbf24' }}>
                                        🎯
                                    </div>
                                    <Card.Title className="fw-bolder fs-3 mb-3 text-white">Culinary Master</Card.Title>
                                    <Card.Text className="mb-4 fs-5" style={{ flex: 1, color: '#cbd5e1' }}>
                                        Endless culinary inspiration. Search by ingredient to uncover delicious recipes.
                                    </Card.Text>
                                    <Button className="py-3 rounded-pill fw-bold w-100 border-0" as={Link} to="/services/recipes" style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #b45309 100%)', color: 'white', boxShadow: '0 4px 15px rgba(245, 158, 11, 0.4)' }}>
                                        Discover Recipes
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>

                        {/* Music Service */}
                        <Col md={6} xl={3} className="slide-up delay-3" style={{ animationDelay: '0.6s' }}>
                            <Card className="h-100 glow-card p-4 text-center">
                                <Card.Body className="d-flex flex-column">
                                    <div className="icon-box" style={{ color: '#f472b6' }}>
                                        🎵
                                    </div>
                                    <Card.Title className="fw-bolder fs-3 mb-3 text-white">Music Explorer</Card.Title>
                                    <Card.Text className="mb-4 fs-5" style={{ flex: 1, color: '#cbd5e1' }}>
                                        Search top tracks. Powered by Apple Music, find any artist and listen to previews.
                                    </Card.Text>
                                    <Button className="py-3 rounded-pill fw-bold w-100 border-0" as={Link} to="/services/music" style={{ background: 'linear-gradient(135deg, #ec4899 0%, #be185d 100%)', color: 'white', boxShadow: '0 4px 15px rgba(236, 72, 153, 0.4)' }}>
                                        Search Music
                                    </Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </div>

            {/* Call to Action Footer Area */}
            <Container className="py-5 text-center slide-up delay-2 mb-5">
                <div className="p-5 text-white rounded-5 position-relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4c1d95 100%)', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.6)' }}>
                    {/* Inner glowing effects */}
                    <div className="position-absolute top-0 start-0 w-100 h-100" style={{ background: 'radial-gradient(circle at top right, rgba(232, 121, 249, 0.3), transparent 70%)' }}></div>
                    <div className="position-absolute bottom-0 start-0 w-100 h-100" style={{ background: 'radial-gradient(circle at bottom left, rgba(129, 140, 248, 0.3), transparent 70%)' }}></div>

                    <div className="position-relative z-2 py-4">
                        <h2 className="display-5 fw-bold mb-4">Ready to sequence the code?</h2>
                        <p className="fs-4 text-white-50 mb-5 col-md-8 mx-auto">
                            Check out how this seamless React SPA was built using modern tools and standard API fetches. View the full stack architecture in our About page.
                        </p>
                        <Button variant="light" size="lg" className="px-5 py-3 fw-bold rounded-pill text-dark hover-lift shadow-lg" as={Link} to="/about" style={{ background: 'white', border: 'none' }}>
                            View Tech Stack
                        </Button>
                    </div>
                </div>
            </Container>
        </div>
    );
};

export default Home;
