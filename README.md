# MarsShield release gate

Run after a Trivy vulnerability scan. The action uploads the report to your own MarsShield server and fails closed on a policy denial, invalid response or connection failure. The public demo does not accept uploads.

Use a trusted Linux runner with Node 22+, protect the workflow and deploy only the scanned SHA. Save the private HTTPS origin in MARSSHIELD_URL and the write token in MARSSHIELD_TOKEN. Never expose secrets to untrusted pull requests.

```yaml
name: Release
on:
  push:
    branches: [main]
permissions:
  contents: read
jobs:
  security:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: aquasecurity/trivy-action@0.35.0
        with:
          scan-type: fs
          scan-ref: .
          scanners: vuln
          format: json
          output: trivy.json
          exit-code: '0'
          list-all-pkgs: true
      - uses: MarselOtska/marsshield-action@v1
        with:
          url: ${{ secrets.MARSSHIELD_URL }}
          token: ${{ secrets.MARSSHIELD_TOKEN }}
  deploy:
    needs: security
    runs-on: ubuntu-latest
    steps:
      - run: echo "Replace this step with deployment of $GITHUB_SHA"
```

Pin actions to reviewed commit hashes in production. Require the security check in branch protection. This connector does not attest scanner provenance.

[Product demo](https://marselotska.github.io/MarsShield/) · MIT licensed connector only.
