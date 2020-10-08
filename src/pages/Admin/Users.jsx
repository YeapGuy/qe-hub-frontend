import React from 'react';

import Wrapper from "../../components/Wrapper";

import getFormattedDate from '../../utils/getFormattedDate';
import getDateFromFormattedDate from '../../utils/getDateFromFormattedDate';

import {
  Page,
  Card,
  Button,
  Form,
  Grid,
  Icon,
  Alert,
  Text
} from 'tabler-react';

class Users extends React.Component {
  constructor() {
    super();
    this.state = {
      addedAlert: false,
      errorAlert: null
    }
  }

  handleSubmit = async (e) => {
    e.preventDefault();
    const { discordID, permLevel, role } = e.target;
    const newUser = {
      discordID: discordID.value,
      permLevel: permLevel.value,
      role: role.value
    }
    try {
      const res = await fetch(`http://localhost:3001/users`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newUser)
      });
      if (res.status !== 201) {
        this.setState({ errorAlert: `Error ${res.status}: ${res.statusText}` });
      } else {
        this.setState({ addedAlert: true })
      }
    } catch (err) {
      console.error(err);
      this.setState({ errorAlert: err.toString() });
    }
  }

  render() {
    return (
      <Wrapper>
        <Page.Content title="VTC Administration • Drivers">
          {this.state.addedAlert && <Alert icon="check" type="success" isDismissible>User successfully added</Alert>}
          {this.state.errorAlert && <Alert icon="alert-triangle" type="danger" isDismissible>{this.state.errorAlert}</Alert>}
          <Card>
            <Form onSubmit={this.handleSubmit}>
              <Card.Header>
                <Card.Title>Add New Driver</Card.Title>
              </Card.Header>
              <Card.Body>
                <Form.Input required name="discordID" label="Discord ID" placeholder="Discord account ID of the new user" />
                <Form.Group label="Permission Level">
                  <Form.Select name="permLevel">
                    <option value="driver">Driver</option>
                    <option value="eventM">Event Manager</option>
                    <option value="HR">Human Resources</option>
                    <option value="admin">Administrator</option>
                  </Form.Select>
                </Form.Group>
                <Form.Input required name="role" label="Role" placeholder="The user's position in the company" />
              </Card.Body>
              <Card.Footer className="text-right">
                <Button color="primary" icon="plus" type="submit">Add</Button>
              </Card.Footer>
            </Form>
          </Card>
        </Page.Content>
      </Wrapper>
    );
  }
}

export default Users;