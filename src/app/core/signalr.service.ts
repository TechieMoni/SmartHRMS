import { Injectable, NgZone, OnDestroy, inject } from '@angular/core';
import { HubConnection, HubConnectionBuilder, LogLevel } from '@microsoft/signalr';
import { BehaviorSubject, Subject } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class SignalRService implements OnDestroy {
  private connection?: HubConnection;
  readonly connected$ = new BehaviorSubject<boolean>(false);
  readonly message$ = new Subject<{ conversationId: string; sender: string; text: string; time: string }>();

  private zone = inject(NgZone);

  async connect(): Promise<void> {
    if (!environment.features.signalR) return;
    if (this.connection?.state === 'Connected') return;

    this.connection = new HubConnectionBuilder()
      .withUrl(environment.hubUrl)
      .withAutomaticReconnect()
      .configureLogging(LogLevel.Warning)
      .build();

    this.connection.on('ReceiveMessage', (conversationId: string, sender: string, text: string) => {
      this.zone.run(() => this.message$.next({ conversationId, sender, text, time: 'Now' }));
    });

    this.connection.onclose(() => this.zone.run(() => this.connected$.next(false)));

    try {
      await this.connection.start();
      this.connected$.next(true);
    } catch {
      this.connected$.next(false);
    }
  }

  async sendMessage(conversationId: string, text: string): Promise<void> {
    if (this.connection?.state === 'Connected') {
      await this.connection.invoke('SendMessage', conversationId, text);
    }
  }

  ngOnDestroy(): void { void this.connection?.stop(); }
}
