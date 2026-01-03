import { Component } from '@angular/core';
import { Parent } from '../parent/parent';

@Component({
  selector: 'app-fils',
  imports: [Parent, Fils],
  templateUrl: './fils.html',
  styleUrl: './fils.css',
})
export class Fils {
  message = "";

  receiveMessage($event: any) {
    this.message = $event;
  }
}
