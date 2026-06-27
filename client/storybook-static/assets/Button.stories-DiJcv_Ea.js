import{i as e}from"./preload-helper-usAeo7Bx.js";import{n as t,t as n}from"./Button-DZ0M5MJe.js";var r,i,a,o,s,c,l,u;e((()=>{t(),r={title:`Auth/Components/Button`,component:n,parameters:{layout:`centered`,docs:{description:{component:`A versatile button component for form submissions and user interactions. Supports primary and secondary variants with loading and disabled states.`}}},tags:[`autodocs`],argTypes:{variant:{control:`select`,options:[`primary`,`secondary`],description:`The visual style variant of the button`},disabled:{control:`boolean`,description:`Disables the button and prevents interaction`},loading:{control:`boolean`,description:`Shows a loading spinner and disables the button`},fullWidth:{control:`boolean`,description:`Makes the button take full width of its container`},type:{control:`select`,options:[`button`,`submit`,`reset`],description:`HTML button type attribute`}}},i={args:{children:`Click me`,variant:`primary`,onClick:()=>console.log(`Primary button clicked`)}},a={args:{children:`Secondary Button`,variant:`secondary`,onClick:()=>console.log(`Secondary button clicked`)}},o={args:{children:`Submit`,variant:`primary`,loading:!0}},s={args:{children:`Disabled Button`,variant:`primary`,disabled:!0}},c={args:{children:`Full Width Button`,variant:`primary`,fullWidth:!0},parameters:{layout:`padded`}},l={args:{children:`Submit Form`,variant:`primary`,type:`submit`}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Click me',
    variant: 'primary',
    onClick: () => console.log('Primary button clicked')
  }
}`,...i.parameters?.docs?.source}}},a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Secondary Button',
    variant: 'secondary',
    onClick: () => console.log('Secondary button clicked')
  }
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Submit',
    variant: 'primary',
    loading: true
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Disabled Button',
    variant: 'primary',
    disabled: true
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Full Width Button',
    variant: 'primary',
    fullWidth: true
  },
  parameters: {
    layout: 'padded'
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Submit Form',
    variant: 'primary',
    type: 'submit'
  }
}`,...l.parameters?.docs?.source}}},u=[`Primary`,`Secondary`,`Loading`,`Disabled`,`FullWidth`,`Submit`]}))();export{s as Disabled,c as FullWidth,o as Loading,i as Primary,a as Secondary,l as Submit,u as __namedExportsOrder,r as default};