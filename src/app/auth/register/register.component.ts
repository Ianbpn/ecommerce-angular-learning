import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { RegisterForm } from 'src/app/Types/Auth';
import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {

  form:RegisterForm={
    email:'',
    password:'',
    confirmPassword:''
  }

  constructor(private router: Router) { }

  ngOnInit(): void {
  }
  isLoading: boolean = false;
  passwordMatched: boolean = true;
  errorMessage: string = '';

  submit(){
    if (this.isLoading) return;
    this.errorMessage = '';
    this.passwordMatched = this.form.password == this.form.confirmPassword;
    if (!this.passwordMatched) return;
    this.isLoading = true;
    const auth = getAuth();
    createUserWithEmailAndPassword(auth, this.form.email,this.form.password)
      .then(() => {
        // Firebase deja la sesión iniciada al crear la cuenta
        alert('Account created');
        this.router.navigate(['/']);
      })
      .catch((error) => {
        this.errorMessage = this.getErrorMessage(error.code);
    })
    .finally(()=> (this.isLoading = false));
  }

  getErrorMessage(code: string){
    switch(code){
      case 'auth/email-already-in-use': return 'This email is already registered';
      case 'auth/invalid-email': return 'The email is not valid';
      case 'auth/weak-password': return 'The password must have at least 6 characters';
      default: return 'The account could not be created. Try again';
    }
  }
}
