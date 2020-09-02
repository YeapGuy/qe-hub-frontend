import React from 'react';
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import Home from './pages/Home';
import Jobs from './pages/Jobs';
import Job from './pages/Job';
import Events from './pages/Events';
import Event from './pages/Event';
import Admin from './pages/Admin/Admin'
import AdminUsers from './pages/Admin/Users'
import AdminEvents from './pages/Admin/Events'
import ErrorPage from './pages/ErrorPage';

const App = () => {
  return (
    <Router>
      <Switch>
        <Route exact path="/" component={Home} />
        <Route exact path="/jobs" component={Jobs} />
        <Route path="/jobs/:id" component={Job} />
        <Route exact path="/events" component={Events} />
        <Route path="/events/:id" component={Event} />
        <Route exact path="/admin" component={Admin} />
        <Route exact path="/admin/users" component={AdminUsers} />
        <Route exact path="/admin/events" component={AdminEvents} />
        <Route>
          <ErrorPage err={404}/>
        </Route>
      </Switch>
    </Router>
  );
}

export default App;
