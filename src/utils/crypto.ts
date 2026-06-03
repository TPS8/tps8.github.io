/**
 * Shared cryptography utilities.
 *
 * The original bundle duplicated the CryptoJS library across 36 separate
 * module wrappers (~19 % of bundle size).  By importing crypto-js once and
 * re-exporting thin helpers we eliminate that duplication entirely.
 */

import CryptoJS from "crypto-js";

export function encryptAES(plaintext: string, key: string): string {
  return CryptoJS.AES.encrypt(plaintext, key).toString();
}

export function decryptAES(ciphertext: string, key: string): string {
  const bytes = CryptoJS.AES.decrypt(ciphertext, key);
  return bytes.toString(CryptoJS.enc.Utf8);
}

export function md5(input: string): string {
  return CryptoJS.MD5(input).toString();
}

export function sha256(input: string): string {
  return CryptoJS.SHA256(input).toString();
}

export function hmacSHA256(message: string, secret: string): string {
  return CryptoJS.HmacSHA256(message, secret).toString();
}

export { CryptoJS };
