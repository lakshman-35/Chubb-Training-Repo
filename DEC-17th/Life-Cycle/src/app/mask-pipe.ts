import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'mask',
})
export class MaskPipe implements PipeTransform {
  transform(value: string, visibleChars: number = 4): string {
    if (!value) {
      return value;
    }
    const visible = Math.max(0, Math.min(visibleChars, value.length));
    return '*'.repeat(value.length - visible) + value.slice(-visible);
  }
}
