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
