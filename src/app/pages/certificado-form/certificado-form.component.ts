import { Component, NO_ERRORS_SCHEMA, ViewChild } from '@angular/core';
import { SecondaryButtonComponent } from "../../_components/secondary-button/secondary-button.component";
import { PrimaryButtonComponent } from "../../_components/primary-button/primary-button.component";
import { Router, RouterLink } from '@angular/router';
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { NgFor, NgStyle } from '@angular/common';
import { NgClass } from '@angular/common';
import { Certificado } from '../../interfaces/certificado';
import { CertificadoService } from '../../_services/certificado.service';
import { v4 as uuidv4 } from 'uuid';

@Component({
    selector: 'app-certificado-form',
    imports: [SecondaryButtonComponent, PrimaryButtonComponent, FormsModule, NgStyle, NgClass],
    templateUrl: './certificado-form.component.html',
    styleUrl: './certificado-form.component.css',
})

export class CertificadoFormComponent {

    constructor(private router: Router, private certificadoService: CertificadoService){}
    @ViewChild('form') form!: NgForm;

    atividade: string = '';

    certificado: Certificado = {
        id: '',
        nome: '',
        data: '',
        atividades: []
    };

    bool: boolean = false;

    campoInvalido(control: NgModel){
        return control.invalid && (control.touched || control.dirty);
    }

    excluirAtividade(index: number){
        this.certificado.atividades.splice(index, 1);
    }

    addAtividade(atividade: string){
        this.certificado.atividades.unshift(atividade);
    }

    submit(){
       this.bool = (this.certificado.atividades.length > 0) && (this.certificado.nome != '');

        if(this.bool){
            this.certificado.id = uuidv4();
            if(this.certificado.data === ''){
                this.certificado.data = this.dataAtual();
            }
            this.certificadoService.adicionarCertificado(this.certificado);
            this.router.navigate(['certificados', this.certificado.id]);            
            // this.certificado = this.estadoInicialCertificado();
            // this.form.resetForm();
        }
    }

    isEmpty(){
        return this.certificado.atividades.length == 0;
    }

    dataAtual(){
        const dataAtual = new Date();
        const dia: string = String(dataAtual.getDate()).padStart(2, '0');
        const mes: string = String(dataAtual.getMonth()).padStart(2, '0');
        const ano = dataAtual.getFullYear();

        const dataFormatada: string = `${dia}/${mes}/${ano}`;
        return dataFormatada;
    }

    getCertificados(){
        return this.certificadoService.certificados;
    }

    
    estadoInicialCertificado(): Certificado{
        return {
            id: '',
            nome: '',
            atividades: [],
            data: ''
        }
    } 

}
