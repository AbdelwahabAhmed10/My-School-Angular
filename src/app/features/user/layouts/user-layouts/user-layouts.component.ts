import { Component } from '@angular/core';
import { HeaderComponent } from '../../shared/header/header.component';
import { FooterComponent } from '../../shared/footer/footer.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-user-layouts',
  imports: [HeaderComponent , FooterComponent , RouterOutlet],
  templateUrl: './user-layouts.component.html',
  styleUrl: './user-layouts.component.css'
})
export class UserLayoutsComponent {

}
