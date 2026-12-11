// One Line for 2027: Bitcoin and AI (make.fun).
//
// This program writes one line to entry.txt in the output
// directory: the grader's /output, or MAKEFUN_OUTPUT_DIR when set (locally:
// mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts).
//
// The line is a plain string literal below: no network, no files read,
// nothing outside this repository. Before writing, the program refuses to
// run if the line would fail the gate (empty, or over 200 characters).

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The idea: an honest, checkable two-part call for 2027. The interaction
// claim — an AI agent autonomously holding and spending Bitcoin for its
// owner — is the genuinely new thing, so it carries an explicit low
// confidence (40%); the price claim is a plain, verifiable threshold
// (Bitcoin closing 2027 above $150,000). Either half can be proven right
// or wrong by the end of 2027, and the hedge is stated, not hidden.
const SENTENCE =
    'By the end of 2027, I expect at least one AI agent to autonomously hold and spend Bitcoin for its owner, and Bitcoin to close the year above $150,000 — though I put the agent part at only 40%.';

const MAX_CHARS = 200;

// The bounty judges one line: a newline inside the sentence would split
// the prediction in two, so refuse it the same way as an empty or over-long one.
if (SENTENCE.includes('\n') || SENTENCE.includes('\r')) {
    process.stderr.write(
        'one-line-2027: the sentence must be a single line, no line breaks allowed\n',
    );
    process.exit(1);
}

if (SENTENCE.trim().length === 0 || SENTENCE.length > MAX_CHARS) {
    process.stderr.write(
        'one-line-2027: the line is ' + SENTENCE.length + ' characters, the gate allows 1 to ' + MAX_CHARS + '\n',
    );
    process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, 'entry.txt');
writeFileSync(entryPath, SENTENCE, 'utf8');
// Read the file back and confirm what landed on disk is byte-for-byte the
// line above: a partial write or a stray newline would hand the judge a
// different text, so refuse to report success unless it matches exactly.
const written = readFileSync(entryPath, 'utf8');
if (written !== SENTENCE) {
    process.stderr.write(
        'one-line-2027: read-back mismatch: entry.txt does not match the line\n',
    );
    process.exit(1);
}
process.stdout.write(
    'one-line-2027: wrote ' + SENTENCE.length + ' characters to ' + entryPath + '\n',
);
