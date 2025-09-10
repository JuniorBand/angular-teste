import { Component, Input } from '@angular/core';
import { SecondaryButtonComponent } from "../secondary-button/secondary-button.component";
import { Router, RouterLink } from '@angular/router';
import { CertificadoService } from '../../_services/certificado.service';

@Component({
    selector: 'app-item-certificado',
    imports: [SecondaryButtonComponent],
    templateUrl: './item-certificado.component.html',
    styleUrl: './item-certificado.component.css'
})
export class ItemCertificadoComponent {
    @Input() nome: string = '';
    @Input() data: string = '';
    @Input() id: string = '';

    constructor(private router: Router, private certificadoService: CertificadoService){
    }

    redirecionaCertificado(){
        this.router.navigate([`certificados/${this.id}`]);
    }

}
