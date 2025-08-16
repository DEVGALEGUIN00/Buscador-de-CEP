import { Component } from '@angular/core';
import { CepService } from '../services/cep.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
cep: string = '';
  dadosCep: any = null; 

  constructor(private cepService: CepService) {}

buscarCep() {
    const cepLimpo = this.cep.replace(/\D/g, '');

    if (cepLimpo.length !== 8) {
      alert('CEP inválido. Digite 8 números.');
      return;
    }

    this.cepService.buscarCEP(cepLimpo).subscribe({
      next: dados => {
        if (dados.erro) {
          alert('CEP não encontrado.');
          this.dadosCep = null;
        } else {
          this.dadosCep = dados;
        }
      },
      error: () => {
        alert('Erro ao buscar o CEP.');
      }
    });
  }

}
