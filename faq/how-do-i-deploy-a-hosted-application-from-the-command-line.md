# How do I deploy a hosted application from the command line?

Use `codemie sdk hosted-apps deploy` from a terminal with CodeMie Code installed and a signed-in session.

For a new application, provide the file path, a name, a description, and the target project:

```bash
codemie sdk hosted-apps deploy ./report.html \
  --name "Q3 Summary" \
  --description "Quarterly metrics" \
  --project "Engineering" \
  --json
```

The command uploads the file, waits for the platform's security scan and validation, and reports the result. After validation passes, run `codemie sdk hosted-apps activate <app-id> <version-id>` to make the version live. Add `--activate` to `deploy` to do both in one step.

To deploy a new version of an existing application, pass `--app <app-id>` instead of `--name`, `--description`, and `--project`. To deploy a folder, pass the folder path — CodeMie Code packs it as a ZIP automatically.

## Sources

- [Deploy from the Command Line](https://docs.codemie.ai/user-guide/applications/hosted-applications/deploy-from-cli/)
- [SDK CLI Reference](https://docs.codemie.ai/user-guide/codemie-cli/claude/sdk-cli-reference/)
