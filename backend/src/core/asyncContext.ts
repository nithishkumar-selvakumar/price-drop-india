import { AsyncLocalStorage } from 'node:async_hooks';

type RequestContext = {
  requestId?: string;
  routeName?: string;
};

export const asyncContext = new AsyncLocalStorage<RequestContext>();

export function getContext() {
  return asyncContext.getStore();
}
