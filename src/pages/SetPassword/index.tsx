import { useState, useEffect, useCallback } from 'react';
import ReactInputVerificationCode from 'react-input-verification-code';
import { useTranslation } from 'react-i18next';
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { Formik, FormikHelpers, FormikErrors } from 'formik';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';

import { requestRecovery, requestVerifyPin, sendPassword } from '../../services/authAPI';
import logo from '../../assets/imgs/logo-cittua.png'
import IconSelector from '../../components/IconSelector'
import GeneralModal from '../../components/GeneralModal'
import BtnLoadingText from '../../components/BtnLoadingText'

type TErrorInitialValues = {
	[key: string]: string;
}

type TRecoveryFormValues = {
	newPassword: string;
	confirmPassword: string;
}

type TSendPasswordParams = {
	password: string;
	userID: string;
	pin: string;
	type: string;
}

type TVerifyPinParams = {
	pin: string;
	userID: string;
	type: string;
}

type Timer = {
	[key: string]: string;
}

function SetPassword({ type }: { type: string }) {
	const { t } = useTranslation();
	const { token } = useParams();
	const { state } = useLocation();
	const navigate = useNavigate()
	const [pinVerification,setPinVerification] = useState(false)
	const [sentPassword, setSentPassword] = useState(false)
	const [pinValue, setPinValue] = useState('')
	const [passwordVisibility, setPasswordVisibility] = useState(false)
	const [confirmationVisibility, setConfirmationVisibility] = useState(false)
	const [pinError,setPinError] = useState('')
	const [showTimer, setShowTimer] = useState(false)
	const [isSubmittingPin, setIsSubmittingPin] = useState(false)
	const [isResendingCode, setIsResendingCode] = useState(false)
	const [timeDeadline, setTimeDeadline] = useState<string | null>(null)
	const [timer, setTimer] = useState<Timer | undefined>({minutes: '2', seconds: '00'})

	const getTimeRemaining = useCallback((time: string | null) => {
		if (time !== null) {
			const difference = Date.parse(time) - Date.parse(String(new Date()))
			let timeLeft: Timer = {}

			if (difference > 0) {
				const minutes = Math.floor((difference / 1000 / 60) % 60);
				const seconds = Math.floor((difference / 1000) % 60)

				timeLeft = {
					minutes: String(minutes),
					seconds: String(seconds),
				}

				if (seconds < 10) {
					timeLeft['seconds'] = '0' + timeLeft.seconds
				}
			}

			return timeLeft
		}
	}, [])

	const errorInitialValues: TErrorInitialValues = {
		lengthError:'',
		numberError:'',
		lowerCaseError:'',
		upperCaseError:'',
		specialCharError:'',
		forbiddenCharError:''
	}

	const [errorMessage, setErrorMessage] = useState(errorInitialValues)

	const recoveryInitialValues: TRecoveryFormValues = {
		newPassword: '',
		confirmPassword: ''
	}

	const onChangePin = (value: string) => {
		setPinError('')
		setPinValue(value)
	}

	const onSendCode = () => {
    if (!pinValue) {
      setPinError(t('common.inputErrors.fieldRequired'))
      return
    }

		setIsSubmittingPin(true)
		const requestParams: TVerifyPinParams = {
			pin: pinValue,
			userID: token ?? state.recoveryEmail,
			type: type,
		}
		requestVerifyPin(requestParams).then((response) => {
			if (response?.success) {
				setPinVerification(true)
			} else {
				setPinError(response.type === 'internal.server.error' ? "Ocorreu um erro inesperado": response.message)
			}
			setIsSubmittingPin(false)
		})
	}

	const onResendCode = () => {
		setIsResendingCode(true)
		requestRecovery(state.recoveryEmail).then((response) => {
			if (response.success) {
        const deadline = new Date();
				deadline.setMinutes(deadline.getMinutes() + 2);
				setTimeDeadline(String(deadline))
				setShowTimer(true)
				setTimeout(() => {
					setShowTimer(false)
					setIsResendingCode(false)
				}, 120000)
			} else {
				setPinError(response.message)
				setIsResendingCode(false)
			}
		})
	}

	const passwordValidation = (values: TRecoveryFormValues) => {
		setPinError('')
		const errors: FormikErrors<{[field: string]: unknown}> = {}
		if (!values.newPassword) {
			errors.newPassword = t('common.inputErrors.fieldRequired')
			setErrorMessage({
				lengthError: t('common.inputErrors.lengthError'),
				numberError: t('common.inputErrors.numberError'),
				lowerCaseError: t('common.inputErrors.lowerCaseError'),
				upperCaseError: t('common.inputErrors.upperCaseError'),
				specialCharError: t('common.inputErrors.specialCharError'),
				forbiddenCharError: t('common.inputErrors.forbiddenCharError')
			})
		} else if (!/^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&<>?~_+\-=])(?!.*[ \\*.()[\]{};:,¨"'/|]).{8,12}$/.test(values.newPassword)) {
			if (!/(?=.*[0-9]).{1,}/.test(values.newPassword)) {
				setErrorMessage(prevState => ({
					...prevState,
					numberError: t('common.inputErrors.numberError')
				}))
			} else {
				setErrorMessage(prevState => ({
					...prevState,
					numberError:''
				}))
			}
			if (!/^.{8,12}$/.test(values.newPassword)) {
				setErrorMessage(prevState => ({
					...prevState,
					lengthError: t('common.inputErrors.lengthError')
				}))
			} else {
				setErrorMessage(prevState => ({
					...prevState,
					lengthError:''
				}))
			}
			if (!/(?=.*[a-z]).{1,}/.test(values.newPassword)) {
				setErrorMessage(prevState => ({
					...prevState,
					lowerCaseError: t('common.inputErrors.lowerCaseError')
				}))
			} else {
				setErrorMessage(prevState => ({
					...prevState,
					lowerCaseError:''
				}))
			}
			if (!/(?=.*[A-Z]).{1,}/.test(values.newPassword)) {
				setErrorMessage(prevState => ({
					...prevState,
					upperCaseError: t('common.inputErrors.upperCaseError')
				}))
			} else {
				setErrorMessage(prevState => ({
					...prevState,
					upperCaseError:''
				}))
			}
			if (!/(?=.*[!@#$%^&<>?~_+\-=]).{1,}/.test(values.newPassword)) {
				setErrorMessage(prevState => ({
					...prevState,
					specialCharError: t('common.inputErrors.specialCharError')
				}))
			} else {
				setErrorMessage(prevState => ({
					...prevState,
					specialCharError:''
				}))
			}
			if (!/^(?!.*[ \\*.()[\]{};:,¨"'/|]).{1,}$/.test(values.newPassword)) {
				setErrorMessage(prevState => ({
					...prevState,
					forbiddenCharError: t('common.inputErrors.forbiddenCharError')
				}))
			} else {
				setErrorMessage(prevState => ({
					...prevState,
					forbiddenCharError:''
				}))
			}
			errors.newPassword = t('common.inputErrors.invalidPassword')
		} else {
			setErrorMessage({
				lengthError: '',
				numberError: '',
				lowerCaseError: '',
				upperCaseError: '',
				specialCharError: '',
				forbiddenCharError: '',
			})
		}

		if (!values.confirmPassword) {
			errors.confirmPassword = t('common.inputErrors.fieldRequired')
		} else if (values.confirmPassword !== values.newPassword) {
			errors.confirmPassword = t('common.inputErrors.confirmPassInvalid')
		}

		return errors
	}

	const onSubmitPassword = (values: TRecoveryFormValues, actions: FormikHelpers<TRecoveryFormValues>) => {
		setPinError('')
		const requestParams: TSendPasswordParams = {
			password: values.newPassword,
			userID: token ? token : state.recoveryEmail,
			pin: pinValue,
			type: type,
		}
		sendPassword(requestParams).then((response) => {
			if (response?.success) {
				setSentPassword(true)
			} else {
				setPinError(response?.message)
			}
			actions.setSubmitting(false)
		})
	}

	const onBackToLogin = () => {
		navigate('/login')
	}

	const handlePasswordVisibility = () => {
		setPasswordVisibility(!passwordVisibility)
	}

	const handleConfirmationVisibility = () => {
		setConfirmationVisibility(!confirmationVisibility)
	}

	useEffect(() => {
		document.title = t(`${type}.pageTitle`)
		if (!state && !state?.recoveryEmail && type === 'recovery') {
			navigate('/login')
		}
	},[state, state?.recoveryEmail, t, type, navigate])

	useEffect(() => {
		setTimeout(() => {
			setTimer(getTimeRemaining(timeDeadline))
		},1000)
	},[timeDeadline, timer, getTimeRemaining])

	return (
		<div className='c-recovery-page theme--light'>
			<div className='c-recovery-content'>
				<img className='logo-img recovery-img' alt='Logo do Cittua' src={logo}/>
				{
					!pinVerification ? 
					(
						<>
							<h2 className='recovery-title'>{t(`${type}.insertCodeTitle`)}</h2>
							<p className='recovery-text'>{t(`${type}.insertCodeText1`, {email: state?.recoveryEmail ?? ''})}</p>
							<p className='recovery-text'>{t(`${type}.insertCodeText2`)}</p>
							<ReactInputVerificationCode
								length={6}
								placeholder={''}
								value={pinValue}
								onChange={onChangePin}
							/>
							<div className={pinError ? 'c-error-text' : 'c-error-text c-error-text--hidden'}>
								<IconSelector svg={'ErrorWarningLine'} classname={'icon--warning'}/>
								<span className='error-text'>{pinError}</span>
							</div>
							<Button className='btn-primary btn-primary--large-full-width btn-primary--margin-top-small' disabled={isSubmittingPin} onClick={onSendCode}>{t(`${type}.btnSendCode`)}</Button>
							<Button className='btn-tertiary btn-tertiary--large-full-width btn-tertiary--margin-top' disabled={isResendingCode} onClick={onResendCode}>
								{t(`${type}.btnResendCode`)}{(showTimer && timer !== undefined) && <span className='timer'> {timer.minutes}:{timer.seconds}</span>}
							</Button>
						</>
					) :
					(
						<>
							<h2 className='recovery-title'>{t(`${type}.formTitle`)}</h2>
							<Formik
								initialValues={recoveryInitialValues}
								validate={values => passwordValidation(values)}
								onSubmit={(values,actions) => onSubmitPassword(values,actions)}
							>
							{
								({
									values,
									errors,
									touched,
									isSubmitting,
									handleSubmit,
									handleBlur,
									handleChange,
								}) => (
									<form className='recovery-form' onSubmit={handleSubmit}>
										<div className='c-input'>
											<label className='label' htmlFor='newPassword'>
												{t(`${type}.fields.newPassword`)}
												<Tooltip 
													title={
														<>
															<span className='tooltip__text'>{t('recovery.passwordTooltip.title')}</span>
															<ul>
																<li className='tooltip__list-item'>{t('recovery.passwordTooltip.rule1')}</li>
																<li className='tooltip__list-item'>{t('recovery.passwordTooltip.rule2')}</li>
																<li className='tooltip__list-item'>{t('recovery.passwordTooltip.rule3')}</li>
																<li className='tooltip__list-item'>{t('recovery.passwordTooltip.rule4')}</li>
																<li className='tooltip__list-item'>{t('recovery.passwordTooltip.rule5')}</li>
															</ul>
														</>
													}
													classes={{tooltip: 'c-tooltip'}}
													placement='right-end'
												>
													<div className='tooltip'>
														<IconSelector svg={'QuestionLine'} classname={'icon--tooltip'}/>
													</div>
												</Tooltip>
											</label>
											<input
												id='newPassword'
												name='newPassword'									
												type={passwordVisibility ? 'text' : 'password'}												
												className='input input--password'
												value={values.newPassword}
												onChange={handleChange}
												onBlur={handleBlur}
												disabled={isSubmitting}
											/>
											<button className='btn-icon' type='button' onClick={handlePasswordVisibility}>
												<IconSelector svg={passwordVisibility ? 'EyeLine' : 'EyeCloseLine'} classname={'icon--password'}/>
											</button>
											<div className={(errors.newPassword && touched.newPassword) ? 'c-error-text' : 'c-error-text c-error-text--hidden'}>
												<IconSelector svg={'ErrorWarningLine'} classname={'icon--warning'}/>
												<span className='error-text'>{errors.newPassword}</span>
											</div>
										</div>
										<div className='c-input'>
											<label className='label' htmlFor='confirmPassword'>{t(`${type}.fields.confirmPassword`)}</label>
											<input
												id='confirmPassword'
												name='confirmPassword'
												type={confirmationVisibility ? 'text' : 'password'}
												className='input input--password'
												value={values.confirmPassword}
												onChange={handleChange}
												onBlur={handleBlur}
												disabled={isSubmitting}
											/>
											<button className='btn-icon' type='button' onClick={handleConfirmationVisibility}>
												<IconSelector svg={confirmationVisibility ? 'EyeLine' : 'EyeCloseLine'} classname={'icon--password'}/>
											</button>
											<div className={(errors.confirmPassword && touched.confirmPassword) ? 'c-error-text' : 'c-error-text c-error-text--hidden'}>
												<IconSelector svg={'ErrorWarningLine'} classname={'icon--warning'}/>
												<span className='error-text'>{errors.confirmPassword}</span>
											</div>
										</div>
										{
											((errors.newPassword && touched.newPassword && !Object.values(errorMessage).every(value => value === '')) || pinError) && 
											<div className='c-error-message c-error-message--block'>
												{
													pinError ? (
													<>
														<IconSelector svg={'ErrorWarningLine'} classname={'icon--warning'}/>
														<span className='error-message error-message--block'>{pinError}</span>
													</>
													) : (
													<>
														{
															Object.keys(errorMessage).map(error => (
																errorMessage[error] &&
																<div key={error} className='c-error-message--line'>
																	<IconSelector svg={'ErrorWarningLine'} classname={'icon--warning'}/>
																	<span className='error-message'>{errorMessage[error]}</span>
																</div>
															))
														}
													</>
													)
												}
											</div>
										}
										<Button										 	
											classes={{
												root: 'btn-primary btn-primary--large-full-width btn-primary--margin-top'
											}}
											type='submit'
											disabled={isSubmitting}
										>
											{
												isSubmitting ?
												<BtnLoadingText/>
												:
												t(`${type}.btnSendNewPassword`)
											}
										</Button>
									</form>
								)
							}
							</Formik>
						</>
					)
				}
			</div>
			<GeneralModal
				params={{
					openModal: sentPassword,
					closeModal: onBackToLogin,
					style: 'modal modal--medium',
				}}
			>
				<>
					<div className='c-modal-content c-modal-content--justify-center'>
						<h1 className='recovery-result__title'>{t('modal.recoveryResult.title')}</h1>
						<p className='recovery-result__text'>{t('modal.recoveryResult.text')}</p>
						<Button className='btn-primary btn-primary--large'	onClick={onBackToLogin}>
							{t('modal.recoveryResult.btn')}
						</Button>
					</div>
				</>
      </GeneralModal>
		</div>
	)
}

export default SetPassword