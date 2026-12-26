# QRcode Sakura

<p align="left">
  <img src="https://img.shields.io/badge/Linguagem-JavaScript-0088FF?style=flat-square" alt="Linguagem JavaScript" />
  <img src="https://img.shields.io/badge/Licenca-MIT-0D1117?style=flat-square" alt="Licenca MIT" />
  <img src="https://img.shields.io/badge/Release-v1.0.0-0088FF?style=flat-square" alt="Release v1.0.0" />
  <a href="https://qrco.click/" target="_blank" rel="noopener noreferrer"><img src="https://img.shields.io/badge/Demo-Online-0D1117?style=flat-square" alt="Demonstracao ao Vivo" /></a>
</p>

Gerador avancado de QR Code no navegador integrando editor 2D com correcao de erros personalizavel, geracao local em JavaScript (`gerarQR.js`) e modulo interativo do ecossistema QRcode Sakura 3D.

---

## Funcionalidades

- Geracao instantanea de QR Codes diretamente no navegador via `gerarQR.js` sem envio de dados a servidores.
- Personalizacao visual e suporte a niveis de correcao de erro para alta legibilidade.
- Modulo de demonstracao interativa do ecossistema Sakura em `edvan-org-demo/qrcode-sakura.js`.
- Icones vetorial (`icone.svg`) e raster (`icone.png`) prontos para instalacao como web app.

---

## Tecnologias

| Tecnologia | Papel no Projeto |
| :--- | :--- |
| **HTML5 / Canvas** | Renderizacao e exportacao de QR Code em alta nitidez |
| **JavaScript** | Motor de geracao `gerarQR.js` e modulo `edvan-org-demo/qrcode-sakura.js` |
| **CSS3** | Interface escura responsiva |

---

## Estrutura do Projeto

```text
QRcode-Sakura/
├── edvan-org-demo/
│   └── qrcode-sakura.js
├── gerarQR.js
├── icone.png
├── icone.svg
├── index.html
├── LICENSE
└── README.md
```

---

## Como Executar Localmente

1. Clone o repositorio ou baixe o pacote ZIP da Release `v1.0.0`:

```bash
git clone https://github.com/Edvan-Pinheiro/QRcode-Sakura.git
cd QRcode-Sakura
```

2. Inicie um servidor HTTP local (necessario para carregamento de modulos ES e assets):

```bash
python3 -m http.server 8000
```

3. Acesse `http://localhost:8000` no navegador.

---

## Demonstracao ao Vivo

- **Aplicacao / Demo:** [https://qrco.click/](https://qrco.click/)
- **Pagina do Projeto:** [https://edvan.org/projetos/qrcode-sakura/](https://edvan.org/projetos/qrcode-sakura/)
- **Portfolio Oficial:** [edvan.org](https://edvan.org)

---

## Licenca

Distribuido sob a licenca **MIT**. Consulte o arquivo [LICENSE](./LICENSE) para mais detalhes.

---

Desenvolvido por **[Edvan Pinheiro](https://edvan.org)** · [oi.edvan.org](https://oi.edvan.org) · [contato@edvan.org](mailto:contato@edvan.org)
