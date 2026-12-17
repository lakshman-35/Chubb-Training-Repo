
import { Directive, signal, input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    '(mouseenter)': 'isHovered.set(true)',
    '(mouseleave)': 'isHovered.set(false)',
    '[style.font-size]': 'isHovered() ? appHighlight() || "20px" : null',
    '[style.background-color]': 'isHovered() ? appStyle() || "yellow" : null'
  }
})
export class Highlight {

  appHighlight = input('');

  appStyle = input('');

  isHovered = signal(false);

}
