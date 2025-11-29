import { Form, Button, Row, Col, InputGroup, Image } from 'react-bootstrap';
import type { FormProps } from '../../interfaces';
import type { FormEvent } from 'react';
import styles from "./Form.module.css"

const AuthForm = ({inputs, handleData, submitText}: FormProps) => {
    let data = {};
    const sendData = (event : FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        handleData(data);
    }

    const handleInputChange = (event: any, inputName: string, inputType: string) => {
        if (inputType === 'file') {
            data = {...data, [inputName]: event.target.files[0]};
        } else {
            data = {...data, [inputName]: event.target.value};
        }
    }

    const fileInput = (input: any) => {
        if (input.type === 'file') {
            return (
                <InputGroup>
                    <InputGroup.Text as="label" htmlFor={input.name} className={styles.fileIcon}>
                        <Image src='/assets/imgs/Upload icon.svg'/>
                    </InputGroup.Text>
                    <Form.Control 
                        className={styles.fileInput}
                        type="file"
                        onChange={(event) => handleInputChange(event, input.name, input.type)}
                    />
                </InputGroup>
            );
        }
        return (
            <Form.Control 
                className={styles.input}
                type={input.type} 
                placeholder={input.placeholder}
                onChange={(event) => handleInputChange(event, input.name, input.type)}
            />
        );
    }
    
  return (
    <Form onSubmit={(event) => sendData(event)}>
        <Row>
            {inputs.map((input, index) => {
                const colSize = input.width === "half" ? 6 : 12;
                return (
                    <Col key={index} md={colSize}>
                        <Form.Group controlId={input.name} className={styles.margin}>
                            <Form.Label className={styles.lable}>{input.lable}</Form.Label>
                            {fileInput(input)}
                        </Form.Group>
                    </Col>
                )
            })}
        </Row>
      <Button type="submit"  className={`${styles.button} w-100 border-0`}>
        {submitText}
      </Button>
    </Form>
  )
}

export default AuthForm
