import cookies from "cookie-reader";
import jwt_decode from "jwt-decode";

class UserUtils {
  async logout() {
    await fetch('http://localhost:3001/auth/logout', { credentials: 'include' });
  }

  isLoggedIn() {
    if (!document.cookie.includes('access_token')) {
      (async () => {
        await this.refreshToken();
      })();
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

  getUser() {
    if (!document.cookie.includes('access_token')) {
      (async () => {
        await this.refreshToken();
      })();
    }
    try {
      console.log(jwt_decode(cookies.getItem('access_token')))
      return jwt_decode(cookies.getItem('access_token'));    
    } catch (err) {
      return false;
    }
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