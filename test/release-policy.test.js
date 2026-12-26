import test from 'node:test';
import assert from 'node:assert/strict';
import { compareVersions, nextVersion, parseVersion, planRelease, releaseType } from '../scripts/release-policy.mjs';

test('conventional commits select the highest required release', () => {
    assert.equal(releaseType(['fix: error', 'feat(api): add lookup']), 'minor');
    assert.equal(releaseType(['feat: add lookup', 'fix(api)!: change result']), 'major');
    assert.equal(releaseType(['refactor: change\n\nBREAKING CHANGE: removed method']), 'major');
    assert.equal(releaseType(['docs: update', 'fix: typo']), 'patch');
    assert.equal(releaseType(['feat!: change']), 'major');
});

test('versions respect breaking changes and explicit higher versions', () => {
    assert.equal(nextVersion('2.4.9', '2.0.0', ['feat!: change']), '3.0.0');
    assert.equal(nextVersion('2.4.9', '2.0.0', ['feat: add']), '2.5.0');
    assert.equal(nextVersion('2.4.9', '2.0.0', ['fix: repair']), '2.4.10');
    assert.equal(nextVersion('2.4.9', '4.0.0', ['fix: repair']), '4.0.0');
    assert.ok(compareVersions('10.0.0', '9.9.9') > 0);
    assert.throws(() => parseVersion('1.0.0-beta'));
    assert.throws(() => parseVersion('01.0.0'));
});

test('release planning does not bump from the full history when the baseline is missing', () => {
    assert.deepEqual(planRelease({
        publishedVersion: '2.1.2', localVersion: '2.1.2', hasBaseline: false, headIsPublished: false,
        messages: ['feat: old change', 'fix: another old change']
    }), { publish: false, version: '2.1.2', reason: 'no-baseline' });
    assert.deepEqual(planRelease({
        publishedVersion: '2.1.2', localVersion: '2.2.0', hasBaseline: false, headIsPublished: false, messages: []
    }), { publish: true, version: '2.2.0', reason: 'explicit-version' });
});

test('release planning uses commits only with a baseline and skips an already published HEAD', () => {
    assert.equal(planRelease({
        publishedVersion: '2.1.2', localVersion: '2.1.2', hasBaseline: true, headIsPublished: true, messages: []
    }).publish, false);
    assert.deepEqual(planRelease({
        publishedVersion: '2.1.2', localVersion: '2.1.2', hasBaseline: true, headIsPublished: false, messages: ['fix: bug']
    }), { publish: true, version: '2.1.3', reason: 'conventional-commits' });
    assert.equal(planRelease({
        publishedVersion: '2.1.2', localVersion: '2.1.2', hasBaseline: true, headIsPublished: false, messages: ['feat: new']
    }).version, '2.2.0');
    assert.equal(planRelease({
        publishedVersion: '2.1.2', localVersion: '3.0.0', hasBaseline: true, headIsPublished: false, messages: ['fix: bug']
    }).version, '3.0.0');
});
