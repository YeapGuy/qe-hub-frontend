import React from 'react';
import {
  Form,
  Card,
  Button,
  Loader,
  Text
} from "tabler-react";
import ErrorPage from './ErrorPage';

class ApplyPage extends React.Component {
  constructor() {
    super();
    this.state = {
      questions: null,
      loading: true
    }
  }

  async componentDidMount() {
    try {
      const res = await fetch(`http://localhost:3001/applications/questions`);
      if (res.status !== 200) {
        this.setState({ error: res.status });
      } else {
        const fetched = await res.json()
        this.setState({ questions: fetched, loading: false })
      }
    } catch (err) {
      console.error(err);
      this.setState({ error: err.toString() });
    }
  }

  render() {
    if (this.state.error) {
      return <ErrorPage err={this.state.error} />
    } else if (this.state.loading === true) {
      return (
        <div className="page">
          <Loader className="col mx-auto" />
        </div>
      );
    } else {
      return (
        <div className="page">
          <div className="page-single">
            <div className="container">
              <div className="row">
                <div className="col col-login mx-auto">
                  <div className="text-center mb-6">
                    <img className="h-8" alt="logo" src="/logo_square.png" />
                  </div>
                  <Form className="card">
                    <Card.Body className="p-6">
                      <Card.Title className="text-center">Apply for Quality Express</Card.Title>
                      {this.state.questions.map((question) => {
                        switch (question.type) {
                          case 'text':
                            return (
                              <Form.Group label={question.question}>
                                <Form.Input required name={question.question} placeholder="Your answer" />
                                {question.description && <Text.Small>{question.description}</Text.Small>}
                              </Form.Group>
                            );
                          case 'boolean':
                            return (
                              <Form.Group label={question.question}>
                                <Form.Radio
                                  isInline
                                  label="Yes"
                                  name={question.question}
                                  value="Yes"
                                />
                                <Form.Radio
                                  isInline
                                  label="No"
                                  name={question.question}
                                  value="No"
                                />
                                {question.description && <Text.Small className="d-block">{question.description}</Text.Small>}
                              </Form.Group>
                            );
                          case 'select':
                            return (
                              <Form.Group label={question.question}>
                                <Form.Select name={question.question}>
                                  {question.options.map(option => <option value={option}>{option}</option>)}
                                </Form.Select>
                                {question.description && <Text.Small>{question.description}</Text.Small>}
                              </Form.Group>
                            );
                          default:
                            return <></>
                        }
                      })}
                      {/* <Form.Input required name="discordID" label="Discord ID" placeholder="Discord account ID of the new user" />
                      
                      <Form.Input required name="roles" label="Roles" placeholder={`The user's position(s) in the company. Separate with comma (e.g. "Owner, CEO")`} /> */}
                      <Form.Footer>
                        <Button color="blue" block type="submit">Apply</Button>
                      </Form.Footer>
                    </Card.Body>
                  </Form>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }
  }
}

export default ApplyPage;