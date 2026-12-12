# Changelog

## 2.1.0 — 2026-12-12

Super update da Versão 2 (planejador de saídas + guia de visitas), com bugs
encontrados por medição em navegador headless:

- **Contraste agora persiste**: a preferência é salva no navegador e vale
  nas duas páginas (antes recarregar ou trocar de página desligava o modo).
- **Armazenamento ilegível não bloqueia mais**: se os relatos salvos
  estiverem corrompidos, eles são descartados com aviso e já é possível
  cadastrar de novo (antes salvar ficava impossível para sempre). Falha de
  gravação por espaço/permissão mostra mensagem clara.
- **Clima malformado** mostra “Clima sem leitura disponível.” em vez do
  erro cru do JavaScript em inglês.
- **Resultados do mapa deduplicados**: elementos repetidos da Overpass não
  aparecem duas vezes.
- **Horário no card**: quando o mapa informa o horário, ele aparece já no
  resultado, não só na comparação.
- Seleção restaurada de versões antigas é saneada (sem “undefined” na ficha).
- Versão no rodapé das duas páginas; link “Pular para origem” foca a seção.
- 12 testes novos (`node --test`, zero dependências) e CI em Node 18/20/22.
- README detalhado com capturas reais.

## Versão 2 — Planejador de saídas (2026-11)

A página inicial vira o planejador: origem por CEP (ViaCEP + BrasilAPI),
localização do aparelho ou coordenadas; busca de lugares próximos na
Overpass/OpenStreetMap ordenada por distância; clima do Open-Meteo;
comparação de até três destinos com ficha de visita para baixar; registro
de visita a partir de um resultado do mapa. O guia da versão 1 continua em
`guia.html`, com a mesma chave de histórico local.

## Versão 1 — Guia de acessibilidade (2026-11)

Guia comunitário com demonstração fictícia e catálogo real vazio: busca por
nome/endereço, filtros por critérios de acesso, detalhe com mapa
OpenStreetMap sob demanda, histórico de visitas, contraste e colaboração
via exportação/importação de JSON com combinação de visitas.
