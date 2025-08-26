import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ButtonComponent } from 'ui'; // vem da lib
import { CardComponent } from 'ui';
import { InputComponent } from 'ui';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ButtonComponent, CardComponent, InputComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('angular-design-system');
}
