import React from 'react';
import { Link } from 'react-router-dom';

import {
  Page,
  Table,
  Button
} from 'tabler-react';
import Wrapper from '../components/Wrapper';
import ErrorPage from './ErrorPage';
import ConfirmButton from '../components/ConfirmButton'
import getFormattedDate from '../utils/getFormattedDate';

import userUtils from '../services/userUtils';

class Jobs extends React.Component {
  constructor() {
    super();
    this.state = {
      convoys: [],
      loading: true,
      error: null
    }
  }

  onConvoyRemove = async (id) => {
    try {
      const res = await fetch(`http://localhost:3001/events/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      });
      if (res.status !== 200) {
        this.setState({ error: `Error ${res.status}: ${res.statusText}` });
      } else {
        this.fetchConvoys();
      }
    } catch (err) {
      console.error(err);
      this.setState({ error: err.toString() });
    }
  }

  fetchConvoys = () => {
    fetch(`http://localhost:3001/events`, { credentials: 'include' })
      .then(res => res.json())
      .then(fetched => this.setState({ convoys: fetched }))
      .catch(err => {
        console.error(err);
        this.setState({ error: err.toString() });
      });
  }

  componentDidMount() {
    this.fetchConvoys();
  }

  render() {
    if (this.state.error) {
      return <ErrorPage err={this.state.error} />
    } else {
      return (
        <Wrapper>
          <Page.Content title="Events List" subTitle="All times are converted to your local timezone.">
            <Table
              highlightRowOnHover
            >
              <Table.Header>
                <tr>
                  <Table.ColHeader>Convoy Date</Table.ColHeader>
                  <Table.ColHeader>Title</Table.ColHeader>
                  <Table.ColHeader>Route</Table.ColHeader>
                  <Table.ColHeader>Actions</Table.ColHeader>
                </tr>
              </Table.Header>
              <Table.Body>
                {
                  this.state.convoys.map(convoy => {
                    return <Table.Row key={convoy._id}>
                      <Table.Col>{getFormattedDate(new Date(convoy.convoyDate))}</Table.Col>
                      <Table.Col>{convoy.name}</Table.Col>
                      <Table.Col>{convoy.routeFrom + " - " + convoy.routeTo}</Table.Col>
                      <Table.Col>
                        <Link to={`/events/${convoy._id}`}><Button color="primary" size="sm">View</Button></Link>
                        {userUtils.checkPerm("admin") && <ConfirmButton color="danger" size="sm" icon="trash-2" className="ml-1" action={() => this.onConvoyRemove(convoy._id)} />}
                      </Table.Col>
                    </Table.Row>
                  })
                }
              </Table.Body>
            </Table>
          </Page.Content>
        </Wrapper>
      )
    };
  };
}

export default Jobs;