# How is the Control Plane private key for CodeMie protected at rest?

The Control Plane signs its requests for CodeMie integrations with its own RSA private key. The key
is stored wrapped by a key management service (KMS), selected with `ENCRYPTION_TYPE`: `gcp` (Google
Cloud KMS), `aws` (AWS KMS), `azure` (Azure Key Vault) or `vault` (HashiCorp Vault transit). The
variable names are the same that CodeMie uses for its own secrets, but the key management key must
belong to the Control Plane, not to CodeMie.

`plain` and `base64` store the key unprotected and are meant for local setups:
`CP_CODEMIE_PRODUCTION=true` refuses both. A key that cannot be unwrapped, or an unknown
`ENCRYPTION_TYPE`, stops the server at start, with no fallback to an unwrapped key. An existing key
is wrapped with `python -m cp_harvest.credentials.keywrap.command wrap <pem-file> <out-file>`.

## Sources

- [Source Credentials from CodeMie Integrations](https://docs.codemie.ai/user-guide/control-plane/codemie-credentials)
- [Control Plane Configuration Reference](https://docs.codemie.ai/user-guide/control-plane/configuration)
