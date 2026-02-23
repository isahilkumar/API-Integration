import { useState } from 'react';
import axios from 'axios';
import { Container, Row, Col, Card, Form, Spinner, Alert, Badge, Button } from 'react-bootstrap';

const Hospital = () => {
    const [medicines, setMedicines] = useState([]);
    const [disease, setDisease] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [searched, setSearched] = useState(false);

    // IMPORTANT: Replace 'YOUR_FDA_API_KEY' with your actual free API Key from open.fda.gov
    // You can get one instantly at https://open.fda.gov/apis/authentication/
    const API_KEY = '5XGuakGpTDtB06BeSBUNnxa86OgJw84Qjs0qFHee';

    const fetchMedicines = async (e) => {
        e.preventDefault();

        const term = disease.trim().toLowerCase();
        if (!term) return;

        setLoading(true);
        setError('');
        setSearched(true);

        try {
            // Using openFDA API to search drug labels for indications/usage matching the disease
            const response = await axios.get(`https://api.fda.gov/drug/label.json?api_key=${API_KEY}&search=indications_and_usage:"${encodeURIComponent(term)}"&limit=12`);

            if (response.data && response.data.results) {
                // Map API data to our component structure
                const formattedMedicines = response.data.results.map((med, index) => {
                    // Try to get brand name, generic name, or default
                    const brandName = med.openfda?.brand_name?.[0] || med.openfda?.generic_name?.[0] || 'Unknown Brand';
                    const genericName = med.openfda?.generic_name?.[0] || 'Generic Name N/A';
                    const manufacturer = med.openfda?.manufacturer_name?.[0] || 'Unknown Manufacturer';
                    const purpose = med.purpose?.[0] || med.indications_and_usage?.[0] || 'Purpose not clearly specified';
                    const warnings = med.warnings?.[0] || 'No specific warnings listed.';

                    // Assign a random medical/pill image as openFDA does not supply images
                    const randomId = Math.floor(Math.random() * 8) + 1; // Pick 1 of 8 predefined images
                    const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/potion.png`; // Fallback placeholder

                    const medicalImages = [
                        'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&q=80', // blue pills
                        'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=300&q=80', // blister pack
                        'https://images.unsplash.com/photo-1550572017-edb7df0ac551?w=300&q=80', // orange pills
                        'https://images.unsplash.com/photo-1542868727-463212871329?w=300&q=80', // capsules
                        'https://images.unsplash.com/photo-1628771065518-0d82f1938462?w=300&q=80', // green pills
                        'https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?w=300&q=80', // syringe
                        'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=300&q=80', // white pills
                        'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=300&q=80'  // assorted
                    ];

                    return {
                        id: med.id || index,
                        brandName,
                        genericName,
                        manufacturer,
                        purpose: purpose.replace(/<[^>]+>/g, '').substring(0, 150) + '...', // strip simple tags and limit
                        warnings: warnings.replace(/<[^>]+>/g, '').substring(0, 100) + '...',
                        imageUrl: medicalImages[randomId - 1]
                    };
                });

                setMedicines(formattedMedicines);
            } else {
                setMedicines([]);
                setError(`No specific medicines found for "${term}".`);
            }
        } catch (err) {
            if (err.response && err.response.status === 404) {
                setMedicines([]);
                setError(`No specific medicines found for "${term}" in the current database.`);
            } else {
                setError('Failed to fetch medical data. Please verify your API key and connection.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container className="py-5">
            <Row className="mb-5 justify-content-center text-center">
                <Col md={8}>
                    <h2 className="mb-3 fw-bold text-danger">🏥 Hospital Pharmacy Search</h2>
                    <p className="text-muted mb-4">
                        Enter a disease, condition, or symptom (e.g., headache, fever, hypertension) to find the prescribed medicines or drugs using the FDA Medical API.
                    </p>
                    <Form onSubmit={fetchMedicines} className="d-flex shadow-sm rounded">
                        <Form.Control
                            type="text"
                            size="lg"
                            placeholder="Tell the disease or symptom name..."
                            value={disease}
                            onChange={(e) => setDisease(e.target.value)}
                            className="border-danger px-4"
                            style={{ borderRight: 'none' }}
                        />
                        <Button variant="danger" type="submit" className="px-5 fw-bold" disabled={loading}>
                            {loading ? <Spinner as="span" animation="border" size="sm" /> : 'Find Medicine'}
                        </Button>
                    </Form>
                </Col>
            </Row>

            {error && <Alert variant="warning" className="text-center shadow-sm">{error}</Alert>}

            {!loading && searched && medicines.length > 0 && (
                <div>
                    <h4 className="mb-4 text-center">Found {medicines.length} potential medicines for "<span className="text-danger text-capitalize">{disease}</span>"</h4>
                    <Row className="g-4">
                        {medicines.map((medicine) => (
                            <Col xs={12} md={6} lg={4} key={medicine.id}>
                                <Card className="h-100 shadow-sm border-0 bg-white hover-lift" style={{ borderRadius: '16px', borderTop: '4px solid #dc3545', overflow: 'hidden' }}>
                                    <div style={{ height: '200px', width: '100%', backgroundColor: '#f8f9fa' }}>
                                        <Card.Img
                                            variant="top"
                                            src={medicine.imageUrl}
                                            alt={medicine.brandName}
                                            style={{ height: '100%', width: '100%', objectFit: 'cover' }}
                                        />
                                    </div>
                                    <Card.Header className="bg-white border-0 pt-4 pb-0">
                                        <Badge bg="danger" className="mb-2">FDA Approved</Badge>
                                        <Card.Title className="fw-bold fs-5 text-dark mb-1">{medicine.brandName}</Card.Title>
                                        <Card.Subtitle className="text-muted small">Generic: {medicine.genericName}</Card.Subtitle>
                                    </Card.Header>
                                    <Card.Body className="d-flex flex-column">
                                        <hr className="text-muted opacity-25" />
                                        <div className="mb-3">
                                            <strong className="text-dark small text-uppercase">Indications / Purpose:</strong>
                                            <p className="text-muted small mt-1 mb-0" style={{ lineHeight: '1.5' }}>
                                                {medicine.purpose}
                                            </p>
                                        </div>
                                        <div className="mt-auto">
                                            <strong className="text-dark small text-uppercase">Manufacturer:</strong>
                                            <p className="text-muted small mt-1 mb-0 text-truncate">
                                                {medicine.manufacturer}
                                            </p>
                                        </div>
                                    </Card.Body>
                                    <Card.Footer className="bg-light border-0 pb-4 pt-3 text-center" style={{ borderBottomLeftRadius: '16px', borderBottomRightRadius: '16px' }}>
                                        <Button variant="outline-danger" className="w-100 rounded-pill fw-bold">View Medical Label</Button>
                                    </Card.Footer>
                                </Card>
                            </Col>
                        ))}
                    </Row>
                </div>
            )}
        </Container>
    );
};

export default Hospital;
