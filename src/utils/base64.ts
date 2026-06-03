/**
 * Shared Base64 encode / decode helpers.
 *
 * The original bundle contained **22 identical copies** of a hand-rolled
 * Base64 decoder (the `atob`-equivalent with the classic 64-char alphabet).
 * This module replaces all of them with a single implementation.
 */

const CHARS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";

export function base64Encode(input: string): string {
  const utf8 = new TextEncoder().encode(input);
  let result = "";
  for (let i = 0; i < utf8.length; i += 3) {
    const a = utf8[i];
    const b = utf8[i + 1] ?? 0;
    const c = utf8[i + 2] ?? 0;
    const triplet = (a << 16) | (b << 8) | c;

    result += CHARS[(triplet >> 18) & 0x3f];
    result += CHARS[(triplet >> 12) & 0x3f];
    result += i + 1 < utf8.length ? CHARS[(triplet >> 6) & 0x3f] : "=";
    result += i + 2 < utf8.length ? CHARS[triplet & 0x3f] : "=";
  }
  return result;
}

export function base64Decode(encoded: string): string {
  let output = "";
  let buffer = 0;
  let bits = 0;

  for (const char of encoded) {
    if (char === "=") break;
    const index = CHARS.indexOf(char);
    if (index === -1) continue;

    buffer = (buffer << 6) | index;
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      output += String.fromCharCode((buffer >> bits) & 0xff);
    }
  }

  return decodeURIComponent(
    output
      .split("")
      .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
      .join(""),
  );
}
