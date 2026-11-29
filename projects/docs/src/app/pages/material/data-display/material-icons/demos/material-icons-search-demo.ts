import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import HomeIcon from '@mui/icons-material/Home';
import SearchIcon from '@mui/icons-material/Search';
import SettingsIcon from '@mui/icons-material/Settings';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import FavoriteIcon from '@mui/icons-material/Favorite';
import StarIcon from '@mui/icons-material/Star';
import MailIcon from '@mui/icons-material/Mail';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import CheckIcon from '@mui/icons-material/Check';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import InfoIcon from '@mui/icons-material/Info';
import WarningIcon from '@mui/icons-material/Warning';
import ErrorIcon from '@mui/icons-material/Error';
import PersonIcon from '@mui/icons-material/Person';
import LockIcon from '@mui/icons-material/Lock';
import NotificationsIcon from '@mui/icons-material/Notifications';
import ShareIcon from '@mui/icons-material/Share';
import DownloadIcon from '@mui/icons-material/Download';
import UploadIcon from '@mui/icons-material/Upload';
import RefreshIcon from '@mui/icons-material/Refresh';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CloudIcon from '@mui/icons-material/Cloud';
import FolderIcon from '@mui/icons-material/Folder';
import EventIcon from '@mui/icons-material/Event';
import PhoneIcon from '@mui/icons-material/Phone';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import ImageIcon from '@mui/icons-material/Image';
import PrintIcon from '@mui/icons-material/Print';
import SaveIcon from '@mui/icons-material/Save';
import SendIcon from '@mui/icons-material/Send';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import HelpIcon from '@mui/icons-material/Help';
import LanguageIcon from '@mui/icons-material/Language';
import PaletteIcon from '@mui/icons-material/Palette';
import DoneIcon from '@mui/icons-material/Done';
import { MuiTextField } from 'ngx-mui-material/material';
import { ReactComponentHost } from 'ngx-react-interop';
import { t } from '../../../../../i18n/i18n';

@Component({
  selector: 'docs-material-icons-search-demo',
  imports: [MuiTextField, ReactComponentHost],
  template: `
    <mui-text-field
      [label]="t({ en: 'Search icons', ru: 'Поиск иконок' })"
      size="small"
      [(value)]="query"
    />
    <ul>
      @for (icon of found(); track icon.name) {
        <li>
          <react-component [component]="icon.component" />
          <code>{{ icon.name }}</code>
        </li>
      } @empty {
        <li>{{ t({ en: 'No icon found', ru: 'Иконки не найдены' }) }}</li>
      }
    </ul>
  `,
  styles: `
    :host {
      display: block;
    }
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
      gap: 12px;
      margin: 16px 0 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: flex;
      align-items: center;
      gap: 8px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MaterialIconsSearchDemo {
  protected readonly t = t;
  protected readonly query = signal('');
  private readonly icons = [
    { name: 'Home', component: HomeIcon },
    { name: 'Search', component: SearchIcon },
    { name: 'Settings', component: SettingsIcon },
    { name: 'Delete', component: DeleteIcon },
    { name: 'Add', component: AddIcon },
    { name: 'Edit', component: EditIcon },
    { name: 'Favorite', component: FavoriteIcon },
    { name: 'Star', component: StarIcon },
    { name: 'Mail', component: MailIcon },
    { name: 'Menu', component: MenuIcon },
    { name: 'Close', component: CloseIcon },
    { name: 'Check', component: CheckIcon },
    { name: 'ArrowBack', component: ArrowBackIcon },
    { name: 'ArrowForward', component: ArrowForwardIcon },
    { name: 'Info', component: InfoIcon },
    { name: 'Warning', component: WarningIcon },
    { name: 'Error', component: ErrorIcon },
    { name: 'Person', component: PersonIcon },
    { name: 'Lock', component: LockIcon },
    { name: 'Notifications', component: NotificationsIcon },
    { name: 'Share', component: ShareIcon },
    { name: 'Download', component: DownloadIcon },
    { name: 'Upload', component: UploadIcon },
    { name: 'Refresh', component: RefreshIcon },
    { name: 'Visibility', component: VisibilityIcon },
    { name: 'Cloud', component: CloudIcon },
    { name: 'Folder', component: FolderIcon },
    { name: 'Event', component: EventIcon },
    { name: 'Phone', component: PhoneIcon },
    { name: 'CameraAlt', component: CameraAltIcon },
    { name: 'Image', component: ImageIcon },
    { name: 'Print', component: PrintIcon },
    { name: 'Save', component: SaveIcon },
    { name: 'Send', component: SendIcon },
    { name: 'ShoppingCart', component: ShoppingCartIcon },
    { name: 'ThumbUp', component: ThumbUpIcon },
    { name: 'Help', component: HelpIcon },
    { name: 'Language', component: LanguageIcon },
    { name: 'Palette', component: PaletteIcon },
    { name: 'Done', component: DoneIcon },
  ];
  protected readonly found = computed(() => {
    const query = this.query().trim().toLowerCase();
    return this.icons.filter((icon) => icon.name.toLowerCase().includes(query));
  });
}
