import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./react-Dl6wxFMh.js";import{t as r}from"./jsx-runtime-DclU3Yl9.js";import{F as i,L as a,M as o,t as s,u as c}from"./src-VA9y2EzD.js";var l,u;function d(){return(d=e((()=>{n(),s(),i(),l=r(),u=({label:e=`Do you accept the terms?`,name:t=`example`,description:n,registerOptions:r,wrapperProps:i,hideFieldError:s=!1,hideErrorMessage:u=!1,shouldShow:d=!0,...f})=>{let p=a({defaultValues:{[t]:!1}});return(0,l.jsx)(o,{...p,children:(0,l.jsx)(c,{label:e,name:t,description:n,registerOptions:r,wrapperProps:i,hideFieldError:s,hideErrorMessage:u,shouldShow:d,...f})})},u.__docgenInfo={description:``,methods:[],displayName:`SwitchControl`,props:{label:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'Do you accept the terms?'`,computed:!1}},name:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'example'`,computed:!1}},hideFieldError:{defaultValue:{value:`false`,computed:!1},required:!1},hideErrorMessage:{defaultValue:{value:`false`,computed:!1},required:!1},shouldShow:{defaultValue:{value:`true`,computed:!1},required:!1}}}})))()}var f=t({Disabled:()=>g,Primary:()=>m,WithDescription:()=>h,__namedExportsOrder:()=>_,default:()=>p}),p,m,h,g,_;function v(){return(v=e((()=>{d(),p={title:`Components/SwitchControl`,component:u,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{name:{control:`text`,description:`Form field name, used by React Hook Form for registration.`},label:{control:`text`,description:`Field label displayed above the select.`},description:{control:`text`,description:`Optional helper text displayed below the label.`},required:{control:`boolean`,description:`Marks the field as required.`},disabled:{control:`boolean`,description:`Disables user interaction with the select.`},registerOptions:{control:`object`,description:`Validation rules passed directly to React Hook Form.`},wrapperProps:{control:`object`,description:"Generic props, for example, `className`, to apply to the `Field` wrapper component"},hideFieldError:{control:`boolean`,table:{defaultValue:{summary:`false`}},description:"Hides the invalid prop on the `Field` wrapper component"},hideErrorMessage:{control:`boolean`,table:{defaultValue:{summary:`false`}},description:`Hides the error message text`},shouldShow:{control:`boolean`,table:{defaultValue:{summary:`true`}},description:`Whether to render the field, useful for conditional form elements`},inFieldSet:{control:`boolean`,description:`Whether this control is nested inside a FieldSet. Shows the label in a lighter style.`}}},m={args:{label:`Do you agree?`,name:`terms`,registerOptions:{required:`The terms are required`},wrapperProps:{}}},h={args:{label:`Accept terms and conditions`,name:`terms2`,description:`Please read the terms carefully before accepting`,registerOptions:{required:`You must accept the terms`}}},g={args:{label:`Disabled switch`,name:`terms3`,disabled:!0}},_=[`Primary`,`WithDescription`,`Disabled`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Do you agree?',
    name: 'terms',
    registerOptions: {
      required: 'The terms are required'
    },
    wrapperProps: {}
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Accept terms and conditions',
    name: 'terms2',
    description: 'Please read the terms carefully before accepting',
    registerOptions: {
      required: 'You must accept the terms'
    }
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Disabled switch',
    name: 'terms3',
    disabled: true
  }
}`,...g.parameters?.docs?.source}}}})))()}export{v as i,f as n,h as r,g as t};