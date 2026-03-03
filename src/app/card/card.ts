import {
  Component,
  AfterContentInit,
  AfterContentChecked
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="border:2px solid black; padding:15px; margin-top:15px">
      <ng-content></ng-content>
    </div>
  `
})
export class CardComponent
  implements AfterContentInit, AfterContentChecked {

  ngAfterContentInit() {
    console.log("Content Init");
  }

  ngAfterContentChecked() {
    console.log("Content Checked");
  }
}