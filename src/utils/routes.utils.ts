/**
 * Util to check for from location inside the state
 * @param state - the state to check the
 * @returns - true if the state is present and it has a previous location to navigate to, false otherwise
 */
export const hasFromLocation = (
    state: unknown,
): state is { from: { pathname: string; search?: string } } =>
    typeof state === 'object' &&
    state !== null &&
    'from' in state &&
    typeof state.from === 'object' &&
    state.from !== null &&
    'pathname' in state.from &&
    typeof state.from.pathname === 'string';
