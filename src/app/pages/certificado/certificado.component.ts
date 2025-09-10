import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import { SecondaryButtonComponent } from '../../_components/secondary-button/secondary-button.component';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CertificadoService } from '../../_services/certificado.service';
import { Certificado } from '../../interfaces/certificado';
import html2canvas from 'html2canvas';

@Component({
    selector: 'app-certificado',
    imports: [SecondaryButtonComponent, RouterLink],
    templateUrl: './certificado.component.html',
    styleUrl: './certificado.component.css'
})

export class CertificadoComponent {
id: string | null = null;
certificado: Certificado | undefined;
@ViewChild('certificadoContainer') certificadoElement!: ElementRef;

constructor(private certificadoService: CertificadoService, private route: ActivatedRoute){};


ngOnInit(): void {
  this.route.paramMap.subscribe(params => {
    this.id = params.get('id');
    this.certificado = this.certificadoService.certificados.find(item => item.id == this.id)
  })
}

get atividadesFormatadas(): string {
  if (!this.certificado?.atividades || this.certificado.atividades.length === 0) {
    return '';
  }

  const atividades = this.certificado.atividades;
  if (atividades.length === 1) {
    return `${atividades[0]}.`;
  }

  // Pega todos os itens, menos o último
  const primeiros = atividades.slice(0, -1);
  // Pega apenas o último item
  const ultimo = atividades[atividades.length - 1];

  return `${primeiros.join(', ')} e ${ultimo}.`;
}

  downloadCertificado(){
    if(this.certificado == undefined){
      return;
    }
    html2canvas(this.certificadoElement.nativeElement, { scale : 2 }).then(
      canvas => {
        const link = document.createElement('a');
        link.href = canvas.toDataURL('image/png');
        link.download = 'certificado_' + this.certificado?.nome.replaceAll(" ", "_") + '.png';
        link.click();
      }
    )
  }

}
