# How do I update a hosted application from the command line?

If the original source file is available locally, edit it and deploy with `--app <app-id>`:

```bash
codemie sdk hosted-apps deploy ./report-updated.html --app <app-id> --json
```

If the source is not available, download the live version first:

```bash
codemie sdk hosted-apps download <app-id> --output ./original.html
```

Edit the downloaded file, then deploy it as a new version with `--app`. After validation passes, activate the new version:

```bash
codemie sdk hosted-apps activate <app-id> <version-id>
```

The previous live version remains active until the new one is explicitly activated. Only versions that passed validation can be downloaded — rejected, failed, and canceled versions cannot.

## Sources

- [Deploy from the Command Line](https://docs.codemie.ai/user-guide/applications/hosted-applications/deploy-from-cli/)
- [Versions and Validation](https://docs.codemie.ai/user-guide/applications/hosted-applications/versions-and-validation/)
