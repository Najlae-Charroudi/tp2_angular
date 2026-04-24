

import { Component,OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormulaireContact } from './formulaire-contact/formulaire-contact';

import { Contact } from './contact.interface/contact.interface';
import { ListeContactsComponent } from './liste-contacts/liste-contacts';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormulaireContact, ListeContactsComponent],
  template: `
    <h1>Gestionnaire de Contacts</h1>

    <app-formulaire-contact></app-formulaire-contact>

    <hr>

    <div>
      <h2>Liste des Contacts ({{ mesContacts.length }})</h2>

      <p *ngIf="mesContacts.length === 0">
        Aucun contact pour le moment.
      </p>

      <ul *ngIf="mesContacts.length > 0">
        <li *ngFor="let c of mesContacts; let i = index">
          <span>{{ i + 1 }}.</span>
          <strong>{{ c.nom }}</strong>
          — {{ c.email }}
          <small *ngIf="c.telephone"> | {{ c.telephone }}</small>
        </li>
      </ul>
    </div>

    <app-liste-contacts></app-liste-contacts>
  `
})
export class AppComponent implements OnInit {
 
  mesContacts: Contact[] = [];
 // constructor : injection uniquement (vide ici)
 constructor() { }
 // ngOnInit : initialisation des données
 ngOnInit(): void {
 // Pré-remplir avec 2 contacts démo
 this.mesContacts = [
 { nom: 'Ali Benali', email: 'ali@example.com', telephone: '0600000001' },
 { nom: 'Sara Alami', email: 'sara@example.com', telephone: '0600000002' },
 ];
 console.log('AppComponent initialisé avec', this.mesContacts.length, 'contacts');
 }
 ajouterContact(contact: Contact): void {
 this.mesContacts = [...this.mesContacts, contact]; // Nouvelle référence !
 }
 supprimerContact(index: number): void {
 this.mesContacts = this.mesContacts.filter((_, i) => i !== index);
 console.log(`Contact ${index} supprimé. Reste : ${this.mesContacts.length}`);
}
get nombreContacts(): number {
 return this.mesContacts.length;
}
get messageStatut(): string {
 if (this.mesContacts.length === 0) return 'Carnet vide';
 if (this.mesContacts.length === 1) return '1 contact';
 return `${this.mesContacts.length} contacts`;
}
}

