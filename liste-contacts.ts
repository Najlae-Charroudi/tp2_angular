// liste-contacts.component.ts

import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnInit,
  OnDestroy
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Contact } from '../contact.interface/contact.interface';
@Component({
 selector: 'app-liste-contacts',
 standalone: true,
imports: [CommonModule, FormsModule],
 templateUrl: './liste-contacts.html',
})
export class ListeContactsComponent
 implements OnInit, OnDestroy {
 @Input() contacts: Contact[] = [];
 @Output() contactSupprime = new EventEmitter<number>();
 dateChargement: string = '';
 // constructor : UNIQUEMENT pour l'injection de services
 constructor() {
 console.log('[1] constructor() appelé');
 // NE PAS accéder aux @Input() ici - ils ne sont pas encore remplis !
 }
 // ngOnInit : tout le reste de l'initialisation
 ngOnInit(): void {
 console.log('[2] ngOnInit() appelé');
 console.log(` Contacts reçus : ${this.contacts.length}`);
 // Enregistrer l'heure de chargement
 this.dateChargement = new Date().toLocaleTimeString('fr-FR');
 }
 // ngOnDestroy : libérer les ressources
 ngOnDestroy(): void {
 console.log('[3] ngOnDestroy() appelé — nettoyage');
 }
 
supprimer(index: number): void {
 if (confirm('Confirmer la suppression ?')) {
 this.contactSupprime.emit(index);
 }
}
recherche: string = '';
get contactsFiltres(): Contact[] {
 if (!this.recherche.trim()) return this.contacts;
 const terme = this.recherche.toLowerCase();
 return this.contacts.filter(c =>
 c.nom.toLowerCase().includes(terme) ||
 c.email.toLowerCase().includes(terme)
 );
}
}