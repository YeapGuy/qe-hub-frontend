import cookies from "cookie-reader";
import jwt_decode from "jwt-decode";

class UserUtils {
  async logout() {
    await fetch('http://localhost:3001/auth/logout', { credentials: 'include' });
  }

  async isLoggedIn() {
    if (!document.cookie.includes('access_token')) {
      await this.refreshToken();
    }
    if (document.cookie.includes('access_token')) {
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

  async refreshToken() {
    await fetch('http://localhost:3001/auth/refresh-token', { credentials: 'include' });
  }

  async getUser() {
    if (!document.cookie.includes('access_token')) {
      await this.refreshToken();
    }
    return jwt_decode(cookies.getItem('access_token'));
  }

  async checkPerm(requiredPerms) {
    console.log(requiredPerms);
    // ! requiredPerms means perm OR perm, not perm AND perm
    try {
      const user = await this.getUser();
      return requiredPerms.includes(user.permLevel);
    } catch (err) {
      return false;
    }
  }
}

export default new UserUtils();