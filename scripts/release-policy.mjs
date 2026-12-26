export function parseVersion(value) {
    if (typeof value !== 'string' || !/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(value)) {
        throw new Error('Expected a stable semver version: ' + value);
    }
    const parts = value.split('.').map(Number);
    if (!parts.every(Number.isSafeInteger)) throw new Error('Version exceeds safe integer range');
    return parts;
}

export function releaseType(messages) {
    let type = 'patch';
    for (const message of messages) {
        const header = message.trim().split(/\r?\n/, 1)[0];
        if (/^[a-z][\w-]*(?:\([^\r\n)]*\))?!:/i.test(header) ||
            /^(?:BREAKING CHANGE|BREAKING-CHANGE):\s*\S/m.test(message)) return 'major';
        if (/^feat(?:\([^\r\n)]*\))?:\s/i.test(header)) type = 'minor';
    }
    return type;
}

export function compareVersions(a, b) {
    const x = parseVersion(a), y = parseVersion(b);
    return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
}

export function nextVersion(published, local, messages) {
    const [major, minor, patch] = parseVersion(published);
    const type = releaseType(messages);
    const next = type === 'major' ? [major + 1, 0, 0] :
        type === 'minor' ? [major, minor + 1, 0] : [major, minor, patch + 1];
    const calculated = next.join('.');
    parseVersion(calculated);
    return compareVersions(local, calculated) > 0 ? local : calculated;
}

/**
 * Decide whether to publish and which version to use.
 * Without a baseline (gitHead or tag), only an explicit higher version in package.json is published.
 */
export function planRelease({ publishedVersion, localVersion, hasBaseline, headIsPublished, messages = [] }) {
    parseVersion(publishedVersion);
    parseVersion(localVersion);
    if (headIsPublished) return { publish: false, version: publishedVersion, reason: 'already-published' };
    if (!hasBaseline) {
        return compareVersions(localVersion, publishedVersion) > 0
            ? { publish: true, version: localVersion, reason: 'explicit-version' }
            : { publish: false, version: publishedVersion, reason: 'no-baseline' };
    }
    const version = nextVersion(publishedVersion, localVersion, messages);
    return { publish: true, version, reason: version === localVersion ? 'explicit-version' : 'conventional-commits' };
}
