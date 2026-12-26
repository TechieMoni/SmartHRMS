import {
  ToastService
} from "./chunk-CP6NNRT3.js";
import {
  DefaultValueAccessor,
  FormsModule,
  MaxLengthValidator,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-FS3PD3K5.js";
import {
  RouterModule
} from "./chunk-WUANADL7.js";
import {
  AuthService,
  CommonModule,
  NgClass,
  NgForOf,
  NgIf,
  WorkplaceApi,
  inject,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-MGKAZ666.js";
import {
  __async
} from "./chunk-67KAOBVB.js";

// src/app/announcements/announcements.component.ts
var _c0 = () => ["All", "Announcement", "Kudos"];
function AnnouncementsComponent_button_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 11);
    \u0275\u0275listener("click", function AnnouncementsComponent_button_10_Template_button_click_0_listener() {
      const f_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.filter = f_r2);
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r2.filter === f_r2 ? "bg-brand text-white" : "text-ink/45");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(f_r2);
  }
}
function AnnouncementsComponent_form_11_div_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 25);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.error);
  }
}
function AnnouncementsComponent_form_11_div_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 26);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.success);
  }
}
function AnnouncementsComponent_form_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 12);
    \u0275\u0275listener("ngSubmit", function AnnouncementsComponent_form_11_Template_form_ngSubmit_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.post());
    });
    \u0275\u0275elementStart(1, "div", 13)(2, "span", 14);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 15)(5, "p", 16);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 17);
    \u0275\u0275text(8, "Share with everyone");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "textarea", 18);
    \u0275\u0275twoWayListener("ngModelChange", function AnnouncementsComponent_form_11_Template_textarea_ngModelChange_9_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.draft, $event) || (ctx_r2.draft = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, AnnouncementsComponent_form_11_div_10_Template, 2, 1, "div", 19)(11, AnnouncementsComponent_form_11_div_11_Template, 2, 1, "div", 20);
    \u0275\u0275elementStart(12, "div", 21)(13, "select", 22);
    \u0275\u0275twoWayListener("ngModelChange", function AnnouncementsComponent_form_11_Template_select_ngModelChange_13_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.kind, $event) || (ctx_r2.kind = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(14, "option");
    \u0275\u0275text(15, "Announcement");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "option");
    \u0275\u0275text(17, "Kudos");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "span", 23);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "button", 24);
    \u0275\u0275text(21, "Post");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.auth.currentUser == null ? null : ctx_r2.auth.currentUser.initials);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.auth.currentUser == null ? null : ctx_r2.auth.currentUser.name);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.draft);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.error);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.success);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.kind);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1("", ctx_r2.draft.length, "/500");
  }
}
function AnnouncementsComponent_article_13_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 42);
    \u0275\u0275text(1, "Pinned");
    \u0275\u0275elementEnd();
  }
}
function AnnouncementsComponent_article_13_button_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 43);
    \u0275\u0275listener("click", function AnnouncementsComponent_article_13_button_13_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r6);
      const p_r7 = \u0275\u0275nextContext().$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.togglePin(p_r7));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 40);
    \u0275\u0275element(2, "path", 44);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const p_r7 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275attribute("aria-label", p_r7.pinned ? "Unpin post" : "Pin post");
  }
}
function AnnouncementsComponent_article_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 27)(1, "div", 13)(2, "span", 28);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 15)(5, "div", 29)(6, "p", 16);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 30);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275template(10, AnnouncementsComponent_article_13_span_10_Template, 2, 0, "span", 31);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "p", 32);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(13, AnnouncementsComponent_article_13_button_13_Template, 3, 1, "button", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "p", 34);
    \u0275\u0275text(15);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "div", 35)(17, "button", 36);
    \u0275\u0275listener("click", function AnnouncementsComponent_article_13_Template_button_click_17_listener() {
      const p_r7 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.like(p_r7));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(18, "svg", 37);
    \u0275\u0275element(19, "path", 38);
    \u0275\u0275elementEnd();
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(21, "button", 39);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(22, "svg", 40);
    \u0275\u0275element(23, "path", 41);
    \u0275\u0275elementEnd();
    \u0275\u0275text(24, "Comment ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const p_r7 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", p_r7.kind === "Kudos" ? "bg-sun text-ink" : "bg-brand");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r7.by[0]);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(p_r7.by);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", p_r7.kind === "Kudos" ? "bg-sun/45 text-ink" : "bg-brand-soft text-brand");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(p_r7.kind);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", p_r7.pinned);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r7.time);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r2.auth.can("announcements.publish"));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(p_r7.text);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", p_r7.liked ? "bg-rose/10 text-rose" : "text-ink/45 hover:bg-ink/5");
    \u0275\u0275advance();
    \u0275\u0275classProp("fill-current", p_r7.liked);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", p_r7.likes, " ");
  }
}
function AnnouncementsComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 45)(1, "div")(2, "span", 46);
    \u0275\u0275text(3, "\u25CF");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 47);
    \u0275\u0275text(5, "No posts found");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 48);
    \u0275\u0275text(7, "Try a different feed filter.");
    \u0275\u0275elementEnd()()();
  }
}
var AnnouncementsComponent = class _AnnouncementsComponent {
  get posts() {
    return this.api.posts;
  }
  constructor() {
    this.auth = inject(AuthService);
    this.api = inject(WorkplaceApi);
    this.toast = inject(ToastService);
    this.draft = "";
    this.kind = "Announcement";
    this.error = "";
    this.success = "";
    this.filter = "All";
    void this.api.loadPosts();
  }
  get filteredPosts() {
    return this.posts.filter((p) => this.filter === "All" || p.kind === this.filter);
  }
  post() {
    return __async(this, null, function* () {
      this.error = this.success = "";
      const t = this.draft.trim();
      if (!this.auth.can("announcements.publish")) {
        this.error = "Your role cannot post announcements.";
        return;
      }
      if (t.length < 5) {
        this.error = t ? "Post should contain at least 5 characters." : "Write a message before posting.";
        this.toast.err(this.error);
        return;
      }
      try {
        yield this.api.publish(this.kind, t);
        this.draft = "";
        this.success = "Your update was posted successfully.";
        this.toast.ok(this.success);
      } catch (e) {
        this.error = e.message;
        this.toast.err(e.message);
      }
    });
  }
  like(post) {
    return __async(this, null, function* () {
      yield this.api.like(post.id);
    });
  }
  togglePin(post) {
    return __async(this, null, function* () {
      if (this.auth.can("announcements.publish"))
        yield this.api.pin(post.id);
    });
  }
  static {
    this.\u0275fac = function AnnouncementsComponent_Factory(t) {
      return new (t || _AnnouncementsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AnnouncementsComponent, selectors: [["app-announcements"]], decls: 15, vars: 5, consts: [[1, "mx-auto", "space-y-5"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-end", "sm:justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.18em]", "text-brand"], [1, "mt-1", "font-display", "text-3xl", "font-extrabold"], [1, "mt-1", "text-sm", "text-ink/50"], [1, "flex", "w-fit", "gap-1", "rounded-xl", "bg-white", "p-1", "text-xs", "font-bold", "shadow-sm", "ring-1", "ring-ink/5"], ["class", "rounded-lg px-3 py-2 transition", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["class", "rounded-[28px] border border-ink/10 bg-white p-5 shadow-[0_16px_40px_rgba(23,19,46,.05)] sm:p-6", 3, "ngSubmit", 4, "ngIf"], [1, "space-y-3"], ["class", "group rounded-[24px] border border-ink/10 bg-white p-5 shadow-[0_10px_30px_rgba(23,19,46,.04)] transition hover:-translate-y-0.5 hover:shadow-lg", 4, "ngFor", "ngForOf"], ["class", "grid min-h-64 place-items-center rounded-[24px] border border-dashed border-ink/10 bg-white text-center", 4, "ngIf"], [1, "rounded-lg", "px-3", "py-2", "transition", 3, "click", "ngClass"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "sm:p-6", 3, "ngSubmit"], [1, "flex", "items-start", "gap-3"], [1, "grid", "h-11", "w-11", "shrink-0", "place-items-center", "rounded-2xl", "bg-brand", "text-sm", "font-extrabold", "text-white"], [1, "min-w-0", "flex-1"], [1, "font-extrabold"], [1, "text-xs", "text-ink/45"], ["rows", "3", "name", "draft", "maxlength", "500", "placeholder", "Share an announcement or give someone kudos...", 1, "input", "mt-4", "resize-none", "border-transparent", "bg-paper", "px-4", "py-3", 3, "ngModelChange", "ngModel"], ["class", "mt-2 rounded-xl bg-rose/10 px-3 py-2 text-xs font-bold text-rose", 4, "ngIf"], ["class", "mt-2 rounded-xl bg-mint/20 px-3 py-2 text-xs font-bold text-ink", 4, "ngIf"], [1, "mt-3", "flex", "items-center", "gap-2"], ["name", "kind", 1, "input", "!w-auto", 3, "ngModelChange", "ngModel"], [1, "ml-auto", "text-[10px]", "font-bold", "text-ink/35"], ["type", "submit", 1, "btn-brand", "!px-5"], [1, "mt-2", "rounded-xl", "bg-rose/10", "px-3", "py-2", "text-xs", "font-bold", "text-rose"], [1, "mt-2", "rounded-xl", "bg-mint/20", "px-3", "py-2", "text-xs", "font-bold", "text-ink"], [1, "group", "rounded-[24px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_10px_30px_rgba(23,19,46,.04)]", "transition", "hover:-translate-y-0.5", "hover:shadow-lg"], [1, "grid", "h-11", "w-11", "shrink-0", "place-items-center", "rounded-2xl", "text-sm", "font-extrabold", "text-white", 3, "ngClass"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "rounded-full", "px-2.5", "py-1", "text-[10px]", "font-extrabold", 3, "ngClass"], ["class", "rounded-full bg-mint/20 px-2 py-1 text-[10px] font-extrabold text-ink", 4, "ngIf"], [1, "mt-0.5", "text-xs", "text-ink/45"], ["class", "grid h-9 w-9 place-items-center rounded-xl text-ink/35 opacity-0 transition hover:bg-brand-soft hover:text-brand group-hover:opacity-100", 3, "click", 4, "ngIf"], [1, "mt-4", "text-sm", "leading-7", "text-ink/75"], [1, "mt-4", "flex", "items-center", "border-t", "border-ink/5", "pt-3"], [1, "flex", "items-center", "gap-2", "rounded-xl", "px-3", "py-2", "text-sm", "font-extrabold", "transition", 3, "click", "ngClass"], ["fill", "none", "stroke", "currentColor", "stroke-width", "2", "viewBox", "0 0 24 24", 1, "h-4", "w-4"], ["d", "M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 00-7.8 7.8L12 21l8.9-8.6a5.5 5.5 0 00-.1-7.8z"], [1, "ml-2", "flex", "items-center", "gap-2", "rounded-xl", "px-3", "py-2", "text-sm", "font-extrabold", "text-ink/45", "transition", "hover:bg-ink/5"], ["fill", "none", "stroke", "currentColor", "stroke-width", "1.9", "viewBox", "0 0 24 24", 1, "h-4", "w-4"], ["d", "M21 15a3 3 0 01-3 3H8l-5 3V6a3 3 0 013-3h12a3 3 0 013 3v9z"], [1, "rounded-full", "bg-mint/20", "px-2", "py-1", "text-[10px]", "font-extrabold", "text-ink"], [1, "grid", "h-9", "w-9", "place-items-center", "rounded-xl", "text-ink/35", "opacity-0", "transition", "hover:bg-brand-soft", "hover:text-brand", "group-hover:opacity-100", 3, "click"], ["d", "M14 4l6 6-3 1-4 4-1 5-9-9 5-1 4-4 2-2z"], [1, "grid", "min-h-64", "place-items-center", "rounded-[24px]", "border", "border-dashed", "border-ink/10", "bg-white", "text-center"], [1, "mx-auto", "grid", "h-12", "w-12", "place-items-center", "rounded-2xl", "bg-brand-soft", "text-brand"], [1, "mt-3", "text-sm", "font-extrabold"], [1, "mt-1", "text-xs", "text-ink/45"]], template: function AnnouncementsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "p", 2);
        \u0275\u0275text(4, "Company feed");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1", 3);
        \u0275\u0275text(6, "Announcements");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 4);
        \u0275\u0275text(8, "Updates, celebrations and kudos from across the workplace.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "div", 5);
        \u0275\u0275template(10, AnnouncementsComponent_button_10_Template, 2, 2, "button", 6);
        \u0275\u0275elementEnd()();
        \u0275\u0275template(11, AnnouncementsComponent_form_11_Template, 22, 7, "form", 7);
        \u0275\u0275elementStart(12, "div", 8);
        \u0275\u0275template(13, AnnouncementsComponent_article_13_Template, 25, 13, "article", 9)(14, AnnouncementsComponent_div_14_Template, 8, 0, "div", 10);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(10);
        \u0275\u0275property("ngForOf", \u0275\u0275pureFunction0(4, _c0));
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.auth.can("announcements.publish"));
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.filteredPosts);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.filteredPosts.length);
      }
    }, dependencies: [NgClass, NgForOf, NgIf, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MaxLengthValidator, NgModel, NgForm], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AnnouncementsComponent, { className: "AnnouncementsComponent", filePath: "src\\app\\announcements\\announcements.component.ts", lineNumber: 7 });
})();

// src/app/announcements/announcements-routing.module.ts
var routes = [{ path: "", component: AnnouncementsComponent }];
var AnnouncementsRoutingModule = class _AnnouncementsRoutingModule {
  static {
    this.\u0275fac = function AnnouncementsRoutingModule_Factory(t) {
      return new (t || _AnnouncementsRoutingModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _AnnouncementsRoutingModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
  }
};

// src/app/announcements/announcements.module.ts
var AnnouncementsModule = class _AnnouncementsModule {
  static {
    this.\u0275fac = function AnnouncementsModule_Factory(t) {
      return new (t || _AnnouncementsModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _AnnouncementsModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [CommonModule, FormsModule, AnnouncementsRoutingModule] });
  }
};
export {
  AnnouncementsModule
};
//# sourceMappingURL=chunk-6UDGACY6.js.map
