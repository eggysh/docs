---
title: "Eggy GitOps Marketplace Action"
description: "Configure eggysh/gitops for zero-dependency Node 24 GitOps governance, Verified SemVer releases, and single-step OIDC token exchange."
slug: "/guides/gitops"
order: 4
---

# Eggy GitOps Marketplace Action (`@eggysh/gitops`)

Pin `eggysh/gitops` (`name: "Eggy GitOps"`) to an immutable 40-character commit SHA in your caller workflows:

```yaml
permissions:
  contents: read
  id-token: write

steps:
  - id: gitops
    uses: eggysh/gitops@0000000000000000000000000000000000000000
    with:
      use-oidc: "true"
```

`@eggysh/gitops` reads `.github/eggy.json` automatically unless explicit workflow inputs override a branch rule, and revokes any OIDC-minted installation token in its `post` step (`always()`).

Read [Zero-PAT OIDC Security Architecture](/guides/security-oidc) for token-broker verification details.
