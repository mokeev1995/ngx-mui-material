Ratings let users give an opinion as a number of stars. `mui-rating` renders the Material UI `Rating` as a form control: `[(value)]`, `formControlName`, `ngModel` or `[formField]`; `null` means no rating yet.

MUI documentation: <https://mui.com/material-ui/react-rating/>.

## Basic rating

`[(value)]` is the chosen number of stars, `null` while nothing is chosen. `max` is the number of stars (5 by default); clicking the chosen star again clears it.

{{ NgDocActions.demo('RatingBasicDemo') }}

## Hover feedback

`(changeActive)` emits the star under the pointer (or `-1` when there is none), which is enough for a label such as "Good".

{{ NgDocActions.demo('RatingHoverDemo') }}

## Sizes

`size` is `small`, `medium` (the default) or `large`.

{{ NgDocActions.demo('RatingSizesDemo') }}

## Half ratings

`precision` of `0.5` lets users choose half stars.

{{ NgDocActions.demo('RatingPrecisionDemo') }}

## Customization

`icon` and `emptyIcon` take a string or a template (`<ng-template reactSlot="icon">`); `sx` changes the colors.

{{ NgDocActions.demo('RatingCustomizationDemo') }}

## In forms

`mui-rating` is a form control: `[formField]`, `formControlName` or `ngModel`. It is touched when it loses focus; a `Validators.required` form marks no rating as invalid.

{{ NgDocActions.demo('RatingFormsDemo') }}
