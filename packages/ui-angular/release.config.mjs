export default {
  branches: ['main'],
  plugins: [
    '@semantic-release/commit-analyzer',
    ['@semantic-release/release-notes-generator', { presetConfig: { types: [{ type: 'feat', section: 'Funcionalidades' }, { type: 'fix', section: 'Correcciones' }] } }],
    ['@semantic-release/changelog', { changelogTitle: '# Historial de cambios' }],
    '@semantic-release/npm',
    ['@semantic-release/git', { assets: ['package.json', 'package-lock.json', 'CHANGELOG.md'], message: 'chore(release): ${nextRelease.version} [skip ci]\n\n${nextRelease.notes}' }],
  ],
};
