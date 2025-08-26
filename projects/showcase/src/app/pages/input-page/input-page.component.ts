import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { InputComponent } from '../../../../../ui/src/lib/components/input/input.component';
import { DemoBlock } from '../../../../../../projects/components/demo-block/demo-block';

@Component({
  selector: 'app-input-page',
  standalone: true,
  imports: [CommonModule, InputComponent, DemoBlock],
  templateUrl: './input-page.component.html',
})
export class InputPageComponent {
  basicInputCode = `<ui-input placeholder="Digite seu email..."></ui-input>`;
  labelInputCode = `<ui-input label="Nome Completo" placeholder="John Doe"></ui-input>`;
}
