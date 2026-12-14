import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,f as n,m as r,n as i,p as a,r as o,y as s}from"./iframe-tmd9qf5z.js";import{t as c}from"./react-Dl6wxFMh.js";import{t as l}from"./jsx-runtime-DclU3Yl9.js";import{A as u,E as d,F as f,L as p,c as m,o as h,r as g,t as _,v,z as y}from"./src-VA9y2EzD.js";import{a as b,c as x,i as S,l as C,n as w,o as T,r as E,s as D,t as O}from"./schemas-D77aFJEs.js";var k;function A(){return(A=e((()=>{E(),k=S({name:b({error:()=>`Vul uw naam in`}).min(1,{error:`Vul uw naam in`}),email:b({error:()=>`Vul uw e-mailadres in`}).min(1,{error:`Vul uw e-mailadres in`}).email({error:()=>`Vul een geldig e-mailadres in, bijvoorbeeld naam@voorbeeld.nl`}),message:b({error:()=>`Vul uw bericht in`}).min(1,{error:`Vul uw bericht in`}),gender:O([`man`,`vrouw`,`non_binair`,`zeg_ik_liever_niet`],{message:`Vul uw geslacht in`}),interests:w(O([`newsletters`,`product_updates`,`events_webinars`])).min(1,{message:`Selecteer minimaal één interesse`})})})))()}var j,M,N;function P(){return(P=e((()=>{t(),j=c(),f(),_(),x(),D(),A(),M=l(),N=()=>{let e=p({resolver:C(k),defaultValues:{name:``,email:``,message:``,interests:[]}}),[t,c]=(0,j.useState)(!1),l=(0,j.useRef)(!1),f=async e=>{if(!l.current){l.current=!0,console.log(`Form data:`,e);try{await new Promise(e=>{setTimeout(()=>{c(!0),e()},1500)})}finally{l.current=!1}}},_=Object.keys(e.formState.errors).length>0,b=g(e.formState.errors);return(0,j.useEffect)(()=>{if(!e.formState.isSubmitting)return;let t=document.body.style.overflow;return document.body.style.overflow=`hidden`,()=>{document.body.style.overflow=t}},[e.formState.isSubmitting]),t?(0,M.jsx)(n,{paddingBottom:`x-large`,paddingTop:`large`,children:(0,M.jsxs)(n.Cell,{span:{narrow:4,medium:8,wide:6},className:`ams-mb-xl`,children:[(0,M.jsx)(a,{level:1,size:`level-3`,className:`ams-mb-m`,children:`Contactformulier`}),(0,M.jsx)(i,{heading:`Succes!`,headingLevel:2,severity:`success`,children:(0,M.jsx)(s,{children:`Het formulier is verzonden. We hebben je gegevens ontvangen.`})})]})}):(0,M.jsx)(n,{paddingBottom:`x-large`,paddingTop:`large`,children:(0,M.jsxs)(n.Cell,{span:{narrow:4,medium:8,wide:8},className:`ams-mb-xl`,children:[(0,M.jsx)(a,{level:1,size:`level-3`,className:`ams-mb-m`,children:`Contactformulier`}),(0,M.jsx)(s,{className:`ams-mb-m`,children:`Dit formulier is een eenvoudig contactformulier met vijf verplichte velden. Validatie vindt plaats bij het verzenden.`}),(0,M.jsx)(s,{className:`ams-mb-m`,children:`Het doel van deze demo is om de meest eenvoudige formulier-validatie te laten zien. Elk veld is verplicht en het e-mailadres moet een geldig formaat hebben. In tegenstelling tot complexere formulieren zijn er geen regels tussen velden nodig — waardoor dit een helder voorbeeld is van eenvoudige validatie.`}),(0,M.jsxs)(u,{form:e,onSubmit:f,children:[e.formState.isSubmitting&&(0,M.jsx)(T,{children:(0,M.jsx)(y,{label:`Bezig met verzenden`})}),_&&(0,M.jsx)(r,{errors:b,headingLevel:4,className:`ams-mb-m`,"data-testid":`error-alert`}),(0,M.jsx)(m,{label:`Naam`,name:`name`,registerOptions:{required:!0},className:`ams-mb-m`}),(0,M.jsx)(m,{label:`E-mailadres`,type:`text`,inputMode:`email`,autoComplete:`email`,name:`email`,registerOptions:{required:!0},className:`ams-mb-m`}),(0,M.jsx)(h,{label:`Opmerkingen`,name:`message`,registerOptions:{required:!0},className:`ams-mb-m`}),(0,M.jsx)(v,{label:`Geslacht`,name:`gender`,options:[{label:`Man`,value:`man`},{label:`Vrouw`,value:`vrouw`},{label:`Non-binair`,value:`non_binair`},{label:`Zeg ik liever niet`,value:`zeg_ik_liever_niet`}],registerOptions:{required:!0},wrapperProps:{className:`ams-mb-m`}}),(0,M.jsx)(d,{label:`Interesses`,name:`interests`,description:`Selecteer minimaal één optie die op jou van toepassing is`,options:[{label:`Nieuwsbrieven`,value:`newsletters`},{label:`Productupdates`,value:`product_updates`},{label:`Evenementen en webinars`,value:`events_webinars`}],registerOptions:{required:!0},wrapperProps:{className:`ams-mb-xl`}}),(0,M.jsx)(`div`,{children:(0,M.jsx)(o,{type:`submit`,children:`Verzenden`})})]})]})})},N.__docgenInfo={description:``,methods:[],displayName:`ContactForm`}})))()}var F,I,L;function R(){return(R=e((()=>{P(),F={title:`Examples/ContactForm`,component:N,parameters:{layout:`centered`,docs:{source:{code:`
          import {
            Alert,
            Button,
            Grid,
            Heading,
            InvalidFormAlert,
            Paragraph,
          } from '@amsterdam/design-system-react';
          import { useRef, useState } from 'react';
          import { useForm } from 'react-hook-form';
          import {
            CheckboxControlGroup,
            FormProvider,
            mapErrorsToAlert,
            RadioControl,
            TextAreaControl,
            TextInputControl,
          } from '@amsterdam/ee-ads-rhf';
          import { zodResolver } from '@hookform/resolvers/zod';
          import contactFormSchema, { ContactFormData } from './schema';
          import Loader from './components/Loader/Loader';

          // This is a simple React Hook Form example that validates using a Zod schema
          const ContactForm = () => {
            const form = useForm<ContactFormData>({
              resolver: zodResolver(contactFormSchema),
              defaultValues: {
                name: '',
                email: '',
                message: '',
                interests: [],
              },
            });

            const [isSubmitted, setIsSubmitted] = useState(false);
            const isSubmittingRef = useRef(false);

            // onSubmit will only fire if the form is valid
            const onSubmit = async (data: ContactFormData) => {
              // Prevent duplicate submissions
              if (isSubmittingRef.current) return;
              isSubmittingRef.current = true;

              console.log('Form data:', data);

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
            };

            const showErrors = Object.keys(form.formState.errors).length > 0;
            const alertErrors = mapErrorsToAlert(form.formState.errors);

            if (isSubmitted) {
              return (
                <Grid paddingBottom="x-large" paddingTop="large">
                  <Grid.Cell
                    span={{ narrow: 4, medium: 8, wide: 6 }}
                    className="ams-mb-xl"
                  >
                    <Heading level={1} size="level-3" className="ams-mb-m">
                      Contactformulier
                    </Heading>

                    <Alert heading="Succes!" headingLevel={2} severity="success">
                      <Paragraph>
                        Het formulier is verzonden. We hebben je gegevens ontvangen.
                      </Paragraph>
                    </Alert>
                  </Grid.Cell>
                </Grid>
              );
            }

            return (
              <Grid paddingBottom="x-large" paddingTop="large">
                <Grid.Cell span={{ narrow: 4, medium: 8, wide: 8 }} className="ams-mb-xl">
                  <Heading level={1} size="level-3" className="ams-mb-m">
                    Contactformulier
                  </Heading>

                  <Paragraph className="ams-mb-m">
                    Dit formulier is een eenvoudig contactformulier met vijf verplichte
                    velden. Validatie vindt plaats bij het verzenden.
                  </Paragraph>

                  <Paragraph className="ams-mb-m">
                    Het doel van deze demo is om de meest eenvoudige formulier-validatie
                    te laten zien. Elk veld is verplicht en het e-mailadres moet een
                    geldig formaat hebben. In tegenstelling tot complexere formulieren
                    zijn er geen regels tussen velden nodig — waardoor dit een helder
                    voorbeeld is van eenvoudige validatie.
                  </Paragraph>

                  <FormProvider form={form} onSubmit={onSubmit}>
                    {/* Fake loader to simulate API request */}
                    {form.formState.isSubmitting && <Loader />}
                    {showErrors && (
                      <InvalidFormAlert
                        errors={alertErrors}
                        headingLevel={4}
                        className="ams-mb-m"
                        data-testid="error-alert"
                      />
                    )}

                    <TextInputControl<ContactFormData>
                      label="Naam"
                      name="name"
                      registerOptions={{ required: true }}
                      className="ams-mb-m"
                    />

                    <TextInputControl<ContactFormData>
                      label="E-mailadres"
                      type="text"
                      inputMode="email"
                      autoComplete="email"
                      name="email"
                      registerOptions={{
                        required: true,
                      }}
                      className="ams-mb-m"
                    />

                    <TextAreaControl<ContactFormData>
                      label="Opmerkingen"
                      name="message"
                      registerOptions={{ required: true }}
                      className="ams-mb-m"
                    />

                    <RadioControl<ContactFormData>
                      label="Geslacht"
                      name="gender"
                      options={[
                        { label: 'Man', value: 'man' },
                        { label: 'Vrouw', value: 'vrouw' },
                        { label: 'Non-binair', value: 'non_binair' },
                        { label: 'Zeg ik liever niet', value: 'zeg_ik_liever_niet' },
                      ]}
                      registerOptions={{ required: true }}
                      wrapperProps={{
                        className: 'ams-mb-m',
                      }}
                    />

                    <CheckboxControlGroup<ContactFormData>
                      label="Interesses"
                      name="interests"
                      description="Selecteer minimaal één optie die op jou van toepassing is"
                      options={[
                        { label: 'Nieuwsbrieven', value: 'newsletters' },
                        { label: 'Productupdates', value: 'product_updates' },
                        { label: 'Evenementen en webinars', value: 'events_webinars' },
                      ]}
                      registerOptions={{ required: true }}
                      wrapperProps={{
                        className: 'ams-mb-xl',
                      }}
                    />

                    <div>
                      <Button type="submit">Verzenden</Button>
                    </div>
                  </FormProvider>
                </Grid.Cell>
              </Grid>
            );
          };
        `}}},tags:[`autodocs`]},I={args:{}},L=[`Primary`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...I.parameters?.docs?.source}}}})))()}R();export{I as Primary,L as __namedExportsOrder,F as default};