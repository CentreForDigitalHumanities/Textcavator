import { Component, input } from '@angular/core';
import { Corpus, CorpusField, FoundDocument } from '@app/models';

@Component({
    selector: 'ia-media-field',
    templateUrl: './media-field.component.html',
    styleUrl: './media-field.component.scss',
    standalone: false,
})
export class MediaFieldComponent {
    corpus = input.required<Corpus>();
    field = input.required<CorpusField>();
    document = input.required<FoundDocument>();
}
