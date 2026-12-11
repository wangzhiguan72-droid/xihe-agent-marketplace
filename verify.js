'use strict';

const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const { market } = require('./update-manifest.json');
const { keys } = require('./publisher_keys.json');
const seen = new Set();
for (const entry of market.entries) {
  const { kind, id, version, bytes, sha256, signature } = entry;
  assert(!seen.has(id), `重复条目 ${id}`);
  seen.add(id);
  const file = new URL(entry.urls[0]).pathname.split('/').pop();
  assert.equal(file, `${id}-${version}.${kind === 'mcp' ? 'zip' : 'json'}`);
  const asset = fs.readFileSync(path.join(__dirname, 'assets', file));
  assert.equal(asset.length, bytes, `大小不匹配 ${file}`);
  assert.equal(crypto.createHash('sha256').update(asset).digest('hex'), sha256, `SHA-256 不匹配 ${file}`);
  assert.equal(fs.readFileSync(path.join(__dirname, 'assets', file + '.sha256'), 'utf8').trim(), `${sha256}  ${file}`);
  const key = keys.find(row => row.key_id === signature.key_id);
  assert(key && signature.alg === 'ed25519', `未找到签名发布者 ${file}`);
  assert(crypto.verify(null, Buffer.from(`xihe-asset-v1\n${kind}\n${id}\n${version}\n${bytes}\n${sha256}`),
    { key: Buffer.from(key.public_key, 'base64'), format: 'der', type: 'spki' },
    Buffer.from(signature.value, 'base64')), `签名无法验证 ${file}`);
}
console.log(`${seen.size} 个扩展的大小、SHA-256 和签名均通过校验。`);
