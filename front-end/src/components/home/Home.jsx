import React from 'react';
import { Link } from "react-router-dom";
import { Container, Button } from 'react-bootstrap';

import { UserConsumer } from "../../context/UserContext";


const Home = (props) => {
    return (
        <div className="home">
            <Container className='mt-3'>
                <div className='p-5 mb-4 bg-light rounded-3 shadow'>
                    <Container fluid className='py-5'>
                        <h1 className='display-5 fw-bold'>Welcome to ridetrack !</h1>
                        <p className="col-md-8 fs-4">Fast and easy car renting</p>
                        <div>
                            <Button as={Link} to='/cars/all' variant="primary" className='me-3'>Car fleet</Button>
                            {
                                props.user.isLoggedIn ?
                                    props.user.role !== 'ADMIN'
                                        ? (<Button as={Link} to='/cars/available' variant="secondary">Available cars</Button>)
                                        : (<Button as={Link} to='/rents/pending' variant="secondary">Pending rents</Button>)
                                    : ''
                            }
                        </div>
                    </Container>
                </div>
            </Container>
        </div>
    )
};

const HomeWithUserContext = (props) => {

    return (
        <UserConsumer>
            {
                ({ user }) => (
                    <Home {...props} user={user} />
                )
            }
        </UserConsumer>
    )
};

export default HomeWithUserContext;
