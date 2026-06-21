import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-condition-content',
  imports: [],
  templateUrl: './condition-content.html',
  styleUrl: './condition-content.css'
})
export class ConditionContent {
  @Input() name = '';
}
