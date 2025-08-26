import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Componentes que vamos demonstrar ou usar
import { CardComponent } from '../../../../../ui/src/lib/components/card/card.component';
import { ButtonComponent } from '../../../../../ui/src/lib/components/button/button.component';
import { DemoBlock } from '../../../../../../projects/components/demo-block/demo-block';

@Component({
  selector: 'app-card-page',
  standalone: true,
  imports: [CommonModule, CardComponent, ButtonComponent, DemoBlock],
  templateUrl: './card-page.component.html',
})
export class CardPageComponent {
  simpleCardCode = `<ui-card>
  Este é o conteúdo dentro de um card básico.
</ui-card>`;

  fullCardCode = `<ui-card>
  <div class="ui-card-header">
    <h3 class="ui-card-title">Título do Card</h3>
    <p class="ui-card-description">Descrição que explica o propósito deste card.</p>
  </div>
  <div class="ui-card-content">
    <p>O conteúdo principal do card fica aqui, com mais detalhes e informações.</p>
  </div>
  <div class="ui-card-footer">
    <ui-button variant="ghost">Cancelar</ui-button>
    <ui-button variant="primary">Confirmar</ui-button>
  </div>
</ui-card>`;
}
