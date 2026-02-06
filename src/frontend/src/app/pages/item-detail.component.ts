import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AppInsightsService } from '../services/app-insights.service';
import { Item, ItemsService } from '../services/items.service';

@Component({
    selector: 'app-item-detail',
    imports: [RouterLink],
    template: `
        <div class="page">
            <a routerLink="/items" class="back">← Back to list</a>
            
            @if (loading()) {
                <p>Loading...</p>
            } @else if (error()) {
                <div class="error">{{ error() }}</div>
            } @else if (item()) {
                <div class="item-detail">
                    <h2>{{ item()!.name }}</h2>
                    <p class="id">ID: {{ item()!.id }}</p>
                    @if (item()!.description) {
                        <p class="description">{{ item()!.description }}</p>
                    } @else {
                        <p class="no-description">No description</p>
                    }
                </div>
            }
        </div>
    `,
    styles: [`
        .page { padding: 20px; }
        .back {
            display: inline-block;
            margin-bottom: 20px;
            color: #0078d4;
            text-decoration: none;
            &:hover { text-decoration: underline; }
        }
        .error {
            background: #fde7e9;
            color: #c42b1c;
            padding: 10px;
            border-radius: 4px;
        }
        .item-detail {
            max-width: 500px;
            background: #f5f5f5;
            padding: 20px;
            border-radius: 8px;
            h2 { color: #333; margin: 0 0 10px 0; }
            .id { color: #888; font-size: 0.9rem; margin-bottom: 15px; }
            .description { color: #333; }
            .no-description { color: #888; font-style: italic; }
        }
    `]
})
export class ItemDetailComponent {
    private route = inject(ActivatedRoute);
    private itemsService = inject(ItemsService);
    private appInsights = inject(AppInsightsService);

    item = signal<Item | null>(null);
    loading = signal(false);
    error = signal('');

    constructor() {
        const id = Number(this.route.snapshot.paramMap.get('id'));
        this.loadItem(id);
    }

    loadItem(id: number) {
        this.loading.set(true);
        this.error.set('');
        this.itemsService.getItem(id).subscribe({
            next: (item) => {
                this.item.set(item);
                this.loading.set(false);
                this.appInsights.trackEvent('ItemViewed', { itemId: String(item.id), itemName: item.name });
            },
            error: (err) => {
                this.error.set('Item not found');
                this.loading.set(false);
                this.appInsights.trackException(err);
            }
        });
    }
}
