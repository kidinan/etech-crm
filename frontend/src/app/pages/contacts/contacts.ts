import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CrmService } from '../../services/crm';
import { Contact } from '../../models/contact.model';

@Component({
  selector: 'app-contacts',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contacts.html',
  styleUrl: './contacts.css'
})
export class ContactsComponent implements OnInit {
  contacts: Contact[] = [];
  showModal = false;
  newContact: Contact = { fullName: '', email: '', companyName: '' };

  constructor(private crm: CrmService) {}

  ngOnInit() {
    this.loadContacts();
  }

  loadContacts() {
    this.crm.getContacts().subscribe((data: any) => this.contacts = data);
  }

  saveContact() {
    this.crm.addContact(this.newContact).subscribe(() => {
      this.loadContacts();
      this.showModal = false;
      this.newContact = { fullName: '', email: '', companyName: '' };
    });
  }
}