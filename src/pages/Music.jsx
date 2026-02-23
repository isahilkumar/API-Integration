import { useState } from 'react';
import axios from 'axios';
import { Container, Form, Button, Card, Alert, Row, Col, Spinner, Badge } from 'react-bootstrap';

const Music = () => {
    const [query, setQuery] = useState('');
    const [tracks, setTracks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [playingPreviewUrl, setPlayingPreviewUrl] = useState(null);
    const [audioElement, setAudioElement] = useState(null);

    const searchMusic = async (e) => {
        e.preventDefault();
        if (!query.trim()) return;

        setLoading(true);
        setError('');
        setTracks([]);

        // Stop any playing audio before new search
        if (audioElement) {
            audioElement.pause();
            setPlayingPreviewUrl(null);
        }

        try {
            // Using Apple iTunes Search API (No API key needed, extremely reliable)
            const response = await axios.get(
                `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&entity=song&limit=12`
            );

            if (response.data && response.data.results && response.data.results.length > 0) {
                setTracks(response.data.results);
            } else {
                setError("No tracks found for this search.");
            }
        } catch (err) {
            setError("Failed to fetch music data. Ensure you are connected to the network.");
        } finally {
            setLoading(false);
        }
    };

    const togglePlay = (previewUrl) => {
        if (!previewUrl) return;

        if (playingPreviewUrl === previewUrl && audioElement) {
            // Pause current
            audioElement.pause();
            setPlayingPreviewUrl(null);
        } else {
            // Stop previous, play new
            if (audioElement) audioElement.pause();
            const newAudio = new Audio(previewUrl);
            newAudio.play();
            setAudioElement(newAudio);
            setPlayingPreviewUrl(previewUrl);

            // Automatically reset state when audio finishes
            newAudio.addEventListener('ended', () => {
                setPlayingPreviewUrl(null);
            });
        }
    };

    return (
        <Container className="py-4 mt-3">
            <Row className="justify-content-center mb-5">
                <Col md={10} lg={8}>
                    <div className="text-center slide-up mb-4">
                        <Badge bg="warning" text="dark" pill className="px-3 py-2 mb-3 shadow-sm fs-6">� iTunes Integration</Badge>
                        <h2 className="display-4 fw-bold">Music Explorer</h2>
                        <p className="text-muted fs-5">Search for your favorite tracks and listen to 30-second previews.</p>
                    </div>

                    <Card className="shadow-lg border-0 rounded-4 slide-up delay-1">
                        <Card.Body className="p-4 p-md-5">
                            <Form onSubmit={searchMusic} className="d-flex mb-4 gap-2">
                                <Form.Control
                                    type="text"
                                    placeholder="Enter track or artist name..."
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    className="shadow-sm fs-5"
                                />
                                <Button variant="warning" type="submit" disabled={loading} className="px-4 shadow-sm fw-bold">
                                    {loading ? <Spinner as="span" animation="border" size="sm" /> : 'Search'}
                                </Button>
                            </Form>

                            {error && <Alert variant="danger" className="fw-medium text-center">{error}</Alert>}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            {tracks.length > 0 && (
                <Row className="g-4 slide-up delay-2">
                    {tracks.map((track, index) => {
                        // Get a higher resolution album art by replacing 100x100 with 300x300
                        const imageUrl = track.artworkUrl100
                            ? track.artworkUrl100.replace('100x100bb', '300x300bb')
                            : 'https://via.placeholder.com/300?text=No+Cover';

                        const isPlaying = playingPreviewUrl === track.previewUrl;

                        return (
                            <Col xs={12} sm={6} md={4} lg={3} key={index}>
                                <Card className={`h-100 shadow-sm border-0 bg-white hover-lift ${isPlaying ? 'border-warning border-3' : ''}`} style={{ borderRadius: '16px', overflow: 'hidden' }}>
                                    <div style={{ paddingBottom: '100%', position: 'relative' }}>
                                        <Card.Img
                                            variant="top"
                                            src={imageUrl}
                                            alt={track.trackName}
                                            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                        {isPlaying && (
                                            <div style={{
                                                position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                                                backgroundColor: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center'
                                            }}>
                                                <Spinner animation="grow" variant="light" />
                                            </div>
                                        )}
                                    </div>
                                    <Card.Body className="d-flex flex-column text-center p-3">
                                        <Card.Title className="fw-bold fs-6 mb-1 text-truncate" title={track.trackName}>{track.trackName}</Card.Title>
                                        <span className="text-muted small mb-3 text-truncate">{track.artistName}</span>
                                        {track.previewUrl && (
                                            <Button
                                                variant={isPlaying ? "danger" : "outline-warning"}
                                                size="sm"
                                                className="mt-auto rounded-pill text-dark fw-bold"
                                                onClick={() => togglePlay(track.previewUrl)}
                                            >
                                                {isPlaying ? '⏸ Pause' : '▶️ Play Preview'}
                                            </Button>
                                        )}
                                    </Card.Body>
                                </Card>
                            </Col>
                        );
                    })}
                </Row>
            )}
        </Container>
    );
};

export default Music;
