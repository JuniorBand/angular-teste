import { CommonModule, NgStyle } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
    selector: 'app-primary-button',
    imports: [CommonModule, NgStyle],
    templateUrl: './primary-button.component.html',
    styleUrl: './primary-button.component.css'
})
export class PrimaryButtonComponent {
    @Input() btn_texto: string = '';
    @Input() disabled: boolean  = false;
}
