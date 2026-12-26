import {
  DefaultValueAccessor,
  FormsModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  ɵNgNoValidate
} from "./chunk-FS3PD3K5.js";
import {
  Router,
  RouterModule
} from "./chunk-WUANADL7.js";
import {
  ApiService,
  AuthService,
  BehaviorSubject,
  CommonModule,
  MeetingService,
  NgClass,
  NgForOf,
  NgIf,
  NgZone,
  Subject,
  Subscription,
  TenantService,
  environment,
  inject,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵclassProp,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵqueryRefresh,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-MGKAZ666.js";
import {
  __async
} from "./chunk-67KAOBVB.js";

// src/app/core/chat.service.ts
var ChatService = class _ChatService {
  constructor() {
    this.api = inject(ApiService);
    this.auth = inject(AuthService);
    this.tenant = inject(TenantService);
    this.zone = inject(NgZone);
    this.connected$ = new BehaviorSubject(false);
    this.incoming$ = new Subject();
    this.colors = ["bg-rose", "bg-brand", "bg-mint", "bg-sun"];
  }
  conversations() {
    return __async(this, null, function* () {
      const rows = yield this.api.get("/chat/conversations").catch(() => []);
      const list = [];
      for (const [i, row] of (rows ?? []).entries())
        list.push(yield this.toView(row, i));
      return list;
    });
  }
  openDirect(userId) {
    return __async(this, null, function* () {
      const row = yield this.api.post("/chat/conversations/direct", { userId });
      return this.toView(row, 0);
    });
  }
  openGroup(name, memberIds) {
    return __async(this, null, function* () {
      const row = yield this.api.post("/chat/conversations/group", { name, memberIds });
      return this.toView(row, 0);
    });
  }
  send(id, text) {
    return __async(this, null, function* () {
      yield this.api.post(`/chat/conversations/${id}/messages`, { text });
    });
  }
  attach(id, file) {
    return __async(this, null, function* () {
      yield this.api.upload(`/chat/conversations/${id}/attachments`, file);
    });
  }
  markRead(id) {
    return __async(this, null, function* () {
      yield this.api.post(`/chat/conversations/${id}/read`).catch(() => void 0);
    });
  }
  connect() {
    if (this.socket && (this.socket.readyState === WebSocket.OPEN || this.socket.readyState === WebSocket.CONNECTING))
      return;
    const url = environment.hubUrl.replace(/^http/, "ws");
    try {
      this.socket = new WebSocket(url);
      this.socket.onopen = () => {
        this.socket?.send("CONNECT\naccept-version:1.1,1.2\nheart-beat:0,0\n\n\0");
      };
      this.socket.onmessage = (ev) => this.zone.run(() => this.onFrame(String(ev.data)));
      this.socket.onclose = () => this.zone.run(() => this.connected$.next(false));
      this.socket.onerror = () => this.zone.run(() => this.connected$.next(false));
    } catch {
      this.connected$.next(false);
    }
  }
  subscribe(conversationId) {
    if (this.socket?.readyState !== WebSocket.OPEN)
      return;
    this.socket.send(`SUBSCRIBE
id:chat-${conversationId}
destination:/topic/chat/${conversationId}

\0`);
  }
  disconnect() {
    this.socket?.close();
    this.socket = void 0;
    this.connected$.next(false);
  }
  onFrame(raw) {
    if (raw.startsWith("CONNECTED")) {
      this.connected$.next(true);
      return;
    }
    if (!raw.startsWith("MESSAGE"))
      return;
    const body = raw.split("\n\n")[1]?.replace(/\0$/, "") ?? "";
    try {
      const msg = JSON.parse(body);
      const sender = this.tenant.user(msg.senderId)?.name ?? "Someone";
      this.incoming$.next({ conversationId: msg.conversationId, sender, text: msg.text });
    } catch {
    }
  }
  toView(row, i) {
    return __async(this, null, function* () {
      const me = this.auth.currentUser?.id ?? "";
      const memberIds = row.memberIds ?? [];
      const names = memberIds.map((id) => this.tenant.user(id)?.name).filter(Boolean);
      const other = memberIds.find((id) => id !== me);
      const group = row.kind === "group";
      const messages = yield this.api.get(`/chat/conversations/${row.id}/messages`).catch(() => []);
      const mapped = (messages ?? []).map((m) => this.mapMsg(m, me));
      const last = mapped.at(-1);
      return {
        id: row.id,
        name: group ? row.name || "Group" : this.tenant.user(other ?? "")?.name ?? "Chat",
        group,
        last: last?.text || last?.file?.name || "No messages yet",
        unread: 0,
        color: this.colors[i % 4],
        participantNames: names,
        memberIds,
        messages: mapped
      };
    });
  }
  mapMsg(m, me) {
    const mine = m.senderId === me;
    return {
      me: mine,
      sender: mine ? "You" : this.tenant.user(m.senderId)?.name ?? "Someone",
      text: m.attachmentId ? void 0 : m.text,
      file: m.attachmentId ? { name: m.text, size: "" } : void 0,
      time: m.at ? new Date(m.at).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }) : ""
    };
  }
  static {
    this.\u0275fac = function ChatService_Factory(t) {
      return new (t || _ChatService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ChatService, factory: _ChatService.\u0275fac, providedIn: "root" });
  }
};

