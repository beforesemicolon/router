import {
    getCurrentPathname,
    getPageParams,
    goToPage,
    onPageChange,
    refreshBrowserPath,
    registerRoute,
    replacePage,
    setRoutingMode,
    updateSearchQuery,
} from './pages'
import { isOnPage } from './utils/is-on-page'
import { setRoutePathMapping, toBrowserPath, toRoutePath } from './route-paths'

let portuguese = true

beforeEach(() => {
    portuguese = true
    setRoutingMode('history')
    history.replaceState(null, '', '/')
    setRoutePathMapping({
        toRoutePath: (path) => path.replace(/^\/projetos(?=\/|$)/, '/projects'),
        toBrowserPath: (path) =>
            portuguese ? path.replace(/^\/projects(?=\/|$)/, '/projetos') : path,
    })
})

afterEach(() => {
    setRoutePathMapping()
    setRoutingMode('history')
    history.replaceState(null, '', '/')
})

it('matches a localized deep link with stable route and parameter values', () => {
    history.replaceState({}, '', '/projetos/alpha%2Fbeta?filter=open#details')
    registerRoute('/projects/:id')

    expect(getCurrentPathname()).toBe('/projects/alpha%2Fbeta')
    expect(getPageParams().id).toBe('alpha%2Fbeta')
    expect(isOnPage('/projects/alpha%2Fbeta?filter=open')).toBe(true)
    expect(isOnPage('/projetos/alpha%2Fbeta?filter=closed')).toBe(false)
})

it('writes presentation URLs while publishing stable routes', async () => {
    const listener = jest.fn()
    const dispose = onPageChange(listener)
    try {
        await goToPage('/projects/alpha?filter=open#details', { draft: true })
        expect(location.pathname).toBe('/projetos/alpha')
        expect(location.hash).toBe('#details')
        expect(listener).toHaveBeenLastCalledWith(
            '/projects/alpha',
            { filter: 'open' },
            { draft: true },
        )

        updateSearchQuery({ filter: 'closed' })
        expect(location.pathname + location.search + location.hash).toBe(
            '/projetos/alpha?filter=closed#details',
        )

        await replacePage('/projetos/beta')
        expect(location.pathname).toBe('/projetos/beta')
        expect(listener).toHaveBeenLastCalledWith('/projects/beta', {}, {})
    } finally {
        dispose()
    }
})

it('refreshes only the visible URL when the language changes', () => {
    history.replaceState({ draft: true }, '', '/projetos/alpha?x=1#details')
    const listener = jest.fn()
    const dispose = onPageChange(listener)
    try {
        listener.mockClear()
        const length = history.length
        portuguese = false
        refreshBrowserPath()
        expect(location.pathname + location.search + location.hash).toBe(
            '/projects/alpha?x=1#details',
        )
        expect(history.length).toBe(length)
        expect(history.state).toEqual({ draft: true })
        expect(listener).not.toHaveBeenCalled()
    } finally {
        dispose()
    }
})

it('leaves unknown routes, external links, and hash routing alone', async () => {
    expect(toRoutePath('/api/projects?name=projects')).toBe(
        '/api/projects?name=projects',
    )
    expect(toBrowserPath('https://example.com/projects')).toBe(
        'https://example.com/projects',
    )
    setRoutingMode('hash')
    await goToPage('/projects/alpha')
    expect(location.hash).toBe('#/projects/alpha')
})

it('ignores mapping output that is not an origin-relative pathname', () => {
    setRoutePathMapping({
        toRoutePath: () => 'https://example.com/',
        toBrowserPath: () => '//example.com/',
    })
    expect(toRoutePath('/original?q=2#section')).toBe('/original?q=2#section')
    expect(toBrowserPath('/original')).toBe('/original')
})
