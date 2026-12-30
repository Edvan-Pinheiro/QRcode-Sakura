# QRcode Sakura

![Banner oficial do QRcode Sakura](./docs/assets/banner_hero_1600x900.png)

<p align="left">
  <img src="https://img.shields.io/badge/JavaScript-ISO_18004-FF6B90?style=flat-square" alt="JavaScript ISO 18004" />
  <img src="https://img.shields.io/badge/Canvas_2D-SVG_Vetorial-374151?style=flat-square" alt="Canvas 2D e SVG Vetorial" />
  <img src="https://img.shields.io/badge/Three.js_Live-qrco.click-78B159?style=flat-square" alt="App 3D Ao Vivo" />
  <img src="https://img.shields.io/badge/Licenca-MIT-1E1E24?style=flat-square" alt="Licenca MIT" />
</p>

Repositorio oficial do ecossistema **QRcode Sakura**: reune a biblioteca e editor web 2D **`gerarQR`** (`gerarQR.js` + `index.html`) e o modulo interativo **`edvan-org-demo/qrcode-sakura.js`**, integrados ao aplicativo 3D interativo hospedado ao vivo em [qrco.click](https://qrco.click/).

- **Aplicacao 3D ao vivo:** [qrco.click](https://qrco.click/)
- **Pagina do projeto:** [edvan.org/projetos/qrcode-sakura](https://edvan.org/projetos/qrcode-sakura/)

---

## Escopo Honesto: Repositorio vs App 3D Ao Vivo

Para total clareza tecnica sobre o conteudo deste repositorio:

- **O que esta neste repositorio GitHub:** a biblioteca e editor 2D **`gerarQR`** (`gerarQR.js` e `index.html`), responsavel pela geracao local de matrizes QR ISO/IEC 18004 em Canvas 2D e SVG vetorial, alem do widget **`edvan-org-demo/qrcode-sakura.js`** com as 12 paletas Sakura e `edvan-org-demo/app-utils.js`.
- **O que roda ao vivo em `qrco.click`:** a experiencia completa em Three.js com 12 especies de arvores voxel (Sakura, Redwood, Glicinia, Bonsai, Pinheiro, Pau-Brasil, Yggdrasil, Baoba, Samauma, Avatar, Wroshyr e Deku), 4 estacoes, clima dia e noite, particulas, animais e captura 3D, cujo bundle single-file de 222 KB permanece hospedado diretamente no servidor web do dominio `qrco.click`.

---

## O que a Biblioteca e o Editor 2D Oferecem

- **Motor QR local (`gerarQR.js`):** implementacao ISO/IEC 18004 client-side sem envio de dados a servidores, com correcao de erro L (7%), M (15%), Q (25%) e H (30%).
- **Customizacao visual completa:** cores solidas, gradientes linear e radial, 5 estilos de modulo (`square`, `dots`, `rounded`, `clover`, `leaf`), 4 padroes (`cross`, `diamond`, `star`, `hexagon`), cantos cortados, rotacao, espacamento, olhos personalizados, logo central (PNG/SVG/Emoji) e presets (`Sakura`, `Oceano`, `Classico`).
- **Exportacao e validacao:** geracao de **PNG** e **SVG vetorial (`gerarQR.toSVG`)**, copia do codigo HTML pronto para incorporar, validacao segura para entradas vazias ou acima da capacidade e layout responsivo para desktop e celular.
- **Widget `edvan-org-demo/qrcode-sakura.js`:** seletor das 12 especies Sakura usando `window.gerarQRMatrix` para gerar matrizes reais escaneaveis com download em PNG.

---

## Capturas Reais do Ecossistema (qrco.click)

| Tela Inicial 3D (Desktop 1440x900) | QR Code 2D Gerado |
| :---: | :---: |
| ![Tela inicial QRcode Sakura](./docs/prints/01_tela_inicial.png) | ![QR Code 2D gerado no QRcode Sakura](./docs/prints/02_qrcode_gerado.png) |

| Modo Noturno e Customizacao | Visualizacao Mobile (390x844) |
| :---: | :---: |
| ![Modo noturno com vagalumes e gatos voxel](./docs/prints/03_personalizacao_ou_recursos.png) | ![Versao mobile QRcode Sakura](./docs/prints/04_mobile.png) |

---

## Estrutura do Projeto

```text
QRcode-Sakura/
├── docs/
│   ├── assets/
│   │   ├── banner_hero_1600x900.png
│   │   ├── icone_512.png
│   │   ├── promo_1x1.png
│   │   └── promo_9x16.png
│   └── prints/
│       ├── 01_tela_inicial.png
│       ├── 02_qrcode_gerado.png
│       ├── 03_personalizacao_ou_recursos.png
│       └── 04_mobile.png
├── edvan-org-demo/
│   ├── app-utils.js
│   └── qrcode-sakura.js
├── gerarQR.js
├── icone.png
├── icone.svg
├── index.html
├── LICENSE
└── README.md
```

---

## Tecnologias

| Tecnologia | Papel no Projeto |
| :--- | :--- |
| **JavaScript (ES + ISO 18004)** | Motor QR real `gerarQR.js`, exportador vetorial `toSVG` e modulo `qrcode-sakura.js` |
| **HTML5 Canvas e SVG** | Renderizacao HiDPI em PNG e desenho vetorial escalavel |
| **CSS3 Responsivo** | Painel de configuracao, cartoes de exemplo e grade mobile em 1 coluna |
| **Three.js + OrbitControls (Ao Vivo)** | Cena 3D interativa hospedada em `qrco.click` |

---

## Como Executar Localmente

Inicie um servidor HTTP local na raiz do repositorio para carregar o editor 2D e os modulos ES:

```bash
git clone https://github.com/Edvan-Pinheiro/QRcode-Sakura.git
cd QRcode-Sakura
python3 -m http.server 8000
```

Acesse `http://localhost:8000` no navegador.

---

## Licenca

Distribuido sob a licenca **MIT**. Consulte o arquivo [LICENSE](./LICENSE) para mais detalhes.

---

Desenvolvido por **[Edvan Pinheiro](https://edvan.org)** | [oi.edvan.org](https://oi.edvan.org) | [contato@edvan.org](mailto:contato@edvan.org)
