# SADIS: Secure Antenatal Data Information System

My first coding project and a 2024 final-year team project at Makerere University. I worked on the Node.js and MySQL backend, including the API used to track and show patients their next antenatal visit.

**[Guest walkthrough](https://sadis.jimmatsons.com/guide/)** · [Live guest demo](https://sadis.jimmatsons.com/) · [Makerere University project record and team credits](https://dissertations.mak.ac.ug/handle/20.500.12281/19395?show=full)

The walkthrough is hosted separately and uses fictional records. Try the doctor and patient portals to see how visit data feeds the pregnancy and BMI views. Do not enter real patient information.

| Folder | Original component |
| --- | --- |
| `backend/` | Node.js/Express API and MySQL access |
| `fronte/` | Doctor React portal |
| `frontep/` | Patient React portal |
| `frontea/` | Admin React portal |

This repository is a copy of the original FYPJ 2 source, not the guest-demo implementation. The original archive was not modified. Local environment files, dependency folders, Git metadata, and unrelated executables are excluded. Where credentials were embedded in backend source, this copy uses environment variables instead; `.env.example` lists the expected variables and contains no credentials. Set these in the backend process before starting it. The original backend needs a compatible MySQL schema; no database export is included. The source is an academic prototype, not configured for clinical or production use. Use the live walkthrough to try it without setting up the backend.

## GitHub description

SADIS | 2024 Makerere University final-year team project and my first coding project. Guest walkthrough: https://sadis.jimmatsons.com/guide/
