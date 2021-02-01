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
import getFormattedDate from '../utils/getFormattedDate';

class Job extends React.Component {
  constructor() {
    super();
    this.state = {
      convoy: {},
      loading: true,
      error: null
    }
  }

  async componentDidMount() {
    const { match: { params } } = this.props;

    try {
      const res = await fetch(`http://localhost:3001/events/${params.id}`, { credentials: 'include' });
      if (res.status !== 200) {
        this.setState({ error: res.status });
      } else {
        const fetched = await res.json()
        this.setState({ convoy: fetched, loading: false })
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
            title="Event Details"
            subTitle="All times are converted to your local timezone."
            options={<Link to="/events"><Button pill color="primary" icon="chevron-left">Back</Button></Link>}
          >
            {this.state.loading ? <Loader /> :
              <Grid.Row>
                <Grid.Col width={12} md={6} lg={3}>
                  <h5>ID</h5>
                  <p>{this.state.convoy._id}</p>
                </Grid.Col>
                <Grid.Col width={12} md={6} lg={3}>
                  <h5>Convoy Date</h5>
                  <p>{getFormattedDate(new Date(this.state.convoy.convoyDate))}</p>
                </Grid.Col>
                <Grid.Col width={12} md={6} lg={3}>
                  <h5>Title</h5>
                  <p>{this.state.convoy.name}</p>
                </Grid.Col>
                <Grid.Col width={12} md={6} lg={3}>
                  <h5>Route</h5>
                  <p>{this.state.convoy.routeFrom + " - " + this.state.convoy.routeTo}</p>
                </Grid.Col>
                {this.state.convoy.description && <Grid.Col width={12} md={6} lg={3}>
                  <h5>Description</h5>
                  <p>{this.state.convoy.description}</p>
                </Grid.Col>}
                {this.state.convoy.requiredDLC && <Grid.Col width={12} md={6} lg={3}>
                  <h5>Required DLCs</h5>
                  <p>{this.state.convoy.requiredDLC}</p>
                </Grid.Col>}
                {this.state.convoy.onServer && <Grid.Col width={12} md={6} lg={3}>
                  <h5>TruckersMP Server</h5>
                  <p>{this.state.convoy.onServer}</p>
                </Grid.Col>}
                <Grid.Col width={12} md={6} lg={3}>
                  <h5>Posted at</h5>
                  <p>{getFormattedDate(new Date(this.state.convoy.postedDate))}</p>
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