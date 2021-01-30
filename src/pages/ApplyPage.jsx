import React from 'react';
import {
  Form,
  Card,
  Button,
  Loader,
  Text,
  Alert,
  Icon,
  Header,
  Page,
  Container
} from "tabler-react";
import ErrorPage from './ErrorPage';

import { Redirect } from 'react-router-dom';

class ApplyPage extends React.Component {
  constructor() {
    super();
    this.state = {
      questions: null,
      error: null,
      errorAlert: null,
      successPage: false,
      noTokenAlert: false,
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

  handleSubmit = async (e) => {
    e.preventDefault();
    if (!document.cookie.includes('application_token')) {
      return this.setState({ noTokenAlert: true });
    }

    const application = {
      questionsAnswers: {}
    }

    const applicationFormData = new FormData(e.target);
    for (let [question, answer] of applicationFormData.entries()) {
      application.questionsAnswers[question] = answer;
    }
    console.log(application)
    try {
      const res = await fetch(`http://localhost:3001/applications`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(application)
      });
      if (res.status !== 201) {
        this.setState({ errorAlert: `Error ${res.status}: ${res.statusText}. Do not close this page, your application was probably not submitted!` });
      } else {
        this.setState({ successPage: true })
      }
    } catch (err) {
      console.error(err);
      this.setState({ errorAlert: err.toString() });
    }
  }

  render() {
    if (!document.cookie.includes('application_token')) {
      return <Redirect to="/login" />
    } else if (this.state.error) {
      return <ErrorPage err={this.state.error} />
    } else if (this.state.loading === true) {
      return (
        <div className="page">
          <Loader className="col mx-auto" />
        </div>
      );
    } else if (this.state.successPage === true) {
      return (
        <Page className="text-center">
          <Container>
            <i class="fe fe-check-circle" style={{fontSize: "100px"}}/>
            <Header.H1 className="display-1 text-muted mb-2 mt-1">Done!</Header.H1>
            <Header.H3>
            Your application was successfully submitted.
            </Header.H3>
            <Header.H4 className="text-muted font-weight-normal">You can sit back and relax now.</Header.H4>
          </Container>
        </Page>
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
                  {this.state.noTokenAlert &&
                    <Alert icon="alert-triangle" type="danger" isDismissible onDismissClick={() => this.setState({ noTokenAlert: false })}>
                      Your sign in expired. Please <a className="alert-link" href="/login" target="_blank" onClick={() => setTimeout(() => { this.setState({ noTokenAlert: false }) }, 8000)}>log in again on a new tab</a>, then return here and try again.
                    </Alert>}
                  {this.state.errorAlert && <Alert icon="alert-triangle" type="danger" isDismissible onDismissClick={() => this.setState({ errorAlert: null })}>{this.state.errorAlert}</Alert>}
                  <Form className="card" onSubmit={this.handleSubmit}>
                    <Card.Body className="p-6">
                      <Card.Title className="text-center">Apply for Quality Express</Card.Title>
                      {this.state.questions.map((question, index) => {
                        switch (question.type) {
                          case 'text':
                            return (
                              <Form.Group label={question.question} key={index} isRequired={question.required}>
                                <Form.Input required={question.required} name={question.question} placeholder="Your answer" />
                                {question.description && <Text.Small>{question.description}</Text.Small>}
                              </Form.Group>
                            );
                          case 'boolean':
                            return (
                              <Form.Group label={question.question} key={index} isRequired={question.required}>
                                <Form.Radio
                                  isInline
                                  label="Yes"
                                  name={question.question}
                                  value="Yes"
                                  required={question.required}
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
                              <Form.Group label={question.question} key={index} isRequired={true}>
                                <Form.Select name={question.question}>
                                  {question.options.map(option => <option value={option} key={option}>{option}</option>)}
                                </Form.Select>
                                {question.description && <Text.Small>{question.description}</Text.Small>}
                              </Form.Group>
                            );
                          default:
                            return <p key={index}>Invalid question type, please report this.</p>
                        }
                      })}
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