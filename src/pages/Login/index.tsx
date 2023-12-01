import { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import { useCookies } from 'react-cookie'
import { Formik, FormikHelpers, FormikErrors } from 'formik';
import { useTranslation } from 'react-i18next';
import ReCAPTCHA from 'react-google-recaptcha';
import Button from '@mui/material/Button';

import logo from '../../assets/imgs/logo-cittua.png';
import IconSelector from '../../components/IconSelector';
import GeneralModal from '../../components/GeneralModal';
import BtnLoadingText from '../../components/BtnLoadingText';
import { requestLogin, requestRecovery } from '../../services/authAPI';

type LoginFormValues = {
	username: string;
	password: string;
	captcha: string | null;
}

type RecoveryFormValues = {
	email: string;
}

function Login() {
	const { t } = useTranslation();
	const navigate = useNavigate();
	const [passwordVisibility, setPasswordVisibility] = useState<boolean>(false);
	const [emailSent, setEmailSent] = useState<string|null>(null);
	const [openRecovery, setOpenRecovery] = useState(false);
	const [loginError, setLoginError] = useState(false);
	const [loginErrorMessage, setLoginErrorMessage] = useState('');
	const [,setCookies] = useCookies();

	const loginInitialValues: LoginFormValues = {
		username:'',
		password:'',
		captcha: null,
	}

  const recoveryInitialValues: RecoveryFormValues = {
    email: '',
  }

	const submitLogin = async (values: LoginFormValues, actions: FormikHelpers<LoginFormValues>) => {

		try {
			const response = await requestLogin(values.username, values.password, values.captcha);

			if (response.status === 200) {
				const loginInfo = await response.json();

				if (loginInfo.success) {
					setCookies('user', loginInfo, {path: '/', domain: window.location.hostname, maxAge: 604800});
				}

				actions.setSubmitting(false);
				navigate('/');
				return
			}

			if (response.status === 401) {
				actions.setFieldError("username", t('common.inputErrors.loginUnauthorized'));
				actions.setFieldError("password", t('common.inputErrors.loginUnauthorized'));
				actions.setSubmitting(false);
				return
			}

			actions.setSubmitting(false);
			throw new Error("loginError");
			
		} catch (error) {
			actions.setFieldError("username", t('common.inputErrors.loginError'));
			actions.setFieldError("password", t('common.inputErrors.loginError'));
			actions.setSubmitting(false);
		}
	}

	const loginValidation = (values: LoginFormValues) => {
    const errors: FormikErrors<{[field: string]: unknown}> = {}
		if (!values.username) {
			errors.username = t('common.inputErrors.fieldRequired');
		} else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.username)) {
			errors.username = t('common.inputErrors.invalidUsername')
		}

		if (!values.password) {
			errors.password = t('common.inputErrors.fieldRequired');
		}

		if (values.captcha === null) {
			errors.captcha = t('common.inputErrors.verifyCaptcha')
		}

		return errors
	}

	const recoveryValidation = (values: RecoveryFormValues) => {
		const errors: FormikErrors<{[field: string]: unknown}> = {};
		if (!values.email) {
			errors.email = t('common.inputErrors.fieldRequired');
		} else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)) {
			errors.email = t('common.inputErrors.invalidEmail');
		}
		return errors
	}

	const onChangeVisibility = () => {
		setPasswordVisibility(!passwordVisibility)
	}

	const onOpenRecovery = () => {
		setOpenRecovery(true)
	}

	const goToRecovery = () => {
		navigate('/recovery', {state: {recoveryEmail: emailSent}})
	}

	const onSendEmail = (values: RecoveryFormValues, actions: FormikHelpers<RecoveryFormValues>) => {
		setLoginError(false);

		requestRecovery(values.email).then((data) => {
			if (data.success) {
				setEmailSent(values.email)
			} else {
				setLoginError(true)
				setLoginErrorMessage(data.message)
			}
			actions.setSubmitting(false)
		})
	}

	const onResendEmail = () => {
		setEmailSent(null)
	}

  const RecoveryModalContent: React.FC = () => {
    return (
      <div className='c-modal-content'>
        <h2>
          {emailSent ? 
            t('modal.recovery.successTitle') : 
            t('modal.recovery.title')
          }
        </h2>
        <p className='recovery-modal-text'>
          {emailSent ? 
            t('modal.recovery.successText') : 
            t('modal.recovery.text')
          }
        </p>
        {
          !emailSent &&
          <Formik
            initialValues={recoveryInitialValues}
            validate={values => recoveryValidation(values)}
            onSubmit={(values, actions) => onSendEmail(values,actions)}
          >
          {
            ({
              errors,
              touched,
              isSubmitting,
              handleChange,
              handleSubmit,
              handleBlur,
            }) => (
              <form className='recovery-modal-form' onSubmit={handleSubmit}>
                <div className='c-input c-input--padding-bottom'>
                  <label className='label' htmlFor='email'>{t('modal.recovery.field')}</label>
                  <input
                    id='email'
                    className={(errors.email && touched.email) ? 'input input--error' : 'input'}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled={isSubmitting}
                    placeholder={t('modal.recovery.placeholder')}
                  >									
                  </input>
                  <div className={(errors.email && touched.email) ? 'c-error-text' : 'c-error-text c-error-text--hidden'}>
                    <IconSelector svg={'ErrorWarningLine'} classname={'icon--warning'}/>
                    <span className='error-text'>{errors.email}</span>
                  </div>
                  {
                    loginError && (
                      <div className='c-error-message'>
                        <IconSelector svg={'ErrorWarningLine'} classname={'icon--warning'}/>
                        <span className='error-message'>{loginErrorMessage}</span>
                      </div>
                    )
                  }
                </div>
                <Button type='submit' classes={{root: 'btn-primary btn-primary--large'}} disabled={isSubmitting}>
                  {
                    isSubmitting ?
                    <BtnLoadingText/> :
                    t('modal.recovery.btn')
                  }
                </Button>
              </form>
            )
          }				
          </Formik>
        }
        {
          emailSent &&
          (
            <div className='c-controlBtns'>
              <Button className='btn-primary btn-primary--large' onClick={goToRecovery}>
                {t('modal.recovery.closeBtn')}
              </Button>
              <Button className='btn-tertiary btn-tertiary--large btn-tertiary--margin-left' onClick={onResendEmail}>
                {t('modal.recovery.sendAgainBtn')}
              </Button>
            </div>
          )
        }
			</div>
    )
  }


	useEffect(() => {
		document.title = t('login.pageTitle')
	})

	return (
		<div className='c-login-page theme--light'>
			<div className='c-right'>
				<div className='c-login-content'>
					<img className='logo-img' alt='Logo do Cittua' src={logo}/>
					<Formik
						initialValues={loginInitialValues}
						validate={values => loginValidation(values)}
						onSubmit={(values, actions) => submitLogin(values,actions)}
					>
					{
						({
								errors,
								touched,
								isSubmitting,
								handleSubmit,
								handleBlur,
								handleChange,
								setFieldValue,
						}) => (
							<form className='login-form' onSubmit={handleSubmit}>
								<div className='c-input'>
									<label className='label' htmlFor="username">{t('login.fields.email')}</label>
									<input
										id='username'
										onChange={handleChange}
										onBlur={handleBlur}
										className={(errors.username && touched.username) ? 'input input--error' : 'input'}
										placeholder={t('login.placeholder.email')}
										disabled={isSubmitting}
									/>
									<div className={(errors.username && touched.username) ? 'c-error-text' : 'c-error-text c-error-text--hidden'}>
										<IconSelector svg={'ErrorWarningLine'} classname={'icon--warning'}/>
										<span className='error-text'>{errors.username}</span>
									</div>
								</div>
								<div className='c-input'>
									<label className='label' htmlFor='password'>{t('login.fields.password')}</label>
									<input
										id='password'
										type={passwordVisibility ? 'text' : 'password'}
										onChange={handleChange}
										onBlur={handleBlur}
										className={(errors.password && touched.password) ? 'input input--password input--error' : 'input input--password'}
										placeholder={t('login.placeholder.password')}
										disabled={isSubmitting}
									/>
									<button className='btn-icon' type='button' onClick={onChangeVisibility}>
										<IconSelector svg={passwordVisibility ? 'EyeLine' : 'EyeCloseLine'} classname={'icon--password'}/>
									</button>
									<div className={(errors.password && touched.password) ? 'c-error-text' : 'c-error-text c-error-text--hidden'}>
										<IconSelector svg={'ErrorWarningLine'} classname={'icon--warning'}/>
										<span className='error-text'>{errors.password}</span>
									</div>
								</div>
								<Button
									classes={{root: 'btn-link'}}
									onClick={onOpenRecovery}
								>
								{t('login.btn.forgotPassword')}	
								</Button>
                <div className='c-recaptcha'>
									<ReCAPTCHA
										sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
										onChange={(value) => setFieldValue("captcha", value)}
									/>
									<div className={(errors.captcha && touched.captcha) ? 'c-error-text' : 'c-error-text c-error-text--hidden' }>
										<IconSelector svg={'ErrorWarningLine'} classname={'icon--warning'}/>
										<span className='error-text'>{errors.captcha}</span>
									</div>
								</div>
								<Button 
									classes={{root: 'btn-primary btn-primary--large-full-width'}}
									type='submit'
									disabled={isSubmitting}
								>
								{
									isSubmitting ?
									<BtnLoadingText/> :
									t('login.btn.login')
								}
								</Button>
							</form>
						)
					}						
					</Formik>
				</div>
			</div>
      <GeneralModal
        params={{
			openModal: openRecovery,
			closeModal: setOpenRecovery,
			style: 'modal modal--medium',
        }}
      >
        <RecoveryModalContent/>
      </GeneralModal>
		</div>
	)
}

export default Login