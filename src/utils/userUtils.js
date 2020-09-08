import cookies from "cookie-reader";
import jwt_decode from "jwt-decode";

class UserUtils {
  getUser() {
    return jwt_decode(cookies.getItem('access_token'));
  }

  checkPerm(requiredPerms) {
    // ! requiredPerms means perm OR perm, not perm AND perm
    const user = this.getUser();
    return requiredPerms.includes(user.permLevel);
  }
}

export default new UserUtils();