import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-code-block',
  imports: [],
  templateUrl: './code-block.html',
  styleUrl: './code-block.css'
})
export class CodeBlock {
  @Input() code = '';
  @Input() language = 'html';
  @Input() title = 'Código';
}
