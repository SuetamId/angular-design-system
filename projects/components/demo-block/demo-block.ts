import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-demo-block',
  imports: [CommonModule],
  templateUrl: './demo-block.html',
  styleUrl: './demo-block.scss',
})
export class DemoBlock {
  @Input() code = '';
  @Input() title = '';
}
