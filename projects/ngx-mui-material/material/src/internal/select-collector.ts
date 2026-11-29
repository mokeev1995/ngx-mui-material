import { ɵcreateCollector } from 'ngx-mui-material';

/** Children of `mui-select` and of `mui-text-field` in `select` mode register with this collector (ADR 0004). */
export const SELECT_COLLECTOR = ɵcreateCollector('select');
