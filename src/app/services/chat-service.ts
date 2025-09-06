import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { ChatSession, ChatMessage } from '../common/models/chat.model';
import { newSession } from '../common/helper';
import { STATIC_SESSIONS } from '../common/test.data';

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private readonly apiUrl = 'https://api.example.com/chats'; 

  constructor(private http: HttpClient) {}

  /** Get all sessions */
  getSessions(): Observable<ChatSession[]> {
    // return this.http.get<ChatSession[]>(this.apiUrl);
    return of(STATIC_SESSIONS); // for testing only
  }

  /** Create a new session */
  createSession(title: string): Observable<ChatSession> {
    // return this.http.post<ChatSession>(this.apiUrl, { title });
    return of(newSession(title)); // for testing only
  }

  /** Update session title */
  updateSessionTitle(sessionId: number, newTitle: string): Observable<ChatSession> {
    // return this.http.put<ChatSession>(`${this.apiUrl}/${sessionId}`, { title: newTitle });
    return of({ ...STATIC_SESSIONS.find(s => s.id === sessionId)!, title: newTitle }); // for testing only
  }

  /** Add new message to a session */
  addMessage(sessionId: number, messageChat: ChatMessage): Observable<ChatMessage> {
    // return this.http.post<ChatMessage>(`${this.apiUrl}/${sessionId}/messages`, messageChat); 
    return of({ sender: 'server', text: `Server response for: ${messageChat.text}`, id: Date.now() }); // for testing only
  }

  /** Bookmark a session */
  bookmarkSession(sessionId: number, isFavorite: boolean): Observable<ChatSession> {
    // return this.http.post<ChatSession>(`${this.apiUrl}/${sessionId}/bookmark`, { isFavorite });
     let session = STATIC_SESSIONS.find(s => s.id === sessionId);
    if (!session) {
      throw new Error('Session not found');
    }

    const updatedSession: ChatSession = { ...session, isFavorite };
    return of(updatedSession); // for testing only
  }
}
