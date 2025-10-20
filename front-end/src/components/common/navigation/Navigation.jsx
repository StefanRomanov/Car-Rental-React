import React, { Fragment } from 'react';
import { NavLink } from "react-router-dom";
import { Navbar, Nav, Container } from 'react-bootstrap';

import { UserConsumer } from "../../../context/UserContext";

import './Navigation.css';


const Navigation = (props) => {

    const { user } = props;

    return (
        <Navbar bg="info" expand="lg" className="shadow">
            <Container>
                <Navbar.Brand as={NavLink} to="/"><h3>ridetrack</h3></Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link as={NavLink} to="/cars/all" className="font-weight-bold">Car Fleet</Nav.Link>
                        {user.isLoggedIn ?
                            (
                                <Fragment>
                                    {
                                        user.role === 'ADMIN' ? (
                                            <Fragment>
                                                <Nav.Link as={NavLink} to="/cars/create" className="font-weight-bold">Add Car</Nav.Link>
                                                <Nav.Link as={NavLink} to="/rents/pending" className="font-weight-bold">Pending Rents</Nav.Link>
                                                <Nav.Link as={NavLink} to="/rents/active" className="font-weight-bold">Active Rents</Nav.Link>
                                            </Fragment>
                                        )
                                            : (
                                                <Fragment>
                                                    <Nav.Link as={NavLink} to="/cars/available" className="font-weight-bold">Available Cars</Nav.Link>
                                                    <Nav.Link as={NavLink} to={'/sales/all/' + user.username}
                                                        className="font-weight-bold">My Purchases</Nav.Link>
                                                </Fragment>
                                            )
                                    }
                                </Fragment>
                            )
                            : (
                                <Fragment />
                            )
                        }
                    </Nav>
                    <Nav>
                        {user.isLoggedIn ?
                            (
                                <Fragment>
                                    <Navbar.Text className="font-weight-bold text-white mr-auto">Hello, {user.username}!</Navbar.Text>
                                    <Nav.Link as={NavLink} to="/logout" className="font-weight-bold">Logout</Nav.Link>
                                </Fragment>
                            )
                            : (
                                <Fragment>
                                    <Nav.Link as={NavLink} to="/register" className="font-weight-bold">Register</Nav.Link>
                                    <Nav.Link as={NavLink} to="/login" className="font-weight-bold">Login</Nav.Link>
                                </Fragment>
                            )
                        }
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
};

const NavigationWithContext = (props) => {
    return (
        <UserConsumer>
            {
                ({ user }) => (
                    <Navigation {...props} user={user} />
                )
            }
        </UserConsumer>
    )
};

export default NavigationWithContext;
