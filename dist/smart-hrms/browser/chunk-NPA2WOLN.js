import {
  CheckboxControlValueAccessor,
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
  ActivatedRoute,
  RouterModule
} from "./chunk-WUANADL7.js";
import {
  AuthService,
  CommonModule,
  DatePipe,
  DecimalPipe,
  MeetingService,
  NgClass,
  NgForOf,
  NgIf,
  Subscription,
  TenantService,
  inject,
  myName,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainerEnd,
  ɵɵelementContainerStart,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind2,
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
  ɵɵtextInterpolate3,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty,
  ɵɵviewQuery
} from "./chunk-MGKAZ666.js";
import {
  __async
} from "./chunk-67KAOBVB.js";

// src/app/meetings/meetings.component.ts
var _c0 = ["localVideo"];
var _c1 = ["screenVideo"];
var _c2 = () => ["Schedule", "Calendar"];
function MeetingsComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 64);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function MeetingsComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 65);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.success);
  }
}
function MeetingsComponent_label_62_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "label", 66)(1, "input", 67);
    \u0275\u0275listener("change", function MeetingsComponent_label_62_Template_input_change_1_listener() {
      const person_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleParticipant(person_r3));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 68);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const person_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r0.form.participantNames.includes(person_r3));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(person_r3[0]);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(person_r3);
  }
}
function MeetingsComponent_div_75_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 69)(1, "span", 70);
    \u0275\u0275text(2, "Meeting duration");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 71);
    \u0275\u0275text(4);
    \u0275\u0275pipe(5, "number");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r0.selectedDuration >= 60 ? \u0275\u0275pipeBind2(5, 1, ctx_r0.selectedDuration / 60, "1.0-1") + " hr" : ctx_r0.selectedDuration + " min");
  }
}
function MeetingsComponent_button_77_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 72);
    \u0275\u0275listener("click", function MeetingsComponent_button_77_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.cancelEdit());
    });
    \u0275\u0275text(1, "Cancel edit");
    \u0275\u0275elementEnd();
  }
}
function MeetingsComponent_button_92_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 73);
    \u0275\u0275listener("click", function MeetingsComponent_button_92_Template_button_click_0_listener() {
      const view_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.activeView = view_r6);
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const view_r6 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("ngClass", ctx_r0.activeView === view_r6 ? "bg-white text-brand shadow-sm" : "text-ink/45");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(view_r6);
  }
}
function MeetingsComponent_div_107_article_1_span_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 91);
    \u0275\u0275text(1, "Live");
    \u0275\u0275elementEnd();
  }
}
function MeetingsComponent_div_107_article_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "article", 77)(1, "span", 78);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 14);
    \u0275\u0275element(3, "rect", 15)(4, "path", 16);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(5, "div", 79)(6, "div", 80)(7, "p", 81);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275template(9, MeetingsComponent_div_107_article_1_span_9_Template, 2, 0, "span", 82);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "p", 83);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "button", 84);
    \u0275\u0275listener("click", function MeetingsComponent_div_107_article_1_Template_button_click_12_listener() {
      const m_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.copyLink(m_r8));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(13, "svg", 43);
    \u0275\u0275element(14, "rect", 85)(15, "path", 86);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(16, "button", 87);
    \u0275\u0275listener("click", function MeetingsComponent_div_107_article_1_Template_button_click_16_listener() {
      const m_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.edit(m_r8));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(17, "svg", 43);
    \u0275\u0275element(18, "path", 88);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(19, "button", 89);
    \u0275\u0275listener("click", function MeetingsComponent_div_107_article_1_Template_button_click_19_listener() {
      const m_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.join(m_r8));
    });
    \u0275\u0275text(20, "Join");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "button", 90);
    \u0275\u0275listener("click", function MeetingsComponent_div_107_article_1_Template_button_click_21_listener() {
      const m_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.askCancel(m_r8));
    });
    \u0275\u0275text(22, "\xD7");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const m_r8 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", m_r8.status === "Live" ? "bg-mint text-ink" : m_r8.status === "Completed" ? "bg-ink/10 text-ink" : "bg-brand-soft text-brand");
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(m_r8.title);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", m_r8.status === "Live");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate3("", m_r8.when, " \xB7 ", m_r8.location, " \xB7 ", ctx_r0.meetingParticipantCount(m_r8), " people");
  }
}
function MeetingsComponent_div_107_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 92)(1, "div")(2, "p", 93);
    \u0275\u0275text(3, "No meetings found");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 94);
    \u0275\u0275text(5, "Try another search or status filter.");
    \u0275\u0275elementEnd()()();
  }
}
function MeetingsComponent_div_107_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 74);
    \u0275\u0275template(1, MeetingsComponent_div_107_article_1_Template, 23, 6, "article", 75)(2, MeetingsComponent_div_107_div_2_Template, 6, 0, "div", 76);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.filteredMeetings);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.filteredMeetings.length);
  }
}
function MeetingsComponent_div_108_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 100);
    \u0275\u0275listener("click", function MeetingsComponent_div_108_button_2_Template_button_click_0_listener() {
      const day_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.selectCalendarDate(day_r10.date));
    });
    \u0275\u0275elementStart(1, "span", 101);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 102);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const day_r10 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r0.selectedDate === day_r10.date ? "bg-brand text-white shadow-md" : "text-ink/55 hover:bg-white");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(day_r10.day);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(day_r10.number);
  }
}
function MeetingsComponent_div_108_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 103);
    \u0275\u0275listener("click", function MeetingsComponent_div_108_button_4_Template_button_click_0_listener() {
      const m_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.join(m_r12));
    });
    \u0275\u0275element(1, "span", 104);
    \u0275\u0275elementStart(2, "div", 105)(3, "p", 81);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 106);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span", 107);
    \u0275\u0275text(8, "Join");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const m_r12 = ctx.$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(m_r12.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", m_r12.when, " \xB7 ", m_r12.location, "");
  }
}
function MeetingsComponent_div_108_div_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 108);
    \u0275\u0275text(1, "No meetings scheduled for this date.");
    \u0275\u0275elementEnd();
  }
}
function MeetingsComponent_div_108_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 29)(1, "div", 95);
    \u0275\u0275template(2, MeetingsComponent_div_108_button_2_Template, 5, 3, "button", 96);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 97);
    \u0275\u0275template(4, MeetingsComponent_div_108_button_4_Template, 9, 3, "button", 98)(5, MeetingsComponent_div_108_div_5_Template, 2, 0, "div", 99);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r0.calendarDates);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r0.meetingsForDate(ctx_r0.selectedDate));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.meetingsForDate(ctx_r0.selectedDate).length);
  }
}
function MeetingsComponent_div_115_div_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 117)(1, "p", 118);
    \u0275\u0275text(2, "AI-generated summary");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p", 119);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const m_r14 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(m_r14.summary);
  }
}
function MeetingsComponent_div_115_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 109)(1, "div", 110)(2, "span", 111);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(3, "svg", 14);
    \u0275\u0275element(4, "circle", 112)(5, "path", 113);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(6, "div", 79)(7, "p", 81);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "p", 106);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "button", 114);
    \u0275\u0275listener("click", function MeetingsComponent_div_115_Template_button_click_11_listener() {
      const m_r14 = \u0275\u0275restoreView(_r13).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleRecording(m_r14));
    });
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "button", 114);
    \u0275\u0275listener("click", function MeetingsComponent_div_115_Template_button_click_13_listener() {
      const m_r14 = \u0275\u0275restoreView(_r13).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.downloadRecording(m_r14));
    });
    \u0275\u0275text(14, "Download");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "button", 115);
    \u0275\u0275listener("click", function MeetingsComponent_div_115_Template_button_click_15_listener() {
      const m_r14 = \u0275\u0275restoreView(_r13).$implicit;
      return \u0275\u0275resetView(m_r14.open = !m_r14.open);
    });
    \u0275\u0275text(16);
    \u0275\u0275elementEnd()();
    \u0275\u0275template(17, MeetingsComponent_div_115_div_17_Template, 5, 1, "div", 116);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r14 = ctx.$implicit;
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate(m_r14.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", m_r14.when, " \xB7 ", m_r14.duration, "");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r14.playing ? "Pause" : "Play");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(m_r14.open ? "Hide summary" : "AI summary");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", m_r14.open);
  }
}
function MeetingsComponent_div_116_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 120);
    \u0275\u0275listener("click", function MeetingsComponent_div_116_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.cancelMeeting = null);
    });
    \u0275\u0275elementStart(1, "section", 121);
    \u0275\u0275listener("click", function MeetingsComponent_div_116_Template_section_click_1_listener($event) {
      \u0275\u0275restoreView(_r15);
      return \u0275\u0275resetView($event.stopPropagation());
    });
    \u0275\u0275elementStart(2, "span", 122);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(3, "svg", 123);
    \u0275\u0275element(4, "path", 124);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(5, "h2", 125);
    \u0275\u0275text(6, "Cancel meeting?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 126);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(9, "div", 40)(10, "button", 127);
    \u0275\u0275listener("click", function MeetingsComponent_div_116_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.cancelMeeting = null);
    });
    \u0275\u0275text(11, "Keep meeting");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 128);
    \u0275\u0275listener("click", function MeetingsComponent_div_116_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r15);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.confirmCancel());
    });
    \u0275\u0275text(13, "Cancel meeting");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275textInterpolate1("", ctx_r0.cancelMeeting.title, " will be removed from your schedule.");
  }
}
function MeetingsComponent_div_117_span_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 175);
    \u0275\u0275element(1, "span", 176);
    \u0275\u0275text(2, "Recording");
    \u0275\u0275elementEnd();
  }
}
function MeetingsComponent_div_117_span_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 177);
    \u0275\u0275element(1, "span", 178);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.recordingTimeLabel());
  }
}
function MeetingsComponent_div_117_div_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 179);
    \u0275\u0275element(1, "video", 180, 0);
    \u0275\u0275elementStart(3, "div", 181);
    \u0275\u0275element(4, "span", 182);
    \u0275\u0275text(5, "You are presenting");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 183);
    \u0275\u0275listener("click", function MeetingsComponent_div_117_div_17_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r17);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.toggleSharing());
    });
    \u0275\u0275text(7, "Stop sharing");
    \u0275\u0275elementEnd()();
  }
}
function MeetingsComponent_div_117_p_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 184);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.screenError);
  }
}
function MeetingsComponent_div_117_div_20_ng_container_1_video_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "video", 191, 1);
  }
}
function MeetingsComponent_div_117_div_20_ng_container_1_div_2_span_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 195);
  }
}
function MeetingsComponent_div_117_div_20_ng_container_1_div_2_span_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 196);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const person_r18 = \u0275\u0275nextContext(3).$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.initials(person_r18));
  }
}
function MeetingsComponent_div_117_div_20_ng_container_1_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 192);
    \u0275\u0275template(1, MeetingsComponent_div_117_div_20_ng_container_1_div_2_span_1_Template, 1, 0, "span", 193)(2, MeetingsComponent_div_117_div_20_ng_container_1_div_2_span_2_Template, 2, 1, "span", 194);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const i_r19 = \u0275\u0275nextContext(2).index;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r0.participantTone(i_r19));
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.cameraOn && !ctx_r0.localStream);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.cameraOn);
  }
}
function MeetingsComponent_div_117_div_20_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275template(1, MeetingsComponent_div_117_div_20_ng_container_1_video_1_Template, 2, 0, "video", 189)(2, MeetingsComponent_div_117_div_20_ng_container_1_div_2_Template, 3, 3, "div", 190);
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.cameraOn);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", !ctx_r0.cameraOn || !ctx_r0.localStream);
  }
}
function MeetingsComponent_div_117_div_20_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainerStart(0);
    \u0275\u0275elementStart(1, "div", 197)(2, "span", 198);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementContainerEnd();
  }
  if (rf & 2) {
    const ctx_r19 = \u0275\u0275nextContext();
    const person_r18 = ctx_r19.$implicit;
    const i_r19 = ctx_r19.index;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngClass", ctx_r0.participantTone(i_r19));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.initials(person_r18));
  }
}
function MeetingsComponent_div_117_div_20_span_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 199);
    \u0275\u0275text(1, "\u25CF muted");
    \u0275\u0275elementEnd();
  }
}
function MeetingsComponent_div_117_div_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 185);
    \u0275\u0275template(1, MeetingsComponent_div_117_div_20_ng_container_1_Template, 3, 2, "ng-container", 186)(2, MeetingsComponent_div_117_div_20_ng_container_2_Template, 4, 2, "ng-container", 186);
    \u0275\u0275elementStart(3, "p", 187);
    \u0275\u0275text(4);
    \u0275\u0275template(5, MeetingsComponent_div_117_div_20_span_5_Template, 2, 0, "span", 188);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const person_r18 = ctx.$implicit;
    const i_r19 = ctx.index;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("ngClass", ctx_r0.roomLayout === "speaker" && i_r19 > 0 ? "hidden" : "");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", i_r19 === 0);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", i_r19 > 0);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", person_r18, " ");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", i_r19 === 0 && !ctx_r0.micOn);
  }
}
function MeetingsComponent_div_117_p_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 184);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.cameraError);
  }
}
function MeetingsComponent_div_117_p_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 200);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.micError);
  }
}
function MeetingsComponent_div_117__svg_path_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "path", 201);
  }
}
function MeetingsComponent_div_117__svg_path_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "path", 201);
  }
}
function MeetingsComponent_div_117_aside_64_div_6_div_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "p", 213);
    \u0275\u0275text(2);
    \u0275\u0275elementStart(3, "span", 214);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "p", 215);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const message_r23 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", message_r23.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(message_r23.time);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(message_r23.text);
  }
}
function MeetingsComponent_div_117_aside_64_div_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 207)(1, "div", 208);
    \u0275\u0275template(2, MeetingsComponent_div_117_aside_64_div_6_div_2_Template, 7, 3, "div", 209);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "form", 210);
    \u0275\u0275listener("ngSubmit", function MeetingsComponent_div_117_aside_64_div_6_Template_form_ngSubmit_3_listener() {
      \u0275\u0275restoreView(_r22);
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.sendRoomChat());
    });
    \u0275\u0275elementStart(4, "input", 211);
    \u0275\u0275twoWayListener("ngModelChange", function MeetingsComponent_div_117_aside_64_div_6_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r22);
      const ctx_r0 = \u0275\u0275nextContext(3);
      \u0275\u0275twoWayBindingSet(ctx_r0.chatDraft, $event) || (ctx_r0.chatDraft = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "button", 212);
    \u0275\u0275text(6, "Send");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngForOf", ctx_r0.roomChat);
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.chatDraft);
  }
}
function MeetingsComponent_div_117_aside_64_div_7_div_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 218)(1, "span", 219);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 220);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 221);
    \u0275\u0275text(6, "In call");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const person_r24 = ctx.$implicit;
    const i_r25 = ctx.index;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.participantTone(i_r25));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.initials(person_r24));
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(person_r24);
  }
}
function MeetingsComponent_div_117_aside_64_div_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 216);
    \u0275\u0275template(1, MeetingsComponent_div_117_aside_64_div_7_div_1_Template, 7, 3, "div", 217);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.roomParticipants);
  }
}
function MeetingsComponent_div_117_aside_64_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "aside", 202)(1, "header", 203)(2, "h3", 93);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "button", 204);
    \u0275\u0275listener("click", function MeetingsComponent_div_117_aside_64_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r21);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.roomPanel = null);
    });
    \u0275\u0275text(5, "\xD7");
    \u0275\u0275elementEnd()();
    \u0275\u0275template(6, MeetingsComponent_div_117_aside_64_div_6_Template, 7, 2, "div", 205)(7, MeetingsComponent_div_117_aside_64_div_7_Template, 2, 1, "div", 206);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.roomPanel === "chat" ? "In-call messages" : "People");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngIf", ctx_r0.roomPanel === "chat");
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.roomPanel === "people");
  }
}
function MeetingsComponent_div_117_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 129)(1, "section", 130)(2, "div", 131)(3, "header", 132)(4, "div", 133)(5, "p", 134);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 135);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 136);
    \u0275\u0275template(10, MeetingsComponent_div_117_span_10_Template, 3, 0, "span", 137)(11, MeetingsComponent_div_117_span_11_Template, 3, 1, "span", 138);
    \u0275\u0275elementStart(12, "button", 139);
    \u0275\u0275listener("click", function MeetingsComponent_div_117_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleCaptions());
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(13, "svg", 43);
    \u0275\u0275element(14, "rect", 140)(15, "path", 141);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(16, "main", 142);
    \u0275\u0275template(17, MeetingsComponent_div_117_div_17_Template, 8, 0, "div", 143)(18, MeetingsComponent_div_117_p_18_Template, 2, 1, "p", 144);
    \u0275\u0275elementStart(19, "div", 145);
    \u0275\u0275template(20, MeetingsComponent_div_117_div_20_Template, 6, 5, "div", 146);
    \u0275\u0275elementEnd();
    \u0275\u0275template(21, MeetingsComponent_div_117_p_21_Template, 2, 1, "p", 144)(22, MeetingsComponent_div_117_p_22_Template, 2, 1, "p", 147);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "footer", 148)(24, "p", 149);
    \u0275\u0275text(25, "10:32 AM");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "div", 150)(27, "button", 151);
    \u0275\u0275listener("click", function MeetingsComponent_div_117_Template_button_click_27_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleMic());
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(28, "svg", 123);
    \u0275\u0275element(29, "rect", 152)(30, "path", 153);
    \u0275\u0275template(31, MeetingsComponent_div_117__svg_path_31_Template, 1, 0, "path", 154);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(32, "button", 155);
    \u0275\u0275listener("click", function MeetingsComponent_div_117_Template_button_click_32_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleCamera());
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(33, "svg", 123);
    \u0275\u0275element(34, "rect", 15)(35, "path", 16);
    \u0275\u0275template(36, MeetingsComponent_div_117__svg_path_36_Template, 1, 0, "path", 154);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(37, "button", 156);
    \u0275\u0275listener("click", function MeetingsComponent_div_117_Template_button_click_37_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleCaptions());
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(38, "svg", 123);
    \u0275\u0275element(39, "rect", 140)(40, "path", 141);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(41, "button", 157);
    \u0275\u0275listener("click", function MeetingsComponent_div_117_Template_button_click_41_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleSharing());
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(42, "svg", 123);
    \u0275\u0275element(43, "rect", 158)(44, "path", 159);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(45, "button", 160);
    \u0275\u0275listener("click", function MeetingsComponent_div_117_Template_button_click_45_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleHand());
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(46, "svg", 123);
    \u0275\u0275element(47, "path", 161);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(48, "button", 162);
    \u0275\u0275listener("click", function MeetingsComponent_div_117_Template_button_click_48_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.togglePanel("people"));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(49, "svg", 123);
    \u0275\u0275element(50, "path", 163);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(51, "button", 164);
    \u0275\u0275listener("click", function MeetingsComponent_div_117_Template_button_click_51_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.togglePanel("chat"));
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(52, "svg", 123);
    \u0275\u0275element(53, "path", 165);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(54, "button", 166);
    \u0275\u0275listener("click", function MeetingsComponent_div_117_Template_button_click_54_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleRecordingControl());
    });
    \u0275\u0275element(55, "span", 167);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(56, "button", 168);
    \u0275\u0275listener("click", function MeetingsComponent_div_117_Template_button_click_56_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.completeMeeting(ctx_r0.activeMeeting));
    });
    \u0275\u0275text(57);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(58, "button", 169);
    \u0275\u0275listener("click", function MeetingsComponent_div_117_Template_button_click_58_listener() {
      \u0275\u0275restoreView(_r16);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.roomLayout = ctx_r0.roomLayout === "grid" ? "speaker" : "grid");
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(59, "svg", 123);
    \u0275\u0275element(60, "rect", 170)(61, "rect", 171)(62, "rect", 172)(63, "rect", 173);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275template(64, MeetingsComponent_div_117_aside_64_Template, 8, 3, "aside", 174);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.roomPanel ? "lg:grid-cols-[minmax(0,1fr)_320px]" : "lg:grid-cols-1");
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.activeMeeting.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r0.activeMeeting.when, " \xB7 ", ctx_r0.roomParticipants.length, " participants");
    \u0275\u0275advance(2);
    \u0275\u0275property("ngIf", ctx_r0.activeMeeting.record);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.recordingOn);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.captionsOn ? "bg-white text-ink" : "bg-white/10 text-white");
    \u0275\u0275advance(5);
    \u0275\u0275property("ngIf", ctx_r0.sharingScreen);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.screenError);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.roomGridClass);
    \u0275\u0275advance();
    \u0275\u0275property("ngForOf", ctx_r0.roomParticipants);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.cameraError && ctx_r0.cameraOn);
    \u0275\u0275advance();
    \u0275\u0275property("ngIf", ctx_r0.micError);
    \u0275\u0275advance(5);
    \u0275\u0275property("ngClass", ctx_r0.micOn ? "bg-white/10 hover:bg-white/20" : "bg-rose text-white");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", !ctx_r0.micOn);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.cameraOn ? "bg-white/10 hover:bg-white/20" : "bg-rose text-white");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngIf", !ctx_r0.cameraOn);
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.captionsOn ? "bg-white text-ink" : "bg-white/10");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", ctx_r0.sharingScreen ? "bg-mint text-ink" : "bg-white/10");
    \u0275\u0275advance(4);
    \u0275\u0275property("ngClass", ctx_r0.handRaised ? "bg-sun text-ink" : "bg-white/10");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r0.roomPanel === "people" ? "bg-white text-ink" : "bg-white/10");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r0.roomPanel === "chat" ? "bg-white text-ink" : "bg-white/10");
    \u0275\u0275advance(3);
    \u0275\u0275property("ngClass", ctx_r0.recordingOn ? "bg-rose text-white" : "bg-white/10");
    \u0275\u0275advance();
    \u0275\u0275property("ngClass", ctx_r0.recordingOn ? "bg-white" : "bg-rose");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.endingMeeting);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.endingMeeting ? "Ending\u2026" : "Leave call");
    \u0275\u0275advance(7);
    \u0275\u0275property("ngIf", ctx_r0.roomPanel);
  }
}
var MeetingsComponent = class _MeetingsComponent {
  constructor(route, meetingService) {
    this.route = route;
    this.meetingService = meetingService;
    this.auth = inject(AuthService);
    this.tenant = inject(TenantService);
    this.form = {
      title: "",
      date: "",
      time: "",
      endTime: "",
      record: true,
      attendees: 4,
      participantNames: [this.auth.currentUser?.name ?? ""],
      location: "Online",
      recurring: "Does not repeat",
      agenda: "",
      description: ""
    };
    this.error = "";
    this.success = "";
    this.today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
    this.activeView = "Schedule";
    this.statusFilter = "All";
    this.search = "";
    this.editingId = null;
    this.cancelMeeting = null;
    this.activeMeeting = null;
    this.meetingModal = false;
    this.selectedDate = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
    this.calendarDates = [];
    this.people = this.tenant.users(this.auth.companyId).filter((u) => u.active).map((u) => u.name);
    this.upcoming = [];
    this.past = [];
    this.micOn = true;
    this.cameraOn = true;
    this.sharingScreen = false;
    this.captionsOn = false;
    this.handRaised = false;
    this.roomPanel = null;
    this.roomLayout = "grid";
    this.localStream = null;
    this.microphoneStream = null;
    this.screenStream = null;
    this.mediaRecorder = null;
    this.recordingCanvas = null;
    this.recordingCanvasStream = null;
    this.recordingVideo = null;
    this.recordingAnimationFrame = null;
    this.recordingOn = false;
    this.recordingSeconds = 0;
    this.recordingTimer = null;
    this.recordingChunks = [];
    this.screenError = "";
    this.cameraError = "";
    this.micError = "";
    this.chatDraft = "";
    this.roomChat = [
      { name: "Rahul Menon", text: "Can we review the sprint goals first?", time: "10:32 AM" },
      { name: "Divya R", text: "I have added the backlog estimates.", time: "10:33 AM" }
    ];
    this.subscription = new Subscription();
    this.endingMeeting = false;
    this.buildCalendar();
  }
  ngOnInit() {
    this.subscription.add(this.meetingService.meetings$.subscribe((meetings) => {
      this.upcoming = meetings.filter((meeting) => meeting.status !== "Completed" && meeting.status !== "Cancelled");
    }));
    this.subscription.add(this.route.queryParams.subscribe((params) => {
      const meetingId = params["join"] || params["schedule"];
      const meetingTitle = params["title"];
      let meeting;
      if (meetingId)
        meeting = this.upcoming.find((item) => item.id === String(meetingId));
      if (!meeting && meetingTitle)
        meeting = this.upcoming.find((item) => item.title.toLowerCase() === String(meetingTitle).toLowerCase());
      if (meeting)
        this.join(meeting);
    }));
  }
  ngOnDestroy() {
    this.subscription.unsubscribe();
    void this.stopRecording(false);
    this.stopScreenShare();
    this.stopLocalPreview();
    this.stopMicrophoneCapture();
  }
  buildCalendar() {
    const start = /* @__PURE__ */ new Date(this.selectedDate + "T12:00:00");
    start.setDate(start.getDate() - 3);
    this.calendarDates = Array.from({ length: 7 }, (_, i) => {
      const date = new Date(start);
      date.setDate(start.getDate() + i);
      return { date: date.toISOString().split("T")[0], day: new Intl.DateTimeFormat("en-US", { weekday: "short" }).format(date), number: date.getDate() };
    });
  }
  selectCalendarDate(date) {
    this.selectedDate = date;
    this.buildCalendar();
  }
  meetingsForDate(date) {
    return this.upcoming.filter((meeting) => meeting.date === date);
  }
  get filteredMeetings() {
    const term = this.search.trim().toLowerCase();
    return this.upcoming.filter((meeting) => (this.statusFilter === "All" || meeting.status === this.statusFilter) && (!term || meeting.title.toLowerCase().includes(term) || meeting.participantNames.some((name) => name.toLowerCase().includes(term))));
  }
  get roomParticipants() {
    if (!this.activeMeeting)
      return [];
    return [myName(), ...this.activeMeeting.participantNames].filter((name, index, all) => all.indexOf(name) === index);
  }
  get roomGridClass() {
    const count = this.roomParticipants.length;
    if (this.roomLayout === "speaker")
      return "grid-cols-1 grid-rows-1";
    if (count <= 1)
      return "grid-cols-1 grid-rows-1";
    if (count === 2)
      return "grid-cols-1 sm:grid-cols-2 grid-rows-2 sm:grid-rows-1";
    if (count <= 4)
      return "grid-cols-2 grid-rows-2";
    if (count <= 6)
      return "grid-cols-2 sm:grid-cols-3 grid-rows-3 sm:grid-rows-2";
    return "grid-cols-3 grid-rows-3";
  }
  initials(name) {
    return name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase();
  }
  participantTone(index) {
    const tones = ["bg-brand text-white", "bg-mint text-ink", "bg-rose text-white", "bg-sun text-ink", "bg-[#4e5d79] text-white", "bg-[#2d5f58] text-white"];
    return tones[index % tones.length];
  }
  get selectedDuration() {
    if (!this.form.time || !this.form.endTime)
      return 0;
    const [startHour, startMinute] = this.form.time.split(":").map(Number);
    const [endHour, endMinute] = this.form.endTime.split(":").map(Number);
    return Math.max(0, endHour * 60 + endMinute - (startHour * 60 + startMinute));
  }
  create() {
    this.error = "";
    this.success = "";
    if (!this.form.title.trim()) {
      this.error = "Enter a meeting title.";
      return;
    }
    if (!this.form.date) {
      this.error = "Select a meeting date.";
      return;
    }
    if (!this.form.time) {
      this.error = "Select a start time.";
      return;
    }
    if (!this.form.endTime) {
      this.error = "Select an end time.";
      return;
    }
    if (this.form.date < this.today) {
      this.error = "Meeting date cannot be in the past.";
      return;
    }
    if (this.selectedDuration <= 0) {
      this.error = "End time must be after the start time.";
      return;
    }
    const conflict = this.upcoming.find((meeting2) => meeting2.id !== this.editingId && meeting2.date === this.form.date && meeting2.time < this.form.endTime && meeting2.endTime > this.form.time);
    if (conflict) {
      this.error = `Time conflicts with \u201C${conflict.title}\u201D. Choose another slot.`;
      return;
    }
    const date = /* @__PURE__ */ new Date(`${this.form.date}T${this.form.time}`);
    const end = /* @__PURE__ */ new Date(`${this.form.date}T${this.form.endTime}`);
    const dateLabel = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(date);
    const startLabel = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" }).format(date);
    const endLabel = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" }).format(end);
    const meeting = {
      id: this.editingId || "",
      title: this.form.title.trim(),
      date: this.form.date,
      time: this.form.time,
      endTime: this.form.endTime,
      when: `${dateLabel}, ${startLabel} \u2013 ${endLabel}`,
      record: this.form.record,
      attendees: this.form.attendees,
      participantNames: [...this.form.participantNames],
      status: "Upcoming",
      location: this.form.location,
      recurring: this.form.recurring,
      agenda: this.form.agenda.trim(),
      description: this.form.description.trim(),
      link: `https://meet.smarthrms.local/${this.form.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`
    };
    if (this.editingId) {
      const index = this.upcoming.findIndex((item) => item.id === this.editingId);
      if (index >= 0)
        this.upcoming[index] = meeting;
      this.success = "Meeting details updated.";
    } else {
      this.upcoming.unshift(meeting);
      this.success = "Meeting scheduled and a join link was created.";
    }
    void this.meetingService.save(meeting).then(() => this.resetForm()).catch((e) => this.error = e.message);
  }
  edit(meeting) {
    this.editingId = meeting.id;
    this.form = {
      title: meeting.title,
      date: meeting.date,
      time: meeting.time,
      endTime: meeting.endTime,
      record: meeting.record,
      attendees: meeting.attendees,
      participantNames: [...meeting.participantNames],
      location: meeting.location,
      recurring: meeting.recurring,
      agenda: meeting.agenda || "",
      description: meeting.description || ""
    };
    this.error = "";
    this.success = "Editing meeting details.";
  }
  resetForm() {
    this.editingId = null;
    this.form = { title: "", date: "", time: "", endTime: "", record: true, attendees: 4, participantNames: [this.auth.currentUser?.name ?? ""], location: "Online", recurring: "Does not repeat", agenda: "", description: "" };
  }
  cancelEdit() {
    this.resetForm();
    this.success = "";
  }
  toggleParticipant(name) {
    this.form.participantNames = this.form.participantNames.includes(name) ? this.form.participantNames.filter((person) => person !== name) : [...this.form.participantNames, name];
  }
  join(meeting) {
    this.activeMeeting = meeting;
    this.endingMeeting = false;
    this.recordingOn = false;
    this.recordingSeconds = 0;
    meeting.status = "Live";
    void this.meetingService.join(meeting.id);
    this.micOn = true;
    this.cameraOn = true;
    this.sharingScreen = false;
    this.captionsOn = false;
    this.handRaised = false;
    this.roomPanel = null;
    this.startLocalPreview();
  }
  leaveMeeting() {
    void this.stopRecording(false);
    this.stopScreenShare();
    this.activeMeeting = null;
    this.stopLocalPreview();
    this.stopMicrophoneCapture();
    this.recordingOn = false;
  }
  completeMeeting(meeting) {
    return __async(this, null, function* () {
      if (this.endingMeeting)
        return;
      this.endingMeeting = true;
      try {
        if (this.recordingOn) {
          yield this.stopRecording(true, meeting);
        }
        meeting.status = "Completed";
        this.upcoming = this.upcoming.filter((item) => item.id !== meeting.id);
        yield this.meetingService.complete(meeting.id);
      } finally {
        this.stopScreenShare();
        this.stopLocalPreview();
        this.stopMicrophoneCapture();
        this.stopRecordingVideoCapture();
        this.recordingOn = false;
        this.recordingSeconds = 0;
        this.recordingChunks = [];
        this.activeMeeting = null;
        this.roomPanel = null;
        this.endingMeeting = false;
      }
    });
  }
  copyLink(meeting) {
    if (!meeting.link)
      return;
    void navigator.clipboard?.writeText(meeting.link);
    this.success = "Meeting link copied.";
  }
  askCancel(meeting) {
    this.cancelMeeting = meeting;
  }
  confirmCancel() {
    if (!this.cancelMeeting)
      return;
    this.cancelMeeting.status = "Cancelled";
    this.upcoming = this.upcoming.filter((meeting) => meeting.id !== this.cancelMeeting?.id);
    void this.meetingService.cancel(this.cancelMeeting.id);
    this.success = `${this.cancelMeeting.title} was cancelled.`;
    this.cancelMeeting = null;
  }
  toggleRecording(recording) {
    this.past.forEach((item) => {
      if (item !== recording)
        item.playing = false;
    });
    recording.playing = !recording.playing;
    if (recording.playing && recording.mediaUrl)
      window.open(recording.mediaUrl, "_blank", "noopener,noreferrer");
  }
  downloadRecording(recording) {
    if (recording.mediaUrl) {
      const link2 = document.createElement("a");
      link2.href = recording.mediaUrl;
      link2.download = `${recording.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.webm`;
      link2.click();
      return;
    }
    const blob = new Blob([`Meeting recording: ${recording.title}
Duration: ${recording.duration}

${recording.summary}`], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${recording.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  }
  toggleMic() {
    this.micOn = !this.micOn;
    this.microphoneStream?.getAudioTracks().forEach((track) => {
      track.enabled = this.micOn;
    });
  }
  toggleCamera() {
    this.cameraOn = !this.cameraOn;
    if (this.cameraOn)
      void this.startLocalPreview();
    else
      this.stopLocalPreview();
  }
  toggleSharing() {
    return __async(this, null, function* () {
      if (this.sharingScreen) {
        this.stopScreenShare();
        return;
      }
      const mediaDevices = navigator.mediaDevices;
      if (!mediaDevices?.getDisplayMedia) {
        this.screenError = "Screen sharing is not supported in this browser.";
        return;
      }
      try {
        this.screenStream = yield mediaDevices.getDisplayMedia({ video: true, audio: true });
        this.sharingScreen = true;
        this.screenError = "";
        const track = this.screenStream?.getVideoTracks()[0];
        track?.addEventListener("ended", () => this.stopScreenShare(), { once: true });
        setTimeout(() => {
          if (this.screenVideo) {
            this.screenVideo.nativeElement.srcObject = this.screenStream;
            this.screenVideo.nativeElement.play().catch(() => {
            });
          }
        });
      } catch {
        this.sharingScreen = false;
        this.screenError = "Screen sharing was cancelled or permission was denied.";
      }
    });
  }
  toggleCaptions() {
    this.captionsOn = !this.captionsOn;
  }
  toggleHand() {
    this.handRaised = !this.handRaised;
  }
  togglePanel(panel) {
    this.roomPanel = this.roomPanel === panel ? null : panel;
  }
  sendRoomChat() {
    const text = this.chatDraft.trim();
    if (!text)
      return;
    this.roomChat.push({ name: myName(), text, time: new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit" }).format(/* @__PURE__ */ new Date()) });
    this.chatDraft = "";
  }
  startLocalPreview() {
    return __async(this, null, function* () {
      if (!this.cameraOn)
        return;
      if (!navigator.mediaDevices?.getUserMedia) {
        this.cameraError = "Camera preview is not supported in this browser.";
        return;
      }
      try {
        this.localStream = yield navigator.mediaDevices.getUserMedia({
          video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: "user" },
          audio: false
        });
        this.cameraError = "";
        setTimeout(() => {
          if (!this.localVideo)
            return;
          const video = this.localVideo.nativeElement;
          video.srcObject = this.localStream;
          video.play().catch(() => {
          });
        });
      } catch {
        this.cameraError = "Camera permission was not granted or no camera is available.";
      }
    });
  }
  stopLocalPreview() {
    this.localStream?.getTracks().forEach((track) => track.stop());
    this.localStream = null;
    if (this.localVideo)
      this.localVideo.nativeElement.srcObject = null;
  }
  stopMicrophoneCapture() {
    this.microphoneStream?.getTracks().forEach((track) => track.stop());
    this.microphoneStream = null;
  }
  minutesLabel(start, end) {
    const [startHour, startMinute] = start.split(":").map(Number);
    const [endHour, endMinute] = end.split(":").map(Number);
    return Math.max(0, endHour * 60 + endMinute - (startHour * 60 + startMinute));
  }
  meetingParticipantCount(meeting) {
    return [myName(), ...meeting.participantNames].filter((name, index, all) => all.indexOf(name) === index).length;
  }
  toggleRecordingControl() {
    return __async(this, null, function* () {
      if (this.recordingOn) {
        yield this.stopRecording(true);
      } else {
        yield this.startRecording();
      }
    });
  }
  startRecording() {
    return __async(this, null, function* () {
      if (!this.activeMeeting)
        return;
      if (!("MediaRecorder" in window)) {
        this.micError = "Recording is not supported in this browser.";
        return;
      }
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          this.micError = "Microphone access is not supported in this browser.";
          return;
        }
        if (!this.microphoneStream || !this.microphoneStream.getAudioTracks().some((track) => track.readyState === "live")) {
          this.microphoneStream = yield navigator.mediaDevices.getUserMedia({
            audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
            video: false
          });
        }
        this.microphoneStream.getAudioTracks().forEach((track) => {
          track.enabled = this.micOn;
        });
        this.micError = "";
        const audioTracks = this.microphoneStream.getAudioTracks().filter((track) => track.readyState === "live");
        if (!audioTracks.length) {
          this.micError = "No live microphone track is available. Check microphone permission and try again.";
          return;
        }
        const videoSource = this.startRecordingVideoCapture();
        const videoTracks = videoSource?.getVideoTracks().filter((track) => track.readyState === "live") || [];
        if (!videoTracks.length) {
          this.stopRecordingVideoCapture();
          this.micError = "Video recording is not supported in this browser.";
          return;
        }
        const recordingStream = new MediaStream([...videoTracks, ...audioTracks]);
        this.recordingChunks = [];
        const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9,opus") ? "video/webm;codecs=vp9,opus" : MediaRecorder.isTypeSupported("video/webm;codecs=vp8,opus") ? "video/webm;codecs=vp8,opus" : "video/webm";
        this.mediaRecorder = new MediaRecorder(recordingStream, { mimeType });
        this.mediaRecorder.ondataavailable = (event) => {
          if (event.data.size > 0)
            this.recordingChunks.push(event.data);
        };
        this.mediaRecorder.start(1e3);
        this.recordingOn = true;
        this.recordingSeconds = 0;
        this.recordingTimer = setInterval(() => this.recordingSeconds++, 1e3);
        this.error = "";
        this.success = "Meeting recording started.";
      } catch (error) {
        this.stopRecordingVideoCapture();
        this.micError = error instanceof DOMException && error.name === "NotAllowedError" ? "Microphone permission was denied. Allow microphone access and try recording again." : "Unable to access the microphone or start recording.";
      }
    });
  }
  startRecordingVideoCapture() {
    const canvas = document.createElement("canvas");
    canvas.width = 1280;
    canvas.height = 720;
    const stream = canvas.captureStream?.(15) || null;
    if (!stream)
      return null;
    const video = document.createElement("video");
    video.muted = true;
    video.playsInline = true;
    this.recordingCanvas = canvas;
    this.recordingCanvasStream = stream;
    this.recordingVideo = video;
    this.drawRecordingFrame();
    return stream;
  }
  drawRecordingFrame() {
    const canvas = this.recordingCanvas;
    const video = this.recordingVideo;
    const context = canvas?.getContext("2d");
    if (!canvas || !video || !context || !this.activeMeeting)
      return;
    context.fillStyle = "#202124";
    context.fillRect(0, 0, canvas.width, canvas.height);
    const screenStream = this.screenStream?.getVideoTracks().some((track) => track.readyState === "live") ? this.screenStream : null;
    const cameraStream = this.localStream?.getVideoTracks().some((track) => track.readyState === "live") ? this.localStream : null;
    const source = screenStream || cameraStream;
    if (video.srcObject !== source) {
      video.srcObject = source;
      if (source)
        video.play().catch(() => {
        });
    }
    if (source && video.readyState >= 2 && video.videoWidth && video.videoHeight) {
      const isScreenShare = source === screenStream;
      const scale = isScreenShare ? Math.min(canvas.width / video.videoWidth, canvas.height / video.videoHeight) : Math.max(canvas.width / video.videoWidth, canvas.height / video.videoHeight);
      const width = video.videoWidth * scale;
      const height = video.videoHeight * scale;
      context.drawImage(video, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
    } else {
      context.fillStyle = "#ffffff";
      context.font = "bold 42px sans-serif";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText(this.activeMeeting.title, canvas.width / 2, canvas.height / 2, canvas.width - 80);
    }
    this.recordingAnimationFrame = requestAnimationFrame(() => this.drawRecordingFrame());
  }
  stopRecordingVideoCapture() {
    if (this.recordingAnimationFrame !== null)
      cancelAnimationFrame(this.recordingAnimationFrame);
    this.recordingAnimationFrame = null;
    this.recordingCanvasStream?.getTracks().forEach((track) => track.stop());
    this.recordingCanvasStream = null;
    if (this.recordingVideo) {
      this.recordingVideo.pause();
      this.recordingVideo.srcObject = null;
    }
    this.recordingVideo = null;
    this.recordingCanvas = null;
  }
  stopRecording(saveToLibrary, meeting) {
    return __async(this, null, function* () {
      if (!this.recordingOn || !this.mediaRecorder) {
        this.recordingOn = false;
        this.stopRecordingTimer();
        this.stopRecordingVideoCapture();
        return;
      }
      const recorder = this.mediaRecorder;
      yield new Promise((resolve) => {
        let settled = false;
        const finish = () => {
          if (settled)
            return;
          settled = true;
          const recorderMeeting = meeting || this.activeMeeting;
          const blob = new Blob(this.recordingChunks, { type: recorder.mimeType || "video/webm" });
          if (saveToLibrary && recorderMeeting && blob.size > 0) {
            const mediaUrl = URL.createObjectURL(blob);
            this.past.unshift({
              id: Date.now(),
              title: recorderMeeting.title,
              when: recorderMeeting.when,
              duration: this.formatRecordingDuration(this.recordingSeconds),
              summary: recorderMeeting.agenda || recorderMeeting.description || "Meeting recording saved. AI summary will be generated when the recording is processed.",
              open: false,
              playing: false,
              mediaUrl
            });
          }
          this.recordingChunks = [];
          resolve();
        };
        recorder.onstop = finish;
        const timeout = setTimeout(finish, 1500);
        recorder.ondataavailable = (event) => {
          if (event.data.size > 0)
            this.recordingChunks.push(event.data);
        };
        try {
          if (recorder.state !== "inactive")
            recorder.stop();
          else
            finish();
        } catch {
          finish();
        } finally {
          setTimeout(() => clearTimeout(timeout), 1600);
        }
      });
      this.mediaRecorder = null;
      this.recordingOn = false;
      this.stopRecordingTimer();
      this.stopRecordingVideoCapture();
    });
  }
  stopRecordingTimer() {
    if (this.recordingTimer)
      clearInterval(this.recordingTimer);
    this.recordingTimer = null;
  }
  formatRecordingDuration(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return minutes > 0 ? `${minutes}m ${remainingSeconds}s` : `${remainingSeconds}s`;
  }
  recordingTimeLabel() {
    const minutes = Math.floor(this.recordingSeconds / 60);
    const seconds = this.recordingSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }
  stopScreenShare() {
    this.screenStream?.getTracks().forEach((track) => track.stop());
    this.screenStream = null;
    this.sharingScreen = false;
    if (this.screenVideo)
      this.screenVideo.nativeElement.srcObject = null;
  }
  static {
    this.\u0275fac = function MeetingsComponent_Factory(t) {
      return new (t || _MeetingsComponent)(\u0275\u0275directiveInject(ActivatedRoute), \u0275\u0275directiveInject(MeetingService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MeetingsComponent, selectors: [["app-meetings"]], viewQuery: function MeetingsComponent_Query(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275viewQuery(_c0, 5);
        \u0275\u0275viewQuery(_c1, 5);
      }
      if (rf & 2) {
        let _t;
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.localVideo = _t.first);
        \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.screenVideo = _t.first);
      }
    }, decls: 118, vars: 31, consts: [["screenVideo", ""], ["localVideo", ""], [1, "mx-auto", "space-y-5"], [1, "flex", "flex-col", "gap-3", "sm:flex-row", "sm:items-end", "sm:justify-between"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.18em]", "text-brand"], [1, "mt-1", "font-display", "text-3xl", "font-extrabold"], [1, "mt-1", "text-sm", "text-ink/50"], [1, "w-fit", "rounded-full", "border", "border-ink/10", "bg-white", "px-4", "py-2", "text-xs", "font-bold", "text-ink/55"], ["class", "rounded-2xl border border-rose/10 bg-rose/10 px-4 py-3 text-sm font-bold text-rose", "role", "alert", 4, "ngIf"], ["class", "rounded-2xl border border-mint/20 bg-mint/15 px-4 py-3 text-sm font-bold text-ink", "role", "status", 4, "ngIf"], [1, "grid", "gap-5", "xl:grid-cols-[390px_1fr]"], [1, "h-fit", "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "sm:p-6", 3, "ngSubmit"], [1, "flex", "items-center", "gap-3"], [1, "grid", "h-11", "w-11", "place-items-center", "rounded-2xl", "bg-brand-soft", "text-brand"], ["fill", "none", "stroke", "currentColor", "stroke-width", "1.9", "viewBox", "0 0 24 24", 1, "h-5", "w-5"], ["x", "3", "y", "6", "width", "13", "height", "12", "rx", "2"], ["d", "M16 10l5-3v10l-5-3"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.16em]", "text-brand"], [1, "font-display", "text-xl", "font-extrabold"], [1, "mt-5", "block", "text-sm", "font-bold"], ["name", "title", "maxlength", "80", "placeholder", "Team sync", 1, "input", "mt-1.5", 3, "ngModelChange", "ngModel"], [1, "mt-4", "grid", "grid-cols-1", "gap-3", "sm:grid-cols-2"], [1, "block", "text-sm", "font-bold"], ["type", "date", "name", "date", 1, "input", "mt-1.5", 3, "ngModelChange", "ngModel", "min"], ["type", "time", "name", "time", 1, "input", "mt-1.5", 3, "ngModelChange", "ngModel"], ["type", "time", "name", "endTime", 1, "input", "mt-1.5", 3, "ngModelChange", "ngModel"], ["name", "recurring", 1, "input", "mt-1.5", 3, "ngModelChange", "ngModel"], [1, "mt-4", "block", "text-sm", "font-bold"], ["name", "location", 1, "input", "mt-1.5", 3, "ngModelChange", "ngModel"], [1, "mt-4"], [1, "text-sm", "font-bold"], [1, "mt-2", "max-h-28", "space-y-1", "overflow-y-auto", "rounded-xl", "border", "border-ink/10", "bg-paper", "p-2"], ["class", "flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-xs font-bold hover:bg-white", 4, "ngFor", "ngForOf"], ["rows", "2", "name", "agenda", "placeholder", "Topics and desired outcomes", 1, "input", "mt-1.5", "resize-none", 3, "ngModelChange", "ngModel"], ["rows", "2", "name", "description", "placeholder", "Optional meeting details", 1, "input", "mt-1.5", "resize-none", 3, "ngModelChange", "ngModel"], [1, "mt-4", "flex", "items-center", "gap-3", "rounded-xl", "border", "border-ink/10", "bg-paper", "p-3", "text-sm", "font-bold"], ["type", "checkbox", "name", "record", 1, "h-4", "w-4", "accent-brand", 3, "ngModelChange", "ngModel"], [1, "flex-1"], [1, "text-xs", "text-ink/40"], ["class", "mt-3 flex items-center justify-between rounded-xl bg-brand-soft/50 px-3 py-2 text-xs", 4, "ngIf"], [1, "mt-5", "flex", "gap-2"], ["type", "button", "class", "btn-ghost flex-1", 3, "click", 4, "ngIf"], ["type", "submit", 1, "btn-brand", "flex-1", "py-3"], ["fill", "none", "stroke", "currentColor", "stroke-width", "2", "viewBox", "0 0 24 24", 1, "h-4", "w-4"], ["d", "M12 5v14M5 12h14"], [1, "min-w-0", "space-y-5"], [1, "rounded-[28px]", "border", "border-ink/10", "bg-white", "p-5", "shadow-[0_16px_40px_rgba(23,19,46,.05)]", "sm:p-6"], [1, "flex", "flex-col", "gap-4", "lg:flex-row", "lg:items-center", "lg:justify-between"], [1, "mt-1", "font-display", "text-xl", "font-extrabold"], [1, "flex", "flex-wrap", "items-center", "gap-2"], [1, "flex", "rounded-xl", "bg-paper", "p-1"], ["class", "rounded-lg px-3 py-2 text-xs font-extrabold", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], [1, "relative", "w-full", "sm:w-auto"], ["fill", "none", "stroke", "currentColor", "stroke-width", "2", "viewBox", "0 0 24 24", 1, "absolute", "left-3", "top-1/2", "h-4", "w-4", "-translate-y-1/2", "text-ink/35"], ["cx", "11", "cy", "11", "r", "7"], ["d", "M20 20l-4-4"], ["name", "search", "placeholder", "Search", 1, "input", "py-2", "pl-9", 3, "ngModelChange", "ngModel"], ["name", "statusFilter", 1, "input", "!w-full", "py-2", "sm:!w-auto", 3, "ngModelChange", "ngModel"], ["class", "mt-4 space-y-2", 4, "ngIf"], ["class", "mt-4", 4, "ngIf"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.16em]", "text-rose"], ["class", "mt-4 rounded-2xl border border-ink/5 bg-paper p-4", 4, "ngFor", "ngForOf"], ["class", "fixed inset-0 z-50 grid place-items-center bg-ink/60 p-4 backdrop-blur-md", 3, "click", 4, "ngIf"], ["class", "fixed inset-0 z-50 bg-[#202124] text-white", 4, "ngIf"], ["role", "alert", 1, "rounded-2xl", "border", "border-rose/10", "bg-rose/10", "px-4", "py-3", "text-sm", "font-bold", "text-rose"], ["role", "status", 1, "rounded-2xl", "border", "border-mint/20", "bg-mint/15", "px-4", "py-3", "text-sm", "font-bold", "text-ink"], [1, "flex", "cursor-pointer", "items-center", "gap-2", "rounded-lg", "px-2", "py-1.5", "text-xs", "font-bold", "hover:bg-white"], ["type", "checkbox", 1, "h-4", "w-4", "accent-brand", 3, "change", "checked"], [1, "grid", "h-7", "w-7", "place-items-center", "rounded-lg", "bg-brand-soft", "text-[10px]", "text-brand"], [1, "mt-3", "flex", "items-center", "justify-between", "rounded-xl", "bg-brand-soft/50", "px-3", "py-2", "text-xs"], [1, "font-bold", "text-ink/55"], [1, "font-extrabold", "text-brand"], ["type", "button", 1, "btn-ghost", "flex-1", 3, "click"], [1, "rounded-lg", "px-3", "py-2", "text-xs", "font-extrabold", 3, "click", "ngClass"], [1, "mt-4", "space-y-2"], ["class", "group flex flex-wrap items-center gap-2 rounded-2xl border border-ink/5 bg-paper p-3 transition hover:border-brand/10 hover:bg-brand-soft/20 sm:flex-nowrap sm:gap-3", 4, "ngFor", "ngForOf"], ["class", "grid min-h-52 place-items-center rounded-2xl border border-dashed border-ink/10 bg-paper/50 text-center", 4, "ngIf"], [1, "group", "flex", "flex-wrap", "items-center", "gap-2", "rounded-2xl", "border", "border-ink/5", "bg-paper", "p-3", "transition", "hover:border-brand/10", "hover:bg-brand-soft/20", "sm:flex-nowrap", "sm:gap-3"], [1, "grid", "h-12", "w-12", "shrink-0", "place-items-center", "rounded-2xl", 3, "ngClass"], [1, "min-w-0", "flex-1", "basis-[calc(100%-3.5rem)]", "sm:basis-auto"], [1, "flex", "items-center", "gap-2"], [1, "truncate", "font-extrabold"], ["class", "rounded-full bg-rose/15 px-2 py-0.5 text-[10px] font-extrabold text-rose", 4, "ngIf"], [1, "mt-0.5", "text-xs", "text-ink/55"], ["aria-label", "Copy meeting link", 1, "hidden", "h-9", "w-9", "place-items-center", "rounded-xl", "bg-white", "text-ink/45", "shadow-sm", "transition", "hover:text-brand", "sm:grid", 3, "click"], ["x", "8", "y", "8", "width", "12", "height", "12", "rx", "2"], ["d", "M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2"], ["aria-label", "Edit meeting", 1, "grid", "h-9", "w-9", "place-items-center", "rounded-xl", "bg-white", "text-ink/45", "shadow-sm", "transition", "hover:text-brand", 3, "click"], ["d", "M12 20h9M16.5 3.5a2.1 2.1 0 013 3L8 18l-4 1 1-4z"], [1, "btn-brand", "!px-4", "!py-2", 3, "click"], ["aria-label", "Cancel meeting", 1, "grid", "h-9", "w-9", "shrink-0", "place-items-center", "rounded-xl", "text-ink/35", "opacity-100", "transition", "hover:bg-rose/10", "hover:text-rose", "sm:opacity-0", "sm:group-hover:opacity-100", 3, "click"], [1, "rounded-full", "bg-rose/15", "px-2", "py-0.5", "text-[10px]", "font-extrabold", "text-rose"], [1, "grid", "min-h-52", "place-items-center", "rounded-2xl", "border", "border-dashed", "border-ink/10", "bg-paper/50", "text-center"], [1, "font-extrabold"], [1, "mt-1", "text-xs", "text-ink/45"], [1, "grid", "grid-cols-7", "gap-2", "rounded-2xl", "bg-paper", "p-2"], ["class", "rounded-xl px-1 py-2 text-center transition", 3, "ngClass", "click", 4, "ngFor", "ngForOf"], [1, "mt-3", "space-y-2"], ["class", "flex w-full items-center gap-3 rounded-2xl border border-ink/5 bg-white p-3 text-left hover:border-brand/15", 3, "click", 4, "ngFor", "ngForOf"], ["class", "rounded-2xl border border-dashed border-ink/10 py-10 text-center text-sm font-bold text-ink/45", 4, "ngIf"], [1, "rounded-xl", "px-1", "py-2", "text-center", "transition", 3, "click", "ngClass"], [1, "block", "text-[9px]", "font-extrabold", "uppercase"], [1, "mt-1", "block", "text-sm", "font-extrabold"], [1, "flex", "w-full", "items-center", "gap-3", "rounded-2xl", "border", "border-ink/5", "bg-white", "p-3", "text-left", "hover:border-brand/15", 3, "click"], [1, "h-10", "w-1", "rounded-full", "bg-brand"], [1, "min-w-0", "flex-1"], [1, "text-xs", "text-ink/50"], [1, "btn-brand", "!px-3", "!py-1.5"], [1, "rounded-2xl", "border", "border-dashed", "border-ink/10", "py-10", "text-center", "text-sm", "font-bold", "text-ink/45"], [1, "mt-4", "rounded-2xl", "border", "border-ink/5", "bg-paper", "p-4"], [1, "flex", "flex-wrap", "items-center", "gap-2", "sm:gap-3"], [1, "grid", "h-11", "w-11", "shrink-0", "place-items-center", "rounded-2xl", "bg-sun/45"], ["cx", "12", "cy", "12", "r", "9"], ["d", "M10 8l6 4-6 4V8z"], [1, "btn-ghost", "!px-2", "!py-2", "text-xs", "sm:!px-3", 3, "click"], [1, "btn-brand", "!px-2", "!py-2", "text-xs", "sm:!px-3", 3, "click"], ["class", "mt-3 rounded-xl border border-brand/10 bg-white p-4", 4, "ngIf"], [1, "mt-3", "rounded-xl", "border", "border-brand/10", "bg-white", "p-4"], [1, "text-xs", "font-bold", "uppercase", "tracking-[0.14em]", "text-brand"], [1, "mt-2", "text-sm", "leading-6", "text-ink/70"], [1, "fixed", "inset-0", "z-50", "grid", "place-items-center", "bg-ink/60", "p-4", "backdrop-blur-md", 3, "click"], [1, "w-full", "max-w-md", "rounded-[28px]", "bg-white", "p-6", "shadow-2xl", 3, "click"], [1, "mx-auto", "grid", "h-12", "w-12", "place-items-center", "rounded-2xl", "bg-rose/15", "text-rose"], ["fill", "none", "stroke", "currentColor", "stroke-width", "2", "viewBox", "0 0 24 24", 1, "h-5", "w-5"], ["d", "M7 7l10 10M17 7L7 17"], [1, "mt-4", "text-center", "font-display", "text-xl", "font-extrabold"], [1, "mt-2", "text-center", "text-sm", "text-ink/55"], [1, "btn-ghost", "flex-1", 3, "click"], [1, "btn-brand", "flex-1", "!bg-rose", 3, "click"], [1, "fixed", "inset-0", "z-50", "bg-[#202124]", "text-white"], [1, "relative", "grid", "h-full", "min-h-0", "grid-cols-1", "overflow-hidden", 3, "ngClass"], [1, "flex", "min-h-0", "flex-col"], [1, "flex", "min-h-16", "shrink-0", "flex-wrap", "items-center", "justify-between", "gap-2", "px-3", "py-2", "sm:px-6"], [1, "min-w-0"], [1, "truncate", "text-sm", "font-extrabold"], [1, "mt-0.5", "text-[11px]", "text-white/50"], [1, "flex", "shrink-0", "items-center", "gap-1.5", "sm:gap-2"], ["class", "flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-bold", 4, "ngIf"], ["class", "flex items-center gap-2 rounded-full bg-rose/15 px-3 py-1.5 text-[11px] font-bold text-white", 4, "ngIf"], ["aria-label", "Toggle captions", 1, "grid", "h-9", "w-9", "place-items-center", "rounded-full", "transition", 3, "click", "ngClass"], ["x", "3", "y", "5", "width", "18", "height", "14", "rx", "3"], ["d", "M7 10h3M7 14h5M14 10h3M14 14h3"], [1, "relative", "min-h-0", "flex-1", "overflow-y-auto", "p-3", "sm:p-5"], ["class", "absolute inset-3 z-20 overflow-hidden rounded-3xl bg-black sm:inset-5", 4, "ngIf"], ["class", "absolute left-1/2 top-4 z-30 -translate-x-1/2 rounded-xl bg-rose px-3 py-2 text-xs font-bold text-white", 4, "ngIf"], [1, "grid", "h-full", "gap-3", 3, "ngClass"], ["class", "relative min-h-28 overflow-hidden rounded-2xl bg-[#303134]", 3, "ngClass", 4, "ngFor", "ngForOf"], ["class", "absolute bottom-3 left-1/2 z-30 -translate-x-1/2 rounded-xl bg-rose px-3 py-2 text-center text-xs font-bold text-white sm:bottom-5", 4, "ngIf"], [1, "flex", "min-h-20", "shrink-0", "flex-wrap", "items-center", "justify-center", "gap-x-3", "gap-y-2", "px-2", "py-2", "sm:h-20", "sm:justify-between", "sm:px-5"], [1, "hidden", "text-xs", "text-white/50", "sm:block"], [1, "flex", "w-full", "max-w-full", "flex-wrap", "items-center", "justify-center", "gap-1.5", "sm:w-auto", "sm:gap-2"], ["aria-label", "Microphone control", 1, "grid", "h-10", "w-10", "shrink-0", "place-items-center", "rounded-full", "transition", "sm:h-11", "sm:w-11", 3, "click", "ngClass"], ["x", "9", "y", "3", "width", "6", "height", "11", "rx", "3"], ["d", "M5 11a7 7 0 0014 0M12 18v3M9 21h6"], ["d", "M3 3l18 18", 4, "ngIf"], ["aria-label", "Camera control", 1, "grid", "h-10", "w-10", "shrink-0", "place-items-center", "rounded-full", "transition", "sm:h-11", "sm:w-11", 3, "click", "ngClass"], ["aria-label", "Captions", 1, "hidden", "h-10", "w-10", "shrink-0", "place-items-center", "rounded-full", "sm:grid", "sm:h-11", "sm:w-11", 3, "click", "ngClass"], ["aria-label", "Present screen", 1, "grid", "h-10", "w-10", "shrink-0", "place-items-center", "rounded-full", "sm:h-11", "sm:w-11", 3, "click", "ngClass"], ["x", "3", "y", "4", "width", "18", "height", "14", "rx", "2"], ["d", "M8 22h8M12 18v4"], ["aria-label", "Raise hand", 1, "hidden", "h-10", "w-10", "shrink-0", "place-items-center", "rounded-full", "sm:grid", "sm:h-11", "sm:w-11", 3, "click", "ngClass"], ["d", "M8 11V6a2 2 0 014 0v4-6a2 2 0 014 0v6-4a2 2 0 014 0v7c0 4-3 7-7 7h-1c-3 0-5-2-7-5l-2-3a2 2 0 013-2l3 3"], ["aria-label", "People", 1, "grid", "h-10", "w-10", "shrink-0", "place-items-center", "rounded-full", "sm:h-11", "sm:w-11", 3, "click", "ngClass"], ["d", "M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8M22 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"], ["aria-label", "Chat", 1, "grid", "h-10", "w-10", "shrink-0", "place-items-center", "rounded-full", "sm:h-11", "sm:w-11", 3, "click", "ngClass"], ["d", "M21 15a3 3 0 01-3 3H8l-5 3V6a3 3 0 013-3h12a3 3 0 013 3v9z"], ["aria-label", "Record meeting", 1, "grid", "h-10", "w-10", "shrink-0", "place-items-center", "rounded-full", "sm:h-11", "sm:w-11", 3, "click", "ngClass"], [1, "h-4", "w-4", "rounded-full", "border-2", "border-current", 3, "ngClass"], [1, "ml-1", "shrink-0", "rounded-full", "bg-rose", "px-3", "py-2.5", "text-xs", "font-extrabold", "text-white", "disabled:cursor-wait", "disabled:opacity-70", "sm:px-5", "sm:py-3", 3, "click", "disabled"], ["aria-label", "Change layout", 1, "hidden", "h-11", "w-11", "place-items-center", "rounded-full", "bg-white/10", "sm:grid", 3, "click"], ["x", "3", "y", "3", "width", "7", "height", "7"], ["x", "14", "y", "3", "width", "7", "height", "7"], ["x", "3", "y", "14", "width", "7", "height", "7"], ["x", "14", "y", "14", "width", "7", "height", "7"], ["class", "absolute inset-x-0 bottom-[7.5rem] z-40 flex max-h-[55vh] min-h-0 flex-col rounded-t-2xl border-t border-white/10 bg-[#303134] text-white shadow-2xl lg:relative lg:inset-auto lg:bottom-auto lg:z-auto lg:max-h-none lg:rounded-none lg:border-l lg:border-t-0 lg:shadow-none", 4, "ngIf"], [1, "flex", "items-center", "gap-2", "rounded-full", "bg-white/10", "px-3", "py-1.5", "text-[11px]", "font-bold"], [1, "h-2", "w-2", "rounded-full", "bg-rose"], [1, "flex", "items-center", "gap-2", "rounded-full", "bg-rose/15", "px-3", "py-1.5", "text-[11px]", "font-bold", "text-white"], [1, "h-2", "w-2", "animate-pulse", "rounded-full", "bg-rose"], [1, "absolute", "inset-3", "z-20", "overflow-hidden", "rounded-3xl", "bg-black", "sm:inset-5"], ["autoplay", "", "playsinline", "", "muted", "", 1, "h-full", "w-full", "object-contain"], [1, "absolute", "left-3", "top-3", "flex", "items-center", "gap-2", "rounded-full", "bg-ink/70", "px-3", "py-1.5", "text-xs", "font-bold", "backdrop-blur"], [1, "h-2", "w-2", "rounded-full", "bg-mint"], [1, "absolute", "right-3", "top-3", "rounded-xl", "bg-rose", "px-3", "py-2", "text-xs", "font-extrabold", 3, "click"], [1, "absolute", "left-1/2", "top-4", "z-30", "-translate-x-1/2", "rounded-xl", "bg-rose", "px-3", "py-2", "text-xs", "font-bold", "text-white"], [1, "relative", "min-h-28", "overflow-hidden", "rounded-2xl", "bg-[#303134]", 3, "ngClass"], [4, "ngIf"], [1, "absolute", "bottom-3", "left-3", "rounded-lg", "bg-black/55", "px-2.5", "py-1", "text-xs", "font-bold", "backdrop-blur"], ["class", "ml-1 text-rose", 4, "ngIf"], ["autoplay", "", "muted", "", "playsinline", "", "class", "absolute inset-0 h-full w-full object-cover", 4, "ngIf"], ["class", "absolute inset-0 grid place-items-center", 3, "ngClass", 4, "ngIf"], ["autoplay", "", "muted", "", "playsinline", "", 1, "absolute", "inset-0", "h-full", "w-full", "object-cover"], [1, "absolute", "inset-0", "grid", "place-items-center", 3, "ngClass"], ["class", "h-8 w-8 animate-pulse rounded-full border-4 border-white/30 border-t-white", 4, "ngIf"], ["class", "grid h-20 w-20 place-items-center rounded-full bg-white/15 text-2xl font-extrabold", 4, "ngIf"], [1, "h-8", "w-8", "animate-pulse", "rounded-full", "border-4", "border-white/30", "border-t-white"], [1, "grid", "h-20", "w-20", "place-items-center", "rounded-full", "bg-white/15", "text-2xl", "font-extrabold"], [1, "absolute", "inset-0", "grid", "place-items-center", "bg-gradient-to-br", "from-[#3d4147]", "to-[#25272a]"], [1, "grid", "h-20", "w-20", "place-items-center", "rounded-full", "text-2xl", "font-extrabold", "ring-4", "ring-white/10", 3, "ngClass"], [1, "ml-1", "text-rose"], [1, "absolute", "bottom-3", "left-1/2", "z-30", "-translate-x-1/2", "rounded-xl", "bg-rose", "px-3", "py-2", "text-center", "text-xs", "font-bold", "text-white", "sm:bottom-5"], ["d", "M3 3l18 18"], [1, "absolute", "inset-x-0", "bottom-[7.5rem]", "z-40", "flex", "max-h-[55vh]", "min-h-0", "flex-col", "rounded-t-2xl", "border-t", "border-white/10", "bg-[#303134]", "text-white", "shadow-2xl", "lg:relative", "lg:inset-auto", "lg:bottom-auto", "lg:z-auto", "lg:max-h-none", "lg:rounded-none", "lg:border-l", "lg:border-t-0", "lg:shadow-none"], [1, "flex", "h-16", "items-center", "justify-between", "border-b", "border-white/10", "px-4"], ["aria-label", "Close panel", 1, "grid", "h-8", "w-8", "place-items-center", "rounded-full", "bg-white/10", 3, "click"], ["class", "flex min-h-0 flex-1 flex-col", 4, "ngIf"], ["class", "space-y-2 overflow-y-auto p-3", 4, "ngIf"], [1, "flex", "min-h-0", "flex-1", "flex-col"], [1, "min-h-0", "flex-1", "space-y-4", "overflow-y-auto", "p-4"], [4, "ngFor", "ngForOf"], [1, "flex", "gap-2", "border-t", "border-white/10", "p-3", 3, "ngSubmit"], ["name", "roomChat", "placeholder", "Send a message", 1, "min-w-0", "flex-1", "rounded-xl", "border", "border-white/10", "bg-white/10", "px-3", "py-2.5", "text-sm", "outline-none", "placeholder:text-white/35", 3, "ngModelChange", "ngModel"], [1, "rounded-xl", "bg-brand", "px-3", "text-xs", "font-extrabold"], [1, "text-xs", "font-extrabold", "text-mint"], [1, "ml-1", "font-normal", "text-white/35"], [1, "mt-1", "rounded-xl", "bg-white/10", "px-3", "py-2", "text-sm"], [1, "space-y-2", "overflow-y-auto", "p-3"], ["class", "flex items-center gap-3 rounded-xl bg-white/5 p-3", 4, "ngFor", "ngForOf"], [1, "flex", "items-center", "gap-3", "rounded-xl", "bg-white/5", "p-3"], [1, "grid", "h-9", "w-9", "place-items-center", "rounded-full", "text-xs", "font-extrabold", 3, "ngClass"], [1, "flex-1", "text-sm", "font-bold"], [1, "text-xs", "text-mint"]], template: function MeetingsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 2)(1, "div", 3)(2, "div")(3, "p", 4);
        \u0275\u0275text(4, "Collaboration");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "h1", 5);
        \u0275\u0275text(6, "Meetings");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p", 6);
        \u0275\u0275text(8, "Schedule, join and review team conversations.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(9, "span", 7);
        \u0275\u0275text(10);
        \u0275\u0275pipe(11, "date");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(12, MeetingsComponent_div_12_Template, 2, 1, "div", 8)(13, MeetingsComponent_div_13_Template, 2, 1, "div", 9);
        \u0275\u0275elementStart(14, "div", 10)(15, "form", 11);
        \u0275\u0275listener("ngSubmit", function MeetingsComponent_Template_form_ngSubmit_15_listener() {
          return ctx.create();
        });
        \u0275\u0275elementStart(16, "div", 12)(17, "span", 13);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(18, "svg", 14);
        \u0275\u0275element(19, "rect", 15)(20, "path", 16);
        \u0275\u0275elementEnd()();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(21, "div")(22, "p", 17);
        \u0275\u0275text(23);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(24, "h2", 18);
        \u0275\u0275text(25);
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(26, "label", 19);
        \u0275\u0275text(27, "Meeting title");
        \u0275\u0275elementStart(28, "input", 20);
        \u0275\u0275twoWayListener("ngModelChange", function MeetingsComponent_Template_input_ngModelChange_28_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.form.title, $event) || (ctx.form.title = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(29, "div", 21)(30, "label", 22);
        \u0275\u0275text(31, "Date");
        \u0275\u0275elementStart(32, "input", 23);
        \u0275\u0275twoWayListener("ngModelChange", function MeetingsComponent_Template_input_ngModelChange_32_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.form.date, $event) || (ctx.form.date = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(33, "label", 22);
        \u0275\u0275text(34, "Start time");
        \u0275\u0275elementStart(35, "input", 24);
        \u0275\u0275twoWayListener("ngModelChange", function MeetingsComponent_Template_input_ngModelChange_35_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.form.time, $event) || (ctx.form.time = $event);
          return $event;
        });
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(36, "div", 21)(37, "label", 22);
        \u0275\u0275text(38, "End time");
        \u0275\u0275elementStart(39, "input", 25);
        \u0275\u0275twoWayListener("ngModelChange", function MeetingsComponent_Template_input_ngModelChange_39_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.form.endTime, $event) || (ctx.form.endTime = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(40, "label", 22);
        \u0275\u0275text(41, "Repeat ");
        \u0275\u0275elementStart(42, "select", 26);
        \u0275\u0275twoWayListener("ngModelChange", function MeetingsComponent_Template_select_ngModelChange_42_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.form.recurring, $event) || (ctx.form.recurring = $event);
          return $event;
        });
        \u0275\u0275elementStart(43, "option");
        \u0275\u0275text(44, "Does not repeat");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(45, "option");
        \u0275\u0275text(46, "Daily");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(47, "option");
        \u0275\u0275text(48, "Weekly");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(49, "option");
        \u0275\u0275text(50, "Monthly");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(51, "label", 27);
        \u0275\u0275text(52, "Meeting location ");
        \u0275\u0275elementStart(53, "select", 28);
        \u0275\u0275twoWayListener("ngModelChange", function MeetingsComponent_Template_select_ngModelChange_53_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.form.location, $event) || (ctx.form.location = $event);
          return $event;
        });
        \u0275\u0275elementStart(54, "option");
        \u0275\u0275text(55, "Online");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(56, "option");
        \u0275\u0275text(57, "Conference room");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(58, "div", 29)(59, "p", 30);
        \u0275\u0275text(60, "Participants");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(61, "div", 31);
        \u0275\u0275template(62, MeetingsComponent_label_62_Template, 6, 3, "label", 32);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(63, "label", 27);
        \u0275\u0275text(64, "Agenda");
        \u0275\u0275elementStart(65, "textarea", 33);
        \u0275\u0275twoWayListener("ngModelChange", function MeetingsComponent_Template_textarea_ngModelChange_65_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.form.agenda, $event) || (ctx.form.agenda = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(66, "label", 27);
        \u0275\u0275text(67, "Description");
        \u0275\u0275elementStart(68, "textarea", 34);
        \u0275\u0275twoWayListener("ngModelChange", function MeetingsComponent_Template_textarea_ngModelChange_68_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.form.description, $event) || (ctx.form.description = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(69, "label", 35)(70, "input", 36);
        \u0275\u0275twoWayListener("ngModelChange", function MeetingsComponent_Template_input_ngModelChange_70_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.form.record, $event) || (ctx.form.record = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(71, "span", 37);
        \u0275\u0275text(72, "Record meeting");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(73, "span", 38);
        \u0275\u0275text(74, "AI summary");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(75, MeetingsComponent_div_75_Template, 6, 4, "div", 39);
        \u0275\u0275elementStart(76, "div", 40);
        \u0275\u0275template(77, MeetingsComponent_button_77_Template, 2, 0, "button", 41);
        \u0275\u0275elementStart(78, "button", 42);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(79, "svg", 43);
        \u0275\u0275element(80, "path", 44);
        \u0275\u0275elementEnd();
        \u0275\u0275text(81);
        \u0275\u0275elementEnd()()();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(82, "div", 45)(83, "section", 46)(84, "div", 47)(85, "div")(86, "p", 17);
        \u0275\u0275text(87, "Your schedule");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(88, "h2", 48);
        \u0275\u0275text(89, "Meetings");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(90, "div", 49)(91, "div", 50);
        \u0275\u0275template(92, MeetingsComponent_button_92_Template, 2, 2, "button", 51);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(93, "label", 52);
        \u0275\u0275namespaceSVG();
        \u0275\u0275elementStart(94, "svg", 53);
        \u0275\u0275element(95, "circle", 54)(96, "path", 55);
        \u0275\u0275elementEnd();
        \u0275\u0275namespaceHTML();
        \u0275\u0275elementStart(97, "input", 56);
        \u0275\u0275twoWayListener("ngModelChange", function MeetingsComponent_Template_input_ngModelChange_97_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.search, $event) || (ctx.search = $event);
          return $event;
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(98, "select", 57);
        \u0275\u0275twoWayListener("ngModelChange", function MeetingsComponent_Template_select_ngModelChange_98_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.statusFilter, $event) || (ctx.statusFilter = $event);
          return $event;
        });
        \u0275\u0275elementStart(99, "option");
        \u0275\u0275text(100, "All");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(101, "option");
        \u0275\u0275text(102, "Upcoming");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(103, "option");
        \u0275\u0275text(104, "Live");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(105, "option");
        \u0275\u0275text(106, "Completed");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275template(107, MeetingsComponent_div_107_Template, 3, 2, "div", 58)(108, MeetingsComponent_div_108_Template, 6, 3, "div", 59);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(109, "section", 46)(110, "div")(111, "p", 60);
        \u0275\u0275text(112, "Library");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(113, "h2", 48);
        \u0275\u0275text(114, "Recent recordings");
        \u0275\u0275elementEnd()();
        \u0275\u0275template(115, MeetingsComponent_div_115_Template, 18, 6, "div", 61);
        \u0275\u0275elementEnd()()();
        \u0275\u0275template(116, MeetingsComponent_div_116_Template, 14, 1, "div", 62)(117, MeetingsComponent_div_117_Template, 65, 27, "div", 63);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(10);
        \u0275\u0275textInterpolate(\u0275\u0275pipeBind2(11, 27, ctx.today, "EEEE, d MMMM yyyy"));
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.error);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.success);
        \u0275\u0275advance(10);
        \u0275\u0275textInterpolate(ctx.editingId ? "Editing room" : "New room");
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.editingId ? "Update meeting" : "Schedule meeting");
        \u0275\u0275advance(3);
        \u0275\u0275twoWayProperty("ngModel", ctx.form.title);
        \u0275\u0275advance(4);
        \u0275\u0275twoWayProperty("ngModel", ctx.form.date);
        \u0275\u0275property("min", ctx.today);
        \u0275\u0275advance(3);
        \u0275\u0275twoWayProperty("ngModel", ctx.form.time);
        \u0275\u0275advance(4);
        \u0275\u0275twoWayProperty("ngModel", ctx.form.endTime);
        \u0275\u0275advance(3);
        \u0275\u0275twoWayProperty("ngModel", ctx.form.recurring);
        \u0275\u0275advance(11);
        \u0275\u0275twoWayProperty("ngModel", ctx.form.location);
        \u0275\u0275advance(9);
        \u0275\u0275property("ngForOf", ctx.people);
        \u0275\u0275advance(3);
        \u0275\u0275twoWayProperty("ngModel", ctx.form.agenda);
        \u0275\u0275advance(3);
        \u0275\u0275twoWayProperty("ngModel", ctx.form.description);
        \u0275\u0275advance(2);
        \u0275\u0275twoWayProperty("ngModel", ctx.form.record);
        \u0275\u0275advance(5);
        \u0275\u0275property("ngIf", ctx.selectedDuration);
        \u0275\u0275advance(2);
        \u0275\u0275property("ngIf", ctx.editingId);
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.editingId ? "Save changes" : "Create meeting");
        \u0275\u0275advance(11);
        \u0275\u0275property("ngForOf", \u0275\u0275pureFunction0(30, _c2));
        \u0275\u0275advance(5);
        \u0275\u0275twoWayProperty("ngModel", ctx.search);
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("ngModel", ctx.statusFilter);
        \u0275\u0275advance(9);
        \u0275\u0275property("ngIf", ctx.activeView === "Schedule");
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.activeView === "Calendar");
        \u0275\u0275advance(7);
        \u0275\u0275property("ngForOf", ctx.past);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.cancelMeeting);
        \u0275\u0275advance();
        \u0275\u0275property("ngIf", ctx.activeMeeting);
      }
    }, dependencies: [NgClass, NgForOf, NgIf, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, MaxLengthValidator, NgModel, NgForm, DecimalPipe, DatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MeetingsComponent, { className: "MeetingsComponent", filePath: "src\\app\\meetings\\meetings.component.ts", lineNumber: 39 });
})();

// src/app/meetings/meetings-routing.module.ts
var routes = [{ path: "", component: MeetingsComponent }];
var MeetingsRoutingModule = class _MeetingsRoutingModule {
  static {
    this.\u0275fac = function MeetingsRoutingModule_Factory(t) {
      return new (t || _MeetingsRoutingModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _MeetingsRoutingModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
  }
};

// src/app/meetings/meetings.module.ts
var MeetingsModule = class _MeetingsModule {
  static {
    this.\u0275fac = function MeetingsModule_Factory(t) {
      return new (t || _MeetingsModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _MeetingsModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [CommonModule, FormsModule, MeetingsRoutingModule] });
  }
};
export {
  MeetingsModule
};
//# sourceMappingURL=chunk-NPA2WOLN.js.map
