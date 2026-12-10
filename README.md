# Entre Sombras

Apresentação de amigo secreto com cinco pistas, pausa para palpites e revelação. Abra [a apresentação](docs/index.html) no navegador. O [design system](docs/design-system.html) mostra os tokens em uso, os componentes e as três cenas.

## Apresentar

- Use **←**, **→** ou os controles na tela para trocar de cena. **Espaço** também avança.
- Use **F** ou o ícone no canto superior para tela cheia.
- Na pausa, espere os palpites e acione **Revelar**. **Enter** também funciona nessa tela.
- **Recomeçar** volta à capa. O nome e a figurinha aparecem na cena final.

## Publicar no GitHub Pages

1. Envie a pasta `docs` para a branch de publicação do repositório, por exemplo `main`. A pasta já contém o site e seus arquivos.
2. No repositório, abra **Settings → Pages**. Em **Source**, selecione **Deploy from a branch**.
3. Selecione a branch e a pasta **/docs**, salve e abra o link exibido pelo GitHub Pages após a implantação.

A publicação é pública na configuração comum. A revelação fica reservada para a última tela da apresentação e o conteúdo faz parte dos arquivos estáticos do site. [Configuração da fonte de publicação no GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Arquivos

- `docs/index.html` contém o texto e a ordem das cenas.
- `docs/assets/tokens.css` contém as cores, a tipografia e os componentes compartilhados.
- `docs/assets/cenas` contém o jardim, o lago e o pavilhão gerados com ImageGen, além da figurinha original do WhatsApp e um quadro estático para quem prefere movimento reduzido.
