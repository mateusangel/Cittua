import { RequestDataProps, requestData } from "./dataApi"

export interface IGetTableItemsProps {
  body?: any[]
  requestUrl: string
  options: {
    page: string | number,
    perPage: string | number,
    sortBy: string,
    order: string,
    search: any[],
    signal?: AbortSignal
  }
}

export const changeTableItemStatus = async (params: IGetTableItemsProps) => {

  const requestParams = {
    method: 'post',
    url: `${import.meta.env.VITE_SERVICE_URL}/${params.requestUrl}`,
    body: JSON.stringify({
      ...params.body,
    }),
    retries: 3
  } satisfies RequestDataProps;

  return (await requestData(requestParams)).data
}

export const getTableItems = async (params: IGetTableItemsProps) => {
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
    retries: 3
  } satisfies RequestDataProps;

  return (await requestData(requestParams)).data
}

type IGetTableItemProps = {
  method: 'get' | 'post' | 'put' | 'delete' | 'patch',
  url: string,
  id: string
}

export const getTableItem = async (params: IGetTableItemProps) => {
  const options = {}
  const requestParams = {
    method: params.method,
    url: `${import.meta.env.VITE_SERVICE_URL}/${params.url}/${params.id}`,
    options: options,
    retries: 3
  }

  return (await requestData(requestParams)).data
}