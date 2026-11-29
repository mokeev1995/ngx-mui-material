import { ChangeDetectionStrategy, Component } from '@angular/core';
import SaveIcon from '@mui/icons-material/Save';
import { MuiButton, MuiButtonGroup } from 'ngx-mui-material/material';
import { ReactComponentHost, ReactSlot } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-button-group-loading-demo',
  imports: [MuiButtonGroup, MuiButton, ReactComponentHost, ReactSlot],
  template: `
    <mui-button-group
      variant="outlined"
      [aria-label]="t({ en: 'Group with a loading button', ru: 'Группа с кнопкой загрузки' })"
    >
      <mui-button>{{ t({ en: 'Submit', ru: 'Отправить' }) }}</mui-button>
      <mui-button>{{ t({ en: 'Fetch data', ru: 'Загрузить' }) }}</mui-button>
      <mui-button [loading]="true" loadingPosition="start">
        <ng-template reactSlot="startIcon"><react-component [component]="SaveIcon" /></ng-template>
        {{ t({ en: 'Save', ru: 'Сохранить' }) }}
      </mui-button>
    </mui-button-group>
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
export class ButtonGroupLoadingDemo {
  protected readonly t = t;
  protected readonly SaveIcon = SaveIcon;
}
