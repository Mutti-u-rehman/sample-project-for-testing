import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { ChatSession, ChatMessage } from '../common/models/chat.model';
import { ChatService } from '../services/chat-service';
import { arrangeSessions } from '../common/helper';

@Component({
  selector: 'app-chat',
  standalone: true,
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.scss'],
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule, 
    MatIconModule, 
    MatListModule, 
    MatButtonModule, MatInputModule
  ]
})
export class ChatComponent implements OnInit {
  sessions: ChatSession[] = [];
  currentSession: ChatSession | null = null;
  userInput: string = '';

  constructor(private chatService: ChatService) {}

  ngOnInit() {
   this.loadSessions();
  }

  loadSessions() {
    this.chatService.getSessions().subscribe(data => {
      this.sessions = arrangeSessions(data);
    });
  }

  startNewSession() {
    const title = `Chat ${this.sessions.length + 1}`;
    this.chatService.createSession(title)
    .subscribe((session: ChatSession) => {
      this.sessions.push(session);
      this.currentSession = session;
    });
  }

  renameSession(session: ChatSession, newTitle: string) {
    session.editing = false;
    this.chatService.updateSessionTitle(session.id, newTitle)
    .subscribe(updated => {
      session.title = updated.title;
    });
  }

  sendMessage() {
    if (!this.currentSession || !this.userInput.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now(),
      sender: 'user',
      text: this.userInput
    };

    this.currentSession.messages.push(userMsg);

    const question = this.userInput;
    this.userInput = '';

    this.chatService.addMessage(this.currentSession.id, userMsg)
    .subscribe((message: ChatMessage) => {
      this.currentSession?.messages.push(message);
    });
  }

  toggleBookmark(session: ChatSession) {
    this.chatService.bookmarkSession(session.id, !session.isFavorite)
    .subscribe(updated => {
      session.isFavorite = updated.isFavorite;
      this.sessions = arrangeSessions(this.sessions);
    });
  }

  selectSession(session: ChatSession) {
    this.currentSession = session;
  }

  toggleEdit(session: ChatSession) {
    session.editing = true;
  }
}
