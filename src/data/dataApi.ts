import { Cookies } from "react-cookie";
import { redirect } from "react-router-dom";

type RefreshTokenProps = {
  token: string;
  refresh_token: string;
};

export type RequestDataProps = {
  url: string;
  method: "get" | "post" | "put" | "delete" | "patch";
  body?: any;
  headers?: any;
  retries: number;
};

const getHeaders = (token: string) => {
  const headers = new Headers();

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  headers.set("Content-Type", "application/json");
  headers.set("Access-Control-Allow-Origin", "*");

  return headers;
};

export const refreshToken = (token: RefreshTokenProps) => {
  const headers = new Headers();

  headers.set("Content-Type", "application/json");
  headers.set("Access-Control-Allow-Origin", "*");
  headers.set("Authorization", `Bearer ${token.refresh_token}`);

  return fetch(`${import.meta.env.VITE_SERVICE_URL}/api/credential/refresh`, {
    method: "POST",
    headers: headers,
  }).then((response) => response.json());
};

export const requestData = async (params: RequestDataProps): Promise<any> => {
  const cookies = new Cookies();
  let userInfo = cookies.get("user");

  if (!userInfo) {
    return redirect("/login");
  }

  try {
    const response = await fetch(params.url, {
      method: params?.method.toUpperCase(),
      headers: getHeaders(userInfo.access_token),
    });

    if (response.status === 401 && params.retries > 0) {
      params.retries--;

      userInfo = await refreshToken(userInfo.refresh_token);

      if (userInfo?.success) {
        cookies.set("user", userInfo, {
          path: "/",
          domain: window.location.hostname,
          maxAge: 604800,
        });
        return requestData(params);
      }

      return userInfo;
    }

    return response.json();
  } catch (error) {
    console.error("Error fetching data:", error);
  }
};
