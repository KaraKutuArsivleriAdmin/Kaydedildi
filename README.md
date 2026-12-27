# Encrypted Telemetry & Event Logger

Client-side AES-256-CBC encrypted event logging utility designed for automated mobile REST API ingestion.

## Architecture
- **Encryption:** OpenSSL-compatible `AES-256-CBC` with random 64-bit salt (`Salted__`) and Base64 encoding.
- **Storage Structure:** Monthly partitioned append-only log directories (`logs/YYYY-MM/`).
- **Decryption:** Offline decryption supported via `decrypt.js` or standard OpenSSL CLI:
  ```bash
  echo "<BASE64_DATA>" | openssl enc -d -aes-256-cbc -base64 -md md5
  ```
