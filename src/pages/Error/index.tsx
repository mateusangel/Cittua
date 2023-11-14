import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from "react-router-dom"
import Avatar from '@mui/material/Avatar'
import Button from '@mui/material/Button'

import { requestLogout } from '../../services/authAPI'
import { ErrorType } from '../../context/ErrorProvider'
import IconSelector from '../../components/IconSelector'

type ErrorParams = {
	type: ErrorType
	reset?: () => void;
	formType?: string;
}

function Error({ params }: { params: ErrorParams }) {
	const { t } = useTranslation()
	const navigate = useNavigate()
	const [hasSecondaryBtn, setHasSecondaryBtn] = useState(false)

	const goHome = () => {
		if (['jsError', 'serverError'].includes(params.type as string)) {
			params.reset?.();
		}
		navigate('/');
	}

	const refreshPage = () => {
		params.reset?.();
		navigate(0);
	}

	const primaryBtnClick = () => {
		if (params.type === 'pageNotFound') {
			return goHome()
		}

		if (params.type === 'formError') {
			return navigate(`/${params.formType}`)
		}
		
		if (['token.failed', 'token.invalid', 'token.expired', 'token.notFound'].includes(params.type as string)) {
			params.reset?.()
			requestLogout()
			return
		}
		
		refreshPage()
	}

	useEffect(() => {
		if (['jsError', 'serverError'].includes(params.type as string)) {
			setHasSecondaryBtn(true)
		} else {
			setHasSecondaryBtn(false)
		}
	},[params.type])

	function ErrorMessage({ type }: { type: ErrorType }) {
		return (
			<div className='error-page__text-block'>
				<h1 className='error-page-title'>{t(`errorPage.message.${type}.title`)}</h1>
				<p className='error-page-text'>{t(`errorPage.message.${type}.text`)}</p>
			</div>
		)
	}

	return (
		<div className='c-error-page theme--light'>
			<div className='error-page-content'>
				<Avatar classes={{root: 'error-page__icon-wrapper'}}>
					<IconSelector svg='Warning' classname='icon--warning-big'/>
				</Avatar>
				<ErrorMessage type={ params.type }/>
				<div className='c-controlBtns'>
					<Button onClick={ primaryBtnClick } classes={{root: 'btn-primary btn-primary--large'}}>{t(`errorPage.primaryBtn.${params.type}`)}</Button>
					{hasSecondaryBtn && <Button classes={{root: 'btn-tertiary btn-tertiary--large btn-tertiary--margin-left'}} onClick={ goHome }>{t(`errorPage.secondaryBtn.${params.type}`)}</Button>}
				</div>
			</div>
		</div>
	)
}

export default Error