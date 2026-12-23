# AutoPrime Garage

Landing page responsiva para uma oficina mecânica fictícia, desenvolvida como projeto de portfólio. O site apresenta serviços automotivos, galeria de imagens e canais de contato em uma interface moderna, com foco em navegação simples e experiência em dispositivos móveis.

> **Projeto demonstrativo:** nome, endereço, telefone, avaliações e demais informações comerciais são fictícios. O WhatsApp configurado atualmente é apenas um número de exemplo.

## Funcionalidades
- Layout responsivo para computadores, tablets e celulares.
- Menu mobile e navegação com rolagem suave.
- Apresentação de serviços em cards.
- Galeria de fotos com visualização ampliada (lightbox).
- Formulário de contato com validação e encaminhamento para o WhatsApp.
- Animações de entrada usando IntersectionObserver.

## Como usar o site
1. Abra o site no navegador.
2. Use o menu para navegar pelas seções e conhecer a oficina.
3. Consulte os serviços disponíveis nos cards.
4. Abra as imagens da galeria para visualizá-las em tamanho maior.
5. Na seção de contato, preencha o formulário e envie a mensagem pelo WhatsApp.

**Atenção:** como este é um projeto de demonstração, o número de WhatsApp atual é fictício (5500000000000). Para testar o envio de mensagens de verdade, configure um número válido seguindo as instruções abaixo.

## Tecnologias
- HTML5
- CSS3
- JavaScript puro (sem frameworks e sem etapa de build)
- Google Fonts (Manrope)
- Imagens do Unsplash

As fontes e imagens externas precisam de conexão com a internet.

## Estrutura do projeto
```
autoprime-garage/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   └── CREDITOS.md
│   └── icons/
│       └── favicon.svg
└── README.md
```

Os ícones da interface ficam em um bloco SVG no início do index.html, para funcionarem também ao abrir o arquivo diretamente no computador.

## Como executar localmente
1. Baixe ou clone este repositório.
2. Abra a pasta do projeto.
3. Abra o arquivo index.html no navegador.

Ou, se preferir iniciar um servidor local na pasta do projeto:
```bash
python -m http.server 8000
```
Depois, acesse http://localhost:8000.

## Personalização
### WhatsApp e Instagram
Edite o objeto CONFIG no início de js/script.js:
```js
whatsapp: '55DDDNUMERO', // código do país + DDD + número, somente dígitos
instagram: 'https://www.instagram.com/seu_perfil/',
```
Substitua os valores de exemplo pelos dados reais. O número atual (5500000000000) não existe.

O telefone exibido como texto fica no index.html: procure por (00) 00000-0000.

### Textos, imagens e cores
- **Textos, endereço e horário:** edite o index.html.
- **Imagens:** coloque os arquivos em assets/images/ e atualize os atributos src. Na imagem principal (hero), atualize também o srcset. Na galeria, confira src, data-full, data-caption e alt.
- **Cores:** altere as variáveis em :root, no css/style.css.
- **Serviços:** copie um elemento <li class="card"> e adicione uma opção correspondente no formulário, usando o mesmo nome em data-service.

## Publicação gratuita
- **Netlify:** acesse https://app.netlify.com/drop e arraste a pasta do projeto.
- **GitHub Pages:** nas configurações do repositório, abra Settings > Pages, escolha Deploy from a branch, selecione a branch main e a pasta / (root).
- **Vercel:** importe o repositório como projeto estático, sem comando de build.

Depois de publicar:
1. Descomente as configurações og:url e canonical no index.html e informe a URL definitiva.
2. Como esta é uma demonstração, considere trocar index, follow por noindex para evitar que mecanismos de busca apresentem o site como uma empresa real. Para um negócio real, revise essa configuração e substitua todos os dados fictícios.

## Créditos
Consulte assets/images/CREDITOS.md para os créditos das imagens.