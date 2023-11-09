import { Cookies } from "react-cookie"
import { redirect } from "react-router-dom"

export interface IGetTableItemsProps {
  body?: object[]
  requestUrl: string
  options: {
    page: string | number,
    perPage: string | number,
    sortBy: string,
    order: string,
    search: object ,
    signal?: AbortSignal | undefined
  }
 
}

type RefreshTokenProps = {
  token: string,
  refresh_token: string
}

type requestDataProps = {
  params?: string,
  url: string,
  method: string,
  options: { body: string },
  retries: number,
}

export const changeTableItemStatus = (params: IGetTableItemsProps) => {
  const options = {
    body: JSON.stringify({
      ...params.body,
    })
  }

  const requestParams = {
    method: 'post',
    url: `${import.meta.env.VITE_SERVICE_URL}/${params.requestUrl}`,
    options: options,
    retries: 3
  }

  return requestData(requestParams)
    .then((response: React.ReactNode) => response)
}

const getHeaders = (token: string) => {
  const headers = new Headers()

  if (token) {
    headers.set('Authorization', `Bearer ${token}`)
  }

  headers.set('Content-Type', 'application/json')
  headers.set('Access-Control-Allow-Origin', '*')

  return headers
}

export const refreshToken = (token: RefreshTokenProps) => {
  const headers = new Headers()

  headers.set('Content-Type', 'application/json')
  headers.set('Access-Control-Allow-Origin', '*')
  headers.set('Authorization', `Bearer ${token.refresh_token}`)

  return fetch(`${import.meta.env.VITE_SERVICE_URL}/api/credential/refresh`, {
    method: 'POST',
    headers: headers,
  }).then(response => response.json())
}

export const getTableItems = (params: IGetTableItemsProps) => {
  const options = {}
  let stringSearch = ''

  if (params.options.search.length !== 0) {
    stringSearch = params.options.search.map(item => JSON.stringify(item)).join(',')
  }

  const url = `${import.meta.env.VITE_SERVICE_URL}/${params.requestUrl}?
    page=${params.options.page}
    &perPage=${params.options.perPage}
    &sortBy=${params.options.sortBy}
    &order=${params.options.order}
    &search=[${encodeURIComponent(stringSearch)}]`

  const requestParams = {
    method: 'get',
    url: url,
    options: options,
    retries: 3
  }

  return requestData(requestParams)
    .then((response: React.ReactNode) => response)
}

export const getTableItem = (params) => {
  const options = {}
  const requestParams = {
    method: params.method,
    url: `${import.meta.env.VITE_SERVICE_URL}/${params.url}/${params.id}`,
    options: options,
    retries: 3
  }

  return requestData(requestParams)
    .then(response => response)
}

const requestData = (params: requestDataProps) => {
  const cookies = new Cookies()
  let userInfo = cookies.get('user')

  if (userInfo === undefined) {
    return redirect('/login')
  } else {
    return fetch(params.url, {
      method: params.method.toUpperCase(),
      headers: getHeaders(userInfo.access_token),
      ...params.options
    }).then(async (response) => {
      if (response.status === 401 && params.retries > 0) {
        params.retries--
        userInfo = await refreshToken(userInfo.refresh_token)

        if (userInfo.success) {
          cookies.set('user', userInfo, { path: '/', domain: window.location.hostname, maxAge: 604800 })
          return requestData(params)
        }
      } else {
        return response.json()
      }
    }).catch(error => {
      console.log('There has been a problem with your fetch operation: ' + error)
    })
  }
}
