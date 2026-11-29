import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import MailIcon from '@mui/icons-material/Mail';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import {
  MuiBadge,
  MuiButton,
  MuiButtonGroup,
  MuiFormControlLabel,
  MuiSwitch,
} from 'ngx-mui-material/material';
import { ReactComponentHost } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-badge-visibility-demo',
  imports: [
    MuiBadge,
    MuiButton,
    MuiButtonGroup,
    MuiSwitch,
    MuiFormControlLabel,
    ReactComponentHost,
  ],
  template: `
    <mui-badge [badgeContent]="count()" color="primary" [invisible]="invisible()">
      <react-component [component]="MailIcon" color="action" />
    </mui-badge>
    <mui-button-group>
      <mui-button aria-label="Fewer" (click)="count.set(count() - 1)"
        ><react-component [component]="RemoveIcon" fontSize="small"
      /></mui-button>
      <mui-button aria-label="More" (click)="count.set(count() + 1)"
        ><react-component [component]="AddIcon" fontSize="small"
      /></mui-button>
    </mui-button-group>
    <mui-form-control-label [label]="t({ en: 'Show badge', ru: 'Показывать бейдж' })">
      <mui-switch [checked]="!invisible()" (checkedChange)="invisible.set(!$event)" />
    </mui-form-control-label>
  `,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 16px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BadgeVisibilityDemo {
  protected readonly t = t;
  protected readonly MailIcon = MailIcon;
  protected readonly AddIcon = AddIcon;
  protected readonly RemoveIcon = RemoveIcon;
  protected readonly count = signal(1);
  protected readonly invisible = signal(false);
}
