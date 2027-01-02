import { API_PREFIX } from '@/config/index'
const TIME_OUT = 100000
//基础配置
const baseFetchOptions = {
  method: 'GET',
  mode: 'cors',
  credentials: 'include',
  headers: new Headers({
    'Content-Type': 'application/json',
  }),
  redirect: 'follow',
}
//fetch类型
type FetchOptionType = Omit<RequestInit, 'body'> & {
  //   method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  params?: Record<string, any>
  body?: BodyInit | Record<string, any> | null
}
//基础fetch方法
const baseFetch = <T>(url: string, fetchOptions?: FetchOptionType): Promise<T> => {
  const options: typeof baseFetchOptions & FetchOptionType = Object.assign(
    {},
    baseFetchOptions,
    fetchOptions,
  )
  let urlPrefix: string = `${API_PREFIX}${url.startsWith('/') ? url : `/${url}`}`
  const { method, params, body } = options
  //如果请求是method为GET,则将params拼接到url上
  if (method === 'GET' && params) {
    // const queryString = new URLSearchParams(params).toString()
    // urlPrefix += `?${queryString}`
    const paramsArray: string[] = []
    Object.keys(params).forEach((key) => {
      paramsArray.push(`${key}=${encodeURIComponent(params[key])}`)
    })
    if (urlPrefix.includes('?')) {
      urlPrefix += `&${paramsArray.join('&')}`
    } else {
      urlPrefix += `?${paramsArray.join('&')}`
    }
    delete options.params
  }
  if (body) {
    options.body = JSON.stringify(body)
  }
  return Promise.race([
    // fetch(urlPrefix, options).then((response) => {
    //   if (!response.ok) {
    //     throw new Error(`HTTP error! status: ${response.status}`)
    //   }
    //   return response.json() as Promise<T>
    // }),
    new Promise((resolve, reject) => {
      globalThis
        .fetch(urlPrefix, options as RequestInit)
        .then((response) => {
          if (!response.ok) {
            reject(new Error(`HTTP error! status: ${response.status}`))
          }
          resolve(response.json())
        })
        .catch((err) => {
          reject(err)
        })
    }),
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('Request timed out')), TIME_OUT),
    ),
  ]) as Promise<T>
}

export const request = <T>(url: string, option?: {}): Promise<T> => {
  return baseFetch<T>(url, option)
}
export const get = <T>(url: string, options?: {}): Promise<T> => {
  return request<T>(url, Object.assign({}, options, { method: 'GET' }))
}
export const post = <T>(url: string, options?: {}): Promise<T> => {
  return request<T>(url, Object.assign({}, options, { method: 'POST' }))
}
