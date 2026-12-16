import { Component, input, Input, OnChanges, SimpleChanges } from '@angular/core';


@Component({
    selector: 'ia-scan-pdf',
    templateUrl: './scan-pdf.component.html',
    styleUrls: ['./scan-pdf.component.scss'],
    standalone: false
})
export class ScanPdfComponent implements OnChanges {
    @Input() public imagePaths: string[];
    @Input() public zoomFactor: number;
    @Input() public showPage: number;
    showAll = input<boolean>(false);

    public pdfSrc: string;

    public pdfNotFound = false;

    public path: URL;
    public page: number;

    public isLoaded = false;
    errorMessage: string;

    constructor() { }

    ngOnChanges(changes: SimpleChanges) {
        this.page = this.showPage + 1;
        if (changes.imagePaths) {
            const url = this.imagePaths[0];
            this.pdfSrc = url;
        }
    }

    /**
     * callback for ng2-pdf-viewer loadcomplete event,
     * fires after all pdf data is received and loaded by the viewer.
     */
    afterLoadComplete() {
        this.isLoaded = true;
    }

    onError(error: any) {
        console.error(error);
        this.pdfNotFound = true;
    }
}
