import React from 'react';
import { BrowserRouter as Router, Switch, Route, Redirect } from "react-router-dom";
import Login from './pages/Login';
// import ApplyPage from './pages/ApplyPage';
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import Job from './pages/Job';
import Events from './pages/Events';
import Event from './pages/Event';
import User from './pages/User';
import Tracker from './pages/Tracker';
import Admin from './pages/Admin/Admin'
import AdminApplyPage from './pages/Admin/ApplyPage';
import AdminUsers from './pages/Admin/Users'
import AdminEvents from './pages/Admin/Events'
import ErrorPage from './pages/ErrorPage';

import userUtils from './services/userUtils';

const App = () => {
  return (
    <Router>
      <Switch>
        <Route exact path="/login" component={Login} />
        {/* <Route exact path="/apply" component={ApplyPage} /> */}
        <Route exact path="/apply">
          <h1>You don't have an account yet. Please read the entire announcement in Discord. Thank you.</h1>
        </Route>

        <PrivateRoute requiredPerms={["driver", "examiner", "eventM", "HR", "admin", "superadmin"]} exact path="/">
          <Home />
        </PrivateRoute>

        <PrivateRoute requiredPerms={["driver", "examiner", "eventM", "HR", "admin", "superadmin"]} exact path="/jobs">
          <Jobs />
        </PrivateRoute>

        <PrivateRoute requiredPerms={["driver", "examiner", "eventM", "HR", "admin", "superadmin"]} path="/jobs/:id">
          <Job />
        </PrivateRoute>

        <PrivateRoute requiredPerms={["driver", "examiner", "eventM", "HR", "admin", "superadmin"]} exact path="/events">
          <Events />
        </PrivateRoute>

        <PrivateRoute requiredPerms={["driver", "examiner", "eventM", "HR", "admin", "superadmin"]} path="/events/:id">
          <Event />
        </PrivateRoute>

        <PrivateRoute requiredPerms={["driver", "examiner", "eventM", "HR", "admin", "superadmin"]} path="/users/:id">
          <User />
        </PrivateRoute>

        <PrivateRoute requiredPerms={["driver", "examiner", "eventM", "HR", "admin", "superadmin"]} path="/tracker">
          <Tracker />
        </PrivateRoute>

        <PrivateRoute requiredPerms={["admin", "superadmin"]} exact path="/admin">
          <Admin />
        </PrivateRoute>

        <PrivateRoute requiredPerms={["admin", "superadmin"]} exact path="/admin/applicationform">
          <AdminApplyPage />
        </PrivateRoute>

        <PrivateRoute requiredPerms={["HR", "admin", "superadmin"]} exact path="/admin/users">
          <AdminUsers />
        </PrivateRoute>

        <PrivateRoute requiredPerms={["eventM", "admin", "superadmin"]} exact path="/admin/events">
          <AdminEvents />
        </PrivateRoute>

        <Route>
          <ErrorPage err={404} />
        </Route>
      </Switch>
    </Router>
  );
}

const PrivateRoute = ({ children, requiredPerms, ...rest }) => {
  const isLoggedIn = userUtils.isLoggedIn();
  return (
    <Route
      {...rest}
      render={({ match, location, history }) =>
        isLoggedIn === true ?
          userUtils.checkPerm(requiredPerms) ? (React.cloneElement(children, { match, location, history })) : (
            <ErrorPage err={403} />
          ) : isLoggedIn === "maintenance" ? (<ErrorPage err={503} />) : (
            <Redirect
              to={{
                pathname: "/login",
                state: { from: location }
              }}
            />
          )
      }
    />
  );
}

export default App;
