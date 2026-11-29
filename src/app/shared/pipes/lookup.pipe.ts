import { Pipe, PipeTransform } from '@angular/core';

/** {{ accountId | lookup: accounts : 'accountId' : 'accountName' }} */
@Pipe({ name: 'lookup', standalone: false })
export class LookupPipe implements PipeTransform {
  transform<T extends Record<string, any>>(id: unknown, list: T[] | null | undefined,
                                           idKey: string, labelKey: string, fallback = '—'): string {
    const hit = (list ?? []).find(x => x[idKey] === id);
    return hit ? String(hit[labelKey]) : fallback;
  }
}
