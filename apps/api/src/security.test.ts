import { describe, expect, it } from 'vitest';
import { isPrivateIp } from './security.js';

describe('SSRF address validation', () => {
  it('blocks common private IPv4 ranges', () => {
    expect(isPrivateIp('127.0.0.1')).toBe(true);
    expect(isPrivateIp('10.1.2.3')).toBe(true);
    expect(isPrivateIp('192.168.1.2')).toBe(true);
    expect(isPrivateIp('172.16.0.1')).toBe(true);
  });
  it('allows public addresses', () => {
    expect(isPrivateIp('8.8.8.8')).toBe(false);
    expect(isPrivateIp('2606:4700:4700::1111')).toBe(false);
  });
});
