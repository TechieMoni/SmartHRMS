import {
  ɵɵdefineInjectable
} from "./chunk-MGKAZ666.js";

// src/app/core/toast.service.ts
var ToastService = class _ToastService {
  constructor() {
    this.items = [];
    this.n = 0;
  }
  ok(text) {
    this.push(text, "ok");
  }
  err(text) {
    this.push(text, "err");
  }
  dismiss(id) {
    this.items = this.items.filter((t) => t.id !== id);
  }
  push(text, kind) {
    const id = ++this.n;
    this.items = [...this.items, { id, text, kind }];
    setTimeout(() => this.dismiss(id), kind === "err" ? 6e3 : 4e3);
  }
  static {
    this.\u0275fac = function ToastService_Factory(t) {
      return new (t || _ToastService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ToastService, factory: _ToastService.\u0275fac, providedIn: "root" });
  }
};

export {
  ToastService
};
//# sourceMappingURL=chunk-CP6NNRT3.js.map
