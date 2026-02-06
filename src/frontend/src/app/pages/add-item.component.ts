import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AppInsightsService } from '../services/app-insights.service';
import { ItemsService } from '../services/items.service';

@Component({
    selector: 'app-add-item',
    imports: [FormsModule],
    template: `
        <div class="page">
            <h2>Add New Item</h2>
            <div class="form">
                <input 
                    type="text" 
                    placeholder="Item name" 
                    [value]="name()" 
                    (input)="name.set($any($event.target).value)" 
                />
                <input 
                    type="text" 
                    placeholder="Description (optional)" 
                    [value]="description()" 
                    (input)="description.set($any($event.target).value)" 
                />
                <button (click)="addItem()" [disabled]="!name()">Add Item</button>
            </div>
            @if (error()) {
                <div class="error">{{ error() }}</div>
            }
            @if (success()) {
                <div class="success">Item created successfully!</div>
            }
        </div>
    `,
    styles: [`
        .page { padding: 20px; }
        h2 { color: #333; margin-bottom: 20px; }
        .form {
            max-width: 400px;
            input {
                display: block;
                width: 100%;
                padding: 10px;
                margin-bottom: 10px;
                border: 1px solid #ddd;
                border-radius: 4px;
                font-size: 1rem;
                box-sizing: border-box;
            }
            button {
                background: #0078d4;
                color: white;
                border: none;
                padding: 10px 20px;
                border-radius: 4px;
                cursor: pointer;
                font-size: 1rem;
                &:hover { background: #106ebe; }
                &:disabled { background: #ccc; cursor: not-allowed; }
            }
        }
        .error {
            background: #fde7e9;
            color: #c42b1c;
            padding: 10px;
            border-radius: 4px;
            margin-top: 15px;
            max-width: 400px;
        }
        .success {
            background: #dff6dd;
            color: #107c10;
            padding: 10px;
            border-radius: 4px;
            margin-top: 15px;
            max-width: 400px;
        }
    `]
})
export class AddItemComponent {
    private router = inject(Router);
    private itemsService = inject(ItemsService);
    private appInsights = inject(AppInsightsService);

    name = signal('');
    description = signal('');
    error = signal('');
    success = signal(false);

    addItem() {
        if (!this.name().trim()) return;

        this.error.set('');
        this.success.set(false);

        this.itemsService.createItem({
            name: this.name(),
            description: this.description() || undefined
        }).subscribe({
            next: (item) => {
                this.appInsights.trackEvent('ItemCreated', { itemName: item.name });
                this.success.set(true);
                this.name.set('');
                this.description.set('');
            },
            error: (err) => {
                this.error.set('Failed to create item');
                this.appInsights.trackException(err);
            }
        });
    }
}
