import React, { Component } from 'react';
import { withRouter } from "react-router";
import toastr from 'toastr';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';

import { authService } from '../../services'
import Input from "../common/tools/Input";
import { registerValidation } from '../../util/validation/formValidator'
import { registerHandler } from '../../util/validation/formErrorHandler'

class RegisterForm extends Component {
    constructor(props) {
        super(props);
        this.state = {
            username: '',
            password: '',
            email: '',
            repeatPassword: ''
        };

        this.onSubmit = this.onSubmit.bind(this);
        this.onChange = this.onChange.bind(this);
    }

    onChange(e) {
        this.setState({
            [e.target.name]: e.target.value
        });
    }

    onSubmit(e) {
        e.preventDefault();

        let { username, email, password, repeatPassword } = this.state;

        if (!registerHandler(username, email, password, repeatPassword)) {
            return;
        }

        authService.register(this.state)
            .then(res => {
                if (res.success === false) {
                    toastr.error(res.message)
                }
                toastr.success('Successful registration');
                this.props.history.push("/login");
            })
            .catch(err => {
                console.log(err);
            });
    }

    render() {

        let { username, email, password, repeatPassword } = this.state;

        const validator = registerValidation(username, email, password, repeatPassword);

        return (
            <Container>
                <Row className="justify-content-md-center mt-4">
                    <Col md={4}>
                        <h1 className="text-center">Register</h1>
                        <hr />
                        <Form onSubmit={this.onSubmit}>
                            <Input onChange={this.onChange} name="username" label="Username" type="text"
                                value={this.state.username} valid={validator.validUsername} />
                            <Input onChange={this.onChange} name="email" label="Email" type="email"
                                value={this.state.email} valid={validator.validEmail} />
                            <Input onChange={this.onChange} name="password" label="Password" type="password"
                                value={this.state.password} valid={validator.validPassword} />
                            <Input onChange={this.onChange} name="repeatPassword" label="Repeat Password"
                                type="password" value={this.state.repeatPassword} valid={validator.validConfirmPassword} />
                            <hr />
                            <div className="d-grid">
                                <Button variant="primary" type="submit">Register</Button>
                            </div>
                        </Form>
                    </Col>
                </Row>
            </Container>
        )
    }
}

export default withRouter(RegisterForm);