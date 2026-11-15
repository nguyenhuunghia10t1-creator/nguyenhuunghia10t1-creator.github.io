import { webcrypto } from 'node:crypto';
import { readFile, writeFile, rename, lstat, mkdir, access } from 'node:fs/promises';
import { realpathSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { decryptLetter, encryptLetter, normalizeAccount, normalizePassword } from '../vo-thi-hang/crypto.js';

if (!globalThis.crypto?.subtle) globalThis.crypto = webcrypto;

const repositoryRoot = realpathSync(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'));
const publicEnvelopePath = path.join(repositoryRoot, 'vo-thi-hang', 'letter.enc.json');
const publicSecretPath = path.join(repositoryRoot, 'vo-thi-hang', 'secret.enc.json');
const alphabet = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const usage = 'Usage: node scripts/gift-tools.mjs <init|encrypt|rekey|verify|encrypt-secret|verify-secret> --private-dir ../private';

function isWithin(candidate, directory) {
  const relative = path.relative(directory, candidate);
  return relative === '' || (!relative.startsWith(`..${path.sep}`) && relative !== '..' && !path.isAbsolute(relative));
}

async function exists(filename) {
  try { await access(filename); return true; } catch (error) {
    if (error.code === 'ENOENT') return false;
    throw error;
  }
}

async function privateFile(privateDirectory, filename, required = true) {
  const destination = path.join(privateDirectory, filename);
  if (!(await exists(destination))) {
    if (required) throw new Error(`Missing private file: ${filename}`);
    return destination;
  }
  const metadata = await lstat(destination);
  const resolved = realpathSync(destination);
  if (metadata.isSymbolicLink() || !metadata.isFile() || !isWithin(resolved, privateDirectory) || isWithin(resolved, repositoryRoot)) {
    throw new Error(`Private file must be a regular file outside the repository: ${filename}`);
  }
  return resolved;
}

async function readCredentials(filename) {
  let credentials;
  try { credentials = JSON.parse(await readFile(filename, 'utf8')); }
  catch { throw new Error('The private credentials file cannot be read or parsed.'); }
  // Existing owner-selected details live only in the private file. Init/rekey
  // still generate a strong random password; never embed real values here.
  const account = normalizeAccount(credentials?.account);
  const password = normalizePassword(credentials?.password);
  if (credentials?.version !== 1 || typeof credentials.account !== 'string' || typeof credentials.password !== 'string' || !account || account.length > 80 || /[\u0000-\u001f\u007f]/u.test(account) || password.length < 8 || password.length > 120) {
    throw new Error('The private credentials file has an invalid format.');
  }
  return credentials;
}

function randomCharacters(length) {
  return Array.from(webcrypto.getRandomValues(new Uint8Array(length)), (byte) => alphabet[byte & 31]).join('');
}

function newCredentials(previous) {
  const ungroupedPassword = randomCharacters(20);
  return {
    version: 1,
    account: previous?.account ?? `la-thu-${randomCharacters(8).toLowerCase()}`,
    password: ungroupedPassword.match(/.{5}/gu).join('-'),
    createdAt: new Date().toISOString(),
  };
}

async function atomicWrite(filename, contents, mode = 0o600) {
  const temporary = `${filename}.tmp-${webcrypto.randomUUID()}`;
  try {
    await writeFile(temporary, contents, { encoding: 'utf8', mode, flag: 'wx' });
    await rename(temporary, filename);
  } catch (error) {
    // The temporary file is left in its original directory for recovery.
    throw new Error(`Could not save ${path.basename(filename)} (${error.code ?? 'write failed'}).`);
  }
}

async function run() {
  const [command, option, privateArgument, ...extra] = process.argv.slice(2);
  if (!['init', 'encrypt', 'rekey', 'verify', 'encrypt-secret', 'verify-secret'].includes(command) || option !== '--private-dir' || !privateArgument || extra.length) {
    throw new Error(usage);
  }
  const requestedDirectory = path.resolve(process.cwd(), privateArgument);
  if (isWithin(requestedDirectory, repositoryRoot)) throw new Error('The private directory must be outside the repository and static server root.');
  const privateDirectory = realpathSync(requestedDirectory);
  if (isWithin(privateDirectory, repositoryRoot) || isWithin(repositoryRoot, privateDirectory)) {
    throw new Error('The private directory must be separate from the repository, not inside it or its parent.');
  }
  const letterPath = await privateFile(privateDirectory, 'letter.txt');
  const credentialsPath = await privateFile(privateDirectory, 'credentials.json', command !== 'init');
  const originalBytes = await readFile(letterPath);
  let plaintext;
  try { plaintext = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(originalBytes); }
  catch { throw new Error('letter.txt must contain valid UTF-8 text.'); }
  if (!plaintext.trim()) throw new Error('letter.txt is empty.');
  const previousCredentials = command === 'init' ? undefined : await readCredentials(credentialsPath);
  if (command === 'init' && await exists(credentialsPath)) throw new Error('credentials.json already exists; use encrypt or rekey.');
  const credentials = command === 'init' || command === 'rekey' ? newCredentials(previousCredentials) : previousCredentials;
  const secretPath = await privateFile(privateDirectory, 'secret-note.txt', false);
  const hasSecretSource = await exists(secretPath);
  let secretBytes, secretText, secretEnvelope;
  if (hasSecretSource) {
    secretBytes = await readFile(secretPath);
    try { secretText = new TextDecoder('utf-8', {fatal:true,ignoreBOM:true}).decode(secretBytes); }
    catch { throw new Error('secret-note.txt must contain valid UTF-8 text.'); }
    const length = Array.from(new Intl.Segmenter('vi',{granularity:'grapheme'}).segment(secretText.trim())).length;
    if (!length || length > 160) throw new Error('secret-note.txt must contain 1 to 160 grapheme clusters for the small scene area.');
  } else if (await exists(publicSecretPath)) {
    throw new Error('Private secret-note.txt is required to keep the existing encrypted note in sync.');
  }
  const secretAccount = `${normalizeAccount(credentials.account)}:secret`;
  const verifySecret = async () => {
    if (!hasSecretSource) throw new Error('Missing private file: secret-note.txt');
    let encrypted;
    try { encrypted = JSON.parse(await readFile(publicSecretPath,'utf8')); }
    catch { throw new Error('The public encrypted note cannot be read or parsed.'); }
    const result = await decryptLetter(encrypted,secretAccount,credentials.password);
    if (!Buffer.from(result,'utf8').equals(secretBytes)) throw new Error('Encrypted note differs from its private source.');
  };
  if (command === 'verify-secret') {
    await verifySecret();console.log('PASS: encrypted note matches its private source. No plaintext was printed.');return;
  }
  if (command === 'encrypt-secret') {
    if (!hasSecretSource) throw new Error('Missing private file: secret-note.txt');
    secretEnvelope = await encryptLetter(secretText,secretAccount,credentials.password);
    if (!Buffer.from(await decryptLetter(secretEnvelope,secretAccount,credentials.password),'utf8').equals(secretBytes)) throw new Error('Note round-trip validation failed.');
    await atomicWrite(publicSecretPath,`${JSON.stringify(secretEnvelope,null,2)}\n`,0o644);
    console.log('PASS: saved encrypted note only; the main letter and credentials were not changed.');return;
  }

  if (command === 'verify') {
    let envelope;
    try { envelope = JSON.parse(await readFile(publicEnvelopePath, 'utf8')); }
    catch { throw new Error('The public encrypted letter cannot be read or parsed.'); }
    const opened = await decryptLetter(envelope, credentials.account, credentials.password);
    if (!Buffer.from(opened, 'utf8').equals(originalBytes)) throw new Error('Verification failed: decrypted UTF-8 bytes differ from the private source.');
    if (hasSecretSource) await verifySecret();
    console.log('PASS: encrypted letter matches the private source exactly. No plaintext was printed.');
    return;
  }

  const envelope = await encryptLetter(plaintext, credentials.account, credentials.password);
  if (!Buffer.from(await decryptLetter(envelope, credentials.account, credentials.password), 'utf8').equals(originalBytes)) {
    throw new Error('Round-trip validation failed; no files were changed.');
  }
  if (hasSecretSource) {
    secretEnvelope=await encryptLetter(secretText,secretAccount,credentials.password);
    if (!Buffer.from(await decryptLetter(secretEnvelope,secretAccount,credentials.password),'utf8').equals(secretBytes)) throw new Error('Note round-trip validation failed; no files were changed.');
  }
  await mkdir(path.dirname(publicEnvelopePath), { recursive: true });
  if (command === 'rekey') {
    const backupPath = await privateFile(privateDirectory, 'credentials.previous.json', false);
    await atomicWrite(backupPath, `${JSON.stringify(previousCredentials, null, 2)}\n`);
  }
  if (command === 'init' || command === 'rekey') {
    // Preserve a recoverable candidate before replacing either active file.
    const candidatePath = await privateFile(privateDirectory, 'credentials.pending.json', false);
    await atomicWrite(candidatePath, `${JSON.stringify(credentials, null, 2)}\n`);
    await atomicWrite(publicEnvelopePath, `${JSON.stringify(envelope, null, 2)}\n`, 0o644);
    if (secretEnvelope) await atomicWrite(publicSecretPath,`${JSON.stringify(secretEnvelope,null,2)}\n`,0o644);
    await rename(candidatePath, credentialsPath);
  } else {
    await atomicWrite(publicEnvelopePath, `${JSON.stringify(envelope, null, 2)}\n`, 0o644);
    if (secretEnvelope) await atomicWrite(publicSecretPath,`${JSON.stringify(secretEnvelope,null,2)}\n`,0o644);
  }
  console.log(`PASS: saved ${path.relative(repositoryRoot, publicEnvelopePath)}.`);
  console.log('Private source and opening details remain outside the repository. No credentials were printed.');
}

try { await run(); }
catch (error) {
  // Errors from JSON parsers or crypto must never print private source fragments.
  const message = error.code === 'OPEN_FAILED' ? 'Verification failed: account/password do not match the encrypted letter.' : error.message;
  console.error(`ERROR: ${message}`);
  process.exitCode = 1;
}
