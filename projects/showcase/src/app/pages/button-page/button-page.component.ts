import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ButtonComponent } from '../../../../../ui/src/lib/components/button/button.component';
import { DemoBlock } from '../../../../../../projects/components/demo-block/demo-block';

@Component({
  selector: 'app-button-page',
  standalone: true,
  imports: [CommonModule, ButtonComponent, DemoBlock],
  templateUrl: './button-page.component.html',
  styleUrls: ['./button-page.component.scss'],
})
export class ButtonPageComponent {
  buttonAllCode = `<ui-button variant="primary">Primary</ui-button>
<ui-button variant="secondary">Secondary</ui-button>
<ui-button variant="danger">Danger</ui-button>
<ui-button variant="outline">Outline</ui-button>
<ui-button variant="ghost">Ghost</ui-button>
<ui-button variant="link">Link</ui-button>`;
}
