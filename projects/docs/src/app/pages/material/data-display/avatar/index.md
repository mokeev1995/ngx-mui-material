An avatar is a picture, a letter or an icon that stands for a person or an object. `mui-avatar` renders MUI `Avatar`; `mui-avatar-group` renders `AvatarGroup`.

MUI documentation: <https://mui.com/material-ui/react-avatar/>.

## Image avatars

Give `src` and `alt`; MUI draws the picture inside a round avatar.

{{ NgDocActions.demo('AvatarBasicDemo') }}

## Letter avatars

Without an image, the content is shown: initials or a letter. Colors come from `sx`.

{{ NgDocActions.demo('AvatarLettersDemo') }}

## Sizes

There is no size input: set `width` and `height` in `sx`.

{{ NgDocActions.demo('AvatarSizesDemo') }}

## Icon avatars

An icon is content like any other.

{{ NgDocActions.demo('AvatarIconsDemo') }}

## Variants

`circular` (the default), `rounded` and `square`.

{{ NgDocActions.demo('AvatarVariantsDemo') }}

## Fallbacks

If the image fails to load, MUI shows the content of the avatar. With no content at all, MUI's own fallbacks apply: the first letter of `alt`, or the person icon. By default the wrapper checks the content once, after the first render. If the content of an avatar can come and go while it is on screen (`@if`, a text binding that becomes empty), set `[watchContent]="true"`: the avatar then switches between the fallback and its content. **This can hurt performance:** for an avatar that has no content, the wrapper renders a hidden view after every render of the application, so leave it off in long lists.

{{ NgDocActions.demo('AvatarFallbacksDemo') }}

## Grouped

`mui-avatar-group` stacks its `mui-avatar` children. `max` limits how many are shown, `total` is the real count when you only list some, `spacing` sets the overlap.

{{ NgDocActions.demo('AvatarGroupedDemo') }}

## With badge

A `mui-badge` around an avatar marks its status.

{{ NgDocActions.demo('AvatarBadgeDemo') }}

## Playground

{{ NgDocActions.playground('AvatarPlayground') }}

## Angular specifics

Avatars inside `mui-avatar-group` are rendered by the group (a collected child, ADR 0004): they have no element of their own in the DOM, so `(click)` on them does not fire. Put clickable content inside the avatar instead.

## Accessibility

Give image avatars a meaningful `alt`; a purely decorative avatar next to a name can have `alt=""`.

## API

`MuiAvatar`, `MuiAvatarGroup`. React API: <https://mui.com/material-ui/api/avatar/>, <https://mui.com/material-ui/api/avatar-group/>.
