import React from 'react';
import { Link } from 'react-router-dom';

import {
  Page,
  Table,
  Button,
  Dimmer
} from 'tabler-react';
import Wrapper from '../components/Wrapper';
import ConfirmButton from '../components/ConfirmButton';

import userUtils from '../services/userUtils';
import ConditionalWrapper from '../components/ConditionalWrapper';

class Jobs extends React.Component {
  constructor() {
    super();
    this.state = {
      jobs: [],
      loading: true,
      error: null
    }
  }

  onJobRemove = async (id) => {
    try {
      const res = await fetch(`http://localhost:3001/jobs/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      });
      if (res.status !== 200) {
        this.setState({ error: `Error ${res.status}: ${res.statusText}` });
      } else {
        this.fetchJobs();
      }
    } catch (err) {
      console.error(err);
      this.setState({ error: err.toString() });
    }
  }

  fetchJobs = () => {
    setTimeout(() => {
      
      fetch(`http://localhost:3001/jobs`, { credentials: 'include' })
        .then(res => res.json())
        .then(fetched => this.setState({ jobs: fetched, loading: false }))
        .catch(err => {
          console.error(err);
          this.setState({ error: err.toString() });
        });
    }, 5000);
  }

  componentDidMount() {
    this.fetchJobs();
  }

  render() {
    return (
      <Wrapper>
        <Page.Content title="Jobs List">
        <ConditionalWrapper condition={this.state.loading === true} wrapper={children => <Dimmer active loader>{children}</Dimmer>}>
          <Table
            highlightRowOnHover
          >
            <Table.Header>
              <tr>
                <Table.ColHeader>Driver</Table.ColHeader>
                <Table.ColHeader>Distance</Table.ColHeader>
                <Table.ColHeader>Income</Table.ColHeader>
                <Table.ColHeader>Action</Table.ColHeader>
              </tr>
            </Table.Header>
            <Table.Body>
              {
                this.state.jobs.map(job => {
                  return <Table.Row key={job._id}>
                    <Table.Col><Link to={"/users/" + job.driver._id}>{job.driver.username}</Link></Table.Col>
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
          </ConditionalWrapper>
        </Page.Content>
      </Wrapper>
    )
  };
}

export default Jobs;