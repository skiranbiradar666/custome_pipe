import { Component } from '@angular/core';
import { Iplayers } from './shared/model/player';
import { cricketPlayers } from './shared/const/player';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  searchPlayer : string = ''
  title = ' Life is full of challenges, and we all face difficult moments. These motivational quotes will remind you of your inner strength and resilience, helping you navigate through tough times with determination. Whether you’re dealing with personal hurdles or professional obstacles, these encouraging words will inspire you to never give up and keep moving forward'

  playersArr : Array<Iplayers> = cricketPlayers
}
