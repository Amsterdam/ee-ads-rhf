import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,E as n,P as r,S as i,_ as a,c as o,f as s,g as c,i as l,j as u,m as d,p as f,r as p,u as m,v as ee,w as h,y as g}from"./iframe-tmd9qf5z.js";import{t as te}from"./react-Dl6wxFMh.js";import{t as _}from"./jsx-runtime-DclU3Yl9.js";import{F as v,L as ne,M as re,R as y,V as ie,c as b,i as x,o as ae,r as S,t as C,w}from"./src-VA9y2EzD.js";import{a as T,c as oe,i as se,l as ce,o as le,r as ue,s as de}from"./schemas-D77aFJEs.js";var E,D;function O(){return(O=e((()=>{t(),E=_(),D=({onButtonClick:e})=>(0,E.jsx)(s,{as:`main`,id:`inhoud`,paddingBottom:`2x-large`,paddingTop:`large`,children:(0,E.jsxs)(s.Cell,{span:{narrow:4,medium:5,wide:7},start:{narrow:1,medium:2,wide:3},children:[(0,E.jsx)(f,{className:`ams-mb-m`,level:1,children:`Waar u dit formulier voor gebruikt`}),(0,E.jsx)(g,{className:`ams-mb-xl`,size:`large`,children:`Met dit formulier maakt u een afspraak.`}),(0,E.jsx)(f,{className:`ams-mb-s`,level:2,children:`De stappen in dit formulier`}),(0,E.jsxs)(c,{className:`ams-mb-l`,children:[(0,E.jsxs)(c.Item,{children:[(0,E.jsx)(`strong`,{children:`Uw gegevens`}),` - Vul uw contactgegevens in.`]}),(0,E.jsxs)(c.Item,{children:[(0,E.jsx)(`strong`,{children:`Afspraak`}),` - Kies wanneer u een afspraak wilt maken.`]}),(0,E.jsxs)(c.Item,{children:[(0,E.jsx)(`strong`,{children:`Controleren`}),` - Controleer de gegevens die u heeft ingevuld. Verstuur de aanvraag.`]})]}),(0,E.jsx)(l,{href:`#`,onClick:t=>{t.preventDefault(),e()},children:`Start het formulier`})]})}),D.__docgenInfo={description:``,methods:[],displayName:`StepIntro`,props:{onButtonClick:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}}})))()}var k,A;function j(){return(j=e((()=>{t(),k=_(),A=()=>(0,k.jsx)(s,{as:`main`,id:`inhoud`,paddingBottom:`2x-large`,paddingTop:`large`,children:(0,k.jsx)(s.Cell,{span:{narrow:4,medium:5,wide:7},start:{narrow:1,medium:2,wide:3},children:(0,k.jsxs)(`header`,{"aria-labelledby":`form-header`,className:`ams-mb-m ams-gap-xs`,children:[(0,k.jsx)(f,{"aria-hidden":!0,id:`form-header`,level:2,size:`level-4`,children:`Afspraak maken`}),(0,k.jsx)(g,{children:`Dank u voor uw inzending.`})]})})}),A.__docgenInfo={description:``,methods:[],displayName:`SuccessContent`}})))()}var M,N;function P(){return(P=e((()=>{v(),t(),r(),C(),M=_(),N=({onPrevButtonClick:e,onNextButtonClick:t})=>{let{clearErrors:n,formState:{errors:r},trigger:i}=y(),a=Object.keys(r).length>0,o=S(r);return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(s,{className:`ams-mb-xl`,children:(0,M.jsx)(s.Cell,{span:{narrow:4,medium:6,wide:7},start:{narrow:1,medium:2,wide:3},children:(0,M.jsx)(h,{href:`#`,icon:u,onClick:t=>{t.preventDefault(),n(),e()},children:`Vorige vraag`})})}),(0,M.jsx)(s,{as:`main`,paddingBottom:`2x-large`,children:(0,M.jsxs)(s.Cell,{span:{narrow:4,medium:6,wide:7},start:{narrow:1,medium:2,wide:3},children:[a&&(0,M.jsx)(d,{errors:o,headingLevel:4,className:`ams-mb-m`,"data-testid":`error-alert`}),(0,M.jsxs)(`header`,{"aria-labelledby":`form-header`,className:`ams-mb-m ams-gap-xs`,children:[(0,M.jsx)(f,{"aria-hidden":!0,id:`form-header`,level:2,size:`level-4`,children:`Afspraak maken`}),(0,M.jsx)(g,{children:`Stap 1 van 3: Uw gegevens`})]}),(0,M.jsxs)(`form`,{noValidate:!0,children:[(0,M.jsx)(b,{label:`Voornaam`,name:`name`,registerOptions:{required:!0},className:`ams-mb-m`}),(0,M.jsx)(b,{label:`E-mailadres`,type:`text`,inputMode:`email`,autoComplete:`email`,name:`email`,registerOptions:{required:!0},className:`ams-mb-xl`}),(0,M.jsx)(p,{type:`button`,onClick:async()=>{await i([`name`,`email`])&&t()},children:`Volgende vraag`})]})]})})]})},N.__docgenInfo={description:``,methods:[],displayName:`StepPersonalDetails`,props:{onPrevButtonClick:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onNextButtonClick:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}}})))()}var F,I,L,R;function z(){return(z=e((()=>{F=te(),t(),v(),I=_(),L={startDate:`Startdatum`,startTime:`Starttijd`,endDate:`Einddatum`,endTime:`Eindtijd`},R=({children:e,legend:t,fields:n,className:r=`ams-mb-m`})=>{let{formState:a,getValues:s}=y(),c=n.some(e=>a.errors[e]&&a.errors[e]?.message),l=n.filter(e=>a.errors[e]).map(e=>`${e}-error`).join(` `),u=(0,F.useMemo)(()=>{let e=[],t=[];for(let r of n){let n=a.errors?.[r]?.type;n&&(n===`required`||n===`too_small`&&s(r)===``?e.push(r):t.push(r))}return t.length?`De einddatum en -tijd moeten later zijn dan de startdatum en -tijd`:(e=>e.length===0?``:e.length===1?`Het veld ${L[e[0]]} is verplicht.`:`De velden ${L[e[0]]} en ${L[e[1]]} zijn verplicht.`)(e)||void 0},[a]);return(0,I.jsxs)(m,{legend:t,className:r,invalid:!!c,children:[c&&(0,I.jsx)(i,{children:(0,I.jsx)(o,{id:l,children:u})}),(0,I.jsx)(i,{children:e})]})},R.__docgenInfo={description:``,methods:[],displayName:`DateTimeFieldset`,props:{legend:{required:!0,tsType:{name:`string`},description:``},fields:{required:!0,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:``},className:{required:!1,tsType:{name:`string`},description:``,defaultValue:{value:`'ams-mb-m'`,computed:!1}}}}})))()}var B,V;function H(){return(H=e((()=>{v(),t(),r(),C(),z(),B=_(),V=({minDateValue:e,onPrevButtonClick:t,onNextButtonClick:n})=>{let{clearErrors:r,formState:{errors:i},trigger:a,watch:o}=y(),c=Object.keys(i).length>0,l=S(i),[m]=o([`startDate`]);return(0,B.jsxs)(B.Fragment,{children:[(0,B.jsx)(s,{className:`ams-mb-xl`,children:(0,B.jsx)(s.Cell,{span:{narrow:4,medium:6,wide:7},start:{narrow:1,medium:2,wide:3},children:(0,B.jsx)(h,{href:`#`,icon:u,onClick:e=>{e.preventDefault(),r(),t()},children:`Vorige vraag`})})}),(0,B.jsx)(s,{as:`main`,paddingBottom:`2x-large`,children:(0,B.jsxs)(s.Cell,{span:{narrow:4,medium:6,wide:7},start:{narrow:1,medium:2,wide:3},children:[c&&(0,B.jsx)(d,{errors:l,headingLevel:4,className:`ams-mb-m`}),(0,B.jsxs)(`header`,{"aria-labelledby":`form-header`,className:`ams-mb-m ams-gap-xs`,children:[(0,B.jsx)(f,{"aria-hidden":!0,id:`form-header`,level:2,size:`level-4`,children:`Afspraak maken`}),(0,B.jsx)(g,{children:`Stap 2 van 3: Afspraak`})]}),(0,B.jsxs)(`form`,{noValidate:!0,children:[(0,B.jsxs)(R,{legend:`Startdatum en -tijd`,fields:[`startDate`,`startTime`],children:[(0,B.jsx)(w,{label:`Startdatum`,name:`startDate`,registerOptions:{required:!0},min:e}),(0,B.jsx)(x,{label:`Starttijd`,name:`startTime`,registerOptions:{required:!0},hideErrorMessage:!0})]}),(0,B.jsxs)(R,{className:`ams-mb-xl`,legend:`Einddatum-tijd`,fields:[`endDate`,`endTime`],children:[(0,B.jsx)(w,{label:`Einddatum`,name:`endDate`,registerOptions:{required:!0},min:m,hideErrorMessage:!0,hideFieldError:!0}),(0,B.jsx)(x,{label:`Eindtijd`,name:`endTime`,registerOptions:{required:!0},hideErrorMessage:!0})]}),(0,B.jsx)(p,{type:`button`,onClick:async()=>{await a([`startDate`,`startTime`,`endDate`,`endTime`])&&n()},children:`Volgende vraag`})]})]})})]})},V.__docgenInfo={description:``,methods:[],displayName:`StepAppointment`,props:{minDateValue:{required:!0,tsType:{name:`string`},description:``},onPrevButtonClick:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onNextButtonClick:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}}})))()}var U,W;function G(){return(G=e((()=>{v(),t(),r(),C(),U=_(),W=({onPrevButtonClick:e,onSubmit:t})=>{let{getValues:r,handleSubmit:i}=y(),a=r();return(0,U.jsxs)(U.Fragment,{children:[(0,U.jsx)(s,{className:`ams-mb-xl`,children:(0,U.jsx)(s.Cell,{span:{narrow:4,medium:6,wide:7},start:{narrow:1,medium:2,wide:3},children:(0,U.jsx)(h,{href:`#`,icon:u,onClick:t=>{t.preventDefault(),e()},children:`Vorige vraag`})})}),(0,U.jsx)(s,{as:`main`,paddingBottom:`2x-large`,children:(0,U.jsxs)(s.Cell,{span:{narrow:4,medium:6,wide:7},start:{narrow:1,medium:2,wide:3},children:[(0,U.jsxs)(`header`,{"aria-labelledby":`form-header`,className:`ams-mb-m ams-gap-xs`,children:[(0,U.jsx)(f,{"aria-hidden":!0,id:`form-header`,level:2,size:`level-4`,children:`Afspraak maken`}),(0,U.jsx)(g,{children:`Stap 3 van 3: Controleren`})]}),(0,U.jsxs)(n,{className:`ams-mb-l`,children:[(0,U.jsx)(n.Caption,{children:(0,U.jsx)(f,{level:4,children:`Controleer uw gegevens`})}),(0,U.jsxs)(n.Body,{children:[(0,U.jsxs)(n.Row,{children:[(0,U.jsx)(n.Cell,{children:`Voornaam`}),(0,U.jsx)(n.Cell,{children:a.name})]}),(0,U.jsxs)(n.Row,{children:[(0,U.jsx)(n.Cell,{children:`E-mailadres`}),(0,U.jsx)(n.Cell,{children:a.email})]}),(0,U.jsxs)(n.Row,{children:[(0,U.jsx)(n.Cell,{children:`Startdatum en -tijd`}),(0,U.jsx)(n.Cell,{children:new Date(`${a.startDate}T${a.startTime}`).toLocaleString(`nl-NL`,{day:`numeric`,month:`long`,year:`numeric`,hour:`2-digit`,minute:`2-digit`,hour12:!1}).replace(`,`,``)})]}),(0,U.jsxs)(n.Row,{children:[(0,U.jsx)(n.Cell,{children:`Einddatum en -tijd`}),(0,U.jsx)(n.Cell,{children:new Date(`${a.endDate}T${a.endTime}`).toLocaleString(`nl-NL`,{day:`numeric`,month:`long`,year:`numeric`,hour:`2-digit`,minute:`2-digit`,hour12:!1}).replace(`,`,``)})]})]})]}),(0,U.jsxs)(`form`,{noValidate:!0,onSubmit:i(t),children:[(0,U.jsx)(ae,{label:`Opmerkingen`,name:`comments`,className:`ams-mb-xl`}),(0,U.jsx)(p,{type:`submit`,children:`Verzenden`})]})]})})]})},W.__docgenInfo={description:``,methods:[],displayName:`StepConfirm`,props:{onPrevButtonClick:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onSubmit:{required:!0,tsType:{name:`SubmitHandler`,elements:[{name:`FieldValues`}],raw:`SubmitHandler<FieldValues>`},description:``}}}})))()}var K;function q(){return(q=e((()=>{ue(),K=se({name:T().min(1,`Vul uw voornaam in`),email:T().email(`Vul een geldig e-mailadres in, bijvoorbeeld naam@voorbeeld.nl`),startDate:T().min(1,`Vul een startdatum in`),startTime:T().min(1,`Vul een starttijd in`),endDate:T().min(1,`Vul een einddatum in`),endTime:T().min(1,`Vul een eindtijd in`),comments:T().optional()}).superRefine((e,t)=>{if(!e.startDate||!e.startTime||!e.endDate||!e.endTime)return;let n=new Date(`${e.startDate}T${e.startTime}`);if(new Date(`${e.endDate}T${e.endTime}`)<=n){let n=e.startDate===e.endDate;t.addIssue({code:`custom`,message:`De einddatum en -tijd moeten later zijn dan de startdatum en -tijd`,path:n?[`endTime`]:[`endDate`]})}})})))()}var J,Y,X;function Z(){return(Z=e((()=>{J=te(),v(),oe(),t(),O(),j(),P(),H(),G(),C(),de(),q(),Y=_(),X=()=>{let[e,t]=(0,J.useState)(0),[n,r]=(0,J.useState)(!1),i=(0,J.useRef)(!1),o=new Date,s=new Date().toISOString().split(`T`)[0],c=ne({resolver:ce(K),defaultValues:{name:``,email:``,startDate:o.toISOString().split(`T`)[0],startTime:``,endDate:``,endTime:``,comments:``}}),l=(0,J.useCallback)(async()=>{if(!i.current){i.current=!0;try{await new Promise(e=>{setTimeout(()=>{r(!0),e()},1500)})}catch(e){console.log(`form error!`,e)}finally{i.current=!1}}},[]),u=()=>{t(e+1)},d=[(0,Y.jsx)(D,{onButtonClick:()=>t(1)},`step-0`),(0,Y.jsx)(N,{onPrevButtonClick:()=>t(0),onNextButtonClick:u},`step-1`),(0,Y.jsx)(V,{minDateValue:s,onPrevButtonClick:()=>t(1),onNextButtonClick:u},`step-2`),(0,Y.jsx)(W,{onPrevButtonClick:()=>t(2),onSubmit:l},`step-3`)];return(0,Y.jsxs)(a,{children:[(0,Y.jsx)(ee,{className:`ams-mb-xl`}),c.formState.isSubmitting&&!n&&(0,Y.jsx)(le,{children:(0,Y.jsx)(ie,{label:`Bezig met verzenden`})}),(0,Y.jsx)(re,{...c,children:n?(0,Y.jsx)(A,{}):d[e]})]})},X.__docgenInfo={description:``,methods:[],displayName:`BookingForm`}})))()}var Q,$,fe;function pe(){return(pe=e((()=>{Z(),Q={title:`Examples/BookingForm`,component:X,parameters:{layout:`fullscreen`,docs:{source:{code:`
          import { useCallback, useRef, useState } from 'react';
          import {
            SubmitHandler,
            useForm,
            FormProvider,
            FieldValues,
          } from 'react-hook-form';
          import { zodResolver } from '@hookform/resolvers/zod';
          import { Page, PageHeader } from '@amsterdam/design-system-react';
          import Loader from './components/Loader/Loader';
          import StepIntro from './components/StepIntro/StepIntro';
          import SuccessContent from './components/SuccessContent/SuccessContent';
          import StepPersonalDetails from './components/StepPersonalDetails/StepPersonalDetails';
          import StepAppointment from './components/StepAppointment/StepAppointment';
          import StepConfirm from './components/StepConfirm/StepConfirm';
          import bookingFormSchema, { BookingFormData } from './schema';

          const BookingForm = () => {
            const [currentStep, setCurrentStep] = useState(0);
            const [isSubmitted, setIsSubmitted] = useState(false);
            const isSubmittingRef = useRef(false);

            const nowDateTime = new Date();
            const nowDate = new Date().toISOString().split('T')[0];

            const form = useForm<BookingFormData>({
              resolver: zodResolver(bookingFormSchema),
              defaultValues: {
                name: '',
                email: '',
                startDate: nowDateTime.toISOString().split('T')[0],
                startTime: '',
                endDate: '',
                endTime: '',
                comments: '',
              },
            });

            const handleSubmit: SubmitHandler<FieldValues> = useCallback(async () => {
              try {
                // Prevent duplicate submissions
                if (isSubmittingRef.current) return;
                isSubmittingRef.current = true;

                /**
                 * Use setTimeout to Simulate API call
                 * - Here's where validation can happen
                 * - Here's where you can show a post-submission success component
                 * or redirect the user to a new page
                 */
                setTimeout(() => {
                  setIsSubmitted(true);
                  isSubmittingRef.current = false;
                }, 1500);
              } catch (error) {
                console.log('form error!', error);
              }
            }, [form.formState.isSubmitting]);

            const handleNextStep = () => {
              setCurrentStep(currentStep + 1);
            };

            const steps = [
              <StepIntro onButtonClick={() => setCurrentStep(1)} key="step-0" />,
              <StepPersonalDetails
                onPrevButtonClick={() => setCurrentStep(0)}
                onNextButtonClick={handleNextStep}
                key="step-1"
              />,
              <StepAppointment
                minDateValue={nowDate}
                onPrevButtonClick={() => setCurrentStep(1)}
                onNextButtonClick={handleNextStep}
                key="step-2"
              />,
              <StepConfirm
                onPrevButtonClick={() => setCurrentStep(2)}
                onSubmit={handleSubmit}
                key="step-3"
              />,
            ];

            return (
              <Page>
                <PageHeader className="ams-mb-xl" />
                {form.formState.isSubmitting && !isSubmitted && <Loader />}
                <FormProvider {...form}>
                  {!isSubmitted ? steps[currentStep] : <SuccessContent />}
                </FormProvider>
              </Page>
            );
          };
        `}}},tags:[`autodocs`]},$={args:{}},fe=[`Primary`],$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...$.parameters?.docs?.source}}}})))()}pe();export{$ as Primary,fe as __namedExportsOrder,Q as default};