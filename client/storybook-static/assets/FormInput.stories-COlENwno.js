import{c as e,i as t}from"./preload-helper-usAeo7Bx.js";import{t as n}from"./iframe-DRIGTuE-.js";import{t as r}from"./jsx-runtime-O9QVJvLM.js";import{n as i,t as a}from"./FormInput-BP85SM4i.js";var o,s,c,l,u,d,f,p,m,h;t((()=>{o=e(n(),1),i(),s=r(),c={title:`Auth/Components/FormInput`,component:a,parameters:{layout:`centered`,docs:{description:{component:`A reusable form input component with support for email, password, and text types. Includes password visibility toggle, error validation, and accessibility features.`}}},tags:[`autodocs`],argTypes:{type:{control:`select`,options:[`email`,`password`,`text`],description:`Input type that determines the input behavior`},disabled:{control:`boolean`,description:`Disables the input field`},error:{control:`text`,description:`Error message to display below the input`}}},l={render:e=>{let[t,n]=(0,o.useState)(``);return(0,s.jsx)(a,{...e,value:t,onChange:e=>n(e.target.value),type:`email`,label:`Email Address`,placeholder:`Enter your email`,name:`email`})}},u={render:e=>{let[t,n]=(0,o.useState)(``);return(0,s.jsx)(a,{...e,value:t,onChange:e=>n(e.target.value),type:`password`,label:`Password`,placeholder:`Enter your password`,name:`password`})}},d={render:e=>{let[t,n]=(0,o.useState)(``);return(0,s.jsx)(a,{...e,value:t,onChange:e=>n(e.target.value),type:`text`,label:`Full Name`,placeholder:`Enter your full name`,name:`fullname`})}},f={render:e=>{let[t,n]=(0,o.useState)(`invalid-email`);return(0,s.jsx)(a,{...e,value:t,onChange:e=>n(e.target.value),type:`email`,label:`Email Address`,placeholder:`Enter your email`,name:`email`,error:`Please enter a valid email address`})}},p={render:e=>{let[t,n]=(0,o.useState)(`pre-filled`);return(0,s.jsx)(a,{...e,value:t,onChange:e=>n(e.target.value),type:`text`,label:`Disabled Field`,placeholder:`This field is disabled`,name:`disabled`,disabled:!0})}},m={render:e=>{let[t,n]=(0,o.useState)(`securePassword123`);return(0,s.jsx)(a,{...e,value:t,onChange:e=>n(e.target.value),type:`password`,label:`Confirm Password`,placeholder:`Re-enter your password`,name:`confirmPassword`})},parameters:{docs:{description:{story:`Password field with visibility toggle. Click the eye icon to show/hide password.`}}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [value, setValue] = useState('');
    return <FormInput {...args} value={value} onChange={e => setValue(e.target.value)} type="email" label="Email Address" placeholder="Enter your email" name="email" />;
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [value, setValue] = useState('');
    return <FormInput {...args} value={value} onChange={e => setValue(e.target.value)} type="password" label="Password" placeholder="Enter your password" name="password" />;
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [value, setValue] = useState('');
    return <FormInput {...args} value={value} onChange={e => setValue(e.target.value)} type="text" label="Full Name" placeholder="Enter your full name" name="fullname" />;
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [value, setValue] = useState('invalid-email');
    return <FormInput {...args} value={value} onChange={e => setValue(e.target.value)} type="email" label="Email Address" placeholder="Enter your email" name="email" error="Please enter a valid email address" />;
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [value, setValue] = useState('pre-filled');
    return <FormInput {...args} value={value} onChange={e => setValue(e.target.value)} type="text" label="Disabled Field" placeholder="This field is disabled" name="disabled" disabled={true} />;
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [value, setValue] = useState('securePassword123');
    return <FormInput {...args} value={value} onChange={e => setValue(e.target.value)} type="password" label="Confirm Password" placeholder="Re-enter your password" name="confirmPassword" />;
  },
  parameters: {
    docs: {
      description: {
        story: 'Password field with visibility toggle. Click the eye icon to show/hide password.'
      }
    }
  }
}`,...m.parameters?.docs?.source}}},h=[`EmailInput`,`PasswordInput`,`TextInput`,`WithError`,`Disabled`,`PasswordWithToggle`]}))();export{p as Disabled,l as EmailInput,u as PasswordInput,m as PasswordWithToggle,d as TextInput,f as WithError,h as __namedExportsOrder,c as default};