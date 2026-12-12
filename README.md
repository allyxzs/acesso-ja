# Acesso Já

![versão](https://img.shields.io/badge/versao-2.1.0-215348) ![CI](https://github.com/allyxzs/acesso-ja/actions/workflows/ci.yml/badge.svg) ![testes](https://img.shields.io/badge/testes-12_passando-215348) ![dependências](https://img.shields.io/badge/dependencias-zero-215348) ![idioma](https://img.shields.io/badge/idioma-pt--BR-215348)

Guia comunitário de acessibilidade em português, em duas páginas que funcionam sem instalar nada:

- **Planejador de saídas** (`index.html`) — descubra lugares próximos no OpenStreetMap, compare até três destinos e baixe uma ficha com o que confirmar antes de sair.
- **Guia de visitas** (`guia.html`) — explore locais pelo nome, endereço e condições de acesso relatadas por quem esteve lá, com busca, filtros, histórico de visitas e colaboração via JSON.

👉 **Usar agora:** https://allyxzs.github.io/acesso-ja/

![Demonstração do Acesso Já](assets/demo.gif)

## Capturas

| Planejador de saídas | Comparar destinos | Guia de visitas |
|---|---|---|
| ![Planejador](assets/print-planejador.png) | ![Comparação](assets/print-comparar.png) | ![Guia](assets/print-guia.png) |

## Planejador de saídas

Informe a origem por CEP, pela localização do aparelho (opcional, requer HTTPS ou localhost) ou digitando as coordenadas. Escolha o tipo de lugar (farmácias, restaurantes, clínicas, bibliotecas, banheiros públicos) e o raio (até 5 km): a consulta à Overpass ordena os resultados por distância geográfica em linha reta e mostra o que o mapa sabe sobre acesso para cadeira de rodas e banheiro acessível — inclusive o horário cadastrado, quando existe.

- ViaCEP consulta o endereço brasileiro; a BrasilAPI CEP v2 tenta localizar o CEP e pode retornar sem coordenadas.
- O clima na origem vem do Open-Meteo (modelo, sob demanda).
- Compare até três lugares e baixe uma ficha de perguntas em texto. Abra **Registrar visita** num resultado para anotar presencialmente o que encontrou — os dados do mapa não são copiados como confirmação de uma condição.
- A seleção e a preferência de contraste ficam no navegador; as consultas têm cache em memória de cinco minutos. As APIs recebem somente os parâmetros necessários a cada botão.
- O cenário fictício funciona sem APIs, para experimentar a comparação.

## Guia de visitas

A demonstração tem três locais fictícios num mapa ilustrativo. O catálogo real (`catalogo.json`) começa vazio. Marcadores de lugares reais usam as coordenadas informadas e o mapa do OpenStreetMap, que precisa de internet e só carrega ao clicar.

- Na busca, vários critérios marcados exigem que todos constem como “Sim” na visita mais recente. Visitas com a mesma data usam a ordem de inclusão como desempate.
- Um critério marcado como “Não observado” não é evidência de acessibilidade.
- Em **Locais reais**, cadastre um local e registre uma visita com data, condições e uma observação. Outra pessoa pode acrescentar uma visita ao mesmo local após importar seu JSON; se houver contribuições paralelas, a importação combina visitas com IDs diferentes no mesmo local. Exportar inclui todos os locais reais carregados.
- O histórico registra relatos, sem certificação técnica. Evite dados pessoais nas observações. Salve uma cópia do JSON antes de limpar os dados do navegador. Relatos não são enviados automaticamente.

## Rodar localmente

Não há dependências para instalar. Na pasta do projeto:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Abra http://127.0.0.1:8000. Ctrl+C encerra.

## Publicar o seu catálogo

Crie um repositório próprio chamado acesso-ja, envie o conteúdo desta pasta com `index.html` na raiz e ative Settings → Pages → Deploy from a branch → main → /(root). Para atualizar os locais públicos, revise o JSON recebido, importe-o no guia com o catálogo atual carregado, exporte o resultado e use esse arquivo como `catalogo.json` no repositório. Essa publicação torna os relatos visíveis aos visitantes — não publique backups não revisados. Mantenha seu `catalogo.json` real ao atualizar um site existente; o histórico local continua usando a mesma chave quando você publica no mesmo domínio e usa o mesmo navegador.

## Testes

```bash
node --test
```

12 testes cobrem o `modelo.js` real (coordenadas, distância, leitura e deduplicação do mapa, perguntas da ficha), sem dependências. O CI roda sintaxe, testes e a validade do `catalogo.json` em Node 18, 20 e 22.

## Limites honestos

- Não calcula rotas acessíveis nem verifica automaticamente informações de terceiros.
- O OpenStreetMap fornece dados comunitários, não inspeções atuais; horários são mostrados como cadastrados no mapa. “Não informado” não indica que o recurso existe nem que está ausente.
- Serviços públicos (ViaCEP, BrasilAPI, Overpass, Open-Meteo) podem limitar requisições ou ficar indisponíveis; antes de uso comercial ou de alto volume, confira as condições e quotas dos provedores.
- Relatos e seleção vivem só no `localStorage` daquele navegador — exporte o JSON para não perder.
- A verificação da v2.1.0 foi headless com as APIs mockadas; as consultas reais dependem dos serviços no ar.

Fontes: https://viacep.com.br/ · https://brasilapi.com.br/docs · https://wiki.openstreetmap.org/wiki/Overpass_API · https://open-meteo.com/ · © OpenStreetMap contributors (https://www.openstreetmap.org/copyright).

Histórico de versões em [CHANGELOG.md](CHANGELOG.md).
