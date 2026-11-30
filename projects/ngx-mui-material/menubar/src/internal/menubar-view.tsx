import { Menu } from '@base-ui/react/menu';
import { Menubar } from '@base-ui/react/menubar';
import { styled, type Theme } from '@mui/material/styles';
import { createElement, type ReactNode } from 'react';

/**
 * The React side of `ngx-mui-material/menubar`. Material UI has no menu bar component: its page
 * shows how to style Base UI's `Menubar` with Material UI's theme. These components do that, each
 * with the props its Angular wrapper has as inputs. @internal
 */

const palette = (theme: Theme) => (theme as { vars?: Theme }).vars ?? theme;

const Root = styled(Menubar, { name: 'NgxMuiMenubar', slot: 'Root' })(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(0.5),
  padding: theme.spacing(0.5),
  borderRadius: theme.shape.borderRadius,
  border: `1px solid ${palette(theme).palette.divider}`,
  backgroundColor: palette(theme).palette.background.paper,
  color: palette(theme).palette.text.primary,
  width: 'fit-content',
}));

const Trigger = styled(Menu.Trigger, { name: 'NgxMuiMenubar', slot: 'Trigger' })(({ theme }) => ({
  ...theme.typography.button,
  textTransform: 'none',
  padding: theme.spacing(0.5, 1.5),
  border: 0,
  borderRadius: theme.shape.borderRadius,
  background: 'transparent',
  color: 'inherit',
  cursor: 'pointer',
  '&:hover, &[data-popup-open], &:focus-visible': {
    backgroundColor: palette(theme).palette.action.hover,
    outline: 0,
  },
  '&[data-disabled]': { opacity: 0.5, cursor: 'default', pointerEvents: 'none' },
}));

const Popup = styled(Menu.Popup, { name: 'NgxMuiMenubar', slot: 'Popup' })(({ theme }) => ({
  minWidth: 200,
  padding: theme.spacing(0.5, 0),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: palette(theme).palette.background.paper,
  color: palette(theme).palette.text.primary,
  boxShadow: theme.shadows[8],
  outline: 0,
}));

const itemStyles = ({ theme }: { theme: Theme }) => ({
  ...theme.typography.body2,
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.5),
  padding: theme.spacing(0.75, 2),
  cursor: 'pointer',
  outline: 0,
  userSelect: 'none' as const,
  '&[data-highlighted]': { backgroundColor: palette(theme).palette.action.hover },
  '&[data-disabled]': { opacity: 0.5, cursor: 'default', pointerEvents: 'none' as const },
});

const Item = styled(Menu.Item, { name: 'NgxMuiMenubar', slot: 'Item' })(itemStyles);
const CheckboxItem = styled(Menu.CheckboxItem, { name: 'NgxMuiMenubar', slot: 'Item' })(itemStyles);
const RadioItem = styled(Menu.RadioItem, { name: 'NgxMuiMenubar', slot: 'Item' })(itemStyles);
const SubmenuTrigger = styled(Menu.SubmenuTrigger, { name: 'NgxMuiMenubar', slot: 'Item' })(
  itemStyles,
);

const Separator = styled(Menu.Separator, { name: 'NgxMuiMenubar', slot: 'Separator' })(
  ({ theme }) => ({
    height: 1,
    margin: theme.spacing(0.5, 0),
    border: 0,
    backgroundColor: palette(theme).palette.divider,
  }),
);

const GroupLabel = styled(Menu.GroupLabel, { name: 'NgxMuiMenubar', slot: 'GroupLabel' })(
  ({ theme }) => ({
    ...theme.typography.caption,
    padding: theme.spacing(0.75, 2),
    color: palette(theme).palette.text.secondary,
  }),
);

const Hint = styled('span', { name: 'NgxMuiMenubar', slot: 'Hint' })(({ theme }) => ({
  ...theme.typography.caption,
  marginLeft: 'auto',
  paddingLeft: theme.spacing(3),
  color: palette(theme).palette.text.secondary,
}));

const Mark = styled('span', { name: 'NgxMuiMenubar', slot: 'Mark' })({
  display: 'inline-flex',
  width: '1em',
  justifyContent: 'center',
});

const Icon = styled('span', { name: 'NgxMuiMenubar', slot: 'Icon' })({
  display: 'inline-flex',
  alignItems: 'center',
});

const Arrow = styled('span', { name: 'NgxMuiMenubar', slot: 'Hint' })({
  marginLeft: 'auto',
});

/** Props shared by the entries a menu holds. */
interface EntryProps {
  /** The text of the entry, for keyboard type-ahead; the content's text when not set. */
  readonly label?: string;
  /** Whether the entry is disabled. */
  readonly disabled?: boolean;
  /** Whether choosing the entry closes the menu. */
  readonly closeOnClick?: boolean;
  /** Shortcut text shown at the end of the entry. */
  readonly hint?: ReactNode;
  readonly children?: ReactNode;
}

/** Props of {@link MenubarView}. */
export interface MenubarViewProps {
  /** The orientation of the bar. */
  readonly orientation?: 'horizontal' | 'vertical';
  /** Whether the whole bar is disabled. */
  readonly disabled?: boolean;
  /** Whether keyboard focus wraps around at the ends of the bar. */
  readonly loopFocus?: boolean;
  /** Whether an open menu is modal. */
  readonly modal?: boolean;
  /** Class names for the root element. */
  readonly className?: string;
  /** The system prop of the root element. */
  readonly sx?: object;
  readonly children?: ReactNode;
}

