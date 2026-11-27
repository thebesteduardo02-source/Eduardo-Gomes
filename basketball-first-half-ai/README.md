# BASKETBALL FIRST HALF AI

Aplicação web full-stack React + TypeScript + Node/Express para análise exclusiva do total combinado de pontos Q1+Q2 da NBA.

## Executar localmente ou no Replit
1. Abra a pasta `basketball-first-half-ai` como projeto Node.js.
2. Execute `npm install`.
3. Execute `npm run dev`.
4. O frontend Vite fica na porta 5173 e a API Express na porta 3000.

## Estado atual e limitações
- Interface e API local de cálculo implementadas.
- `/api/games` devolve HTTP 503 até existir um fornecedor de dados NBA escolhido, autorizado e validado.
- `/api/predict` exige pelo menos cinco observações reais por equipa. O botão de teste usa valores fixos apenas para demonstrar a mecânica; o resultado é experimental e não é uma previsão real.
- O cálculo é um baseline heurístico, não machine learning treinado. Probabilidades usam aproximação normal e não devem ser interpretadas como vantagem de aposta.
- Ainda não inclui persistência PostgreSQL, ingestão NBA, agendamento, backtesting nem métricas históricas.

## Configuração futura de dados
Defina `SPORTS_API_BASE_URL`, `SPORTS_API_KEY` e `SPORTS_API_PROVIDER` nos Secrets do ambiente de execução, depois de selecionar um fornecedor que permita acesso legítimo a calendário, resultados e estatísticas por período. Não coloque chaves em variáveis `VITE_*` nem no código cliente.

## Próximos passos técnicos
1. Selecionar fornecedor e validar cobertura de box score por período e histórico NBA.
2. Implementar adapter server-side e normalização de respostas.
3. Adicionar PostgreSQL e migrations.
4. Treinar e validar o modelo com separação temporal, MAE, RMSE e calibração.

## Segurança
Nunca colocar API keys no frontend. Usar Secrets do Replit ou variáveis seguras do servidor.
