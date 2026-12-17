---
status: revisado
fontes:
  - NIST SP 800-63B-4 (Authentication and Authenticator Management) | https://pages.nist.gov/800-63-4/sp800-63b.html
  - NIST SP 800-63-4 – publicação final (jul/2025) | https://csrc.nist.gov/pubs/sp/800/63/4/final
  - RFC 6238 (TOTP) | https://www.rfc-editor.org/rfc/rfc6238
  - RFC 4226 (HOTP) | https://www.rfc-editor.org/rfc/rfc4226
---
## Resumo

**MFA** (autenticação multifator) exige **dois ou mais fatores de categorias diferentes**: algo que você **sabe** (senha, PIN), algo que você **tem** (token, smartphone, cartão, chave FIDO) e algo que você **é** (biometria). Reduz o risco de acesso não autorizado mesmo com senha vazada. **MFA adaptativa/baseada em risco** ajusta a exigência conforme contexto (localização, dispositivo, horário, tentativas).

## Conceitos

- **Fatores**: conhecimento, posse, inerência. Duas senhas = **um** fator só (não é MFA). NIST: biometria **não** é reconhecida como autenticador isolado; deve ser combinada com autenticador físico.
- **Autenticadores (NIST 800-63B)**: segredos memorizados, *look-up secrets*, dispositivos fora de banda (*out-of-band*), OTP (HOTP — RFC 4226, por contador; **TOTP** — RFC 6238, por tempo), autenticadores criptográficos (software/hardware; FIDO2/WebAuthn, *passkeys*, smart card/PKI).
- **AAL (Authenticator Assurance Level)**: **AAL1** — fator único ou MFA; **AAL2** — dois fatores distintos, ao menos um resistente a *replay*; verificador deve oferecer opção resistente a phishing; **AAL3** — autenticador criptográfico com chave privada não exportável, resistência a phishing obrigatória.
- **Resistência a phishing**: autenticação criptográfica com *channel binding* ou *verifier name binding* (ex.: FIDO2/WebAuthn, PIV). Códigos digitados (OTP, SMS) **não** são resistentes a phishing.
- **SMS/voz (PSTN)**: autenticador **restrito** no NIST (risco de SIM swap/portabilidade); e-mail **não** deve ser usado como fora de banda.
- **Senhas (800-63B-4)**: mínimo 15 caracteres se fator único (8 se parte de MFA); aceitar ao menos 64; **proibido** exigir regras de composição e troca periódica sem indício de comprometimento; checar contra lista de senhas vazadas/comuns; permitir gerenciadores de senha.
- **Ataques a MFA**: *MFA fatigue/push bombing*, SIM swap, phishing com proxy reverso (AitM), roubo de cookie de sessão.
- **MFA adaptativa**: avalia sinais de risco (geolocalização, IP, dispositivo, número de tentativas, horário) e pede fator extra só quando necessário.

## O que a banca cobra

- **TCE-GO 2024 q.86** — MFA = "minimizar o risco de acesso não autorizado ao exigir múltiplas formas de verificação de identidade" (**C**). Distratores: RBAC (A, D), logging (B), monitoramento (E) — confundem autenticação com autorização/auditoria.
- **BCB 2024 (Cebraspe) q.69** — MFA adaptativa pode considerar nº de tentativas de login e localização geográfica: **Certo**.
- **BCB 2024 (Cebraspe) q.70** — "MFA requer variação criptográfica da senha por diferenciação de chave pública": **Errado** (MFA é combinação de fatores; não exige criptografia de chave pública).
- **SEF-MG 2023 q.38** (IAM) — 2º fator **não** resolve contas ativas de ex-funcionários (distrator).

## Pegadinhas

- Senha + pergunta secreta = 1 fator (ambos "sabe").
- MFA é autenticação, não autorização (papéis/permissões = RBAC).
- SMS ainda é MFA, mas fraco/restrito; não é resistente a phishing.
- Troca periódica obrigatória de senha **não** é mais recomendada pelo NIST.
