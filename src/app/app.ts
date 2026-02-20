import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './layout/navbar/navbar';
import { Toast } from './shared/toast/toast';
import { Footer } from './layout/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar, Toast, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

}
