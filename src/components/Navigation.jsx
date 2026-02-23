import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';
import { Link, NavLink } from 'react-router-dom';

const Navigation = () => {
    return (
        <Navbar expand="lg" sticky="top" className="glass-navbar py-3">
            <Container>
                <Navbar.Brand as={Link} to="/">API Integration Hub</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto gap-2">
                        <Nav.Link as={NavLink} to="/" exact="true">Home</Nav.Link>
                        <Nav.Link as={NavLink} to="/about">About</Nav.Link>
                        <NavDropdown title="Services/APIs" id="basic-nav-dropdown" className="fw-medium">
                            <NavDropdown.Item as={NavLink} to="/services/weather">Weather App</NavDropdown.Item>
                            <NavDropdown.Item as={NavLink} to="/services/store">Pharmacy</NavDropdown.Item>
                            <NavDropdown.Item as={NavLink} to="/services/recipes">Food Recipes</NavDropdown.Item>
                            <NavDropdown.Divider />
                            <NavDropdown.Item as={NavLink} to="/services/music">Music Search </NavDropdown.Item>
                        </NavDropdown>
                        <Nav.Link as={NavLink} to="/contact">Contact</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default Navigation;
