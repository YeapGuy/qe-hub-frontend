import React from 'react';

import Wrapper from "../components/Wrapper";

import {
  Page,
  Card,
  Grid,
  Button,
  Tag
} from 'tabler-react';

import userUtils from '../services/userUtils';
import CopyButton from '../components/CopyButton';

const user = userUtils.getUser();

class Tracker extends React.Component {
  constructor() {
    super()
    this.state = {
      trackerVersion: null
    }
  }

  async componentDidMount() {
    try {
      const res = await fetch(`http://localhost:3001/util/trackerVersion`, { credentials: 'include' });
      if (res.status !== 200) {
        this.setState({ trackerVersion: "Error" });
      } else {
        const fetched = await res.text();
        console.log(fetched)
        this.setState({ trackerVersion: fetched })
      }
    } catch (err) {
      console.error(err);
      this.setState({ trackerVersion: "Error" });
    }
  }

  render() {
    return (
      <Wrapper>
        <Page.Content title="Job Tracker">
          <Grid.Row cards>
            <Grid.Col width={12}>
              <Card>
                <Card.Header>
                  <Card.Title>Download</Card.Title>
                  {this.state.trackerVersion && <Tag className="ml-2">
                    {this.state.trackerVersion.match(/^\d/) ?
                      <><span className="text-green mr-1">•</span> v{this.state.trackerVersion}</> :
                      <><span className="text-red mr-1">•</span> {this.state.trackerVersion}</>}
                  </Tag>}
                </Card.Header>
                <Card.Body>
                  Here, you can download our automated ETS2 & ATS job tracker. Everything is packaged in a single installer,
                  so you don't have to do any extra configuration. Just run the downloaded file and follow through the installation.<br />
                  There is no need for a guide either, since everything is self-explanatory.<br /><br />
                  <u><h5>You will need the following information during installation:</h5></u>
                  <strong>Your Driver ID:</strong> <code>{user.id}</code> <CopyButton text={user.id} /><br />
                  <strong>Your TruckersMP Account ID:</strong> Go to your <a href="https://truckersmp.com/user">TruckersMP account page</a> and look for "TruckersMP ID" in Player Info under your username
                </Card.Body>
                <Card.Footer className="text-right">
                  <Button color="primary" icon="download"
                    RootComponent="a" href={`https://downloads.qualityexpressvtc.eu/tracker/${this.state.trackerVersion}.exe`}
                    disabled={!(this.state.trackerVersion && this.state.trackerVersion.match(/^\d/))} >Download</Button>
                </Card.Footer>
              </Card>
            </Grid.Col>
          </Grid.Row>
        </Page.Content>
      </Wrapper>
    );
  }
}

export default Tracker;