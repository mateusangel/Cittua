import { RequestDataProps, requestData } from "./dataAPI";

export interface IGetTableItemsProps {
  body?: any[];
  requestUrl: string;
  options: {
    page: string | number;
    perPage: string | number;
    sortBy: string;
    order: string;
    search: any[];
    signal?: AbortSignal;
  };
}

interface TableItemStatusProps {
  body: {
    activate: boolean;
    users_list: any[];
  };
  requestUrl: string;
}

export const changeTableItemStatus = async (params: TableItemStatusProps) => {
  const requestParams = {
    method: "post",
    url: `${import.meta.env.VITE_SERVICE_URL}/${params.requestUrl}`,
    body: JSON.stringify({
      ...params.body,
    }),
    retries: 3,
  } satisfies RequestDataProps;

  return requestData(requestParams);
};

export const getTableItems = async (params: IGetTableItemsProps) => {
  let stringSearch = "";

  if (params.options.search.length !== 0) {
    stringSearch = params.options.search
      .map((item) => JSON.stringify(item))
      .join(",");
  }

  const url = `${import.meta.env.VITE_SERVICE_URL}/${params.requestUrl}?page=${
    params.options.page
  }&perPage=${params.options.perPage}&sortBy=${params.options.sortBy}&order=${
    params.options.order
  }&search=[${encodeURIComponent(stringSearch)}]`;

  const requestParams = {
    method: "get",
    url: url,
    retries: 3,
  } satisfies RequestDataProps;

  return requestData(requestParams).then((response) => response);
};

interface NotificationstStatusProps {
  body: {
    activate?: boolean;
    notifications_list: any[];
    isverb?: boolean;
  };
  headers?: {
    accept: string;
  };
  requestUrl: string;
}

export const NotificationsTableItemStatus = async (
  params: NotificationstStatusProps
) => {
  const requestParams = {
    method: params.body.isverb ? "DELETE" : "PATCH",
    url: `${import.meta.env.VITE_SERVICE_URL}/${params.requestUrl}`,
    body: JSON.stringify({
      ...params.body,
    }),
    retries: 3,
  } satisfies RequestDataProps;

  return requestData(requestParams);
};
