#!/usr/bin/env python3
"""Build an unsigned ARM64 line-selection test APK from the matching original."""
import argparse
import hashlib
import struct
import zipfile
from pathlib import Path

APP_SHA256 = '902175810e6e2a1be37357b7a85d4a466df83e3505ddd0ca87770fbac9545386'
SHELL_CERT_SHA256 = '7f5827df716073be4010fa3ccf384b6df0806fa710e2de66548b22ae30e4e756'


def patch_library(data):
    if hashlib.sha256(data).hexdigest() != APP_SHA256:
        raise ValueError('libapp.so version mismatch')
    result = bytearray(data)
    phoff = struct.unpack_from('<Q', result, 32)[0]
    entry_size, count = struct.unpack_from('<HH', result, 54)
    loads = []
    for index in range(count):
        kind, _, offset, address, _, size, _, _ = struct.unpack_from(
            '<IIQQQQQQ', result, phoff + index * entry_size)
        if kind == 1:
            loads.append((offset, address, size))

    def file_offset(address):
        for offset, base, size in loads:
            if base <= address < base + size:
                return offset + address - base
        raise ValueError('Address outside ELF load segments')

    old, new = b'socket stream error: ', b'https://38.76.211.134'
    if len(old) != len(new) or result.count(old) != 1:
        raise ValueError('String mismatch')
    pos = result.index(old)
    result[pos:pos + len(old)] = new
    start, end = 0x8ef468, 0x8ef4ac
    pos = file_offset(start)
    if result[pos:pos + 8].hex() != 'fd79bfa9fd030faa':
        raise ValueError('Getter prologue mismatch')
    # Tail-call String.split with the URL and an absent delimiter.
    branch = 0x14000000 | (((0xf13204 - (start + 16)) // 4) & 0x3ffffff)
    words = [
        0x91400000 | (0x22 << 10) | (27 << 5) | 1,
        0xf9400000 | ((2288 // 8) << 10) | (1 << 5) | 1,
        0x91400000 | (0x9 << 10) | (27 << 5) | 2,
        0xf9400000 | ((3672 // 8) << 10) | (2 << 5) | 2,
        branch,
    ]
    words += [0xd503201f] * ((end - start) // 4 - len(words))
    struct.pack_into('<' + 'I' * len(words), result, pos, *words)
    return bytes(result)


def patch_shell(data, certificate):
    old = bytes.fromhex(SHELL_CERT_SHA256)
    new = bytes.fromhex(certificate.replace(':', ''))
    if len(new) != 32 or data.count(old) != 1:
        raise ValueError('Certificate fingerprint mismatch')
    return data.replace(old, new, 1)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('source', type=Path)
    parser.add_argument('output', type=Path)
    parser.add_argument('--shell-cert-sha256', help='SHA-256 fingerprint of the local test certificate')
    args = parser.parse_args()
    if args.source.resolve() == args.output.resolve() or args.output.exists():
        parser.error('Output must be a new file')
    with zipfile.ZipFile(args.source) as source, zipfile.ZipFile(args.output, 'w') as output:
        for entry in source.infolist():
            name = entry.filename
            if name.upper().startswith('META-INF/') and name.upper().endswith(('.SF', '.RSA', '.DSA', '.EC', 'MANIFEST.MF')):
                continue
            data = source.read(name)
            if name == 'lib/arm64-v8a/libapp.so':
                data = patch_library(data)
            elif name == 'lib/arm64-v8a/libpwzta.so' and args.shell_cert_sha256:
                data = patch_shell(data, args.shell_cert_sha256)
            output.writestr(entry, data)


if __name__ == '__main__':
    main()
