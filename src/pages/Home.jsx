import React from 'react';

import Wrapper from "../components/Wrapper";

import {
  Page,
  Grid,
  Card,
  StatsCard,
  StampCard,
  ProgressCard,
  colors
} from 'tabler-react';

import C3Chart from "react-c3js";

const Home = () => {
  return (
    <Wrapper>
      <Page.Content title="Dashboard">
        <Grid.Row cards>
          <Grid.Col width={12} lg={6}>
            <Grid.Row cards>
              <Grid.Col width={12} lg={6}>
                <StatsCard
                  layout={2}
                  movement={14}
                  total="40"
                  label="Jobs logged today"
                  chart={
                    <C3Chart
                      style={{ height: "100%" }}
                      padding={{
                        bottom: -10,
                        left: -1,
                        right: -1,
                      }}
                      data={{
                        names: {
                          data1: "Jobs logged",
                        },
                        columns: [["data1", 30, 40, 10, 40, 12, 35, 40]],
                        type: "area",
                      }}
                      legend={{
                        show: false,
                      }}
                      transition={{
                        duration: 0,
                      }}
                      point={{
                        show: false,
                      }}
                      tooltip={{
                        format: {
                          title: function (x) {
                            return "";
                          },
                        },
                      }}
                      axis={{
                        y: {
                          padding: {
                            bottom: 0,
                          },
                          show: false,
                          tick: {
                            outer: false,
                          },
                        },
                        x: {
                          padding: {
                            left: 0,
                            right: 0,
                          },
                          show: false,
                        },
                      }}
                      color={{
                        pattern: ["#467fcf"],
                      }}
                    />
                  }
                />
              </Grid.Col>
              <Grid.Col width={12} lg={6}>
                <StatsCard
                  layout={2}
                  movement={7}
                  total="12 560 km"
                  label="Distance logged today"
                  chart={
                    <C3Chart
                      style={{ height: "100%" }}
                      padding={{
                        bottom: -10,
                        left: -1,
                        right: -1,
                      }}
                      data={{
                        names: {
                          data1: "Km logged",
                        },
                        columns: [["data1", 30, 40, 10, 40, 12, 35, 40]],
                        type: "area",
                      }}
                      legend={{
                        show: false,
                      }}
                      transition={{
                        duration: 0,
                      }}
                      point={{
                        show: false,
                      }}
                      tooltip={{
                        format: {
                          title: function (x) {
                            return "";
                          },
                        },
                      }}
                      axis={{
                        y: {
                          padding: {
                            bottom: 0,
                          },
                          show: false,
                          tick: {
                            outer: false,
                          },
                        },
                        x: {
                          padding: {
                            left: 0,
                            right: 0,
                          },
                          show: false,
                        },
                      }}
                      color={{
                        pattern: ["#5eba00"],
                      }}
                    />
                  }
                />
              </Grid.Col>
              <Grid.Col width={12} lg={6}>
                <StampCard
                  color="blue"
                  icon="box"
                  header={
                    <a href="#">
                      78 <small>jobs logged by you</small>
                    </a>
                  }
                  footer={"3 today"}
                />
              </Grid.Col>
              <Grid.Col width={12} lg={6}>
                <StampCard
                  color="green"
                  icon="globe"
                  header={
                    <a href="#">
                      31 356 km <small>driven by you</small>
                    </a>
                  }
                  footer={"1542 km today"}
                />
              </Grid.Col>
            </Grid.Row>
          </Grid.Col>
          <Grid.Col width={12} lg={3}>
            <Card>
              <Card.Header>
                <Card.Title>Job length</Card.Title>
              </Card.Header>
              <Card.Body>
                <C3Chart
                  style={{ height: "12rem" }}
                  data={{
                    columns: [
                      // each columns data
                      ["data1", 63],
                      ["data2", 37],
                    ],
                    type: "donut", // default type of chart
                    colors: {
                      data1: colors["green"],
                      data2: colors["green-light"],
                    },
                    names: {
                      // name of each serie
                      data1: "Maximum",
                      data2: "Minimum",
                    },
                  }}
                  legend={{
                    show: false, //hide legend
                  }}
                  padding={{
                    bottom: 0,
                    top: 0,
                  }}
                />
              </Card.Body>
            </Card>
          </Grid.Col>
          <Grid.Col width={12} lg={3}>
            <Card>
              <Card.Header>
                <Card.Title>Job type</Card.Title>
              </Card.Header>
              <Card.Body>
                <C3Chart
                  style={{ height: "12rem" }}
                  data={{
                    columns: [
                      // each columns data
                      ["data1", 63],
                      ["data2", 44],
                      ["data3", 12],
                      ["data4", 14],
                    ],
                    type: "pie", // default type of chart
                    colors: {
                      data1: colors["blue-darker"],
                      data2: colors["blue"],
                      data3: colors["blue-light"],
                      data4: colors["blue-lighter"],
                    },
                    names: {
                      // name of each serie
                      data1: "A",
                      data2: "B",
                      data3: "C",
                      data4: "D",
                    },
                  }}
                  legend={{
                    show: false, //hide legend
                  }}
                  padding={{
                    bottom: 0,
                    top: 0,
                  }}
                />
              </Card.Body>
            </Card>
          </Grid.Col>
        </Grid.Row>
        <Grid.Row cards>
          <Grid.Col width={6} lg={3}>
            <ProgressCard
              header="Driver count"
              content="74"
              progressColor="red"
              progressWidth={28}
            />
          </Grid.Col>
        </Grid.Row>
      </Page.Content>
    </Wrapper>
  );
}

export default Home;