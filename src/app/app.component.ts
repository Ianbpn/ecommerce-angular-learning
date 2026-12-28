import {Component, OnInit} from '@angular/core'
import {initializeApp} from "firebase/app"
import {getAuth, onAuthStateChanged, signOut, User} from "firebase/auth"
import {firebaseConfig } from './auth/firebase.config'
@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['app.component.css'],
})
export class AppComponent implements OnInit{
    user: User | null = null;

    ngOnInit(): void {
        initializeApp(firebaseConfig);
        // Firebase avisa cada vez que alguien inicia o cierra sesión
        onAuthStateChanged(getAuth(), user => this.user = user);
    }

    logout(){
        signOut(getAuth());
    }
}