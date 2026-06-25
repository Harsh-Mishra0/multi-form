import type { Schema, Struct } from '@strapi/strapi';

export interface SharedButton extends Struct.ComponentSchema {
  collectionName: 'components_shared_buttons';
  info: {
    displayName: 'button';
  };
  attributes: {
    disabled: Schema.Attribute.Boolean;
    text: Schema.Attribute.String;
    variant: Schema.Attribute.Enumeration<['primary', 'secondary', 'success']>;
  };
}

export interface SharedFormField extends Struct.ComponentSchema {
  collectionName: 'components_shared_form_fields';
  info: {
    displayName: 'form-field';
  };
  attributes: {
    lable: Schema.Attribute.String;
    name: Schema.Attribute.String;
    placeholder: Schema.Attribute.String;
    required: Schema.Attribute.Boolean;
    type: Schema.Attribute.Enumeration<['text', 'email', 'tel']>;
  };
}

export interface SharedSidebarStep extends Struct.ComponentSchema {
  collectionName: 'components_shared_sidebar_steps';
  info: {
    displayName: 'sidebar-step';
  };
  attributes: {
    stepNumber: Schema.Attribute.Integer;
    title: Schema.Attribute.String;
  };
}

export interface StepsAddon extends Struct.ComponentSchema {
  collectionName: 'components_steps_addons';
  info: {
    displayName: 'Addon';
  };
  attributes: {
    discription: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
  };
}

export interface StepsPersonalInfo extends Struct.ComponentSchema {
  collectionName: 'components_steps_personal_infos';
  info: {
    displayName: 'personal-info';
  };
  attributes: {
    description: Schema.Attribute.Text;
    fields: Schema.Attribute.Component<'shared.form-field', true>;
    heading: Schema.Attribute.String;
  };
}

export interface StepsSelectPlan extends Struct.ComponentSchema {
  collectionName: 'components_steps_select_plans';
  info: {
    displayName: 'select-plan';
  };
  attributes: {
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    monthlyLable: Schema.Attribute.String;
    yearlyLable: Schema.Attribute.String;
  };
}

export interface StepsSummary extends Struct.ComponentSchema {
  collectionName: 'components_steps_summaries';
  info: {
    displayName: 'summary';
  };
  attributes: {
    discription: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
  };
}

export interface StepsThankYou extends Struct.ComponentSchema {
  collectionName: 'components_steps_thank_yous';
  info: {
    displayName: 'thank-you';
  };
  attributes: {
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'shared.button': SharedButton;
      'shared.form-field': SharedFormField;
      'shared.sidebar-step': SharedSidebarStep;
      'steps.addon': StepsAddon;
      'steps.personal-info': StepsPersonalInfo;
      'steps.select-plan': StepsSelectPlan;
      'steps.summary': StepsSummary;
      'steps.thank-you': StepsThankYou;
    }
  }
}
