# Plano — Entrelinhas

## Conceito

Criar um site de histórias interativas geradas por IA, com o nome provisório **Entrelinhas**. A pessoa informa um tema, recebe uma cena de fantasia com ação, mistério e investigação e escolhe como agir. Cada decisão altera a continuação e contribui para um desfecho diferente.

A experiência será em português, sem cadastro obrigatório, com uma aventura completa por sessão. O clima deve unir descoberta, imaginação, amizade e acolhimento, lembrando a sensação de Anne com E sem copiar personagens, textos ou enredo.

## Experiência do visitante

1. **Boas-vindas e tema**
   - Apresentar a proposta em poucas frases e um campo com a pergunta “Que história você quer viver?”.
   - Oferecer sugestões como “Um vilarejo onde as estrelas desapareceram” e “A floresta que guarda cartas do passado”.
   - Iniciar a aventura pelo botão “Começar aventura”, com validação e limite para o tamanho do tema.

2. **Narrativa e escolhas**
   - Gerar uma abertura envolvente e três alternativas claras, com abordagens diferentes, como investigar, agir ou conversar.
   - Mostrar uma cena por vez, com indicador “Cena X de 6”, título, texto de leitura confortável e botões de escolha.
   - Manter um resumo dos acontecimentos, pistas, personagens e decisões para que a IA preserve a continuidade.
   - Estruturar cada aventura em cinco cenas com escolhas e uma sexta cena de encerramento, evitando uma história sem fim.

3. **Desfecho**
   - Gerar um final coerente com as pistas encontradas e as decisões tomadas, sem alternativas adicionais.
   - Exibir um pequeno resumo do caminho percorrido e das escolhas mais importantes.
   - Permitir jogar novamente com o mesmo tema ou começar uma aventura com outro tema.

4. **Estados da interface**
   - Mostrar carregamento durante a criação da cena, sem permitir envios duplicados.
   - Em caso de falha, preservar o tema e o caminho já percorrido, explicar o problema em linguagem simples e permitir uma nova tentativa somente por ação da pessoa.
   - Não criar contas nem armazenamento permanente nesta primeira versão; a aventura poderá ser reiniciada se a página for recarregada.

## Direção visual

- Visual natural, acolhedor e minimalista, com fundo marfim, texto em marrom escuro, verde-sálvia como cor principal e terracota nos destaques.
- Tipografia serifada expressiva nos títulos e fonte sem serifa legível nos controles; texto narrativo com medida e espaçamento confortáveis.
- Uma ilustração autoral discreta de paisagem fantástica acolhedora na abertura, sem gerar imagens a cada cena.
- Cartões de escolha amplos e fáceis de tocar, hierarquia simples, bastante espaço em branco e poucos ornamentos botânicos.
- Animações suaves apenas para entrada de cenas e feedback, respeitando a preferência por movimento reduzido.
- Layout adaptado para celular e computador, navegação por teclado, foco visível e contraste adequado.

## Detalhes técnicos

- Criar um novo app web e implementar a experiência em componentes para abertura, cena, escolhas, carregamento e desfecho.
- Manter no cliente apenas o estado da sessão: tema, cena atual, número da etapa, escolhas anteriores e resumo narrativo.
- Criar rotas de servidor para iniciar e continuar a aventura; o navegador nunca chamará o modelo diretamente.
- Instalar `@lovable.dev/ai-gateway@latest`, confirmar os modelos disponíveis para o workspace e gerar os tipos do SDK antes da integração.
- Usar o modelo padrão `openai/gpt-6-astra` na superfície Responses, após confirmar sua disponibilidade, com `streamResponse` consumido até o fim no servidor.
- Solicitar saída estruturada por JSON Schema e validar a resposta com Zod: título, narrativa, resumo de continuidade e exatamente três escolhas nas cenas comuns; nenhuma escolha no desfecho.
- Limitar e validar o tema e o histórico enviados ao servidor, renderizar o texto como texto seguro e não expor credenciais no cliente.
- Não adicionar tempos limite artificiais, novas tentativas automáticas ou chamadas paralelas desnecessárias ao modelo.

## Verificação

- Adicionar testes para avanço de cena, registro das escolhas, chegada ao desfecho, ausência de opções após o final e reinício da aventura.
- Testar a validação de respostas incompletas ou inválidas da IA sem quebrar a sessão.
- Exercitar no navegador o fluxo completo com IA, incluindo duas trajetórias com decisões diferentes para verificar coerência e variação dos desfechos.
- Conferir carregamento, prevenção de cliques duplicados, recuperação após falha, uso por teclado e apresentação em telas de celular e computador.
- Confirmar que a verificação do projeto termina sem erros.

## Fora desta primeira versão

- Contas, salvamento permanente e histórico de aventuras.
- Editor manual de histórias, compartilhamento público e modo multiplayer.
- Geração de imagem, narração em áudio ou música para cada cena.
