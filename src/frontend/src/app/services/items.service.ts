import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

export interface Item {
    id: number;
    name: string;
    description?: string;
}

export interface ItemRequest {
    name: string;
    description?: string;
}

@Injectable({
    providedIn: 'root'
})
export class ItemsService {
    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/api/items`;

    getItems(latency?: number, simulateError?: boolean): Observable<Item[]> {
        let params: string[] = [];
        if (latency && latency > 0) params.push(`latency=${latency}`);
        if (simulateError) params.push(`simulateError=true`);
        const queryString = params.length > 0 ? `?${params.join('&')}` : '';
        return this.http.get<Item[]>(`${this.apiUrl}${queryString}`);
    }

    getItem(id: number): Observable<Item> {
        return this.http.get<Item>(`${this.apiUrl}/${id}`);
    }

    createItem(item: ItemRequest): Observable<Item> {
        return this.http.post<Item>(this.apiUrl, item);
    }
}
