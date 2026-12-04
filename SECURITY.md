# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in this project, please report it responsibly.

### How to Report

1. **Do not** open a public GitHub Issue for security vulnerabilities
2. Email the security team at: **[Insert Security Email Address]**
3. Include as much detail as possible:
   - Description of the vulnerability
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if any)

### What to Expect

| Step            | Timeframe | Action                                 |
| --------------- | --------- | -------------------------------------- |
| Acknowledgement | 48 hours  | We will confirm receipt of your report |
| Assessment      | 1 week    | We will assess severity and impact     |
| Fix             | Varies    | A patch will be developed and tested   |
| Disclosure      | After fix | We will coordinate public disclosure   |

---

## Supported Versions

| Version | Supported |
| ------- | --------- |
| Latest  | ✅        |
| Older   | ❌        |

---

## Security Best Practices

All contributors should follow these practices:

- **Never commit secrets** — every pull request is scanned by gitleaks, and the `scan` check is required to merge
- **Keep dependencies updated** — Dependabot opens the PRs; review and merge them
- **Validate all input** — never trust user input
- **Follow least privilege** — grant only necessary permissions

This repository is a client-only React SPA. It has no backend, no database and
no server-side secret handling, so the usual SQL-injection and encryption-at-rest
guidance has no surface area here. Anything shipped in `src/` is public by
definition — treat it that way.

---

## Security Tools

| Tool              | Purpose                                     | Integration    |
| ----------------- | ------------------------------------------- | -------------- |
| Dependabot / Snyk | Dependency vulnerability scanning           | CI/CD          |
| CodeQL            | Static Application Security Testing (SAST)  | GitHub Actions |
| OWASP ZAP         | Dynamic Application Security Testing (DAST) | Manual / CI    |

---

## References

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [CWE/SANS Top 25](https://cwe.mitre.org/top25/archive/2023/2023_top25_list.html)
