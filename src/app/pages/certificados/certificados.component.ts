import { Component } from '@angular/core';
import { ItemCertificadoComponent } from "../../_components/item-certificado/item-certificado.component";
import { Router } from '@angular/router';
import { SecondaryButtonComponent } from '../../_components/secondary-button/secondary-button.component';
import { RouterLink } from '@angular/router';
import { CertificadoFormComponent } from '../certificado-form/certificado-form.component';
import { CertificadoService } from '../../_services/certificado.service';
import { Certificado } from '../../interfaces/certificado';

@Component({
    selector: 'app-certificados',
    imports: [ItemCertificadoComponent, SecondaryButtonComponent, RouterLink],
    templateUrl: './certificados.component.html',
    styleUrl: './certificados.component.css'
})
export class CertificadosComponent {
    constructor(private certificadoService: CertificadoService){};

    certificados: Certificado[] = this.certificadoService.certificados;

    ngOnInit(): void {
        this.certificados = this.certificadoService.certificados;
    }
}
