import { Component, computed, model, signal } from '@angular/core';

import * as _ from 'lodash';

import { TermsAggregator, TermsResult } from '@models/aggregation';
import { SearchService } from '@services';
import { MultipleChoiceFilter, MultipleChoiceFilterOptions } from '@models';
import { BaseFilterComponent } from '../base-filter.component';
import { MultiSelectLazyLoadEvent } from 'primeng/multiselect';
import { actionIcons } from '@app/shared/icons';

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

    filteredOptions = computed(() => this.filterOptions(this.options(), this.query()));
    allChecked = computed(() => this.totalState(this.filteredOptions()))


    constructor(private searchService: SearchService) {
        super();
    }

    get labelText(): string {
        if (this.data.length) {
            return this.data.map(value => this.options().find(item => item.value = value)?.label || value).join(', ');
        } else {
            return 'Choose';
        }
    }

    toggleOption(value) {
        if (this.data.includes(value)) {
            this.removeOption(value);
        } else {
            this.addOption(value);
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
        // const options = this.filterOptions(this.options, this.query());
        // if (_.every(options, option => this.data.includes(option.value))) {
        //     for (let option of options) {
        //         this.removeOption(option.value);
        //     }
        // } else {
        //     for (let option of options) {
        //         if (!this.data.includes(option.value)) {
        //             this.addOption(option.value);
        //         }
        //     }
        // }
    }

    private addOption(value) {
        this.update(this.data.concat([value]));
    }

    private removeOption(value) {
        this.update(this.data.filter(item => item !== value));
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
        this.getOptions();
    }

    onQueryModelUpdate(): void {
        if( this.allOptionsCalled ) {
            this.getOptions(true);
        }
        this.getOptions(false);
    }

    /** Gets all the filter options from ES, only if there are more than 10 options for that filter */
    getAllOptionsFromES() {
        const optionCount = (this.filter.corpusField.filterOptions as MultipleChoiceFilterOptions).option_count;
        if (optionCount > 10) {
            this.getOptions(true);
            this.allOptionsCalled = true;
        }
    }

    private async getOptions(all: boolean = false): Promise<void> {
        if (this.filter && this.queryModel) {
            // optionCount is set to the maximum when the filter panel is shown, but not when other filters change
            const optionCount = all ? 10000 : (this.filter.corpusField.filterOptions as MultipleChoiceFilterOptions).option_count;
            const aggregator = new TermsAggregator(this.filter.corpusField, optionCount);
            const queryModel = this.queryModel.clone();
            queryModel.filterForField(this.filter.corpusField).deactivate();

            const parseOption = (item: TermsResult) => ({
                label: item.key, value: item.key, doc_count: item.doc_count
            });
            this.searchService.aggregateSearch(
                queryModel.corpus, queryModel, aggregator
            ).then(result => {
                console.log(_.sortBy(result.map(parseOption), option => option.label));
                // this.options = _.sortBy(result.map(parseOption), option => option.label)
            }
            ).catch(() =>
                this.options.set([])
            );
        }
    }
}
