import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { MuiButton } from 'ngx-mui-material/material';
import { ReactComponentHost, ReactSlot } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-button-file-upload-demo',
  imports: [MuiButton, ReactComponentHost, ReactSlot],
  template: `
    <mui-button variant="contained" (click)="input.click()">
      <ng-template reactSlot="startIcon"
        ><react-component [component]="CloudUploadIcon"
      /></ng-template>
      {{ t({ en: 'Upload files', ru: 'Загрузить файлы' }) }}
    </mui-button>
    <input #input hidden type="file" multiple (change)="pick($event)" />
    <span>{{ files() }}</span>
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
export class ButtonFileUploadDemo {
  protected readonly t = t;
  protected readonly CloudUploadIcon = CloudUploadIcon;
  protected readonly files = signal('');

  protected pick(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.files.set([...(input.files ?? [])].map((file) => file.name).join(', '));
  }
}
