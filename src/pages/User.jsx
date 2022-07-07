import React from 'react';
import { Link } from 'react-router-dom';

import Wrapper from "../components/Wrapper";
import ConfirmButton from "../components/ConfirmButton";

import {
  Page,
  Container,
  Card,
  ProgressCard,
  Stamp,
  Header,
  Form,
  Text,
  Table,
  Tag,
  Grid,
  Loader,
  Button
} from 'tabler-react';
import ErrorPage from './ErrorPage';

import userUtils from "../services/userUtils";
const user = userUtils.getUser();

class User extends React.Component {
  constructor() {
    super();
    this.state = {
      userData: {},
      loading: true,
      error: null,
      addedAlert: null,
      errorAlert: null
    }
  }

  async componentDidMount() {
    const { match: { params } } = this.props;

    try {
      const res = await fetch(`http://localhost:3001/users/${params.id}`, { credentials: 'include' });
      if (res.status !== 200) {
        this.setState({ error: res.status });
      } else {
        const fetched = await res.json()
        this.setState({ userData: fetched, loading: false })
      }
    } catch (err) {
      console.error(err);
      this.setState({ error: err.toString() });
    }
  }

  handleSubmit = async (e) => {
    e.preventDefault();
    const { bio } = e.target;
    const newUserData = {
      ...this.state.userData,
      bio: bio.value
    }
    try {
      const res = await fetch(`http://localhost:3001/users/bio`, {
        method: 'PUT',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newUserData)
      });
      if (res.status !== 200) {
        this.setState({ errorAlert: `Error ${res.status}: ${res.statusText}` });
      } else {
        this.setState({ addedAlert: true, userData: newUserData })
      }
    } catch (err) {
      console.error(err);
      this.setState({ errorAlert: err.toString() });
    }
  }

  render() {
    if (this.state.error) {
      return <ErrorPage err={this.state.error} />
    } else {
      return (
        <Wrapper>
          <Page.Content>
            {this.state.loading ? <Loader /> :
              <div className="my-3 my-md-5">
                <Container>
                  <Grid.Row>
                    <Grid.Col lg={4}>
                      <Card className="mt-7">
                        <Card.Body className="text-center">
                          <img className="card-profile-img" alt="Avatar" src={`https://cdn.discordapp.com/avatars/${this.state.userData.discordID}/${this.state.userData.avatarHash}.png?size=256`} />
                          <h3 className="mb-0">{this.state.userData.username}</h3>
                          <Text.Small className="mb-2 d-block">{`#${this.state.userData.discriminator}`}</Text.Small>
                          {this.state.userData.roles.length > 0 && <Tag.List>
                            {this.state.userData.roles.map(role => (<Tag round>{role}</Tag>))}
                          </Tag.List>}
                          {this.state.userData.bio && <p className="mt-2">{this.state.userData.bio}</p>}
                        </Card.Body>
                      </Card>
                      {this.state.userData.tier && <Card className="p-3">
                        <div className="d-flex align-items-center">
                          <Stamp className="mr-3" color="primary">{this.state.userData.tier}</Stamp>
                          <div>
                            <Header size={4} className="m-0">
                              Driver Tier
                            </Header>
                            <Text.Small muted>{`${this.state.userData.distance.total} km travelled`}</Text.Small>
                          </div>
                        </div>
                      </Card>}
                      {this.props.match.params.id === user.id &&
                        <Card>
                          <Card.Header>
                            <Card.Title>Edit Profile</Card.Title>
                          </Card.Header>
                          {this.state.addedAlert && <Card.Alert color="success">Successfully updated</Card.Alert>}
                          {this.state.errorAlert && <Card.Alert color="danger">{this.state.errorAlert}</Card.Alert>}
                          <Card.Body>
                            <Form onSubmit={this.handleSubmit}>
                              <Form.Textarea name="bio" label="Bio" rows={5} defaultValue={this.state.userData.bio} />
                              <Form.Footer>
                                <Button color="primary" block>Update</Button>
                              </Form.Footer>
                            </Form>
                          </Card.Body>
                        </Card>}
                      {userUtils.checkPerm(["HR", "admin", "superadmin"]) &&
                        <Card>
                          <Card.Header>
                            <Card.Title>Administrative Information</Card.Title>
                          </Card.Header>
                          <Card.Body>
                          <ProgressCard
                            header={`Progress to monthly required ${this.state.userData.distance.monthlyMinimum} km`}
                            content={`${this.state.userData.distance.thisMonth} km`}
                            progressColor={(this.state.userData.distance.thisMonth / this.state.userData.distance.monthlyMinimum * 100 >= 100) ? "blue" :
                              (this.state.userData.distance.thisMonth / this.state.userData.distance.monthlyMinimum * 100 >= 80) ? "green" :
                              (this.state.userData.distance.thisMonth / this.state.userData.distance.monthlyMinimum * 100 >= 60) ? "yellow" : "red"}
                            progressWidth={this.state.userData.distance.thisMonth / this.state.userData.distance.monthlyMinimum * 100}
                          />
                          </Card.Body>
                          <Card.Footer>
                            This is only visible to HR staff & Management.
                          </Card.Footer>
                        </Card>}
                    </Grid.Col>
                    <Grid.Col lg={8}>
                      <Card className="mt-7">
                        <Card.Header>
                          <Card.Title>
                            Jobs
                          </Card.Title>
                        </Card.Header>
                        <Card.Body>
                          <Table
                            highlightRowOnHover
                          >
                            <Table.Header>
                              <tr>
                                <Table.ColHeader>Distance</Table.ColHeader>
                                <Table.ColHeader>Income</Table.ColHeader>
                                <Table.ColHeader>Action</Table.ColHeader>
                              </tr>
                            </Table.Header>
                            <Table.Body>
                              {
                                this.state.userData.jobs.map(job => {
                                  return <Table.Row key={job._id}>
                                    <Table.Col>{job.distance + " km"}</Table.Col>
                                    <Table.Col>{"£" + job.income}</Table.Col>
                                    <Table.Col>
                                      <Link to={`/jobs/${job._id}`}><Button color="primary" size="sm">View</Button></Link>
                                      {userUtils.checkPerm(["admin", "superadmin"]) && <ConfirmButton color="danger" size="sm" icon="trash-2" className="ml-1" action={() => this.onJobRemove(job._id)} />}
                                    </Table.Col>
                                  </Table.Row>
                                })
                              }
                            </Table.Body>
                          </Table>
                        </Card.Body>
                      </Card>
                    </Grid.Col>
                  </Grid.Row>
                </Container>
              </div>
            }
          </Page.Content>
        </Wrapper>
      );
    }
  }
}

export default User;