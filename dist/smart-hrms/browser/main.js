import {
  ThemeService,
  authGuard,
  loginGuard
} from "./chunk-7SVBKVRM.js";
import {
  BrowserModule,
  RouterModule,
  RouterOutlet,
  platformBrowser
} from "./chunk-KPR6GTHU.js";
import {
  APP_INITIALIZER,
  AuthService,
  inject,
  provideHttpClient,
  withInterceptors,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelement
} from "./chunk-DA2YMM3E.js";
import "./chunk-4AQOLD66.js";

// src/app/app-routing.module.ts
var routes = [
  { path: "auth", canActivate: [loginGuard], loadChildren: () => import("./chunk-X5JAEYYZ.js").then((m) => m.LoginModule) },
  { path: "", canActivate: [authGuard], loadChildren: () => import("./chunk-XBWUWE2D.js").then((m) => m.LayoutModule) },
  { path: "**", redirectTo: "" }
];
var AppRoutingModule = class _AppRoutingModule {
  static {
    this.\u0275fac = function AppRoutingModule_Factory(t) {
      return new (t || _AppRoutingModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _AppRoutingModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forRoot(routes), RouterModule] });
  }
};

// src/app/app.component.ts
var AppComponent = class _AppComponent {
  constructor() {
    this.theme = inject(ThemeService);
  }
  static {
    this.\u0275fac = function AppComponent_Factory(t) {
      return new (t || _AppComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], decls: 1, vars: 0, template: function AppComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "router-outlet");
      }
    }, dependencies: [RouterOutlet], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent", filePath: "src\\app\\app.component.ts", lineNumber: 4 });
})();

// src/app/core/auth.interceptor.ts
var authInterceptor = (request, next) => {
  const session = localStorage.getItem("smart_hrms_session");
  if (!session)
    return next(request);
  try {
    const token = JSON.parse(session).token;
    return next(request.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
  } catch {
    return next(request);
  }
};

// src/app/app.module.ts
var AppModule = class _AppModule {
  static {
    this.\u0275fac = function AppModule_Factory(t) {
      return new (t || _AppModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _AppModule, bootstrap: [AppComponent] });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ providers: [
      provideHttpClient(withInterceptors([authInterceptor])),
      { provide: APP_INITIALIZER, multi: true, useFactory: (auth) => () => auth.restore(), deps: [AuthService] }
    ], imports: [BrowserModule, AppRoutingModule] });
  }
};

// src/main.ts
platformBrowser().bootstrapModule(AppModule).catch((err) => console.error(err));
//# sourceMappingURL=main.js.map
