import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { NavLink } from "react-router";

function AppNavbar({ shoppingCart }) {
  return (
    <Navbar collapseOnSelect expand="lg"       className="bg-body-tertiary" bg="dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand
          as={NavLink}
          to='/'
        >
            <img
              alt=""
              src="/smartphone.png"
              width="40"
              className="d-inline-block align-center"
            />{' '}
          PhonesRUs
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link
              as={NavLink}
              to='/newreleases'
              className={({ isActive }) =>
              isActive ? "active" : ""
            }
            >
              New Releases
            </Nav.Link>
            <Nav.Link 
              as={NavLink}
              to='/best-sellers'
              className={({ isActive }) =>
              isActive ? "active" : ""
            }
            >
              Best Sellers
            </Nav.Link>   
          </Nav>

          <Nav>
            <Nav.Link
              as={NavLink}
              to='/account'
              className={({ isActive }) =>
              isActive ? "active" : ""
            }
            >
              Account
            </Nav.Link>
            <Nav.Link 
              as={NavLink}
              to='/shopping-cart'
              className={({ isActive }) =>
              isActive ? "active" : ""
            }
            >
              Cart ({shoppingCart.length})
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;