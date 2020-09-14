import React from 'react';
import { BrowserRouter as Router, Switch, Route, Redirect } from "react-router-dom";
import Login from './pages/Login';
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import Job from './pages/Job';
import Events from './pages/Events';
import Event from './pages/Event';
import Admin from './pages/Admin/Admin'
import AdminUsers from './pages/Admin/Users'
import AdminEvents from './pages/Admin/Events'
import ErrorPage from './pages/ErrorPage';

import userUtils from './services/userUtils';

const App = () => {
  return (
    <Router>
      <Switch>
        <Route path="/login" component={Login} />

        <PrivateRoute requiredPerms={["admin"]} exact path="/">
          <Home />
        </PrivateRoute>

        <PrivateRoute requiredPerms={["user"]} exact path="/jobs">
          <Jobs />
        </PrivateRoute>

        <PrivateRoute path="/jobs/:id">
          <Job />
        </PrivateRoute>

        <PrivateRoute exact path="/events">
          <Events />
        </PrivateRoute>

        <PrivateRoute path="/events/:id">
          <Event />
        </PrivateRoute>

        <PrivateRoute exact path="/admin">
          <Admin />
        </PrivateRoute>

        <PrivateRoute exact path="/admin/users">
          <AdminUsers />
        </PrivateRoute>

        <PrivateRoute exact path="/admin/events">
          <AdminEvents />
        </PrivateRoute>

        <Route>
          <ErrorPage err={404} />
        </Route>
      </Switch>
    </Router>
  );
}

class PrivateRoute extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      checked: false,
      isLoggedIn: null,
      hasPerm: null
    }
  }

  checkAuth = async () => {
    const isLoggedIn = await userUtils.isLoggedIn();
    const hasPerm = await userUtils.checkPerm(this.props.requiredPerms);
    this.setState({ isLoggedIn, hasPerm, checked: true });
  }

  componentDidUpdate(prevProps, prevState) {
    if (this.props.requiredPerms !== prevProps.requiredPerms) {
      this.checkAuth();
    }
  }

  componentDidMount() {
    this.checkAuth();
  }

  render() {
    const { children, ...rest } = this.props;
    return (
      <Route
        {...rest}
        render={({ location }) =>
          this.state.checked === true ? this.state.isLoggedIn ?
            this.state.hasPerm ? (children) : (
              <ErrorPage err={403} />
            ) : (
              <Redirect
                to={{
                  pathname: "/login",
                  state: { from: location }
                }}
              />
            ) : (<></>)
        }
      />
    );
  }
}

export default App;
