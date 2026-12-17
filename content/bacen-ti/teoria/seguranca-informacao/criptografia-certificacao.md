---
status: revisado
fontes:
  - ITI – ICP-Brasil | https://www.gov.br/iti/pt-br/assuntos/icp-brasil
  - ITI – Entes da ICP-Brasil | https://www.gov.br/iti/pt-br/assuntos/icp-brasil/entes-da-icp-brasil
  - NIST CSRC Glossary | https://csrc.nist.gov/glossary
  - RFC 5280 (X.509 PKI Certificate and CRL Profile) | https://www.rfc-editor.org/rfc/rfc5280
  - RFC 8446 (TLS 1.3) | https://www.rfc-editor.org/rfc/rfc8446
---
## Resumo

Criptografia provê confidencialidade (cifração), integridade (hash/MAC) e autenticidade/não repúdio (assinatura digital). **Simétrica**: mesma chave (rápida; problema: distribuir a chave). **Assimétrica**: par pública/privada (resolve distribuição; lenta). Na prática usa-se **híbrido** (assimétrica para trocar chave de sessão simétrica, como no TLS). **Certificado digital** (X.509) vincula uma **chave pública** a uma identidade, assinado por uma AC. No Brasil, a **ICP-Brasil** tem o ITI como AC Raiz.

## Conceitos

- **Simétricos**: DES (bloco 64 bits, chave efetiva 56 bits — inseguro), 3DES, **AES** (bloco 128 bits; chaves 128/192/256), Blowfish, IDEA. **Cifra de fluxo**: RC4 (obsoleto, proibido no TLS), ChaCha20.
- **Cifra de bloco × fluxo**: bloco processa blocos de tamanho fixo (DES, AES) com modos (ECB — inseguro, CBC, CTR, **GCM** — autenticado); fluxo cifra bit/byte a byte com keystream (RC4, ChaCha20).
- **Assimétricos**: RSA (fatoração), Diffie-Hellman (acordo de chaves, não cifra nem assina), ECC/ECDH/ECDSA (curvas elípticas, chaves menores), DSA.
- **Hash**: MD5 e SHA-1 (quebrados para colisão), SHA-2 (SHA-256/512), SHA-3. Propriedades: saída fixa, unidirecional, resistência a colisão, **efeito avalanche** (1 bit alterado muda drasticamente o resumo). **HMAC**: hash com chave → integridade + autenticidade (sem não repúdio).
- **Assinatura digital**: hash da mensagem cifrado com a **chave privada do emissor**; verificação com a **pública** do emissor → integridade, autenticidade, não repúdio; **não** dá confidencialidade. **Sigilo**: cifra com a **pública do destinatário**.
- **Certificado X.509**: contém chave pública do titular, identificação, validade, número de série, emissor e assinatura da AC. Revogação: **LCR/CRL** ou **OCSP**.
- **ICP-Brasil** (MP 2.200-2/2001): **AC Raiz = ITI** (credencia/descredencia, supervisiona e audita os demais entes; emite certificados das ACs de 1º nível); **AC**: emite, renova, revoga certificados e publica LCR; **AR**: "responsável pela interface entre o usuário e a AC"; recebe, valida e encaminha solicitações de emissão/revogação e identifica o solicitante (presencial ou videoconferência); **ACT**: emite carimbo do tempo. Tipos de certificado: A1 (software, validade menor) e A3 (token/cartão) — detalhes de validade **a confirmar** no DOC-ICP vigente.
- **Assinatura eletrônica** (Lei 14.063/2020): simples, avançada e **qualificada** (esta usa certificado ICP-Brasil).
- **TLS 1.3** (RFC 8446): só cifras AEAD, troca de chaves com sigilo perfeito (ECDHE/DHE), remove RSA estático, RC4, renegociação.

## O que a banca cobra

- **TCE-GO 2024 q.85** — I (simétrica usa mesma chave, compartilhada com segurança) **V**; II (certificado vincula "apenas a chave privada" à identidade) **F** — vincula a **chave pública**; III (assinatura dá integridade e autenticidade, não confidencialidade) **V** → **C** (I e III).
- **STN 2024 q.14** — DES e RC4 = cifra de **bloco** e cifra de **fluxo** (**B**). Ambos são simétricos (por isso "simétrica e assimétrica" está errado).
- **STN 2024 q.16** — AR na ICP-Brasil = "interface entre o solicitante da emissão ou revogação de certificados e a AC" (**A**). Distratores: carimbo do tempo (ACT), emitir LCR e fiscalizar ACs (AC/AC Raiz).
- **TCE-SC 2026 q.96** (forense) — alterar 1 bit muda o SHA-256 de forma drástica e imprevisível (efeito avalanche).

## Pegadinhas

- Certificado contém a chave **pública**; a privada nunca sai do titular.
- Assinar = chave **privada do remetente**; cifrar para sigilo = chave **pública do destinatário**.
- Diffie-Hellman é acordo de chaves (vulnerável a MitM sem autenticação), não serve para assinar.
- AR **não** emite certificado nem LCR; quem emite é a AC.
- Hash não é criptografia reversível; não "decifra".
