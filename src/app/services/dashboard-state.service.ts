import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DashboardStateService {

  searchQuery$ = new BehaviorSubject<string>('');
  currentPage$ = new BehaviorSubject<number>(1);
  itemsPerPage$ = new BehaviorSubject<number>(10);
  sortColumn$ = new BehaviorSubject<string>('');
  sortDirection$ = new BehaviorSubject<'asc' | 'desc'>('asc');

  setSearch(query: string) {
    this.searchQuery$.next(query);
  }

  setPage(page: number) {
    this.currentPage$.next(page);
  }

  setItemsPerPage(count: number) {
    this.itemsPerPage$.next(count);
  }

  setSort(column: string, direction: 'asc' | 'desc') {
    this.sortColumn$.next(column);
    this.sortDirection$.next(direction);
  }
}
