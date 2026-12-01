import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, realpathSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const branch = 'Nhom1-BMC';
const domain = 'verdefsoft.me';
const site = `https://${domain}/${branch}/`;

function git(args, options = {}) {
  return execFileSync('git', args, {
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'inherit'],
    ...options,
  }).trimEnd();
}

// Assemble main from its current tree and replace only the website subdirectory.
// A temporary Git index keeps these operations separate from the source checkout.
function createRelease(buildDir, indexFile, parent, source) {
  const index = { env: { ...process.env, GIT_INDEX_FILE: indexFile } };
  const gitDir = git(['rev-parse', '--absolute-git-dir']);
  git(['--git-dir', gitDir, '--work-tree', buildDir, '-c', 'core.autocrlf=false',
    'add', '--force', '--all', '--', '.'], { ...index, cwd: buildDir });
  const buildTree = git(['write-tree'], index);
  git(['cat-file', '-e', `${buildTree}:index.html`]);
  git(['read-tree', parent], index);
  git(['rm', '--cached', '--quiet', '--ignore-unmatch', '-r', '-f', '--', branch], index);
  git(['read-tree', `--prefix=${branch}/`, buildTree], index);
  const tree = git(['write-tree'], index);
  const commit = tree === git(['rev-parse', `${parent}^{tree}`]) ? parent :
    git(['commit-tree', tree, '-p', parent, '-m', `Publish ${branch} from ${source}`]);
  return { commit, buildTree };
}

async function verifySite(buildDir, buildTree, commit) {
  const files = git(['ls-tree', '-rz', '--name-only', buildTree]).split('\0').filter(Boolean);
  const pending = new Set(files);
  const deadline = Date.now() + 4 * 60_000;
  console.log(`Đã đồng bộ GitHub. Đang kiểm tra ${site}`);
  while (Date.now() < deadline) {
    await Promise.all([...pending].map(async (file) => {
      const path = file === 'index.html' ? '' : file.split('/').map(encodeURIComponent).join('/');
      try {
        const response = await fetch(`${site}${path}?release=${commit}`, {
          cache: 'no-store', signal: AbortSignal.timeout(12_000),
        });
        const bytes = Buffer.from(await response.arrayBuffer());
        if (response.ok && bytes.equals(readFileSync(join(buildDir, file)))) pending.delete(file);
      } catch {
        // Pages may still be publishing. Retry the outstanding files below.
      }
    }));
    if (!pending.size) {
      console.log(`Đã xác nhận ${files.length} tệp trên tên miền: ${site}`);
      return;
    }
    await delay(8_000);
  }
  throw new Error(`GitHub đã nhận commit ${commit}. Chưa xác nhận được trên tên miền: ${[...pending].join(', ')}. Chạy lại lệnh triển khai để kiểm tra.`);
}

async function deploy() {
  if (git(['branch', '--show-current']) !== branch) throw new Error(`Hãy chạy lệnh trên nhánh ${branch}.`);
  if (git(['ls-files', '--unmerged'])) throw new Error('Hãy giải quyết các xung đột Git trước khi đăng.');
  git(['fetch', '--no-tags', 'origin', 'refs/heads/main:refs/remotes/origin/main',
    `refs/heads/${branch}:refs/remotes/origin/${branch}`]);
  const parent = git(['rev-parse', 'origin/main']);
  if (git(['show', `${parent}:CNAME`]) !== domain) throw new Error('Tên miền của origin/main đã thay đổi.');
  if (git(['merge-base', `origin/${branch}`, 'HEAD']) !== git(['rev-parse', `origin/${branch}`])) {
    throw new Error(`Nhánh ${branch} trên GitHub có cập nhật mới. Hãy đồng bộ bằng git pull --rebase --autostash rồi chạy lại.`);
  }

  const tempRoot = realpathSync(tmpdir());
  const temp = mkdtempSync(join(tempRoot, 'smartbms-deploy-'));
  try {
    git(['add', '--all', '--', '.']);
    const stagedTree = git(['write-tree']);
    const buildDir = join(temp, 'site');
    execFileSync(process.execPath, [process.env.npm_execpath, 'run', 'build', '--', '--outDir', buildDir], {
      stdio: 'inherit',
    });
    if (git(['diff', '--name-only']) || git(['ls-files', '--others', '--exclude-standard']) ||
        git(['write-tree']) !== stagedTree || git(['branch', '--show-current']) !== branch) {
      throw new Error('Mã nguồn đã thay đổi trong lúc build. Hãy chạy lại lệnh triển khai.');
    }
    if (stagedTree !== git(['rev-parse', 'HEAD^{tree}'])) git(['commit', '-m', 'Update SmartBMS-AI pitch']);
    const source = git(['rev-parse', 'HEAD']);
    if (git(['rev-parse', `${source}^{tree}`]) !== stagedTree) throw new Error('Mã nguồn trong commit đã thay đổi. Hãy chạy lại lệnh.');
    const { commit, buildTree } = createRelease(buildDir, join(temp, 'index'), parent, source);
    git(['push', '--atomic', 'origin', `${source}:refs/heads/${branch}`, `${commit}:refs/heads/main`]);
    await verifySite(buildDir, buildTree, commit);
  } finally {
    if (dirname(realpathSync(temp)) === tempRoot) rmSync(temp, { recursive: true, force: true });
  }
}

deploy().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
