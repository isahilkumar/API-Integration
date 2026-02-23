import { useState } from 'react';
import axios from 'axios';
import { Container, Form, Button, Card, Alert, Row, Col, Spinner } from 'react-bootstrap';

const Weather = () => {
    const [city, setCity] = useState('');
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // IMPORTANT: Replace 'YOUR_API_KEY' with your actual OpenWeatherMap API key
    const API_KEY = '7547464a67c44b7ce6c882826f54cf15';

    const fetchWeather = async (e) => {
        e.preventDefault();
        if (!city.trim()) return;

        setLoading(true);
        setError('');
        setWeather(null);

        try {
            const response = await axios.get(
                `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
            );
            setWeather(response.data);
        } catch (err) {
            if (err.response && err.response.status === 401) {
                setError("Invalid API Key. Please configure your OpenWeather API key in the code.");
            } else {
                setError("City not found or network error occurred.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container className="py-4 mt-3">
            <Row className="justify-content-center">
                <Col md={8} lg={6}>
                    <Card className="shadow-lg border-0 rounded-4">
                        <Card.Header className="bg-primary text-white text-center py-3 rounded-top-4">
                            <h3 className="mb-0">Weather App</h3>
                        </Card.Header>
                        <Card.Body className="p-4 p-md-5">
                            <Form onSubmit={fetchWeather} className="d-flex mb-4 gap-2">
                                <Form.Control
                                    type="text"
                                    placeholder="Enter city name (e.g., London, New York)"
                                    value={city}
                                    onChange={(e) => setCity(e.target.value)}
                                    className="shadow-sm"
                                />
                                <Button variant="primary" type="submit" disabled={loading} className="px-4 shadow-sm">
                                    {loading ? <Spinner as="span" animation="border" size="sm" /> : 'Search'}
                                </Button>
                            </Form>

                            {error && <Alert variant="danger">{error}</Alert>}

                            {weather && (
                                <div className="text-center mt-4 fade-in">
                                    <h2 className="display-4 fw-bold">{weather.name}, {weather.sys.country}</h2>
                                    <div className="d-flex justify-content-center align-items-center mb-3">
                                        <img
                                            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
                                            alt={weather.weather[0].description}
                                            className="weather-icon"
                                            style={{ filter: "drop-shadow(0px 8px 16px rgba(0,0,0,0.15))" }}
                                        />
                                        <h1 className="display-1 fw-bold text-primary mb-0">{Math.round(weather.main.temp)}°C</h1>
                                    </div>
                                    <h4 className="text-muted text-capitalize mb-4">{weather.weather[0].description}</h4>

                                    <Row className="text-center g-3">
                                        <Col xs={6}>
                                            <div className="p-3 bg-light rounded-3 shadow-sm">
                                                <small className="text-muted d-block mb-1">Humidity</small>
                                                <strong className="fs-5">{weather.main.humidity}%</strong>
                                            </div>
                                        </Col>
                                        <Col xs={6}>
                                            <div className="p-3 bg-light rounded-3 shadow-sm">
                                                <small className="text-muted d-block mb-1">Wind Speed</small>
                                                <strong className="fs-5">{weather.wind.speed} m/s</strong>
                                            </div>
                                        </Col>
                                    </Row>
                                </div>
                            )}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Weather;
