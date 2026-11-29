import {
  createContext,
  createElement,
  useContext,
  type ComponentType,
  type ReactNode,
} from 'react';
import MenuList from '@mui/material/MenuList';
import Select, { type SelectProps } from '@mui/material/Select';
import { AngularTemplate } from 'ngx-react-interop/react';

/** Set inside a {@link SelectWithItems}. */
const InSelect = createContext(false);
/** Set inside the list of the menu a {@link SelectWithItems} opens. */
const InMenu = createContext(false);

/** Props of {@link MenuItemContent}. */
export interface MenuItemContentProps {
  /** The template with the item's projected content. */
  readonly template: Parameters<typeof AngularTemplate>[0]['template'] | undefined;
  /** The text of the content, for the place where the select shows its value. */
  readonly label: string;
}

/**
 * The content of a `mui-menu-item`. Projected content (`ng-content`) lives in one place only, but a
 * `Select` renders an item twice: in its menu and, when the item is chosen, as the shown value. The
 * menu gets the live template, the shown value gets the item's text. Outside a select it is the
 * template. @internal
 */
export function MenuItemContent({ template, label }: MenuItemContentProps): ReactNode {
  const inSelect = useContext(InSelect);
  const inMenu = useContext(InMenu);
  if (!template) return null;
  return inSelect && !inMenu ? label : createElement(AngularTemplate, { template });
}

/** Wrappers by list component: one stable component per list, or React would remount the list. */
const listsInMenu = new WeakMap<ComponentType<never>, ComponentType<object>>();

/** The list of the select's menu (`MenuList` or the user's own), telling its items they are in the menu. */
function listInMenu(
  list: ComponentType<never> = MenuList as ComponentType<never>,
): ComponentType<object> {
  let wrapped = listsInMenu.get(list);
  if (!wrapped) {
    const List = list as ComponentType<object>;
    wrapped = (props: object): ReactNode =>
      createElement(InMenu.Provider, { value: true }, createElement(List, props));
    listsInMenu.set(list, wrapped);
  }
  return wrapped;
}

/**
 * Props for a `Select` (or a `TextField` in `select` mode) whose menu lists items that tell where
 * they are rendered, see {@link MenuItemContent}.
 */
export function withItemsInMenu<P extends { MenuProps?: unknown }>(props: P): P {
  const menuProps = props.MenuProps as { slots?: { list?: ComponentType<never> } } | undefined;
  return {
    ...props,
    MenuProps: {
      ...menuProps,
      slots: { ...menuProps?.slots, list: listInMenu(menuProps?.slots?.list) },
    },
  };
}

/** Marks everything inside as a select, see {@link MenuItemContent}. @internal */
export function inSelect(children: ReactNode): ReactNode {
  return createElement(InSelect.Provider, { value: true }, children);
}

/** `Select` that tells its items where they are rendered, see {@link MenuItemContent}. @internal */
export const SelectWithItems: ComponentType<SelectProps<unknown>> = (props) =>
  inSelect(createElement(Select, withItemsInMenu(props) as SelectProps<unknown>));
