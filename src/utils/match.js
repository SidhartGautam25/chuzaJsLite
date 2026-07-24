export function match(method, path, routeMethod, routePath) {
    if (method !== routeMethod) {
        return { matched: false, params: {} };
    }
    const pathSegments = path.split("/").filter(Boolean);
    const routeSegments = routePath.split("/").filter(Boolean);

    // 2. Path length check
    if (pathSegments.length !== routeSegments.length) {
        return { matched: false, params: {} };
    }

    const params = {};

    // 3. Segment comparison & parameter extraction
    for (let i = 0; i < pathSegments.length; i++) {
        const routeSegment = routeSegments[i];
        const pathSegment = pathSegments[i];

        if (routeSegment.startsWith(":")) {
            // Extract parameter name (e.g., ":id" -> "id")
            const paramName = routeSegment.slice(1);
            params[paramName] = pathSegment;
        } else if (pathSegment !== routeSegment) {
            return { matched: false, params: {} };
        }
    }

    return { matched: true, params };
}