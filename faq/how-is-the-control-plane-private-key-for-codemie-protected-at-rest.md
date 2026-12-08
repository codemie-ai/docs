# How is the Control Plane private key for CodeMie protected at rest?

The Control Plane signs its requests for CodeMie integrations with its own RSA-4096 private key. The
Control Plane creates the key itself and keeps it in its app-state database, never in a file or an
environment variable. The key is stored wrapped by a key management service (KMS), selected with
`ENCRYPTION_TYPE`: `gcp` (Google
Cloud KMS), `aws` (AWS KMS), `azure` (Azure Key Vault) or `vault` (HashiCorp Vault transit). The
variable names are the same that CodeMie uses for its own secrets, but the key management key must
belong to the Control Plane, not to CodeMie.

`plain` and `base64` store the key unprotected and are meant for local setups. A key that cannot be
unwrapped, or an unknown `ENCRYPTION_TYPE` with CodeMie integrations on, makes harvests that read CodeMie fail,
with no fallback to an unwrapped key. The
stored key records the scheme it was wrapped with: after a change of `ENCRYPTION_TYPE`, an
administrator rotates the key with `POST /api/admin/codemie-key/rotate` and registers the new public
key in CodeMie.

## Sources

- [Control Plane Configuration Reference](https://docs.codemie.ai/user-guide/control-plane/configuration)
