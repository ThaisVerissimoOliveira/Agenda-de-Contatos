import { Component, NgModule, signal } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Contato {
  nome: string;
  telefone: string;
  email: string;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  protected readonly title = signal('Agenda de Contatos');
  contatos: Contato[] = [];

  form!: FormGroup;

  editandoIndex: number | null = null;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(3)]],
      telefone: ['', [Validators.required, Validators.minLength(11)]],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  inserir() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.contatos.push(this.form.value);
    this.form.reset();
  }

  excluir(index: number) {
    if (confirm('Deseja excluir este contato?')) {
      this.contatos.splice(index, 1);
    }
  }

  editar(index: number) {
    this.editandoIndex = index;
    this.form.patchValue(this.contatos[index]);
  }

  salvar(index: number) {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.contatos[index] = this.form.value;
    this.editandoIndex = null;
    this.form.reset();
  }

  get f() {
    return this.form.controls;
  }

}