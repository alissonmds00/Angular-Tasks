import { Component, EventEmitter, Input, Output } from '@angular/core';
import { type User } from './user.model'
import { CardComponent } from "../shared/card/card.component";

// type User = {
//     id: string;
//     avatar: string;
//     name: string;
// }

@Component({
  selector: 'app-user',
  standalone: true,
  templateUrl: './user.component.html',
  styleUrl: './user.component.css',
  imports: [CardComponent]
})
export class UserComponent {
  @Input({required: true}) user!: User;
  @Output() select = new EventEmitter<string>();
  @Input({required: true}) selected!: boolean;

  get imgPath() {
    return `assets/users/${this.user.avatar}`
  }
  // avatar = input<string>();
  // name = input<string>();

  // imgPath = computed(() => {
  //   return `assets/users/${this.avatar()}`
  // })

  onSelectUser() {
    this.select.emit(this.user.id);
  }
}
