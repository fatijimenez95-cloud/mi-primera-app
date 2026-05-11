import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Tarea {
  id: number;
  texto: string;
  completada: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
  
export class AppComponent {
  nuevaTareaTexto = '';
  tareas: Tarea[] = [];

  // 1. Se ejecuta automáticamente cuando la app carga
  constructor() {
    const datosGuardados = localStorage.getItem('mis_tareas');
    if (datosGuardados) {
      this.tareas = JSON.parse(datosGuardados);
    }
  }

  // 2. Función para guardar (la llamaremos después de cada cambio)
  guardarEnLocalStorage() {
    localStorage.setItem('mis_tareas', JSON.stringify(this.tareas));
  }

  agregarTarea() {
    if (this.nuevaTareaTexto.trim()) {
      this.tareas.push({
        id: Date.now(),
        texto: this.nuevaTareaTexto,
        completada: false
      });
      this.nuevaTareaTexto = '';
      this.guardarEnLocalStorage(); // <-- Guardar
    }
  }

  eliminarTarea(id: number) {
    this.tareas = this.tareas.filter(t => t.id !== id);
    this.guardarEnLocalStorage(); // <-- Guardar
  }

  toggleTarea(tarea: Tarea) {
    tarea.completada = !tarea.completada;
    this.guardarEnLocalStorage(); // <-- Guardar
  }
}
