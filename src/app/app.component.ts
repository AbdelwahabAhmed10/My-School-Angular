import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./features/user/shared/header/header.component";
import { FooterComponent } from "./features/user/shared/footer/footer.component";
import { ScrollComponent } from "./features/user/shared/scroll/scroll.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'NiceShop-First-Ag-Project';
}