// src/app/chat/chat.component.ts
var _c0 = ["scroller"];
var _c1 = () => ["all", "groups", "direct"];
function ChatComponent_button_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 58);
    \u0275\u0275listener("click", function ChatComponent_button_20_Template_button_click_0_listener() {
      const f_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.filter = f_r3);
    });
    \u0275\u0275elementStart(1, "span", 59);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const f_r3 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r3.filter === f_r3 ? "bg-white text-ink shadow-sm" : "text-ink/45");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r3.filter === f_r3 ? "bg-brand text-white" : "bg-ink/5 text-ink/50");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.filterCount(f_r3));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(f_r3);
  }
}
function ChatComponent_li_22_span_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 67);
  }
}
function ChatComponent_li_22_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 68);
    \u0275\u0275text(1, "Group");
    \u0275\u0275elementEnd();
  }
}
function ChatComponent_li_22_span_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 69);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(c_r6.unread);
  }
}
function ChatComponent_li_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li")(1, "button", 60);
    \u0275\u0275listener("click", function ChatComponent_li_22_Template_button_click_1_listener() {
      const c_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.open(c_r6));
    });
    \u0275\u0275elementStart(2, "span", 61);
    \u0275\u0275text(3);
    \u0275\u0275template(4, ChatComponent_li_22_span_4_Template, 1, 0, "span", 29);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 30)(6, "span", 62)(7, "span", 63);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, ChatComponent_li_22_span_9_Template, 2, 0, "span", 64);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "span", 65);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(12, ChatComponent_li_22_span_12_Template, 2, 1, "span", 66);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const c_r6 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", c_r6 === ctx_r3.active ? "bg-brand-soft/70 ring-1 ring-brand/10" : "");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", c_r6.color);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", c_r6.name[0], " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", c_r6.online);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(c_r6.name);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", c_r6.group);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r6.last);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", c_r6.unread);
  }
}
function ChatComponent_li_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 70)(1, "p", 71);
    \u0275\u0275text(2, "No conversations found");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "button", 72);
    \u0275\u0275listener("click", function ChatComponent_li_23_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r3 = \u0275\u0275nextContext();
      ctx_r3.search = "";
      return \u0275\u0275resetView(ctx_r3.filter = "all");
    });
    \u0275\u0275text(4, "Clear filters");
    \u0275\u0275elementEnd()();
  }
}
function ChatComponent_span_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 67);
  }
}
function ChatComponent_div_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 73)(1, "div", 74)(2, "span", 75);
    \u0275\u0275text(3, "Hi");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 76);
    \u0275\u0275text(5, "Start a conversation");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 77);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1("Send the first message to ", ctx_r3.active.name, ".");
  }
}
function ChatComponent_div_53_p_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 89);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r8.sender);
  }
}
function ChatComponent_div_53_p_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 90);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r8.text);
  }
}
function ChatComponent_div_53_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 91)(1, "span", 92);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 48);
    \u0275\u0275element(3, "path", 93);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(4, "span", 94)(5, "span", 95);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 96);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(9, "svg", 97);
    \u0275\u0275element(10, "path", 98);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const m_r8 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(m_r8.file.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r8.file.size);
  }
}
function ChatComponent_div_53_span_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 99);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(1, "svg", 100);
    \u0275\u0275element(2, "path", 101);
    \u0275\u0275elementEnd()();
  }
}
function ChatComponent_div_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 78)(1, "div", 79);
    \u0275\u0275template(2, ChatComponent_div_53_p_2_Template, 2, 1, "p", 80);
    \u0275\u0275elementStart(3, "div", 81);
    \u0275\u0275template(4, ChatComponent_div_53_p_4_Template, 2, 1, "p", 82)(5, ChatComponent_div_53_div_5_Template, 11, 2, "div", 83);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 84);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(7, "svg", 85);
    \u0275\u0275element(8, "circle", 86)(9, "path", 87);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(10, "span");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275template(12, ChatComponent_div_53_span_12_Template, 3, 0, "span", 88);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const m_r8 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275classProp("justify-end", m_r8.me);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", !m_r8.me && ctx_r3.active.group);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", m_r8.me ? "rounded-br-md bg-gradient-to-br from-brand to-brand-dark text-white" : "rounded-bl-md border border-ink/10 bg-white text-ink");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", m_r8.text);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", m_r8.file);
    \u0275\u0275advance();
    \u0275\u0275classProp("justify-end", m_r8.me);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(m_r8.time);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", m_r8.me);
  }
}
function ChatComponent_p_55_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 102);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r3.attachmentError);
  }
}
function ChatComponent_div_68_div_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 117)(1, "label", 118);
    \u0275\u0275text(2, "Group name ");
    \u0275\u0275elementStart(3, "input", 119);
    \u0275\u0275twoWayListener("ngModelChange", function ChatComponent_div_68_div_21_Template_input_ngModelChange_3_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r3 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r3.newGroupName, $event) || (ctx_r3.newGroupName = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "p", 120);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.newGroupName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r3.selectedRecipients.length, " selected");
  }
}
function ChatComponent_div_68_button_23_span_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 126);
  }
}
function ChatComponent_div_68_button_23_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 127);
    \u0275\u0275text(1, "\u203A");
    \u0275\u0275elementEnd();
  }
}
function ChatComponent_div_68_button_23_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 128);
    \u0275\u0275text(1, "\u2713");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const person_r12 = \u0275\u0275nextContext().$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r3.selectedRecipients.includes(person_r12.name) ? "border-brand bg-brand text-white" : "border-ink/15 text-transparent");
  }
}
function ChatComponent_div_68_button_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 60);
    \u0275\u0275listener("click", function ChatComponent_div_68_button_23_Template_button_click_0_listener() {
      const person_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.newMessageMode === "direct" ? ctx_r3.startDirectMessage(person_r12.name) : ctx_r3.toggleRecipient(person_r12.name));
    });
    \u0275\u0275elementStart(1, "span", 28);
    \u0275\u0275text(2);
    \u0275\u0275template(3, ChatComponent_div_68_button_23_span_3_Template, 1, 0, "span", 121);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 30)(5, "span", 122);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 123);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(9, ChatComponent_div_68_button_23_span_9_Template, 2, 0, "span", 124)(10, ChatComponent_div_68_button_23_span_10_Template, 2, 1, "span", 125);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const person_r12 = ctx.$implicit;
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r3.selectedRecipients.includes(person_r12.name) ? "bg-brand-soft/70 ring-1 ring-brand/10" : "");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", person_r12.color);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", person_r12.name[0], " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", person_r12.online);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(person_r12.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", person_r12.role, " \xB7 ", person_r12.department, "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.newMessageMode === "direct");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.newMessageMode === "group");
  }
}
function ChatComponent_div_68_p_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 129);
    \u0275\u0275text(1, "No people match your search");
    \u0275\u0275elementEnd();
  }
}
function ChatComponent_div_68_button_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 130);
    \u0275\u0275listener("click", function ChatComponent_div_68_button_25_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r3 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r3.createGroup());
    });
    \u0275\u0275text(1, "Create group");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext(2);
    \u0275\u0275property("disabled", !ctx_r3.newGroupName.trim() || !ctx_r3.selectedRecipients.length);
  }
}
function ChatComponent_div_68_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 103);
    \u0275\u0275listener("click", function ChatComponent_div_68_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeNewMessage());
    });
    \u0275\u0275elementStart(1, "section", 104);
    \u0275\u0275listener("click", function ChatComponent_div_68_Template_section_click_1_listener($event) {
      \u0275\u0275restoreView(_r9);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "div", 105)(3, "div")(4, "p", 5);
    \u0275\u0275text(5, "New conversation");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "h2", 106);
    \u0275\u0275text(7, "Start a message");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "button", 107);
    \u0275\u0275listener("click", function ChatComponent_div_68_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.closeNewMessage());
    });
    \u0275\u0275text(9, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "div", 108)(11, "div", 109)(12, "button", 110);
    \u0275\u0275listener("click", function ChatComponent_div_68_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.setNewMessageMode("direct"));
    });
    \u0275\u0275text(13, "Direct message");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "button", 110);
    \u0275\u0275listener("click", function ChatComponent_div_68_Template_button_click_14_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r3.setNewMessageMode("group"));
    });
    \u0275\u0275text(15, "New group");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(16, "label", 12);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(17, "svg", 13);
    \u0275\u0275element(18, "circle", 14)(19, "path", 15);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(20, "input", 111);
    \u0275\u0275twoWayListener("ngModelChange", function ChatComponent_div_68_Template_input_ngModelChange_20_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r3 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r3.newRecipientSearch, $event) || (ctx_r3.newRecipientSearch = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275template(21, ChatComponent_div_68_div_21_Template, 6, 2, "div", 112);
    \u0275\u0275elementStart(22, "div", 113);
    \u0275\u0275template(23, ChatComponent_div_68_button_23_Template, 11, 9, "button", 114)(24, ChatComponent_div_68_p_24_Template, 2, 0, "p", 115);
    \u0275\u0275elementEnd();
    \u0275\u0275template(25, ChatComponent_div_68_button_25_Template, 2, 1, "button", 116);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r3 = \u0275\u0275nextContext();
    \u0275\u0275advance(12);
    \u0275\u0275property("ngClass", ctx_r3.newMessageMode === "direct" ? "bg-white text-brand shadow-sm" : "text-ink/45");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r3.newMessageMode === "group" ? "bg-white text-brand shadow-sm" : "text-ink/45");
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r3.newRecipientSearch);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.newMessageMode === "group");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r3.recipients);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r3.recipients.length);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r3.newMessageMode === "group");
  }
}
var ChatComponent = class _ChatComponent {
  constructor(meetingService, router) {
    this.meetingService = meetingService;
    this.router = router;
    this.auth = inject(AuthService);
    this.tenant = inject(TenantService);
    this.chat = inject(ChatService);
    this.myName = this.auth.currentUser?.name ?? "";
    this.others = this.tenant.users(this.auth.companyId).filter((u) => u.id !== this.auth.currentUser?.id && u.active).map((u, i) => ({
      id: u.id,
      name: u.name,
      role: u.title || this.tenant.role(u.roleId)?.name || "",
      department: u.dept || "",
      online: false,
      color: ["bg-rose", "bg-brand", "bg-mint", "bg-sun"][i % 4]
    }));
    this.filter = "all";
    this.draft = "";
    this.search = "";
    this.showThread = false;
    this.connected = false;
    this.groupModal = false;
    this.newMessageModal = false;
    this.newMessageMode = "direct";
    this.newRecipientSearch = "";
    this.attachmentError = "";
    this.newGroupName = "";
    this.selectedRecipients = [];
    this.subscriptions = new Subscription();
    this.conversations = [];
    this.active = { id: "", name: "Messages", group: true, last: "No messages yet", unread: 0, color: "bg-mint", participantNames: [this.myName], messages: [] };
    this.people = this.others;
  }
  ngOnInit() {
    this.chat.connect();
    this.subscriptions.add(this.chat.connected$.subscribe((value) => this.connected = value));
    this.subscriptions.add(this.chat.incoming$.subscribe((message) => {
      const conversation = this.conversations.find((c) => c.id === message.conversationId);
      if (!conversation)
        return;
      conversation.messages.push({ me: false, sender: message.sender, text: message.text, time: this.currentTime() });
      conversation.last = message.text;
      if (conversation !== this.active)
        conversation.unread++;
      setTimeout(() => this.down());
    }));
    void this.refresh();
  }
  ngOnDestroy() {
    this.subscriptions.unsubscribe();
    this.chat.disconnect();
  }
  get list() {
    const term = this.search.trim().toLowerCase();
    return this.conversations.filter((c) => (this.filter === "all" || (this.filter === "groups" ? c.group : !c.group)) && (!term || c.name.toLowerCase().includes(term) || c.last.toLowerCase().includes(term)));
  }
  get recipients() {
    const term = this.newRecipientSearch.trim().toLowerCase();
    return this.people.filter((p) => !term || p.name.toLowerCase().includes(term) || p.role.toLowerCase().includes(term) || p.department.toLowerCase().includes(term));
  }
  open(c) {
    return __async(this, null, function* () {
      this.active = c;
      c.unread = 0;
      this.showThread = true;
      this.chat.subscribe(c.id);
      yield this.chat.markRead(c.id);
      setTimeout(() => this.down());
    });
  }
  onMessageEnter(event) {
    if (event.shiftKey)
      return;
    event.preventDefault();
    this.send();
  }
  send() {
    return __async(this, null, function* () {
      const text = this.draft.trim();
      if (!text || !this.active.id)
        return;
      this.draft = "";
      try {
        yield this.chat.send(this.active.id, text);
        this.active.messages.push({ me: true, sender: "You", text, time: this.currentTime() });
        this.active.last = text;
      } catch {
        this.draft = text;
      }
      setTimeout(() => this.down());
    });
  }
  attach(e) {
    return __async(this, null, function* () {
      this.attachmentError = "";
      const input = e.target;
      const file = input.files?.[0];
      if (!file)
        return;
      if (file.size > 10 * 1024 * 1024) {
        this.attachmentError = "The file must be smaller than 10 MB.";
        input.value = "";
        return;
      }
      try {
        yield this.chat.attach(this.active.id, file);
        this.active.messages.push({ me: true, sender: "You", file: { name: file.name, size: Math.ceil(file.size / 1024) + " KB" }, time: this.currentTime() });
        this.active.last = "Sent an attachment";
      } catch (err) {
        this.attachmentError = err.message;
      }
      input.value = "";
      setTimeout(() => this.down());
    });
  }
  openNewMessage() {
    this.newMessageMode = "direct";
    this.newRecipientSearch = "";
    this.newGroupName = "";
    this.selectedRecipients = [];
    this.newMessageModal = true;
  }
  closeNewMessage() {
    this.newMessageModal = false;
  }
  setNewMessageMode(mode) {
    this.newMessageMode = mode;
    this.selectedRecipients = [];
  }
  toggleRecipient(name) {
    this.selectedRecipients = this.selectedRecipients.includes(name) ? this.selectedRecipients.filter((n) => n !== name) : [...this.selectedRecipients, name];
  }
  startDirectMessage(personName) {
    return __async(this, null, function* () {
      const person = this.people.find((p) => p.name === personName);
      if (!person)
        return;
      const conversation = yield this.chat.openDirect(person.id);
      this.conversations = [conversation, ...this.conversations.filter((c) => c.id !== conversation.id)];
      this.active = conversation;
      this.newMessageModal = false;
      this.showThread = true;
      this.chat.subscribe(conversation.id);
    });
  }
  openNewGroup() {
    this.openNewMessage();
    this.setNewMessageMode("group");
  }
  closeNewGroup() {
    this.closeNewMessage();
  }
  createGroup() {
    return __async(this, null, function* () {
      const name = this.newGroupName.trim();
      if (!name || this.selectedRecipients.length === 0)
        return;
      const memberIds = this.selectedRecipients.map((n) => this.people.find((p) => p.name === n)?.id).filter(Boolean);
      const conversation = yield this.chat.openGroup(name, memberIds);
      this.conversations.unshift(conversation);
      this.active = conversation;
      this.filter = "groups";
      this.newMessageModal = false;
      this.groupModal = false;
      this.showThread = true;
      this.chat.subscribe(conversation.id);
    });
  }
  startMeeting() {
    const participantNames = [this.myName, ...this.active.participantNames].filter((name, index, all) => all.indexOf(name) === index);
    const meeting = this.meetingService.add({
      title: this.active.group ? `${this.active.name} meeting` : `Meeting with ${this.active.name}`,
      time: new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" }).format(/* @__PURE__ */ new Date()),
      who: this.active.group ? this.active.name : "Direct meeting"
    });
    meeting.participantNames = participantNames;
    meeting.attendees = participantNames.length;
    meeting.location = "Online";
    void this.meetingService.save(meeting).then(() => {
      const saved = this.meetingService.findByTitle(meeting.title);
      void this.router.navigate(["/meetings"], { queryParams: { join: saved?.id || meeting.id } });
    });
  }
  refresh() {
    return __async(this, null, function* () {
      this.conversations = yield this.chat.conversations();
      this.conversations.forEach((c) => this.chat.subscribe(c.id));
      if (this.conversations[0])
        this.active = this.conversations[0];
    });
  }
  currentTime() {
    return new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit"
    }).format(/* @__PURE__ */ new Date());
  }
  down() {
    const el = this.scroller?.nativeElement;
    if (el)
      el.scrollTop = el.scrollHeight;
  }
  filterCount(filter) {
    if (filter === "all")
      return this.conversations.length;
    return this.conversations.filter((c) => filter === "groups" ? c.group : !c.group).length;
  }
  static {
    this.\u0275fac = function ChatComponent_Factory(t) {
      return new (t || _ChatComponent)(\u0275\u0275directiveInject(MeetingService), \u0275\u0275directiveInject(Router));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ChatComponent, selectors: [["app-chat"]], viewQuery: function ChatComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.scroller = _t.first);
      }
    }, decls: 69, vars: 20, consts: [["scroller", ""], [1, "mx-auto", "grid", "h-[calc(100dvh-7.5rem)]", "gap-3", "p-1", "overflow-hidden", "lg:grid-cols-[340px_1fr]"], [1, "min-h-0", "flex-col", "overflow-hidden", "rounded-[24px]", "border", "border-ink/10", "bg-white", "shadow-[0_12px_35px_rgba(23,19,46,.05)]", 3, "ngClass"], [1, "border-b", "border-ink/10", "p-4"], [1, "flex", "items-center", "justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.16em]", "text-brand"], [1, "mt-1", "flex", "items-center", "gap-2", "font-display", "text-2xl", "font-extrabold"], ["fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "viewBox", "0 0 24 24", 1, "h-6", "w-6", "text-brand"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M21 15a3 3 0 01-3 3H8l-5 3V6a3 3 0 013-3h12a3 3 0 013 3v9zM8 9h8M8 13h5"], ["aria-label", "Start a new message", 1, "grid", "h-11", "w-11", "place-items-center", "rounded-2xl", "bg-brand", "text-white", "shadow-md", "transition", "hover:-translate-y-0.5", "hover:bg-brand-dark", 3, "click"], ["fill", "none", "stroke", "currentColor", "stroke-width", "2", "viewBox", "0 0 24 24", 1, "h-5", "w-5"], ["stroke-linecap", "round", "d", "M12 5v14M5 12h14"], [1, "relative", "mt-4", "block"], ["fill", "none", "stroke", "currentColor", "stroke-width", "2", "viewBox", "0 0 24 24", 1, "absolute", "left-3.5", "top-1/2", "h-4", "w-4", "-translate-y-1/2", "text-ink/40"], ["cx", "11", "cy", "11", "r", "7"], ["d", "M20 20l-4-4"], ["name", "conversationSearch", "placeholder", "Search conversations", 1, "input", "py-3", "pl-10", 3, "ngModelChange", "ngModel"], [1, "mt-3", "grid", "grid-cols-3", "gap-1", "rounded-xl", "bg-paper", "p-1", "text-sm", "font-bold"], ["class", "flex items-center justify-center gap-1.5 rounded-lg py-2 capitalize transition", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], [1, "min-h-0", "flex-1", "space-y-1", "overflow-y-auto", "p-2"], [4, "ngFor", "ngForOf"], ["class", "py-12 text-center", 4, "ngIf"], [1, "relative", "min-h-0", "flex-col", "overflow-hidden", "rounded-[24px]", "border", "border-ink/10", "bg-white", "shadow-[0_12px_35px_rgba(23,19,46,.05)]", 3, "ngClass"], [1, "absolute", "left-0", "right-0", "top-0", "z-10", "h-[3px]", "bg-gradient-to-r", "from-brand", "via-mint", "to-sun"], [1, "relative", "flex", "min-h-[76px]", "items-center", "gap-3", "border-b", "border-ink/10", "bg-white/95", "px-4", "backdrop-blur", "sm:px-6"], [1, "absolute", "bottom-0", "left-0", "h-[3px]", "w-28", "rounded-r-full", "bg-gradient-to-r", "from-brand", "via-mint", "to-sun"], ["aria-label", "Back to conversations", 1, "grid", "h-10", "w-10", "place-items-center", "rounded-xl", "bg-ink/5", "lg:hidden", 3, "click"], ["d", "M15 18l-6-6 6-6"], [1, "relative", "grid", "h-11", "w-11", "shrink-0", "place-items-center", "rounded-2xl", "text-sm", "font-extrabold", "text-white", 3, "ngClass"], ["class", "absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-mint", 4, "ngIf"], [1, "min-w-0", "flex-1"], [1, "truncate", "font-extrabold"], [1, "mt-0.5", "flex", "items-center", "gap-1.5", "text-xs", "text-ink/50"], [1, "h-2", "w-2", "rounded-full", 3, "ngClass"], [1, "btn-ghost", "hidden", "sm:inline-flex", 3, "click"], ["fill", "none", "stroke", "currentColor", "stroke-width", "2", "viewBox", "0 0 24 24", 1, "h-4", "w-4"], ["x", "3", "y", "6", "width", "13", "height", "12", "rx", "2"], ["d", "M16 10l5-3v10l-5-3"], [1, "min-h-0", "flex-1", "space-y-4", "overflow-y-auto", "bg-[radial-gradient(circle_at_top_right,rgba(91,61,245,.07),transparent_28%),linear-gradient(145deg,rgba(245,243,251,.95),rgba(255,255,255,.95))]", "px-4", "py-5", "sm:px-6"], [1, "flex", "items-center", "gap-3", "px-2"], [1, "h-px", "flex-1", "bg-ink/5"], [1, "rounded-full", "border", "border-ink/5", "bg-white", "px-3", "py-1", "text-[10px]", "font-extrabold", "uppercase", "tracking-wider", "text-ink/40"], ["class", "grid h-full place-items-center text-center", 4, "ngIf"], ["class", "flex", 3, "justify-end", 4, "ngFor", "ngForOf"], [1, "border-t", "border-ink/10", "bg-white/95", "p-3", "backdrop-blur", "sm:p-4"], ["class", "mb-2 rounded-xl bg-rose/10 px-3 py-2 text-xs font-bold text-rose", "role", "alert", 4, "ngIf"], [1, "mx-auto", "flex", "max-w-5xl", "items-center", "gap-2", 3, "ngSubmit"], ["aria-label", "Attach file", 1, "grid", "h-12", "w-12", "shrink-0", "cursor-pointer", "place-items-center", "rounded-2xl", "border", "border-ink/10", "bg-paper", "text-ink", "shadow-sm", "transition", "hover:-translate-y-0.5", "hover:border-brand/20", "hover:bg-brand-soft", "hover:text-brand"], ["fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "viewBox", "0 0 24 24", 1, "h-5", "w-5"], ["d", "M21 12l-8.5 8.5a5 5 0 01-7-7L14 5a3.5 3.5 0 015 5l-8.5 8.5a2 2 0 01-3-3L15 8"], ["type", "file", 1, "hidden", 3, "change"], [1, "flex", "min-h-12", "min-w-0", "flex-1", "items-center", "rounded-2xl", "border", "border-ink/10", "bg-paper", "px-3", "shadow-inner", "focus-within:border-brand/30", "focus-within:bg-white", "focus-within:ring-4", "focus-within:ring-brand/5"], ["name", "draft", "rows", "1", "placeholder", "Write a message\u2026", "autocomplete", "off", 1, "max-h-32", "min-h-12", "min-w-0", "flex-1", "resize-none", "bg-transparent", "py-3", "text-sm", "leading-6", "text-ink", "outline-none", "placeholder:text-ink/35", 3, "ngModelChange", "keydown.enter", "ngModel"], ["type", "submit", 1, "grid", "h-12", "min-w-12", "shrink-0", "place-items-center", "rounded-2xl", "bg-gradient-to-br", "from-brand", "to-brand-dark", "px-4", "text-sm", "font-extrabold", "text-white", "shadow-[0_10px_24px_rgba(91,61,245,.25)]", "transition", "hover:-translate-y-0.5", "hover:shadow-[0_14px_28px_rgba(91,61,245,.32)]", "active:translate-y-0", "disabled:cursor-not-allowed", "disabled:opacity-40", "disabled:shadow-none", "sm:min-w-[92px]", 3, "disabled"], ["fill", "none", "stroke", "currentColor", "stroke-width", "2", "viewBox", "0 0 24 24", 1, "h-5", "w-5", "sm:hidden"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"], [1, "hidden", "sm:inline"], ["class", "fixed inset-0 z-50 grid place-items-center bg-ink/50 p-4 backdrop-blur-sm", 3, "click", 4, "ngIf"], [1, "flex", "items-center", "justify-center", "gap-1.5", "rounded-lg", "py-2", "capitalize", "transition", 3, "click", "ngClass"], [1, "grid", "h-5", "min-w-5", "place-items-center", "rounded-full", "px-1", "text-[10px]", "font-extrabold", 3, "ngClass"], [1, "flex", "w-full", "items-center", "gap-3", "rounded-2xl", "p-3", "text-left", "transition", "hover:bg-paper", 3, "click", "ngClass"], [1, "relative", "grid", "h-12", "w-12", "shrink-0", "place-items-center", "rounded-2xl", "text-sm", "font-extrabold", "text-white", 3, "ngClass"], [1, "flex", "items-center", "gap-2"], [1, "truncate", "text-sm", "font-extrabold"], ["class", "rounded-full bg-ink/5 px-2 py-0.5 text-[10px] font-bold text-ink/45", 4, "ngIf"], [1, "mt-0.5", "block", "truncate", "text-xs", "text-ink/55"], ["class", "grid h-6 min-w-6 place-items-center rounded-full bg-brand px-1.5 text-xs font-extrabold text-white", 4, "ngIf"], [1, "absolute", "-bottom-0.5", "-right-0.5", "h-3.5", "w-3.5", "rounded-full", "border-2", "border-white", "bg-mint"], [1, "rounded-full", "bg-ink/5", "px-2", "py-0.5", "text-[10px]", "font-bold", "text-ink/45"], [1, "grid", "h-6", "min-w-6", "place-items-center", "rounded-full", "bg-brand", "px-1.5", "text-xs", "font-extrabold", "text-white"], [1, "py-12", "text-center"], [1, "text-sm", "font-bold", "text-ink/50"], [1, "mt-2", "text-xs", "font-extrabold", "text-brand", 3, "click"], [1, "grid", "h-full", "place-items-center", "text-center"], [1, "rounded-3xl", "bg-white", "p-8", "shadow-sm"], [1, "mx-auto", "grid", "h-12", "w-12", "place-items-center", "rounded-2xl", "bg-brand-soft", "text-brand"], [1, "mt-3", "font-extrabold"], [1, "mt-1", "text-sm", "text-ink/50"], [1, "flex"], [1, "max-w-[88%]", "sm:max-w-[68%]"], ["class", "mb-1 ml-1 text-xs font-extrabold text-brand", 4, "ngIf"], [1, "rounded-[20px]", "px-4", "py-3", "text-sm", "shadow-[0_8px_24px_rgba(23,19,46,.08)]", 3, "ngClass"], ["class", "leading-6", 4, "ngIf"], ["class", "flex min-w-52 items-center gap-3", 4, "ngIf"], [1, "mt-1", "flex", "items-center", "gap-1", "px-1", "text-[11px]", "font-bold", "text-ink/40"], ["fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "viewBox", "0 0 24 24", 1, "h-3", "w-3"], ["cx", "12", "cy", "12", "r", "9"], ["d", "M12 7v5l3 2"], ["class", "inline-flex text-brand", "title", "Delivered", 4, "ngIf"], [1, "mb-1", "ml-1", "text-xs", "font-extrabold", "text-brand"], [1, "leading-6"], [1, "flex", "min-w-52", "items-center", "gap-3"], [1, "grid", "h-10", "w-10", "shrink-0", "place-items-center", "rounded-xl", "bg-sun", "text-ink"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M7 3h7l5 5v13H7V3zm7 0v5h5M10 13h6M10 17h6"], [1, "min-w-0"], [1, "block", "truncate", "font-extrabold"], [1, "text-xs", "opacity-70"], ["fill", "none", "stroke", "currentColor", "stroke-width", "2", "viewBox", "0 0 24 24", 1, "ml-auto", "h-4", "w-4", "shrink-0", "opacity-70"], ["d", "M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"], ["title", "Delivered", 1, "inline-flex", "text-brand"], ["fill", "none", "stroke", "currentColor", "stroke-width", "2.2", "viewBox", "0 0 24 24", 1, "h-3.5", "w-3.5"], ["stroke-linecap", "round", "stroke-linejoin", "round", "d", "M4 12l4 4L20 4M13 16l7-7"], ["role", "alert", 1, "mb-2", "rounded-xl", "bg-rose/10", "px-3", "py-2", "text-xs", "font-bold", "text-rose"], [1, "fixed", "inset-0", "z-50", "grid", "place-items-center", "bg-ink/50", "p-4", "backdrop-blur-sm", 3, "click"], [1, "w-full", "max-w-lg", "overflow-hidden", "rounded-[28px]", "border", "border-white/40", "bg-white", "shadow-2xl", 3, "click"], [1, "flex", "items-center", "justify-between", "border-b", "border-ink/10", "px-5", "py-4"], [1, "mt-1", "font-display", "text-2xl", "font-extrabold"], ["aria-label", "Close", 1, "grid", "h-9", "w-9", "place-items-center", "rounded-xl", "bg-ink/5", "text-xl", 3, "click"], [1, "p-5"], [1, "grid", "grid-cols-2", "rounded-2xl", "bg-paper", "p-1", "text-sm", "font-extrabold"], [1, "rounded-xl", "py-2.5", "transition", 3, "click", "ngClass"], ["name", "newRecipientSearch", "placeholder", "Search people, roles or departments", 1, "input", "py-3", "pl-10", 3, "ngModelChange", "ngModel"], ["class", "mt-4", 4, "ngIf"], [1, "mt-4", "max-h-72", "space-y-1", "overflow-y-auto", "pr-1"], ["class", "flex w-full items-center gap-3 rounded-2xl p-3 text-left transition hover:bg-paper", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], ["class", "py-8 text-center text-sm font-bold text-ink/45", 4, "ngIf"], ["class", "btn-brand mt-4 w-full py-3", 3, "disabled", "click", 4, "ngIf"], [1, "mt-4"], [1, "block", "text-sm", "font-bold"], ["name", "newGroupName", "placeholder", "e.g. Engineering launch team", 1, "input", "mt-1.5", 3, "ngModelChange", "ngModel"], [1, "mt-2", "text-xs", "font-bold", "text-ink/45"], ["class", "absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-mint", 4, "ngIf"], [1, "block", "truncate", "text-sm", "font-extrabold"], [1, "block", "truncate", "text-xs", "text-ink/50"], ["class", "grid h-8 w-8 place-items-center rounded-xl bg-ink/5 text-brand", 4, "ngIf"], ["class", "grid h-6 w-6 place-items-center rounded-lg border", 3, "ngClass", 4, "ngIf"], [1, "absolute", "-bottom-0.5", "-right-0.5", "h-3", "w-3", "rounded-full", "border-2", "border-white", "bg-mint"], [1, "grid", "h-8", "w-8", "place-items-center", "rounded-xl", "bg-ink/5", "text-brand"], [1, "grid", "h-6", "w-6", "place-items-center", "rounded-lg", "border", 3, "ngClass"], [1, "py-8", "text-center", "text-sm", "font-bold", "text-ink/45"], [1, "btn-brand", "mt-4", "w-full", "py-3", 3, "click", "disabled"]], template: function ChatComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "div", 1)(1, "aside", 2)(2, "div", 3)(3, "div", 4)(4, "div")(5, "p", 5);
        \u0275\u0275text(6, "Workspace");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "h1", 6);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(8, "svg", 7);
        \u0275\u0275element(9, "path", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275text(10, " Messages ");
        \u0275\u0275elementEnd()();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(11, "button", 9);
        \u0275\u0275listener("click", function ChatComponent_Template_button_click_11_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.openNewMessage());
        });
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(12, "svg", 10);
        \u0275\u0275element(13, "path", 11);
        \u0275\u0275elementEnd()()();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(14, "label", 12);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(15, "svg", 13);
        \u0275\u0275element(16, "circle", 14)(17, "path", 15);
        \u0275\u0275elementEnd();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(18, "input", 16);
        \u0275\u0275twoWayListener("ngModelChange", function ChatComponent_Template_input_ngModelChange_18_listener($event) {
          \u0275\u0275restoreView(_r1);
          \u0275\u0275twoWayBindingSet(ctx.search, $event) || (ctx.search = $event);
          return \u0275\u0275resetView($event);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(19, "div", 17);
        \u0275\u0275template(20, ChatComponent_button_20_Template, 5, 4, "button", 18);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(21, "ul", 19);
        \u0275\u0275template(22, ChatComponent_li_22_Template, 13, 8, "li", 20)(23, ChatComponent_li_23_Template, 5, 0, "li", 21);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(24, "section", 22);
        \u0275\u0275element(25, "div", 23);
        \u0275\u0275elementStart(26, "header", 24);
        \u0275\u0275element(27, "span", 25);
        \u0275\u0275elementStart(28, "button", 26);
        \u0275\u0275listener("click", function ChatComponent_Template_button_click_28_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.showThread = false);
        });
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(29, "svg", 10);
        \u0275\u0275element(30, "path", 27);
        \u0275\u0275elementEnd()();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(31, "span", 28);
        \u0275\u0275text(32);
        \u0275\u0275template(33, ChatComponent_span_33_Template, 1, 0, "span", 29);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(34, "div", 30)(35, "p", 31);
        \u0275\u0275text(36);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(37, "p", 32);
        \u0275\u0275element(38, "span", 33);
        \u0275\u0275text(39);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(40, "button", 34);
        \u0275\u0275listener("click", function ChatComponent_Template_button_click_40_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.startMeeting());
        });
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(41, "svg", 35);
        \u0275\u0275element(42, "rect", 36)(43, "path", 37);
        \u0275\u0275elementEnd();
        \u0275\u0275text(44, " Start meeting ");
        \u0275\u0275elementEnd()();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(45, "div", 38, 0)(47, "div", 39);
        \u0275\u0275element(48, "span", 40);
        \u0275\u0275elementStart(49, "span", 41);
        \u0275\u0275text(50, "Today");
        \u0275\u0275elementEnd();
        \u0275\u0275element(51, "span", 40);
        \u0275\u0275elementEnd();
        \u0275\u0275template(52, ChatComponent_div_52_Template, 8, 1, "div", 42)(53, ChatComponent_div_53_Template, 13, 10, "div", 43);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(54, "div", 44);
        \u0275\u0275template(55, ChatComponent_p_55_Template, 2, 1, "p", 45);
        \u0275\u0275elementStart(56, "form", 46);
        \u0275\u0275listener("ngSubmit", function ChatComponent_Template_form_ngSubmit_56_listener() {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.send());
        });
        \u0275\u0275elementStart(57, "label", 47);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(58, "svg", 48);
        \u0275\u0275element(59, "path", 49);
        \u0275\u0275elementEnd();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(60, "input", 50);
        \u0275\u0275listener("change", function ChatComponent_Template_input_change_60_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.attach($event));
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(61, "div", 51)(62, "textarea", 52);
        \u0275\u0275twoWayListener("ngModelChange", function ChatComponent_Template_textarea_ngModelChange_62_listener($event) {
          \u0275\u0275restoreView(_r1);
          \u0275\u0275twoWayBindingSet(ctx.draft, $event) || (ctx.draft = $event);
          return \u0275\u0275resetView($event);
        });
        \u0275\u0275listener("keydown.enter", function ChatComponent_Template_textarea_keydown_enter_62_listener($event) {
          \u0275\u0275restoreView(_r1);
          return \u0275\u0275resetView(ctx.onMessageEnter($event));
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(63, "button", 53);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(64, "svg", 54);
        \u0275\u0275element(65, "path", 55);
        \u0275\u0275elementEnd();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(66, "span", 56);
        \u0275\u0275text(67, "Send");
        \u0275\u0275elementEnd()()()()();
        \u0275\u0275template(68, ChatComponent_div_68_Template, 26, 7, "div", 57);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", ctx.showThread ? "hidden lg:flex" : "flex");
        \u0275\u0275advance(17);
        \u0275\u0275twoWayProperty("ngModel", ctx.search);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", \u0275\u0275pureFunction0(19, _c1));
        \u0275\u0275advance(2);
        \u0275\u0275property("ngForOf", ctx.list);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.list.length);
        \u0275\u0275advance();
        \u0275\u0275property("ngClass", ctx.showThread ? "flex" : "hidden lg:flex");
        \u0275\u0275advance(7);
        \u0275\u0275property("ngClass", ctx.active.color);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate1(" ", ctx.active.name[0], " ");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", !ctx.active.group && ctx.active.online);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.active.name);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngClass", ctx.connected ? "bg-mint" : "bg-sun");
        \u0275\u0275advance();
        \u0275\u0275textInterpolate2(" ", ctx.connected ? "Connected" : "Local mode", " \xB7 ", ctx.active.group ? "Group channel" : ctx.active.online ? "Online" : "Away", " ");
        \u0275\u0275advance(13);
        \u0275\u0275property("ngIf", !ctx.active.messages.length);
        \u0275\u0275advance();
        \u0275\u0275property("ngForOf", ctx.active.messages);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.attachmentError);
        \u0275\u0275advance(7);
        \u0275\u0275twoWayProperty("ngModel", ctx.draft);
        \u0275\u0275advance();
        \u0275\u0275property("disabled", !ctx.draft.trim());
        \u0275\u0275advance(5);
        \u0275\u0275property("ngIf", ctx.newMessageModal);
      }
    }, dependencies: [NgClass, NgForOf, NgIf, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, NgForm], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ChatComponent, { className: "ChatComponent", filePath: "src\\app\\chat\\chat.component.ts", lineNumber: 13 });
})();

// src/app/chat/chat-routing.module.ts
var routes = [{ path: "", component: ChatComponent }];
var ChatRoutingModule = class _ChatRoutingModule {
  static {
    this.\u0275fac = function ChatRoutingModule_Factory(t) {
      return new (t || _ChatRoutingModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ChatRoutingModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
  }
};

// src/app/chat/chat.module.ts
var ChatModule = class _ChatModule {
  static {
    this.\u0275fac = function ChatModule_Factory(t) {
      return new (t || _ChatModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _ChatModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [CommonModule, FormsModule, ChatRoutingModule] });
  }
};
export {
  ChatModule
};
//# sourceMappingURL=chunk-IONHQCZK.js.map
