/* eslint-disable new-cap */
import { html, css, LitElement } from 'lit';
import { CellsPageMixin } from '@cells/cells-page-mixin';
import { sphericaReturn } from '@bbva-web-components/bbva-foundations-icons';
import { DemoSphericaTemplate } from '@cells-demo/demo-spherica-template';
import { ScopedElementsMixin } from '@open-wc/scoped-elements/lit-element.js';
import { BbvaLink } from '@bbva-web-components/bbva-link';
import {BbvaListGoal} from '@bbva-web-components/bbva-list-goal';

const iconReturn = sphericaReturn();

class DataPage extends CellsPageMixin(ScopedElementsMixin(LitElement)) {
  static get is() {
    return 'data-page';
  }

  static get properties() {
    return {
      totalSavedAmount: { type: Number },
      totalGoalAmount: { type: Number },
      goals: { type: Array }
    };
  }

  constructor() {
    super();
    this.totalGoalAmount = 0;
    this.totalSavedAmount = 0;
    this.handleChannels();
  }

  static get styles() {
    return css`
    bbva-web-link {
      margin: 1rem 0;
    }
  `;
  }

  static get scopedElements() {
    return {
      'demo-spherica-template': DemoSphericaTemplate,
      'bbva-list-goal': BbvaListGoal,
      'bbva-link': BbvaLink,
    };
  }

  gotoGoal() {
    this.navigate('goal');
  }

  handleChannels() {
    this.subscribe('total-goals-channel', data => {
      this.totalGoalAmount = data.totalGoalAmount;
      this.totalSavedAmount = data.totalSavedAmount;
    });
  }

  render() {
    return html`
      <demo-spherica-template class="template">
        <div slot="app-main-content">
          <bbva-link @click=${this.gotoGoal} icon=${iconReturn}>Back to goal page</bbva-link>
          ${this._summaryTpl}
        </div>
      </demo-spherica-template>
    `;
  }

  get _summaryTpl() {
    return html`
    <bbva-list-goal
      goal-title="Summary"
      progress-bar-color="#48AE64"
      amount=${this.totalSavedAmount}
      total-amount=${this.totalGoalAmount}
      show-amounts
      decimals-hidden
      description3="Saved"
      percentage
      badge-type="success"
      badge-title="${this.totalSavedAmount >= this.totalGoalAmount ? 'Completed!' : ''}"
    ></bbva-list-goal>
  `;
  }

}
window.customElements.define(DataPage.is, DataPage);
