import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

// The @Component decorator defines a component in Angular.
@Component({
  selector: 'app-root',       // tells Angular to use this class as the controller
  templateUrl: './app.html',  // tells the controller which HTML to use as the view
  styleUrl: './app.css',      // tells the controller how to style the view
  imports: [RouterOutlet, RouterLink, CommonModule],  // declares dependencies
  standalone: true
})
export class App {
  protected readonly title = signal('customer-manager'); // signal is a reactive variable that can be used in the template

  changeTitle() {
    this.title.set("Hello World!")
  }

} // end-class App

