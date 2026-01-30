// import React from "react";
// import { Navbar, Container, Nav, NavDropdown, Button } from "react-bootstrap";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "./Navbar.css";


// const Navbars = () => {
  
//   return (
//     <Navbar expand="lg" className="bg-white shadow-sm">
//       <Container>
//         <Navbar.Brand className="brand-gradient">PROVEST</Navbar.Brand>

//         <Navbar.Toggle aria-controls="basic-navbar-nav" />
//         <Navbar.Collapse id="basic-navbar-nav">

//           {/* Left Menu */}
//           <Nav className="me-auto align-items-center">
//             <Nav.Link>Browse Projects</Nav.Link>

//             <NavDropdown title="For Investors">
//               <NavDropdown.Item>How it Works</NavDropdown.Item>
//               <NavDropdown.Item>Investment Guide</NavDropdown.Item>
//               <NavDropdown.Item>Success Stories</NavDropdown.Item>
//             </NavDropdown>

//             <NavDropdown title="For Businesses">
//               <NavDropdown.Item>Raise Capital</NavDropdown.Item>
//               <NavDropdown.Item>Resources</NavDropdown.Item>
//               <NavDropdown.Item>Pricing</NavDropdown.Item>
//             </NavDropdown>

//             <Nav.Link>About Us</Nav.Link>
//           </Nav>

//           {/* Right Buttons */}
//           <Nav className="auth-buttons align-items-center">
//             <Nav.Link className="login-link">Log In</Nav.Link>
//             <Button className="register-btn">Register</Button>
//           </Nav>

//         </Navbar.Collapse>
//       </Container>
//     </Navbar>
//   );
// };

// export default Navbars;

import React from "react";
import { Navbar, Container, Nav, NavDropdown, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Navbar.css";

const Navbars = () => {
  return (
    <Navbar expand="lg" className="bg-white shadow-sm">
      <Container>
        <Navbar.Brand className="brand-gradient">PROVEST</Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">

          {/* Left Menu */}
          <Nav className="me-auto align-items-center">
            <Nav.Link>Browse Projects</Nav.Link>

            <NavDropdown title="For Investors">
              <NavDropdown.Item>How it Works</NavDropdown.Item>
              <NavDropdown.Item>Investment Guide</NavDropdown.Item>
              <NavDropdown.Item>Success Stories</NavDropdown.Item>
            </NavDropdown>

            <NavDropdown title="For Businesses">
              <NavDropdown.Item>Raise Capital</NavDropdown.Item>
              <NavDropdown.Item>Resources</NavDropdown.Item>
              <NavDropdown.Item>Pricing</NavDropdown.Item>
            </NavDropdown>

            <Nav.Link>About Us</Nav.Link>
          </Nav>

          {/* Right Buttons */}
          <Nav className="auth-buttons align-items-center">
            <Nav.Link as={Link} to="/login" className="login-link">
              Log In
            </Nav.Link>

            <Button as={Link} to="/register" className="register-btn">
              Register
            </Button>
          </Nav>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navbars;
