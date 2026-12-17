---
status: revisado
fontes:
  - RFC 6749 (OAuth 2.0 Authorization Framework) | https://www.rfc-editor.org/rfc/rfc6749
  - RFC 9700 (BCP 240 – OAuth 2.0 Security Best Current Practice) | https://www.rfc-editor.org/rfc/rfc9700
  - OASIS SAML V2.0 Technical Overview | https://docs.oasis-open.org/security/saml/Post2.0/sstc-saml-tech-overview-2.0.html
  - OpenID Connect Core 1.0 | https://openid.net/specs/openid-connect-core-1_0.html
  - NIST SP 800-63-4 (Digital Identity Guidelines) | https://pages.nist.gov/800-63-4
---
## Resumo

IAM (gestão de identidades e acessos) cobre o **ciclo de vida da identidade** (admissão, mudança, desligamento — *joiner/mover/leaver*), autenticação, autorização, revisão periódica de acessos e auditoria. **SSO** permite um login para vários sistemas via **federação**: **SAML 2.0** (XML, corporativo/web), **OAuth 2.0** (framework de **autorização** delegada) e **OpenID Connect** (camada de **autenticação** sobre OAuth 2.0, com *ID Token* JWT).

## Conceitos

- **Ciclo de vida**: provisionamento/desprovisionamento automático a partir do RH; diretório central (LDAP/Active Directory, IdP); **recertificação/revisão periódica de acessos**; remoção de contas órfãs. **PAM**: gestão de acessos privilegiados.
- **Modelos de autorização**: DAC (dono decide), MAC (rótulos/níveis), **RBAC** (por papéis), ABAC (atributos/políticas). Princípios: menor privilégio, segregação de funções.
- **SAML 2.0** (OASIS, 2005): troca de **asserções** XML (autenticação, atributos, decisão de autorização). Partes: **sujeito/principal (usuário)**, **IdP (provedor de identidade)**, **SP (provedor de serviço)**. Blocos: asserções, protocolos, **bindings** (HTTP Redirect, HTTP POST, Artifact, SOAP) e **perfis** (o mais usado: *Web Browser SSO*, iniciado pelo SP ou pelo IdP). Asserções assinadas digitalmente.
- **OAuth 2.0** (RFC 6749): "permite que uma aplicação terceira obtenha **acesso limitado** a um serviço HTTP". Papéis: **resource owner**, **resource server**, **client**, **authorization server**. Concessões (*grants*) originais: authorization code, implicit, resource owner password credentials, client credentials. Emite *access token* (e *refresh token*); **não define autenticação do usuário**.
- **RFC 9700 (BCP 240, jan/2025)**: implicit grant **não deve** ser usado; *password grant* **MUST NOT** ser usado; **PKCE** obrigatório para clientes públicos (recomendado para confidenciais), método S256.
- **OpenID Connect**: adiciona **ID Token** (JWT com `iss`, `sub`, `aud`, `exp`...), *scope* `openid`, endpoint *UserInfo*. Papéis: OpenID Provider (OP) e Relying Party (RP).
- **Kerberos**: SSO em rede com tickets (KDC = AS + TGS), base do AD. **LDAP**: protocolo de diretório. **RADIUS/TACACS+**: AAA para rede.
- **JWT**: header.payload.signature (Base64URL); assinado (JWS), não necessariamente cifrado.

## O que a banca cobra

- **SEF-MG 2023 q.38** — credenciais ativas após saída de funcionários → **diretório único de identidades + limpeza e revisão periódica** (**B**). Distratores: 2º fator, validade de senha de 6 meses + autosserviço, certificados X.509, chaves de segurança — nenhum resolve conta órfã.
- **BCB 2024 (Cebraspe) q.65** — "SAML é o principal padrão de autenticação, sendo o OAuth2 sua implementação": **Errado** (padrões independentes; OAuth é autorização).
- **BCB 2024 (Cebraspe) q.66** — sujeito, IdP e SP são as partes da autenticação SAML/SSO: **Certo**.

## Pegadinhas

- OAuth 2.0 = **autorização** (delegação de acesso), não autenticação; quem autentica sobre OAuth é o **OIDC**.
- SAML usa **XML**; OIDC usa **JSON/JWT**.
- SSO aumenta o impacto do comprometimento da credencial única → combinar com MFA.
- Problema de desligamento se resolve com **processo de desprovisionamento e revisão de acessos**, não com política de senha.
