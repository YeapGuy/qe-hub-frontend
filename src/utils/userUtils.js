import cookies from "cookie-reader";
import jwt_decode from "jwt-decode";

class UserUtils {
  isLoggedIn() {
    if (document.cookie.contains('access_token')) {
      try {
        jwt_decode(cookies.getItem('access_token'));
        return true;
      } catch (err) {
        return false;
      }
    } else {
      return false;
    }
  }

  getUser() {
    return jwt_decode(cookies.getItem('access_token'));
  }

  checkPerm(requiredPerms) {
    // ! requiredPerms means perm OR perm, not perm AND perm
    try {
      const user = this.getUser();
      return requiredPerms.includes(user.permLevel);
    } catch (err) {
      return false;
    }
  }
}

export default new UserUtils();