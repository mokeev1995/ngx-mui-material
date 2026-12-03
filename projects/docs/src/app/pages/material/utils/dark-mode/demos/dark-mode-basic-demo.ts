import { NgComponentOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  EnvironmentInjector,
  createEnvironmentInjector,
  inject,
} from '@angular/core';
import { createTheme } from '@mui/material/styles';
import { injectColorScheme, provideMuiScope, withMuiTheme } from 'ngx-mui-material';
import { MuiBox, MuiButton, MuiButtonGroup } from 'ngx-mui-material/material';
import { t } from '../../../../../i18n/i18n';

// A theme with CSS variables and a dark color scheme: the mode is switched by the `data` selector.
const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'data' },
  colorSchemes: { dark: true },
});

@Component({
  selector: 'docs-dark-mode-switch',
  imports: [MuiBox, MuiButton, MuiButtonGroup],
  template: `
    <mui-box
      [sx]="{
        p: 2,
        bgcolor: 'background.default',
        color: 'text.primary',
        border: 1,
        borderColor: 'divider',
      }"
    >
      <p>
        {{ t({ en: 'Mode', ru: 'Режим' }) }}: <b>{{ scheme.mode() ?? '—' }}</b> ({{
          t({ en: 'in use', ru: 'применён' })
        }}: {{ scheme.colorScheme() ?? '—' }})
      </p>
      <mui-button-group>
        <mui-button (click)="scheme.setMode('light')">{{
          t({ en: 'Light', ru: 'Светлая' })
        }}</mui-button>
        <mui-button (click)="scheme.setMode('system')">{{
          t({ en: 'System', ru: 'Система' })
        }}</mui-button>
        <mui-button (click)="scheme.setMode('dark')">{{
          t({ en: 'Dark', ru: 'Тёмная' })
        }}</mui-button>
      </mui-button-group>
    </mui-box>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class DarkModeSwitch {
  protected readonly t = t;
  protected readonly scheme = injectColorScheme();
}

/**
 * The docs app has its own theme without color schemes, so the demo renders the switch in a scope
 * with a theme of its own (`provideMuiScope`, the same as a route's `providers`).
 */
@Component({
  selector: 'docs-dark-mode-basic-demo',
  imports: [NgComponentOutlet],
  template: `<ng-container *ngComponentOutlet="switch; environmentInjector: scope" />`,
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DarkModeBasicDemo {
  protected readonly switch = DarkModeSwitch;
  protected readonly scope = createEnvironmentInjector(
    [provideMuiScope(withMuiTheme(theme))],
    inject(EnvironmentInjector),
  );
}
