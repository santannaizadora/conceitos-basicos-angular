import { Component } from '@angular/core';
import { HelloWorldComponent } from './helloworld/helloworld.component';
import { PaginaComponent } from './pagina/pagina.component';
import { CalculadoraComponent } from './calculadora/calculadora.component';


@Component({
  selector: 'app-root',
  imports: [CalculadoraComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'conceitos-basicos';
}
