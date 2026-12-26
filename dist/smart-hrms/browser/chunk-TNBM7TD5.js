import {
  Router
} from "./chunk-WUANADL7.js";
import {
  AuthService,
  inject
} from "./chunk-MGKAZ666.js";

// src/app/core/auth.guard.ts
var authGuard = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.isAuthenticated ? true : router.createUrlTree(["/auth"]);
};
var loginGuard = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.isAuthenticated ? router.createUrlTree(["/dashboard"]) : true;
};
var permissionGuard = (key) => () => {
  const auth = inject(AuthService);
  return auth.can(key) ? true : inject(Router).createUrlTree([auth.isAuthenticated ? "/dashboard" : "/auth"]);
};

export {
  authGuard,
  loginGuard,
  permissionGuard
};
//# sourceMappingURL=chunk-TNBM7TD5.js.map
