import { useState, useEffect, Dispatch, SetStateAction} from 'react'
import { useTranslation } from 'react-i18next'
import { Formik, FormikErrors, FormikHelpers, FormikProps, FormikValues } from 'formik'
import { useParams } from "react-router-dom"
import Stepper from '@mui/material/Stepper'
import Step from '@mui/material/Step'
import StepButton from '@mui/material/StepButton'
import Button from '@mui/material/Button'
import Skeleton from '@mui/material/Skeleton'

import IconSelector from '../IconSelector'
import Error from '../../pages/Error'
import BtnLoadingText from '../BtnLoadingText'

type FormParams = {
	formType: string;
	categories: Array<string>;
	setActiveTab: Dispatch<SetStateAction<number>>;
	getInitialValues: (initValues: any) => FormikValues;
	formValidation: (formObject: any) => FormikErrors<any>;
	submitValues: (formObject: any) => Promise<void>;
	getItemValue: () => Promise<any>
}

function GeneralForm({params, children}: {params: FormParams, children: (formProps: FormikProps<any>)=> React.ReactNode}) {
	const { itemId } = useParams()
	const { t } = useTranslation()
	const { 
		formType, 
		setActiveTab, 
		categories, 
		getInitialValues, 
		formValidation,
		submitValues,
		getItemValue,
 } = params
	const [activeStep, setActiveStep] = useState(0)
	const [item, setItem] = useState({})
	const [loading, setLoading] = useState(true)
	const [formError, setFormError] = useState(false)

	const handleStep = (step: number) => {
		setActiveStep(step)
		setActiveTab(step)
	}

	const handlePreviousStep = () => {
		setActiveStep(currentStep => {
			return currentStep-1
		})
		setActiveTab((currentStep: number) => {
			return currentStep-1
		})
	}

	function setSubmitBtnTxt(formProps: FormikProps<any>) {
		if (formProps.isSubmitting) {
			return <BtnLoadingText/>
		}

		if (categories.length === 1) {
			return t('common.form.btn.saveBtn')
		}

		if (activeStep === categories.length - 1) {
			return t(`${formType}.formBtn`)
		}

		return t('common.form.btn.forwardBtn')
	}

	const formSubmit = (values: any, actions: FormikHelpers<any>) => {
		const submitAction = async () => {
			for (const key in values) {
				if (values[key] === '' || values[key] === 'none') {
					values[key] = null
				}
			}			

			await submitValues(values)

			actions.setSubmitting(false)
		}

		if(!itemId) {			
			if(categories.length - 1 === activeStep) {
				submitAction()
				return
			}

			actions.setTouched({})
			actions.setSubmitting(false)
			setActiveStep(currentStep => {
				return currentStep + 1
			})
			setActiveTab((currentStep: number) => {
				return currentStep + 1
			})

			return
		} 
		
		submitAction()
	}

	//Gets the form fields' values if the action is to update an item//
	useEffect(() => {
		const fetchData = async () => {
			try {
				if (itemId) {
					const response = await getItemValue()

					if (response?.success) {
						setItem(Array.isArray(response.data) ? response.data[0] : response.data)
					} else {
						setFormError(true)
					}
				}

				setLoading(false)
			} catch (error) {
				setFormError(true)
				setLoading(false)
			}
		}

		fetchData()
		
	}, [itemId, formType, getItemValue])

	return (
		<>
			{
				formError ?
				<Error params={{type: 'formError', formType: formType}}/>
				:
				<>
					{
						categories.length > 1 &&
						<Stepper classes={{root: 'c-form-tabs'}}nonLinear activeStep={activeStep} connector={<></>}>
							{
								categories.map((category: string,index: number) => (
								<Step classes={{root: 'c-form-tab-btn'}} key={category}>
									<StepButton classes={{root: activeStep === index ? 'form-tab-btn form-tab-btn--active' : 'form-tab-btn'}} onClick={() => handleStep(index)} disabled={!itemId} icon={<span>{`${index+1}.`}</span>}>
										{t(`${formType}.formTabs.${category}`)}
									</StepButton>
								</Step>
								))
							}
						</Stepper>
					}
					<Formik
						initialValues = {getInitialValues(item)}
						validate={values => formValidation(values)}
						onSubmit={(values,actions) => formSubmit(values, actions) }
						enableReinitialize={true}
					>
					{
						formProps => 						
							<form 
								onSubmit={formProps.handleSubmit} 
								className={formType === 'userProfile' ? 'user-profile-form' : 'general-form'}
							>
								{ loading ?  
									<>
										{[...Array(6)].map((_element, index) => 
											<div className='c-input' key={index}>
												<Skeleton animation='wave' variant='rectangular' classes={{root: 'skeleton-form-label'}}/>
												<Skeleton animation='wave' variant='rectangular' classes={{root: 'skeleton-form-input'}}/>
											</div>
										)}
									</> :
									children(formProps) 
								}													
								<div className='c-form-btn'>
									{
										(itemId) ?
											loading ?
											<Skeleton animation='wave' variant='rectangular' classes={{root: 'skeleton-form-btn'}}/>
                      :
                      <Button type='submit' disabled={formProps.isSubmitting} className='btn-primary btn-primary--large'>
                        {
                          formProps.isSubmitting ?
                          <BtnLoadingText/>	:
                          t('common.form.btn.saveBtn')
                        }
                      </Button>
										:
										<>
											{(activeStep !==0) && <Button className='btn-secondary btn-secondary--large btn-secondary--margin-right' onClick={handlePreviousStep}><IconSelector svg='ChevronLeft' classname='icon--arrow-left-btn'/>{t('common.form.btn.backBtn')}</Button>}		
											<Button className='btn-primary btn-primary--large' type='submit' disabled={formProps.isSubmitting}>
											{setSubmitBtnTxt(formProps)}
											{(categories.length !== 1) && <IconSelector svg='ChevronRight' classname='icon--arrow-right-btn'/>}
											</Button>
										</>
									}
								</div>
							</form>						
					}
					</Formik>
				</>
			}
		</>
	)
}

export default GeneralForm