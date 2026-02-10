import type { Ref } from "vue";
import { mapErrorToUserMessage } from "~/utils/errorMapper";

interface AsyncStateOptions {
  loading: Ref<boolean>;
  error: Ref<string | null>;
}

/**
 * Higher-Order Function that wraps async operations with loading/error state management.
 * Eliminates boilerplate code in composables.
 *
 * @example
 * const fetchData = withAsyncState(
 *   async (id: string) => api.get(`/items/${id}`),
 *   { loading, error },
 *   ERROR_MESSAGES.FETCH_FAILED
 * );
 */
export function withAsyncState<TArgs extends unknown[], TReturn>(
  fn: (...args: TArgs) => Promise<TReturn>,
  state: AsyncStateOptions,
  fallbackErrorMessage: string,
): (...args: TArgs) => Promise<TReturn> {
  return async (...args: TArgs): Promise<TReturn> => {
    state.loading.value = true;
    state.error.value = null;

    try {
      return await fn(...args);
    } catch (err) {
      state.error.value = mapErrorToUserMessage(err, fallbackErrorMessage);
      throw err;
    } finally {
      state.loading.value = false;
    }
  };
}

/**
 * Variant that doesn't re-throw the error (for fire-and-forget operations)
 */
export function withAsyncStateSafe<TArgs extends unknown[], TReturn>(
  fn: (...args: TArgs) => Promise<TReturn>,
  state: AsyncStateOptions,
  fallbackErrorMessage: string,
): (...args: TArgs) => Promise<TReturn | undefined> {
  return async (...args: TArgs): Promise<TReturn | undefined> => {
    state.loading.value = true;
    state.error.value = null;

    try {
      return await fn(...args);
    } catch (err) {
      state.error.value = mapErrorToUserMessage(err, fallbackErrorMessage);
      return undefined;
    } finally {
      state.loading.value = false;
    }
  };
}
