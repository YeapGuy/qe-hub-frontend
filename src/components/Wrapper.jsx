import React from 'react';
import { NavLink, withRouter } from "react-router-dom";
import { Site } from "tabler-react";

import userUtils from '../services/userUtils';

const navBarItems = [
  {
    value: "Home",
    to: "/",
    icon: "home",
    LinkComponent: withRouter(NavLink),
    useExact: true,
  },
  {
    value: "Jobs",
    icon: "box",
    to: "/jobs",
    LinkComponent: withRouter(NavLink),
    useExact: true,
  },
  {
    value: "Events",
    icon: "calendar",
    to: "/events",
    LinkComponent: withRouter(NavLink),
    useExact: true,
  },
  {
    value: "Admin",
    icon: "settings",
    subItems: [
      { value: "Admin Dashboard", icon: "bar-chart-2", to: "/admin", useExact: true, LinkComponent: withRouter(NavLink) },
      { value: "Driver Management", icon: "users", to: "/admin/users", LinkComponent: withRouter(NavLink) },
      { value: "Event Management", icon: "calendar", to: "/admin/events", LinkComponent: withRouter(NavLink) }
    ]
  },
];

class Wrapper extends React.Component {
  /* constructor(props) {
    super(props);
    this.state = {  }
  } */
  render() { 
    return ( 
      <Site.Wrapper
        headerProps={{
          imageURL: "/logo_square.png",
          alt: "Quality Express Logo",
          href: "/",
          accountDropdown: {
            avatarURL: "/avatar.png",
            name: "Milky",
            description: "Pro Driver",
            options: [
              "profile",
              { icon: "settings", value: "Settings", to: "/settings" },
              "divider",
              { icon: "log-out", value: "Log out", onClick: () => userUtils.logout()},
            ],
          },
          notificationsTray: {
            notificationsObjects: [{ avatarURL: "/avatar.png", message: (<>Notifications are still work in progress.</>), time: "Coming soon! 😉" }],
            markAllAsRead: () => console.log("check"),
          },
        }}
        navProps={{
          itemsObjects: navBarItems
        }}
      >
        {this.props.children}
      </Site.Wrapper>
    );
  }
}
 
export default Wrapper;