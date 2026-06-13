import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../api.service';
@Component({
 selector: 'app-flight-agency',
 standalone: true,
 imports: [CommonModule, FormsModule],
 templateUrl: './flight-agency.component.html',
 styleUrls: ['./flight-agency.component.css']
})
export class FlightAgencyComponent implements OnInit {
 flight = {
 destination: '',
 origin: '',
 departure_date: '',
 return_date: '',
 passengers: 1
 };
 successMessage = '';
 errorMessage = '';
 reservations: any[] = []; // NUEVO
 showReservations = false; // NUEVO
 constructor(private api: ApiService, private router: Router) {}
 ngOnInit(): void {
 if (!localStorage.getItem('token')) {
 this.router.navigate(['/login']);
 }
 }
 logout() {
 localStorage.removeItem('token');
 this.router.navigate(['/login']);
 }
 bookFlight() {
 const token = localStorage.getItem('token');
 if (!token) return;
 this.api.saveFlight(this.flight, token).subscribe({
 next: (res) => {
 this.successMessage = 'Reserva de vuelo guardada con exito!';
 this.errorMessage = '';
 this.flight = {
 destination: '', origin: '',
 departure_date: '', return_date: '', passengers: 1
 };
 },
 error: (err) => {
 this.errorMessage = err.error?.error || 'Error al guardar el vuelo';
 }
 });
 }
 // NUEVO: Metodo para consultar reservas
getReservations() {
  this.api.getFlights().subscribe({
    next: (data) => {
      this.reservations = data;
      this.showReservations = true;
      this.errorMessage = '';
    },
    error: (err) => {
      this.errorMessage = 'Error al consultar las reservas. Intenta de nuevo.';
      console.error(err);
    }
  });
}
}