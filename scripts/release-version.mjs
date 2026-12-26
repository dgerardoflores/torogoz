import { execFileSync, spawnSync } from 'node:child_process';
import { appendFileSync, readFileSync } from 'node:fs';
import { parseVersion, planRelease } from './release-policy.mjs';

const run = (command, args) => execFileSync(command, args, { encoding: 'utf8' }).trim();
const git = (...args) => run('git', args);
const exists = ref => spawnSync('git', ['cat-file', '-e', ref + '^{commit}']).status === 0;
const ancestor = ref => exists(ref) &&
    spawnSync('git', ['merge-base', '--is-ancestor', ref, 'HEAD']).status === 0;
const output = (key, value) => {
    if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, key + '=' + value + '\n');
};

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const published = JSON.parse(run('pnpm', ['view', pkg.name + '@latest', '--json']));
parseVersion(pkg.version);
parseVersion(published.version);

const head = git('rev-parse', 'HEAD');
let baseline = typeof published.gitHead === 'string' && /^[a-f0-9]{40}$/i.test(published.gitHead) &&
    ancestor(published.gitHead) ? published.gitHead : null;
if (!baseline && ancestor('refs/tags/v' + published.version)) baseline = 'refs/tags/v' + published.version;
const headIsPublished = !!baseline && git('rev-parse', baseline + '^{commit}') === head;
const messages = baseline && !headIsPublished
    ? git('log', '--format=%B%x00', baseline + '..HEAD').split('\0').map(s => s.trim()).filter(Boolean)
    : [];
const plan = planRelease({
    publishedVersion: published.version,
    localVersion: pkg.version,
    hasBaseline: !!baseline,
    headIsPublished,
    messages
});

if (!plan.publish) {
    console.log(plan.reason === 'already-published'
        ? 'This commit is already published.'
        : 'No published baseline found and package.json version is not higher than ' + published.version + '. Skipping publish.');
    output('publish', 'false');
} else {
    if (!baseline) console.warn('No published baseline found; publishing the explicit package.json version ' + plan.version + '.');
    if (plan.version !== pkg.version) run('pnpm', ['version', plan.version, '--no-git-checks', '--no-git-tag-version']);
    console.log('Publishing ' + pkg.name + '@' + plan.version);
    output('publish', 'true');
    output('version', plan.version);
}
