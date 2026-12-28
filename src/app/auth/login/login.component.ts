import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoginForm } from 'src/app/Types/Auth';
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  form:LoginForm={
    email:'',
    password: '',
  };

  isLoading: boolean = false;

  constructor(private router: Router) { }

  ngOnInit(): void {
  }
  submit(){
    if (this.isLoading) return;
    this.isLoading = true;
    const auth = getAuth();
    signInWithEmailAndPassword(auth, this.form.email, this.form.password)
      .then(() => {
        this.router.navigate(['/']);
      })
      .catch(() => {
        alert('Credentials does not match our records')
      })
      .finally(()=> (this.isLoading = false));
  }
}
