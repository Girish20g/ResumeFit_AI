import{c as e,i as t}from"./preload-helper-usAeo7Bx.js";import{t as n}from"./iframe-DRIGTuE-.js";import{n as r,t as i}from"./Button-DZ0M5MJe.js";import{t as a}from"./jsx-runtime-O9QVJvLM.js";import{n as o,t as s}from"./FormInput-BP85SM4i.js";var c=t((()=>{})),l,u,d=t((()=>{n(),c(),l=a(),u=({children:e,onSubmit:t,title:n,subtitle:r,footerText:i})=>(0,l.jsx)(`div`,{className:`form-container`,children:(0,l.jsxs)(`div`,{className:`form-card`,children:[(0,l.jsxs)(`div`,{className:`form-header`,children:[(0,l.jsx)(`h1`,{className:`form-title`,children:n}),r&&(0,l.jsx)(`p`,{className:`form-subtitle`,children:r})]}),(0,l.jsx)(`form`,{onSubmit:t,className:`form-body`,children:e}),i&&(0,l.jsx)(`div`,{className:`form-footer`,children:i})]})}),u.__docgenInfo={description:``,methods:[],displayName:`FormContainer`,props:{children:{required:!0,tsType:{name:`ReactNode`},description:``},onSubmit:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(e: React.FormEvent) => void`,signature:{arguments:[{type:{name:`ReactFormEvent`,raw:`React.FormEvent`},name:`e`}],return:{name:`void`}}},description:``},title:{required:!0,tsType:{name:`string`},description:``},subtitle:{required:!1,tsType:{name:`string`},description:``},footerText:{required:!1,tsType:{name:`ReactNode`},description:``}}}})),f,p,m,h,g,_,v;t((()=>{d(),r(),o(),f=e(n(),1),p=a(),m={title:`Auth/Components/FormContainer`,component:u,parameters:{layout:`centered`,docs:{description:{component:`A container component that provides a consistent layout for authentication forms with header, body, and footer sections.`}}},tags:[`autodocs`]},h={render:e=>{let[t,n]=(0,f.useState)(``),[r,a]=(0,f.useState)(``),o=e=>{e.preventDefault(),console.log(`Login form submitted`,{email:t,password:r})};return(0,p.jsxs)(u,{...e,title:`Welcome Back`,subtitle:`Sign in to your account`,onSubmit:o,footerText:(0,p.jsxs)(`p`,{children:[`Don't have an account? `,(0,p.jsx)(`a`,{href:`#signup`,children:`Sign up`})]}),children:[(0,p.jsx)(s,{type:`email`,label:`Email`,placeholder:`your.email@example.com`,value:t,onChange:e=>n(e.target.value),name:`email`}),(0,p.jsx)(s,{type:`password`,label:`Password`,placeholder:`Enter your password`,value:r,onChange:e=>a(e.target.value),name:`password`}),(0,p.jsx)(i,{type:`submit`,fullWidth:!0,children:`Sign In`})]})}},g={render:e=>{let[t,n]=(0,f.useState)(``),[r,a]=(0,f.useState)(``),[o,c]=(0,f.useState)(``),[l,d]=(0,f.useState)(``),m=e=>{e.preventDefault(),console.log(`Register form submitted`,{fullName:t,email:r,password:o})};return(0,p.jsxs)(u,{...e,title:`Create Account`,subtitle:`Join us today`,onSubmit:m,footerText:(0,p.jsxs)(`p`,{children:[`Already have an account? `,(0,p.jsx)(`a`,{href:`#login`,children:`Sign in`})]}),children:[(0,p.jsx)(s,{type:`text`,label:`Full Name`,placeholder:`John Doe`,value:t,onChange:e=>n(e.target.value),name:`fullname`}),(0,p.jsx)(s,{type:`email`,label:`Email`,placeholder:`your.email@example.com`,value:r,onChange:e=>a(e.target.value),name:`email`}),(0,p.jsx)(s,{type:`password`,label:`Password`,placeholder:`Create a strong password`,value:o,onChange:e=>c(e.target.value),name:`password`}),(0,p.jsx)(s,{type:`password`,label:`Confirm Password`,placeholder:`Re-enter your password`,value:l,onChange:e=>d(e.target.value),name:`confirmPassword`}),(0,p.jsx)(i,{type:`submit`,fullWidth:!0,children:`Create Account`})]})}},_={args:{title:`Simple Form`,subtitle:`A basic form example`,onSubmit:e=>{e.preventDefault(),console.log(`Form submitted`)},children:(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(`p`,{children:`Form body content goes here`}),(0,p.jsx)(i,{type:`submit`,children:`Submit`})]})}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      console.log('Login form submitted', {
        email,
        password
      });
    };
    return <FormContainer {...args} title="Welcome Back" subtitle="Sign in to your account" onSubmit={handleSubmit} footerText={<p>
            Don't have an account? <a href="#signup">Sign up</a>
          </p>}>
        <FormInput type="email" label="Email" placeholder="your.email@example.com" value={email} onChange={e => setEmail(e.target.value)} name="email" />
        <FormInput type="password" label="Password" placeholder="Enter your password" value={password} onChange={e => setPassword(e.target.value)} name="password" />
        <Button type="submit" fullWidth>
          Sign In
        </Button>
      </FormContainer>;
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      console.log('Register form submitted', {
        fullName,
        email,
        password
      });
    };
    return <FormContainer {...args} title="Create Account" subtitle="Join us today" onSubmit={handleSubmit} footerText={<p>
            Already have an account? <a href="#login">Sign in</a>
          </p>}>
        <FormInput type="text" label="Full Name" placeholder="John Doe" value={fullName} onChange={e => setFullName(e.target.value)} name="fullname" />
        <FormInput type="email" label="Email" placeholder="your.email@example.com" value={email} onChange={e => setEmail(e.target.value)} name="email" />
        <FormInput type="password" label="Password" placeholder="Create a strong password" value={password} onChange={e => setPassword(e.target.value)} name="password" />
        <FormInput type="password" label="Confirm Password" placeholder="Re-enter your password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} name="confirmPassword" />
        <Button type="submit" fullWidth>
          Create Account
        </Button>
      </FormContainer>;
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Simple Form',
    subtitle: 'A basic form example',
    onSubmit: e => {
      e.preventDefault();
      console.log('Form submitted');
    },
    children: <>
        <p>Form body content goes here</p>
        <Button type="submit">Submit</Button>
      </>
  }
}`,..._.parameters?.docs?.source}}},v=[`LoginForm`,`RegisterForm`,`SimpleForm`]}))();export{h as LoginForm,g as RegisterForm,_ as SimpleForm,v as __namedExportsOrder,m as default};