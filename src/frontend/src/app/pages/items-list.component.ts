import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AppInsightsService } from '../services/app-insights.service';
import { Item, ItemsService } from '../services/items.service';

@Component({
    selector: 'app-items-list',
    imports: [RouterLink, FormsModule],
    template: `
        <div class="page">
            <h2>All Items</h2>
            
            <div class="controls">
                <div class="control">
                    <label>Latency (ms):</label>
                    <input type="number" 
                           [value]="latency()" 
                           (input)="latency.set($any($event.target).valueAsNumber || 0)"
                           min="0" 
                           step="100" />
                </div>
                <div class="control">
                    <label>
                        <input type="checkbox" 
                               [checked]="simulateError()" 
                               (change)="simulateError.set($any($event.target).checked)" />
                        Simulate 500 Error
                    </label>
                </div>
                <button (click)="loadItems()" class="refresh">Load Items</button>
            </div>
            
            @if (loading()) {
                <p>Loading...</p>
            } @else if (error()) {
                <div class="error">{{ error() }}</div>
            } @else if (items().length === 0) {
                <p>No items yet. <a routerLink="/add">Add one!</a></p>
            } @else {
                <ul>
                    @for (item of items(); track item.id) {
                        <li>
                            <a [routerLink]="['/item', item.id]">
                                <strong>{{ item.name }}</strong>
                                @if (item.description) {
                                    <span> - {{ item.description }}</span>
                                }
                            </a>
                        </li>
                    }
                </ul>
            }
        </div>
    `,
    styles: [`
        .page { padding: 20px; }
        h2 { color: #333; margin-bottom: 20px; }
        .controls {
            display: flex;
            gap: 20px;
            align-items: center;
            margin-bottom: 20px;
            padding: 15px;
            background: #f5f5f5;
            border-radius: 8px;
            flex-wrap: wrap;
        }
        .control {
            display: flex;
            align-items: center;
            gap: 8px;
            label { color: #555; }
            input[type="number"] {
                width: 100px;
                padding: 6px;
                border: 1px solid #ddd;
                border-radius: 4px;
            }
        }
        .refresh {
            background: #0078d4;
            color: white;
            border: none;
            padding: 8px 15px;
            border-radius: 4px;
            cursor: pointer;
            &:hover { background: #106ebe; }
        }
        .error {
            background: #fde7e9;
            color: #c42b1c;
            padding: 10px;
            border-radius: 4px;
        }
        ul {
            list-style: none;
            padding: 0;
            max-width: 500px;
        }
        li {
            border-bottom: 1px solid #eee;
            a {
                display: block;
                padding: 12px;
                text-decoration: none;
                color: inherit;
                &:hover { background: #f5f5f5; }
            }
            strong { color: #333; }
            span { color: #666; }
        }
    `]
})
export class ItemsListComponent {
    private itemsService = inject(ItemsService);
    private appInsights = inject(AppInsightsService);

    items = signal<Item[]>([]);
    loading = signal(false);
    error = signal('');
    latency = signal(0);
    simulateError = signal(false);

    constructor() {
        this.loadItems();
    }

    loadItems() {
        this.loading.set(true);
        this.error.set('');
        this.itemsService.getItems(this.latency(), this.simulateError()).subscribe({
            next: (items) => {
                this.items.set(items);
                this.loading.set(false);
            },
            error: (err) => {
                this.error.set('Failed to load items (500 Server Error)');
                this.loading.set(false);
                this.appInsights.trackException(err);
            }
        });
    }
}
