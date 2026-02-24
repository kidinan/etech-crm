import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-chat-support',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat-support.html',
  styleUrl: './chat-support.css'
})
export class ChatSupportComponent {
  isOpen = false;
  query = '';
  toggle() { this.isOpen = !this.isOpen; }
}