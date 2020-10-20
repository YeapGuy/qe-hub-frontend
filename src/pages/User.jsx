import React from 'react';
import { Link } from 'react-router-dom';

import Wrapper from "../components/Wrapper";

import {
  Page,
  Grid,
  Loader,
  Button
} from 'tabler-react';
import ErrorPage from './ErrorPage';

class User extends React.Component {
  constructor() {
    super();
    this.state = {
      userData: {},
      loading: true,
      error: null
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


  render() {
    if (this.state.error) {
      return <ErrorPage err={this.state.error}/>
    } else {
      return (
        <Wrapper>
          <Page.Content
            title="User Profile"
          >
            {this.state.loading ? <Loader /> :
              <Grid.Row>
                <Grid.Col width={12} md={6} lg={3}>
                  <h5>Username</h5>
                  <p>{this.state.userData.username}</p>
                </Grid.Col>
              </Grid.Row>
            }
          </Page.Content>
        </Wrapper>
      );
    }
  }
}

export default User;