/** The bar. */
export function MenubarView({ className, ...rest }: MenubarViewProps): ReactNode {
  return createElement(Root, {
    ...(rest as object),
    className: className ? `MuiMenubar-root ${className}` : 'MuiMenubar-root',
  });
}

/** Props of {@link MenubarMenuView}. */
export interface MenubarMenuViewProps {
  /** The text of the button that opens the menu. */
  readonly label?: ReactNode;
  /** Whether the menu cannot be opened. */
  readonly disabled?: boolean;
  /** The offset of the popup from its trigger, in pixels. */
  readonly sideOffset?: number;
  /** The offset along the trigger, in pixels. */
  readonly alignOffset?: number;
  readonly children?: ReactNode;
}

/** A trigger with the popup it opens. */
export function MenubarMenuView({
  label,
  disabled,
  sideOffset = 4,
  alignOffset = -2,
  children,
}: MenubarMenuViewProps): ReactNode {
  return (
    <Menu.Root disabled={disabled}>
      <Trigger>{label}</Trigger>
      <Menu.Portal>
        <Menu.Positioner sideOffset={sideOffset} alignOffset={alignOffset}>
          <Popup>{children}</Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

/** Props of {@link MenubarItemView}. */
export interface MenubarItemViewProps extends EntryProps {
  /** An icon before the content. */
  readonly icon?: ReactNode;
  /** Called with the click event. */
  readonly onClick?: (event: unknown) => void;
}

/** A plain item. */
export function MenubarItemView({
  icon,
  hint,
  children,
  ...rest
}: MenubarItemViewProps): ReactNode {
  return (
    <Item {...(rest as object)}>
      {icon ? <Icon>{icon}</Icon> : null}
      {children}
      {hint ? <Hint>{hint}</Hint> : null}
    </Item>
  );
}

/** Props of {@link MenubarCheckboxItemView}. */
export interface MenubarCheckboxItemViewProps extends EntryProps {
  /** Whether the item is checked. */
  readonly checked?: boolean;
  /** Called with the new state. */
  readonly onCheckedChange?: (checked: boolean) => void;
}

/** An item that is switched on and off. */
export function MenubarCheckboxItemView({
  hint,
  children,
  ...rest
}: MenubarCheckboxItemViewProps): ReactNode {
  return (
    <CheckboxItem {...(rest as object)}>
      <Mark>
        <Menu.CheckboxItemIndicator>✓</Menu.CheckboxItemIndicator>
      </Mark>
      {children}
      {hint ? <Hint>{hint}</Hint> : null}
    </CheckboxItem>
  );
}

/** Props of {@link MenubarRadioGroupView}. */
export interface MenubarRadioGroupViewProps {
  /** The chosen value. */
  readonly value?: unknown;
  /** Whether the whole group is disabled. */
  readonly disabled?: boolean;
  /** Called with the chosen value. */
  readonly onValueChange?: (value: unknown) => void;
  readonly children?: ReactNode;
}

/** A group of mutually exclusive items. */
export function MenubarRadioGroupView(props: MenubarRadioGroupViewProps): ReactNode {
  return <Menu.RadioGroup {...(props as object)} />;
}

/** Props of {@link MenubarRadioItemView}. */
export interface MenubarRadioItemViewProps extends EntryProps {
  /** The value the group takes when the item is chosen. */
  readonly value?: unknown;
}

/** One of the exclusive items. */
export function MenubarRadioItemView({
  hint,
  children,
  ...rest
}: MenubarRadioItemViewProps): ReactNode {
  return (
    <RadioItem {...(rest as { value: unknown })}>
      <Mark>
        <Menu.RadioItemIndicator>●</Menu.RadioItemIndicator>
      </Mark>
      {children}
      {hint ? <Hint>{hint}</Hint> : null}
    </RadioItem>
  );
}

/** The line between entries. */
export function MenubarSeparatorView(): ReactNode {
  return <Separator />;
}

/** Props of {@link MenubarGroupView}. */
export interface MenubarGroupViewProps {
  /** The heading of the group. */
  readonly label?: ReactNode;
  readonly children?: ReactNode;
}

/** Entries under a heading. */
export function MenubarGroupView({ label, children }: MenubarGroupViewProps): ReactNode {
  return (
    <Menu.Group>
      {label ? <GroupLabel>{label}</GroupLabel> : null}
      {children}
    </Menu.Group>
  );
}

/** Props of {@link MenubarSubmenuView}. */
export interface MenubarSubmenuViewProps {
  /** The text of the entry that opens the submenu. */
  readonly label?: ReactNode;
  /** An icon before the label. */
  readonly icon?: ReactNode;
  /** Whether the submenu cannot be opened. */
  readonly disabled?: boolean;
  readonly children?: ReactNode;
}

/** An entry that opens a nested menu. */
export function MenubarSubmenuView({
  label,
  icon,
  disabled,
  children,
}: MenubarSubmenuViewProps): ReactNode {
  return (
    <Menu.SubmenuRoot disabled={disabled}>
      <SubmenuTrigger>
        {icon ? <Icon>{icon}</Icon> : null}
        {label}
        <Arrow aria-hidden>›</Arrow>
      </SubmenuTrigger>
      <Menu.Portal>
        <Menu.Positioner sideOffset={-4} alignOffset={-4}>
          <Popup>{children}</Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.SubmenuRoot>
  );
}
