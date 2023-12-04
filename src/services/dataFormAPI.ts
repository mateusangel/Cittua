import { requestData, RequestDataProps } from './dataAPI';

export type MethodOptions = "get" | "post" | "put" | "delete" | "patch";

export type ItemByIDParams = {
	url: string; 
	id?: string; 
	method: MethodOptions;
}

type Form = {
	[key: string]: unknown
}

export type FormRequestParams = {
	form: Form; 
	requestUrl: string; 
	method: MethodOptions;
}

export const getTableItem = async (params: ItemByIDParams) => {
	const requestParams: RequestDataProps = {
		method: params.method,
		url: `${import.meta.env.VITE_SERVICE_URL}/${params.url}/${params.id}`,
		retries: 3
	}

  const response = await requestData(requestParams)

	return response
}

export const createEditTableItem = async (params: FormRequestParams) => {
	const requestParams: RequestDataProps = {
		method: params.method, 
		url: `${import.meta.env.VITE_SERVICE_URL}/${params.requestUrl}`,
		body: JSON.stringify({
			...params.form,
		}),
		retries: 3
	}

  const response = await requestData(requestParams)

  return response
}

export const getSelectOptions = (url: string, method: MethodOptions) => {
	const requestParams: RequestDataProps = {
		method: method,
		url: `${import.meta.env.VITE_SERVICE_URL}/${url}`,
		retries: 3
	}

	return requestData(requestParams)
}
