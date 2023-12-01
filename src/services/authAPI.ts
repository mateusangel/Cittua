import { Cookies } from 'react-cookie';

type TVerifyPinParams = {
  pin: string;
  userID: string;
  type: string;
}

type TSendPasswordParams = {
	password: string;
	userID: string;
	pin: string;
	type: string;
}

type TRequestUrl = {
	[key: string]: string;
}

export const requestLogin = (username: string, password: string, captcha: string | null) => {
	const loginHeaders = new Headers();
	const authString = `${username}:${password}`;

	loginHeaders.set('Authorization', `Basic ${btoa(authString)}`)
	loginHeaders.set('g-recaptcha-response', `${captcha}`)
	loginHeaders.set('Access-Control-Allow-Origin', '*')

	return fetch(`${import.meta.env.VITE_SERVICE_URL}/api/user/login`, {
		method: 'POST',
		credentials: 'omit',
		headers: loginHeaders
	})
}

export const requestLogout = () => {
	const cookies = new Cookies()

	cookies.remove('user', {path: '/', domain: window.location.hostname})
	cookies.remove('tenant', {path: '/', domain: window.location.hostname})
}

export const requestRecovery = async (email: string) => {
	const headers = new Headers();
	const options = {
		body: JSON.stringify({
			username: email,
			project: 'Cittua',
		})
	}

	headers.set('Content-Type', 'application/json')
	headers.set('Access-Control-Allow-Origin', '*')

	const response = await fetch(`${import.meta.env.VITE_SERVICE_URL}/api/credential/recover-password`, {
		method: 'POST',
		headers: headers,
		...options
	})

	return response.json()
}

export const requestVerifyPin = async (params: TVerifyPinParams) => {
	const { pin, userID, type } = params
	const headers = new Headers();
	const options = {
		body: JSON.stringify({
			...(type === 'recovery') && ({username: userID}),
			...(type === 'activate') && ({user_token: userID}),
			pin: pin,
		})
	}

	headers.set('Content-Type', 'application/json')
	headers.set('Access-Control-Allow-Origin', '*')

	const requestUrl: TRequestUrl = {
		recovery: 'verify-pin',
		activate: 'verify-pin-with-token'
	}

	const response = await fetch(`${import.meta.env.VITE_SERVICE_URL}/api/credential/${requestUrl[type]}`, {
		method: 'POST',
		headers: headers,
		...options
	})

	return response.json()
}

export const sendPassword = async (params: TSendPasswordParams) => {
	const { password, userID, pin, type } = params
	const headers = new Headers();
	const options = {
		body: JSON.stringify({
			password: password,
			...(type === 'recovery') && {username: userID},
			...(type === 'activate') && {user_token: userID},
			pin: pin,
		})
	}

	headers.set('Content-Type', 'application/json')
	headers.set('Access-Control-Allow-Origin', '*')

	const requestUrl: TRequestUrl = {
		recovery: 'credential/change-password',
		activate: 'cittua/users/first-activate',
	}

	const response = await fetch(`${import.meta.env.VITE_SERVICE_URL}/api/${requestUrl[type]}`, {
		method: 'POST',
		headers: headers,
		...options,
	})

	return response.json()
}