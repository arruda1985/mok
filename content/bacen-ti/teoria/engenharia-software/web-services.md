---
status: revisado
fontes:
  - W3C — SOAP 1.2 | https://www.w3.org/TR/soap12-part1/
  - W3C — WSDL 2.0 | https://www.w3.org/TR/wsdl20/
  - Fielding — REST | https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm
---
## Resumo

**Web service** é um serviço acessível pela rede por protocolos padronizados, para integração entre sistemas. Dois estilos clássicos: **SOAP/WSDL** (baseado em contrato XML) e **REST** (recursos sobre HTTP).

## Conceitos

- **SOAP**: protocolo de mensagens em **XML**: `Envelope` (raiz), `Header` (**opcional**) e `Body` (**obrigatório**); erros vão num elemento `Fault` dentro do `Body`. Independente de transporte (geralmente HTTP, também SMTP). Extensões WS-* (ex.: WS-Security, padrão OASIS). A tipagem forte e o contrato vêm do **WSDL/XML Schema**, não do protocolo SOAP.
- **WSDL**: descreve o serviço em XML. **WSDL 1.1**: `types`, `message`, `portType`, `binding`, `service/port`. **WSDL 2.0** (Recomendação W3C, 2007): `types`, `interface` (no lugar de `portType`), `binding`, `service` com `endpoint` (no lugar de `port`); **sem `message`**.
- **UDDI**: diretório/registro de serviços baseado em padrões (OASIS); caiu em desuso (**a confirmar** em fonte primária).
- **WSIL** (*WS-Inspection Language*, IBM/Microsoft, 2001): documento XML para **inspecionar/descobrir** as descrições de serviços oferecidas por um site, apontando para WSDLs ou entradas UDDI — alternativa descentralizada ao UDDI.
- **REST**: ver tópico *RESTful e GraphQL*; frequentemente JSON (REST não prescreve formato), leve, cache HTTP.
- **SOAP × REST**: SOAP — contrato rígido, padrões de segurança/transação, mais verboso; REST — simples, flexível, melhor para APIs públicas e mobile.
- **Idempotência, versionamento e contratos** (OpenAPI/Swagger para REST).

## O que a banca cobra

- **FGV STN 2024 (Transformação Digital), q. 22**: SOAP = formato de mensagem; WSIL = inspecionar descrições; WSDL = descrever como acessar; UDDI = registro → 1-4-3-2 (B).
- **FGV STN 2024 (Infra), q. 69**: notação XML que descreve o web service, como acessá-lo e suas operações → **WSDL** (C).
- O tópico aparece no edital (item 9) mas **não teve item na prova Cebraspe de 2024**; costuma entrar combinado com REST/SOAP. Foco provável: componentes do SOAP/WSDL e comparação SOAP × REST.

## Pegadinhas

- Dizer que SOAP só funciona sobre HTTP (pode usar outros transportes).
- Confundir WSDL (descrição do serviço) com SOAP (formato da mensagem) e UDDI (registro).
