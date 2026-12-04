A skeleton is a gray placeholder in the shape of the content that is still loading, so the page does not jump when the content arrives. `mui-skeleton` renders MUI's `Skeleton`.

MUI documentation: <https://mui.com/material-ui/react-skeleton/>.

## Variants

`text`, `circular`, `rectangular` and `rounded`. Set the size with `width` and `height`, or through `sx`.

{{ NgDocActions.demo('SkeletonBasicDemo') }}

## Animations

The default is a pulse. `animation="wave"` sweeps a highlight across; `[animation]="false"` turns it off.

{{ NgDocActions.demo('SkeletonAnimationsDemo') }}

## Inferring dimensions

Put the real content inside the skeleton and it takes that content's size, which keeps the layout stable. Set `width` (or `height`) for the part the content does not decide.

{{ NgDocActions.demo('SkeletonChildrenDemo') }}

## Not covered

The MUI page's "YouTube" and "Facebook" sections are compositions of the variants above with `Avatar`, `Box` and `Card`; the same parts exist here.

## Video card

Several skeletons compose the placeholder of a card: a rectangle for the picture and text lines under it.

{{ NgDocActions.demo('SkeletonYoutubeDemo') }}

## Facebook-style card

A card with an avatar, a title and an image. A switch toggles between the skeleton and the loaded content.

{{ NgDocActions.demo('SkeletonFacebookDemo') }}

## Playground

{{ NgDocActions.playground('SkeletonPlayground') }}

## Angular specifics

- Show a skeleton with `@if (loading())` (or `@defer`'s `@placeholder`) and swap it for the content, as the last demo does.
- Content inside a skeleton is rendered invisible but measured; it is not interactive.

## Accessibility

A skeleton is decorative and hidden from assistive technology by its own styling of the content. Tell the user that loading is in progress somewhere on the page (a live region or a progress indicator).

## API

`MuiSkeleton`. React API: <https://mui.com/material-ui/api/skeleton/>.
