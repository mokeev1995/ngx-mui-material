import { NgComponentOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, resource, type Type } from '@angular/core';
import { PREVIEWS } from './preview-registry';

/**
 * One demo alone in a 480×300 frame, for the gallery images (`/preview/<id>`); the placeholder for
 * pages that are not written yet (`/preview/planned`).
 */
@Component({
  selector: 'docs-preview',
  imports: [NgComponentOutlet],
  templateUrl: './preview.html',
  styleUrl: './preview.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Preview {
  /** Catalog id (route data). */
  readonly id = input.required<string>();

  protected readonly demo = resource<Type<unknown> | undefined, string>({
    params: () => this.id(),
    loader: ({ params }) => PREVIEWS[params]?.() ?? Promise.resolve(undefined),
  });
}
