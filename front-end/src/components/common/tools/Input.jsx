import React from 'react';
import { Form } from 'react-bootstrap';

const Input = (props) => {
    return (
        <Form.Group className="mb-3">
            <Form.Label htmlFor={props.name}>{props.label}</Form.Label>
            <Form.Control
                onChange={props.onChange}
                type={props.type}
                name={props.name}
                id={props.name}
                step={props.step}
                disabled={props.disabled}
                placeholder={props.placeholder}
                value={props.value}
                required={props.required}
                onFocus={props.onfocus}
                onBlur={props.onblur}
                isInvalid={props.value !== '' && !props.valid}
                isValid={props.value !== '' && props.valid}
            />
        </Form.Group>
    )
};

export default Input;
