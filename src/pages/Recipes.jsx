import { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Form, Button, Row, Col, Card, Alert, Spinner, Modal } from 'react-bootstrap';

const Recipes = () => {
    const [query, setQuery] = useState('');
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const [showModal, setShowModal] = useState(false);
    const [selectedRecipe, setSelectedRecipe] = useState(null);

    // IMPORTANT: Replace 'YOUR_SPOONACULAR_API_KEY' with your actual Spoonacular API Key
    const API_KEY = 'aea2229bf32e424aa7d3072ca62be25d';

    // Default recipes on load
    useEffect(() => {
        fetchRecipes('chicken');
    }, []);

    const fetchRecipes = async (searchQuery) => {
        if (!searchQuery.trim()) return;

        setLoading(true);
        setError('');

        try {
            // Using Spoonacular API
            const response = await axios.get(`https://api.spoonacular.com/recipes/complexSearch?query=${searchQuery}&addRecipeInformation=true&number=12&apiKey=${API_KEY}`);
            setRecipes(response.data.results || []);
            if (!response.data.results || response.data.results.length === 0) {
                setError('No recipes found for this search.');
            }
        } catch (err) {
            setError('Failed to fetch recipes. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchRecipes(query);
    };

    const handleShowDetails = (recipe) => {
        setSelectedRecipe(recipe);
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setSelectedRecipe(null);
    };

    // Helper isn't needed anymore as DummyJSON provides arrays natively
    // Removed getIngredients function

    return (
        <Container className="py-4">
            <Row className="mb-5 justify-content-center">
                <Col md={8} lg={6}>
                    <div className="text-center mb-4">
                        <h2 className="fw-bold text-warning">Spoonacular Recipes</h2>
                        <p className="text-muted">Discover delicious recipes by searching an ingredient or dish name.</p>
                    </div>
                    <Form onSubmit={handleSearch} className="d-flex shadow-sm rounded">
                        <Form.Control
                            type="text"
                            placeholder="Search recipes (e.g., pasta, chicken, beef)..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            className="mr-2"
                            size="lg"
                        />
                        <Button variant="warning" type="submit" className="ms-2 px-4 fw-bold text-dark">
                            {loading ? <Spinner as="span" animation="border" size="sm" /> : 'Search'}
                        </Button>
                    </Form>
                </Col>
            </Row>

            {error && <Alert variant="warning" className="text-center">{error}</Alert>}

            {loading && !error ? (
                <div className="text-center py-5 fade-in">
                    <Spinner animation="border" variant="warning" style={{ width: '3rem', height: '3rem' }} />
                    <p className="mt-3 text-muted">Cooking up some results...</p>
                </div>
            ) : (
                <Row className="g-4">
                    {recipes.map((recipe) => (
                        <Col xs={12} md={6} lg={4} key={recipe.id}>
                            <Card className="h-100 shadow-sm border-0 bg-white overflow-hidden"
                                style={{ transition: 'transform 0.2s', cursor: 'pointer' }}
                                onClick={() => handleShowDetails(recipe)}>
                                <div style={{ position: 'relative' }}>
                                    <Card.Img variant="top" src={recipe.image} alt={recipe.title} />
                                    <div className="position-absolute top-0 end-0 p-2">
                                        <span className="badge bg-warning text-dark shadow-sm">{recipe.dishTypes?.[0] || 'Main'}</span>
                                    </div>
                                </div>
                                <Card.Body className="d-flex flex-column">
                                    <Card.Title className="fw-bold fs-5 mb-2">{recipe.title}</Card.Title>
                                    <Card.Text className="text-muted small">
                                        Ready in {recipe.readyInMinutes} mins | ⭐ {Math.round(recipe.spoonacularScore || 0) / 10}/10
                                    </Card.Text>
                                    <Button variant="outline-warning" className="mt-auto w-100 fw-bold">View Recipe Details</Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            )}

            {/* Recipe Detail Modal */}
            <Modal show={showModal} onHide={handleCloseModal} size="lg" centered scrollable>
                {selectedRecipe && (
                    <>
                        <Modal.Header closeButton className="bg-warning text-dark">
                            <Modal.Title className="fw-bold">{selectedRecipe.title}</Modal.Title>
                        </Modal.Header>
                        <Modal.Body className="p-0">
                            <img src={selectedRecipe.image} alt={selectedRecipe.title} className="img-fluid w-100 mb-4" style={{ maxHeight: '300px', objectFit: 'cover' }} />
                            <div className="px-4 pb-4">
                                <Row>
                                    <Col md={5} className="mb-4">
                                        <h5 className="fw-bold border-bottom pb-2">Ingredients</h5>
                                        <ul className="list-group list-group-flush shadow-sm rounded">
                                            {selectedRecipe.extendedIngredients?.map((item, index) => (
                                                <li key={index} className="list-group-item bg-light text-capitalize">{item.original}</li>
                                            ))}
                                        </ul>
                                    </Col>
                                    <Col md={7}>
                                        <h5 className="fw-bold border-bottom pb-2">Instructions</h5>
                                        <div className="p-3 bg-light rounded shadow-sm text-wrap" style={{ lineHeight: '1.6' }} dangerouslySetInnerHTML={{ __html: selectedRecipe.instructions || 'No instructions provided.' }}>
                                        </div>
                                        <div className="mt-4 d-flex justify-content-around p-3 bg-warning bg-opacity-10 rounded">
                                            <div className="text-center">
                                                <h6 className="fw-bold mb-1">Health Score</h6>
                                                <span className="text-muted">{selectedRecipe.healthScore}</span>
                                            </div>
                                            <div className="text-center">
                                                <h6 className="fw-bold mb-1">Time</h6>
                                                <span className="text-muted">{selectedRecipe.readyInMinutes} mins</span>
                                            </div>
                                            <div className="text-center">
                                                <h6 className="fw-bold mb-1">Servings</h6>
                                                <span className="text-muted">{selectedRecipe.servings} px</span>
                                            </div>
                                        </div>
                                    </Col>
                                </Row>
                            </div>
                        </Modal.Body>
                    </>
                )}
            </Modal>
        </Container>
    );
};

export default Recipes;
