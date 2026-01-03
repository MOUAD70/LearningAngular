import { Component, signal, computed, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Parent } from './components/parent/parent';
import { Fils } from "./components/fils/fils";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, Parent, Fils],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  constructor() {
    effect(() => {
      console.log('Liste des taches', this.tasks());
    });
  }
  // INTERPOLATION
  name = 'MOUAD';
  age = signal(20);

  // PROPERTY BINDING
  src = signal('imageURL');
  isDisabled = signal(false);

  disableBtn() {
    this.isDisabled.set(true);
  }

  // EVENT HANDLER (WITHOUT SIGNALS)
  count = 0;

  increment(steps: number) {
    this.count += steps;
  }

  decrement(steps: number) {
    this.count -= steps;
  }

  reset() {
    this.count = 0;
  }

  // EVENT HANDLER (WITH SIGNALS)
  signalCount = signal(0);

  signalIncrement(steps: number) {
    this.signalCount.update((e) => e + steps);
  }

  signalDerement(steps: number) {
    this.signalCount.update((e) => e - steps);
  }

  signalReset() {
    this.signalCount.set(0);
  }

  // TWO WAY BINDING
  employee = '';

  // COMPUTED SIGNALS
  price = signal(10.99);
  qty = signal(5);

  total = computed(() => this.price() * this.qty());

  update() {
    this.qty.update((e) => e + 1);
  }

  prixUpdate() {
    this.price.update((e) => e + 10);
  }

  // EXAMPLE
  f_name = signal('Abdelfattah');
  l_name = signal('BOUABID');

  full_name = computed(() => `${this.f_name()} ${this.l_name()}`);

  // EFFECT
  tasks = signal('TASK1');

  changeTask() {
    this.tasks.set('TASK2');
  }
}
