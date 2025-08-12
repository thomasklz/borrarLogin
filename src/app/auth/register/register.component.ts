import { Component, inject } from '@angular/core';
import { FormsModule, Validators, FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../servicios/auth.service';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule, 
    ReactiveFormsModule,
    ToastModule,
    InputTextModule,
    PasswordModule,
    ButtonModule
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
  providers: [MessageService]
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private messageService = inject(MessageService);

  isLoading = false;

  registerForm = this.fb.group({
    user: ['', [Validators.required, Validators.minLength(4)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  /**
   * Verifica si un campo específico es inválido y ha sido tocado
   */
  isFieldInvalid(fieldName: string): boolean {
    const field = this.registerForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  /**
   * Maneja el registro de usuario
   */
  register(): void {
    if (this.registerForm.valid) {
      this.isLoading = true;
      
      this.authService.register(this.registerForm.value).subscribe({
        next: (data) => {
          console.log('Registro exitoso:', data);
          this.messageService.add({
            severity: 'success',
            summary: 'Registro Exitoso',
            detail: 'Tu cuenta ha sido creada correctamente',
            life: 4000
          });
          
          // Opcional: Resetear el formulario después del registro exitoso
          this.registerForm.reset();
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error en registro:', error);
          this.messageService.add({
            severity: 'error',
            summary: 'Error de Registro',
            detail: error.error?.message || 'Ocurrió un error durante el registro',
            life: 4000
          });
          this.isLoading = false;
        }
      });
    } else {
      // Marcar todos los campos como tocados para mostrar errores
      Object.keys(this.registerForm.controls).forEach(key => {
        this.registerForm.get(key)?.markAsTouched();
      });
      
      this.messageService.add({
        severity: 'warn',
        summary: 'Formulario Incompleto',
        detail: 'Por favor completa todos los campos requeridos',
        life: 3000
      });
    }
  }
}