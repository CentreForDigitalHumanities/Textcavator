import { Component, computed, input } from '@angular/core';
import { Corpus, CorpusField, FoundDocument } from '@app/models';
import _ from 'lodash';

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

    value = computed(() => this.document().fieldValue(this.field()));
    attachments = computed(() => {
        const value = this.value();
        if (_.isArray(value)) {
            return value;
        } else if (value) {
            return [value];
        } else {
            return [];
        }
    });
}
