/* eslint-disable new-cap  */
import {html, css, LitElement} from 'lit';
import {CellsPageMixin} from '@cells/cells-page-mixin';
import {DemoSphericaTemplate} from '@cells-demo/demo-spherica-template';
import {ScopedElementsMixin} from '@open-wc/scoped-elements/lit-element.js';

/** component for the goal page */
import {BbvaFormField} from '@bbva-web-components/bbva-form-field';
import {BbvaFormAmount} from '@bbva-web-components/bbva-form-amount';
import {BbvaButtonDefault} from '@bbva-web-components/bbva-button-default';
import {BbvaListGoal} from '@bbva-web-components/bbva-list-goal';
import { sphericaTrash } from '@bbva-web-components/bbva-foundations-icons';
import { BbvaLink } from '@bbva-web-components/bbva-link';

const iconTrash = sphericaTrash();

class GoalPage extends CellsPageMixin(ScopedElementsMixin(LitElement)) {
  static get is() {
    return 'goal-page';
  }

  static get properties() {
    return {
      goals: {type: Array},
      newGoalDescription: {type: String},
      newGoalAmount: {type: Number}
    };
  }

  constructor() {
    super();
    this.goals = [];
    this.newGoalDescription = '';
    this.newGoalAmount = 0;
  }

  static get styles() {
    return css`
    .form > *, bbva-web-link {
      margin-top: 1rem;
    }
  `;
  }

  static get scopedElements() {
    return {
      'demo-spherica-template': DemoSphericaTemplate,
      'bbva-form-field': BbvaFormField,
      'bbva-form-amount': BbvaFormAmount,
      'bbva-button-default': BbvaButtonDefault,
      'bbva-list-goal': BbvaListGoal,
      'bbva-link': BbvaLink,
    };
  }

  get totals() {
    let totalGoalAmount = 0;
    let totalSavedAmount = 0;
    this.goals.forEach(g => {
      totalGoalAmount = totalGoalAmount + g.goalAmount;
      totalSavedAmount = totalSavedAmount + g.savedAmount;
    });
    return {totalGoalAmount, totalSavedAmount};
  }

  addGoal() {
    this.goals = [...this.goals, {
      description: this.newGoalDescription,
      savedAmount: 0,
      goalAmount: this.newGoalAmount
    }
    ];
    this.newGoalDescription = '';
    this.newGoalAmount = 0;
  }

  get noGoalData() {
    return (this.newGoalDescription.trim() === '') || (this.newGoalAmount <= 0);
  }

  addMoney(selecteIndex) {
    this.goals[selecteIndex].savedAmount = this.goals[selecteIndex].savedAmount + 10;
    this.goals = [].concat(this.goals);
  }

  removeGoal(selecteIndex) {
    this.goals.splice(selecteIndex, 1);
    this.goals = [].concat(this.goals);
  }

  gotoData() {
    this.publish('total-goals-channel', this.totals);
    this.navigate('data');
  }

  get _formTpl() {
    return html`
    <div class="form">
      <bbva-form-field
        @change=${ e=> {
    this.newGoalDescription = e.target.value;
  }}
        label="Goal"
        value=${this.newGoalDescription}>
      </bbva-form-field>
      <bbva-form-amount
        @form-amount-input-change=${e => {
    this.newGoalAmount = e.detail.amount;
  }}
        label="Amount"
        amount=${this.newGoalAmount}>
      </bbva-form-amount>
      <bbva-button-default
        @click=${this.addGoal}
        ?disabled=${this.noGoalData}>
        Add
      </bbva-button-default>
    </div>
  `;
  }

  get _listTpl() {
    return html`
   ${this.goals.map((g, i) =>
    html`
      <bbva-list-goal
        progress-bar-color="#48AE64"
        goal-title=${g.description}
        amount=${g.savedAmount}
        total-amount=${g.goalAmount}
        simple-link=${g.savedAmount < g.goalAmount ? 'Add 10€' : ''}
        icon=${iconTrash}
        decimals-hidden
        show-amount-result
        description3="Missing"
        icon-has-action
        badge-type="success"
        badge-title="${g.savedAmount >= g.goalAmount ? 'Completed!' : ''}"
        @list-goal-simple-link-click=${e => this.addMoney(i)}
        @list-goal-action-click=${e => this.removeGoal(i)}
        >
      </bbva-list-goal><hr>`
  )
}
  `;
  }

  render() {
    return html`
      <demo-spherica-template class="template" page-title="My Goals">
        <div slot="app-main-content">
          ${this._formTpl}
          ${this._listTpl}
          <bbva-link @click=${this.gotoData}>Go to data page</bbva-link>
        </div>
      </demo-spherica-template>`;
  }
}

window.customElements.define(GoalPage.is, GoalPage);
