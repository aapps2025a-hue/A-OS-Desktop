# Native A-OS protection

This feature requires a newly built, security-enabled Linux ISO. Publishing the
web pages alone does not install it. The browser version reports browser-only
checks; it cannot provision a TPM, scan the host disk, or protect firmware.
Older ISOs retain their existing app/terminal functionality after a web update,
but report native protection as unavailable. Installing the new ISO is required
to enable these checks; a missing guard on an already-protected ISO blocks startup.

## Device key

On first boot, `security_guard.py` asks TPM 2.0 to generate a non-exportable HMAC
key using the standard `tpm2-tools` utilities. The key's plaintext never enters
JavaScript, localStorage, the repository, or HTTP responses. Only TPM-wrapped
private data and public metadata are saved in root-only
`/var/lib/aos-security/device-key`. The TPM computes authentication tags for boot
reports and approved desktop updates. It does not decide whether an app is malware.

Persistent installation/storage is required to keep the same key across boots.
An ISO build contains no device key. Missing TPM support is explicitly reported;
there is no software-secret substitute. Losing an already-provisioned key blocks
startup checks instead of silently downgrading. Restoring/cloning an installation
onto another TPM requires administrator recovery.

This is not a guarantee against a compromised kernel, administrator, or firmware.
An authorized root process can ask the TPM to use the key, even though it cannot
export its plaintext. This implementation does not add PCR-bound measured boot,
signed Secure Boot, remote attestation, or full-disk encryption.

## Checks and blocking

- The ISO build downloads ClamAV definitions and records checksums of packaged
  A-OS desktop code, bridge scripts, service configuration and startup files.
- Before the desktop starts, the native service verifies this manifest, checks
  approved installed updates, and scans the tracked code and saved user startup
  hooks. User profile and Openbox autostart hooks are not implicitly executed by
  the kiosk. A failed check produces the built-in security recovery page.
- Native Linux app launches, Python source, terminal submissions and desktop
  updates must pass native checks. Scan errors, absent services, old definitions,
  changed boot files and unverified prior-boot reports do not count as success.
- ClamAV fanotify prevention watches `/home`, `/opt/a-os`, `/var/lib/aos/releases`
  and `/tmp`. It excludes root and the scanner account to avoid deadlocks. Its
  systemd startup includes a harmless custom-signature test, performed as `aos`,
  that must demonstrate access denial before the unit becomes active.
- Detected user files scanned by the native guard are copied into a root-only
  quarantine, then removed from their original home-folder location only if the
  file identity still matches. Core files are preserved and blocked. On-access
  detections deny access and are logged; they do not automatically delete core
  files. Scan-limit findings block inspection, not delete files.
- Quarantine data is deduplicated and capped at 512 MiB. When full, the guard
  still blocks the launch but preserves the original file for administrator
  review instead of deleting a file without a saved copy.
- Boot reports show findings and missing protections. Recent on-access findings
  are shown as well; the harmless startup probe is excluded from user alerts.

Protection is limited to these paths and entry points, not every program on
Linux or every phase of boot. The kernel and earlier services already execute
before the guard. The manifest is a trusted-installation checksum baseline,
not a signed chain of trust against root/offline tampering. An antivirus clean
result does not prove safety: unknown malware, ransomware, hostile commands,
memory-only code and unmonitored paths remain risks. Keep backups.

## Operational limits and recovery

The native scan limit is 128 MiB per file; archive total scan limit is 256 MiB.
Definitions older than seven days block native launches until refreshed.
`clamav-freshclam` updates them automatically when connectivity permits. ClamAV
requires significant memory; test the finished ISO on the intended hardware.
If the access daemon stops, new native launches are blocked, but already-running
processes are not retroactively sandboxed or guaranteed safe.

For changed boot code or a lost TPM identity, use trusted installation media and
restore verified system files. Do not regenerate a manifest from an untrusted
installation just to dismiss a warning. Do not expose quarantine content as a
downloadable browser resource or add an unrestricted "run anyway" native API.
An administrator should investigate false positives and recover an unaffected
copy from backup. This feature does not disable or clear the TPM.

## Validation

Run `python -m unittest discover -s iso/tests` on Windows and Linux. Linux is
required for directory-fd quarantine tests. A full ISO test must additionally
exercise real ClamAV, fanotify prevention, an actual TPM (or disposable software
TPM), stale definitions, reboot persistence, update activation and recovery.
Unit tests alone must not be presented as proof of hardware protection.

References: [ClamAV on-access scanning](https://docs.clamav.net/manual/OnAccess.html),
[TPM object creation](https://tpm2-tools.readthedocs.io/en/latest/man/tpm2_create.1/),
[TPM HMAC](https://tpm2-tools.readthedocs.io/en/latest/man/tpm2_hmac.1/).
