import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MediaFieldComponent } from './media-field.component';
import { corpusFactory, mediaFieldFactory } from '@mock-data/corpus';
import { exampleValues, makeDocument } from '@mock-data/constructor-helpers';

describe('MediaFieldComponent', () => {
    let component: MediaFieldComponent;
    let fixture: ComponentFixture<MediaFieldComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            declarations: [MediaFieldComponent]
        })
            .compileComponents();

        fixture = TestBed.createComponent(MediaFieldComponent);
        const corpus = corpusFactory();
        const field = mediaFieldFactory();
        corpus.scanImageType = 'image/jpeg';
        corpus.fields.push(field);
        const doc = makeDocument({
            ...exampleValues,
            scan: { 'path': 'images/0001.jpg' }
        }, corpus);
        fixture.componentRef.setInput('corpus', corpus);
        fixture.componentRef.setInput('field', field);
        fixture.componentRef.setInput('document', doc);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
