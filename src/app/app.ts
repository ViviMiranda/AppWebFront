import { NgFor, NgIf, DatePipe } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { ITarea } from './interfaces/tarea';
import { Tarea } from './services/tarea';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HttpClientModule, FormsModule, NgFor, NgIf, DatePipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  listaTareas: ITarea[] = [];
  isResultLoaded = false;
  isUpdateFormActive = false;

  nombreTarea: string = '';
  fecha: string = '';
  materia: string = '';
  IDTareaActual: number = 0;

  constructor(private _tareaService: Tarea) {
    this.obtenerTareas();
  }

  obtenerTareas() {
    this._tareaService.getList().subscribe({
      next: (data) => {
        this.listaTareas = data;
        this.isResultLoaded = true;
      }, 
      error: (e) => { console.log(e); }
    });
  }

  agregarTarea() {
    if (!this.fecha) {
      alert('La fecha es requerida');
      return;
    }

    const request: ITarea = {
      idTarea: 0,
      nombre: this.nombreTarea,
      fecha: this.fecha,
      materia: this.materia
    };

    this._tareaService.add(request).subscribe({
      next: () => {
        this.resetForm();
        this.obtenerTareas();
        alert('Tarea agregada correctamente');
      }, 
      error: (e) => { 
        console.log(e);
        alert('Error al agregar tarea: ' + e.error);
      }
    });
  }

  obtenerTarea(data: ITarea) {
    this.nombreTarea = data.nombre;
    this.fecha = data.fecha;
    this.materia = data.materia;
    this.IDTareaActual = data.idTarea;
  }

  modificarTarea() {
    if (!this.fecha) {
      alert('La fecha es requerida');
      return;
    }

    const request: ITarea = {
      idTarea: this.IDTareaActual,
      nombre: this.nombreTarea,
      fecha: this.fecha,
      materia: this.materia
    };

    this._tareaService.update(request).subscribe({
      next: () => {
        this.resetForm();
        this.obtenerTareas();
        alert('Tarea modificada correctamente');
      }, 
      error: (e) => { 
        console.log(e);
        alert('Error al modificar tarea: ' + e.error);
      }
    });
  }

  guardar() {
    if (this.IDTareaActual === 0) {
      this.agregarTarea();
    } else {
      this.modificarTarea();
    }
  }

  eliminarTareas(tarea: ITarea) {
    if (confirm('¿Está seguro de que desea eliminar esta tarea?')) {
      this._tareaService.delete(tarea.idTarea).subscribe({
        next: () => {
          this.obtenerTareas();
          alert('Tarea eliminada correctamente');
        }, 
        error: (e) => { 
          console.log(e);
          alert('Error al eliminar tarea: ' + e.error);
        }
      });
    }
  }

  
  public resetForm() {
    this.nombreTarea = '';
    this.fecha = '';
    this.materia = '';
    this.IDTareaActual = 0;
  }

  formatearFechaParaInput(fecha: string): string {
    if (!fecha) return '';
    return fecha.split('T')[0];
  }
}