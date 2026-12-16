import { Component, computed, inject, input } from '@angular/core';
import { Corpus, CorpusField, FoundDocument } from '@app/models';
import { DocumentMedia } from '@app/models/media';
import { ApiService } from '@app/services';
import { actionIcons } from '@app/shared/icons';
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

    value = computed<DocumentMedia[] | DocumentMedia | null>(
        () => this.document().fieldValue(this.field())
    );
    attachments = computed<DocumentMedia[]>(() => {
        const value = this.value();
        return this.unpackArray(value).filter(this.hasContent)
    });

    actionIcons = actionIcons;

    private apiService = inject(ApiService);

    getMimeType(attachment: DocumentMedia): string {
        if (attachment.type) {
            return attachment.type;
        }
        return this.corpus().scanImageType;
    }

    getUrl(attachment: DocumentMedia, index: number): string {
        if (attachment.url) {
            return attachment.url;
        }
        return this.apiService.mediaPath(
            this.corpus().name,
            this.document().id,
            this.field().name,
            index,
        );
    }

    unpackArray(value: DocumentMedia[] | DocumentMedia | null): DocumentMedia[] {
        if (_.isArray(value)) {
            return value;
        } else if (value) {
            return [value];
        } else {
            return [];
        }
    }

    hasContent(attachment: DocumentMedia): boolean {
        return !!(attachment.path || attachment.url);
    }
}
