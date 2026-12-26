import {
  ToastService
} from "./chunk-CP6NNRT3.js";
import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgModel,
  NgSelectOption,
  SelectControlValueAccessor,
  ɵNgSelectMultipleOption
} from "./chunk-FS3PD3K5.js";
import {
  DomSanitizer,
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
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeResourceUrl,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-MGKAZ666.js";
import {
  __async
} from "./chunk-67KAOBVB.js";

// src/app/documents/documents.component.ts
function DocumentsComponent_option_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const folderName_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(folderName_r1);
  }
}
function DocumentsComponent_div_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 43);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.uploadError);
  }
}
function DocumentsComponent_div_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 44);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.uploadSuccess);
  }
}
function DocumentsComponent_button_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 45);
    \u0275\u0275listener("click", function DocumentsComponent_button_44_Template_button_click_0_listener() {
      const f_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.folder = f_r4);
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r1.folder === f_r4 ? "border-brand bg-brand text-white" : "border-ink/10 bg-paper text-ink/55");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(f_r4);
  }
}
function DocumentsComponent_div_65_article_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 48)(1, "div", 49)(2, "span", 50);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 51);
    \u0275\u0275listener("click", function DocumentsComponent_div_65_article_1_Template_button_click_4_listener() {
      const f_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.toggleStar(f_r6));
    });
    \u0275\u0275text(5, "\u2605");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "p", 52);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "p", 53);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 54);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "div", 55)(13, "button", 56);
    \u0275\u0275listener("click", function DocumentsComponent_div_65_article_1_Template_button_click_13_listener() {
      const f_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.open(f_r6));
    });
    \u0275\u0275text(14, "Preview");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "button", 57);
    \u0275\u0275listener("click", function DocumentsComponent_div_65_article_1_Template_button_click_15_listener() {
      const f_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.download(f_r6));
    });
    \u0275\u0275text(16, "\u2193");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const f_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.extensionTone(f_r6.type));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(f_r6.type);
    \u0275\u0275advance();
    \u0275\u0275classProp("text-sun", f_r6.starred);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(f_r6.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", f_r6.folder, " \xB7 ", f_r6.size, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Updated ", f_r6.date, "");
  }
}
function DocumentsComponent_div_65_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 46);
    \u0275\u0275template(1, DocumentsComponent_div_65_article_1_Template, 17, 8, "article", 47);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r1.list);
  }
}
function DocumentsComponent_div_66_div_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 61)(1, "div", 62)(2, "span", 63);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "div", 64)(5, "p", 65);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 66);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "span", 67);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "span", 67);
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "div", 68)(14, "button", 69);
    \u0275\u0275listener("click", function DocumentsComponent_div_66_div_10_Template_button_click_14_listener() {
      const f_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.open(f_r8));
    });
    \u0275\u0275text(15, "\u25C9");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "button", 70);
    \u0275\u0275listener("click", function DocumentsComponent_div_66_div_10_Template_button_click_16_listener() {
      const f_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.download(f_r8));
    });
    \u0275\u0275text(17, "\u2193");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const f_r8 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r1.extensionTone(f_r8.type));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(f_r8.type);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(f_r8.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r8.date);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r8.folder);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r8.size);
  }
}
function DocumentsComponent_div_66_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 58)(1, "div", 59)(2, "span");
    \u0275\u0275text(3, "Name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5, "Folder");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span");
    \u0275\u0275text(7, "Size");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span");
    \u0275\u0275text(9, "Action");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(10, DocumentsComponent_div_66_div_10_Template, 18, 6, "div", 60);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(10);
    \u0275\u0275property("ngForOf", ctx_r1.list);
  }
}
function DocumentsComponent_div_67_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 71)(1, "div")(2, "span", 72);
    \u0275\u0275text(3, "DOC");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 73);
    \u0275\u0275text(5, "No documents found");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 74);
    \u0275\u0275text(7, "Try another folder or search term.");
    \u0275\u0275elementEnd()()();
  }
}
function DocumentsComponent_div_68_p_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 90);
    \u0275\u0275text(1, "Loading preview...");
    \u0275\u0275elementEnd();
  }
}
function DocumentsComponent_div_68_img_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 91);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r1.previewSrc, \u0275\u0275sanitizeUrl);
  }
}
function DocumentsComponent_div_68_iframe_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "iframe", 92);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r1.previewSrc, \u0275\u0275sanitizeResourceUrl);
  }
}
function DocumentsComponent_div_68_pre_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "pre", 93);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.previewText);
  }
}
function DocumentsComponent_div_68_div_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 94);
    \u0275\u0275text(1, "No preview is available for this file type. Use Download to open it.");
    \u0275\u0275elementEnd();
  }
}
function DocumentsComponent_div_68_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 75);
    \u0275\u0275listener("click", function DocumentsComponent_div_68_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closePreview());
    });
    \u0275\u0275elementStart(1, "section", 76);
    \u0275\u0275listener("click", function DocumentsComponent_div_68_Template_section_click_1_listener($event) {
      \u0275\u0275restoreView(_r9);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "header", 77)(3, "div", 64)(4, "p", 78);
    \u0275\u0275text(5, "Document preview");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "h2", 79);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 80);
    \u0275\u0275listener("click", function DocumentsComponent_div_68_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closePreview());
    });
    \u0275\u0275text(9, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 81);
    \u0275\u0275template(11, DocumentsComponent_div_68_p_11_Template, 2, 0, "p", 82)(12, DocumentsComponent_div_68_img_12_Template, 1, 1, "img", 83)(13, DocumentsComponent_div_68_iframe_13_Template, 1, 1, "iframe", 84)(14, DocumentsComponent_div_68_pre_14_Template, 2, 1, "pre", 85)(15, DocumentsComponent_div_68_div_15_Template, 2, 0, "div", 86);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "footer", 87)(17, "button", 88);
    \u0275\u0275listener("click", function DocumentsComponent_div_68_Template_button_click_17_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.deleteFile(ctx_r1.selectedFile));
    });
    \u0275\u0275text(18, "Delete");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "button", 89);
    \u0275\u0275listener("click", function DocumentsComponent_div_68_Template_button_click_19_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.download(ctx_r1.selectedFile));
    });
    \u0275\u0275text(20, "Download");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(ctx_r1.selectedFile.name);
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", ctx_r1.previewBusy);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.previewKind === "image");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.previewKind === "pdf");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.previewKind === "text");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r1.previewKind === "none" && !ctx_r1.previewBusy);
  }
}
var DocumentsComponent = class _DocumentsComponent {
  get files() {
    return this.api.docs;
  }
  constructor() {
    this.api = inject(WorkplaceApi);
    this.auth = inject(AuthService);
    this.toast = inject(ToastService);
    this.san = inject(DomSanitizer);
    this.folder = "All";
    this.folders = ["All", "Personal", "Company policies", "Contracts"];
    this.search = "";
    this.sort = "Newest";
    this.view = "grid";
    this.selectedFolder = "Personal";
    this.selectedFile = null;
    this.previewOpen = false;
    this.uploadError = "";
    this.uploadSuccess = "";
    this.previewKind = "none";
    this.previewText = "";
    this.previewBusy = false;
    this.url = "";
    void this.api.loadDocs();
  }
  get list() {
    const term = this.search.trim().toLowerCase();
    return this.files.filter((f) => (this.folder === "All" || f.folder === this.folder) && (!term || (f.name + f.folder + f.type).toLowerCase().includes(term))).sort((a, b) => this.sort === "Name" ? a.name.localeCompare(b.name) : this.sort === "Largest" ? b.bytes - a.bytes : this.sort === "Oldest" ? a.date.localeCompare(b.date) : b.date.localeCompare(a.date));
  }
  get totalSize() {
    const b = this.files.reduce((n, f) => n + f.bytes, 0);
    return b >= 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.round(b / 1024)} KB`;
  }
  upload(event) {
    return __async(this, null, function* () {
      this.uploadError = this.uploadSuccess = "";
      const input = event.target, file = input.files?.[0];
      if (!file)
        return;
      const folder = this.folder === "All" ? this.selectedFolder : this.folder;
      const fail = (m) => {
        this.uploadError = m;
        this.toast.err(m);
        input.value = "";
      };
      if (this.auth.isSuper)
        return fail("Super Admin has no company documents. Switch to an employee account.");
      if (file.size > 25 * 1048576)
        return fail("The file exceeds the 25 MB upload limit.");
      if (file.size === 0)
        return fail("The file is empty.");
      if (folder === "Company policies" && !this.auth.can("employees.manage"))
        return fail("Only HR and admins can add company policies.");
      try {
        yield this.api.upload(file, folder);
        this.uploadSuccess = `${file.name} uploaded successfully.`;
        this.toast.ok(this.uploadSuccess);
      } catch (e) {
        return fail(e.message);
      }
      input.value = "";
    });
  }
  open(file) {
    return __async(this, null, function* () {
      this.selectedFile = file;
      this.previewOpen = true;
      this.previewBusy = true;
      this.previewKind = "none";
      this.previewText = "";
      if (this.url)
        URL.revokeObjectURL(this.url);
      try {
        const blob = yield this.api.blob(file.id, true);
        const ext = file.type.toLowerCase();
        if (file.mime.startsWith("image/"))
          this.previewKind = "image";
        else if (file.mime === "application/pdf" || ext === "pdf")
          this.previewKind = "pdf";
        else if (file.mime.startsWith("text/") || ["txt", "csv", "json", "md", "log"].includes(ext)) {
          this.previewKind = "text";
          this.previewText = yield blob.slice(0, 2e5).text();
        }
        if (this.previewKind === "image" || this.previewKind === "pdf") {
          this.url = URL.createObjectURL(blob.type ? blob : new Blob([blob], { type: file.mime }));
          this.previewSrc = this.san.bypassSecurityTrustResourceUrl(this.url);
        }
      } catch {
        this.previewKind = "none";
      }
      this.previewBusy = false;
    });
  }
  closePreview() {
    this.previewOpen = false;
    this.selectedFile = null;
    if (this.url) {
      URL.revokeObjectURL(this.url);
      this.url = "";
    }
  }
  toggleStar(f) {
    return __async(this, null, function* () {
      yield this.api.star(f.id);
    });
  }
  download(f) {
    return __async(this, null, function* () {
      try {
        const blob = yield this.api.blob(f.id);
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = f.name;
        a.click();
        URL.revokeObjectURL(a.href);
      } catch {
        this.toast.err("This file could not be downloaded.");
      }
    });
  }
  deleteFile(f) {
    return __async(this, null, function* () {
      if (!(f.ownerId === this.auth.currentUser?.id && f.folder !== "Company policies" || this.auth.can("employees.manage"))) {
        this.toast.err("You cannot delete this file.");
        return;
      }
      if (!window.confirm(`Delete ${f.name}?`))
        return;
      yield this.api.remove(f.id);
      this.toast.ok("File deleted.");
      this.closePreview();
    });
  }
  extensionTone(t) {
    return t === "PDF" ? "bg-rose/15 text-rose" : ["JPG", "JPEG", "PNG"].includes(t) ? "bg-mint/20 text-ink" : ["DOC", "DOCX"].includes(t) ? "bg-brand-soft text-brand" : "bg-sun/30 text-ink";
  }
  static {
    this.\u0275fac = function DocumentsComponent_Factory(t) {
      return new (t || _DocumentsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DocumentsComponent, selectors: [["app-documents"]], decls: 69, vars: 17, consts: [[1, "mx-auto", "space-y-5"], [1, "flex", "flex-col", "gap-4", "sm:flex-row", "sm:items-end", "sm:justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.18em]", "text-brand"], [1, "mt-1", "font-display", "text-3xl", "font-extrabold"], [1, "mt-1", "text-sm", "text-ink/50"], [1, "flex", "items-center", "gap-2"], ["name", "selectedFolder", 1, "input", "!w-auto", 3, "ngModelChange", "ngModel"], [4, "ngFor", "ngForOf"], [1, "btn-brand", "cursor-pointer"], ["fill", "none", "stroke", "currentColor", "stroke-width", "2", "viewBox", "0 0 24 24", 1, "h-4", "w-4"], ["d", "M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"], ["type", "file", 1, "hidden", 3, "change"], ["class", "rounded-2xl bg-rose/10 px-4 py-3 text-sm font-bold text-rose", "role", "alert", 4, "ngIf"], ["class", "rounded-2xl bg-mint/20 px-4 py-3 text-sm font-bold text-ink", "role", "status", 4, "ngIf"], [1, "grid", "grid-cols-2", "gap-3", "lg:grid-cols-4"], [1, "relative", "overflow-hidden", "rounded-[24px]", "bg-ink", "p-4", "text-white", "sm:p-5"], [1, "absolute", "-right-6", "-top-6", "h-20", "w-20", "rounded-full", "bg-brand/50", "blur-xl"], [1, "relative", "text-xs", "font-bold", "text-white/55"], [1, "relative", "mt-2", "font-display", "text-3xl", "font-extrabold"], [1, "rounded-[24px]", "border", "border-ink/10", "bg-white", "p-4", "sm:p-5"], [1, "text-xs", "font-bold", "text-ink/50"], [1, "mt-2", "font-display", "text-2xl", "font-extrabold"], [1, "rounded-[24px]", "border", "border-ink/10", "bg-mint/20", "p-4", "sm:p-5"], [1, "rounded-[24px]", "border", "border-ink/10", "bg-brand-soft", "p-4", "sm:p-5"], [1, "text-xs", "font-bold", "text-brand/60"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-4", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "sm:p-5"], [1, "flex", "flex-col", "gap-3", "lg:flex-row", "lg:items-center", "lg:justify-between"], [1, "flex", "gap-2", "overflow-x-auto", "pb-1"], ["class", "whitespace-nowrap rounded-full border px-4 py-2 text-xs font-bold transition", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "relative"], ["fill", "none", "stroke", "currentColor", "stroke-width", "2", "viewBox", "0 0 24 24", 1, "absolute", "left-3", "top-1/2", "h-4", "w-4", "-translate-y-1/2", "text-ink/35"], ["cx", "11", "cy", "11", "r", "7"], ["d", "M20 20l-4-4"], ["name", "search", "placeholder", "Search documents", 1, "input", "min-w-52", "py-2", "pl-9", 3, "ngModelChange", "ngModel"], ["name", "sort", 1, "input", "!w-auto", "py-2", 3, "ngModelChange", "ngModel"], [1, "flex", "rounded-xl", "bg-paper", "p-1"], ["aria-label", "Grid view", 1, "grid", "h-9", "w-9", "place-items-center", "rounded-lg", 3, "click", "ngClass"], ["aria-label", "List view", 1, "grid", "h-9", "w-9", "place-items-center", "rounded-lg", 3, "click", "ngClass"], ["class", "mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3", 4, "ngIf"], ["class", "mt-5 overflow-hidden rounded-2xl border border-ink/10", 4, "ngIf"], ["class", "grid min-h-64 place-items-center text-center", 4, "ngIf"], ["class", "fixed inset-0 z-50 grid place-items-center bg-ink/60 p-4 backdrop-blur-md", 3, "click", 4, "ngIf"], ["role", "alert", 1, "rounded-2xl", "bg-rose/10", "px-4", "py-3", "text-sm", "font-bold", "text-rose"], ["role", "status", 1, "rounded-2xl", "bg-mint/20", "px-4", "py-3", "text-sm", "font-bold", "text-ink"], [1, "whitespace-nowrap", "rounded-full", "border", "px-4", "py-2", "text-xs", "font-bold", "transition", 3, "click", "ngClass"], [1, "mt-5", "grid", "gap-3", "sm:grid-cols-2", "lg:grid-cols-3"], ["class", "group rounded-[24px] border border-ink/10 bg-white p-4 transition hover:-translate-y-1 hover:border-brand/20 hover:shadow-lg", 4, "ngFor", "ngForOf"], [1, "group", "rounded-[24px]", "border", "border-ink/10", "bg-white", "p-4", "transition", "hover:-translate-y-1", "hover:border-brand/20", "hover:shadow-lg"], [1, "flex", "items-start", "justify-between"], [1, "grid", "h-12", "w-12", "place-items-center", "rounded-2xl", "text-xs", "font-extrabold", 3, "ngClass"], ["aria-label", "Star document", 1, "grid", "h-9", "w-9", "place-items-center", "rounded-xl", "text-ink/30", "transition", "hover:bg-sun/20", "hover:text-sun", 3, "click"], [1, "mt-4", "truncate", "font-extrabold"], [1, "mt-1", "text-xs", "text-ink/50"], [1, "mt-0.5", "text-[11px]", "text-ink/35"], [1, "mt-4", "flex", "gap-2"], [1, "btn-ghost", "flex-1", "!py-2", 3, "click"], ["aria-label", "Download document", 1, "grid", "h-9", "w-9", "place-items-center", "rounded-xl", "bg-brand-soft", "text-brand", 3, "click"], [1, "mt-5", "overflow-hidden", "rounded-2xl", "border", "border-ink/10"], [1, "grid", "grid-cols-[1fr_150px_100px_90px]", "gap-3", "border-b", "border-ink/10", "bg-paper", "px-4", "py-3", "text-[11px]", "font-extrabold", "uppercase", "tracking-wider", "text-ink/40"], ["class", "grid grid-cols-[1fr_150px_100px_90px] items-center gap-3 border-b border-ink/5 px-4 py-3 last:border-0", 4, "ngFor", "ngForOf"], [1, "grid", "grid-cols-[1fr_150px_100px_90px]", "items-center", "gap-3", "border-b", "border-ink/5", "px-4", "py-3", "last:border-0"], [1, "flex", "min-w-0", "items-center", "gap-3"], [1, "grid", "h-10", "w-10", "shrink-0", "place-items-center", "rounded-xl", "text-[10px]", "font-extrabold", 3, "ngClass"], [1, "min-w-0"], [1, "truncate", "text-sm", "font-extrabold"], [1, "text-xs", "text-ink/40"], [1, "text-xs", "text-ink/55"], [1, "flex", "gap-1"], ["aria-label", "Preview", 1, "grid", "h-8", "w-8", "place-items-center", "rounded-lg", "bg-paper", "text-brand", 3, "click"], ["aria-label", "Download", 1, "grid", "h-8", "w-8", "place-items-center", "rounded-lg", "bg-paper", "text-ink/55", 3, "click"], [1, "grid", "min-h-64", "place-items-center", "text-center"], [1, "mx-auto", "grid", "h-12", "w-12", "place-items-center", "rounded-2xl", "bg-brand-soft", "text-brand"], [1, "mt-3", "text-sm", "font-extrabold"], [1, "mt-1", "text-xs", "text-ink/45"], [1, "fixed", "inset-0", "z-50", "grid", "place-items-center", "bg-ink/60", "p-4", "backdrop-blur-md", 3, "click"], [1, "w-full", "max-w-2xl", "overflow-hidden", "rounded-[28px]", "bg-white", "shadow-2xl", 3, "click"], [1, "flex", "items-center", "justify-between", "border-b", "border-ink/10", "px-5", "py-4"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.16em]", "text-brand"], [1, "mt-1", "truncate", "font-display", "text-xl", "font-extrabold"], ["aria-label", "Close", 1, "grid", "h-9", "w-9", "place-items-center", "rounded-xl", "bg-ink/5", "text-xl", 3, "click"], [1, "min-h-72", "bg-paper", "p-4"], ["class", "py-16 text-center text-sm text-ink/60", 4, "ngIf"], ["class", "mx-auto max-h-[60vh] rounded-xl", "alt", "Preview of the selected file", 3, "src", 4, "ngIf"], ["class", "h-[60vh] w-full rounded-xl bg-white", "title", "PDF preview", 3, "src", 4, "ngIf"], ["class", "max-h-[60vh] overflow-auto whitespace-pre-wrap rounded-xl bg-white p-4 text-xs", 4, "ngIf"], ["class", "grid min-h-60 place-items-center rounded-2xl border border-ink/10 bg-white p-6 text-center text-sm text-ink/60", 4, "ngIf"], [1, "flex", "gap-2", "px-5", "py-4"], [1, "btn-ghost", "text-rose", 3, "click"], [1, "btn-brand", "ml-auto", 3, "click"], [1, "py-16", "text-center", "text-sm", "text-ink/60"], ["alt", "Preview of the selected file", 1, "mx-auto", "max-h-[60vh]", "rounded-xl", 3, "src"], ["title", "PDF preview", 1, "h-[60vh]", "w-full", "rounded-xl", "bg-white", 3, "src"], [1, "max-h-[60vh]", "overflow-auto", "whitespace-pre-wrap", "rounded-xl", "bg-white", "p-4", "text-xs"], [1, "grid", "min-h-60", "place-items-center", "rounded-2xl", "border", "border-ink/10", "bg-white", "p-6", "text-center", "text-sm", "text-ink/60"]], template: function DocumentsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "p", 2);
        \u0275\u0275text(4, "File workspace");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1", 3);
        \u0275\u0275text(6, "Documents");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 4);
        \u0275\u0275text(8, "Find, preview and manage company files.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "div", 5)(10, "select", 6);
        \u0275\u0275twoWayListener("ngModelChange", function DocumentsComponent_Template_select_ngModelChange_10_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.selectedFolder, $event) || (ctx.selectedFolder = $event);
          return $event;
        });
        \u0275\u0275template(11, DocumentsComponent_option_11_Template, 2, 1, "option", 7);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "label", 8);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(13, "svg", 9);
        \u0275\u0275element(14, "path", 10);
        \u0275\u0275elementEnd();
        \u0275\u0275text(15, "Upload file");
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(16, "input", 11);
        \u0275\u0275listener("change", function DocumentsComponent_Template_input_change_16_listener($event) {
          return ctx.upload($event);
        });
        \u0275\u0275elementEnd()()()();
        \u0275\u0275template(17, DocumentsComponent_div_17_Template, 2, 1, "div", 12)(18, DocumentsComponent_div_18_Template, 2, 1, "div", 13);
        \u0275\u0275elementStart(19, "div", 14)(20, "article", 15);
        \u0275\u0275element(21, "span", 16);
        \u0275\u0275elementStart(22, "p", 17);
        \u0275\u0275text(23, "All files");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(24, "p", 18);
        \u0275\u0275text(25);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(26, "article", 19)(27, "p", 20);
        \u0275\u0275text(28, "Storage used");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "p", 21);
        \u0275\u0275text(30);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(31, "article", 22)(32, "p", 20);
        \u0275\u0275text(33, "Starred");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(34, "p", 21);
        \u0275\u0275text(35);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(36, "article", 23)(37, "p", 24);
        \u0275\u0275text(38, "Folders");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(39, "p", 21);
        \u0275\u0275text(40);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(41, "section", 25)(42, "div", 26)(43, "div", 27);
        \u0275\u0275template(44, DocumentsComponent_button_44_Template, 2, 2, "button", 28);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(45, "div", 29)(46, "label", 30);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(47, "svg", 31);
        \u0275\u0275element(48, "circle", 32)(49, "path", 33);
        \u0275\u0275elementEnd();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(50, "input", 34);
        \u0275\u0275twoWayListener("ngModelChange", function DocumentsComponent_Template_input_ngModelChange_50_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.search, $event) || (ctx.search = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(51, "select", 35);
        \u0275\u0275twoWayListener("ngModelChange", function DocumentsComponent_Template_select_ngModelChange_51_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.sort, $event) || (ctx.sort = $event);
          return $event;
        });
        \u0275\u0275elementStart(52, "option");
        \u0275\u0275text(53, "Newest");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(54, "option");
        \u0275\u0275text(55, "Oldest");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(56, "option");
        \u0275\u0275text(57, "Name");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(58, "option");
        \u0275\u0275text(59, "Largest");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(60, "div", 36)(61, "button", 37);
        \u0275\u0275listener("click", function DocumentsComponent_Template_button_click_61_listener() {
          return ctx.view = "grid";
        });
        \u0275\u0275text(62, "\u25A6");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(63, "button", 38);
        \u0275\u0275listener("click", function DocumentsComponent_Template_button_click_63_listener() {
          return ctx.view = "list";
        });
        \u0275\u0275text(64, "\u2637");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275template(65, DocumentsComponent_div_65_Template, 2, 1, "div", 39)(66, DocumentsComponent_div_66_Template, 11, 1, "div", 40)(67, DocumentsComponent_div_67_Template, 8, 0, "div", 41);
        \u0275\u0275elementEnd();
        \u0275\u0275template(68, DocumentsComponent_div_68_Template, 21, 6, "div", 42);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(10);
        \u0275\u0275twoWayProperty("ngModel", ctx.selectedFolder);
        \u0275\u0275advance();
        \u0275\u0275property("ngForOf", ctx.folders.slice(1));
        \u0275\u0275advance(6);
        \u0275\u0275property("ngIf", ctx.uploadError);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.uploadSuccess);
        \u0275\u0275advance(7);
        \u0275\u0275textInterpolate(ctx.files.length);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.totalSize);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.files.length - 2);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.folders.length - 1);
        \u0275\u0275advance(4);
        \u0275\u0275property("ngForOf", ctx.folders);
        \u0275\u0275advance(6);
        \u0275\u0275twoWayProperty("ngModel", ctx.search);
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("ngModel", ctx.sort);
        \u0275\u0275advance(10);
        \u0275\u0275property("ngClass", ctx.view === "grid" ? "bg-white text-brand shadow-sm" : "text-ink/40");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", ctx.view === "list" ? "bg-white text-brand shadow-sm" : "text-ink/40");
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.view === "grid");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.view === "list");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.list.length);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.previewOpen && ctx.selectedFile);
      }
    }, dependencies: [NgClass, NgForOf, NgIf, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DocumentsComponent, { className: "DocumentsComponent", filePath: "src\\app\\documents\\documents.component.ts", lineNumber: 8 });
})();

// src/app/documents/documents-routing.module.ts
var routes = [{ path: "", component: DocumentsComponent }];
var DocumentsRoutingModule = class _DocumentsRoutingModule {
  static {
    this.\u0275fac = function DocumentsRoutingModule_Factory(t) {
      return new (t || _DocumentsRoutingModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _DocumentsRoutingModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
  }
};

// src/app/documents/documents.module.ts
var DocumentsModule = class _DocumentsModule {
  static {
    this.\u0275fac = function DocumentsModule_Factory(t) {
      return new (t || _DocumentsModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _DocumentsModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [CommonModule, FormsModule, DocumentsRoutingModule] });
  }
};
export {
  DocumentsModule
};
//# sourceMappingURL=chunk-YR2GS35A.js.map
