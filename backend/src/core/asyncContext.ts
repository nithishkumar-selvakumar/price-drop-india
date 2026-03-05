import { AsyncLocalStorage } from 'node:async_hooks';

type store = {
  requestId?: string;
  routeName?: string;
};

export const asyncContext = new AsyncLocalStorage<store>();

export function getContext() {
  return asyncContext.getStore();
}
