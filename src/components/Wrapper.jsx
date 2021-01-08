import React from 'react';
import { NavLink, withRouter, useHistory } from "react-router-dom";
import { Site } from "tabler-react";

import userUtils from '../services/userUtils';

const user = userUtils.getUser();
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
    value: "Tracker",
    icon: "truck",
    to: "/tracker",
    LinkComponent: withRouter(NavLink),
    useExact: true,
  },
]

if (user.permLevel === "admin" || user.permLevel === "superadmin") {
  navBarItems.push({
    value: "Admin",
    icon: "settings",
    subItems: [
      { value: "Admin Dashboard", icon: "bar-chart-2", to: "/admin", useExact: true, LinkComponent: withRouter(NavLink) },
      { value: "Driver Management", icon: "users", to: "/admin/users", LinkComponent: withRouter(NavLink) },
      { value: "Event Management", icon: "calendar", to: "/admin/events", LinkComponent: withRouter(NavLink) }
    ]
  })
} else if (user.permLevel === "HR") {
  navBarItems.push({
    value: "Admin",
    icon: "settings",
    subItems: [
      { value: "Driver Management", icon: "users", to: "/admin/users", LinkComponent: withRouter(NavLink) }
    ]
  })
} else if (user.permLevel === "eventM") {
  navBarItems.push({
    value: "Admin",
    icon: "settings",
    subItems: [
      { value: "Event Management", icon: "calendar", to: "/admin/events", LinkComponent: withRouter(NavLink) }
    ]
  })
}

const Wrapper = (props) => {
  const history = useHistory();
  const notificationsList = [{ avatarURL: "/tick_icon.png", message: (<>You're all sorted!</>), time: "You have no notifications.", unread: false }];
  return (
    <Site.Wrapper
      headerProps={{
        imageURL: "/logo_square.png",
        alt: "Quality Express Logo",
        href: "/",
        accountDropdown: {
          avatarURL: user.avatarURL,
          name: user.username,
          description: user.role,
          options: [
            { icon: "user", value: "Profile", onClick: () => { history.push(`/users/${userUtils.getUser().id}`); } },
            /* "divider", */
            { icon: "log-out", value: "Log out", onClick: () => { userUtils.logout(); history.push('/login'); } },
          ],
        },
        notificationsTray: {
          notificationsObjects: notificationsList,
          unread: notificationsList.filter(notification => notification.unread === true).length > 0 ? true : false
        },
      }}
      navProps={{
        itemsObjects: navBarItems
      }}
    >
      {props.children}
    </Site.Wrapper>
  );
}

export default Wrapper;