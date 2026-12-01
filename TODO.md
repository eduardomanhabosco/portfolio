# Pendências do portfólio

Atualizado em 01/12/2026. Trabalho na branch `secoes-novas` (ainda não está no site).

## Como continuar em outro PC
```
git clone https://github.com/eduardomanhabosco/portfolio.git   # só na primeira vez
cd portfolio
git fetch
git switch secoes-novas
git pull
npm ci
npm run dev
```

## Validar as seções novas
- [x] `npm run lint` e `npm run build` (01/12, sem erros)
- [ ] Revisar textos de Inovação e Viagens e as legendas (barco e Itamaraty)
- [ ] Título real do artigo de realidade virtual
- [x] Vídeo do portal e PDF abrem na página
- [ ] Vídeo `.MOV` toca em loop; se não, converter para `.mp4`
- [ ] Testar no celular de verdade (largura de 320 px já conferida no navegador)
- [ ] Confirmar que as pessoas das fotos e do vídeo concordam em aparecer
- [ ] Publicar: juntar na `main`

## Depois
- [x] Foto do retrato reduzida (7,3 MB → 99 KB)
- [x] Visual novo "editorial urbano" (01/12): fundo creme, preto, verde-limão e vermelho; tela cheia em faixas alternadas; nome gigante ao lado do retrato; cartões com borda preta e sombra seca; sem biblioteca nova. Refs: frednegrof.art.br e depobudget.com
- [ ] Playlist do Spotify (e a frase sobre ela no "Sobre")
- [ ] Resultado do TCC: decidir se volta para o texto
- [ ] Versão em inglês
- [ ] Vídeo da bolsa: não tocar sozinho para quem pede menos movimento (`prefers-reduced-motion`)
