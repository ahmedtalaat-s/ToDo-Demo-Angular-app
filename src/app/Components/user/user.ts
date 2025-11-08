import { Component,signal,computed } from '@angular/core';
import { DUMMY_USERS } from '../../dummy-users';
const randomInt = Math.floor(Math.random() * DUMMY_USERS.length);
@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  selectedUser = signal(DUMMY_USERS[randomInt]);
  Imagepath = computed(()=>'assets/' + this.selectedUser().avatar)
  // get ImagePath():string {
  //   return 'assets/' + this.selectedUser().avatar;
  // }
}
