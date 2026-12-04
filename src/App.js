import React,{useEffect} from 'react';
import './App.scss';
import 'bootstrap/dist/css/bootstrap.min.css';
import About from "./components/About";
import Experience from './components/Experience';
import Contact from './components/Contact';
import Skills from './components/Skills';
import Posts from './components/Posts';
import { Row, Col, Navbar, Nav } from 'react-bootstrap';

function App() {
  useEffect(() => {
    const homeLink = document.getElementsByClassName("home");
    if (homeLink[0]) homeLink[0].classList.add('active');
  }, []);

  const changeClass = (e) => {
    const activeLinks = document.getElementsByClassName("active");
    if (activeLinks[0] && activeLinks[0].text !== e.target.text) {
      activeLinks[0].classList.remove('active');
    }
  };

  return (
    <div className="mainDiv">
      <Navbar collapseOnSelect expand="lg" className="navbr">
        <Navbar.Brand href="#about">Jayanth Mogadampalli</Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ml-auto">
            <Nav.Link href="/#about" onClick={changeClass} data-target="#about" className="ml-2 mr-2 home">Home</Nav.Link>
            <Nav.Link href="/#Skills" onClick={changeClass} data-target="#Skills" className="ml-2 mr-2">Skills</Nav.Link>
            <Nav.Link href="/#Experience" onClick={changeClass} data-target="#Experience" className="ml-2 mr-2">Experience</Nav.Link>
            <Nav.Link href="/#Posts" onClick={changeClass} data-target="#Posts" className="ml-2 mr-2">Work</Nav.Link>
            <Nav.Link href="/resume.pdf" rel="noreferrer" target="_blank" className="ml-2 mr-2">Resume</Nav.Link>
            <Nav.Link href="/#Contact" onClick={changeClass} data-target="#Contact" className="ml-2 mr-2">Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Navbar>
      <Row className="m-0 height-100">
        <Col className="col-lg-12">
          <About />
          <Skills />
          <Experience />
          <Posts />
          <Contact />
        </Col>
      </Row>
    </div>
  );
}

export default App;
