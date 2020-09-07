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

class Job extends React.Component {
  constructor() {
    super();
    this.state = {
      job: {},
      loading: true,
      error: null
    }
  }

  async componentDidMount() {
    const { match: { params } } = this.props;

    try {
      const res = await fetch(`http://localhost:3001/jobs/${params.id}`, { credentials: 'include' });
      if (res.status !== 200) {
        this.setState({ error: res.status });
      } else {
        const fetched = await res.json()
        this.setState({ job: fetched, loading: false })
      }
    } catch (err) {
      console.error(err);
      this.setState({ error: err.toString() });
    }
  }


  render() {
    if (this.state.error && typeof this.state.error === "number") {
      return <ErrorPage err={this.state.error}/>
    } else {
      return (
        <Wrapper>
          <Page.Content
            title="Job Details"
            options={<Link to="/jobs"><Button pill color="primary" icon="chevron-left">Back</Button></Link>}
          >
            {this.state.loading ? <Loader /> :
              <Grid.Row>
                <Grid.Col width={12} md={6} lg={3}>
                  <h5>ID</h5>
                  <p>{this.state.job._id}</p>
                </Grid.Col>
                <Grid.Col width={12} md={6} lg={3}>
                  <h5>Cargo</h5>
                  <p>{this.state.job.load}</p>
                </Grid.Col>
                <Grid.Col width={12} md={6} lg={3}>
                  <h5>Weight</h5>
                  <p>{this.state.job.weight}</p>
                </Grid.Col>
                <Grid.Col width={12} md={6} lg={3}>
                  <h5>Source City</h5>
                  <p>{this.state.job.source}</p>
                </Grid.Col>
                <Grid.Col width={12} md={6} lg={3}>
                  <h5>Destination City</h5>
                  <p>{this.state.job.destination}</p>
                </Grid.Col>
                <Grid.Col width={12} md={6} lg={3}>
                  <h5>Distance</h5>
                  <p>{this.state.job.distance}</p>
                </Grid.Col>
                <Grid.Col width={12} md={6} lg={3}>
                  <h5>Damage</h5>
                  <p>{this.state.job.damage}</p>
                </Grid.Col>
                <Grid.Col width={12} md={6} lg={3}>
                  <h5>Fuel</h5>
                  <p>{this.state.job.fuel}</p>
                </Grid.Col>
                <Grid.Col width={12} md={6} lg={3}>
                  <h5>Collisions</h5>
                  <p>{this.state.job.collisions}</p>
                </Grid.Col>
                <Grid.Col width={12} md={6} lg={3}>
                  <h5>Speeding</h5>
                  <p>{this.state.job.speeding}</p>
                </Grid.Col>
                <Grid.Col width={12} md={6} lg={3}>
                  <h5>Market</h5>
                  <p>{this.state.job.market}</p>
                </Grid.Col>
              </Grid.Row>
            }
          </Page.Content>
        </Wrapper>
      );
    }
  }
}

export default Job;