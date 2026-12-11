/** Maps stable application paths to and from their browser representation. */
export interface RoutePathMapping {
    toRoutePath(pathname: string): string
    toBrowserPath(pathname: string): string
}

let mapping: RoutePathMapping | undefined

/** Configure once before route elements mount. History routing only. */
export const setRoutePathMapping = (next?: RoutePathMapping): void => {
    mapping = next
}

const isLocalPath = (path: string): boolean =>
    path.startsWith('/') && !path.startsWith('//') && !path.includes('\\')

const rewritePath = (
    path: string,
    transform?: (pathname: string) => string
): string => {
    if (!transform || !isLocalPath(path)) return path
    const suffixIndex = path.search(/[?#]/)
    const pathname = suffixIndex < 0 ? path : path.slice(0, suffixIndex)
    const updated = transform(pathname)
    return isLocalPath(updated) && !/[?#]/.test(updated)
        ? updated + (suffixIndex < 0 ? '' : path.slice(suffixIndex))
        : path
}

export const toRoutePath = (path: string): string =>
    rewritePath(path, mapping?.toRoutePath)

export const toBrowserPath = (path: string): string =>
    rewritePath(path, mapping?.toBrowserPath)
