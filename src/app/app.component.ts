import { Component } from '@angular/core';
import { HelloWorldComponent } from './helloworld/helloworld.component';
import { PaginaComponent } from './pagina/pagina.component';


@Component({
  selector: 'app-root',
  imports: [HelloWorldComponent, PaginaComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'conceitos-basicos';
}
