import { Component, Input } from '@angular/core';
import { CommonModule, NgStyle } from '@angular/common';

@Component({
    selector: 'app-secondary-button',
    imports: [CommonModule, NgStyle],
    templateUrl: './secondary-button.component.html',
    styleUrl: './secondary-button.component.css'
})
export class SecondaryButtonComponent {
    @Input() btn_texto: string = '';
    @Input() btn_icon: string = '';
    @Input() disabled: boolean = false;
}
