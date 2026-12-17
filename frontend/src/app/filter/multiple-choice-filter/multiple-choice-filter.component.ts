import { Component, computed, model, signal } from '@angular/core';

import * as _ from 'lodash';

import { TermsAggregator, TermsResult } from '@models/aggregation';
import { SearchService } from '@services';
import { MultipleChoiceFilter, MultipleChoiceFilterOptions } from '@models';
import { BaseFilterComponent } from '../base-filter.component';
import { actionIcons } from '@app/shared/icons';
import { toSignal } from '@angular/core/rxjs-interop';

type MenuOption = { label: string; value: string; doc_count: number };

@Component({
    selector: 'ia-multiple-choice-filter',
    templateUrl: './multiple-choice-filter.component.html',
    styleUrls: ['./multiple-choice-filter.component.scss'],
    standalone: false
})
export class MultipleChoiceFilterComponent extends BaseFilterComponent<MultipleChoiceFilter> {
    options = signal<MenuOption[]>([]);
    allOptionsCalled: boolean = false;
    query = model<string>('');
    actionIcons = actionIcons;

    isOpened = signal<boolean>(false);
    filteredOptions = computed(() => this.filterOptions(this.options(), this.query()));
    allChecked = computed(() => this.totalState(this.filteredOptions()));

    private fetchLimit = computed(() => {
        const optionCount = (this.filter.corpusField.filterOptions as MultipleChoiceFilterOptions).option_count || 10;
        const limit = this.isOpened() ? 10 : Infinity;
        return Math.min(limit, optionCount);
    });

    constructor(private searchService: SearchService) {
        super();
    }

    get labelText(): string {
        if (this.data.length) {
            return this.data.map(value => this.options().find(item => item.value == value)?.label || value).join(', ');
        } else {
            return 'Choose';
        }
    }

    onOpenChange(opened: boolean) {
        this.isOpened.update(value => value || opened);
    }

    toggleOption(value) {
        if (this.data.includes(value)) {
            this.removeOptions([value]);
        } else {
            this.addOptions([value]);
        }
    }

    totalState(options: MenuOption[]): boolean | null {;
        const isChecked = option => this.data.includes(option.value);
        if (!options.length) {
            return false
        }
        if (_.every(options, isChecked)) {
            return true;
        }
        if (_.some(options, isChecked)) {
            return null;
        }
        return false;
    }

    toggleAll() {
        const values = this.filteredOptions().map(option => option.value);
        const state = this.allChecked();
        if (state === true) {
            this.removeOptions(values);
        } else if (state === false) {
            this.addOptions(values);
        } else {
            const toAdd = values.filter(value => !this.data.includes(value));
            this.addOptions(toAdd);
        }
    }

    private addOptions(values) {
        this.update(this.data.concat(values));
    }

    private removeOptions(values) {
        this.update(this.data.filter(item => !values.includes(item)));
    }

    private filterOptions(options: MenuOption[], query: string) {
        const filtered = options.filter(option => this.matchQuery(option, query));
        return filtered;
    }

    private matchQuery(value: MenuOption, query: string): boolean {
        if (!query.length) {
            return true;
        }
        const valueAsString = `${value.value}`;
        return valueAsString.toLowerCase().includes(query.toLocaleLowerCase())
    }

    onFilterSet(): void {
        this.getOptions().then(value => this.options.set(value));
    }

    onQueryModelUpdate(): void {
        this.getOptions().then(value => this.options.set(value));
    }

    formatOptions(results: TermsResult[]): MenuOption[] {
        return results.map(item => {
            return {
                label: item.key,
                value: item.key,
                doc_count: item.doc_count,
            };
        });
    }

    private async getOptions(): Promise<MenuOption[]> {
        if (this.filter && this.queryModel) {
            const optionCount = this.fetchLimit();
            const aggregator = new TermsAggregator(this.filter.corpusField, optionCount);
            const queryModel = this.queryModel.clone();
            queryModel.filterForField(this.filter.corpusField).deactivate();

            return this.searchService.aggregateSearch(
                queryModel.corpus, queryModel, aggregator
            ).then(result =>
                this.formatOptions(result)
            ).catch(() => []);
        } else {
            return Promise.resolve([]);
        }
    }
}
