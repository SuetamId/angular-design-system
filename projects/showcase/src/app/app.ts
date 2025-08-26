import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

import { ButtonComponent } from '../../../ui/src/lib/components/button/button.component';
import { CardComponent } from '../../../ui/src/lib/components/card/card.component';
import { InputComponent } from '../../../ui/src/lib/components/input/input.component';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ButtonComponent, CardComponent, InputComponent, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('showcase');
}
